'use client';

import { motion } from 'motion/react';
import { ExternalLink, Quote, Stethoscope } from 'lucide-react';
import Image from 'next/image';

export default function Reviews() {
  const clinicLogo = '/images/ueda-clinic-logo.webp';
  const clinicUrl = 'https://udc-kens.net/';
  const reviews: {
    clinic: string;
    role: string;
    name: string;
    image?: string; // ロゴの掲載許可がない医院は省略（アイコンを表示）
    url: string;
    quote: string;
    text: string;
  }[] = [
    {
      clinic: '医療法人UDC うえだ歯科クリニック',
      role: '理事長',
      name: '植田憲太郎先生',
      image: clinicLogo,
      url: clinicUrl,
      quote: '患者様からの反応も良く、導入してよかったと感じています',
      text: '患者様からの反応も良く、導入してよかったと感じています。吸水性が高く、水はねや飛沫をしっかり防げるため、治療中の快適さが向上しました。こうした細かな配慮が、医院の印象や信頼につながっていると実感しています。',
    },
    {
      clinic: '三宮はともとデンタルクリニック',
      role: '院長',
      name: '波戸本亮先生',
      image: '/images/hatomoto-clinic-logo.webp',
      url: 'https://hatomoto-dc.com/',
      quote: 'はじめて触れた際にはその優しい触り心地に驚きました',
      text: 'タオルの肌触りが本当に良く、はじめて触れた際にはその優しい触り心地に驚きました。目元だけにタオルをかける場合、施術中にずれてしまうことがありますが、こちらのタオルは口元がO字に開いた形状で広範囲をしっかりカバーできるため、施術中もずれにくく快適に使用できます。吸水性にも優れており、日々の診療でも使いやすさを実感しています。患者さまのお顔に直接触れるものだからこそ、品質の高さを実感しております。また、対応も迅速かつ丁寧で、いつも信頼してお願いできる会社様です。今後ともよろしくお願いいたします。',
    },
    {
      clinic: '医療法人UDC うえだ歯科クリニック',
      role: '歯科衛生士',
      name: 'Uさん',
      image: clinicLogo,
      url: clinicUrl,
      quote: '目元にかけた際のフィット感が良く、ズレにくく使いやすい',
      text: '実際に使用してみて、患者さんの目元にかけた際のフィット感が良く、ズレにくく使いやすいと感じました。また、肌触りも柔らかく、見た目にも清潔感があるため、患者さんにも安心してお使いいただける良いタオルだと思います。',
    },
    {
      clinic: '医療法人UDC うえだ歯科クリニック',
      role: '歯科衛生士',
      name: 'Tさん',
      image: clinicLogo,
      url: clinicUrl,
      quote: '何度洗ってもモケモケにならず、ふわふわで気持ち良い',
      text: '何度洗ってもモケモケにならず、ふわふわで気持ち良いです(^^) 穴の大きさも丁度よく施術の邪魔にならず、快適です★☺ 患者様の目元に安心して使用させてもらっています♫',
    },
  ];

  return (
    <div className="bg-white min-h-screen">
      <section className="relative py-24 sm:py-32 bg-brand-green-light/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-2xl sm:text-4xl md:text-5xl text-gray-900 mb-4 sm:mb-6 tracking-widest break-words sm:break-keep"
          >
            導入事例・口コミ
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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-12">
            {reviews.map((review, idx) => (
              <motion.div
                key={idx}
                initial={false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-100 relative"
              >
                <Quote className="absolute top-6 right-6 w-10 h-10 text-brand-green-light/50" />

                <div className="flex items-center gap-4 mb-6">
                  <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-brand-green-light shrink-0 bg-white">
                    {review.image ? (
                      <Image
                        src={review.image}
                        alt={review.clinic}
                        fill
                        className="object-contain p-2"
                        sizes="64px"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-brand-green-light/20">
                        <Stethoscope className="w-7 h-7 text-brand-green" aria-hidden />
                      </div>
                    )}
                  </div>
                  <div>
                    <p className="text-xs text-brand-green font-medium mb-1">{review.clinic}</p>
                    <p className="text-sm font-medium text-gray-900">{[review.role, review.name].filter(Boolean).join(' ')}</p>
                  </div>
                </div>

                <a
                  href={review.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-brand-green hover:text-brand-green-dark transition-colors tracking-widest mb-4"
                >
                  クリニック公式サイトを見る
                  <ExternalLink className="w-4 h-4" />
                </a>

                <h3 className="font-serif text-lg text-gray-900 mb-4 leading-snug">
                  「{review.quote}」
                </h3>

                <p className="text-sm text-gray-600 leading-relaxed">
                  {review.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
