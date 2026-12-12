import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { WHISKEY_PRODUCTS } from '@/data/whiskey';
import { formatMoney, getProductPrice, type Currency } from '@/lib/format';
import { appendInboxMessage, type InboxOrderItem } from '@/lib/mail-store';
import { escapeHtml, getZohoConfig, sendViaZoho } from '@/lib/zoho-mailer';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const DELIVERY_COSTS = {
  kurier: { pln: 24, gbp: 6, label: 'Kurier (18+ ID Verification)' },
  paczkomat: { pln: 19, gbp: 4.75, label: 'InPost Paczkomat (18+ App Verification)' },
  odbior: { pln: 0, gbp: 0, label: 'Odbiór osobisty – Warszawa, ul. Mokotowska 49' },
} as const;

type DeliveryMethodKey = keyof typeof DELIVERY_COSTS;

export async function POST(req: NextRequest) {
  let rawBody: unknown;
  try {
    rawBody = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 });
  }

  if (!rawBody || typeof rawBody !== 'object') {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  const body = rawBody as Record<string, unknown>;
  const zohoCfg = getZohoConfig();
  const id = crypto.randomUUID();
  const createdAt = new Date().toISOString();

  if (body.type === 'contact') {
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const subjectTopic = typeof body.subject === 'string' ? body.subject.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (name.length < 2 || name.length > 120) {
      return NextResponse.json({ error: 'Valid name is required.' }, { status: 400 });
    }
    if (!EMAIL_REGEX.test(email) || email.length > 160) {
      return NextResponse.json({ error: 'Valid email address is required.' }, { status: 400 });
    }
    if (subjectTopic.length < 2 || subjectTopic.length > 160) {
      return NextResponse.json({ error: 'Subject is required.' }, { status: 400 });
    }
    if (message.length < 3 || message.length > 4000) {
      return NextResponse.json({ error: 'Message body is required.' }, { status: 400 });
    }

    const emailSubject = `[godwhiskeys Kontakt] ${subjectTopic} — ${name}`;
    const text = [
      `Nowe zapytanie ze strony godwhiskeys`,
      `Do: ${zohoCfg.email}`,
      `Nadawca: ${name} <${email}>`,
      `Temat: ${subjectTopic}`,
      `Data: ${createdAt}`,
      ``,
      `Wiadomość:`,
      message,
    ].join('\n');

    const html = `
      <div style="font-family: sans-serif; max-width: 600px; color: #121110;">
        <h2 style="margin-bottom: 8px;">Nowe zapytanie ze strony godwhiskeys</h2>
        <p style="font-size: 13px; color: #5C5349; margin-top: 0;">Otrzymano przez formularz kontaktowy (${escapeHtml(createdAt)})</p>
        <hr style="border: 0; border-top: 1px solid #DDD4C7; margin: 16px 0;" />
        <p><strong>Nadawca:</strong> ${escapeHtml(name)} (&lt;${escapeHtml(email)}&gt;)</p>
        <p><strong>Temat:</strong> ${escapeHtml(subjectTopic)}</p>
        <p><strong>Wiadomość:</strong></p>
        <div style="background: #F6F3EE; border: 1px solid #DDD4C7; padding: 14px; white-space: pre-wrap;">${escapeHtml(message)}</div>
      </div>
    `;

    const zohoResult = await sendViaZoho({
      subject: emailSubject,
      text,
      html,
      replyTo: email,
    });

    const saved = appendInboxMessage({
      id,
      type: 'contact',
      to: zohoCfg.email,
      fromName: name,
      fromEmail: email,
      subject: emailSubject,
      bodyText: message,
      zohoStatus: zohoResult.status,
      zohoMessageId: zohoResult.messageId,
      zohoError: zohoResult.error,
      createdAt,
      read: false,
    });

    return NextResponse.json({
      ok: true,
      id: saved.id,
      zohoStatus: saved.zohoStatus,
      zohoEmail: zohoCfg.email,
      createdAt: saved.createdAt,
    });
  }

  if (body.type === 'order') {
    const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
    const city = typeof body.city === 'string' ? body.city.trim() : '';
    const deliveryKey =
      typeof body.deliveryMethod === 'string' && body.deliveryMethod in DELIVERY_COSTS
        ? (body.deliveryMethod as DeliveryMethodKey)
        : null;
    const ageConfirmed = body.ageConfirmed === true;
    const currency: Currency = body.currency === 'GBP' ? 'GBP' : 'PLN';
    const rawItems = Array.isArray(body.items) ? body.items : [];

    if (!ageConfirmed) {
      return NextResponse.json({ error: '18+ age verification confirmation is required.' }, { status: 400 });
    }
    if (!deliveryKey) {
      return NextResponse.json({ error: 'Valid delivery method is required.' }, { status: 400 });
    }
    if (fullName.length < 2 || fullName.length > 120 || phone.length < 5 || phone.length > 40) {
      return NextResponse.json({ error: 'Recipient name and phone number are required.' }, { status: 400 });
    }
    if (deliveryKey !== 'odbior' && (city.length < 2 || city.length > 120)) {
      return NextResponse.json({ error: 'Delivery city and postal code are required.' }, { status: 400 });
    }
    if (rawItems.length === 0 || rawItems.length > 50) {
      return NextResponse.json({ error: 'Cart must contain at least one bottle.' }, { status: 400 });
    }

    const verifiedItems: InboxOrderItem[] = [];
    let subtotal = 0;

    for (const entry of rawItems) {
      if (!entry || typeof entry !== 'object') {
        return NextResponse.json({ error: 'Invalid cart item.' }, { status: 400 });
      }
      const slug = (entry as Record<string, unknown>).slug;
      const quantity = (entry as Record<string, unknown>).quantity;
      if (
        typeof slug !== 'string' ||
        typeof quantity !== 'number' ||
        !Number.isInteger(quantity) ||
        quantity < 1 ||
        quantity > 99
      ) {
        return NextResponse.json({ error: 'Invalid item quantity.' }, { status: 400 });
      }
      const product = WHISKEY_PRODUCTS.find((p) => p.slug === slug);
      if (!product) {
        return NextResponse.json({ error: 'Product not found in catalogue.' }, { status: 400 });
      }
      const unitPrice = getProductPrice(product, currency);
      const lineTotal = unitPrice * quantity;
      subtotal += lineTotal;
      verifiedItems.push({
        name: product.name,
        quantity,
        volumeMl: product.volumeMl,
        lineTotalFormatted: formatMoney(lineTotal, currency),
      });
    }

    const shippingCost =
      currency === 'GBP' ? DELIVERY_COSTS[deliveryKey].gbp : DELIVERY_COSTS[deliveryKey].pln;
    const total = subtotal + shippingCost;
    const totalFormatted = formatMoney(total, currency);
    const shippingFormatted = formatMoney(shippingCost, currency);
    const deliveryLabel = DELIVERY_COSTS[deliveryKey].label;
    const orderNumber = `DWP-${crypto.randomInt(100000, 999999)}`;

    const emailSubject = `[godwhiskeys Zamówienie ${orderNumber}] ${fullName} — ${totalFormatted}`;
    const itemsLines = verifiedItems
      .map((item) => `- ${item.quantity}x ${item.name} (${item.volumeMl} ml) — ${item.lineTotalFormatted}`)
      .join('\n');

    const text = [
      `Nowe zamówienie 18+ w godwhiskeys`,
      `Numer referencyjny: ${orderNumber}`,
      `Data: ${createdAt}`,
      `Odbiorca: ${fullName}`,
      `Telefon: ${phone}`,
      `Metoda dostawy: ${deliveryLabel}`,
      ...(deliveryKey !== 'odbior' ? [`Miasto i kod pocztowy: ${city}`] : []),
      `Oświadczenie pełnoletności 18+: Potwierdzone`,
      ``,
      `Zamówione pozycje:`,
      itemsLines,
      ``,
      `Dostawa: ${shippingFormatted}`,
      `Suma (${currency}): ${totalFormatted}`,
    ].join('\n');

    const htmlItems = verifiedItems
      .map(
        (item) =>
          `<li>${item.quantity} &times; <strong>${escapeHtml(item.name)}</strong> (${item.volumeMl} ml) &mdash; ${escapeHtml(item.lineTotalFormatted)}</li>`
      )
      .join('');

    const html = `
      <div style="font-family: sans-serif; max-width: 620px; color: #121110;">
        <h2 style="margin-bottom: 6px;">Nowe zamówienie ${escapeHtml(orderNumber)} (18+)</h2>
        <p style="font-size: 13px; color: #5C5349; margin-top: 0;">Złożono ${escapeHtml(createdAt)}</p>
        <hr style="border: 0; border-top: 1px solid #DDD4C7; margin: 16px 0;" />
        <p><strong>Odbiorca:</strong> ${escapeHtml(fullName)}</p>
        <p><strong>Telefon:</strong> ${escapeHtml(phone)}</p>
        <p><strong>Dostawa:</strong> ${escapeHtml(deliveryLabel)}</p>
        ${deliveryKey !== 'odbior' ? `<p><strong>Adres / Miasto:</strong> ${escapeHtml(city)}</p>` : ''}
        <p><strong>Weryfikacja 18+:</strong> Oświadczenie zaakceptowane</p>
        <h3 style="margin-top: 18px; margin-bottom: 8px;">Pozycje zamówienia</h3>
        <ul style="padding-left: 20px; line-height: 1.6;">${htmlItems}</ul>
        <p style="margin-top: 16px;"><strong>Dostawa:</strong> ${escapeHtml(shippingFormatted)}</p>
        <p style="font-size: 16px;"><strong>Suma do zapłaty:</strong> ${escapeHtml(totalFormatted)}</p>
      </div>
    `;

    const zohoResult = await sendViaZoho({
      subject: emailSubject,
      text,
      html,
    });

    const saved = appendInboxMessage({
      id,
      type: 'order',
      to: zohoCfg.email,
      fromName: fullName,
      phone,
      subject: emailSubject,
      bodyText: text,
      orderNumber,
      deliveryMethod: deliveryLabel,
      city: deliveryKey !== 'odbior' ? city : undefined,
      currency,
      totalFormatted,
      items: verifiedItems,
      zohoStatus: zohoResult.status,
      zohoMessageId: zohoResult.messageId,
      zohoError: zohoResult.error,
      createdAt,
      read: false,
    });

    return NextResponse.json({
      ok: true,
      id: saved.id,
      orderNumber,
      zohoStatus: saved.zohoStatus,
      zohoEmail: zohoCfg.email,
      createdAt: saved.createdAt,
    });
  }

  return NextResponse.json({ error: 'Unsupported submission type.' }, { status: 400 });
}
