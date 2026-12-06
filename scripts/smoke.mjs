// Uji API: node scripts/smoke.mjs [baseUrl]  (server: npm run dev)
const B=process.argv[2]||'http://localhost:8787';
const u='t'+Date.now().toString(36);
let fail=0;
const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fail++};
const call=async(p,m='GET',b,t)=>{const r=await fetch(B+p,{method:m,headers:{'content-type':'application/json',...(t?{authorization:'Bearer '+t}:{})},body:b?JSON.stringify(b):undefined});let j={};try{j=await r.json()}catch{}return{s:r.status,j}};

ok((await call('/api/health')).s===200,'health');
ok((await call('/api/register','POST',{uname:'ab',pin:'123456'})).s===400,'username terlalu pendek ditolak');
ok((await call('/api/register','POST',{uname:u,pin:'12345'})).s===400,'PIN bukan 6 digit ditolak');
const r=await call('/api/register','POST',{uname:u,pin:'123456',name:'Uji'});
ok(r.s===200&&r.j.token,'register');
ok((await call('/api/register','POST',{uname:u,pin:'123456'})).s===409,'username kembar ditolak');
ok((await call('/api/data')).s===401,'data tanpa token ditolak');
const l=await call('/api/login','POST',{uname:u,pin:'123456'});ok(l.s===200&&l.j.token,'login benar');
const t=l.j.token;
const g=await call('/api/data','GET',null,t);ok(g.s===200&&g.j.rev===0,'data awal rev 0');
const p1=await call('/api/data','PUT',{rev:0,data:{v:{a:1},ts:1}},t);ok(p1.s===200&&p1.j.rev===1,'PUT rev 0 -> 1');
const p2=await call('/api/data','PUT',{rev:0,data:{v:{a:2},ts:2}},t);ok(p2.s===409&&p2.j.data&&p2.j.data.v.a===1,'PUT rev basi -> 409 + data server');
const g2=await call('/api/data','GET',null,t);ok(g2.j.data.v.a===1,'GET mengembalikan data tersimpan');
for(let i=0;i<5;i++)await call('/api/login','POST',{uname:u,pin:'000000'});
ok((await call('/api/login','POST',{uname:u,pin:'123456'})).s===429,'terkunci setelah 5 salah PIN');
const lo=await call('/api/logout','POST',null,t);ok(lo.s===200,'logout');
ok((await call('/api/data','GET',null,t)).s===401,'token tidak berlaku setelah logout');
console.log(fail?`\n${fail} GAGAL`:'\nSemua lulus');process.exit(fail?1:0);
