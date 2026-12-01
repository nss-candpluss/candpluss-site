/**
 * 商品詳細の赤枠の左側に出す販売開始時期。
 *
 * 第一弾は公開ページの購入を止めるため、商品詳細では ADD TO CART の代わりに
 * この枠を出す。ここに無い商品は左側を空にして価格だけを出す。
 *
 * 一覧のステータス欄は `product-status-overrides.ts` が担う。文言が別なので
 * データも分けている（一覧は「〜発売」、この枠は「〜販売開始」）。
 */
const LAUNCH_2026_10_02 = "2026年10月2日(金)20:00 販売開始";
const LAUNCH_2026_11_25 = "2026年11月25日(水) 販売開始";
const LAUNCH_2026_12_01 = "2026年12月1日(火)20:00 販売開始";
const LAUNCH_2027_SPRING = "2027年春 発売予定";

export const productLaunchNoticeByHandle: Record<string, string> = {
  // テント・シェルター / タープ / ペグ
  moya500: LAUNCH_2026_10_02,
  moya420: LAUNCH_2027_SPRING,
  nokuta: LAUNCH_2026_12_01,
  "jig-stake": LAUNCH_2026_10_02,

  // MOYA500 オプション
  moya500_roofsheet: LAUNCH_2026_11_25,
  moya500_groundsheet: LAUNCH_2026_10_02,
  moya500_innertent: LAUNCH_2026_10_02,
  "moya500_innertent-mesh": LAUNCH_2026_10_02,
  moya500_tpu: LAUNCH_2026_10_02,

  // MOYA420 オプション（本体と同時期）
  moya420_roofsheet: LAUNCH_2027_SPRING,
  moya420_groundsheet: LAUNCH_2027_SPRING,
  moya420_innertent: LAUNCH_2027_SPRING,
  "moya420_innertent-mesh": LAUNCH_2027_SPRING,

  // アクセサリー
  guyrope: LAUNCH_2026_10_02,
  "triangle-guylineadjuster": LAUNCH_2026_10_02,
  "gearaid-seam-grip": LAUNCH_2026_10_02,
  "gearaid-sil-nylon-patch": LAUNCH_2026_10_02,
};

const LAUNCHED_NOTICES: ReadonlySet<string> = new Set([
  LAUNCH_2026_10_02,
  LAUNCH_2026_11_25,
  LAUNCH_2026_12_01,
]);

/**
 * 販売開始済みの時期以外が入っている商品は、WEB 購入を開けても発売前のまま扱う。
 * 未登録の商品は時期の縛りが無いものとして買える側に倒す。
 */
export function isProductLaunched(handle: string): boolean {
  const notice = productLaunchNoticeByHandle[handle];

  return notice === undefined || LAUNCHED_NOTICES.has(notice);
}

/** 販売開始日時が決まっている時期。構造化データの `availabilityStarts` に出す */
const LAUNCH_STARTS_AT_BY_NOTICE: Record<string, string> = {
  [LAUNCH_2026_10_02]: "2026-10-02T20:00:00+09:00",
  [LAUNCH_2026_12_01]: "2026-12-01T20:00:00+09:00",
};

/**
 * 販売開始日時。表示用の文言と取り違えないよう別の定数にするが、対象商品は
 * 上の表から引いて二重管理を避ける。
 *
 * 2026年11月25日（時刻なし）・2027年春の商品は日時が決まっていないので入れない。日時の無い
 * 予定を構造化データに書くと、実際の販売開始とずれても直したことに気付けない。
 */
export const productLaunchStartsAtByHandle: Record<string, string> =
  Object.fromEntries(
    Object.entries(productLaunchNoticeByHandle)
      .filter(([, notice]) => notice in LAUNCH_STARTS_AT_BY_NOTICE)
      .map(([handle, notice]) => [handle, LAUNCH_STARTS_AT_BY_NOTICE[notice]])
  );
