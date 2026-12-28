'use client';

import { motion } from 'motion/react';
import { CheckCircle2, ChevronDown, CreditCard, ShoppingBag, Truck } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useState } from 'react';
import { PURCHASE_FAQ } from './faq';
import { towelItem, trackEvent, trialItem } from '@/src/lib/gtag';
import {
  calcOrder,
  FREE_SHIPPING_THRESHOLD,
  PIECES_PER_SET,
  SHIPPING_FEE,
  TOWEL_UNIT_PRICE,
  TRIAL_PIECES,
  TRIAL_PRICE,
} from '@/src/lib/pricing';

// 決済画面へ進む前に選んだ内容（"trial" またはセット数）を控え、戻ってきたときの購入計測に使う
const PENDING_KEY = 'opremium_pending_checkout';

type Plan = 'trial' | 'regular';

// ?plan=trial で開いたらお試しセットを選んだ状態にする（ページ内のリンクで切り替わった場合も追従）
function PlanFromQuery({ onPlan }: { onPlan: (plan: Plan) => void }) {
  const plan = useSearchParams().get('plan');
  useEffect(() => {
    if (plan === 'trial' || plan === 'regular') onPlan(plan);
  }, [plan, onPlan]);
  return null;
}

export default function Purchase() {
  const [plan, setPlan] = useState<Plan>('regular');
  const [quantity, setQuantity] = useState(1);
  const isTrial = plan === 'trial';
  const unitPriceTaxIncluded = TOWEL_UNIT_PRICE;
  const order = calcOrder(quantity);
  const setPrice = TOWEL_UNIT_PRICE * PIECES_PER_SET;
  const setsToFreeShipping = Math.ceil((FREE_SHIPPING_THRESHOLD - order.subtotal) / setPrice);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [returnStatus, setReturnStatus] = useState<'success' | 'cancel' | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const status = params.get('status');
    if (status !== 'success' && status !== 'cancel') return;
    setReturnStatus(status);
    if (status !== 'success') return;

    // 再読み込みで二重に数えないよう、控えがあるときだけ一度送る
    const pending = window.sessionStorage.getItem(PENDING_KEY);
    if (!pending) return;
    window.sessionStorage.removeItem(PENDING_KEY);
    if (pending === 'trial') {
      trackEvent('purchase', {
        transaction_id: params.get('session_id') || undefined,
        currency: 'JPY',
        value: TRIAL_PRICE,
        shipping: 0,
        items: [trialItem()],
      });
      return;
    }
    const sets = Number(pending);
    if (!Number.isFinite(sets) || sets <= 0) return;
    const bought = calcOrder(sets);
    trackEvent('purchase', {
      transaction_id: params.get('session_id') || undefined,
      currency: 'JPY',
      value: bought.subtotal,
      shipping: bought.shipping,
      items: [towelItem(sets)],
    });
  }, []);

  async function handleCheckout() {
    setErrorMessage(null);
    setIsLoading(true);
    trackEvent(
      'begin_checkout',
      isTrial
        ? { currency: 'JPY', value: TRIAL_PRICE, items: [trialItem()] }
        : { currency: 'JPY', value: order.subtotal, items: [towelItem(quantity)] },
    );
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(isTrial ? { plan: 'trial' } : { plan: 'regular', quantity }),
      });

      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) {
        throw new Error(data.error || '決済セッションの作成に失敗しました。');
      }

      window.sessionStorage.setItem(PENDING_KEY, isTrial ? 'trial' : String(quantity));
      window.location.assign(data.url);
    } catch (e) {
      setErrorMessage(e instanceof Error ? e.message : 'エラーが発生しました。');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="bg-white min-h-screen">
      <Suspense fallback={null}>
        <PlanFromQuery onPlan={setPlan} />
      </Suspense>
      <section className="relative py-24 sm:py-32 bg-brand-green-light/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-2xl sm:text-4xl md:text-5xl text-gray-900 mb-4 sm:mb-6 tracking-widest break-words sm:break-keep"
          >
            ご購入
          </motion.h1>
          <motion.div
            initial={false}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="w-16 h-0.5 bg-brand-green mx-auto"
          />
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {returnStatus === 'success' && (
            <div className="mb-10 rounded-2xl border border-brand-green/30 bg-brand-green-light/20 p-6 sm:p-8 text-center">
              <CheckCircle2 className="w-10 h-10 text-brand-green mx-auto mb-4" />
              <p className="font-serif text-xl text-gray-900 mb-3">ご注文ありがとうございました</p>
              <p className="text-sm text-gray-600 leading-relaxed">
                決済が完了しました。ご注文確定後、3営業日以内に発送いたします。<br className="hidden sm:inline" />
                ご不明な点はお問い合わせフォームからご連絡ください。
              </p>
            </div>
          )}
          {returnStatus === 'cancel' && (
            <div className="mb-10 rounded-2xl border border-gray-200 bg-gray-50 p-6 text-center text-sm text-gray-600">
              お手続きは完了していません。内容をご確認のうえ、もう一度お進みください。
            </div>
          )}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-5">
              <div className="md:col-span-2 bg-gray-50 p-6 sm:p-8 border-b md:border-b-0 md:border-r border-gray-100">
                <div className="aspect-square rounded-xl overflow-hidden mb-6 bg-white border border-gray-100 relative">
                  <Image
                    src="/images/o-premium-face-towel-main.webp"
                    alt="O PREMIUM 歯科専用フェイスタオル"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <h2 className="font-serif text-xl text-gray-900 mb-2">O PREMIUM（オー・プレミアム）</h2>
                <p className="text-sm text-gray-500 mb-4">グレー / 穴あき仕様</p>
                <div className="text-2xl text-brand-green font-serif">
                  ¥{unitPriceTaxIncluded.toLocaleString()}{' '}
                  <span className="text-xs text-gray-500 font-sans">/ 枚 (税込)</span>
                </div>
                <p className="mt-2 text-xs text-gray-500">お試しセット（{TRIAL_PIECES}枚）¥{TRIAL_PRICE.toLocaleString()}（税込・送料込み）</p>
              </div>

              <div className="md:col-span-3 p-6 sm:p-8 md:p-12">
                <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                  <fieldset>
                    <legend className="block text-sm font-medium text-gray-700 mb-4">ご購入方法</legend>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {([
                        {
                          value: 'trial' as const,
                          title: `お試しセット（${TRIAL_PIECES}枚）`,
                          price: `¥${TRIAL_PRICE.toLocaleString()}`,
                          note: '税込・送料込み／初めての方に',
                        },
                        {
                          value: 'regular' as const,
                          title: '通常購入（10枚単位）',
                          price: `¥${(TOWEL_UNIT_PRICE * PIECES_PER_SET).toLocaleString()}〜`,
                          note: `1枚¥${TOWEL_UNIT_PRICE.toLocaleString()}（税込）`,
                        },
                      ]).map((option) => (
                        <label
                          key={option.value}
                          className={`block cursor-pointer rounded-lg border p-4 transition-colors ${
                            plan === option.value
                              ? 'border-brand-green bg-brand-green-light/20 ring-1 ring-brand-green'
                              : 'border-gray-200 hover:bg-gray-50'
                          }`}
                        >
                          <input
                            type="radio"
                            name="plan"
                            value={option.value}
                            checked={plan === option.value}
                            onChange={() => setPlan(option.value)}
                            className="sr-only"
                          />
                          <span className="block text-sm font-medium text-gray-900">{option.title}</span>
                          <span className="block mt-1 text-xl font-serif text-brand-green">{option.price}</span>
                          <span className="block mt-1 text-xs text-gray-500">{option.note}</span>
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  {isTrial ? (
                    <div className="bg-brand-green-light/30 rounded-lg p-6 space-y-3">
                      <div className="flex justify-between text-sm text-gray-700">
                        <span>お試しセット（{TRIAL_PIECES}枚）</span>
                        <span>¥{TRIAL_PRICE.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-sm text-gray-700">
                        <span>送料</span>
                        <span>込み</span>
                      </div>
                      <div className="flex justify-between items-end gap-4 pt-3 border-t border-brand-green/20">
                        <span className="text-base font-medium text-gray-900">合計金額（税込）</span>
                        <span className="text-3xl font-serif text-brand-green shrink-0">¥{TRIAL_PRICE.toLocaleString()}</span>
                      </div>
                      <p className="text-xs text-gray-600">
                        実際の肌触りや吸水性、穴の大きさをお確かめいただくためのセットです。1回のご注文につき1セットとなります。
                      </p>
                    </div>
                  ) : (
                    <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-4">
                      数量 <span className="text-xs text-gray-500 font-normal ml-2">※10枚単位でのご注文となります</span>
                    </label>
                    <div className="flex items-center space-x-4">
                      <select
                        value={quantity}
                        onChange={(e) => setQuantity(Number(e.target.value))}
                        className="block w-full max-w-[200px] rounded-md border-gray-300 shadow-sm focus:border-brand-green focus:ring-brand-green sm:text-sm py-3 px-4 border"
                      >
                        {[1, 2, 3, 4, 5, 10, 20].map((num) => (
                          <option key={num} value={num}>{num * 10}枚セット</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="bg-brand-green-light/30 rounded-lg p-6 space-y-3">
                    <div className="flex justify-between text-sm text-gray-700">
                      <span>商品代金（{quantity * PIECES_PER_SET}枚）</span>
                      <span>¥{order.subtotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-sm text-gray-700">
                      <span>送料（全国一律）</span>
                      <span>{order.shipping === 0 ? '無料' : `¥${order.shipping.toLocaleString()}`}</span>
                    </div>
                    <div className="flex justify-between items-end gap-4 pt-3 border-t border-brand-green/20">
                      <span className="text-base font-medium text-gray-900">合計金額（税込）</span>
                      <span className="text-3xl font-serif text-brand-green shrink-0">
                        ¥{order.total.toLocaleString()}
                      </span>
                    </div>
                    <p className="text-xs text-gray-600">
                      {order.shipping === 0
                        ? `商品代金が¥${FREE_SHIPPING_THRESHOLD.toLocaleString()}以上のため、送料無料です。`
                        : `送料は全国一律¥${SHIPPING_FEE.toLocaleString()}です。あと${setsToFreeShipping * PIECES_PER_SET}枚（¥${FREE_SHIPPING_THRESHOLD.toLocaleString()}以上）で送料無料になります。`}
                    </p>
                  </div>
                    </>
                  )}

                  {errorMessage && (
                    <div className="bg-red-50 text-red-700 text-sm rounded-md px-4 py-3">
                      {errorMessage}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={handleCheckout}
                    disabled={isLoading}
                    className="w-full flex items-center justify-center px-8 py-4 text-base font-medium tracking-widest text-white bg-brand-green hover:bg-brand-green-dark transition-colors rounded-sm shadow-md disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    <ShoppingBag className="w-5 h-5 mr-2" />
                    {isLoading ? '決済画面へ移動中…' : '購入手続きへ進む'}
                  </button>

                  <ul className="space-y-2 text-xs text-gray-600">
                    <li className="flex items-start gap-2">
                      <CreditCard className="w-4 h-4 text-brand-green shrink-0 mt-0.5" />
                      お支払いはクレジットカード（Stripeの安全な決済画面）
                    </li>
                    <li className="flex items-start gap-2">
                      <Truck className="w-4 h-4 text-brand-green shrink-0 mt-0.5" />
                      ご注文確定後、3営業日以内に発送（日本国内のみ）
                    </li>
                  </ul>
                </form>
              </div>
            </div>
          </div>

          <div className="mt-16 sm:mt-20">
            <h2 className="font-serif text-xl sm:text-2xl text-gray-900 text-center mb-8 tracking-widest">よくある質問</h2>
            <div className="divide-y divide-gray-100 border-y border-gray-100">
              {PURCHASE_FAQ.map((item) => (
                <details key={item.q} className="group py-5">
                  <summary className="flex items-center justify-between gap-4 cursor-pointer list-none text-sm sm:text-base font-medium text-gray-900">
                    <span>
                      <span className="text-brand-green font-serif mr-2">Q.</span>
                      {item.q}
                    </span>
                    <ChevronDown className="w-5 h-5 text-gray-400 shrink-0 transition-transform group-open:rotate-180" />
                  </summary>
                  <div className="mt-3 pl-6 text-sm text-gray-600 leading-relaxed">
                    <p>{item.a}</p>
                    {item.link && (
                      <Link href={item.link.href} className="inline-block mt-2 text-brand-green hover:text-brand-green-dark underline underline-offset-4">
                        {item.link.label}
                      </Link>
                    )}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
