// 5차: 4차 훑기(lines-scan.mjs)와 같은 신호에 닿은 횟수·시작 봉을 붙이고, 선에 다시 닿은 기록에 선의 품질을 붙인다. 엔진은 그대로다. 사용: node few-scan.mjs <엔진> <시장.bars> <결과.json>
import fs from 'node:fs'; import os from 'node:os'; import {Worker,isMainThread,workerData,parentPort} from 'node:worker_threads'; import {fileURLToPath} from 'node:url'; import {engine,bars} from './lines-load.mjs';
const rng=x=>()=>(x=(x*16807)%2147483647)/2147483647;
// lines-scan.mjs 의 lineTest 와 같은 식. 돌려주는 값에 닿은 횟수 t, 첫 닿음부터의 봉 수, 닿은 날의 선 값, 폭을 더한다
function lineTest(A,S,R,row){
  const all=[], out=[], hit={}, r=rng(row*7919+13), n=S.n; for(let i=260;i<n-2;i++){ if((i+row)%5) continue; const s=A.state(S,i); if(!s) continue;
    const T=[]; if(s.dn&&s.dn.b>=0) T.push(['tl',1,s.dn,s.dn.t]); if(s.up&&s.up.b<=0) T.push(['tl',-1,s.up,s.up.t]); for(const [g,z] of [[1,s.lv.sup],[-1,s.lv.res]]) if(z) T.push(['lv',g,{p:z.t[0],v:z.v,b:0},z.t]);
    for(const [k,g,L,t] of T){ const V=g>0?S.up:S.dn, a=s.a;
      for(const d of [0,1+r(),-1-r()]){ const q=j=>g*A.at(L,j)+d*a; if(V.c[i]<=q(i)+.5*a) continue; for(let j=i+1;j<=Math.min(i+21,n-2);j++) if(V.l[j]<=q(j)+.2*a){ all.push([j,k,g,Math.sign(d),V,a,q(j),t.length,j-t[0]]); break; } } } }
  all.sort((x,y)=>x[0]-y[0]); for(const [j,k,g,d,V,a,v,t,len] of all){ const id=k+g+d; if(j-(hit[id]??-99)<21) continue; hit[id]=j; const e=V.o[j+1]; let w=-1; for(let z=j+1;z<=Math.min(j+21,n-1);z++){ if(V.l[z]<=e-1.5*a){w=0;break;} if(V.h[z]>=e+1.5*a){w=1;break;} } if(w>=0) out.push([k,g,d,R.ix[j],w,+((V.c[j]-V.c[j-5])/a).toFixed(3),V.c[j]>=v-.25*a?1:0,t,len,+(g*v).toPrecision(7),+a.toPrecision(6)]); }
  return out; }
if(isMainThread){ const [E,B,O]=process.argv.slice(2), n=fs.readFileSync(B).readInt32LE(0), W=Math.min(12,os.cpus().length-4), t=Date.now(); let nx=0; const ev=[], lt=[];
  await Promise.all(Array.from({length:W},()=>new Promise((ok,no)=>{ const w=new Worker(fileURLToPath(import.meta.url),{workerData:{E,B}}); const go=()=>nx<n?w.postMessage(nx++):(w.terminate(),ok()); w.on('message',m=>{ for(const e of m.ev) ev.push(e); for(const e of m.lt) lt.push(e); go(); }); w.on('error',no); go(); })));
  const cmp=(a,b)=>{ for(let i=0;i<6;i++) if(a[i]!==b[i]) return a[i]<b[i]?-1:1; return 0; }; ev.sort(cmp); lt.sort(cmp); fs.writeFileSync(O,JSON.stringify({ev,lt})); console.log(B,'신호',ev.length,'닿음',lt.length,((Date.now()-t)/1000).toFixed(0)+'초');
} else { const A=engine(workerData.E), X=bars(workerData.B); parentPort.on('message',r=>{ const R=X.row(r), ev=[]; let lt=[]; if(R.c.length>330){ const S=A.prep(R); for(const e of A.scan(S,261,S.n-2)) if(e.kind!=='trend') ev.push([r,R.ix[e.j],e.kind,e.dir,e.trig,e.stop,e.alt,e.target,e.max,e.a,e.mode==='break'?1:0,e.t??null,e.j-(e.s??e.line.p)]); lt=lineTest(A,S,R,r).map(z=>[r,...z]); } parentPort.postMessage({ev,lt}); }); }
