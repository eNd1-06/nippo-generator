export type Industry = {
  slug: string;
  name: string;
  emoji: string;
  description: string;
  placeholder: {
    tasks: string;
    issues: string;
    tomorrow: string;
  };
  example: {
    tasks: string;
    issues: string;
    tomorrow: string;
  };
};

export const industries: Industry[] = [
  {
    slug: "eigyo",
    name: "営業",
    emoji: "💼",
    description: "営業職向けの日報テンプレート。商談・訪問・数字の報告に対応。",
    placeholder: {
      tasks: "例: A社へ訪問・商談、B社に提案書送付、新規リスト作成",
      issues: "例: A社の決裁が来月にずれ込みそう",
      tomorrow: "例: C社アポ、D社フォローコール",
    },
    example: {
      tasks: "A社訪問・提案（担当者：田中様）、B社に見積書送付、新規架電20件（アポ2件獲得）",
      issues: "A社の予算承認が来月にずれ込む可能性あり。上司に相談予定。",
      tomorrow: "C社初回訪問、D社フォローコール、週次レポート作成",
    },
  },
  {
    slug: "it-engineer",
    name: "ITエンジニア",
    emoji: "💻",
    description: "エンジニア向け日報。実装・レビュー・バグ対応などの進捗報告に。",
    placeholder: {
      tasks: "例: ログイン機能の実装、PRレビュー対応、バグ修正#123",
      issues: "例: APIのレスポンスが遅い問題が未解決",
      tomorrow: "例: テスト実装、デプロイ作業",
    },
    example: {
      tasks: "ユーザー認証機能の実装完了（JWT対応）、PR#45レビュー対応、バグ#123修正・テスト",
      issues: "外部APIのレスポンスが断続的に遅延。原因調査中、明日中に報告予定。",
      tomorrow: "単体テスト実装、ステージング環境へのデプロイ、チームMTG",
    },
  },
  {
    slug: "kaigo",
    name: "介護・福祉",
    emoji: "🏥",
    description: "介護・福祉職向け日報。利用者対応・ケア記録・申し送り内容に対応。",
    placeholder: {
      tasks: "例: 入浴介助3名、食事介助、服薬確認",
      issues: "例: Aさんが食欲低下、様子観察中",
      tomorrow: "例: Bさんの家族面談対応",
    },
    example: {
      tasks: "入浴介助3名、食事介助（全員完食）、服薬確認・記録、レクリエーション（体操）実施",
      issues: "Aさんが朝食から食欲低下。バイタルは正常範囲内だが引き続き様子観察。",
      tomorrow: "Bさんの家族面談（14時）、Cさんのリハビリ付き添い",
    },
  },
  {
    slug: "seizogyou",
    name: "製造業",
    emoji: "🏭",
    description: "製造業・工場勤務向け日報。生産実績・品質管理・設備対応の報告に。",
    placeholder: {
      tasks: "例: ライン1生産200個、品質検査、設備点検",
      issues: "例: 機械Bの動作が不安定",
      tomorrow: "例: 午前中メンテナンス、午後通常稼働",
    },
    example: {
      tasks: "ライン1稼働・生産実績200個（目標200個・達成率100%）、品質検査（不良品2個）、設備点検実施",
      issues: "機械Bの振動が大きく動作が不安定。保全担当へ連絡済み、明日点検予定。",
      tomorrow: "午前：機械B点検対応、午後：通常稼働・ライン2増産対応",
    },
  },
  {
    slug: "hanbai",
    name: "販売・小売",
    emoji: "🛍",
    description: "販売・接客・小売業向け日報。売上・在庫・接客対応の報告に。",
    placeholder: {
      tasks: "例: 開店準備、接客・レジ対応、在庫補充",
      issues: "例: 人気商品の在庫が残り少ない",
      tomorrow: "例: 納品対応、棚卸し",
    },
    example: {
      tasks: "開店準備・陳列、接客・レジ対応（来客約80名）、在庫補充、閉店作業",
      issues: "Aシリーズの在庫が残り3点。発注済みだが入荷は来週の見込み。",
      tomorrow: "午前：新商品納品対応・陳列、午後：棚卸し作業",
    },
  },
  {
    slug: "jimu",
    name: "事務・総務",
    emoji: "📋",
    description: "事務・総務・バックオフィス向け日報。書類処理・問い合わせ対応などに。",
    placeholder: {
      tasks: "例: 請求書処理10件、問い合わせ対応、会議室予約管理",
      issues: "例: 月末締め作業が集中している",
      tomorrow: "例: 給与計算データ確認、備品発注",
    },
    example: {
      tasks: "請求書処理10件・入力完了、社内問い合わせ対応5件、会議室予約管理・調整",
      issues: "月末締め作業が集中し、対応が遅れ気味。優先度を整理して対応予定。",
      tomorrow: "給与計算データ確認、備品発注（コピー用紙・文具）、来客対応",
    },
  },
  {
    slug: "marketing",
    name: "マーケティング",
    emoji: "📊",
    description: "マーケター向け日報。施策・数値・分析・改善対応の報告に。",
    placeholder: {
      tasks: "例: SNS投稿3本、広告レポート確認、LP修正",
      issues: "例: 広告のCTRが先週比で低下",
      tomorrow: "例: A/Bテスト設計、コンテンツ入稿",
    },
    example: {
      tasks: "SNS投稿3本（Instagram・X・LINE）、広告レポート確認・分析、LP画像差し替え対応",
      issues: "リスティング広告のCTRが先週比15%低下。クリエイティブの見直しが必要。",
      tomorrow: "新バナーのA/Bテスト設計、来月コンテンツの入稿、KPI週次レポート作成",
    },
  },
  {
    slug: "kyouiku",
    name: "教育・塾講師",
    emoji: "📚",
    description: "教師・塾講師向け日報。授業内容・生徒対応・保護者連絡などに。",
    placeholder: {
      tasks: "例: 中3数学2コマ、高1英語1コマ、保護者連絡",
      issues: "例: Aさんが数学の二次関数でつまずいている",
      tomorrow: "例: テスト対策授業、成績表配布",
    },
    example: {
      tasks: "中3数学2コマ（二次方程式）、高1英語1コマ（長文読解）、保護者2名へ連絡・進捗報告",
      issues: "Aさんが二次関数の理解に苦しんでいる。個別補習を提案予定。",
      tomorrow: "来週の定期テスト対策授業（数・英）、成績表配布・保護者面談準備",
    },
  },
  {
    slug: "iryo",
    name: "医療・看護",
    emoji: "🩺",
    description: "看護師・医療スタッフ向け日報。患者対応・処置・申し送りに対応。",
    placeholder: {
      tasks: "例: バイタル測定、点滴交換、患者Aさんのリハビリ付き添い",
      issues: "例: Bさんが夜間に発熱",
      tomorrow: "例: Cさんの退院準備、回診同席",
    },
    example: {
      tasks: "担当患者7名のバイタル測定・記録、点滴交換3名、Aさんのリハビリ付き添い",
      issues: "Bさんが21時頃から38.2度の発熱。解熱剤投与・医師へ報告済み、経過観察中。",
      tomorrow: "Cさん退院準備・説明、午前回診同席、Dさん検査送迎",
    },
  },
  {
    slug: "kensetsu",
    name: "建設業",
    emoji: "🏗",
    description: "建設・現場作業向け日報。施工進捗・安全確認・資材管理の報告に。",
    placeholder: {
      tasks: "例: 基礎工事、安全朝礼、資材確認",
      issues: "例: 雨天で作業が遅れた",
      tomorrow: "例: 型枠組み立て、次工程の段取り",
    },
    example: {
      tasks: "安全朝礼実施、基礎工事（進捗80%）、資材搬入確認・整理、作業終了後片付け",
      issues: "午後から雨天のため作業を一時中断。工程が約半日遅れ。天候次第でカバー予定。",
      tomorrow: "型枠組み立て開始、資材追加発注確認、工程会議",
    },
  },
  {
    slug: "design",
    name: "デザイナー",
    emoji: "🎨",
    description: "グラフィック・UI/UXデザイナー向け日報。制作進捗・修正対応などに。",
    placeholder: {
      tasks: "例: LPデザイン初稿、バナー修正3件、クライアントMTG",
      issues: "例: 素材の納品が遅れてデザインに着手できない",
      tomorrow: "例: デザインレビュー提出、アイコン制作",
    },
    example: {
      tasks: "LP初稿デザイン完成・共有、バナー修正3件対応、クライアントオンラインMTG（方向性確認）",
      issues: "素材写真の納品が2日遅延。代替素材で制作を進めることをクライアントへ確認中。",
      tomorrow: "LP修正版の提出、SNS用アイコンセット制作、社内デザインレビュー",
    },
  },
  {
    slug: "butsuryu",
    name: "物流・配送",
    emoji: "🚚",
    description: "ドライバー・物流スタッフ向け日報。配送実績・トラブル対応の報告に。",
    placeholder: {
      tasks: "例: 午前30件配送、午後20件配送、積み込み作業",
      issues: "例: 渋滞で2件の配送が遅延",
      tomorrow: "例: 大口配送あり、早出予定",
    },
    example: {
      tasks: "午前30件配送（完了）、午後20件配送（完了）、積み込み・仕分け作業",
      issues: "国道渋滞のため2件に遅延発生。事前に連絡し了承いただいた。",
      tomorrow: "大口配送（10箱×3件）のため6時出発予定。ルート事前確認済み。",
    },
  },
];

export function getIndustryBySlug(slug: string): Industry | undefined {
  return industries.find((i) => i.slug === slug);
}
