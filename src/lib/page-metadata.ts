import type { Metadata } from 'next';

// 各ページのタイトル・説明文・正規URL・SNS共有用の情報をまとめて作る
export function pageMetadata(path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      siteName: 'O PREMIUM（オー・プレミアム）',
      locale: 'ja_JP',
      title,
      description,
      url: path,
    },
  };
}
