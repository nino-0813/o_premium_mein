import { NextResponse } from 'next/server';
import { getStripeServer } from '@/src/lib/stripe';
import { calcOrder, FREE_SHIPPING_THRESHOLD, PIECES_PER_SET, TOWEL_UNIT_PRICE, TRIAL_PIECES, TRIAL_PRICE } from '@/src/lib/pricing';

type CheckoutRequestBody = {
  plan?: 'regular' | 'trial'; // trial = お試しセット（3枚・送料込み）
  quantity: number; // "10枚セット" のセット数（通常購入のみ）
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<CheckoutRequestBody>;
    const isTrial = body.plan === 'trial';
    const quantity = isTrial ? 1 : Number(body.quantity);

    if (!Number.isFinite(quantity) || quantity <= 0 || !Number.isInteger(quantity)) {
      return NextResponse.json({ error: '数量が不正です。' }, { status: 400 });
    }

    const origin = request.headers.get('origin') ?? 'http://localhost:3000';

    // 表示の合計金額に合わせて「税込み単価」で課金（¥1000 + 10% = ¥1100）
    const unitAmountJpyTaxIncluded = TOWEL_UNIT_PRICE;
    const piecesPerSet = PIECES_PER_SET;
    // 送料は全国一律800円、商品代が税込30,000円以上なら無料
    const { shipping } = isTrial ? { shipping: 0 } : calcOrder(quantity);

    const stripe = getStripeServer();
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      success_url: `${origin}/purchase?status=success&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/purchase?status=cancel`,
      customer_creation: 'if_required',
      billing_address_collection: 'required',
      // 発送と連絡に使うので、電話番号と配送先も入力してもらう
      phone_number_collection: { enabled: true },
      shipping_address_collection: { allowed_countries: ['JP'] },
      shipping_options: [
        {
          shipping_rate_data: {
            type: 'fixed_amount',
            fixed_amount: { amount: shipping, currency: 'jpy' },
            display_name: isTrial
              ? '送料込み（お試しセット）'
              : shipping === 0
                ? `送料無料（${FREE_SHIPPING_THRESHOLD.toLocaleString('ja-JP')}円以上のご注文）`
                : '送料（全国一律）',
          },
        },
      ],
      line_items: isTrial
        ? [
            {
              price_data: {
                currency: 'jpy',
                product_data: {
                  name: `O PREMIUM（オー・プレミアム）お試しセット ${TRIAL_PIECES}枚（グレー / 穴あき仕様・送料込み）`,
                },
                unit_amount: TRIAL_PRICE,
              },
              quantity: 1,
            },
          ]
        : [
            {
              price_data: {
                currency: 'jpy',
                product_data: {
                  name: 'O PREMIUM（オー・プレミアム）歯科専用フェイスタオル（グレー / 穴あき仕様）',
                },
                unit_amount: unitAmountJpyTaxIncluded,
              },
              quantity: quantity * piecesPerSet,
            },
          ],
      metadata: isTrial
        ? { plan: 'trial', sets: 'お試しセット', pieces: String(TRIAL_PIECES) }
        : { plan: 'regular', sets: String(quantity), pieces: String(quantity * piecesPerSet) },
    });

    if (!session.url) {
      return NextResponse.json(
        { error: '決済URLの生成に失敗しました。' },
        { status: 500 }
      );
    }

    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error('Checkout API error:', err);
    return NextResponse.json(
      { error: '決済セッションの作成に失敗しました。' },
      { status: 500 }
    );
  }
}

