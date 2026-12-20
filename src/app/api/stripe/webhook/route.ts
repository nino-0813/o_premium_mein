import { NextResponse } from 'next/server';
import Stripe from 'stripe';
import { google } from 'googleapis';
import { getStripeServer } from '@/src/lib/stripe';
import { notifyReception } from '@/src/lib/notify-reception';
import { PURCHASE_HEADER, PURCHASE_LAST_COLUMN, buildPurchaseRow } from '@/src/lib/purchase-row';

export const runtime = 'nodejs';

// 新しく書き込んだときだけ true を返す（再送された通知では false）
async function appendPurchaseRow(session: Stripe.Checkout.Session): Promise<boolean> {
  const credentialsJson = process.env.GOOGLE_SHEETS_CREDENTIALS_JSON;
  const sheetId = process.env.GOOGLE_SHEET_ID;
  const sheetName = process.env.GOOGLE_PURCHASE_SHEET_NAME || '購入履歴';

  if (!credentialsJson || !sheetId) {
    throw new Error('Missing GOOGLE_SHEETS_CREDENTIALS_JSON or GOOGLE_SHEET_ID');
  }

  const credentials = JSON.parse(credentialsJson);
  const auth = new google.auth.GoogleAuth({
    credentials: {
      client_email: credentials.client_email,
      private_key: credentials.private_key?.replace(/\\n/g, '\n'),
    },
    scopes: ['https://www.googleapis.com/auth/spreadsheets'],
  });

  const sheets = google.sheets({ version: 'v4', auth });
  const range = `'${sheetName}'!A:${PURCHASE_LAST_COLUMN}`;

  // Stripeは同じ通知を再送することがあるので、決済IDが既にあれば書かない
  const existing = await sheets.spreadsheets.values.get({
    spreadsheetId: sheetId,
    range: `'${sheetName}'!A:B`,
  });
  const rows = existing.data.values ?? [];
  if (rows.some((row) => row[1] === session.id)) return false;

  const values: string[][] = [];
  if (rows.length === 0) values.push([...PURCHASE_HEADER]);
  values.push(buildPurchaseRow(session));

  await sheets.spreadsheets.values.append({
    spreadsheetId: sheetId,
    range,
    valueInputOption: 'USER_ENTERED',
    insertDataOption: 'INSERT_ROWS',
    requestBody: { values },
  });
  return true;
}

export async function POST(req: Request) {
  try {
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
    if (!webhookSecret) {
      return NextResponse.json(
        { error: 'Missing STRIPE_WEBHOOK_SECRET' },
        { status: 500 }
      );
    }

    const signature = req.headers.get('stripe-signature');
    if (!signature) {
      return NextResponse.json({ error: 'Missing stripe-signature' }, { status: 400 });
    }

    const rawBody = await req.text();
    const stripe = getStripeServer();

    const event = stripe.webhooks.constructEvent(
      rawBody,
      signature,
      webhookSecret
    ) as Stripe.Event;

    if (event.type === 'checkout.session.completed') {
      const session = event.data.object as Stripe.Checkout.Session;

      // 通知の失敗で決済の記録を失敗扱いにしない（notifyReceptionは例外を投げない）
      if (await appendPurchaseRow(session)) {
        await notifyReception('purchase');
      }
    }

    return NextResponse.json({ received: true });
  } catch (err) {
    console.error('Stripe webhook error:', err);
    return NextResponse.json({ error: 'Webhook handler failed' }, { status: 400 });
  }
}

