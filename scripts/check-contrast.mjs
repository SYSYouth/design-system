import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
const css = ['foundations.css','themes.css','tokens.css'].map(name =>
  readFileSync(new URL('../packages/styles/'+name, import.meta.url),'utf8')).join('\n')
  .replace(/\/\*[\s\S]*?\*\//g,'');
const entries = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)];
function tokens(mode) {
  const vars = {};
  for (const [, selector, body] of entries) {
    if (!(selector.trim() === ':root' || selector.trim() === "[data-site='youth']" ||
      selector.trim() === "[data-mode='"+mode+"']")) continue;
    for (const [, key, value] of body.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) vars[key] = value.trim();
  }
  return vars;
}
function resolve(value, vars, depth=0) {
  assert(depth<30,'Token resolution loop');
  const match=value.match(/^var\((--[\w-]+)(?:,\s*([^)]*))?\)$/);
  return match ? resolve(vars[match[1]] ?? match[2] ?? '', vars, depth+1) : value;
}
function rgb(hex) {
  assert.match(hex,/^#(?:[\da-f]{3}|[\da-f]{6})$/i);
  const s=hex.length===4?hex.slice(1).replace(/./g,x=>x+x):hex.slice(1);
  return [0,2,4].map(i=>parseInt(s.slice(i,i+2),16)/255);
}
function lum(hex) {
  const [r,g,b]=rgb(hex).map(c=>c<=0.04045?c/12.92:((c+0.055)/1.055)**2.4);
  return r*.2126+g*.7152+b*.0722;
}
const pairs=[
  ['body','--site-fg','--site-bg'],['card','--site-fg','--site-card'],
  ['muted card','--site-muted','--site-card'],['disabled','--site-muted','--site-bg-muted'],
  ['input','--site-input-fg','--site-input-bg'],['placeholder','--site-muted','--site-input-bg'],
  ['primary','--site-on-accent','--site-accent-strong'],['primary hover','--site-on-accent','--site-accent'],
  ['blue','--sys-button-solid-fg','--sys-button-blue-bg'],['blue hover','--sys-button-solid-fg','--sys-button-blue-hover'],
  ['dark button','--sys-button-solid-fg','--sys-button-dark-bg'],['dark button hover','--sys-button-solid-fg','--sys-button-dark-hover'],
  ['danger','--sys-button-solid-fg','--sys-button-danger-bg'],['danger hover','--sys-button-solid-fg','--sys-button-danger-hover'],
  ['active','--sys-experience-active-ink','--sys-experience-active'],
  ['success','--sys-experience-green','--sys-experience-green-bg'],
  ['warning','--sys-experience-amber','--sys-experience-amber-bg'],
  ['danger status','--sys-experience-danger','--sys-experience-danger-bg'],
];
for(const mode of ['light','dark']){
  const vars=tokens(mode);
  for(const [label,fg,bg] of pairs){
    const a=lum(resolve('var('+fg+')',vars)), b=lum(resolve('var('+bg+')',vars));
    const ratio=(Math.max(a,b)+.05)/(Math.min(a,b)+.05);
    assert(ratio>=4.5,mode+' '+label+' contrast '+ratio.toFixed(2));
    console.log(mode.padEnd(5),label.padEnd(20),ratio.toFixed(2)+':1');
  }
}
console.log('36 theme token pairs pass 4.5:1 contrast target. This is not a rendered-page accessibility audit.');
