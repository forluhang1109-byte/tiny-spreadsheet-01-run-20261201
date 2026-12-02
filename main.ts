import{mkdirSync as mk,readdirSync as rd,readFileSync as rf,writeFileSync as wf}from'node:fs';
const EC='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ');
const E=i=>({e:EC[i]});
const R=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const J=v=>isFinite(v)?v:E(5);
const N=v=>typeof v=='number'?v:v===null?0:v?.e?v:typeof v=='boolean'?+v:(m=>m?m[2]?+m[1]/100:+m[1]:E(1))(R.exec(v));
const T=v=>typeof v=='string'?v:v===null?'':v?.e?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15);
const B=v=>typeof v=='boolean'?v:v?.e?v:v===null?false:typeof v=='number'?!!v:({TRUE:true,FALSE:false})[v.toUpperCase()]??E(1);
const K=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const Z=(v,t)=>v===null?(typeof t=='number'?0:typeof t=='string'?'':false):v;
const C=(a,b)=>{a=Z(a,b);b=Z(b,a);const x=K(a),y=K(b);if(x!==y)return x<y?-1:1;if(x===1){const p=a.toLowerCase(),q=b.toLowerCase();return p<q?-1:p>q?1:0}return a<b?-1:a>b?1:0};
const W=v=>{const x=N(v);return x?.e?x:Math.trunc(x)};
const G=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function k(s){const t=[];G.lastIndex=0;let m;while(G.lastIndex<s.length&&(m=G.exec(s))){if(m[1])t.push([0,+m[1]]);else if(m[2])t.push([0,m[2].slice(1,-1).replaceAll('""','"')]);else if(m[3]){const[p,q=p]=m[3].replaceAll('$','').split(':');const a=p.charCodeAt(0)-64,b=q.charCodeAt(0)-64,u=+p.slice(1),w=+q.slice(1);t.push(q===p?[1,a,u]:[2,a<b?a:b,u<w?u:w,a>b?a:b,u>w?u:w]);}else if(m[4])t.push([4,m[4].toUpperCase()]);else t.push([5,m[5]]);}return t;}
function p(s){const P=k(s);let I=0;const O=o=>P[I]&&P[I][0]===5&&P[I][1]===o;const b=(n,o)=>()=>{let a=n();while(P[I]&&P[I][0]===5&&o.includes(P[I][1])){const x=P[I++][1];a=[5,x,a,n()];}return a;};const m=()=>{const t=P[I++];if(t[0]<3)return t;if(t[0]===4){if(O('(')){I++;const a=[];while(!O(')')){a.push(c());if(O(','))I++;}I++;return[4,t[1],a];}return t[1]==='TRUE'?[0,true]:t[1]==='FALSE'?[0,false]:[3,t[1]];}const e=c();I++;return e;};const u=()=>{let a=O('-')||O('+')?[6,P[I++][1],u()]:m();while(O('%')){I++;a=[7,a];}return a;};const w=b(u,['^']),v=b(w,['*','/']),a=b(v,['+','-']),n=b(a,['&']),c=b(n,['=','<>','<','>','<=','>=']);return c();}
function r(x){const M=new Map(),L=[];for(const l of x.split('\n')){if(!l)continue;const j=l.indexOf('\t'),f=l.slice(0,j),s=l.slice(j+1),c=f.charCodeAt(0)-64,n=+f.slice(1),y={c,n,k:f};if(s[0]==='='){y.a=p(s.slice(1));L.push(y)}else y.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;M.set(n*32+c,y)}
const z=v=>v===null?0:v;
const V=(c,n)=>{const y=M.get(n*32+c);if(!y)return null;if(y.b)return E(6);if(y.a){y.b=1;y.v=z(e(y.a));y.b=0;y.a=0}return y.v};
const q=n=>n[0]===2?n:n[0]===1?[2,n[1],n[2],n[1],n[2]]:null;
const g=n=>{const o=[];for(let j=n[2];j<=n[4];j++)for(let c=n[1];c<=n[3];c++)o.push(V(c,j));return o};
const h=a=>{const o=[];for(const x of a){const n=q(x),vs=n?g(n):[e(x)];if(vs.some(v=>v?.e===EC[6]))return E(6);for(const v of vs){const w=n?v:N(v);if(w?.e)return w;if(typeof w=='number')o.push(w)}}return o};
const l=(v,s,t)=>{let f=-1;for(let j=0;j<s.length;j++){const x=s[j];if(x===null||x?.e||K(x)!==K(v))continue;const o=C(x,v);if(t===0){if(o===0)return j}else if(t===1?o<=0:o>=0)f=j;else break}return f};
const A=a=>{const x=h(a);if(x?.e)return x;let s=0;for(const v of x)s+=v;return[x,s]};
const X=(a,i)=>{const x=h(a);if(x?.e)return x;let m=x.length?x[0]:0;for(const v of x)if(i?v>m:v<m)m=v;return m};
const S=(a,f)=>{const t=T(e(a[0]));if(t?.e)return t;const n=a.length===2?W(e(a[1])):1;return n?.e?n:n<0?E(1):f?t.slice(0,n):n===0?'':t.slice(-n)};
const P=(a,j)=>{const n=N(e(a[0]));if(n?.e)return n;const s=Math.floor(n);if(s<61||s>2958465)return E(5);const d=new Date((s-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][j]};
const F={SUM:a=>{const y=A(a);return y?.e?y:J(y[1])},AVERAGE:a=>{const y=A(a);return y?.e?y:y[0].length?J(y[1]/y[0].length):E(0)},MIN:a=>X(a,0),MAX:a=>X(a,1),COUNT:a=>{let n=0;for(const x of a){const j=q(x);if(j){for(const v of g(j))if(typeof v=='number')n++;continue}const v=e(x);if(v!==null&&!N(v)?.e)n++}return n},IF:a=>{const c=B(e(a[0]));return c?.e?c:c?e(a[1]):a.length===3?e(a[2]):false},VLOOKUP:a=>{const t=q(a[1]);if(!t)return E(1);const c=[2,t[1],t[2],t[1],t[4]];const m=F.MATCH(a.length===4?[a[0],c,a[3]]:[a[0],c]);if(m?.e)return m;return F.INDEX([a[1],[0,m],a[2]])},INDEX:a=>{const n=q(a[0]);if(!n)return E(1);let o=W(e(a[1])),c=1;if(o?.e)return o;if(a.length===3){c=W(e(a[2]));if(c?.e)return c}if(o<1||c<1)return E(1);if(o>n[4]-n[2]+1||c>n[3]-n[1]+1)return E(2);return V(n[1]+c-1,n[2]+o-1)},MATCH:a=>{const v=e(a[0]);if(v?.e)return v;if(v===null)return E(4);const n=q(a[1]);if(!n)return E(1);let t=1;if(a.length===3){t=W(e(a[2]));if(t?.e)return t;t=Math.sign(t)}const j=l(v,g(n),t);return j<0?E(4):j+1},CONCAT:a=>{let s='';for(const x of a){const n=q(x);for(const v of n?g(n):[e(x)]){const t=T(v);if(t?.e)return t;s+=t}}return s},LEFT:a=>S(a,1),RIGHT:a=>S(a,0),LEN:a=>{const t=T(e(a[0]));return t?.e?t:t.length},DATE:a=>{const y=W(e(a[0])),m=W(e(a[1])),d=W(e(a[2]));if(y?.e)return y;if(m?.e)return m;if(d?.e)return d;if(y<1900||y>9999)return E(5);const s=(Date.UTC(y,m-1,d)+2209161600000)/864e5;return s<61||s>2958465?E(5):s},YEAR:a=>P(a,0),MONTH:a=>P(a,1),DAY:a=>P(a,2)};
const d=(o,a,b)=>{if(o==='&'){const s=T(a);if(s?.e)return s;const t=T(b);return t?.e?t:s+t}if(a?.e)return a;if(b?.e)return b;if(!'+-*/^'.includes(o)){const c=C(a,b);return{'=':c===0,'<>':c!==0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o]}const x=N(a);if(x?.e)return x;const y=N(b);if(y?.e)return y;if(o==='^'&&x===0&&y<=0)return y===0?E(5):E(0);const f={'+':x+y,'-':x-y,'*':x*y,'/':y===0?E(0):x/y,'^':x**y}[o];return f?.e?f:J(f)};
const e=n=>{switch(n[0]){case 0:return n[1];case 1:return V(n[1],n[2]);case 2:return E(1);case 3:return E(3);case 6:{const v=e(n[2]),x=N(v);return n[1]==='+'?v:x?.e?x:-x}case 7:{const x=N(e(n[1]));return x?.e?x:x/100}case 4:return(F[n[1]]||(_=>E(3)))(n[2]);default:return d(n[1],e(n[2]),e(n[3]))}};
const f=v=>v===null?'0':v?.e?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):String(v);
return L.map(y=>y.k+'\t'+f(V(y.c,y.n))+'\n').join('');}
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
for(const i of rd(I).sort()){const D=O+'/'+i;mk(D,{recursive:!0});wf(D+'/values.txt',r(rf(I+'/'+i+'/workbook.txt','utf8')))}
