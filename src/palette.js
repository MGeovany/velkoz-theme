/**
 * Single source of truth for all Maokai-inspired colors.
 * Every other module imports from here — never hardcode hex values elsewhere.
 */
const palette = {
  // ── Backgrounds (dark forest bark) ──────────────────────────────────────
  bg0:    '#1B1D1A',   // main editor
  bg1:    '#161814',   // sidebar / panels
  bg2:    '#121410',   // activity bar
  bg3:    '#21251F',   // line highlight
  bg4:    '#2B3229',   // selection
  bg5:    '#1E2220',   // hover / inactive selection
  bgDiff: '#3A1A1A',   // deleted diff

  // ── Foregrounds ──────────────────────────────────────────────────────────
  fg0:    '#D4D0C8',   // primary text
  fg1:    '#A8B09E',   // muted text / file names
  fg2:    '#5C6E58',   // ghost text / very muted
  fg3:    '#38483A',   // line numbers inactive
  fg4:    '#7A9478',   // line numbers active

  // ── Syntax accent colors (the Maokai palette) ───────────────────────────
  coral:  '#E06C75',   // keywords (import, const, function…) — vivid red
  gold:   '#E5C07B',   // function names, method definitions
  amber:  '#D19A66',   // numbers, numeric literals
  sage:   '#98C379',   // strings
  teal:   '#56B6C2',   // types, class names, tags
  moss:   '#8AB878',   // decorators, template expressions
  violet: '#A08898',   // language constants (this, null, undefined…)

  // ── UI chrome ────────────────────────────────────────────────────────────
  cursor:  '#9DC86A',   // blinking cursor — subtle green glow
  green:   '#5A9A5A',   // badges, added git, progress bar
  yellow:  '#C9A84C',   // warnings, modified git
  red:     '#CC5555',   // errors, deleted git
  border:  '#252820',
  shadow:  '#000000',
};

module.exports = palette;
