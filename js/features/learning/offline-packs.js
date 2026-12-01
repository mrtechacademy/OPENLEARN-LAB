/* Standalone lesson packs contain no remote resources, sign-in, or account tokens. */
const OfflinePacks = (() => {
  function download(name, content, type = 'text/plain;charset=utf-8') {
    const url = URL.createObjectURL(new Blob([content], { type }));
    const link = document.createElement('a');
    link.href = url;
    link.download = name;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 3000);
  }
  function create(key) {
    const topic = LIB[key];
    if (!topic) throw Error('Choose a subject first.');
    const lessons = topic.L.map((l, i) => ({
      id: `${key}-${i}`,
      title: l.t,
      body: stripHTML(
        l.b
          .replace(/<br\s*\/?\s*>/gi, '\n')
          .replace(/<\/(p|h[1-6]|li|div|tr|summary|details)>/gi, '\n\n'),
      )
        .replace(/\n{3,}/g, '\n\n')
        .trim(),
      idea: l.i || '',
      code: l.x?.code || '',
      unit: l.u || 'Foundations',
    }));
    const data = JSON.stringify({ title: topic.n, key, lessons }).replace(/</g, '\\u003c');
    const initial = JSON.stringify(
      Object.fromEntries(
        lessons.filter((l) => store.learned[l.id]).map((l) => [l.id, store.learned[l.id]]),
      ),
    );
    const script = `const pack=${data};let learned=${initial};const el=id=>document.getElementById(id);const key='openlearn-pack-'+pack.key;try{Object.assign(learned,JSON.parse(localStorage.getItem(key)||'{}'));}catch{}let current=0;function save(){try{localStorage.setItem(key,JSON.stringify(learned));el('status').textContent='Progress saved in this browser.';}catch{el('status').textContent='Download your progress file before closing this pack.';}}function render(){const l=pack.lessons[current];el('title').textContent=l.title;el('position').textContent=(current+1)+' of '+pack.lessons.length+' · '+l.unit;el('body').textContent=l.body;el('idea').textContent=l.idea;el('code').textContent=l.code;el('code').hidden=!l.code;el('done').checked=!!learned[l.id];el('progress').textContent=pack.lessons.filter(x=>learned[x.id]).length+' lesson'+(pack.lessons.filter(x=>learned[x.id]).length===1?'':'s')+' completed';el('prev').disabled=current===0;el('next').disabled=current===pack.lessons.length-1;el('lessons').value=String(current);}function search(){const q=el('search').value.toLowerCase();el('lessons').replaceChildren();pack.lessons.forEach((l,i)=>{if((l.title+' '+l.body).toLowerCase().includes(q)){const o=document.createElement('option');o.value=i;o.textContent=(i+1)+'. '+l.title;el('lessons').append(o);}});}el('search').oninput=search;el('lessons').onchange=()=>{current=Number(el('lessons').value);render();};el('prev').onclick=()=>{current--;render();};el('next').onclick=()=>{current++;render();};el('done').onchange=()=>{if(el('done').checked)learned[pack.lessons[current].id]=Date.now();else delete learned[pack.lessons[current].id];save();render();};el('export').onclick=()=>{const blob=new Blob([JSON.stringify({format:'openlearn-offline-progress',version:1,learned})],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='openlearn-'+pack.key+'-progress.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);};search();render();`;
    const html = `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
      <meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; connect-src 'none'; img-src 'none'">
      <title>${escHtml(topic.n)} · OpenLearn offline pack</title>
      <style>body{font:18px/1.75 system-ui;margin:0;background:#f0f6f3;color:#19382e}main{max-width:850px;margin:auto;padding:24px}button,input,select{font:inherit;min-height:44px;max-width:100%;padding:8px;border:1px solid #6b8278;border-radius:8px;background:#fff;color:inherit}select{width:100%}label{display:block;margin:12px 0}article{padding:20px;background:#fff;border:1px solid #cadbd0;border-radius:16px}h1{font-size:1.7rem;line-height:1.4}#body{white-space:pre-line}pre{white-space:pre-wrap;overflow-wrap:anywhere;background:#eef2f5;padding:16px}nav{display:flex;flex-wrap:wrap;gap:10px;margin-top:18px}input[type=checkbox]{min-height:0;width:20px;height:20px}button:focus-visible,a:focus-visible{outline:3px solid #075985;outline-offset:3px}</style>
      <main><h1>${escHtml(topic.n)} · Offline lessons</h1><p>Read, try the activities, and mark finished lessons. This pack uses no internet. External videos, AI, and live simulators are available on the main website.</p>
      <label>Search this pack <input id="search" type="search"></label><label>Choose a lesson <select id="lessons"></select></label>
      <p id="progress" role="status"></p><article><p id="position"></p><h2 id="title"></h2><div id="body"></div><h3>One key idea</h3><p id="idea"></p><pre id="code" hidden></pre><label><input id="done" type="checkbox"> I finished this lesson</label></article>
      <nav><button id="prev">Previous lesson</button><button id="next">Next lesson</button><button id="export">Download progress file</button></nav><p id="status" role="status">To bring progress back, download the progress file and import it in My Learning on OpenLearn Lab.</p></main><script>${script}<\/script></html>`;
    download(`openlearn-${key}-offline.html`, html, 'text/html;charset=utf-8');
  }
  return { create, download };
})();
