export const $ = s => document.querySelector(s);
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const safeColor = s => /^#[a-f0-9]{3,8}$/i.test(s || '') ? s : '#ae9acb';
export async function loadData() {
  try {
    const r=await fetch('./api/data',{cache:'no-store',signal:AbortSignal.timeout(6500)});
    if(r.ok){
      const {data,contributions}=await r.json();
      if(Array.isArray(data?.cells)&&Array.isArray(contributions)&&contributions.every(c=>typeof c?.html==='string'&&typeof c?.css==='string')) return {data,contributions};
    }
  } catch {}
  const r=await fetch('./data.json'); if(!r.ok) throw Error('Données indisponibles.');
  return {data:await r.json(),contributions:[]};
}
export function renderContributions(world,contributions,doc=document) {
  if(!contributions.length) return;
  const wrapper=doc.createElement('div'), layer=doc.createElement('div');
  wrapper.style.position='relative';
  world.style.isolation='isolate';
  world.before(wrapper);
  wrapper.append(world,layer);
  layer.setAttribute('aria-hidden','true');
  layer.inert=true;
  layer.style.cssText='position:absolute;inset:0;pointer-events:none;';
  for(const {html,css} of contributions){
    const frame=doc.createElement('iframe');
    frame.setAttribute('sandbox','');
    frame.setAttribute('referrerpolicy','no-referrer');
    frame.tabIndex=-1;
    frame.style.cssText='position:absolute;inset:0;width:100%;height:100%;border:0;';
    frame.srcdoc='<!doctype html><meta charset="utf-8">'
      + '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; img-src data:; base-uri \'none\'; form-action \'none\'">'
      + '<style>html,body{margin:0;width:100%;height:100%;overflow:hidden}</style>'
      + `<style>${css.replace(/<\/style/gi,'<\\/style')}</style>${html}`;
    layer.append(frame);
  }
}
export function readStore(key, fallback) { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } }
export function store(key,value) { try { localStorage.setItem(key,JSON.stringify(value)); } catch {} }
