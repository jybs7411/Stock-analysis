// 시장 하나의 모든 종목·모든 날을 엔진(AutoLines)으로 훑어 신호와 '선에 닿은 뒤' 기록을 낸다. 사용: node lines-scan.mjs <엔진(js 또는 index.html)> <시장.bars> <결과.json>
import fs from 'node:fs'; import os from 'node:os'; import {Worker,isMainThread,workerData,parentPort} from 'node:worker_threads'; import {fileURLToPath} from 'node:url'; import {engine,bars} from './lines-load.mjs';
const rng=x=>()=>(x=(x*16807)%2147483647)/2147483647;
// 3번 이상 닿은 선에 다시 닿았을 때: 진짜 선(d=0)과 위(+)아래(−)로 1~2a 옮긴 가짜 선. 닿은 다음 시가에서 1.5a 튐이 먼저면 1, 뚫림이 먼저면 0. 같은 갈래는 시간순으로 21봉에 한 번만 센다(뒤의 닿음을 보고 앞의 것을 지우면 앞날을 보는 셈이다)
function lineTest(A,S,R,row){
  const all=[], out=[], hit={}, r=rng(row*7919+13), n=S.n; for(let i=260;i<n-2;i++){ if((i+row)%5) continue; const s=A.state(S,i); if(!s) continue;
    const T=[]; if(s.dn&&s.dn.b>=0) T.push(['tl',1,s.dn]); if(s.up&&s.up.b<=0) T.push(['tl',-1,s.up]); for(const [g,z] of [[1,s.lv.sup],[-1,s.lv.res]]) if(z) T.push(['lv',g,{p:z.t[0],v:z.v,b:0}]);
    for(const [k,g,L] of T){ const V=g>0?S.up:S.dn, a=s.a;
      for(const d of [0,1+r(),-1-r()]){ const q=j=>g*A.at(L,j)+d*a; if(V.c[i]<=q(i)+.5*a) continue; for(let j=i+1;j<=Math.min(i+21,n-2);j++) if(V.l[j]<=q(j)+.2*a){ all.push([j,k,g,Math.sign(d),V,a,q(j)]); break; } } } }
  all.sort((x,y)=>x[0]-y[0]); for(const [j,k,g,d,V,a,v] of all){ const id=k+g+d; if(j-(hit[id]??-99)<21) continue; hit[id]=j; const e=V.o[j+1]; let w=-1; for(let z=j+1;z<=Math.min(j+21,n-1);z++){ if(V.l[z]<=e-1.5*a){w=0;break;} if(V.h[z]>=e+1.5*a){w=1;break;} } if(w>=0) out.push([k,g,d,R.ix[j],w,+((V.c[j]-V.c[j-5])/a).toFixed(3),V.c[j]>=v-.25*a?1:0]); }
  return out; }
if(isMainThread){ const [E,B,O]=process.argv.slice(2), n=fs.readFileSync(B).readInt32LE(0), W=Math.min(14,os.cpus().length-4), t=Date.now(); let nx=0; const ev=[], lt=[];
  await Promise.all(Array.from({length:W},()=>new Promise((ok,no)=>{ const w=new Worker(fileURLToPath(import.meta.url),{workerData:{E,B}}); const go=()=>nx<n?w.postMessage(nx++):(w.terminate(),ok()); w.on('message',m=>{ for(const e of m.ev) ev.push(e); for(const e of m.lt) lt.push(e); go(); }); w.on('error',no); go(); })));
  const cmp=(a,b)=>{ for(let i=0;i<6;i++) if(a[i]!==b[i]) return a[i]<b[i]?-1:1; return 0; }; ev.sort(cmp); lt.sort(cmp); fs.writeFileSync(O,JSON.stringify({ev,lt})); console.log(B,'신호',ev.length,'닿음',lt.length,((Date.now()-t)/1000).toFixed(0)+'초');
} else { const A=engine(workerData.E), X=bars(workerData.B); parentPort.on('message',r=>{ const R=X.row(r), ev=[]; let lt=[]; if(R.c.length>330){ const S=A.prep(R); for(const e of A.scan(S,261,S.n-2)) ev.push(e.kind==='trend'?[r,R.ix[e.j],'trend',e.dir]:[r,R.ix[e.j],e.kind,e.dir,e.trig,e.stop,e.alt,e.target,e.max,e.a]); lt=lineTest(A,S,R,r).map(z=>[r,...z]); } parentPort.postMessage({ev,lt}); }); }
