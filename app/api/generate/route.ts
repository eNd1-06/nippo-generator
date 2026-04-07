import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextRequest, NextResponse } from "next/server";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function POST(req: NextRequest) {
  try {
    const { industry, tasks, issues, tomorrow, style } = await req.json();

    if (!tasks?.trim()) {
      return NextResponse.json({ error: "今日やったことを入力してください" }, { status: 400 });
    }

    const styleMap: Record<string, string> = {
      formal: "丁寧なビジネス敬語",
      normal: "標準的なビジネス文体",
      concise: "簡潔・箇条書き中心",
    };

    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

    const prompt = `以下の情報をもとに、ビジネス日報を作成してください。

【業種】${industry || "一般"}
【文体】${styleMap[style] || "標準的なビジネス文体"}

【今日やったこと】
${tasks}

【課題・問題点】
${issues || "特になし"}

【明日の予定】
${tomorrow || "未定"}

以下のJSON形式のみで返答してください（説明文・コードブロック不要）:
{
  "report": "完成した日報の本文（改行を含む）",
  "summary": "一言まとめ（20字以内）"
}

日報の条件:
- 「お疲れ様です。」など挨拶から始める
- 各セクションに「■今日の業務内容」「■課題・問題点」「■明日の予定」の見出しを使う
- 箇条書きで読みやすくする
- 最後に「以上、よろしくお願いいたします。」で締める
- 全体で200〜400字程度`;

    const result = await model.generateContent(prompt);
    const text = result.response.text();
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error("JSON parse error");
    const parsed = JSON.parse(jsonMatch[0]);
    return NextResponse.json(parsed);
  } catch (e) {
    console.error("generate error:", e);
    return NextResponse.json({ error: "生成に失敗しました。もう一度お試しください。" }, { status: 500 });
  }
}
