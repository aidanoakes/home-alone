import { setTheme } from '@fluentui/web-components';
import '@fluentui/web-components/button.js';
import '@fluentui/web-components/anchor-button.js';
import '@fluentui/web-components/toggle-button.js';
import '@fluentui/web-components/tablist.js';
import '@fluentui/web-components/tab.js';
import { webLightTheme as L, webDarkTheme as D } from '@fluentui/tokens';
const t = {};
for (const k in L) t[k] = (k.startsWith('color') && L[k] !== D[k]) ? `light-dark(${L[k]},${D[k]})` : L[k];
// Firefox (Nova) palette from the site's own variables
const mix = (c, p) => `color-mix(in srgb,${c} ${p}%,var(--ink))`;
Object.assign(t, {
  fontFamilyBase: 'var(--ff)',
  colorBrandBackground: 'var(--lapis)', colorBrandBackgroundHover: mix('var(--lapis)', 88), colorBrandBackgroundPressed: mix('var(--lapis)', 76), colorBrandBackgroundSelected: mix('var(--lapis)', 82),
  colorCompoundBrandBackground: 'var(--lapis2)', colorCompoundBrandBackgroundHover: mix('var(--lapis2)', 88), colorCompoundBrandBackgroundPressed: mix('var(--lapis2)', 76),
  colorBrandForeground1: 'var(--lapis2)', colorBrandForeground2: 'var(--lapis2)', colorBrandForegroundLink: 'var(--lapis2)',
  colorCompoundBrandForeground1: 'var(--lapis2)', colorCompoundBrandForeground1Hover: mix('var(--lapis2)', 88), colorCompoundBrandForeground1Pressed: mix('var(--lapis2)', 76),
  colorCompoundBrandStroke: 'var(--lapis2)', colorCompoundBrandStrokeHover: 'var(--lapis2)', colorCompoundBrandStrokePressed: 'var(--lapis2)', colorBrandStroke1: 'var(--lapis2)',
  colorNeutralForegroundOnBrand: 'var(--on-acc)',
  colorNeutralForeground1: 'var(--ink)', colorNeutralForeground1Hover: 'var(--ink)', colorNeutralForeground1Pressed: 'var(--ink)',
  colorNeutralForeground2: 'var(--ink)', colorNeutralForeground2Hover: 'var(--ink)', colorNeutralForeground2Pressed: 'var(--ink)',
  colorNeutralForeground2BrandHover: 'var(--lapis2)', colorNeutralForeground2BrandPressed: 'var(--lapis2)', colorNeutralForeground2BrandSelected: 'var(--lapis2)',
  colorNeutralForeground3: 'var(--mute)',
  colorNeutralBackground1: 'var(--card)', colorNeutralBackground1Hover: 'var(--chip)', colorNeutralBackground1Pressed: 'var(--chip)', colorNeutralBackground1Selected: 'var(--chip)',
  colorSubtleBackgroundHover: 'var(--chip)', colorSubtleBackgroundPressed: 'var(--chip)', colorSubtleBackgroundSelected: 'var(--chip)',
  colorNeutralStroke1: 'var(--line)', colorNeutralStroke1Hover: 'var(--lapis2)', colorNeutralStroke1Pressed: 'var(--lapis2)',
  colorStrokeFocus2: 'var(--acc)',
});
setTheme(t);
