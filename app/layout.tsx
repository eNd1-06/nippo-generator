import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI日報ジェネレーター【無料】業務内容を入力するだけで日報を自動生成",
  description: "今日やったことを入力するだけでAIが日報を自動生成。営業・ITエンジニア・介護・製造業など業種別テンプレートあり。無料で使えるAI日報作成ツールです。",
  verification: {
    google: "X6orpG-UcJpIZWQ8kOvac6XrXv7_GocQWCtvzKjtPw0",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
