export const COLORS = [
  // --- 緑・アースカラー（追加） ---
  '#2C5F40', // 1. 【追加】より深みのあるフォレストグリーン（パレットの始まりを強調）
  '#4B8B60', // (元: 深い緑)

  // --- 黄・オレンジへの移行（追加） ---
  '#65964D', // 2. 【追加】中間を埋める草色
  '#7BA03E', // (元: オリーブグリーン)
  '#8A942C', // (元: マスタード)
  '#A09121', // 3. 【追加】マスタードとゴールデンイエローの中間

  // --- オレンジ・暖色（追加） ---
  '#B88E1A', // (元: ゴールデンイエロー)
  '#BF841D', // 4. 【追加】アンバー（琥珀色）を加え、オレンジへの移行を滑らかに
  '#C47A20', // (元: ダークオレンジ)
  '#C66C29', // 5. 【追加】焼けたようなオレンジ

  // --- レッド・赤茶（追加） ---
  '#C85D32', // (元: テラコッタ)
  '#C35534', // 6. 【追加】テラコッタとレッドオレンジのグラデーションを補間
  '#BF4D36', // (元: レッドオレンジ)
  '#B8463F', // 7. 【追加】より深く、少し茶色みを帯びた赤

  // --- ピンク・紫（追加） ---
  '#B13F48', // (元: ローズレッド)
  '#A13E51', // 8. 【追加】ローズレッドとワインマゼンタを滑らかにつなぐ
  '#923D5A', // (元: ワインマゼンタ)

  // --- 紫の深まり（追加） ---
  '#7B385D', // 9. 【追加】ワインマゼンタの先にある、より暗い紫
  '#5F304B', // 10.【追加】最も深く、落ち着いたプラム色（パレットの終わりを引き締める）
];

export const BASE_COLOR = {
  LIGHT_GLAY: '#EEEEEE',
  WARM_GOLD: '#F8D67C',
  GOLDEN_YELLOW: '#F5C347',
  DARK_ESPRESSO: '#4B2814',
  BORDER_GRAY: '#DDDDDD',
  VERMILION: '#EA5532',
  TERRACOTTA: '#D86C40',
  FOREST_GREEN: '#395D43',
  LIGHTER_GRAY: '#F5F5F5',
  CREAM: '#F6F2E2',
  BLACK: '#000000',
} as const;

function toRgba(hex: string, alpha: number): string {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

// モジュール評価時に1回だけ生成されるため、レンダリングごとの計算は発生しない
export const ALPHA_COLOR = {
  BLACK_10: toRgba(BASE_COLOR.BLACK, 0.1),
  BLACK_15: toRgba(BASE_COLOR.BLACK, 0.15),
  BLACK_20: toRgba(BASE_COLOR.BLACK, 0.2),
  ESPRESSO_10: toRgba(BASE_COLOR.DARK_ESPRESSO, 0.1),
} as const;
