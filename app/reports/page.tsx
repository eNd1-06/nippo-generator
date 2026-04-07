import Link from "next/link";
import type { Metadata } from "next";
import { industries } from "@/data/industries";

export const metadata: Metadata = {
  title: "業種別AI日報テンプレート一覧【無料】営業・IT・介護・製造業など12業種",
  description: "営業・ITエンジニア・介護・製造業など12業種の日報テンプレートを無料提供。AIが自動生成するので、コピーして使うだけで日報が完成します。",
};

export default function ReportsPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center gap-3">
          <Link href="/" className="text-sm text-blue-600 hover:text-blue-700">← トップへ</Link>
          <span className="text-gray-300">|</span>
          <span className="text-sm text-gray-600 font-medium">業種別テンプレート</span>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-6">
        <h1 className="text-xl font-bold text-gray-900 mb-1">業種別AI日報テンプレート</h1>
        <p className="text-sm text-gray-500 mb-6">業種を選んで、そのまま日報を自動生成できます。</p>

        <div className="grid grid-cols-1 gap-3">
          {industries.map((ind) => (
            <Link
              key={ind.slug}
              href={`/reports/${ind.slug}`}
              className="bg-white rounded-xl border border-gray-200 p-4 hover:border-blue-200 hover:bg-blue-50 transition-colors flex items-center gap-4"
            >
              <span className="text-2xl">{ind.emoji}</span>
              <div className="flex-1">
                <p className="font-semibold text-gray-900 text-sm">{ind.name}の日報テンプレート</p>
                <p className="text-xs text-gray-500 mt-0.5">{ind.description}</p>
              </div>
              <span className="text-xs text-blue-600 font-medium flex-shrink-0">使う →</span>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
