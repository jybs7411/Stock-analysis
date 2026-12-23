// 엔진(js 또는 index.html 의 mod-lines)과 봉 파일(lines_export.py 가 쓴 .bars)을 읽는다
import fs from 'node:fs'; import vm from 'node:vm';
export function engine(p){ let s=fs.readFileSync(p,'utf8'); if(/\.html$/.test(p)) s=/<script id="mod-lines">([\s\S]*?)<\/script>/.exec(s)[1]; const w={}; new Function('window',s)(w); return w.AutoLines; }
export function bars(p){ const b=fs.readFileSync(p), ab=b.buffer.slice(b.byteOffset,b.byteOffset+b.length), [n,T]=new Int32Array(ab,0,2), N=n*T, X=k=>new Float32Array(ab,8+4*N*k,N), o=X(0),h=X(1),l=X(2),c=X(3), m=new Uint8Array(ab,8+16*N,N);
  return {n,T,row(r){ const ix=[]; for(let t=0;t<T;t++) if(m[r*T+t]&&c[r*T+t]>0) ix.push(t); const g=x=>Float64Array.from(ix,t=>x[r*T+t]); return {ix,o:g(o),h:g(h),l:g(l),c:g(c)}; }}; }
