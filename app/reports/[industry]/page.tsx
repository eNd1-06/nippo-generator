"use client";

import { useState } from "react";
import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { industries, getIndustryBySlug } from "@/data/industries";

const STYLE_OPTIONS = [
  { value: "formal", label: "丁寧（敬語）" },
  { value: "normal", label: "標準" },
  { value: "concise", label: "簡潔" },
];

export default function IndustryPage() {
  const params = useParams();
  const slug = params.industry as string;
  const ind = getIndustryBySlug(slug);
  if (!ind) notFound();

  const [tasks, setTasks] = useState(ind.example.tasks);
  const [issues, setIssues] = useState(ind.example.issues);
  const [tomorrow, setTomorrow] = useState(ind.example.tomorrow);
  const [style, setStyle] = useState("normal");
  const [report, setReport] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const generate = async () => {
    if (!tasks.trim()) {
      setError("今日やったことを入力してください");
      return;
    }
    setLoading(true);
    setError("");
    setReport("");

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ industry: ind.name, tasks, issues, tomorrow, style }),
      });
      const data = await res.json();
      if (data.error) {
        setError(data.error);
      } else {
        setReport(data.report || "");
      }
    } catch {
      setError("通信エラーが発生しました");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(report);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center gap-3">
          <Link href="/reports" className="text-sm text-blue-600 hover:text-blue-700">← 業種一覧</Link>
          <span className="text-gray-300">|</span>
          <span className="text-sm text-gray-600">{ind.emoji} {ind.name}の日報</span>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-6 space-y-4">
        <div>
          <h1 className="text-xl font-bold text-gray-900">{ind.emoji} {ind.name}の日報テンプレート【AI自動生成】</h1>
          <p className="text-sm text-gray-500 mt-1">{ind.description}内容を編集してそのまま生成できます。</p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 p-5 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">今日やったこと <span className="text-red-500">*</span></label>
            <textarea
              value={tasks}
              onChange={(e) => setTasks(e.target.value)}
              rows={4}
              placeholder={ind.placeholder.tasks}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">課題・問題点（任意）</label>
            <textarea
              value={issues}
              onChange={(e) => setIssues(e.target.value)}
              rows={2}
              placeholder={ind.placeholder.issues}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">明日の予定（任意）</label>
            <textarea
              value={tomorrow}
              onChange={(e) => setTomorrow(e.target.value)}
              rows={2}
              placeholder={ind.placeholder.tomorrow}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">文体</label>
            <div className="flex gap-2">
              {STYLE_OPTIONS.map((s) => (
                <button
                  key={s.value}
                  onClick={() => setStyle(s.value)}
                  className={`flex-1 py-2 rounded-xl text-sm font-medium transition-all border ${
                    style === s.value
                      ? "bg-blue-600 border-blue-600 text-white"
                      : "bg-white border-gray-200 text-gray-600 hover:border-blue-300"
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={generate}
            disabled={loading}
            className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed rounded-xl font-bold text-white transition-all text-sm"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                </svg>
                生成中...
              </span>
            ) : (
              "日報を自動生成する"
            )}
          </button>

          {error && <p className="text-red-500 text-sm text-center">{error}</p>}
        </div>

        {report && (
          <div className="bg-white rounded-2xl border border-gray-200 p-5">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-semibold text-gray-900 text-sm">生成された日報</h2>
              <button
                onClick={copyToClipboard}
                className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-all border ${
                  copied
                    ? "bg-green-50 text-green-600 border-green-200"
                    : "bg-white text-gray-600 border-gray-200 hover:border-blue-300"
                }`}
              >
                {copied ? "✓ コピーしました" : "コピー"}
              </button>
            </div>
            <pre className="text-sm text-gray-800 whitespace-pre-wrap leading-relaxed font-sans">{report}</pre>
            <button
              onClick={generate}
              className="mt-4 w-full py-2 border border-gray-200 hover:border-blue-300 rounded-xl text-sm text-gray-500 hover:text-blue-600 transition-all"
            >
              もう一度生成する
            </button>
          </div>
        )}

        {/* 他の業種 */}
        <div className="bg-white rounded-2xl border border-gray-200 p-5">
          <h2 className="font-semibold text-gray-900 text-sm mb-3">他の業種のテンプレート</h2>
          <div className="grid grid-cols-3 gap-2">
            {industries.filter((i) => i.slug !== slug).slice(0, 6).map((i) => (
              <Link
                key={i.slug}
                href={`/reports/${i.slug}`}
                className="flex flex-col items-center py-3 px-2 rounded-xl border border-gray-100 hover:border-blue-200 hover:bg-blue-50 transition-colors text-center"
              >
                <span className="text-xl mb-1">{i.emoji}</span>
                <span className="text-xs text-gray-600 font-medium">{i.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <footer className="border-t border-gray-200 mt-4">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-center gap-6 text-xs text-gray-400">
          <Link href="/" className="hover:text-gray-600">トップ</Link>
          <Link href="/privacy" className="hover:text-gray-600">プライバシーポリシー</Link>
        </div>
      </footer>
    </main>
  );
}
