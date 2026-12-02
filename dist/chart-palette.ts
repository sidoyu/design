/* AUTO-GENERATED from tokens/tokens.json — 손으로 편집하지 말 것. (sidoyu-design v0.22.0)
 * 데이터 시각화 전용 팔레트. UI 색은 tokens.css의 시맨틱 토큰을 사용할 것. */
export const FAMILY_COLORS: Record<string, string> = {
  "claude-fable": "#D97706",
  "claude-opus": "#16A34A",
  "claude-sonnet": "#4F46E5",
  "claude-haiku": "#0891B2",
  "codex": "#EA580C",
  "claude-api": "#7C3AED",
  "gpt-api": "#0369A1",
  "gemini": "#DB2777",
  "grok": "#525252",
  "replicate": "#E11D48",
  "other": "#8A8A8A",
};

// Codex 세대 고정 색(v0.21.0) — 데이터의 Codex 세대를 버전 오름차순으로 세운 순번(0부터)으로 고른다(DESIGN §7).
export const CODEX_GENERATION_COLORS: string[] = [
  "#EA580C",
  "#BD320F",
  "#9C4F0D",
  "#76230F",
  "#562B0B",
  "#3B1307",
];

export const HEATMAP_LEVELS: string[] = [
  "#EBEDF0",
  "#C6E9C9",
  "#86D993",
  "#3FB55C",
  "#16A34A",
];

export const TOKEN_COMPOSITION: Record<string, string> = {
  "input": "#4F46E5",
  "output": "#16A34A",
  "cache-read": "#0891B2",
  "cache-write": "#8A8A8A",
};

export const CHART_AXIS = {
  grid: "rgba(0, 0, 0, 0.06)",
  tick: "rgba(0, 0, 0, 0.55)",
} as const;

// 영역 차트의 면(v0.22.0) — 면 = 범주색을 불투명도(알파) 이 값으로 한 번 적용 · 선은 범주색 그대로(DESIGN §7). 그라데이션 금지.
export const CHART_AREA = {
  fillOpacity: 0.3,
} as const;
