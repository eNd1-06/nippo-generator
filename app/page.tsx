"use client";

import { useState } from "react";
import Link from "next/link";
import { industries } from "@/data/industries";

const STYLE_OPTIONS = [
  { value: "formal", label: "丁寧（敬語）" },
  { value: "normal", label: "標準" },
  { value: "concise", label: "簡潔" },
];

export default function Home() {
  const [industry, setIndustry] = useState("");
  const [tasks, setTasks] = useState("");
  const [issues, setIssues] = useState("");
  const [tomorrow, setTomorrow] = useState("");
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
        body: JSON.stringify({ industry, tasks, issues, tomorrow, style }),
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
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center justify-between">
          <div>
            <h1 className="font-bold text-gray-900 text-lg leading-tight">AI日報ジェネレーター</h1>
            <p className="text-gray-500 text-xs">入力するだけで日報を自動作成・無料</p>
          </div>
          <Link href="/reports" className="text-xs text-blue-600 hover:text-blue-700 font-medium">
            業種別テンプレート →
          </Link>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-6 space-y-4">
        {/* 入力フォーム */}
        <div className="bg-white rounded-2xl border border-gray-200 p-5 space-y-4">

          {/* 業種選択 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">業種（任意）</label>
            <select
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">選択してください（なしでもOK）</option>
              {industries.map((ind) => (
                <option key={ind.slug} value={ind.name}>
                  {ind.emoji} {ind.name}
                </option>
              ))}
            </select>
          </div>

          {/* 今日やったこと */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              今日やったこと <span className="text-red-500">*</span>
            </label>
            <textarea
              value={tasks}
              onChange={(e) => setTasks(e.target.value)}
              rows={4}
              placeholder="例: A社への訪問・商談、提案書の作成、新規リストの整理"
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            />
          </div>

          {/* 課題・問題点 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">課題・問題点（任意）</label>
            <textarea
              value={issues}
              onChange={(e) => setIssues(e.target.value)}
              rows={2}
              placeholder="例: A社の決裁が来月にずれ込みそう"
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            />
          </div>

          {/* 明日の予定 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">明日の予定（任意）</label>
            <textarea
              value={tomorrow}
              onChange={(e) => setTomorrow(e.target.value)}
              rows={2}
              placeholder="例: B社訪問、C社フォローコール"
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            />
          </div>

          {/* 文体 */}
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

          {/* 生成ボタン */}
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
                日報を生成中...
              </span>
            ) : (
              "日報を自動生成する"
            )}
          </button>

          {error && <p className="text-red-500 text-sm text-center">{error}</p>}
        </div>

        {/* 生成結果 */}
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

        {/* 業種別リンク */}
        <div className="bg-white rounded-2xl border border-gray-200 p-5">
          <h2 className="font-semibold text-gray-900 text-sm mb-3">業種別テンプレートから始める</h2>
          <div className="grid grid-cols-3 gap-2">
            {industries.slice(0, 9).map((ind) => (
              <Link
                key={ind.slug}
                href={`/reports/${ind.slug}`}
                className="flex flex-col items-center py-3 px-2 rounded-xl border border-gray-100 hover:border-blue-200 hover:bg-blue-50 transition-colors text-center"
              >
                <span className="text-xl mb-1">{ind.emoji}</span>
                <span className="text-xs text-gray-600 font-medium">{ind.name}</span>
              </Link>
            ))}
          </div>
          <Link href="/reports" className="block text-center text-xs text-blue-600 hover:text-blue-700 mt-3 font-medium">
            すべての業種を見る →
          </Link>
        </div>

        {/* AIツール比較バナー */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl border border-blue-100 p-5">
          <p className="text-xs text-blue-500 font-medium mb-1">業務効率化をもっと進めるなら</p>
          <h2 className="font-bold text-gray-900 text-sm mb-1">AIツール比較サイト</h2>
          <p className="text-xs text-gray-500 mb-3">ChatGPT・Claude・Geminiなど39種のAIツールを日本語対応・料金・機能で徹底比較</p>
          <a
            href="https://ai-tools-compare-ten.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-xs font-medium text-blue-600 hover:text-blue-700 border border-blue-200 hover:border-blue-400 rounded-lg px-4 py-2 bg-white transition-all"
          >
            AIツールを比較する →
          </a>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-200 mt-8">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-center gap-6 text-xs text-gray-400">
          <Link href="/privacy" className="hover:text-gray-600">プライバシーポリシー</Link>
          <Link href="/reports" className="hover:text-gray-600">業種別テンプレート</Link>
        </div>
      </footer>
    </main>
  );
}
