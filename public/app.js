/* Persiapan Beasiswa Kuliah: logika aplikasi. Tanpa build step. Bergantung pada data.js. */
(()=>{
'use strict';
const $=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const blank=()=>({v:{},vocab:{},days:[],hist:[],scores:[],errs:[],cq:[],ts:0});
const SK='pbk:session',DK=u=>'pbk:data:'+u;
const ls={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
let sess=null,S=blank(),rev=0,syncing=false,again=false,dirty=false,pushT=null,retryT=null,AUTH='login';

/* ===== sinkronisasi ===== */
function setSync(s){document.querySelectorAll('[data-sync]').forEach(el=>{el.dataset.s=s;el.textContent={saved:'Tersimpan',saving:'Menyimpan…',offline:'Offline, tersimpan di perangkat',error:'Gagal menyimpan, mencoba lagi'}[s]||''})}
const cache=d=>{dirty=d;if(sess)ls.set(DK(sess.uname),JSON.stringify({S,rev,dirty:d}))};
const save=()=>{if(!sess)return;S.ts=Date.now();cache(true);setSync('saving');clearTimeout(pushT);pushT=setTimeout(push,1200)};
async function api(path,opt){opt=opt||{};const h={'content-type':'application/json'};if(sess&&opt.auth!==false)h.authorization='Bearer '+sess.token;
  const r=await fetch(path,{method:opt.method||'GET',headers:h,body:opt.body?JSON.stringify(opt.body):undefined});let j=null;try{j=await r.json()}catch(e){}return{status:r.status,ok:r.ok,j:j||{}}}
async function push(){
  if(!sess)return;if(syncing){again=true;return}syncing=true;
  try{
    const r=await api('/api/data',{method:'PUT',body:{rev,data:S}});
    if(r.ok){rev=r.j.rev;cache(again);setSync(again?'saving':'saved')}
    else if(r.status===409){
      if(((r.j.data&&r.j.data.ts)||0)>S.ts){S=Object.assign(blank(),r.j.data);rev=r.j.rev;cache(false);setSync('saved');toast('Data terbaru dari perangkat lain dimuat.');render()}
      else{rev=r.j.rev;again=true}
    }
    else if(r.status===401){syncing=false;expired();return}
    else{setSync('error');clearTimeout(retryT);retryT=setTimeout(push,15000)}
  }catch(e){setSync('offline');clearTimeout(retryT);retryT=setTimeout(push,15000)}
  syncing=false;
  if(again){again=false;push()}
}
async function load(){
  let loc=null;try{loc=JSON.parse(ls.get(DK(sess.uname)))}catch(e){}
  try{
    const r=await api('/api/data');
    if(r.status===401){expired();return false}
    if(!r.ok)throw new Error('x');
    rev=r.j.rev;const srv=Object.assign(blank(),r.j.data);
    if(loc&&loc.dirty&&((loc.S&&loc.S.ts)||0)>(srv.ts||0)){S=Object.assign(blank(),loc.S);cache(true);setSync('saving');push()}
    else{S=srv;cache(false);setSync('saved')}
  }catch(e){if(loc&&loc.S){S=Object.assign(blank(),loc.S);rev=loc.rev||0;dirty=!!loc.dirty}else{S=blank()}setSync('offline');clearTimeout(retryT);retryT=setTimeout(push,15000)}
  return true;
}
function expired(){ls.del(SK);sess=null;showAuth('Sesi berakhir. Masuk lagi dengan PIN. Progres di perangkat ini tetap aman.','login')}

/* ===== auth ===== */
function showAuth(msg,mode){
  AUTH=mode||AUTH;$('#shell').hidden=true;const a=$('#auth');a.hidden=false;const reg=AUTH==='register';
  a.innerHTML=`<div class="auth-card"><h1>Persiapan Beasiswa Kuliah</h1><p class="muted">Siapkan TOEFL, dokumen, dan wawancara untuk beasiswa S2 Ilmu Komunikasi. Progresmu tersimpan di akun dan bisa dibuka dari perangkat mana pun.</p>
  <div class="sub" role="group" aria-label="Pilih masuk atau buat akun"><button type="button" data-act="authmode" data-a1="login" aria-pressed="${!reg}">Masuk</button><button type="button" data-act="authmode" data-a1="register" aria-pressed="${reg}">Buat akun</button></div>
  <form id="af" novalidate>
    <label for="a_u">Nama pengguna</label><input id="a_u" autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="24" required>
    ${reg?`<label for="a_n">Nama panggilan</label><input id="a_n" maxlength="40" autocomplete="nickname">`:''}
    <label for="a_p">PIN 6 digit</label><input id="a_p" class="pin" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="6" autocomplete="${reg?'new-password':'current-password'}" required>
    ${reg?`<label for="a_p2">Ulangi PIN</label><input id="a_p2" class="pin" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="6" autocomplete="new-password" required>`:''}
    <p class="err" id="a_e" role="alert">${esc(msg||'')}</p>
    <button class="btn" type="submit" id="a_b" style="width:100%;justify-content:center">${reg?'Buat akun':'Masuk'}</button>
  </form>
  <p class="muted" style="font-size:.92rem;margin-top:1rem">${reg?'Catat PIN-mu. Tidak ada fitur lupa PIN, jadi PIN yang hilang tidak bisa dipulihkan. ':''}Salah PIN 5 kali mengunci akun selama 15 menit.</p></div>`;
  $('#a_u').focus();
}
async function doAuth(){
  const reg=AUTH==='register',u=$('#a_u').value.trim().toLowerCase(),p=$('#a_p').value,e=$('#a_e'),b=$('#a_b');
  const fail=m=>{e.textContent=m};
  if(!/^[a-z0-9_.-]{3,24}$/.test(u))return fail('Nama pengguna 3–24 karakter: huruf kecil, angka, titik, garis bawah atau strip.');
  if(!/^\d{6}$/.test(p))return fail('PIN harus 6 digit angka.');
  if(reg&&p!==$('#a_p2').value)return fail('Kedua PIN belum sama.');
  b.disabled=true;e.textContent='';
  try{
    const r=await api(reg?'/api/register':'/api/login',{method:'POST',auth:false,body:{uname:u,pin:p,name:reg?$('#a_n').value.trim():''}});
    if(!r.ok){b.disabled=false;return fail(r.j.error||'Gagal masuk. Coba lagi.')}
    sess={token:r.j.token,uname:r.j.user.uname,name:r.j.user.name};ls.set(SK,JSON.stringify(sess));await enter();
  }catch(x){b.disabled=false;fail('Tidak bisa terhubung ke server. Periksa koneksi lalu coba lagi.')}
}
async function enter(){
  if(!(await load()))return;
  $('#auth').hidden=true;$('#auth').innerHTML='';$('#shell').hidden=false;$('#who').textContent=sess.name||sess.uname;
  if(!S.v.start){S.v.start=today();save()}
  tab=(location.hash||'#beranda').slice(1);render();
}

/* ===== util ===== */
const ymd=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const today=()=>ymd(new Date());
const daysTo=s=>Math.round((new Date(s+'T00:00:00')-new Date(today()+'T00:00:00'))/864e5);
const fmt=s=>new Date(s+'T00:00:00').toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'});
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const markDay=()=>{if(!S.days.includes(today())){S.days.push(today());save()}};
const streak=()=>{const s=new Set(S.days);let n=0;const d=new Date();if(!s.has(ymd(d)))d.setDate(d.getDate()-1);while(s.has(ymd(d))){n++;d.setDate(d.getDate()-1)}return n};
const val=(k,d)=>S.v[k]!=null?S.v[k]:d;
const dl=id=>{const s=SCH.find(x=>x.id===id);return val('dl_'+id,s.est)};
const wc=k=>{const t=(S.v[k]||'').trim();return t?t.split(/\s+/).length:0};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove('on'),2600)}
function say(text,rate){try{if(!('speechSynthesis' in window))throw 0;const u=new SpeechSynthesisUtterance(text);u.lang='en-US';u.rate=rate||.9;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){toast('Suara tidak tersedia di perangkat ini. Baca teksnya.')}}
function sayLines(lines,rate){try{if(!('speechSynthesis' in window))throw 0;speechSynthesis.cancel();lines.forEach(l=>{const u=new SpeechSynthesisUtterance(l[1]);u.lang='en-US';u.rate=rate;u.pitch=l[0]==='M'?.75:1.2;speechSynthesis.speak(u)})}catch(e){toast('Suara tidak tersedia di perangkat ini. Baca transkrip.')}}
function tick(id,secs){clearInterval(tick.h);let r=secs;const f=()=>{const el=document.getElementById(id);if(!el){clearInterval(tick.h);return}el.textContent=String(Math.floor(r/60)).padStart(2,'0')+':'+String(r%60).padStart(2,'0');if(r<=0){clearInterval(tick.h);el.textContent='Waktu habis';return}r--};f();tick.h=setInterval(f,1000)}
const inp=(k,o)=>{o=o||{};return `<input id="f_${k}" data-k="${k}" type="${o.type||'text'}" value="${esc(o.def!=null?o.def:'')}" placeholder="${esc(o.ph||'')}" ${o.re?'data-re="1"':''} ${o.min!=null?`min="${o.min}" max="${o.max}" step="${o.step||1}"`:''}>`};
const ta=(k,rows,ph,def)=>`<textarea id="f_${k}" data-k="${k}" rows="${rows}" placeholder="${esc(ph||'')}">${esc(def||'')}</textarea>`;
const sel=(k,opts,re)=>`<select id="f_${k}" data-k="${k}" ${re?'data-re="1"':''}>${opts.map(o=>`<option>${esc(o)}</option>`).join('')}</select>`;
const chk=(k,label,re)=>`<label class="chk ${val(k,false)?'done':''}"><input type="checkbox" data-k="${k}" ${re?'data-re="1"':''}><span>${esc(label)}</span></label>`;

const ICON={beranda:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',beasiswa:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5"/>',langkah:'<path d="M5 21V4"/><path d="M5 4h11l-2 4 2 4H5"/>',inggris:'<path d="M4 5h16v11H9l-5 4z"/>',dokumen:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',wawancara:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'};
const TABS=[['beranda','Beranda','Beranda'],['beasiswa','Beasiswa','Beasiswa'],['langkah','Langkah','Langkah persiapan'],['inggris','Inggris','Bahasa Inggris'],['dokumen','Dokumen','Dokumen'],['wawancara','Wawancara','Wawancara dan LGD']];
const SUB={inggris:'rencana',dokumen:'esai',wawancara:'bank'};
const subnav=(t,items)=>`<div class="sub" role="group">${items.map(([k,l])=>`<button type="button" data-act="sub" data-a1="${t}" data-a2="${k}" aria-pressed="${SUB[t]===k}">${l}</button>`).join('')}</div>`;
let tab='beranda',VQ=null,RI=0,LI=0,WI=0,SHOW={},IV=null,LG=null,ES='kontribusi',IVF={c:'Semua',s:'Semua'},EF='Semua',CONF={};
const OPEN=new Set();

/* ===== kuis ===== */
const QS={gr:GR,we:ER};RD.forEach((r,i)=>QS['rd'+i]=r.qs);LS.forEach((r,i)=>QS['ls'+i]=r.qs);
const QN={gr:'Grammar: melengkapi kalimat',we:'Written Expression: cari kesalahan'};RD.forEach((r,i)=>QN['rd'+i]='Reading: '+r.t);LS.forEach((r,i)=>QN['ls'+i]='Listening: '+r.t);
const secOf=id=>id==='gr'||id==='we'?'Structure':id.startsWith('rd')?'Reading':'Listening';
const QST={};
function quiz(id){
  const qs=QS[id];let s=QST[id];
  if(!s){
    if(qs.length>12)return `<div class="card"><h3>${esc(QN[id])}</h3><p>${qs.length} soal tersedia. Satu sesi memuat 10 soal acak, jadi tiap sesi berbeda.</p><div class="row"><button class="btn" data-act="qstart" data-a1="${id}" data-a2="10" type="button">Mulai sesi 10 soal</button><button class="btn ghost" data-act="qstart" data-a1="${id}" data-a2="all" type="button">Semua ${qs.length} soal berurutan</button></div></div>`;
    s=QST[id]={order:qs.map((_,i)=>i),i:0,sc:0,pick:null};
  }
  const n=s.order.length;
  if(s.i>=n)return `<div class="card"><h3>Sesi selesai</h3><p class="big">${s.sc}/${n}</p><p class="muted">Soal yang salah masuk ke Buku kesalahan. Ulangi sampai kamu bisa menjelaskan tiap jawaban.</p><button class="btn" data-act="qreset" data-a1="${id}" type="button">Sesi baru</button></div>`;
  const q=qs[s.order[s.i]];
  return `<div class="card"><p class="muted">Soal ${s.i+1} dari ${n}</p><p class="qtext">${esc(q.q)}</p>${q.o.map((o,j)=>{const c=s.pick==null?'':j===q.a?'right':j===s.pick?'wrong':'';return `<button class="opt ${c}" data-act="pick" data-a1="${id}" data-a2="${j}" type="button" ${s.pick!=null?'disabled':''}><b>${'ABCD'[j]}</b><span>${esc(o)}</span></button>`}).join('')}${s.pick!=null?`<div class="exp"><b>${s.pick===q.a?'Benar.':'Jawaban yang benar: '+'ABCD'[q.a]+'.'}</b> ${esc(q.e)}</div><button class="btn" data-act="qnext" data-a1="${id}" type="button">${s.i+1<n?'Soal berikutnya':'Lihat skor'}</button>`:''}</div>`;
}
function addErr(id,q,j){
  const sec=secOf(id);if(S.errs.some(x=>x.q===q.q&&x.sec===sec))return;
  S.errs.unshift({id:uid(),date:today(),sec,q:q.q,pick:q.o[j],right:q.o[q.a],e:q.e,note:''});S.errs=S.errs.slice(0,300);toast('Masuk Buku kesalahan.')
}

/* ===== tampilan ===== */
const postmark=n=>`<svg class="postmark" viewBox="0 0 220 150" role="img" aria-label="${n} hari lagi menuju tenggat terdekat"><defs><path id="pmp" d="M150 75m-54 0a54 54 0 1 1 108 0a54 54 0 1 1-108 0"/></defs><g fill="none" stroke="currentColor" stroke-width="3"><circle cx="150" cy="75" r="64"/><circle cx="150" cy="75" r="51" stroke-width="1.5"/></g><text class="pm-t"><textPath href="#pmp">PERSIAPAN BEASISWA · S2 KOMUNIKASI · </textPath></text><text class="pm-n" x="150" y="88" text-anchor="middle">${n}</text><text class="pm-l" x="150" y="106" text-anchor="middle">hari lagi</text><g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M2 48q9-9 18 0t18 0t18 0"/><path d="M2 68q9-9 18 0t18 0t18 0"/><path d="M2 88q9-9 18 0t18 0t18 0"/><path d="M2 108q9-9 18 0t18 0t18 0"/></g></svg>`;
const weekNo=()=>S.v.start?Math.min(12,Math.max(1,Math.floor(-daysTo(S.v.start)/7)+1)):1;
const lastScore=()=>S.scores[S.scores.length-1];
const allQ=()=>IQ.map((q,i)=>({k:String(i),c:q[0],q:q[1],t:q[2],f:q[3]})).concat((S.cq||[]).map(q=>({k:'c_'+q.id,c:q.c||'Tambahan sendiri',q:q.q,t:'Pertanyaan tambahanmu.',f:q.f||'p',id:q.id})));
const stOf=k=>val('is_'+k,'Belum');

function vBeranda(){
  const done=RM.filter(r=>S.v['rm_'+r[0]]).length,pct=Math.round(done/RM.length*100);
  const mastered=WORDS.filter(w=>(S.vocab[w[0]]||{}).box>=4).length,last=lastScore();
  const ipk=+val('ipk',3.6),usia=+val('usia',23);
  const dls=SCH.map(s=>({n:s.n,d:dl(s.id)})).filter(x=>x.d).map(x=>({...x,k:daysTo(x.d)})).sort((a,b)=>a.k-b.k);
  const up=dls.filter(x=>x.k>=0),next=RM.find(r=>!S.v['rm_'+r[0]]);
  const qs=allQ(),siap=qs.filter(x=>['Siap','Lancar'].includes(stOf(x.k))).length;
  return `<section class="postcard"><div><h1>Persiapan Beasiswa Kuliah</h1><p class="lede">Jalan menuju S2 Ilmu Komunikasi: belajar TOEFL, siapkan dokumen, matangkan jawaban wawancara.</p><div class="row"><a class="btn" href="#inggris">Belajar Inggris hari ini</a><button class="btn ghost" data-act="markday" type="button">Tandai sudah belajar</button></div></div>${postmark(up.length?up[0].k:'–')}</section>
  <div class="stats"><div class="stat"><div class="n">${done}/${RM.length}</div><div class="l">Langkah selesai</div><div class="bar"><i style="width:${pct}%"></i></div></div><div class="stat"><div class="n">${streak()}</div><div class="l">Hari berturut-turut belajar</div></div><div class="stat"><div class="n">${mastered}/${WORDS.length}</div><div class="l">Kosakata dikuasai</div></div><div class="stat"><div class="n">${last?last.est:'–'}</div><div class="l">Estimasi skor ITP, target 500</div></div><div class="stat"><div class="n">${siap}/${qs.length}</div><div class="l">Jawaban wawancara siap</div></div></div>
  <div class="grid w2"><div class="card"><h3>Profil dan kelayakan</h3><div class="grid"><div><label for="f_ipk">IPK</label>${inp('ipk',{type:'number',def:3.6,min:0,max:4,step:.01,re:1})}</div><div><label for="f_usia">Usia</label>${inp('usia',{type:'number',def:23,min:15,max:60,re:1})}</div></div>
   <p><span class="pill ${ipk>=3?'ok':'bad'}">IPK ${ipk>=3?'memenuhi':'di bawah'} minimal LPDP 3,00</span> <span class="pill ${usia<=35?'ok':'bad'}">Usia ${usia<=35?'memenuhi':'melewati'} batas 35</span> <span class="pill ${last&&last.est>=500?'ok':'warn'}">${last?(last.est>=500?'Skor ITP memenuhi 500':'Skor ITP kurang '+(500-last.est)):'Belum ada skor bahasa Inggris'}</span></p><p class="muted">Batas LPDP dihitung per 31 Desember tahun pendaftaran. Syarat tiap beasiswa bisa berbeda.</p></div>
  <div class="card"><h3>Tenggat terdekat</h3>${dls.length?dls.map(x=>`<p><b>${esc(x.n)}</b><br><span class="muted">${fmt(x.d)}</span> <span class="pill ${x.k<0?'bad':x.k<60?'warn':''}">${x.k<0?'sudah lewat':x.k+' hari lagi'}</span></p>`).join(''):'<p class="muted">Isi tanggal di tab Beasiswa.</p>'}</div></div>
  <div class="card"><h3>Langkah berikutnya</h3><p>${next?esc(next[2]):'Semua langkah selesai.'}</p><p class="muted">Rencana TOEFL: minggu ke-${weekNo()} dari 12. <a href="#inggris" data-act="goweek">Buka rencana</a></p></div>
  <div class="note">Data beasiswa diambil dari pola 2026. Cek situs resmi dan booklet sebelum mendaftar.</div>`;
}

function vBeasiswa(){
  return `<h1>Beasiswa dalam negeri</h1><div class="note">Jadwal 2027 belum diumumkan. Tanggal awal adalah perkiraan dari pola 2026; ubah setelah pengumuman resmi.</div>`+SCH.map(s=>`<div class="card"><div class="row" style="justify-content:space-between"><h3>${esc(s.n)}</h3>${s.link?`<a class="btn ghost sm" href="${esc(s.link)}" target="_blank" rel="noopener">Buka situs resmi</a>`:''}</div><p class="muted">${esc(s.by)}</p><p><b>Jadwal acuan.</b> ${esc(s.win)}</p><ul class="t">${s.syarat.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
  <div class="grid"><div><label for="f_dl_${s.id}">Tanggal tutup pendaftaran (milikmu)</label>${inp('dl_'+s.id,{type:'date',def:s.est})}<span class="muted">${esc(s.estNote)}</span></div><div><label for="f_st_${s.id}">Status</label>${sel('st_'+s.id,['Riset','Persiapan','Sudah daftar','Lolos','Tidak lolos atau ditunda'])}</div></div><label for="f_nt_${s.id}">Catatan</label>${ta('nt_'+s.id,2,'Syarat tambahan, kontak, tautan pendaftaran')}</div>`).join('');
}

function vLangkah(){
  const done=RM.filter(r=>S.v['rm_'+r[0]]).length;
  const stamps=PHASES.map((p,i)=>{const it=RM.filter(r=>r[1]===i),d=it.filter(r=>S.v['rm_'+r[0]]).length,full=d===it.length;return `<div class="stamp ${full?'full':''}"><div class="ph">${esc(p[0])}</div><div class="tt">${esc(p[2])}</div><div class="when">${esc(p[1])}</div><div class="cnt">${d}/${it.length}</div>${full?'<span class="seal">Selesai</span>':''}</div>`}).join('');
  return `<h1>Langkah persiapan</h1><p>${done} dari ${RM.length} selesai. Tiap fase yang tuntas mendapat cap.</p><div class="stamps">${stamps}</div>`+PHASES.map((p,i)=>`<h2>${esc(p[0])}: ${esc(p[2])} <span class="muted" style="font-size:1rem">${esc(p[1])}</span></h2>`+RM.filter(r=>r[1]===i).map(r=>chk('rm_'+r[0],r[2],1)).join('')).join('')+`<div class="note">Jadwal di atas mengejar pendaftaran Tahap 2 2027 (Jun–Jul). Bila Tahap 1 (Jan–Feb) terasa terlalu cepat, tidak apa-apa: skor bahasa Inggris dan esai adalah penentu utama.</div>`;
}

function vInggris(){
  const tabs=[['rencana','Rencana'],['pustaka','Pustaka'],['kosakata','Kosakata'],['grammar','Grammar'],['we','Written Expression'],['pola','Pola Structure'],['reading','Reading'],['listening','Listening'],['writing','Writing'],['skor','Skor'],['kesalahan','Buku kesalahan']];
  let body='';const t=SUB.inggris;
  if(t==='rencana'){
    const cw=weekNo(),h=S.hist.slice(-5).reverse();
    body=`<div class="card"><h3>Tentang TOEFL ITP Level 1</h3><div class="scroll"><table><thead><tr><th>Bagian</th><th>Soal</th><th>Waktu</th><th>Skala</th></tr></thead><tbody>${ITP.rows.map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="muted">Skor tes berlaku 2 tahun. Acuan LPDP untuk magister dalam negeri: ITP 500 (cek booklet tahun berjalan). Sumber: ETS.</p>
    <h3 style="margin-top:1rem">Batas CEFR dari ETS</h3><div class="scroll"><table><thead><tr><th>CEFR</th><th>Total</th><th>Listening</th><th>Structure</th><th>Reading</th></tr></thead><tbody>${ITP.cefr.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="muted">Skor 500 berada di antara B1 (433) dan B2 (543).</p></div>
    <div class="card"><h3>Rutinitas 60 menit</h3><ul class="t">${STUDYDAY.map(r=>`<li><b>${r[0]}:</b> ${esc(r[1])}</li>`).join('')}</ul><button class="btn" data-act="markday" type="button">Tandai selesai hari ini</button></div>
    <h2>Rencana 12 minggu</h2><p class="muted">Kamu di minggu ke-${cw}. Centang tugas yang selesai.</p>`+PLAN.map((w,wi)=>{const d=w.f.filter((_,i)=>S.v['p'+wi+'_'+i]).length,key='w'+wi;return `<details class="q" data-key="${key}" ${OPEN.has(key)||(wi+1===cw&&!OPEN.has('x'+key))?'open':''}><summary><span class="sum-t">${esc(w.t)}</span><span class="pill ${d===w.f.length?'ok':''}">${d}/${w.f.length}</span></summary><div class="qb">${w.f.map((x,i)=>chk('p'+wi+'_'+i,x,1)).join('')}</div></details>`}).join('')+
    `<h2>Strategi per bagian</h2>`+TIPS.map(t=>`<div class="card"><h3>${esc(t[0])}</h3><ul class="t">${t[1].map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')+
    `<div class="card"><h3>Riwayat kuis terakhir</h3>${h.length?`<table><tbody>${h.map(x=>`<tr><td>${fmt(x.date)}</td><td>${esc(QN[x.id])}</td><td>${x.sc}/${x.n}</td></tr>`).join('')}</tbody></table>`:'<p class="muted">Belum ada. Mulai dari tab Grammar.</p>'}</div>`;
  }else if(t==='pustaka'){
    body=`<p>Kumpulan sumber belajar TOEFL ITP dan bahasa Inggris akademik. Mulai dari yang resmi, lalu pilih satu sumber per keterampilan dan tekuni.</p>`+RES.map(g=>`<div class="card"><h3>${esc(g.g)}</h3>${g.items.map(i=>`<p>${i[1]?`<a href="${esc(i[1])}" target="_blank" rel="noopener"><b>${esc(i[0])}</b></a>`:`<b>${esc(i[0])}</b>`}<br><span class="muted">${esc(i[2])}</span></p>`).join('')}</div>`).join('')+`<p class="muted">Tautan bisa berubah. Bila ada yang tidak terbuka, cari nama sumbernya di mesin pencari.</p>`;
  }else if(t==='kosakata'){
    const due=WORDS.filter(w=>{const s=S.vocab[w[0]];return !s||s.due<=today()}),fresh=WORDS.filter(w=>!S.vocab[w[0]]).length;
    if(!VQ)body=`<div class="card"><h3>Kartu kosakata akademik</h3><p>${WORDS.length} kata, ${fresh} belum dipelajari, ${due.length} siap diulang hari ini.</p><p class="muted">Kata yang kamu hafal muncul lagi dengan jeda 1, 2, 4, 8, lalu 16 hari.</p><button class="btn" data-act="vstart" type="button" ${due.length?'':'disabled'}>${due.length?'Mulai sesi ('+Math.min(15,due.length)+' kartu)':'Tidak ada kartu hari ini'}</button></div>`;
    else{const w=WORDS.find(x=>x[0]===VQ.list[VQ.i]);body=`<div class="card fc"><p class="muted">Kartu ${VQ.i+1} dari ${VQ.list.length}</p><div class="w">${esc(w[0])}</div><button class="btn ghost sm" data-act="say" data-a1="${esc(w[0])}" type="button">Dengarkan</button>${VQ.show?`<p><b>${esc(w[1])}</b></p><p><i>${esc(w[2])}</i></p><div class="row" style="justify-content:center"><button class="btn ghost" data-act="vgrade" data-a1="0" type="button">Belum hafal</button><button class="btn" data-act="vgrade" data-a1="1" type="button">Hafal</button></div><p><button class="btn ghost sm" data-act="say" data-a1="${esc(w[2])}" type="button">Dengarkan kalimat</button></p>`:`<p><button class="btn" data-act="vshow" type="button">Tampilkan arti</button></p>`}</div>`}
  }else if(t==='grammar')body=`<p>Soal melengkapi kalimat gaya Structure. Baca penjelasan setiap jawaban, termasuk saat benar.</p>${quiz('gr')}`;
  else if(t==='we')body=`<p>Soal gaya Written Expression: temukan bagian [A]–[D] yang salah. Di tes asli bagian itu bergaris bawah.</p>${quiz('we')}`;
  else if(t==='pola')body=`<p>Pola yang paling sering diuji. Hafal polanya, bukan terjemahannya.</p>`+POLA.map((p,i)=>`<details class="q" data-key="pl${i}" ${OPEN.has('pl'+i)?'open':''}><summary><span class="sum-t">${i+1}. ${esc(p[0])}</span></summary><div class="qb"><p>${esc(p[1])}</p><p><span class="pill ok">Benar</span> ${esc(p[2])}</p><p><span class="pill bad">Salah</span> ${esc(p[3])}</p></div></details>`).join('');
  else if(t==='reading')body=`<div class="sub">${RD.map((r,i)=>`<button type="button" data-act="ri" data-a1="${i}" aria-pressed="${RI===i}">${esc(r.t)}</button>`).join('')}</div><div class="pass">${esc(RD[RI].x)}</div>${quiz('rd'+RI)}`;
  else if(t==='listening'){
    const l=LS[LI],tr=l.dlg?l.lines.map(x=>(x[0]==='M'?'Pria: ':'Wanita: ')+x[1]).join('\n'):l.x;
    body=`<div class="sub">${LS.map((r,i)=>`<button type="button" data-act="li" data-a1="${i}" aria-pressed="${LI===i}">${esc(r.t)}</button>`).join('')}</div><div class="card"><div class="row"><button class="btn" data-act="play" type="button">Putar audio</button><label for="f_rate" style="margin:0">Kecepatan</label><select id="f_rate" data-k="rate"><option value="0.8">Pelan</option><option value="0.9" selected>Normal</option><option value="1.05">Cepat</option></select><button class="btn ghost" data-act="stopsay" type="button">Berhenti</button></div><p class="muted">Dengarkan dulu, jawab soal, baru buka transkrip. Suara berasal dari browser, jadi kualitasnya bergantung perangkat.</p><button class="btn ghost sm" data-act="tr" type="button">${SHOW['tr'+LI]?'Sembunyikan':'Tampilkan'} transkrip</button>${SHOW['tr'+LI]?`<div class="pass" style="white-space:pre-line">${esc(tr)}</div>`:''}</div>${quiz('ls'+LI)}<div class="card"><h3>Shadowing</h3><p class="muted">Dengarkan satu kalimat, ucapkan keras-keras dengan irama yang sama, ulangi 3 kali.</p>${SHADOW.map(s=>`<p><button class="btn ghost sm" data-act="say" data-a1="${esc(s)}" data-a2="r" type="button">Putar</button> ${esc(s)}</p>`).join('')}</div>`;
  }else if(t==='writing')body=`<div class="card"><label for="f_wi">Soal</label><select id="f_wi" data-act="wi">${WP.map((p,i)=>`<option value="${i}" ${WI===i?'selected':''}>Soal ${i+1}</option>`).join('')}</select><p><b>${esc(WP[WI])}</b></p><div class="row"><button class="btn" data-act="timer" data-a1="1800" type="button">Mulai 30 menit</button><span class="big" id="tmr" style="font-size:1.4rem">30:00</span></div><label for="f_wr_${WI}">Jawabanmu <span class="muted">(<span data-count="wr_${WI}">${wc('wr_'+WI)}</span> kata, target 150–250)</span></label>${ta('wr_'+WI,12,'Tulis di sini...')}<h3 style="margin-top:1rem">Periksa sendiri</h3>${['Pendapat jelas di paragraf pertama','Dua alasan, masing-masing dengan contoh','Ada kata penghubung (for example, in contrast, as a result)','Kesimpulan satu atau dua kalimat','Sudah baca ulang untuk ejaan dan tata bahasa'].map((c,i)=>chk('wc_'+WI+'_'+i,c)).join('')}</div><div class="card"><h3>Frasa berguna</h3><p>In my opinion, … · One reason is that … · For example, … · In contrast, … · As a result, … · To sum up, …</p></div>`;
  else if(t==='skor'){
    const last=lastScore(),pts=S.scores.map(x=>x.est);
    const X=i=>pts.length>1?20+i*(260/(pts.length-1)):150,Y=v=>80-(Math.min(677,Math.max(310,v))-310)/367*70;
    const spark=pts.length?`<svg class="spark" viewBox="0 0 300 90" role="img" aria-label="Grafik estimasi skor"><line x1="10" x2="290" y1="${Y(500)}" y2="${Y(500)}" stroke="var(--red)" stroke-dasharray="4 4"/><text x="12" y="${Y(500)-3}" font-size="10" fill="var(--red)" font-family="Barlow Semi Condensed">target 500</text><polyline fill="none" stroke="var(--blue)" stroke-width="2.5" points="${pts.map((v,i)=>X(i)+','+Y(v)).join(' ')}"/>${pts.map((v,i)=>`<circle cx="${X(i)}" cy="${Y(v)}" r="4" fill="var(--blue)"/>`).join('')}</svg>`:'';
    const band=last?ITP.cefr.find(c=>last.est>=c[1]):null;
    body=`<div class="card"><h3>Hitung estimasi skor ITP</h3><p class="muted">Masukkan skor tiap bagian dari simulasi atau tes resmi. Listening dan Structure 31–68, Reading 31–67. Estimasi = (L + S + R) × 10 ÷ 3.</p><div class="grid"><div><label for="f_sl">Listening</label>${inp('sl',{type:'number',min:31,max:68})}</div><div><label for="f_ss">Structure</label>${inp('ss',{type:'number',min:31,max:68})}</div><div><label for="f_sr">Reading</label>${inp('sr',{type:'number',min:31,max:67})}</div></div><p><button class="btn" data-act="savescore" type="button">Simpan skor</button></p>${last?`<p>Terakhir: <b>${last.est}</b> ${last.est>=500?'(memenuhi 500)':'(kurang '+(500-last.est)+' dari 500)'}${band?`. Total di atas batas ${band[0]} ETS (${band[1]}).`:''}</p>`:''}${spark}</div><div class="card scroll"><table><thead><tr><th>Tanggal</th><th>L</th><th>S</th><th>R</th><th>Estimasi</th></tr></thead><tbody>${S.scores.slice().reverse().map(x=>`<tr><td>${fmt(x.date)}</td><td>${x.l}</td><td>${x.s}</td><td>${x.r}</td><td>${x.est}</td></tr>`).join('')||'<tr><td colspan="5" class="muted">Belum ada skor.</td></tr>'}</tbody></table></div>`;
  }else if(t==='kesalahan'){
    const secs=['Semua','Listening','Structure','Reading','Kosakata','Lainnya'],list=S.errs.filter(x=>EF==='Semua'||x.sec===EF);
    body=`<p>Soal yang salah masuk ke sini otomatis. Baca ulang tiap catatan sebelum simulasi tes.</p><div class="card"><h3>Catat kesalahan dari tes lain</h3><div class="grid"><div><label for="f_eb_sec">Bagian</label>${sel('eb_sec',secs.slice(1))}</div></div><label for="f_eb_txt">Apa yang salah dan pelajarannya</label>${ta('eb_txt',3,'Contoh: "despite of" salah. Pakai "despite" atau "in spite of".')}<p><button class="btn" data-act="eradd" type="button">Tambah catatan</button></p></div>
    <div class="row"><label for="f_ef" style="margin:0">Tampilkan</label><select id="f_ef" data-act="ef">${secs.map(s=>`<option ${EF===s?'selected':''}>${s}</option>`).join('')}</select><span class="muted">${list.length} catatan</span></div>`+
    (list.length?list.map(x=>`<div class="card"><p><span class="pill">${esc(x.sec)}</span> <span class="muted">${fmt(x.date)}</span></p>${x.q?`<p class="qtext">${esc(x.q)}</p>`:''}${x.pick?`<p><span class="pill bad">Jawabanmu</span> ${esc(x.pick)}</p><p><span class="pill ok">Benar</span> ${esc(x.right)}</p>`:''}${x.e?`<div class="exp">${esc(x.e)}</div>`:''}${x.q?'':`<p>${esc(x.note)}</p>`}<label for="f_en_${x.id}">Catatanku</label>${ta('en_'+x.id,2,'Mengapa aku salah?')}<p><button class="btn ghost sm" data-act="erdel" data-a1="${x.id}" type="button">${CONF['e'+x.id]?'Yakin hapus?':'Hapus'}</button></p></div>`).join(''):'<div class="card"><p class="muted">Belum ada catatan. Kerjakan kuis atau tambahkan sendiri.</p></div>');
  }
  return `<h1>Bahasa Inggris</h1><p>Target awal: TOEFL ITP 500 untuk magister dalam negeri. Cek skor yang diminta booklet tahun berjalan.</p>`+subnav('inggris',tabs)+body;
}

function vDokumen(){
  const tabs=[['esai','Esai'],['rencana','Rencana studi'],['rekom','Rekomendasi'],['berkas','Berkas'],['loa','LoA dan kampus']];
  const t=SUB.dokumen;let body='';
  if(t==='esai'){const e=ESAI[ES];
    body=`<div class="sub">${Object.keys(ESAI).map(k=>`<button type="button" data-act="es" data-a1="${k}" aria-pressed="${ES===k}">${ESAI[k].n}</button>`).join('')}</div><p>Tulis tiap bagian terpisah, lalu gabungkan. Total <b><span data-count-sum="${ES}">${e.s.reduce((a,_,i)=>a+wc('es_'+ES+'_'+i),0)}</span></b> kata.</p>`+e.s.map((s,i)=>`<div class="card"><label for="f_es_${ES}_${i}" style="margin-top:0">${i+1}. ${esc(s[0])} <span class="muted">(<span data-count="es_${ES}_${i}">${wc('es_'+ES+'_'+i)}</span> kata)</span></label><p class="muted">${esc(s[1])}</p>${ta('es_'+ES+'_'+i,6,'')}</div>`).join('')+`<p><button class="btn" data-act="copyes" type="button">Salin seluruh esai</button></p><div class="note">Pegang satu pesan utama. Hindari klaim tanpa bukti; tiap pengalaman butuh angka atau hasil.</div>`;
  }else if(t==='rencana')body=RENCANA.map((r,i)=>`<div class="card"><label for="f_rc_${i}" style="margin-top:0">${esc(r[0])}</label>${ta('rc_'+i,r[1],'')}</div>`).join('');
  else if(t==='rekom')body=`<div class="card"><h3>Pemberi rekomendasi</h3>${[0,1,2].map(i=>`<div class="grid"><div><label for="f_rn_${i}">Nama dan jabatan</label>${inp('rn_'+i)}</div><div><label for="f_rk_${i}">Kontak</label>${inp('rk_'+i)}</div><div><label for="f_rs_${i}">Status</label>${sel('rs_'+i,['Belum dihubungi','Sudah diminta','Surat diterima','Sudah diunggah'])}</div></div>`).join('')}</div><div class="card"><h3>Pesan permintaan</h3><label for="f_rec_tpl">Ubah bagian dalam kurung siku</label>${ta('rec_tpl',12,'',REC_TPL)}<p><button class="btn" data-act="copyrec" type="button">Salin pesan</button></p></div><div class="card"><h3>Bahan untuk pemberi rekomendasi</h3><p class="muted">Berikan ringkasan agar suratnya spesifik.</p><label for="f_rb">Tiga hal yang ingin ditonjolkan, dengan contoh dan angka</label>${ta('rb',6,'')}</div>`;
  else if(t==='berkas')body=`<div class="card"><p>${BERKAS.filter((_,i)=>S.v['bk_'+i]).length} dari ${BERKAS.length} siap.</p>${BERKAS.map((b,i)=>chk('bk_'+i,b,1)).join('')}</div>`;
  else body=`<div class="card"><h3>Tentang LoA</h3><p>LoA unconditional biasanya meminta skor TOEFL atau IELTS yang memenuhi syarat kampus, tema riset, ijazah, transkrip, dan pernyataan sponsor. Tanpa LoA, LPDP tetap bisa diikuti dengan memilih 3 kampus atau prodi serumpun dari daftar PT tujuannya.</p></div><div class="card scroll"><table><thead><tr><th>Kampus</th><th>Prodi</th><th>Jadwal seleksi atau tes</th><th>Status</th></tr></thead><tbody>${KAMPUS.map((k,i)=>`<tr><td>${inp('kp_'+i,{def:k})}</td><td>${inp('kd_'+i,{def:'Magister Ilmu Komunikasi'})}</td><td>${inp('kj_'+i,{ph:'Isi dari laman kampus'})}</td><td>${sel('ks_'+i,['Riset','Daftar','Sudah tes','LoA diterima','Ditolak'])}</td></tr>`).join('')}</tbody></table></div><p class="muted">Daftar kampus hanyalah saran awal. Pastikan kampus dan prodi masuk daftar PT tujuan pada booklet beasiswa.</p>`;
  return `<h1>Dokumen</h1>`+subnav('dokumen',tabs)+body;
}

function qCard(x){
  const k=x.k,st=stOf(k),key='iq'+k;
  return `<details class="q st-${st}" data-key="${key}" ${OPEN.has(key)?'open':''}><summary><span class="sum-t">${esc(x.q)}</span><span class="pill ${st==='Siap'||st==='Lancar'?'ok':st==='Draf'?'warn':''}">${st}</span></summary><div class="qb"><p class="muted">Petunjuk: ${esc(x.t)} Kerangka yang cocok: ${KERANGKA[x.f]}.</p>
  <label for="f_ia_${k}">Template jawabanmu <span class="muted">(<span data-count="ia_${k}">${wc('ia_'+k)}</span> kata, ±<span data-secs="ia_${k}">${Math.round(wc('ia_'+k)/130*60)}</span> detik bicara)</span></label>${ta('ia_'+k,8,'Tulis jawabanmu atau isi kerangka dulu')}
  <div class="tools"><div><label for="f_is_${k}">Status</label>${sel('is_'+k,STATUSQ,1)}</div><button class="btn ghost sm" data-act="skel" data-a1="${k}" data-a2="${x.f}" type="button">Isi kerangka ${KERANGKA[x.f]}</button><button class="btn ghost sm" data-act="latih" data-a1="${k}" type="button">Latih bicara</button><button class="btn ghost sm" data-act="copyans" data-a1="${k}" type="button">Salin</button>${x.id?`<button class="btn ghost sm" data-act="cqdel" data-a1="${x.id}" type="button">${CONF['q'+x.id]?'Yakin hapus?':'Hapus pertanyaan'}</button>`:''}</div></div></details>`;
}

function vWawancara(){
  const tabs=[['bank','Bank jawaban'],['latihan','Latihan acak'],['lgd','LGD'],['kerangka','Kerangka jawaban']];
  const t=SUB.wawancara;let body='';const qs=allQ();
  if(t==='bank'){
    const siap=qs.filter(x=>['Siap','Lancar'].includes(stOf(x.k))).length,cats=['Semua',...new Set(qs.map(x=>x.c))];
    const f=qs.filter(x=>(IVF.c==='Semua'||x.c===IVF.c)&&(IVF.s==='Semua'||stOf(x.k)===IVF.s));let cur='';
    body=`<p>Tulis jawabanmu sendiri di tiap pertanyaan, jadikan template, lalu naikkan statusnya sampai lancar. Semua tersimpan di akunmu.</p><div class="card"><p><b>${siap}</b> dari ${qs.length} jawaban berstatus siap atau lancar.</p><div class="bar"><i style="width:${Math.round(siap/qs.length*100)}%"></i></div>
    <div class="tools"><div><label for="f_ivc">Kategori</label><select id="f_ivc" data-act="ivc">${cats.map(c=>`<option ${IVF.c===c?'selected':''}>${esc(c)}</option>`).join('')}</select></div><div><label for="f_ivs">Status</label><select id="f_ivs" data-act="ivs">${['Semua',...STATUSQ].map(c=>`<option ${IVF.s===c?'selected':''}>${c}</option>`).join('')}</select></div><button class="btn ghost sm" data-act="copyall" type="button">Salin semua jawaban</button></div></div>`
    +(f.length?f.map(x=>{const h=x.c!==cur?`<h2>${esc(x.c)}</h2>`:'';cur=x.c;return h+qCard(x)}).join(''):'<div class="card"><p class="muted">Tidak ada pertanyaan dengan filter ini.</p></div>')
    +`<div class="card"><h3>Tambah pertanyaan sendiri</h3><label for="f_cq_new">Pertanyaan</label>${ta('cq_new',2,'Contoh: Apa pelajaran terbesar dari organisasi yang kamu pimpin?')}<div class="tools"><div><label for="f_cq_f">Kerangka</label><select id="f_cq_f" data-k="cq_f"><option value="p">PREP (pendapat)</option><option value="s">STAR (pengalaman)</option><option value="t">Lalu, kini, depan</option></select></div><button class="btn" data-act="cqadd" type="button">Tambahkan</button></div></div>`;
  }else if(t==='latihan'){
    const x=IV!=null?qs.find(q=>q.k===IV):null;
    body=`<div class="card"><p class="muted">Sudah ${val('ivcount',0)} latihan. Jawab keras-keras sambil melihat templatemu, lalu ulangi tanpa melihat.</p><button class="btn" data-act="wnew" type="button">Pertanyaan acak</button>${x?`<h3 style="margin-top:1rem">${esc(x.q)}</h3><p><span class="pill">${esc(x.c)}</span></p><div class="row"><button class="btn ghost sm" data-act="timer" data-a1="120" type="button">Timer 2 menit</button><span class="big" id="tmr" style="font-size:1.4rem">02:00</span><button class="btn ghost sm" data-act="tip" type="button">${SHOW.tip?'Sembunyikan':'Lihat'} petunjuk</button></div>${SHOW.tip?`<div class="exp">${esc(x.t)}</div>`:''}<label for="f_ia_${x.k}">Template jawabanmu <span class="muted">(<span data-count="ia_${x.k}">${wc('ia_'+x.k)}</span> kata)</span></label>${ta('ia_'+x.k,7,'Belum ada template. Tulis di sini.')}<div class="tools"><div><label for="f_is_${x.k}">Status</label>${sel('is_'+x.k,STATUSQ,1)}</div></div>`:''}</div>`;
  }else if(t==='lgd'){
    body=`<div class="card"><button class="btn" data-act="lgdnew" type="button">Topik acak</button>${LG!=null?`<h3 style="margin-top:1rem">${esc(LGD[LG])}</h3><div class="row"><button class="btn ghost sm" data-act="timer" data-a1="900" type="button">Timer 15 menit</button><span class="big" id="tmr" style="font-size:1.4rem">15:00</span></div>`:''}</div><div class="card"><h3>Pola diskusi</h3><ul class="t"><li>Mulai dengan definisi masalah dan kerangka 2–3 sudut pandang.</li><li>Bicara 2–3 kali, tiap kali kurang dari 1 menit.</li><li>Sebut nama teman dan sambung poinnya: "Menambahkan poin Rina tadi, ...".</li><li>Pakai satu data atau contoh nyata per argumen.</li><li>Rangkum pada menit terakhir bila belum ada yang merangkum.</li><li>Tidak memotong, tidak mendominasi, tetap tenang saat dibantah.</li></ul></div><div class="card"><h3>Periksa sendiri setelah latihan</h3>${['Memberi kerangka atau definisi di awal','Menyambung pendapat teman minimal sekali','Memakai data atau contoh','Tidak memotong pembicaraan','Menutup atau merangkum'].map((c,i)=>chk('lc_'+i,c)).join('')}</div>`;
  }else body=`<div class="grid w2"><div class="card"><h3>STAR (pengalaman)</h3><ul class="t"><li><b>Situasi:</b> konteks singkat.</li><li><b>Tugas:</b> perananmu.</li><li><b>Aksi:</b> yang kamu lakukan, paling panjang.</li><li><b>Hasil:</b> angka dan pelajaran.</li></ul></div><div class="card"><h3>PREP (pendapat)</h3><ul class="t"><li><b>Poin:</b> jawaban dulu.</li><li><b>Reason:</b> alasan.</li><li><b>Example:</b> contoh nyata.</li><li><b>Poin lagi:</b> tutup dengan penegasan.</li></ul></div><div class="card"><h3>Lalu, kini, depan</h3><ul class="t"><li>Latar belakangmu.</li><li>Yang sedang kamu kerjakan.</li><li>Mengapa S2 dan rencana setelahnya.</li></ul></div><div class="card"><h3>Kebiasaan yang membantu</h3><ul class="t"><li>Jawab 1–2 menit, jangan lebih.</li><li>Jeda satu napas sebelum menjawab.</li><li>Jujur bila tidak tahu, lalu jelaskan cara kamu mencari tahu.</li><li>Rekam suaramu dan dengarkan ulang.</li></ul></div></div>`;
  return `<h1>Wawancara dan LGD</h1>`+subnav('wawancara',tabs)+body;
}

const VIEWS={beranda:vBeranda,beasiswa:vBeasiswa,langkah:vLangkah,inggris:vInggris,dokumen:vDokumen,wawancara:vWawancara};
function hydrate(){document.querySelectorAll('#main [data-k]').forEach(el=>{const v=S.v[el.dataset.k];if(el.type==='checkbox')el.checked=!!v;else if(v!=null)el.value=v})}
function render(){
  if(!sess)return;if(!VIEWS[tab])tab='beranda';
  const nav=long=>TABS.map(([k,s,l])=>`<a href="#${k}" ${k===tab?'aria-current="page"':''}><svg viewBox="0 0 24 24" aria-hidden="true">${ICON[k]}</svg><span>${long?l:s}</span></a>`).join('');
  $('#nav').innerHTML=nav(true);$('#bnav').innerHTML=nav(false);
  $('#main').innerHTML=VIEWS[tab]();hydrate();
}
const rr=()=>{const y=scrollY;render();scrollTo(0,y)};
window.addEventListener('hashchange',()=>{if(!sess)return;tab=(location.hash||'#beranda').slice(1);render();scrollTo(0,0);$('#main').focus({preventScroll:true})});

const A={
  authmode(m){showAuth('',m)},
  theme(){const cur=document.documentElement.dataset.theme||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'),n=cur==='dark'?'light':'dark';document.documentElement.dataset.theme=n;ls.set('pbk:theme',n)},
  async logout(){clearTimeout(pushT);if(dirty)await push();if(!dirty&&sess)ls.del(DK(sess.uname));else toast('Progres belum tersinkron; tersimpan di perangkat ini.');try{await api('/api/logout',{method:'POST'})}catch(e){}ls.del(SK);sess=null;S=blank();showAuth('Kamu sudah keluar.','login')},
  sub(t,k){SUB[t]=k;rr()},
  markday(){markDay();toast('Tercatat. Terus lanjutkan.');rr()},
  goweek(){SUB.inggris='rencana'},
  say(t,r){say(t,r?+(S.v.rate||.9):.9)},
  play(){const l=LS[LI],r=+(S.v.rate||.9);l.dlg?sayLines(l.lines,r):say(l.x,r)},
  stopsay(){try{speechSynthesis.cancel()}catch(e){}},
  qstart(id,n){const qs=QS[id],o=shuffle(qs.map((_,i)=>i));QST[id]={order:n==='all'?qs.map((_,i)=>i):o.slice(0,+n),i:0,sc:0,pick:null};rr()},
  pick(id,j){const s=QST[id];if(s.pick!=null)return;const q=QS[id][s.order[s.i]];s.pick=+j;if(+j===q.a)s.sc++;else addErr(id,q,+j);markDay();save();rr()},
  qnext(id){const s=QST[id];s.i++;s.pick=null;if(s.i>=s.order.length){S.hist.push({id,date:today(),sc:s.sc,n:s.order.length});save()}rr()},
  qreset(id){delete QST[id];rr()},
  ri(i){RI=+i;rr()},li(i){LI=+i;rr()},tr(){SHOW['tr'+LI]=!SHOW['tr'+LI];rr()},
  vstart(){const due=WORDS.filter(w=>{const s=S.vocab[w[0]];return !s||s.due<=today()});VQ={list:due.slice(0,15).map(w=>w[0]),i:0,show:false};rr()},
  vshow(){VQ.show=true;rr()},
  vgrade(g){const w=VQ.list[VQ.i],s=S.vocab[w]||{box:0},I=[0,1,2,4,8,16];
    if(+g){s.box=Math.min(5,s.box+1)}else{s.box=1;VQ.list.push(w)}
    const d=new Date();d.setDate(d.getDate()+I[s.box]);s.due=+g?ymd(d):today();S.vocab[w]=s;VQ.i++;VQ.show=false;
    if(VQ.i>=VQ.list.length){VQ=null;markDay();toast('Sesi selesai.')}save();rr()},
  timer(sec){tick('tmr',+sec)},
  savescore(){const l=+S.v.sl,s=+S.v.ss,r=+S.v.sr;if(!(l>=31&&l<=68&&s>=31&&s<=68&&r>=31&&r<=67)){toast('Isi skor: Listening dan Structure 31–68, Reading 31–67.');return}
    S.scores.push({date:today(),l,s,r,est:Math.round((l+s+r)*10/3)});markDay();save();rr()},
  ef(v){EF=v;rr()},
  eradd(){const t=(S.v.eb_txt||'').trim();if(!t){toast('Tulis dulu catatannya.');return}S.errs.unshift({id:uid(),date:today(),sec:S.v.eb_sec||'Listening',q:'',e:'',note:t});S.v.eb_txt='';save();rr()},
  erdel(id){if(!CONF['e'+id]){CONF['e'+id]=1;rr();return}delete CONF['e'+id];S.errs=S.errs.filter(x=>x.id!==id);delete S.v['en_'+id];save();rr()},
  es(k){ES=k;rr()},
  copyes(){copy(ESAI[ES].s.map((s,i)=>(S.v['es_'+ES+'_'+i]||'').trim()).filter(Boolean).join('\n\n'))},
  copyrec(){copy(S.v.rec_tpl||REC_TPL)},
  ivc(v){IVF.c=v;rr()},ivs(v){IVF.s=v;rr()},
  skel(k,f){const key='ia_'+k;if((S.v[key]||'').trim()){toast('Sudah ada isinya. Kosongkan dulu bila ingin memakai kerangka.');return}S.v[key]=SKEL[f];save();OPEN.add('iq'+k);rr()},
  latih(k){IV=k;SUB.wawancara='latihan';SHOW.tip=false;rr();scrollTo(0,0)},
  copyans(k){copy((S.v['ia_'+k]||'').trim())},
  copyall(){copy(allQ().filter(x=>(S.v['ia_'+x.k]||'').trim()).map(x=>`${x.q}\n[${stOf(x.k)}]\n${S.v['ia_'+x.k].trim()}`).join('\n\n'))},
  cqadd(){const t=(S.v.cq_new||'').trim();if(!t){toast('Tulis pertanyaannya dulu.');return}S.cq.push({id:uid(),c:'Tambahan sendiri',q:t,f:S.v.cq_f||'p'});S.v.cq_new='';save();rr()},
  cqdel(id){if(!CONF['q'+id]){CONF['q'+id]=1;rr();return}delete CONF['q'+id];S.cq=S.cq.filter(x=>x.id!==id);delete S.v['ia_c_'+id];delete S.v['is_c_'+id];save();rr()},
  wnew(){const qs=allQ();let pool=qs.filter(x=>stOf(x.k)!=='Lancar');if(!pool.length)pool=qs;IV=pool[Math.floor(Math.random()*pool.length)].k;SHOW.tip=false;S.v.ivcount=val('ivcount',0)+1;markDay();save();rr()},
  tip(){SHOW.tip=!SHOW.tip;rr()},
  lgdnew(){LG=Math.floor(Math.random()*LGD.length);rr()},
  wi(v){WI=+v;rr()}
};
function copy(t){if(!t){toast('Belum ada isi untuk disalin.');return}try{navigator.clipboard.writeText(t).then(()=>toast('Tersalin.'),()=>toast('Gagal menyalin. Salin manual dari kotak teks.'))}catch(e){toast('Gagal menyalin. Salin manual dari kotak teks.')}}

document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b||/^(SELECT|INPUT|TEXTAREA)$/.test(b.tagName))return;const f=A[b.dataset.act];if(f)f(b.dataset.a1,b.dataset.a2)});
document.addEventListener('submit',e=>{if(e.target.id==='af'){e.preventDefault();doAuth()}});
document.addEventListener('change',e=>{const el=e.target;if(el.tagName==='SELECT'&&el.dataset.act&&A[el.dataset.act])A[el.dataset.act](el.value)});
document.addEventListener('toggle',e=>{const d=e.target;if(d.tagName==='DETAILS'&&d.dataset.key){if(d.open)OPEN.add(d.dataset.key);else OPEN.delete(d.dataset.key)}},true);
function onField(e){
  const el=e.target;if(el.dataset.act)return;const k=el.dataset.k;if(!k)return;
  S.v[k]=el.type==='checkbox'?el.checked:el.value;save();
  document.querySelectorAll('[data-count]').forEach(s=>s.textContent=wc(s.dataset.count));
  document.querySelectorAll('[data-secs]').forEach(s=>s.textContent=Math.round(wc(s.dataset.secs)/130*60));
  document.querySelectorAll('[data-count-sum]').forEach(s=>{const t=s.dataset.countSum;s.textContent=ESAI[t].s.reduce((a,_,i)=>a+wc('es_'+t+'_'+i),0)});
  if(el.dataset.re&&e.type==='change')rr();
}
$('#main').addEventListener('input',onField);$('#main').addEventListener('change',onField);
window.addEventListener('online',()=>{if(dirty)push()});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'&&dirty)push()});

/* ===== mulai ===== */
(async()=>{
  window.__pbk={get S(){return S},A,render};
  let s=null;try{s=JSON.parse(ls.get(SK))}catch(e){}
  if(s&&s.token){sess=s;await enter()}else showAuth('','login');
})();
})();
