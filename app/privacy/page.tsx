import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "プライバシーポリシー | AI日報ジェネレーター",
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-2xl mx-auto px-4 py-3">
          <Link href="/" className="text-sm text-blue-600 hover:text-blue-700">← トップへ戻る</Link>
        </div>
      </header>
      <div className="max-w-2xl mx-auto px-4 py-8 bg-white mt-4 rounded-2xl border border-gray-200">
        <h1 className="text-xl font-bold text-gray-900 mb-6">プライバシーポリシー</h1>
        <div className="space-y-4 text-sm text-gray-600 leading-relaxed">
          <p>本サービス「AI日報ジェネレーター」（以下「当サービス」）は、ユーザーのプライバシーを尊重し、以下の方針に基づいて個人情報を取り扱います。</p>
          <h2 className="font-semibold text-gray-800">入力データの取り扱い</h2>
          <p>ユーザーが入力した業務内容・課題・予定などのテキストは、日報生成のためにGoogle Gemini APIに送信されます。入力データは当サービスのサーバーに保存されません。</p>
          <h2 className="font-semibold text-gray-800">広告について</h2>
          <p>当サービスはGoogle AdSenseを使用しています。Googleはクッキーを使用してユーザーに適切な広告を配信することがあります。</p>
          <h2 className="font-semibold text-gray-800">アクセス解析</h2>
          <p>当サービスはGoogle Analyticsを使用してアクセス情報を収集しています。収集される情報は匿名であり、個人を特定するものではありません。</p>
          <h2 className="font-semibold text-gray-800">免責事項</h2>
          <p>AIが生成した日報はそのまま使用せず、内容を確認・修正した上でご利用ください。生成内容に関するいかなる損害についても責任を負いかねます。</p>
        </div>
      </div>
    </main>
  );
}
