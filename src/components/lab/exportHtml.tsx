import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Doc, FORMATS, Fidelity, STATES, StateId, hasState, shownParts } from './model';
import { FrameView } from './render';

const FIDS: Fidelity[] = ['low', 'mid', 'high'];

/**
 * The whole prototype as ONE self-contained HTML file: every frame in every state at LOW, MID and HIGH,
 * plus a tiny player (hotspots navigate, other clicks count as wrong clicks, fidelity switch, restart).
 * No server, no libraries, works offline: double-click it.
 */
export const buildHtml = (doc: Doc, startFid: Fidelity, title: string): string => {
  const { w: W, h: H } = FORMATS[doc.format];
  const views: Record<string, Record<string, Record<string, string>>> = {};
  for (const fid of FIDS) {
    views[fid] = {};
    for (const f of doc.frames) {
      views[fid][f.id] = {};
      for (const s of STATES as StateId[]) {
        if (!hasState(f, s)) continue;
        const hot = shownParts(f, s).filter(({ p, hidden }) => !hidden && p.hot);
        views[fid][f.id][s] = renderToStaticMarkup(
          <FrameView doc={doc} frame={f} state={s} fid={fid}>
            {hot.map(({ p }) => (
              <div
                key={p.id}
                data-hot="1"
                data-to={p.to}
                data-set={p.setState}
                style={{ position: 'absolute', left: p.x, top: p.y, width: p.w, height: p.h, cursor: 'pointer' }}
              />
            ))}
          </FrameView>,
        );
      }
    }
  }
  const data = {
    W,
    H,
    first: doc.frames[0].id,
    fid: startFid,
    names: Object.fromEntries(doc.frames.map((f) => [f.id, f.name])),
    views,
  };
  const json = JSON.stringify(data).split('<').join('\u003c').split(String.fromCharCode(8232)).join('\u2028').split(String.fromCharCode(8233)).join('\u2029');
  const safeTitle = title.replace(/[<>&"]/g, '');
  const task = (doc.task || '').trim().replace(/[<>&]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;' })[c] as string);
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${safeTitle}</title>
<style>
html,body{margin:0;height:100%;background:#3a3a3d;font-family:Inter,'Segoe UI',system-ui,sans-serif;color:#222}
#bar{position:fixed;left:0;right:0;top:0;height:52px;background:#fff;border-bottom:1px solid #ddd;display:flex;align-items:center;gap:8px;padding:0 14px;box-sizing:border-box;overflow-x:auto;white-space:nowrap}
#bar b{font-size:15px}
button{font:600 13px inherit;font-family:inherit;height:34px;padding:0 12px;border-radius:8px;border:1px solid #ccc;background:#fff;color:#333;cursor:pointer}
button.on{background:#222;color:#fff;border-color:#222}
#sp{flex:1}
#cnt{font-size:13px;color:#555;font-variant-numeric:tabular-nums}
#task{position:fixed;left:0;right:0;top:52px;background:#fff8e1;border-bottom:1px solid #ecd9a0;padding:6px 14px;font-size:14px}
#area{position:fixed;left:0;right:0;bottom:0;top:52px;overflow:hidden}
#wrap{position:absolute;left:0;top:0;transform-origin:0 0}
.mk{position:absolute;width:28px;height:28px;margin:-14px 0 0 -14px;border-radius:50%;border:3px solid #d92d20;color:#d92d20;font:800 18px/22px sans-serif;text-align:center;pointer-events:none;animation:f .8s forwards}
@keyframes f{to{opacity:0}}
</style></head><body>
<div id="bar"><b>${safeTitle}</b><span id="sp"></span>
<button data-f="low">LOW</button><button data-f="mid">MID</button><button data-f="high">HIGH</button>
<span id="cnt"></span><button id="re">Restart</button></div>
${task ? `<div id="task"><b>Task:</b> ${task}</div>` : ''}
<div id="area"><div id="wrap"></div></div>
<script id="d" type="application/json">${json}</script>
<script>
(function(){
var D=JSON.parse(document.getElementById('d').textContent);
var cur={id:D.first,state:'ready'},fid=D.fid,clicks=0,wrong=0,steps=0;
var wrap=document.getElementById('wrap'),area=document.getElementById('area'),cnt=document.getElementById('cnt');
var topPad=${task ? 92 : 52};
function draw(){
  var m=D.views[fid][cur.id];wrap.innerHTML=m[cur.state]||m.ready;
  cnt.textContent='Frame: '+D.names[cur.id]+' · Clicks '+clicks+' · Wrong '+wrong+' · Steps '+steps;
  [].forEach.call(document.querySelectorAll('[data-f]'),function(b){b.className=b.getAttribute('data-f')===fid?'on':''});
  fit();
}
function fit(){
  var aw=window.innerWidth-32,ah=window.innerHeight-topPad-32;
  var s=Math.max(0.05,Math.min(aw/D.W,ah/D.H));
  wrap.style.width=D.W+'px';wrap.style.height=D.H+'px';
  wrap.style.transform='translate('+((window.innerWidth-D.W*s)/2)+'px,'+(topPad-52+(ah+32-D.H*s)/2)+'px) scale('+s+')';
  wrap.getBoundingClientRect();
  s_=s;
}
var s_=1;
wrap.addEventListener('click',function(e){
  var h=e.target.closest&&e.target.closest('[data-hot]');
  if(!h){
    clicks++;wrong++;
    var r=wrap.getBoundingClientRect(),x=(e.clientX-r.left)/s_,y=(e.clientY-r.top)/s_;
    var k=document.createElement('div');k.className='mk';k.textContent='x';k.style.left=x+'px';k.style.top=y+'px';
    wrap.firstChild.appendChild(k);setTimeout(function(){k.remove()},800);
    cnt.textContent='Frame: '+D.names[cur.id]+' · Clicks '+clicks+' · Wrong '+wrong+' · Steps '+steps;
    return;
  }
  var to=h.getAttribute('data-to')||cur.id,want=h.getAttribute('data-set')||'ready';
  clicks++;steps++;
  var views=D.views[fid][to];
  cur={id:to,state:views&&views[want]?want:'ready'};
  draw();
});
[].forEach.call(document.querySelectorAll('[data-f]'),function(b){b.onclick=function(){fid=b.getAttribute('data-f');draw()}});
document.getElementById('re').onclick=function(){cur={id:D.first,state:'ready'};clicks=0;wrong=0;steps=0;draw()};
window.addEventListener('resize',fit);
draw();
})();
</script></body></html>`;
};

export const downloadHtml = (doc: Doc, fid: Fidelity, name: string) => {
  const html = buildHtml(doc, fid, name || 'Prototype');
  const blob = new Blob([html], { type: 'text/html' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `prototype-${(name || 'app').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'app'}.html`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
};
