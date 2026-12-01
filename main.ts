import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const V='#VALUE!',N='#NUM!',D='#DIV/0!',A='#N/A',R='#REF!',C='#CIRC!',M='#NAME?';
const er=c=>({e:c}),ie=v=>v?.e!==undefined;
const isN=v=>typeof v==='number',isS=v=>typeof v==='string',isB=v=>typeof v==='boolean';
const fi=x=>{if(!isFinite(x))throw er(N);return x;};
const ac=(a,l,h)=>a.length<l||a.length>h;
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const tk=s=>{const o=[];let a=0,m;TR.lastIndex=0;
while(s.slice(a).trim()){TR.lastIndex=a;m=TR.exec(s);if(!m)throw 0;a=TR.lastIndex;
if(m[1]!=null)o.push(['l',+m[1]]);else if(m[2]!=null)o.push(['s',m[2].slice(1,-1).replaceAll('""','"')]);else if(m[3]!=null)o.push(['r',m[3].replaceAll('$','')]);else if(m[4]!=null)o.push(['w',m[4].toUpperCase()]);else o.push(['o',m[5]]);}return o;};
const cf=s=>({c:s.charCodeAt(0)-64,r:+s.slice(1)});
const BP=o=>o.length>1||'<=>'.includes(o)?1:o==='&'?2:'+-'.includes(o)?3:'*/'.includes(o)?4:o==='^'?5:-1;
const ps=s=>{const ts=tk(s);let i=0;
const ex=p=>{let t=ts[i++],a;
if(!t)throw 0;if(t[0]==='l'||t[0]==='s')a=['l',t[1]];
else if(t[0]==='r'){const q=t[1].split(':'),u=cf(q[0]),w=cf(q[1]||q[0]);a=q[1]?['R',Math.min(u.c,w.c),Math.min(u.r,w.r),Math.max(u.c,w.c),Math.max(u.r,w.r)]:['r',u.c,u.r];}
else if(t[0]==='w'){if(ts[i]?.[1]==='('){i++;const g=[];while(ts[i]?.[1]!==')'){g.push(ex(0));if(ts[i]?.[1]===',')i++;}i++;a=['f',t[1],g];}else a=t[1]==='TRUE'?['l',true]:t[1]==='FALSE'?['l',false]:['w',t[1]];}
else if(t[1]==='('){a=ex(0);if(ts[i++]?.[1]!==')')throw 0;}
else if(t[1]==='-'||t[1]==='+')a=['n',t[1],ex(6)];
else throw 0;while(ts[i]?.[1]==='%'){i++;a=['p',a];}
for(;;){const o=ts[i];if(!o||o[0]!=='o')break;const b=BP(o[1]);if(b<p)break;i++;a=['b',o[1],a,ex(b+1)];}
return a;};const tr=ex(0);if(ts[i])throw 0;return tr;};
const NT=/^\s*([+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/;
const tn=v=>{if(isN(v))return v;if(v===null)return 0;if(ie(v))throw v;if(isB(v))return v?1:0;const m=NT.exec(v);if(!m)throw er(V);return m[5]?+m[1]/100:+m[1];};
const tt=v=>{if(isS(v))return v;if(v===null)return '';if(ie(v))throw v;if(isB(v))return v?'TRUE':'FALSE';return v===0?'0':String(+(v.toPrecision(15)));};
const tb=v=>{if(isB(v))return v;if(ie(v))throw v;if(v===null)return false;if(isN(v))return v!==0;const u=v.toUpperCase();if(u==='TRUE')return true;if(u==='FALSE')return false;throw er(V);};
const rk=v=>isN(v)?0:isS(v)?1:2;
const bl=(v,o)=>v??(isN(o)?0:isS(o)?'':false);
const od=(a,b)=>{a=bl(a,b);b=bl(b,a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){const p=a.toLowerCase(),q=b.toLowerCase();return(p>q)-(p<q);}return(a>b)-(a<b);};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||ie(x)||rk(x)!==rk(v))continue;const o=od(x,v);if(t===0){if(o===0)return k;}else if(t===1?o<=0:o>=0)f=k;else break;}return f;};
const nm=(t,s,q)=>{if(t[0]==='r')s.push(t);else if(t[0]==='R')q.push(t);else{const c=t[0]==='b'?[t[2],t[3]]:t[0]==='f'?t[2]:[t[t[0]==='p'?1:2]];for(const a of c)if(a)nm(a,s,q);}};
const wb=text=>{const at=new Map();
for(const line of text.split('\n')){if(!line)continue;const p=line.split('\t'),ref=p[0],s=p[1];
const c=ref.charCodeAt(0)-64,r=+ref.slice(1),f=s[0]==='=';
const x={c,r,ref,f,v:void 0,ast:0};
if(f)x.ast=ps(s.slice(1));else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
at.set(r*32+c,x);}
const fs=[...at.values()].filter(x=>x.f);
for(const x of fs){const sg=[],rc=[];nm(x.ast,sg,rc);const out=new Set();
for(const t of sg){const g=at.get(t[2]*32+t[1]);if(g&&g.f)out.add(g);}
for(const q of rc)for(const g of fs)if(g.c>=q[1]&&g.c<=q[3]&&g.r>=q[2]&&g.r<=q[4])out.add(g);
x.dp=[...out];}
const circ=new Set();let m=0;
for(const x of fs){m++;const st=[...x.dp];x.mk=m;
while(st.length){const v=st.pop();if(v===x){circ.add(x);break;}if(v.mk===m)continue;v.mk=m;st.push(...v.dp);}}
const cv=(c,r)=>{const x=at.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(circ.has(x))return er(C);if(x.v===void 0){let v;try{v=ev(x.ast);}catch(e){v=ie(e)?e:er(V);}x.v=v??0;}return x.v;};
const rf=n=>n[0]==='R'?n:n[0]==='r'?['R',n[1],n[2],n[1],n[2]]:null;
const cs=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(cv(c,r));return o;};
const ns=a=>{const o=[];for(const g of a){const q=rf(g);if(q){for(const v of cs(q)){if(ie(v))throw v;if(isN(v))o.push(v);}}else o.push(tn(ev(g)));}return o;};
const wn=a=>{const v=tn(ev(a));return ie(v)?v:Math.trunc(v);};
const sd=(a,l)=>{if(ac(a,1,2))throw er(V);const t=tt(ev(a[0]));const n=a.length===2?wn(a[1]):1;if(n<0)throw er(V);return l?t.slice(0,n):n===0?'':t.slice(-n);};
const pt=(a,k)=>{if(ac(a,1,1))throw er(V);const n=Math.floor(tn(ev(a[0])));if(n<61||n>2958465)throw er(N);const t=new Date((n-25569)*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k];};
const F={
SUM(a){const x=ns(a);let s=0;for(const v of x)s+=v;return fi(s);},
AVERAGE(a){const x=ns(a);if(!x.length)throw er(D);let s=0;for(const v of x)s+=v;return fi(s/x.length);},
MIN(a){const x=ns(a);let m=x.length?x[0]:0;for(const v of x)m=v<m?v:m;return m;},
MAX(a){const x=ns(a);let m=x.length?x[0]:0;for(const v of x)m=v>m?v:m;return m;},
COUNT(a){let n=0;for(const g of a){const q=rf(g);if(q){for(const v of cs(q))if(isN(v))n++;continue;}let v;try{v=ev(g);}catch(e){v=e;}if(isN(v))n++;else if(isB(v)||isS(v)&&NT.test(v))n++;}return n;},
IF(a){if(ac(a,2,3))throw er(V);const c=tb(ev(a[0]));return c?ev(a[1]):a.length===3?ev(a[2]):false;},
VLOOKUP(a){if(ac(a,3,4))throw er(V);const v=ev(a[0]);if(ie(v))throw v;if(v===null)throw er(A);const q=rf(a[1]);if(!q)throw er(V);const col=wn(a[2]);const ap=a.length===4?tb(ev(a[3])):true;if(col<1)throw er(V);if(col>q[3]-q[1]+1)throw er(R);const k=lk(v,cs(['R',q[1],q[2],q[1],q[4]]),ap?1:0);if(k<0)throw er(A);return cv(q[1]+col-1,q[2]+k);},
INDEX(a){if(ac(a,2,3))throw er(V);const q=rf(a[0]);if(!q)throw er(V);let row=wn(a[1]);let col=1;if(a.length===3)col=wn(a[2]);else if(q[2]===q[4]&&q[3]>q[1]){col=row;row=1;}if(row<1||col<1)throw er(V);if(row>q[4]-q[2]+1||col>q[3]-q[1]+1)throw er(R);return cv(q[1]+col-1,q[2]+row-1);},
MATCH(a){if(ac(a,2,3))throw er(V);const v=ev(a[0]);if(ie(v))throw v;if(v===null)throw er(A);const q=rf(a[1]);if(!q)throw er(V);let t=1;if(a.length===3)t=Math.sign(wn(a[2]));if(q[2]!==q[4]&&q[1]!==q[3])throw er(A);const k=lk(v,cs(q),t);return k<0?er(A):k+1;},
CONCAT(a){let s='';for(const g of a){const q=rf(g);for(const v of q?cs(q):[ev(g)]){const t=tt(v);s+=t;}}return s;},
LEFT:a=>sd(a,1),
RIGHT:a=>sd(a,0),
LEN(a){if(ac(a,1,1))throw er(V);const t=tt(ev(a[0]));return t.length;},
DATE(a){if(ac(a,3,3))throw er(V);const y=wn(a[0]),m=wn(a[1]),d=wn(a[2]);if(y<1900||y>9999)throw er(N);const s=Date.UTC(y,m-1,d)/864e5+25569;return s>=61&&s<=2958465?s:er(N);},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2)};
const bn=(op,a,b)=>{
if(op==='&'){const s=tt(a),t=tt(b);return s+t;}
if('<=>'.includes(op[0])){if(ie(a))throw a;if(ie(b))throw b;const o=od(a,b);return{'=':o==0,'<>':o!=0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op];}
const x=tn(a),y=tn(b);
if(op==='+')return fi(x+y);if(op==='-')return fi(x-y);if(op==='*')return fi(x*y);if(op==='/'){if(y===0)throw er(D);return fi(x/y);}
if(x===0&&y===0)throw er(N);if(x===0&&y<0)throw er(D);
const p=Math.pow(x,y);if(p!==p)throw er(N);return fi(p);};
const ev=n=>{switch(n[0]){
case 'l':return n[1];case 'r':return cv(n[1],n[2]);case 'R':throw er(V);case 'w':throw er(M);
case 'n':{const v=ev(n[2]);return n[1]==='+'?v:-tn(v)||0;}
case 'p':return tn(ev(n[1]))/100;
case 'f':return(F[n[1]]||(()=>{throw er(M)})())(n[2]);
case 'b':return bn(n[1],ev(n[2]),ev(n[3]));}};
const fm=v=>ie(v)?v.e:isB(v)?(v?'TRUE':'FALSE'):isS(v)?JSON.stringify(v):v===null?'0':String(v||0);
return fs.map(x=>x.ref+'\t'+fm(cv(x.c,x.r))+'\n');};
for(const id of fs.readdirSync(I).sort()){const l=wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8'));fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',l.join(''));}
