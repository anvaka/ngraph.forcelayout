import{F as e,H as t,I as n,L as r,M as i,N as a,P as o,R as s,S as c,V as l,a as u,b as d,c as f,d as p,f as m,h,l as g,m as _,n as v,o as y,p as b,r as x,s as S,t as C,x as w,y as T,z as E}from"./sizes-DZcHNqdA.js";import{t as D}from"./drag-Ceg0C_hI.js";import{n as O,t as k}from"./search-yYily5kC.js";var A={left:{axis:0,s:-1},right:{axis:0,s:1},top:{axis:1,s:-1},bottom:{axis:1,s:1}},j=.3,M=65;function N(e){if(e==null)return a.rect;let t=typeof e==`string`?i[e]||e:``;return Object.prototype.hasOwnProperty.call(a,t)?a[t]:-1}function P(e,t,r,i){let s=e.width/2,c=e.height/2,l={left:e.x-s,top:e.y-c,right:e.x+s,bottom:e.y+c},u=t<=a.rect,d=t===a.disc?Math.min(s,c):t===a.box?Math.min(Math.max(+r||0,0),s,c):0,f=u?null:[new Map,new Map],p=u?null:F(t,s,c,i);return{box:l,kind:t,radius:d,square:u&&d===0,x:e.x,y:e.y,distance:m,span:h,hull:_,band:v,facing:y};function m(r,i){if(u){let e=Math.max(l.left+d-r,r-l.right+d),t=Math.max(l.top+d-i,i-l.bottom+d);return Math.hypot(Math.max(e,0),Math.max(t,0))+Math.min(Math.max(e,t),0)-d}return n(t,r-e.x,e.y-i,s,c,d)}function h(n,r){if(u)return g(n,r,0);let i=f[n];if(i.has(r))return i.get(r);let a=n===0?e.y-r:r-e.x,l=o(t,n,a,s,c,d),p=l?n===0?[e.x+l[0],e.x+l[1]]:[e.y-l[1],e.y-l[0]]:null;return i.set(r,p),p}function g(e,t,n){let[r,i,a,o]=e===0?[l.top,l.bottom,l.left,l.right]:[l.left,l.right,l.top,l.bottom];if(!n&&!(t>r&&t<i))return null;if(d>0){let e=Math.min(t<r+d?r+d-t:t>i-d?t-(i-d):0,d);if(e>0){let t=d-Math.sqrt(Math.max(d*d-e*e,0));return[a+t,o-t]}}return[a,o]}function _(t,n,r){let[i,a]=t===0?[l.top,l.bottom]:[l.left,l.right],o=Math.max(n,i),f=Math.min(r,a);if(!(o<f))return null;if(u)return d===0||f>i+d&&o<a-d?t===0?[l.left,l.right]:[l.top,l.bottom]:g(t,f<=i+d?f:o,1);let[m,_]=p.widest[t],v=t===0?c:s,y=t===0?e.y:e.x,b=e=>Math.min(Math.max(y+(t===0?-e:e)*v,o+1e-9*v),f-1e-9*v),x=h(t,b(m)),S=h(t,b(_));return!x&&!S?null:[Math.min(x?x[0]:1/0,S?S[0]:1/0),Math.max(x?x[1]:-1/0,S?S[1]:-1/0)]}function v(e){let[t,n]=y(e),r=t+j,i=n-j;return r<=i?[r,i,(t+n)/2]:[(t+n)/2,(t+n)/2,(t+n)/2]}function y(t){let{axis:n,s:r}=A[t],i=n===0?c:s,a=n===0?e.y:e.x,o,l;if(u){let e=i-d+d*Math.SQRT1_2;o=a-e,l=a+e}else{let[e,r]=p.bands[t];o=a+(n===0?-r:e)*i,l=a+(n===0?-e:r)*i}if(o<l)return[o,l];let f=u?a:a+(n===0?-1:1)*i*p.widest[n][r<0==(n===0)?0:1];return[f,f]}}function F(e,t,n,r){let i=+(t/n).toPrecision(8),a=e+`:`+i;if(r&&r.has(a))return r.get(a);let s=[i,1],c=[],l={};for(let t of[0,1]){let n=t===0?s[1]:s[0],r=[],i=[];for(let a=0;a<M;++a){let c=2*(a+.5)/M-1,l=o(e,t,c*n,s[0],s[1],0);l&&(r.push(c),i.push(l))}let a=0,u=0;for(let e=0;e<i.length;++e)i[e][0]<i[a][0]&&(a=e),i[e][1]>i[u][1]&&(u=e);c[t]=[r[a],r[u]];let d=(e,t)=>{let a=t=>(i[t+1][e]-i[t][e])/((r[t+1]-r[t])*n),o=-1,s=-1;for(let e=0;e+1<i.length;++e)Math.abs(a(e))<=1+1e-9&&(o<0&&(o=e),s=e+1);return o<0?[r[t],r[t]]:[r[o],r[s]]},[f,p]=t===0?[`left`,`right`]:[`bottom`,`top`];l[f]=d(0,a),l[p]=d(1,u)}let u={widest:c,bands:l};return r&&r.set(a,u),u}var I=.6,L=1.6,R=.6,z=.6,ee=8,te=.25,ne=.65,re=1,ie=1.25,ae=.58,oe=Math.floor(2.2/I),B=4,V=16,H=256,U=15,se=64,W={step:1,bend:6,cross:12,hug:3,near:1.5,clear:.3,touch:8,narrow:3,table:40,rim:80,couple:.3,mark:25,dot:4,dotNear:12,dotOn:40,markClash:100,markPin:4,slot:1,join:2,trunkShare:.8,crowd:3,history:1,present:1};function ce(){let e={capacity:0,tiles:0,generation:0,cost:W,present:W.present,work:0,profiles:new Map,reset:r,cell:o,peek:s,across:c,gx:l,gy:u,x:d,y:f,inBounds:i},t=new Map;return n(se),e;function n(t){let n=e.capacity?e:null,r=t*H,i=2*r,a=(t,r,i,a)=>{let o=new t(r);a!==void 0&&o.fill(a),n&&o.set(n[i]),e[i]=o};a(Int32Array,t,`tileX`),a(Int32Array,t,`tileY`),a(Int32Array,t*4,`next`,-1),a(Float32Array,i,`base`),a(Uint8Array,i,`occupied`),a(Uint8Array,i,`claim`),a(Float32Array,i,`history`),a(Float32Array,i,`surcharge`),a(Float32Array,i,`prior`),a(Uint8Array,r,`inside`),a(Uint8Array,r,`marks`),a(Int32Array,r,`markRow`,-1),a(Float32Array,r,`dots`),a(Float64Array,i,`g`),a(Float64Array,i,`h`),a(Int32Array,i,`steps`),a(Int32Array,i,`left`),a(Int8Array,i,`origin`),a(Int32Array,i,`parent`),a(Uint32Array,i,`seen`),a(Uint32Array,i,`closed`),a(Int32Array,i,`target`),a(Uint32Array,i,`targetSeen`),a(Uint32Array,i,`own`),a(Uint32Array,r,`forbidden`),n||(e.stamp=0),e.capacity=t,e.generation+=1}function r(n){let r=n.map(e=>e.box);e.outlines=n,e.boxes=r;let i=1/0,a=1/0,o=-1/0,s=-1/0;for(let e of r)i=Math.min(i,e.left),a=Math.min(a,e.top),o=Math.max(o,e.right),s=Math.max(s,e.bottom);e.gx0=Math.floor((i-ee)/I),e.gy0=Math.floor((a-ee)/I),e.gx1=Math.ceil((o+ee)/I),e.gy1=Math.ceil((s+ee)/I),e.next.fill(-1,0,e.tiles*4),e.tiles=0,t=new Map,e.present=W.present,e.work=0,e.searches=0}function i(t,n){return t>=e.gx0&&t<=e.gx1&&n>=e.gy0&&n<=e.gy1}function a(r,i){let a=r*1048576+i,o=t.get(a);if(o!==void 0)return o;e.tiles===e.capacity&&n(e.capacity*2),o=e.tiles++,t.set(a,o),e.tileX[o]=r,e.tileY[o]=i;let s=(n,a,s,c)=>{let l=t.get((r+n)*1048576+i+a);l!==void 0&&(e.next[o*4+s]=l,e.next[l*4+c]=o)};return s(-1,0,0,1),s(1,0,1,0),s(0,-1,2,3),s(0,1,3,2),p(o),o}function o(e,t){return a(e>>B,t>>B)<<8|(t&U)<<B|e&U}function s(e,n){let r=t.get((e>>B)*1048576+(n>>B));return r===void 0?-1:r<<8|(n&U)<<B|e&U}function c(t,n,r){let i=t&U,o=t>>B&U;switch(n){case 0:if(i>0)return t-1;break;case 1:if(i<U)return t+1;break;case 2:if(o>0)return t-V;break;default:if(o<U)return t+V}let s=t>>8,c=e.next[s*4+n];if(c<0){if(!r)return-1;c=a(e.tileX[s]+(n===0?-1:+(n===1)),e.tileY[s]+(n===2?-1:+(n===3)))}let l=n===0?U:n===1?0:i,u=n===2?U:n===3?0:o;return c<<8|u<<B|l}function l(t){return(e.tileX[t>>8]<<B)+(t&U)}function u(t){return(e.tileY[t>>8]<<B)+(t>>B&U)}function d(e){return l(e)*I}function f(e){return u(e)*I}function p(t){let n=t*H,{base:r,inside:i,occupied:a,claim:o,history:s,surcharge:c,prior:l,marks:u,markRow:d,dots:f}=e;r.fill(W.step,2*n,2*(n+H)),a.fill(0,2*n,2*(n+H)),o.fill(0,2*n,2*(n+H)),s.fill(0,2*n,2*(n+H)),c.fill(0,2*n,2*(n+H)),l.fill(0,2*n,2*(n+H)),i.fill(0,n,n+H),u.fill(0,n,n+H),d.fill(-1,n,n+H),f.fill(0,n,n+H);let p=e.tileX[t]<<B,h=e.tileY[t]<<B,g=p+U,_=h+U,v=Math.max(ie,2)+.01,y=e.outlines.filter(({box:e})=>e.right>p*.6-v&&e.left<g*.6+v&&e.bottom>h*.6-v&&e.top<_*.6+v);if(y.length){for(let e of y){let t=e.box,a=Math.max(p,Math.ceil((t.left-ie)/I)),o=Math.min(g,Math.floor((t.right+ie)/I)),s=Math.max(h,Math.ceil((t.top-ie)/I)),c=Math.min(_,Math.floor((t.bottom+ie)/I));for(let t=s;t<=c;++t){let s=t*I;for(let c=a;c<=o;++c){let a=c*I,o=n+(t-h<<B)+(c-p),l=e.distance(a,s),u=l<0;u&&(i[o]=1);let d=u?W.table+(l>-.6?W.rim:0):l<te?W.touch:l<ne?W.step+W.hug:l<re?W.step+W.near:l<ie?W.step+W.clear:W.step;d>r[2*o]&&(r[2*o]=r[2*o+1]=d)}}}for(let e=h;e<=_;++e)m(y,e*I,`y`,p,g,t=>2*(n+(e-h<<B)+(t-p))+1);for(let e=p;e<=g;++e)m(y,e*I,`x`,h,_,t=>2*(n+(t-h<<B)+(e-p)))}}function m(t,n,r,i,a,o){let s=[];for(let e of t){let t=e.span(r===`y`?0:1,n);t&&s.push(t)}if(s.length<2)return;s.sort((e,t)=>e[0]-t[0]);let c=s[0][1];for(let t=1;t<s.length;++t){let[n,r]=s[t],l=n-c;if(l>0&&l<2)for(let t=Math.max(i,Math.floor(c/I));t<=a&&t*.6<n;++t)t*.6<=c||(e.base[o(t)]+=W.narrow);c=Math.max(c,r)}}}function le(e){return e>=4.2?2:Math.max(.3,Math.min(2,L,e/2-.1))}function ue(e,t,n,r,i){let a=1/0;for(let o of e){let e=o.span(r,n);e&&(i<0&&e[1]<=t+1e-6&&(a=Math.min(a,t-e[1])),i>0&&e[0]>=t-1e-6&&(a=Math.min(a,e[0]-t)))}return a}function de(e,t,n,r,i){let{axis:a,s:o}=A[r],s=t.box,c=a===0?o<0?s.left:s.right:o<0?s.top:s.bottom,l=a===0?e.gy0:e.gx0,u=a===0?e.gy1:e.gx1,d=a===0?e.gx0:e.gy0,f=a===0?e.gx1:e.gy1,p=(t,n)=>a===0?e.cell(t,n):e.cell(n,t),m,h,g,_,v;if(n.free){[h,g,_]=t.band(r),v=[];for(let e=Math.ceil(h/I-1e-9);e*I<=g+1e-9;++e)v.push(e);v.length||v.push(Math.round(_/I))}else{m=a===0?n.y:n.x;let e=n.band>=0?n.band:ae,[i,o]=t.facing(r);h=Math.min(m,Math.max(m-e,i)),g=Math.max(m,Math.min(m+e,o));let s=Math.round(m/I);v=[s,m/.6>=s?s+1:s-1]}let y=n.free?Math.min(...v.map(t=>ue(e.outlines,c,t*I,a,o))):ue(e.outlines,c,m,a,o),b=le(y),x=o>0?Math.floor(c/I+1e-9)+1:Math.ceil(c/I-1e-9)-1,S=e=>(e*I-c)*o,C=o>0?Math.ceil((c+b-I/2)/I-1e-9):Math.floor((c-b+I/2)/I+1e-9);C=o>0?Math.max(C,x):Math.min(C,x),S(C)>=y-.05&&S(C-o)>.25&&(C-=o);let w={s:o,at:c+o*b,axis:a},T=s,E=(t,n)=>{let r=a===0?{left:Math.min(t,t+o*L),right:Math.max(t,t+o*L),top:n-R,bottom:n+R}:{left:n-R,right:n+R,top:Math.min(t,t+o*L),bottom:Math.max(t,t+o*L)};return e.outlines.some(e=>{let t=e.box;if(Math.abs(t.left-T.left)<1e-9&&Math.abs(t.top-T.top)<1e-9&&Math.abs(t.right-T.right)<1e-9)return!1;let n=e.hull(0,r.top+.05,r.bottom-.05);return n&&n[0]<r.right-.05&&n[1]>r.left+.05})},D=e=>{let n=t.span(a,e);return n?o<0?n[0]:n[1]:c},O=n.free?null:E(D(m),m);return v.map((s,v)=>{let x=n.free?0:v,S=Math.max(l,Math.min(u,s)),T=n.free?Math.min(Math.max(s*I,h),g):m,k=D(S*I),A=o>0?Math.floor(k/I+1e-9)+1:Math.ceil(k/I-1e-9)-1,j=e=>(e*I-k)*o,M=C,N=t=>e.inside[p(t,S)];for(;N(M)&&M+o>=d&&M+o<=f;)M+=o;let P=[];for(let e=A;o>0?e<M:e>M;e+=o)P.push(p(e,S));let F=p(M,S),L=[];for(let e=A;j(e)<=2.2;e+=o)for(let t=Math.max(l,S-1);t<=Math.min(u,S+1);++t)L.push(p(e,t));let R=[];for(let e=A;(e-M)*o<0;e+=o)for(let t=Math.max(l,S-oe);t<=Math.min(u,S+oe);++t)R.push(p(e,t));let z=e.base,ee=n.free?E(k,T):O,te=n.free?Math.abs(s*I-_)/I:x,ne=Math.max(0,z[2*F+a]-W.step)+te*W.slot+(ee?W.markClash:0);for(let e of P)ne+=z[2*e+a]-W.step;let re=P.filter(t=>e.inside[t]).length;return{side:r,axis:a,s:o,face:c,border:k,at:T,lo:h,hi:g,middle:n.free?_:m,band:n.band,free:!!n.free,outline:t,least:b,limit:w,room:y,lane:S,track:s,slot:x,rowSide:i,entry:F,stub:P,markCells:L,inner:R,cost:ne,covered:re}})}function fe(e,t){let{occupied:n,history:r,present:i,marks:a,markRow:o,base:s}=e,c=t.cost;for(let e of t.stub){let a=2*e+t.axis;n[a]&&(c+=(s[a]+r[a])*i*n[a])}let l=0;for(let e of t.markCells){let n=a[e];n&&(l+=n-+(o[e]===t.rowSide))}return c+W.markPin*l}function pe(e,t){let n=e.outline.span(e.axis,t);return n?e.s<0?n[0]:n[1]:e.border}var G=(e,t,n)=>n===0?e.gx(t):e.gy(t),me=60,he=150,ge=1e3,_e=4,ve=16,K=15;function q(e,t){for(;;)try{return be(e,t)}catch(e){if(e!==ye)throw e}}var ye={};function be(e,{sources:t,targets:n,forbidden:r=[],own:i=[],box:a,shapes:o,most:s=1/0,ends:c=[],rows:l=[-1,-1],still:u=!1}){let d=e.cost,f=e.present,{base:p,inside:m,occupied:h,claim:g,history:_,surcharge:v,prior:y,marks:b,markRow:x,dots:S,tileX:C,tileY:w}=e,{g:T,h:E,steps:D,left:O,origin:k,parent:A,seen:j,closed:M,target:N,targetSeen:P}=e,F=e.own,I=e.forbidden,L=(t,n)=>{let r=e.generation,i=e.across(t,n,!0);if(e.generation!==r)throw ye;return i},R=++e.stamp,z=e.heap||=new xe,[ee,te]=l;z.clear();for(let e of r)I[e]=R;for(let e of i)F[e]=R;let[ne,re,ie,ae]=a,oe=s<1/0&&c.length>0,B=e=>(C[e>>8]<<_e)+(e&K),V=e=>(w[e>>8]<<_e)+(e>>_e&K),H=[];for(let[e,t]of n)N[e]=H.length,P[e]=R,H.push(t);let U=o.length,se=(e,t,n)=>{let r=1/0;for(let i=0;i<U;++i){let a=o[i],s=t<a.x0?a.x0:t>a.x1?a.x1:t,c=n<a.y0?a.y0:n>a.y1?a.y1:n,l=t>s?t-s:s-t,u=n>c?n-c:c-n,f=a.extra+(a.slope?a.slope*(Math.abs(s-a.ex)+Math.abs(c-a.ey)):0),p=d.step*(l+u)+((e===0?u:l)>0?d.bend:0)+f;p<r&&(r=p)}return r},W=(e,t)=>{let n=1/0;for(let r of c)n=Math.min(n,Math.abs(e-r.ix)+Math.abs(t-r.iy));return n},ce=Math.min(...t.map(e=>se(e.state&1,B(e.state>>1),V(e.state>>1)))),le=ce>me?1+Math.min(.5,(ce-me)/400):1.0001,ue=ce>he?1+Math.min(2,(ce-he)/100):1,de=(e,t,n)=>{let r=se(e,t,n);return le*r+(r>he?(ue-1)*(r-he):0)};t.forEach((e,t)=>{let n=e.state,r=e.g+Ce(n,n>>1,0)-p[n];if(!(j[n]===R&&T[n]<=r)){if(j[n]!==R){let e=B(n>>1),t=V(n>>1);E[n]=de(n&1,e,t),O[n]=oe?W(e,t):0}j[n]=R,T[n]=r,D[n]=0,k[n]=t,A[n]=-1,z.push(r+E[n],n)}});let fe=1/0,pe=-1,G=0;for(;z.size;){let e=z.topKey(),n=z.pop();if(G+=1,e>=fe)break;let r=n&1,i=n>>1,a=T[n];if(e>a+E[n]+1e-6||M[n]===R)continue;if(P[n]===R){let e=H[N[n]];if(D[n]+(e.rest||0)<=s&&Se(n,e)&&!be(n,e)){let t=a+e.extra;t<fe&&(fe=t,pe=n)}else T[n]=1/0;continue}M[n]=R;let o=B(i),c=V(i),l=i&K,p=i>>_e&K;for(let e=0;e<3;++e){let m,y,b,x=o,S=c;if(e<2){if(r===0){if(x=e===0?o-1:o+1,x<ne||x>ie)continue;m=e===0?l>0?i-1:L(i,0):l<K?i+1:L(i,1)}else{if(S=e===0?c-1:c+1,S<re||S>ae)continue;m=e===0?p>0?i-ve:L(i,2):p<K?i+ve:L(i,3)}if(I[m]===R||A[n]===-1&&r===t[k[n]].pin.axis&&(e===0?-1:1)===-t[k[n]].pin.s||(y=2*m+r,F[y]===R&&P[y]!==R))continue;b=Ce(y,m,r)}else{if(m=i,y=n^1,F[y]===R&&P[y]!==R)continue;b=u?d.bend:d.bend+(d.step+_[y])*(1+f*(h[y]+g[y]))-d.step+v[y]}let C=e<2||k[n]>=0&&r===t[k[n]].pin.axis?k[n]:-1,w=a+b,N=D[n]+ +(e<2);if(j[y]===R){if(w>=T[y]||M[y]===R)continue}else j[y]=R,E[y]=de(y&1,x,S),O[y]=oe?W(x,S):0;N+O[y]>s||(T[y]=w,D[y]=N,k[y]=C,A[y]=n,z.push(w+E[y],y))}}if(e.work+=G,e.searches=(e.searches||0)+1,pe<0)return null;let q=[];for(let e=pe;e!==-1;e=A[e])q.push(e);return q.reverse(),{states:q,source:t.find(e=>e.state===q[0]),target:H[N[pe]],cost:fe,steps:D[pe],pops:G};function be(e,n){let r=n.axis||0;if(!n.ahead||(e&1)!==r)return!1;let i=A[e],a=e>>1,o=i>>1;return(i<0?t[k[e]].pin.s:o===a?0:r===0?B(a)-B(o):V(a)-V(o))===-n.ahead}function Se(e,n){if(!n.limits||!n.limits.length||k[e]<0)return!0;let r=[-1/0,-1/0],i=[1/0,1/0];for(let a of[t[k[e]].pin.limit,...n.limits]){if(!a)continue;let e=a.axis||0;a.s>0?r[e]=Math.max(r[e],a.at):i[e]=Math.min(i[e],a.at)}return r[0]<=i[0]+1e-9&&r[1]<=i[1]+1e-9}function Ce(t,n,r){if(u)return m[n]?ge:p[t];let i=(p[t]+_[t])*(1+f*(h[t]+g[t]));i+=d.cross*(h[t^1]+ +(F[t^1]===R));let a,o;if(r===0){let t=n>>_e&K;a=t>0?n-ve:e.across(n,2,!1),o=t<K?n+ve:e.across(n,3,!1)}else{let t=n&K;a=t>0?n-1:e.across(n,0,!1),o=t<K?n+1:e.across(n,1,!1)}return a>=0&&(i+=d.couple*h[2*a+r]),o>=0&&(i+=d.couple*h[2*o+r]),b[n]&&!(x[n]>=0&&(x[n]>>2===ee||x[n]>>2===te))&&(i+=d.mark*b[n]),i+=S[n],i+v[t]-y[t]}}var xe=class{constructor(){this.keys=new Float64Array(1024),this.values=new Int32Array(1024),this.size=0}clear(){this.size=0}topKey(){return this.keys[0]}push(e,t){if(this.size===this.keys.length){let e=new Float64Array(this.size*2),t=new Int32Array(this.size*2);e.set(this.keys),t.set(this.values),this.keys=e,this.values=t}let n=this.size++,{keys:r,values:i}=this;for(;n>0;){let t=n-1>>1;if(r[t]<=e)break;r[n]=r[t],i[n]=i[t],n=t}r[n]=e,i[n]=t}pop(){let{keys:e,values:t}=this,n=t[0],r=--this.size;if(r>0){let n=e[r],i=t[r],a=0;for(;;){let i=2*a+1;if(i>=r||(i+1<r&&e[i+1]<e[i]&&(i+=1),e[i]>=n))break;e[a]=e[i],t[a]=t[i],a=i}e[a]=n,t[a]=i}return n}},Se=1.1,Ce=16,we=12,Te=5,Ee=25,De=4e4,Oe=4,ke=30,Ae=.7,je={least:20,share:.3};function Me(e,t,n){let r=new Map,i=(e,t)=>(r.has(e.id)||r.set(e.id,r.size),r.get(e.id)*4+Ne[t]),a=e=>e.sides.flatMap(r=>de(t,n.get(e.table),e,r,i(e,r))),o=new Map;for(let t of e.links){let e=t.to.id+`\0`+t.to.sides.join()+`\0`+String(t.kind===void 0?!!t.optional:t.kind)+(t.from.table===t.to.table?`\0`+t.id:``);o.has(e)||o.set(e,[]),o.get(e).push(t)}for(let[e,t]of[...o]){let n=new Set,r=t.slice().sort((e,t)=>e.id<t.id?-1:+(e.id>t.id)).filter(e=>n.has(e.from.id)||!n.add(e.from.id));if(r.length){o.set(e,t.filter(e=>!r.includes(e)));for(let t of r)o.set(e+`\0`+t.id,[t])}}let s=[];for(let[e,t]of o){let n=t[0].to,r=a(n),i=t.map(e=>{let t=Math.abs(e.from.mx-n.mx)+Math.abs(e.from.my-n.my),r=e.from.id===n.id||e.from.table===n.table&&(e.from.free||n.free);return{link:e,starts:a(e.from),span:t,route:null,loop:r}});i.sort((e,t)=>t.span-e.span||(e.link.id<t.link.id?-1:1));let o=i.reduce((e,t)=>e+t.span,0);s.push({key:e,items:i,finishes:r,span:o,states:new Set,claims:[],marks:[],marked:new Set,dots:[],junctions:[],before:null,kept:null})}return s.sort((e,t)=>e.span-t.span||(e.items[0].link.id<t.items[0].link.id?-1:1)),s.forEach((e,t)=>{e.id=t}),s}var Ne={left:0,right:1,top:2,bottom:3};function Pe(e,t,n=null){let r=e=>!n||n.has(e);for(let n of t)r(n)&&(J(e,n),rt(e,n));let i=1/0,a=0;for(let n=1;n<we;++n){let{nets:n,count:o}=et(e,t);if(![...n].some(r))break;if(o<i)i=o,a=0;else if(++a>=2)break;e.present*=2;for(let i of t)n.has(i)&&r(i)&&(J(e,i),rt(e,i))}}function Fe(e,t,n=null){e.present=Math.max(e.present,64);for(let r of t)(!n||n.has(r))&&(J(e,r),rt(e,r))}function Ie(e,t){let{occupied:n,claim:r}=e;return t.filter(e=>[...e.states,...e.claims].some(e=>n[e]>1||n[e]&&r[e]))}function Le(e,t,n=null){let r=Oe;for(let i=0;r>0;++i){let a=Ye(e,t).filter(([e,t])=>!n||n.has(e)||n.has(t));if(!a.length)return;let o=new Set,s=!1;for(let[c,l]of a){if(o.has(c)||o.has(l))continue;if(!r--){e.debug&&e.debug(`untangle: no more pairs`);return}o.add(c),o.add(l);let a=e.work,u=Be(e,t,c,l,e.work+De,n);e.debug&&e.debug(`untangle round ${i}: ${c.items[0].link.id} (${c.items.length}) / ${l.items[0].link.id} (${l.items.length}): ${u?`changed`:`kept`}, ${e.work-a} steps`),u&&(s=!0)}if(!s)return}}function Re(e,t,n,r=null){let i=new Set;for(let{net:a,states:o}of n)if(!r||r.has(t[a])){for(let t of o)e.history[t]+=ke;i.add(t[a])}let a=[...i].sort((e,t)=>e.id-t.id),o=a.map(Ke),s=a.reduce((t,n)=>t+Je(e,n),0);for(let t of a)J(e,t),rt(e,t);return{price:a.reduce((t,n)=>t+Je(e,n),0)-s,undo:()=>a.forEach((t,n)=>qe(e,t,o[n]))}}function ze(e,t){let n=0;for(let r of Xe(e,t).values())n+=He(r);return n}function Be(e,t,n,r,i,a){let o=[Ke(n),Ke(r)],s=Ze(e,t.filter(e=>e!==n&&e!==r),!1),c=()=>({tangles:Ve(e,[n,r],s),price:Je(e,n)+Je(e,r)}),l=c(),u={...l,saved:o},d=(t,n)=>{Ge(e,t,Ee),J(e,n),rt(e,n),Ge(e,t,-25)},f=(t,i,a)=>{J(e,n),J(e,r),a&&(t.barred=Ue(t)),rt(e,t),t.barred=null,d(t,i)},p=e=>!a||a.has(e),m=[];p(r)&&m.push(()=>d(n,r)),p(n)&&m.push(()=>d(r,n)),p(n)&&p(r)&&(m.push(()=>f(n,r,!1),()=>f(r,n,!1)),We(n,r)&&m.push(()=>f(n,r,!0),()=>f(r,n,!0)));for(let t of m){if(e.work>i)break;qe(e,n,o[0]),qe(e,r,o[1]),t();let a=c();if((a.tangles<u.tangles||a.tangles===u.tangles&&a.price<u.price-1e-6)&&(u={...a,saved:[Ke(n),Ke(r)]},!a.tangles&&a.price<l.price-1e-6))break}return qe(e,n,u.saved[0]),qe(e,r,u.saved[1]),u.saved!==o}function Ve(e,t,n){let r=Ze(e,t,!1),i=new Map;for(let[e,t]of r)Qe(t,n.get(e)||[],i);let a=0;for(let e of i.values())a+=He(e);return a}var He=e=>Math.max(e.count-1,e.shared?e.count:0);function Ue(e){return new Set(e.items.filter(e=>e.route&&!e.route.direct).map(e=>e.route.finish))}function We(e,t){let n=new Set([...Ue(e)].map(e=>e.rowSide));return[...Ue(t)].some(e=>n.has(e.rowSide))}function Ge(e,t,n){for(let r of t.states)e.surcharge[r^1]+=n}function Ke(e){return{routes:e.items.map(e=>e.route),junctions:e.junctions}}function qe(e,t,n){J(e,t),t.items.forEach((e,t)=>{e.route=n.routes[t]}),t.junctions=n.junctions;let r=new Set;for(let n of t.items)if(n.route)for(let t of xt(e,n.route))r.add(t);tt(e,t,r)}function Je(e,t){let{base:n,occupied:r,marks:i,markRow:a,dots:o}=e,s=t.states,c=new Map,l=new Map;for(let e of t.marks)c.set(e,(c.get(e)||0)+1);let u=new Set([t.finishes[0].rowSide>>2,...t.items.map(e=>e.starts[0].rowSide>>2)]);for(let[e,n]of t.dots)l.set(e,(l.get(e)||0)+n);let d=e=>r[e]-+!!s.has(e),f=0;for(let t of s){let r=t>>1,p=t&1;f+=n[t]+W.cross*d(t^1);let m=e.across(r,p===0?2:0,!1),h=e.across(r,p===0?3:1,!1);m>=0&&(f+=W.couple*d(2*m+p)),h>=0&&(f+=W.couple*d(2*h+p));let g=a[r]>=0&&u.has(a[r]>>2);f+=(g?0:W.mark*(i[r]-(c.get(r)||0)))+(o[r]-(l.get(r)||0)),p===1&&s.has(t^1)&&(f+=W.bend)}for(let e of t.items)e.route&&!e.route.direct&&(f+=e.route.start.cost+e.route.finish.cost);return f}function Ye(e,t){let n=new Map;for(let r of Xe(e,t).values()){let e=He(r);if(!e)continue;let[t,i]=r.nets,a=t.id+`:`+i.id,o=n.get(a);n.set(a,{pair:r.nets,weight:(o?o.weight:0)+e})}return[...n.values()].sort((e,t)=>t.weight-e.weight||e.pair[0].id-t.pair[0].id||e.pair[1].id-t.pair[1].id).map(e=>e.pair)}function Xe(e,t){let n=new Map;for(let r of Ze(e,t,!0).values())Qe(r,[],n);return n}function Ze(e,t,n){let{occupied:r}=e,i=new Map;for(let a of t)for(let t of a.items){if(!t.route||t.route.direct)continue;let o=new Set(xt(e,t.route));for(let e of o){let s=e>>1;(!n||r[2*s]&&r[2*s+1])&&(o.has(2*s)&&o.has(2*s+1)||(i.has(s)||i.set(s,[]),i.get(s).push({item:t,net:a,layer:e&1})))}}return i}function Qe(e,t,n){let r=(e,t)=>{if(e.net===t.net||e.layer===t.layer)return;let[r,i]=e.net.id<t.net.id?[e,t]:[t,e],a=r.item.link.id+`\0`+i.item.link.id;n.has(a)||n.set(a,{nets:[r.net,i.net],count:0,shared:$e(r.net,i.net)}),n.get(a).count+=1};for(let n=0;n<e.length;++n){for(let t=n+1;t<e.length;++t)r(e[n],e[t]);for(let i of t)r(e[n],i)}}function $e(e,t){let n=e=>{let t=new Set([e.items[0].link.to.id]);for(let n of e.items)t.add(n.link.from.id);return t},r=n(e);for(let e of n(t))if(r.has(e))return!0;return!1}function et(e,t){let{occupied:n,claim:r,history:i}=e,a=new Set,o=0;for(let s of t)for(let t of[s.states,s.claims])for(let c of t)(n[c]>1||n[c]&&r[c])&&(a.add(s),i[c]+=e.cost.history/2,o+=1);return{nets:a,count:o}}function tt(e,t,n){t.states=n,t.claims=yt(e,t);for(let t of n)e.occupied[t]+=1;for(let n of t.claims)e.claim[n]+=1;for(let n of t.items)nt(e,t,n);t.dots=[];for(let n of t.junctions){let r=e.gx(n.cell),i=e.gy(n.cell);for(let n=-2;n<=2;++n)for(let a=-2;a<=2;++a){if(!e.inBounds(r+a,i+n))continue;let o=e.cell(r+a,i+n);e.dots[o]+=W.dot,t.dots.push([o,W.dot])}}}function nt(e,t,n){let{marks:r,markRow:i}=e;if(n.route){for(let e of[n.route.start,n.route.finish])if(!t.marked.has(e)){t.marked.add(e);for(let n of e.markCells)i[n]=r[n]===0||i[n]===e.rowSide?e.rowSide:-2,r[n]+=1,t.marks.push(n)}}}function J(e,t){let{occupied:n,claim:r,marks:i,markRow:a,dots:o}=e;for(let e of t.states)--n[e];for(let e of t.claims)--r[e];t.claims=[];for(let e of t.marks)--i[e]===0&&(a[e]=-1);for(let[e,n]of t.dots)o[e]-=n;t.states=new Set,t.marks=[],t.marked=new Set,t.dots=[]}function rt(e,t){if(t.before)for(let n of t.before)e.prior[n]+=Ae;let n=new Set,r=new Map;r.runs=[],t.junctions=[];let i=new Set;i.stubs=new Set;for(let e of t.finishes.concat(t.items.flatMap(e=>e.starts))){for(let t of e.stub)i.add(t),i.stubs.add(t);for(let t of e.inner)i.add(t)}let a=new Map;for(let o of t.items)if(o.route=mt(e,o,t)||it(e,o,t,n,r,i,a),o.route){nt(e,t,o);for(let t of xt(e,o.route))n.add(t);o.route.direct||(gt(e,o,r),a.set(o.route.finish.side,o.route.finish.track))}if(tt(e,t,n),t.before)for(let n of t.before)e.prior[n]-=Ae}function it(e,t,n,r,i,a,o){if(t.loop){let s=null;for(let c of at(t.starts)){let l=st(e,t,n,r,i,a,o,c);l&&(!s||l.cost<s.cost)&&(s=l)}return s&&s.route}let s=st(e,t,n,r,i,a,o,null);return s&&s.route}function at(e){return[...new Set(e.map(e=>e.side))]}function ot(e,t,n,r){for(let i of t){let t=n(i);e.set(2*i.entry+i.axis,{extra:t,rest:0,ahead:-i.s,axis:i.axis,pin:i}),e.set(2*i.entry+1-i.axis,r?{extra:t+W.bend,rest:0,limits:[i.limit],pin:i}:{extra:t+W.bend,pin:i})}}function st(e,t,n,r,i,a,o,s){let{starts:c,finishes:l}=ct(t,n,s),u=c.map(t=>({state:2*t.entry+t.axis,g:fe(e,t),pin:t})),d=new Map;ot(d,l.filter(e=>!(o.has(e.side)&&o.get(e.side)!==e.track)&&!(n.barred&&n.barred.has(e))),t=>fe(e,t),!0);let f=new Set;for(let n of t.starts)for(let t of n.markCells)(G(e,t,n.axis)*.6-n.border)*n.s<=1.6&&f.add(t);for(let[t,n]of i){if(f.has(t))continue;let r=n.item.route.cells.length-1-n.at,i=W.join+W.trunkShare*r+pt(e,t);d.set(2*t,{extra:i,rest:r,limits:n.limits,ahead:n.axis===0?n.ahead:0,join:n}),d.set(2*t+1,{extra:i,rest:r,limits:n.limits,ahead:n.axis===1?n.ahead:0,axis:1,join:n})}let p=lt(e,l).concat(i.runs);t.most===void 0&&(t.most=ut(e,t,n,a));let m=l.map(t=>({ix:e.gx(t.entry),iy:e.gy(t.entry)})),h=[t.starts[0].rowSide>>2,n.finishes[0].rowSide>>2],g=(t,n)=>q(e,{sources:u,targets:d,forbidden:a,own:r,box:t,shapes:p,most:n,ends:m,rows:h}),_=dt(e,[...u.map(e=>e.state),...d.keys()]),v=[e.gx0,e.gy0,e.gx1,e.gy1],y=t.free&&!t.free.every(t=>{let n=e.gx(t),r=e.gy(t);return n>=_[0]&&r>=_[1]&&n<=_[2]&&r<=_[3]}),b=g(y?v:_,t.most);if(!y&&(!b||ft(e,b,t.starts,n.finishes)>2+t.hidden)){let e=g(v,t.most);e&&(!b||e.cost<b.cost)&&(b=e)}if(b||=(e.fails=(e.fails||0)+1,g(v,1/0)),!b){let t=new Set(a.stubs);for(let e of c.concat(l))t.delete(e.entry);b=q(e,{sources:u,targets:d,forbidden:t,own:r,box:v,shapes:p,most:1/0,ends:m,rows:h})}if(!b)return null;let{states:x,source:S,target:C}=b,w=bt(x),T=C.pin;if(C.join){let{item:e,at:r}=C.join;n.junctions.push({item:t,index:w.length-1,trunk:e,at:r,cell:w[w.length-1]}),w=w.concat(e.route.cells.slice(r+1)),T=e.route.finish}return{route:{start:S.pin,finish:T,cells:w},cost:b.cost}}function ct(e,t,n){if(!n)return{starts:e.starts,finishes:t.finishes};let r=e.starts.filter(e=>e.side===n),i=t.finishes.filter(e=>e.side!==n);if(i.length)return{starts:r,finishes:i};let a=[...new Set(r.map(e=>e.track))].sort((e,t)=>e-t),o=a[a.length>>1];return{starts:r.filter(e=>e.track<o),finishes:t.finishes.filter(e=>e.side===n&&e.track>=o)}}function lt(e,t){return t.map(t=>{let n=e.gx(t.entry),r=e.gy(t.entry);return{x0:n,x1:n,y0:r,y1:r,extra:t.cost}})}function ut(e,t,n,r){let i=e.work,a=null;for(let i of t.loop?at(t.starts):[null]){let{starts:o,finishes:s}=ct(t,n,i),c=o.map(e=>({state:2*e.entry+e.axis,g:e.cost,pin:e})),l=new Map;ot(l,s,e=>e.cost,!1);let u=lt(e,s),d=q(e,{sources:c,targets:l,forbidden:r,box:dt(e,[...c.map(e=>e.state),...l.keys()]),shapes:u,still:!0});if(!d||ft(e,d,t.starts,n.finishes)>2){let t=q(e,{sources:c,targets:l,forbidden:r,box:[e.gx0,e.gy0,e.gx1,e.gy1],shapes:u,still:!0});t&&(!d||t.cost<d.cost)&&(d=t)}d&&(!a||d.cost<a.cost)&&(a=d)}return e.freeWork=(e.freeWork||0)+e.work-i,t.hidden=a?ft(e,a,t.starts,n.finishes):0,a?(t.free=bt(a.states),a.steps+Math.ceil((je.least+je.share*a.steps*I)/I)):1/0}function dt(e,t){let n=1/0,r=1/0,i=-1/0,a=-1/0;for(let o of t){let t=o>>1,s=e.gx(t),c=e.gy(t);n=Math.min(n,s),i=Math.max(i,s),r=Math.min(r,c),a=Math.max(a,c)}return[Math.max(e.gx0,n-Ce),Math.max(e.gy0,r-Ce),Math.min(e.gx1,i+Ce),Math.min(e.gy1,a+Ce)]}function ft(e,{states:t,source:n,target:r},i,a){let o=0;for(let n of t)e.inside[n>>1]&&(o+=1);let s=e=>Math.min(...e.map(e=>e.covered));return n.pin&&(o+=n.pin.covered-s(i)),r.pin&&(o+=r.pin.covered-s(a)),o}function pt(e,t){let{occupied:n,marks:r}=e,i=e.gx(t),a=e.gy(t),o=0;for(let t=-2;t<=2;++t)for(let r=-2;r<=2;++r){let s=e.peek(i+r,a+t);s>=0&&(o+=n[2*s]+n[2*s+1])}return W.crowd*o+W.mark*r[t]}function mt(e,t,n){for(let r of t.starts)if(!(r.slot||r.free))for(let t of n.finishes){if(t.slot||t.free||r.axis!==t.axis||r.s!==-t.s)continue;let n=r.axis;if((t.border-r.border)*r.s<=0||Math.abs(r.at-t.at)>Se)continue;let i=(r.at+t.at)/2,[a,o]=ht(e,r),[s,c]=ht(e,t);if(i<Math.max(a,s)||i>Math.min(o,c))continue;let l=Math.round(i/I),u=Math.min(r.border,t.border),d=Math.max(r.border,t.border),f=[];for(let t=Math.floor(u/I)+1;t*I<d;++t)f.push(n===0?e.cell(t,l):e.cell(l,t));let{base:p,occupied:m}=e;if(f.every(t=>{let r=G(e,t,n)*I;return m[2*t+n]?!1:p[2*t+n]<W.touch||(r-u<.65||d-r<.65)&&p[2*t+n]<W.table}))return{start:r,finish:t,cells:[],between:f,direct:!0,y:i,axis:n}}return null}function ht(e,t){let n=-1/0,r=1/0,i=t.at;for(let a of e.boxes){let[e,o]=t.axis===0?[a.left,a.right]:[a.top,a.bottom];if(!(t.s<0?o>t.face+1e-6:e<t.face-1e-6))for(let e of t.axis===0?[a.top,a.bottom]:[a.left,a.right])e>i&&e<t.hi&&(r=Math.min(r,e)),e<i&&e>t.lo&&(n=Math.max(n,e))}return[n>-1/0?n+.02:t.lo,r<1/0?r-.02:t.hi]}function gt(e,t,n){let{cells:r,start:i,finish:a}=t.route,o=t=>e.gx(t),s=t=>e.gy(t),c=t=>G(e,t,1-i.axis),l=0;for(;l+1<r.length&&c(r[l+1])===c(r[0]);)l+=1;let u=Math.abs(G(e,r[0],i.axis)*I-i.border);l=Math.max(l,Math.ceil((Te-u)/I));let d=_t(e,r,i,a),f=null;for(let e=l;e<r.length;++e){let i=r[e];if(n.has(i)){f=null;continue}let c=e+1===r.length,u=c?-a.s:s(r[e+1])===s(i)?o(r[e+1])-o(i):0;n.set(i,{item:t,at:e,limits:d[e],ahead:u,axis:c?a.axis:0});let p=o(i),m=s(i),h=e>l?p-o(r[e-1])+2*(m-s(r[e-1])):0;!f||h!==f.way?(f={x0:p,x1:p,y0:m,y1:m,way:f?h:0,extra:0},n.runs.push(f)):f.way||(f.way=h),f.x0=Math.min(f.x0,p),f.x1=Math.max(f.x1,p),f.y0=Math.min(f.y0,m),f.y1=Math.max(f.y1,m),f.extra=W.join+W.trunkShare*(r.length-1-e),f.ex=p,f.ey=m,f.slope=W.trunkShare}}function _t(e,t,n,r){let i=Array(t.length).fill(null),a=([e,t],n)=>{for(let r=e;r<=t;++r)i[r]=(i[r]||[]).concat([n])},o=vt(e,t,n.axis),s=vt(e,t,r.axis);return o.length&&a(o[0],n.limit),s.length&&a(s[s.length-1],r.limit),i}function vt(e,t,n){let r=[];for(let i=1;i<t.length;++i){if(G(e,t[i],n)!==G(e,t[i-1],n))continue;let a=r[r.length-1];a&&a[1]===i-1?a[1]=i:r.push([i-1,i])}return r}function yt(e,t){let n=new Set;for(let r of t.items){if(!r.route||r.route.direct)continue;let{cells:t,start:i,finish:a}=r.route,o=([r,i],a)=>{let o=a.axis||0;if((a.at-G(e,t[r],o)*.6)*a.s<=1e-9)return;let s=G(e,t[r],o)+a.s;for(let a=r;a<=i;++a)n.add(o===0?2*e.cell(s,e.gy(t[a]))+1:2*e.cell(e.gx(t[a]),s))},s=vt(e,t,i.axis),c=vt(e,t,a.axis);s.length&&o(s[0],i.limit),c.length&&o(c[c.length-1],a.limit)}for(let e of t.states)n.delete(e);return[...n]}function bt(e){let t=[];for(let n of e){let e=n>>1;t[t.length-1]!==e&&t.push(e)}return t}function xt(e,t){if(t.direct)return t.between.map(e=>2*e+(t.axis||0));let n=[],{cells:r,start:i,finish:a}=t,o=i.axis||0,s=a.axis||0;for(let e of i.stub)n.push(2*e+o);for(let e of a.stub)n.push(2*e+s);for(let t=0;t<r.length;++t){let i=r[t],a=t===0?o===0:e.gy(r[t-1])===e.gy(i),c=t===r.length-1?s===0:e.gy(r[t+1])===e.gy(i);(a||c)&&n.push(2*i),(!a||!c)&&n.push(2*i+1)}return n}var St=Math.max(2,L+z)+I;function Ct(e,t,n){let r=t=>[e.gx(t),e.gy(t)],i=e=>({side:e.side,track:e.track,axis:e.axis,entry:r(e.entry)});return{boxes:new Map([...n].map(([e,t])=>[e,{...t.box,kind:t.kind,radius:t.radius}])),nets:new Map(t.map(e=>[e.key,{items:e.items.map(e=>({id:e.link.id,route:e.route&&{start:i(e.route.start),finish:i(e.route.finish),cells:e.route.cells.map(r),direct:e.route.direct?{y:e.route.y,axis:e.route.axis,between:e.route.between.map(r)}:null},free:e.free?e.free.map(r):null,most:e.most,hidden:e.hidden})),junctions:e.junctions.map(t=>({item:e.items.indexOf(t.item),index:t.index,trunk:e.items.indexOf(t.trunk),at:t.at,cell:r(t.cell)})),drawn:e.drawn||new Map}]))}}function wt(e,t,n,r){let i=([t,n])=>e.cell(t,n),a=new Set,o=[],s=e=>({left:e.left-St,top:e.top-St,right:e.right+St,bottom:e.bottom+St});for(let[e,t]of n){let n=t.box,i=r.boxes.get(e);i&&[`left`,`top`,`right`,`bottom`].every(e=>Math.abs(n[e]-i[e])<1e-9)&&i.kind===t.kind&&i.radius===t.radius||(a.add(e),o.push(s(n)),i&&o.push(s(i)))}for(let[e,t]of r.boxes)n.has(e)||(a.add(e),o.push(s(t)));let c=([e,t])=>{let n=e*I,r=t*I;return o.some(e=>n>=e.left&&n<=e.right&&r>=e.top&&r<=e.bottom)},l=(t,n)=>{let r=t.find(e=>e.side===n.side&&e.track===n.track);return r&&e.gx(r.entry)===n.entry[0]&&e.gy(r.entry)===n.entry[1]?r:null},u=new Set;for(let n of t){let t=r.nets.get(n.key);if(t){n.before=[];for(let r of t.items){if(!r.route)continue;let t=r.route;n.before.push(...t.direct?xt(e,{direct:!0,axis:t.direct.axis,between:t.direct.between.map(i)}):xt(e,{cells:t.cells.map(i),start:{stub:[],axis:t.start.axis},finish:{stub:[],axis:t.finish.axis}}))}}if(!(t&&t.items.length===n.items.length&&n.items.every((e,r)=>{let i=t.items[r];if(i.id!==e.link.id||!i.route||a.has(e.link.from.table)||a.has(e.link.to.table))return!1;let o=i.route;return!l(e.starts,o.start)||!l(n.finishes,o.finish)?!1:!(o.direct?o.direct.between:o.cells).some(c)&&!(i.free||[]).some(c)}))){u.add(n);continue}n.items.forEach((e,r)=>{let a=t.items[r],o=a.route,s=l(e.starts,o.start),c=l(n.finishes,o.finish);e.route=o.direct?{start:s,finish:c,cells:[],between:o.direct.between.map(i),direct:!0,y:o.direct.y,axis:o.direct.axis}:{start:s,finish:c,cells:o.cells.map(i)},e.free=a.free?a.free.map(i):void 0,e.most=a.most,e.hidden=a.hidden}),n.junctions=t.junctions.map(e=>({item:n.items[e.item],index:e.index,trunk:n.items[e.trunk],at:e.at,cell:i(e.cell)})),n.kept=t.drawn;let o=new Set;for(let t of n.items)for(let n of xt(e,t.route))o.add(n);tt(e,n,o)}return u}var Tt=.5,Et=.6,Dt=.5,Ot=.3,kt=1,At=.04,jt=1,Mt=6,Nt=3,Pt=1.2,Ft=1,It=1.5,Lt=.6,Rt=3,zt=6.6,Bt=4,Vt=40,Ht=.05;function Ut(e,t,n,r,i=[]){let a=(t,n)=>n===0?t.v>=0?e[t.v].u:t.x:t.h>=0?e[t.h].u:t.y,o=[];for(let s=0;s<Bt;++s){let c=+(s%2==0),l=e.filter(e=>e.axis===c);for(let e of l)e.a=1/0,e.b=-1/0;for(let n of t){let t=e[n.v];if(t.axis!==c)continue;let r=a(n.a,c),i=a(n.b,c);t.a=Math.min(t.a,r,i),t.b=Math.max(t.b,r,i)}let u=l.filter(e=>e.a<=e.b);if(!u.length)continue;for(let e of u)e.pass=s,e.ruleLo=-1/0,e.ruleHi=1/0,e.below=[],e.above=[],e.limits=[],e.walls=[],e.jogs=[],e.inLine=[];for(let t of n){let n=e[t.v];n.pass===s&&(n.ruleLo=Math.max(n.ruleLo,t.lo),n.ruleHi=Math.min(n.ruleHi,t.hi))}let d=new Set;for(let n of t){if(e[n.v].axis===c||!n.before||!n.after)continue;let t=c===1?n.a.v:n.a.h,r=c===1?n.b.v:n.b.h;if(t<0||r<0||t===r||Math.abs(e[t].u-e[r].u)>=Ft)continue;let i=e[n.v].u,o=e=>a(e,c)-i;o(n.before)*o(n.after)>=0||(e[t].pass===s&&e[t].jogs.push(e[r]),e[r].pass===s&&e[r].jogs.push(e[t]),d.add(t+`,`+r).add(r+`,`+t))}let f=u.slice().sort((e,t)=>e.u-t.u),p=new Map(e.map((e,t)=>[e,t])),m=[],h=(e,t,n,r,i,a,o)=>{let s={p:e,q:t,want:n,push:r,kind:i,dot:a,span:o};e.above.push(s),t.below.push(s),m.push(s)};for(let e=0;e<f.length;++e){let t=f[e];for(let n=e+1;n<f.length;++n){let e=f[n];if(e.u-t.u>zt)break;let r=Math.max(t.a-e.b,e.a-t.b);if(r>Lt){r<Nt&&e.u-t.u<Pt&&t.net!==e.net&&(t.inLine.push({v:e,side:1}),e.inLine.push({v:t,side:-1}));continue}let i=d.has(p.get(t)+`,`+p.get(e)),a=i?0:t.net===e.net?Et:Tt,o=[Math.max(t.a,e.a),Math.min(t.b,e.b)];h(t,e,a,!i,`sep`,null,[Math.min(...o),Math.max(...o)])}}for(let t of i){let n=e[c===1?t.v:t.h],r=e[c===1?t.h:t.v].u;if(n.pass!==s)continue;let i=[r-Dt,r+Dt];for(let e of u)e.net===t.net||e.a>r+Dt||e.b<r-Dt||(e.u<n.u||e.u===n.u&&p.get(e)<p.get(n)?h(e,n,Dt,!0,`dot`,n,i):h(n,e,Dt,!0,`dot`,n,i))}for(let e of r()){let t=c===1?e.top:e.left,n=c===1?e.bottom:e.right,r=c===1?e.left:e.top,i=c===1?e.right:e.bottom,a=e.keep?e.keep[c===1?0:1]:Ot;for(let o of u){if(e.net>=0&&e.net===o.net||o.a>n+.3||o.b<t-.3)continue;let s=r,l=i;if(e.outline&&!e.outline.square){if(o.ends&&o.ends.includes(e.outline))continue;let t=e.outline.hull(c===1?0:1,o.a-.3,o.b+.3);if(!t)continue;[s,l]=t}let u=o.a<n-.01&&o.b>t+.01;if(o.u<=s)u&&o.limits.push({side:1,at:s-a,o:e,span:[t,n]}),o.walls.push({at:s,side:1,push:Math.max(e.push,a)});else if(o.u>=l)u&&o.limits.push({side:-1,at:l+a,o:e,span:[t,n]}),o.walls.push({at:l,side:-1,push:Math.max(e.push,a)});else if(u){let r=o.u-s<l-o.u?s-Ot:l+Ot;Math.abs(r-o.u)<1.5&&o.walls.push({at:r,side:0,push:0}),e.net>=0&&o.limits.push({side:0,at:[s,l],o:e,span:[t,n]})}}}Wt(f,m);for(let e of m)e.sep=Math.min(Math.max(0,e.q.u-e.p.u),e.want);for(let e of u){e.lo=e.u-Rt,e.hi=e.u+Rt,e.wallLo=-1/0,e.wallHi=1/0;for(let t of e.limits)t.side>0?e.wallHi=Math.min(e.wallHi,Math.max(e.u,t.at)):t.side<0&&(e.wallLo=Math.max(e.wallLo,Math.min(e.u,t.at)))}for(let e=0;e<Vt;++e){let e=0;for(let t of u){let n=-1/0,r=1/0;for(let e of t.below)n=Math.max(n,e.p.u+e.sep);for(let e of t.above)r=Math.min(r,e.q.u-e.sep);let i=Math.max(t.lo,t.ruleLo,t.wallLo,n),a=Math.min(t.hi,t.ruleHi,t.wallHi,r),o=i<=a?qt(t,i,a):Gt(t.u,t.ruleLo,t.ruleHi);e=Math.max(e,Math.abs(o-t.u)),t.u=o}if(e<.004)break}o=o.filter(e=>e.v.axis!==c);for(let e of m)e.q.u-e.p.u<e.want-Ht&&o.push({kind:e.kind,v:e.p,w:e.q,dot:e.dot,at:e.span});for(let e of u)for(let t of e.limits)t.o.net<0||(t.side>0?e.u-t.at:t.side<0?t.at-e.u:Math.min(e.u-t.at[0],t.at[1]-e.u))>Ht&&o.push({kind:`wall`,v:e,o:t.o,at:t.span})}return o}function Wt(e,t){let n=new Map(e.map(e=>[e,e])),r=e=>{for(;n.get(e)!==e;)n.set(e,n.get(n.get(e))),e=n.get(e);return e};for(let e of t)n.set(r(e.p),r(e.q));let i=new Map;for(let t of e){let e=r(t);i.has(e)||i.set(e,[]),i.get(e).push(t)}for(let e of t)e.now=Math.min(Math.max(0,e.q.u-e.p.u),e.want);for(let e of i.values()){let t=e.map(e=>e.u),n=[[e=>e.want,!0],[e=>e.now,!0],[e=>e.now,!1]];for(let[r,i]of n){e.forEach((e,n)=>{e.u=t[n]});let n=e=>i?e.limits.reduce((t,n)=>n.side<0?Math.max(t,Math.min(n.at,e.ruleHi)):t,e.ruleLo):e.ruleLo,a=e=>i?e.limits.reduce((t,n)=>n.side>0?Math.min(t,Math.max(n.at,e.ruleLo)):t,e.ruleHi):e.ruleHi;for(let t of e){let e=Math.max(t.u,n(t));for(let n of t.below)e=Math.max(e,n.p.u+r(n));t.u=e}for(let t=e.length-1;t>=0;--t){let n=e[t],i=Math.min(n.u,a(n));for(let e of n.above)i=Math.min(i,e.q.u-r(e));n.u=i}if(e.every(e=>e.u>=n(e)-1e-6&&e.below.every(t=>e.u-t.p.u>=r(t)-1e-6)))break;if(!i)for(let t of e)t.u=Gt(t.u,t.ruleLo,t.ruleHi)}}}var Gt=(e,t,n)=>Math.max(t,Math.min(n,e));function Kt(e,t){let n=2*(e.held?Mt:e.end?jt:At)*(t-e.home);for(let r of e.inLine){let e=(r.v.u-t)*r.side;e<Pt&&(n+=r.side*2*(Pt-e))}for(let r of e.below){let e=t-r.p.u;r.push&&e<kt&&(n-=2*(kt-e))}for(let r of e.above){let e=r.q.u-t;r.push&&e<kt&&(n+=2*(kt-e))}for(let r of e.jogs)n+=2*It*(t-r.u);for(let r of e.walls)if(r.side===0)n+=8*(t-r.at);else if(r.side>0){let e=r.at-t;e<r.push&&(n+=2*(r.push-e))}else{let e=t-r.at;e<r.push&&(n-=2*(r.push-e))}return n}function qt(e,t,n){if(Kt(e,t)>=0)return t;if(Kt(e,n)<=0)return n;let r=t,i=n;for(let t=0;t<24;++t){let t=(r+i)/2;Kt(e,t)>0?i=t:r=t}return(r+i)/2}var Jt=.6,Yt=.5,Xt=1.2;function Zt(e,t,n=[]){let r={},i={},a=nn(e,t),o=[],s=[],c=[],l=[],u=[],d=[],f=[];for(let n of t){let t=[];for(let a of n.items){if(!a.route)continue;let{start:o,finish:s}=a.route;if(a.route.direct){let e=on(a.route);i[a.link.id]=e,r[a.link.id]=dn(e.map(([e,t])=>({x:e,y:t})),()=>0);let t=a.route.y;u.push(rn(o,t,n.id),rn(s,t,n.id));continue}let{cells:c}=a.route,f=[en(o)];for(let t of c)f.push({ix:e.gx(t),iy:e.gy(t)});f.push(en(s));let p=[],m=0;for(let e=1;e<f.length;++e){let t=f[e].iy===f[e-1].iy?0:1;if((e===f.length-1?-1:f[e+1].iy===f[e].iy?0:1)!==t){let n=f[m],r=f[e];p.push({item:a,axis:t,line:t===0?n.iy:n.ix,lo:t===0?Math.min(n.ix,r.ix):Math.min(n.iy,r.iy),hi:t===0?Math.max(n.ix,r.ix):Math.max(n.iy,r.iy),pins:[]}),m=e}}p[0].pins.push(o),p[p.length-1].pins.push(s),t.push(...p),l.push({item:a,net:n,runs:p}),d.push({pin:o,run:p[0],net:n.id},{pin:s,run:p[p.length-1],net:n.id})}let s=new Map;for(let e of t){let t=e.axis+`:`+e.line;s.has(t)||s.set(t,[]),s.get(t).push(e)}n.lines=new Map,n.drawn=new Map;for(let[t,r]of s){r.sort((e,t)=>e.lo-t.lo);let i=null,s=[];for(let e of r)(!i||e.lo>i.hi+1e-9)&&(i={lo:e.lo,hi:e.hi,pieces:[]},s.push(i)),i.hi=Math.max(i.hi,e.hi),i.pieces.push(e);n.lines.set(t,s);for(let r of s){let{axis:i,line:s}=r.pieces[0],l=r.pieces.flatMap(e=>e.pins),u=s*I,d=u;if(r.v=o.length,l.length){let t=new Set(l.map(e=>a(e)));d=t.size===1?[...t][0]:u;let n=Math.max(...l.map(t=>ht(e,t)[0])),i=Math.min(...l.map(t=>ht(e,t)[1]));n>i&&(n=i=d),c.push({v:r.v,lo:n,hi:i})}let f=t+`:`+r.lo+`:`+r.hi,p=n.kept?n.kept.get(f):void 0;p!==void 0&&(d=p),o.push({axis:i,u:d,home:d,end:l.length>0,ends:l.map(e=>e.outline),held:p!==void 0,net:n.id,line:s,from:r.lo,to:r.hi,id:f});for(let e of r.pieces)e.v=r.v}}for(let t of n.junctions){let r=e.gx(t.cell),i=e.gy(t.cell),a=Qt(n,0,i,r),o=Qt(n,1,r,i);a>=0&&o>=0&&f.push({h:a,v:o,net:n.id})}}for(let e of l){let{start:t,finish:n}=e.item.route,r=[tn(e.runs[0].v,t)];for(let t=0;t+1<e.runs.length;++t){let n=e.runs[t],i=e.runs[t+1];r.push(n.axis===0?{h:n.v,v:i.v}:{h:i.v,v:n.v})}r.push(tn(e.runs[e.runs.length-1].v,n)),e.corners=r;for(let t=0;t<e.runs.length;++t)s.push({v:e.runs[t].v,a:r[t],b:r[t+1],before:r[t-1]||null,after:r[t+2]||null});e.runs.length>1&&(c.push($t(e.runs[1].v,t)),c.push($t(e.runs[e.runs.length-2].v,n)))}let p=e.outlines.map(e=>({...e.box,net:-1,push:1.2,outline:e})),m=e=>{let t=e.v>=0?o[e.v].u:e.x,n=e.h>=0?o[e.h].u:e.y;if(!e.pin)return{x:t,y:n};let r=pe(e.pin,e.pin.axis===0?n:t);return e.pin.axis===0?{x:r,y:n}:{x:t,y:r}},h=()=>d.map(({pin:e,run:t,net:n})=>rn(e,o[t.v].u,n)),g=Ut(o,s,c,()=>p.concat(u,h()),f);for(let e of o)t[e.net].drawn.set(e.id,e.u);for(let t of g)n.push(...an(e,t));let _=new Set(f.map(e=>e.h+`,`+e.v)),v=new Map;for(let e of l){e.points=e.corners.map(m);let{start:t,finish:n}=e.item.route,r=(e,t)=>e.least+Math.abs(e.face-(e.axis===0?t.x:t.y)),i=sn(e.points,r(t,e.points[0]),r(n,e.points[e.points.length-1]));for(let t=1;t<e.corners.length-1;++t){let n=e.corners[t].h+`,`+e.corners[t].v,r=_.has(n)?0:i[t-1];v.set(n,Math.min(v.has(n)?v.get(n):1/0,r))}}for(let e of l){let t=t=>v.get(e.corners[t].h+`,`+e.corners[t].v);r[e.item.link.id]=dn(e.points,t),i[e.item.link.id]=e.points.map((n,r)=>r===0||r===e.points.length-1?[n.x,n.y]:[n.x,n.y,t(r)])}return{routes:r,junctions:f.map(e=>({...m(e),links:t[e.net].items.map(e=>e.link.id)})),lines:i,radius:Jt}}function Qt(e,t,n,r){let i=e.lines.get(t+`:`+n);if(!i)return-1;for(let e of i)if(r>=e.lo-1e-9&&r<=e.hi+1e-9)return e.v;return-1}function $t(e,t){return t.s>0?{v:e,lo:t.limit.at,hi:1/0}:{v:e,lo:-1/0,hi:t.limit.at}}function en(e){return e.axis===0?{ix:e.border/I,iy:e.lane}:{ix:e.lane,iy:e.border/I}}function tn(e,t){return t.axis===0?{h:e,v:-1,x:t.border,y:0,pin:t}:{h:-1,v:e,x:0,y:t.border,pin:t}}function nn(e,t){let n=new Map;for(let r of t)for(let t of r.items){if(!t.route||t.route.direct)continue;let{cells:r,start:i,finish:a}=t.route;for(let[t,o]of[[i,r],[a,r.slice().reverse()]]){n.has(t.rowSide)||n.set(t.rowSide,{y:t.middle,room:t.hi-t.lo,free:t.free,ends:new Map});let r=n.get(t.rowSide).ends;if(r.has(t.track))continue;let i=n=>G(e,n,1-t.axis),a=1;for(;a<o.length&&i(o[a])===i(o[0]);)a+=1;let s=a<o.length?Math.sign(i(o[a])-i(o[0])):0,c=Math.abs(G(e,o[a-1],t.axis)*I-t.border);r.set(t.track,{track:t.track,way:s,out:c})}}let r=new Map;for(let[e,{y:t,room:i,free:a,ends:o}]of n){let n=[...o.values()].sort((e,t)=>e.way-t.way||(e.way<0?e.out-t.out:e.way>0?t.out-e.out:0)||e.track-t.track),s=n.length,c=s<2?0:a?Math.min(Xt,i/(s-1)):2*Yt/(s-1);r.set(e,new Map(n.map((e,n)=>[e.track,t+(n-(s-1)/2)*c])))}return e=>r.get(e.rowSide).get(e.track)}function rn(e,t,n){let r=e.border+e.s*L;return e.axis===1?{left:t-R,right:t+R,top:Math.min(e.border,r),bottom:Math.max(e.border,r),net:n,push:.6,keep:[.3,z]}:{left:Math.min(e.border,r),right:Math.max(e.border,r),top:t-R,bottom:t+R,net:n,push:.6,keep:[z,.3]}}function an(e,{kind:t,v:n,w:r,dot:i,at:a}){let o=(t,[n,r])=>{let i=t.axis===0?0:1,a=[],o=Math.max(t.from,Math.floor(n/I)-1),s=Math.min(t.to,Math.ceil(r/I)+1);for(let n=Math.ceil(o-1e-9);n<=s+1e-9;++n){let r=t.axis===0?e.peek(n,t.line):e.peek(t.line,n);r>=0&&a.push(2*r+i)}return a},s=e=>({kind:t,net:e.net,states:o(e,a),at:e.axis===0?[a[0],e.u]:[e.u,a[0]]});return t===`wall`?[s(n)]:t===`dot`?[s(i===n?r:n)]:[s(n),s(r)]}function on(e){let{start:t,finish:n,y:r}=e,i=t.border,a=n.border,o=t.s,s=Math.max(t.least,n.least),c=(a-i)*o>=s?[[i,r],[a,r]]:[[i,r],[i+o*t.least,r,0],[a-o*n.least,r,0],[a,r]];return e.axis===1?c.map(([e,t,...n])=>[t,e,...n]):c}function sn(e,t,n){let r=e.length,i=[];for(let a=1;a<r-1;++a){let o=e[a-1],s=e[a],c=e[a+1],l=Math.hypot(s.x-o.x,s.y-o.y),u=Math.hypot(c.x-s.x,c.y-s.y),d=a===1?l-t:l/2,f=a===r-2?u-n:u/2;i.push(Math.max(0,Math.min(Jt,d,f)))}return i}var cn=3,ln=Math.PI/2/cn,un=1/Math.cos(ln/2);function dn(e,t){let n=[[`M`,e[0].x,e[0].y]],r=e.length;for(let i=1;i<r-1;++i){let r=e[i-1],a=e[i],o=e[i+1],s=Math.hypot(a.x-r.x,a.y-r.y),c=Math.hypot(o.x-a.x,o.y-a.y);if(s<1e-9||c<1e-9)continue;let l=t(i),u=(a.x-r.x)/s,d=(a.y-r.y)/s,f=(o.x-a.x)/c,p=(o.y-a.y)/c;if(n.push([`L`,a.x-u*l,a.y-d*l]),l<=0)continue;let m=a.x-u*l+f*l,h=a.y-d*l+p*l,g=(e,t)=>[m+t*l*(-f*Math.cos(e)+u*Math.sin(e)),h+t*l*(-p*Math.cos(e)+d*Math.sin(e))];for(let e=0;e<cn;++e)n.push([`Q`,...g((e+.5)*ln,un),...g((e+1)*ln,1)])}return n.push([`L`,e[r-1].x,e[r-1].y]),n}var fn=2,pn=3;function mn(){let e=ce();return function(t,n={}){let r=performance.now(),i=0,a=t=>{if(!n.phase)return;let a=performance.now();n.phase(t,a-r,e.work-i),r=a,i=e.work},{tables:o,links:s}=gn(t);if(!o.size)return hn({routes:{},junctions:[],lines:{},radius:Jt,unrouted:[]},null);let c=new Map([...o].map(([t,n])=>[t,P(n,N(n.shape),n.corner,e.profiles)]));e.reset([...c.values()]),e.debug=n.debug||null,e.fails=0,e.freeWork=0;let l=Me({links:s},e,c),u=n.previous&&n.previous.memo,d=u?wt(e,l,c,u):null;a(`grid`),Pe(e,l,d);for(let t=0;d&&t<pn;++t){let t=Ie(e,l).filter(e=>!d.has(e));if(!t.length)break;for(let e of t)d.add(e);Pe(e,l,d)}a(`negotiate`),Fe(e,l,d),a(`refine`),Le(e,l,d),a(`untangle`),n.inspect&&n.inspect(e,l);let f=e=>d?e.filter(e=>d.has(l[e.net])):e,p=[],m=Zt(e,l,p),h=l.map(e=>e.drawn);p=f(p),a(`draw`);for(let t=0;t<fn&&p.length;++t){let n=ze(e,l),{price:r,undo:i}=Re(e,l,p,d);if(r>2*W.cross*p.length){i();break}let a=[],o=Zt(e,l,a);if(a=f(a),e.debug){let n=e=>e.map(e=>`${e.kind} ${l[e.net].items[0].link.id} (${e.at.map(e=>e.toFixed(1))})`).join(`, `);e.debug(`check ${t}: faults ${p.length} -> ${a.length}, price ${r.toFixed(1)}: ${n(p)} -> ${n(a)}`)}if(a.length<p.length&&ze(e,l)<=n&&r<=2*W.cross*(p.length-a.length))m=o,p=a,h=l.map(e=>e.drawn);else{i();break}}l.forEach((e,t)=>{e.drawn=h[t]}),a(`check`),m.unrouted=[];for(let e of s)m.routes[e.id]||_n(e,o,m);return n.stats&&n.stats({fails:e.fails,work:e.work,searches:e.searches,freeWork:e.freeWork,tiles:e.tiles,routed:d?d.size:l.length,nets:l.length}),hn(m,Ct(e,l,c))}}function hn(e,t){return Object.defineProperty(e,"memo",{value:t,enumerable:!1})}function gn(e){let t=new Map,n=e=>typeof e==`number`&&Number.isFinite(e);for(let r of e&&e.tables||[])!r||r.id===void 0||!n(r.x)||!n(r.y)||!n(r.width)||!n(r.height)||r.width<0||r.height<0||N(r.shape)<0||r.corner!==void 0&&!n(r.corner)||t.has(r.id)||t.set(r.id,r);let r=(e,t)=>{if(e==null)return t;let n=Array.isArray(e)?e:[e],r=Object.keys(A).filter(e=>n.includes(e));return r.length&&r.length===new Set(n).size?r:null},i=e=>e.includes(`left`)||e.includes(`right`),a=e=>e.includes(`top`)||e.includes(`bottom`),o=e=>{let o=e&&t.get(e.table);return!o||!Array.isArray(o.rows)?null:o.rows.find(t=>{if(!t||t.name!==e.row)return!1;let o=r(t.sides,[`left`,`right`]);return o&&(!i(o)||n(t.y))&&(!a(o)||n(t.x))})||null},s=e=>{let s=e&&t.get(e.table);if(!s)return null;let c=e.row===void 0||e.row===null,l=c?null:o(e);if(!c&&!l)return null;let u=c?Object.keys(A):r(l.sides,[`left`,`right`]),d=r(e.side,u),f=d&&u.filter(e=>d.includes(e));if(!f||!f.length)return null;let p=!c&&i(f),m=!c&&a(f),h=p?n(e.y)?e.y:l.y:s.y,g=m?n(e.x)?e.x:l.x:s.x,_=String(s.id)+(c?`\0*`:`\0.`+String(e.row)),v=!c&&n(l.band)?Math.max(0,l.band):-1;return{...e,table:s.id,row:c?null:e.row,free:c,id:_,sides:f,y:h,x:g,band:v,mx:g,my:h}},c=[],l=new Set;for(let t of e&&e.links||[]){if(!t||t.id===void 0||l.has(t.id))continue;let e=s(t.from),n=s(t.to);e&&n&&(l.add(t.id),c.push({...t,from:e,to:n}))}return{tables:t,links:c}}function _n(e,t,n){n.unrouted.push(e.id);let r=t.get(e.from.table),i=t.get(e.to.table),a=r.x+r.width/2,o=e.from.y,s=i.x-i.width/2,c=e.to.y;n.routes[e.id]=[[`M`,a,o],[`L`,a+2,o],[`C`,a+6,o,s-6,c,s-2,c],[`L`,s,c]],n.lines[e.id]=[[a,o],[a+2,o,0],[s-2,c,0],[s,c]]}var vn=30,yn=150,bn=`
  precision highp float;
  uniform mat4 modelViewProjection;
  attribute vec2 corner;  // -1..1
  attribute vec3 dot;     // x, y, radius (scene units)
  attribute vec4 color;
  varying vec2 vAt;
  varying vec4 vColor;
  void main() {
    vAt = corner;
    vColor = color;
    gl_Position = modelViewProjection * vec4(dot.xy + corner * dot.z, 0.0, 1.0);
  }`,xn=`
  #extension GL_OES_standard_derivatives : enable
  precision mediump float;
  varying vec2 vAt;
  varying vec4 vColor;
  void main() {
    float r = length(vAt);
    float edge = fwidth(r);
    float a = 1.0 - smoothstep(1.0 - edge, 1.0, r);
    if (a <= 0.0) discard;
    gl_FragColor = vec4(vColor.rgb, vColor.a * a);
  }`,Sn={name:`routes`,attach(t,n={}){let i=n.kind||(()=>``),a=n.otherwise===void 0?null:n.otherwise,o=n.dot===void 0?.3:n.dot,s=n.most===void 0?yn:n.most,c=S(),l=mn(),u=null,d=new Map,f=[],p=!0,m=0,h=0,g=!1,_=``,v=0,y=new Map,b=new Set,x=0;return t.onFrame(e=>{(e.positions||e.structure||e.nodes)&&(p=!0,v&&!e.structure&&!e.nodes&&(x=performance.now()+2*v,w()),C())}),t.on(`dragend`,()=>{p=!0,x=0,C()}),E(),{route:()=>E(!0),through:e=>d.has(e)?d.get(e).through:null,junctions:()=>f.slice(),dispose(){g=!0,clearTimeout(m)}};function S(){let e=t.gl,n=null,r=null,i=[],a=0,o=new Float32Array;return t.addLayer({order:-1,under:!0,draw(c){if(!i.length||!(a>0))return;n||s();let l=t.linkShapes(),u=new Map(l.links.map((e,t)=>[e,t]));o.length!==i.length*6*9&&(o=new Float32Array(i.length*6*9));let d=0;i.forEach(e=>{let t=e.links.length?u.get(e.links[0]):void 0,n=t===void 0?255:l.colors[t];[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]].forEach(t=>{o.set([e.x,e.y,a,(n>>>24&255)/255,(n>>>16&255)/255,(n>>>8&255)/255,(n&255)/255,t[0],t[1]],d),d+=9})}),e.disable(e.DEPTH_TEST),e.useProgram(n.id),e.uniformMatrix4fv(n.mvp,!1,c.mvp),e.bindBuffer(e.ARRAY_BUFFER,r),e.bufferData(e.ARRAY_BUFFER,o,e.DYNAMIC_DRAW),[[n.dot,3,0],[n.color,4,3],[n.corner,2,7]].forEach(([t,n,r])=>{e.enableVertexAttribArray(t),e.vertexAttribPointer(t,n,e.FLOAT,!1,36,r*4)}),e.drawArrays(e.TRIANGLES,0,i.length*6),[n.dot,n.color,n.corner].forEach(t=>e.disableVertexAttribArray(t))},dispose(){n&&e.deleteProgram(n.id),r&&e.deleteBuffer(r)}}),{set(e,n){i=e,a=n,t.requestFrame()}};function s(){e.getExtension(`OES_standard_derivatives`);let t=e.createProgram();if([[e.VERTEX_SHADER,bn],[e.FRAGMENT_SHADER,xn]].forEach(([n,r])=>{let i=e.createShader(n);if(e.shaderSource(i,r),e.compileShader(i),!e.getShaderParameter(i,e.COMPILE_STATUS))throw Error(`routeLinks: a dot shader does not compile: `+e.getShaderInfoLog(i));e.attachShader(t,i),e.deleteShader(i)}),e.linkProgram(t),!e.getProgramParameter(t,e.LINK_STATUS))throw Error(`routeLinks: the dot program does not link: `+e.getProgramInfoLog(t));n={id:t,mvp:e.getUniformLocation(t,`modelViewProjection`),dot:e.getAttribLocation(t,`dot`),color:e.getAttribLocation(t,`color`),corner:e.getAttribLocation(t,`corner`)},r=e.createBuffer()}}function C(){m||g||(m=setTimeout(()=>{m=0,p&&!g&&(performance.now()<x?C():E())},Math.max(0,Math.max(h,x)-performance.now())))}function w(){let e=t.layout,n=!1;for(let[t,[r,i]]of y){if(b.has(t))continue;let a=e&&e.getNodePosition(t);a&&a.x===r&&a.y===i||(b.add(t),n=!0)}n&&T(u?u.radius:null)}function T(e){let n={linkPath:e=>b.has(e.fromId)||b.has(e.toId)?a:d.get(e)||a};e!==null&&(n.linkCorner={scene:e}),t.view.setDrawing(n)}function E(e){p=!1;let n=performance.now(),{scene:r,links:i}=D();if(i.length>s){let r=`more than most: `+i.length;if(r===_&&e!==!0)return;_=r,u=null,d=new Map,f=[],b=new Set,v=0,c.set(f,o),T(null),t.emit(`routes`,{ms:performance.now()-n,routed:0,junctions:0,skipped:i.length});return}let a=JSON.stringify(r);if(a===_&&e!==!0)return;_=a;let m=l(r,{previous:u});u=m,d=new Map;let g=new Set(m.unrouted);i.forEach((e,t)=>{let n=g.has(t)?null:m.lines[t];if(n&&n.length>=2){let t=n.length>2?n.slice(1,-1):[[(n[0][0]+n[1][0])/2,(n[0][1]+n[1][1])/2]];d.set(e,{through:t.map(e=>[e[0],-e[1]]),corners:t.map(e=>e.length>2?e[2]:null)})}}),f=(m.junctions||[]).map(e=>({x:e.x,y:-e.y,links:(e.links||[]).map(e=>i[e]).filter(Boolean)})),c.set(f,o),b=new Set,y=new Map(r.tables.map(e=>[e.id,[e.x,-e.y]])),T(m.radius);let x=performance.now()-n;h=performance.now()+2*x,v=x>vn?x:0,t.emit(`routes`,{ms:x,routed:d.size,junctions:f.length,skipped:0})}function D(){let{nodes:n,shapes:a,kinds:o,corners:s}=t.nodeShapes(),c=t.layout,l=new Map;n.forEach((t,n)=>{let i=c&&c.getNodePosition(t.id);if(!i)return;let u=a[2*n],d=a[2*n+1],f=d>0;if(f||(d=u),!(u>0))return;let p=o[n],m=e(p,u/2,d/2,s?s[n]:0);l.set(t.id,{id:t.id,x:i.x,y:-i.y,width:u,height:d,rows:[],shape:r(p,f),corner:m})});let u=[],d=[];return t.graph.forEachLink(e=>{let t=O(e,`from`,l),n=O(e,`to`,l);t&&n&&(d.push({id:u.length,from:t,to:n,kind:String(i(e))}),u.push(e))}),{scene:{tables:[...l.values()],links:d},links:u}}function O(e,n,r){let i=r.get(n===`to`?e.toId:e.fromId);if(!i)return null;let a=t.linkEndShapes(e,n)||[],o={sides:[],band:1/0};for(let e of[`left`,`right`,`top`,`bottom`]){let t=e===`left`||e===`right`,n=a.find(t=>Cn(t,i)===e);if(!n)continue;let r=t?i.y-n.y:i.x+n.x,s=t?`y`:`x`;o[s]!==void 0&&Math.abs(o[s]-r)>1e-6||(o[s]=r,o.sides.push(e),o.band=Math.min(o.band,.5*((t?n.height:n.width)||0)))}return o.sides.length?(o.name=o.sides.join()+` `+[o.y,o.x].map(e=>e===void 0?``:Math.round(e*1e3)).join(` `),i.rows.some(e=>e.name===o.name)||i.rows.push(o),{table:i.id,row:o.name}):{table:i.id}}}};function Cn(e,t){let[n,r]=e.facing&&(e.facing[0]||e.facing[1])?e.facing:[2*e.x/t.width,2*e.y/t.height];return Math.abs(n)>0||Math.abs(r)>0?Math.abs(n)>=Math.abs(r)?n<0?`left`:`right`:r>0?`top`:`bottom`:null}var wn={'"':`"`,"`":"`","[":`]`};function Tn(e){let t=[],n=0,r=e.length;for(;n<r;){let i=e[n];if(i===` `||i===`	`||i===`
`||i===`\r`||i===`\f`)n+=1;else if(i===`-`&&e[n+1]===`-`)n=En(e,n);else if(i===`#`&&(n===0||e[n-1]===`
`))n=En(e,n);else if(i===`/`&&e[n+1]===`*`){let t=e.indexOf(`*/`,n+2);n=t<0?r:t+2}else if(i===`'`){let i=n+1;for(;i<r&&(e[i]!==`'`||e[i+1]===`'`);)i+=e[i]===`'`||e[i]===`\\`?2:1;let a=Math.min(i+1,r);t.push({kind:`string`,text:e.slice(n,a),start:n,end:a}),n=a}else if(i===`$`&&/^\$[A-Za-z_]*\$/.test(e.slice(n,n+64))){let i=e.slice(n,e.indexOf(`$`,n+1)+1),a=e.indexOf(i,n+i.length),o=a<0?r:a+i.length;t.push({kind:`string`,text:i,start:n,end:o}),n=o}else if(wn[i]&&!(i===`[`&&/[\]\d]/.test(e[n+1]||``))){let a=wn[i],o=n+1,s=``;for(;o<r;)if(e[o]===a&&e[o+1]===a)s+=a,o+=2;else{if(e[o]===a)break;s+=e[o],o+=1}let c=Math.min(o+1,r);t.push({kind:`name`,text:s,quoted:!0,start:n,end:c}),n=c}else if(/[A-Za-z_0-9\u0080-￿]/.test(i)){let i=n+1;for(;i<r&&/[A-Za-z_0-9$\u0080-￿]/.test(e[i]);)i+=1;t.push({kind:`name`,text:e.slice(n,i),start:n,end:i}),n=i}else t.push({kind:`mark`,text:i,start:n,end:n+1}),n+=1}return t}function En(e,t){let n=e.indexOf(`
`,t);return n<0?e.length:n+1}var Y=(e,t)=>e&&e.kind===`name`&&!e.quoted&&e.text.toUpperCase()===t,X=(e,t)=>e&&e.kind===`mark`&&e.text===t;function Dn(e){return e?e.kind===`name`?e.text:e.kind===`string`&&e.text[0]===`'`?e.text.slice(1,-1).replace(/''/g,`'`):null:null}var Z=(e,t)=>e===t||e.toLowerCase()===t.toLowerCase();function On(e,t){let n=[],r=[],i=0,a=e=>n.push({tokens:r,start:r[0].start,sql:t.slice(r[0].start,e.end)});for(let t of e)X(t,`(`)&&(i+=1),X(t,`)`)&&(i=Math.max(0,i-1)),X(t,`;`)&&i===0?(r.length&&a(t),r=[]):r.push(t);return r.length&&a(r[r.length-1]),n}function kn(e,t){let n=``;for(let r=0;r<e.length;r++){let i=t.slice(e[r].start,e[r].end).replace(/\s+/g,` `),a=r>0&&e[r-1].end<e[r].start?` `:``;if(n.length+a.length+i.length>80)return(n||i.slice(0,80))+` …`;n+=a+i}return n}function An(e){let t=[],n=[],r=0;for(let i of e)X(i,`(`)&&(r+=1),X(i,`)`)&&--r,X(i,`,`)&&r===0?(t.push(n),n=[]):n.push(i);return n.length&&t.push(n),t}function jn(e){let t=0,n={peek:(n=0)=>e[t+n],next:()=>e[t++],done:()=>t>=e.length,take(...n){return n.every((n,r)=>Y(e[t+r],n))?(t+=n.length,!0):!1},takeMark(n){return X(e[t],n)?(t+=1,!0):!1},rest(){let n=e.slice(t);return t=e.length,n},name(){let n=[];do{let r=Dn(e[t]);if(r===null)break;n.push(r),t+=1}while(X(e[t],`.`)&&(t+=1));return n.length?{name:n[n.length-1],schema:n.length>1?n[n.length-2]:null}:null},list(){if(!X(e[t],`(`))return null;let n=t,r=0;for(;t<e.length;){let n=e[t++];if(X(n,`(`)&&(r+=1),X(n,`)`)&&--r,r===0)break}return An(e.slice(n+1,r===0?t-1:t))},names(){let e=n.list();return e?e.map(e=>Dn(e[0])).filter(Boolean):null}};return n}var Mn=new Set([`NOT`,`NULL`,`DEFAULT`,`PRIMARY`,`REFERENCES`,`UNIQUE`,`CHECK`,`CONSTRAINT`,`COLLATE`,`GENERATED`,`AUTO_INCREMENT`,`AUTOINCREMENT`,`COMMENT`,`ON`,`IDENTITY`,`CHARSET`,`AS`,`ENCODE`,`DISTKEY`,`SORTKEY`,`INVISIBLE`,`VISIBLE`,`STORED`,`VIRTUAL`,`WITHOUT`]),Nn=new Set([`CONSTRAINT`,`PRIMARY`,`FOREIGN`,`UNIQUE`,`CHECK`,`EXCLUDE`,`LIKE`]),Pn=new Set([`KEY`,`INDEX`,`FULLTEXT`,`SPATIAL`]),Fn={fts3:[`content`,`segments`,`segdir`,`docsize`,`stat`],fts4:[`content`,`segments`,`segdir`,`docsize`,`stat`],fts5:[`data`,`idx`,`content`,`docsize`,`config`],rtree:[`node`,`parent`,`rowid`],rtree_i32:[`node`,`parent`,`rowid`],geopoly:[`node`,`parent`,`rowid`]};function In(e){let t=e[0];if(!t||t.kind!==`name`||t.quoted)return!1;let n=t.text.toUpperCase();if(Nn.has(n))return!0;if(n===`PERIOD`)return Y(e[1],`FOR`);if(!Pn.has(n))return!1;let r=1;if((Y(e[r],`KEY`)||Y(e[r],`INDEX`))&&(r+=1),e[r]&&e[r].kind===`name`&&!Y(e[r],`USING`)&&(r+=1),Y(e[r],`USING`))return!0;let i=e[r+1];return X(e[r],`(`)&&!!i&&!/^\d/.test(i.text)&&!Y(i,`MAX`)}function Ln(e){let t=0;for(let n of e)if(X(n,`(`)&&(t+=1),X(n,`)`)&&--t,X(n,`=`)&&t===0)return!0;return!1}function Rn(e){if(typeof e!=`string`)throw Error(`readSchema() takes the text of SQL statements`);let t=[],n=new Map,r=[],i=[],a=[],o=[],s=[],c=[],l=[],u=(e,t)=>(t?t+`.`:``)+e,d=e=>n.get(u(e.name,e.schema))||(e.schema?n.get(e.name):t.find(t=>t.name===e.name))||t.find(t=>Z(t.name,e.name)&&(!e.schema||!t.schema||Z(t.schema,e.schema))),f=e=>{let t=u(e.name,e.schema);return l.some(t=>Z(t.name,e.name))?`the table ${t} is not drawn`:`there is no table ${t} in the text`};for(let t of On(Tn(e),e)){let n=jn(t.tokens),r=(n,r)=>{c.push({at:t.start,text:kn(t.tokens,e),why:n}),r&&l.push(r)};if(n.take(`CREATE`)){if(n.take(`OR`,`REPLACE`),n.take(`GLOBAL`)||n.take(`LOCAL`)||Y(n.peek(),`TEMPORARY`)||Y(n.peek(),`TEMP`)){n.take(`TEMPORARY`)||n.take(`TEMP`),n.take(`UNLOGGED`),n.take(`TABLE`)&&r(`a temporary table`,(n.take(`IF`,`NOT`,`EXISTS`),n.name()));continue}if(n.take(`UNLOGGED`)||n.take(`FOREIGN`),n.take(`VIRTUAL`))n.take(`TABLE`)&&p(n,t,r,!0);else if(n.take(`MATERIALIZED`))n.take(`VIEW`)&&i.push(n.name());else if(n.take(`VIEW`))i.push((n.take(`IF`,`NOT`,`EXISTS`),n.name()));else if(n.take(`TABLE`))p(n,t,r,!1);else{let e=n.take(`UNIQUE`);n.take(`CLUSTERED`)||n.take(`NONCLUSTERED`)||n.take(`FULLTEXT`)||n.take(`SPATIAL`),n.take(`INDEX`)&&_(n,t,e)}}else if(n.take(`ALTER`,`TABLE`)){n.take(`ONLY`)||n.take(`IF`,`EXISTS`),n.take(`ONLY`);let e=n.name();if(!e)continue;let i=An(n.rest());i.some(e=>!e.length||!zn.has(e[0].text.toUpperCase()))&&s.push({ref:e,sql:t.sql});let a=!1;for(let t of i){let n=t.findIndex(e=>Y(e,`ADD`));if(n<0||Y(t[0],`ALTER`))continue;let i=t.slice(n+1);if(In(i)){g(i,e);continue}let o=+!!Y(i[0],`COLUMN`);if(Y(i[o],`IF`)&&Y(i[o+1],`NOT`)&&Y(i[o+2],`EXISTS`)&&(o+=3),i.length<=o)continue;let s=d(e);s?h(s,e,i.slice(o)):a||=(r(f(e)),!0)}}}function p(e,r,i,a){e.take(`IF`,`NOT`,`EXISTS`);let o=e.name();if(!o)return i(`its name could not be read`);if(/^sqlite_/i.test(o.name))return i(`SQLite keeps this table for itself`,o);let s=u(o.name,o.schema);if(n.has(s))return i(`an earlier statement makes a table of this name`);let c={id:s,name:o.name,schema:o.schema,columns:[],partitions:[],shadows:[],virtual:null,parent:null,key:null,create:r.sql,later:[]};if(a){if(!e.take(`USING`)||Dn(e.peek())===null)return i(`the module that makes it could not be read`,o);c.virtual=Dn(e.next()).toLowerCase(),m(c,e.list()||[])}else{e.take(`PARTITION`,`OF`)&&(c.parent=e.name());let t=e.list();if(!t&&!c.parent)return i(Y(e.peek(),`AS`)?`a table made from a query has no columns to show`:`its columns could not be read`,o);for(let e of t||[])In(e)?g(e,o):h(c,o,e);for(;!e.done();)if(e.take(`INHERITS`)){let t=e.list();t&&t[0]&&(c.parent=jn(t[0]).name())}else e.next()}n.set(s,c),t.push(c)}function m(e,t){for(let n of t){if(Ln(n)||Y(n[0],`TOKENIZE`))continue;let t=+!!X(n[0],`+`),r=Dn(n[t]);r!==null&&e.columns.push({name:r,type:Vn(n.slice(t+1)),primary:!1,notNull:!1})}}function h(e,t,n){let i=jn(n),a=Dn(i.next());if(a===null)return;let s=[],c=0;for(;!i.done();){let e=i.peek();if(c===0&&e.kind===`name`&&!e.quoted&&Mn.has(e.text.toUpperCase())||c===0&&Y(e,`CHARACTER`)&&Y(i.peek(1),`SET`))break;X(e,`(`)&&(c+=1),X(e,`)`)&&--c,s.push(i.next())}let l={name:a,type:Vn(s),primary:!1,notNull:!1};for(e.columns.push(l);!i.done();)if(i.take(`PRIMARY`,`KEY`))l.primary=!0,l.notNull=!0;else if(i.take(`NOT`,`NULL`))l.notNull=!0;else if(i.take(`UNIQUE`))o.push({ref:t,columns:[a]});else if(i.take(`REFERENCES`)){let e=i.name();e&&r.push({from:t,to:e,columns:[a],toColumns:i.names(),name:null,at:n[0].start})}else i.next()}function g(e,t){let n=jn(e),i=null;if(n.take(`CONSTRAINT`)&&![`PRIMARY`,`FOREIGN`,`UNIQUE`,`CHECK`].some(e=>Y(n.peek(),e))&&(i=Dn(n.next())),n.take(`PRIMARY`,`KEY`))n.take(`CLUSTERED`)||n.take(`NONCLUSTERED`),a.push({ref:t,columns:n.names()||[]});else if(n.take(`FOREIGN`,`KEY`)){n.peek()&&n.peek().kind===`name`&&n.next();let a=n.names()||[];if(!n.take(`REFERENCES`))return;let o=n.name();o&&a.length&&r.push({from:t,to:o,columns:a,toColumns:n.names(),name:i,at:e[0].start})}else n.take(`UNIQUE`)&&(n.take(`KEY`)||n.take(`INDEX`),n.peek()&&n.peek().kind===`name`&&!Y(n.peek(),`USING`)&&n.next(),n.take(`USING`)&&n.next(),o.push({ref:t,columns:n.names()||[]}))}function _(e,t,n){if(e.take(`CONCURRENTLY`),e.take(`IF`,`NOT`,`EXISTS`),Y(e.peek(),`ON`)||e.name(),!e.take(`ON`))return;e.take(`ONLY`);let r=e.name();if(!r)return;s.push({ref:r,sql:t.sql}),e.take(`USING`)&&e.next();let i=e.names();n&&i&&i.length&&o.push({ref:r,columns:i})}for(let{ref:e,columns:t}of a){let n=d(e);if(!n)continue;let r=t.map(e=>n.columns.find(t=>Z(t.name,e))).filter(Boolean);for(let e of r)e.primary=!0,e.notNull=!0;r.length&&(n.key=r.map(e=>e.name))}let v=e=>e.key||e.columns.filter(e=>e.primary).map(e=>e.name),y=(e,t)=>e.length===t.length&&e.every(e=>t.some(t=>Z(e,t))),b=new Map;for(let{ref:e,columns:t}of o){let n=d(e);n&&t.length&&(b.has(n)||b.set(n,[]),b.get(n).push(t))}function x(e,t){return[v(e),...b.get(e)||[]].some(e=>e.length>0&&y(e,t))}for(let e of t){if(!e.parent)continue;let t=d(e.parent);t&&t!==e&&(t.partitions.push(e.name),e.partOf=t)}for(let e of t){if(e.virtual||e.partOf)continue;let n=t.find(t=>t.virtual&&t.schema===e.schema&&(Fn[t.virtual]||[]).some(n=>Z(e.name,t.name+`_`+n)));n&&(n.shadows.push(e.name),e.shadowOf=n)}let S=e=>e&&(e.partOf||e),C=new Set,w=[],T=({from:e,to:t,columns:n})=>{let r=n.length>1?`(${n.join(`, `)})`:n[0];return`${u(e.name,e.schema)}.${r} → ${u(t.name,t.schema)}`};for(let e of r){let t=d(e.from),n=d(e.to),r=S(t),i=S(n),a=[t,n].find(e=>e&&e.shadowOf);if(!r||!i||a){let t=r?i?`${a.name} keeps the data of the virtual table ${a.shadowOf.name}`:f(e.to):f(e.from);c.push({at:e.at,text:T(e),why:t});continue}let o=e=>t.columns.find(t=>Z(t.name,e))||r.columns.find(t=>Z(t.name,e)),s=e.columns.map(e=>(o(e)||{name:e}).name),l=e.toColumns;(!l||!l.length)&&(l=v(i)),l.length||(l=s),l=l.map(e=>(i.columns.find(t=>Z(t.name,e))||{name:e}).name);let u=[r.id,s.join(),i.id,l.join()].join(`|`);if(C.has(u))continue;C.add(u);let p=x(t,s)||t!==r&&x(r,s),m=s.some(e=>{let t=o(e);return!!t&&!t.notNull});w.push({from:r.id,to:i.id,columns:s,toColumns:l,name:e.name,one:p,optional:m})}for(let{ref:e,sql:t}of s){let n=d(e);n&&n.later.push(t)}let E=t.filter(e=>!e.partOf&&!e.shadowOf).map(e=>({id:e.id,name:e.name,schema:e.schema,columns:e.columns,partitions:e.partitions,shadows:e.shadows,virtual:e.virtual,sql:[e.create,...e.later].join(`
`)})),D=c.sort((e,t)=>e.at-t.at).map(({text:e,why:t})=>({text:e,why:t}));if(!E.length)throw Error(D.length?`There is no table to draw in this text (${D[0].text}: ${D[0].why})`:`There is no CREATE TABLE statement in this text`);if(new Set(E.map(e=>e.schema||``)).size===1){let e=new Map(E.map(e=>[e.id,e.name]));for(let t of E)t.id=e.get(t.id);for(let t of w)t.from=e.get(t.from),t.to=e.get(t.to)}return{tables:E,references:w,views:i.filter(Boolean).map(e=>e.name),notDrawn:D}}var zn=new Set([`OWNER`,`SET`,`RESET`,`ENABLE`,`DISABLE`,`REPLICA`,`CLUSTER`,`FORCE`,`NO`]),Bn=[[/^character varying/,`varchar`],[/^character\b/,`char`],[/^timestamp\s*(\(\d+\))?\s+without time zone/,`timestamp$1`],[/^timestamp\s*(\(\d+\))?\s+with time zone/,`timestamptz$1`],[/^time\s*(\(\d+\))?\s+without time zone/,`time$1`],[/^time\s*(\(\d+\))?\s+with time zone/,`timetz$1`],[/^double precision/,`double`],[/^(enum|set)\s*\(.*\)$/,`$1`]];function Vn(e){let t=``;for(let n of e){let e=n.kind===`name`&&!n.quoted?n.text.toLowerCase():n.text,r=n.kind===`mark`||/[(.[]$/.test(t)||t===``;t+=(r?``:` `)+e}t=t.replace(/\s*,\s*/g,`,`).replace(/^[a-z_]+\./,``);for(let[e,n]of Bn)t=t.replace(e,n);return t}var Hn=`#1f2328`,Un=`#59636e`,Wn=`#ffffff`,Gn=`system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`,Kn=1,qn=1.15,Jn=.9,Yn=1.8,Xn=2,Zn=12,Qn=18,$n={size:Kn,font:Gn,weight:400,color:Hn},er={...$n,weight:600},tr={size:Kn*.9,font:Gn,weight:400,color:Un},nr={size:qn,font:Gn,weight:700,color:Hn},rr={...nr,weight:400,color:Un},ir={...tr,weight:`italic 400`},ar=(e,t)=>e.length>t?e.slice(0,t-1)+`…`:e;function or(e){let{name:t,schema:n,columns:r,partitions:i,joined:a,qualified:o,virtual:s}=e.data,c=r.map(e=>ar(e.type,Qn)),l=[];s&&l.push(`${s} virtual table`),i.length&&l.push(`${i.length} ${i.length===1?`partition`:`partitions`}`);let u=Math.max(Zn,...l.map(e=>Jn*2+h(e,ir)[0]),Jn*2+h(t,nr)[0]+(o&&n?h(n+`.`,rr)[0]:0),...r.map((e,t)=>Jn*2+h(e.name,e.primary?er:$n)[0]+Xn+h(c[t],tr)[0])),d=m(`rect`,{size:[u,Yn*1.25],color:0}),f=o&&n?b(`right`,[_(n+`.`,rr),_(t,nr)],{align:`baseline`}):_(t,nr);p(f,d,`inside-left`,{gap:Jn});let g=[d,m(`rect`,{size:[u,.08],color:Hn}),...r.map((e,t)=>{let n=m(`rect`,{size:[u,Yn],color:0}),r=_(e.name,e.primary?er:$n);if(p(r,n,`inside-left`,{gap:Jn}),e.primary&&p(m(`rect`,{size:[h(e.name,er)[0],.07],color:Hn,fadeWith:r}),r,`baseline`,{anchor:`top`,offset:[0,-.18]}),p(_(c[t],tr),n,`inside-right`,{gap:Jn}),a.has(e.name))for(let t of[`left`,`right`])p(m(`rect`,{size:[0,1.2000000000000002],color:0,end:e.name}),n,t,{anchor:`center`});return n})];for(let e of l){let t=m(`rect`,{size:[u,Yn],color:0});p(_(e,ir),t,`inside-left`,{gap:Jn}),g.push(t)}let v=m(`box`,{color:Wn,corner:.3,stroke:{width:.1,color:Hn}});return y(v,b(`down`,g),[0,.2])}var sr={width:.12,color:Hn},cr=(e,t)=>({mark:m(`rect`,{size:[.12,1.2],color:Hn}),at:e,offset:[t,0],turn:!0}),lr=(e,t)=>({mark:m(`disc`,{size:.75,color:Wn,stroke:sr}),at:e,offset:[t,0],turn:!0});function ur(e){let{one:t,optional:n}=e.data;return[t?cr(0,.6):{mark:m(`diamond`,{size:[1.6,1.2],color:0,stroke:sr,sweep:[0,180]}),at:0,turn:!0},cr(1,-.6),n?lr(1,-1.35):cr(1,-1)]}var dr=`--
-- PostgreSQL database dump
--

SET client_encoding = 'UTF8';
SET standard_conforming_strings = off;
SET check_function_bodies = false;
SET client_min_messages = warning;
SET escape_string_warning = off;

--
-- Name: SCHEMA public; Type: COMMENT; Schema: -; Owner: postgres
--

COMMENT ON SCHEMA public IS 'Standard public schema';


--
-- Name: plpgsql; Type: PROCEDURAL LANGUAGE; Schema: -; Owner: postgres
--

CREATE OR REPLACE PROCEDURAL LANGUAGE plpgsql;


ALTER PROCEDURAL LANGUAGE plpgsql OWNER TO postgres;

SET search_path = public, pg_catalog;

--
-- Name: actor_actor_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE actor_actor_id_seq
    INCREMENT BY 1
    NO MAXVALUE
    NO MINVALUE
    CACHE 1;


ALTER TABLE public.actor_actor_id_seq OWNER TO postgres;

SET default_tablespace = '';

SET default_with_oids = false;

--
-- Name: actor; Type: TABLE; Schema: public; Owner: postgres; Tablespace: 
--

CREATE TABLE actor (
    actor_id integer DEFAULT nextval('actor_actor_id_seq'::regclass) NOT NULL,
    first_name character varying(45) NOT NULL,
    last_name character varying(45) NOT NULL,
    last_update timestamp without time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.actor OWNER TO postgres;

--
-- Name: mpaa_rating; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE mpaa_rating AS ENUM (
    'G',
    'PG',
    'PG-13',
    'R',
    'NC-17'
);


ALTER TYPE public.mpaa_rating OWNER TO postgres;

--
-- Name: year; Type: DOMAIN; Schema: public; Owner: postgres
--

CREATE DOMAIN year AS integer
	CONSTRAINT year_check CHECK (((VALUE >= 1901) AND (VALUE <= 2155)));


ALTER DOMAIN public.year OWNER TO postgres;

--
-- Name: _group_concat(text, text); Type: FUNCTION; Schema: public; Owner: postgres
--

CREATE FUNCTION _group_concat(text, text) RETURNS text
    AS $_$
SELECT CASE
  WHEN $2 IS NULL THEN $1
  WHEN $1 IS NULL THEN $2
  ELSE $1 || ', ' || $2
END
$_$
    LANGUAGE sql IMMUTABLE;


ALTER FUNCTION public._group_concat(text, text) OWNER TO postgres;

--
-- Name: group_concat(text); Type: AGGREGATE; Schema: public; Owner: postgres
--

CREATE AGGREGATE group_concat(text) (
    SFUNC = _group_concat,
    STYPE = text
);


ALTER AGGREGATE public.group_concat(text) OWNER TO postgres;

--
-- Name: category_category_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE category_category_id_seq
    INCREMENT BY 1
    NO MAXVALUE
    NO MINVALUE
    CACHE 1;


ALTER TABLE public.category_category_id_seq OWNER TO postgres;

--
-- Name: category; Type: TABLE; Schema: public; Owner: postgres; Tablespace: 
--

CREATE TABLE category (
    category_id integer DEFAULT nextval('category_category_id_seq'::regclass) NOT NULL,
    name character varying(25) NOT NULL,
    last_update timestamp without time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.category OWNER TO postgres;

--
-- Name: film_film_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE film_film_id_seq
    INCREMENT BY 1
    NO MAXVALUE
    NO MINVALUE
    CACHE 1;


ALTER TABLE public.film_film_id_seq OWNER TO postgres;

--
-- Name: film; Type: TABLE; Schema: public; Owner: postgres; Tablespace: 
--

CREATE TABLE film (
    film_id integer DEFAULT nextval('film_film_id_seq'::regclass) NOT NULL,
    title character varying(255) NOT NULL,
    description text,
    release_year year,
    language_id integer NOT NULL,
    original_language_id integer,
    rental_duration smallint DEFAULT 3 NOT NULL,
    rental_rate numeric(4,2) DEFAULT 4.99 NOT NULL,
    length smallint,
    replacement_cost numeric(5,2) DEFAULT 19.99 NOT NULL,
    rating mpaa_rating DEFAULT 'G'::mpaa_rating,
    last_update timestamp without time zone DEFAULT now() NOT NULL,
    special_features text[],
    fulltext tsvector NOT NULL
);


ALTER TABLE public.film OWNER TO postgres;

--
-- Name: film_actor; Type: TABLE; Schema: public; Owner: postgres; Tablespace: 
--

CREATE TABLE film_actor (
    actor_id integer NOT NULL,
    film_id integer NOT NULL,
    last_update timestamp without time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.film_actor OWNER TO postgres;

--
-- Name: film_category; Type: TABLE; Schema: public; Owner: postgres; Tablespace: 
--

CREATE TABLE film_category (
    film_id integer NOT NULL,
    category_id integer NOT NULL,
    last_update timestamp without time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.film_category OWNER TO postgres;

--
-- Name: actor_info; Type: VIEW; Schema: public; Owner: postgres
--

CREATE VIEW actor_info AS
    SELECT a.actor_id, a.first_name, a.last_name, group_concat(DISTINCT (((c.name)::text || ': '::text) || (SELECT group_concat((f.title)::text) AS group_concat FROM ((film f JOIN film_category fc ON ((f.film_id = fc.film_id))) JOIN film_actor fa ON ((f.film_id = fa.film_id))) WHERE ((fc.category_id = c.category_id) AND (fa.actor_id = a.actor_id)) GROUP BY fa.actor_id))) AS film_info FROM (((actor a LEFT JOIN film_actor fa ON ((a.actor_id = fa.actor_id))) LEFT JOIN film_category fc ON ((fa.film_id = fc.film_id))) LEFT JOIN category c ON ((fc.category_id = c.category_id))) GROUP BY a.actor_id, a.first_name, a.last_name;


ALTER TABLE public.actor_info OWNER TO postgres;

--
-- Name: address_address_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE address_address_id_seq
    INCREMENT BY 1
    NO MAXVALUE
    NO MINVALUE
    CACHE 1;


ALTER TABLE public.address_address_id_seq OWNER TO postgres;

--
-- Name: address; Type: TABLE; Schema: public; Owner: postgres; Tablespace: 
--

CREATE TABLE address (
    address_id integer DEFAULT nextval('address_address_id_seq'::regclass) NOT NULL,
    address character varying(50) NOT NULL,
    address2 character varying(50),
    district character varying(20) NOT NULL,
    city_id integer NOT NULL,
    postal_code character varying(10),
    phone character varying(20) NOT NULL,
    last_update timestamp without time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.address OWNER TO postgres;

--
-- Name: city_city_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE city_city_id_seq
    INCREMENT BY 1
    NO MAXVALUE
    NO MINVALUE
    CACHE 1;


ALTER TABLE public.city_city_id_seq OWNER TO postgres;

--
-- Name: city; Type: TABLE; Schema: public; Owner: postgres; Tablespace: 
--

CREATE TABLE city (
    city_id integer DEFAULT nextval('city_city_id_seq'::regclass) NOT NULL,
    city character varying(50) NOT NULL,
    country_id integer NOT NULL,
    last_update timestamp without time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.city OWNER TO postgres;

--
-- Name: country_country_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE country_country_id_seq
    INCREMENT BY 1
    NO MAXVALUE
    NO MINVALUE
    CACHE 1;


ALTER TABLE public.country_country_id_seq OWNER TO postgres;

--
-- Name: country; Type: TABLE; Schema: public; Owner: postgres; Tablespace: 
--

CREATE TABLE country (
    country_id integer DEFAULT nextval('country_country_id_seq'::regclass) NOT NULL,
    country character varying(50) NOT NULL,
    last_update timestamp without time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.country OWNER TO postgres;

--
-- Name: customer_customer_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE customer_customer_id_seq
    INCREMENT BY 1
    NO MAXVALUE
    NO MINVALUE
    CACHE 1;


ALTER TABLE public.customer_customer_id_seq OWNER TO postgres;

--
-- Name: customer; Type: TABLE; Schema: public; Owner: postgres; Tablespace: 
--

CREATE TABLE customer (
    customer_id integer DEFAULT nextval('customer_customer_id_seq'::regclass) NOT NULL,
    store_id integer NOT NULL,
    first_name character varying(45) NOT NULL,
    last_name character varying(45) NOT NULL,
    email character varying(50),
    address_id integer NOT NULL,
    activebool boolean DEFAULT true NOT NULL,
    create_date date DEFAULT ('now'::text)::date NOT NULL,
    last_update timestamp without time zone DEFAULT now(),
    active integer
);


ALTER TABLE public.customer OWNER TO postgres;

--
-- Name: customer_list; Type: VIEW; Schema: public; Owner: postgres
--

CREATE VIEW customer_list AS
    SELECT cu.customer_id AS id, (((cu.first_name)::text || ' '::text) || (cu.last_name)::text) AS name, a.address, a.postal_code AS "zip code", a.phone, city.city, country.country, CASE WHEN cu.activebool THEN 'active'::text ELSE ''::text END AS notes, cu.store_id AS sid FROM (((customer cu JOIN address a ON ((cu.address_id = a.address_id))) JOIN city ON ((a.city_id = city.city_id))) JOIN country ON ((city.country_id = country.country_id)));


ALTER TABLE public.customer_list OWNER TO postgres;

--
-- Name: film_list; Type: VIEW; Schema: public; Owner: postgres
--

CREATE VIEW film_list AS
    SELECT film.film_id AS fid, film.title, film.description, category.name AS category, film.rental_rate AS price, film.length, film.rating, group_concat((((actor.first_name)::text || ' '::text) || (actor.last_name)::text)) AS actors FROM ((((category LEFT JOIN film_category ON ((category.category_id = film_category.category_id))) LEFT JOIN film ON ((film_category.film_id = film.film_id))) JOIN film_actor ON ((film.film_id = film_actor.film_id))) JOIN actor ON ((film_actor.actor_id = actor.actor_id))) GROUP BY film.film_id, film.title, film.description, category.name, film.rental_rate, film.length, film.rating;


ALTER TABLE public.film_list OWNER TO postgres;

--
-- Name: inventory_inventory_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE inventory_inventory_id_seq
    INCREMENT BY 1
    NO MAXVALUE
    NO MINVALUE
    CACHE 1;


ALTER TABLE public.inventory_inventory_id_seq OWNER TO postgres;

--
-- Name: inventory; Type: TABLE; Schema: public; Owner: postgres; Tablespace: 
--

CREATE TABLE inventory (
    inventory_id integer DEFAULT nextval('inventory_inventory_id_seq'::regclass) NOT NULL,
    film_id integer NOT NULL,
    store_id integer NOT NULL,
    last_update timestamp without time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.inventory OWNER TO postgres;

--
-- Name: language_language_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE language_language_id_seq
    INCREMENT BY 1
    NO MAXVALUE
    NO MINVALUE
    CACHE 1;


ALTER TABLE public.language_language_id_seq OWNER TO postgres;

--
-- Name: language; Type: TABLE; Schema: public; Owner: postgres; Tablespace: 
--

CREATE TABLE language (
    language_id integer DEFAULT nextval('language_language_id_seq'::regclass) NOT NULL,
    name character(20) NOT NULL,
    last_update timestamp without time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.language OWNER TO postgres;

--
-- Name: nicer_but_slower_film_list; Type: VIEW; Schema: public; Owner: postgres
--

CREATE VIEW nicer_but_slower_film_list AS
    SELECT film.film_id AS fid, film.title, film.description, category.name AS category, film.rental_rate AS price, film.length, film.rating, group_concat((((upper("substring"((actor.first_name)::text, 1, 1)) || lower("substring"((actor.first_name)::text, 2))) || upper("substring"((actor.last_name)::text, 1, 1))) || lower("substring"((actor.last_name)::text, 2)))) AS actors FROM ((((category LEFT JOIN film_category ON ((category.category_id = film_category.category_id))) LEFT JOIN film ON ((film_category.film_id = film.film_id))) JOIN film_actor ON ((film.film_id = film_actor.film_id))) JOIN actor ON ((film_actor.actor_id = actor.actor_id))) GROUP BY film.film_id, film.title, film.description, category.name, film.rental_rate, film.length, film.rating;


ALTER TABLE public.nicer_but_slower_film_list OWNER TO postgres;

--
-- Name: payment_payment_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE payment_payment_id_seq
    INCREMENT BY 1
    NO MAXVALUE
    NO MINVALUE
    CACHE 1;


ALTER TABLE public.payment_payment_id_seq OWNER TO postgres;

--
-- Name: payment; Type: TABLE; Schema: public; Owner: postgres; Tablespace: 
--

CREATE TABLE payment (
    payment_id integer DEFAULT nextval('payment_payment_id_seq'::regclass) NOT NULL,
    customer_id integer NOT NULL,
    staff_id integer NOT NULL,
    rental_id integer NOT NULL,
    amount numeric(5,2) NOT NULL,
    payment_date timestamp without time zone NOT NULL
);


ALTER TABLE public.payment OWNER TO postgres;

--
-- Name: payment_p2007_01; Type: TABLE; Schema: public; Owner: postgres; Tablespace: 
--

CREATE TABLE payment_p2007_01 (CONSTRAINT payment_p2007_01_payment_date_check CHECK (((payment_date >= '2007-01-01 00:00:00'::timestamp without time zone) AND (payment_date < '2007-02-01 00:00:00'::timestamp without time zone)))
)
INHERITS (payment);


ALTER TABLE public.payment_p2007_01 OWNER TO postgres;

--
-- Name: payment_p2007_02; Type: TABLE; Schema: public; Owner: postgres; Tablespace: 
--

CREATE TABLE payment_p2007_02 (CONSTRAINT payment_p2007_02_payment_date_check CHECK (((payment_date >= '2007-02-01 00:00:00'::timestamp without time zone) AND (payment_date < '2007-03-01 00:00:00'::timestamp without time zone)))
)
INHERITS (payment);


ALTER TABLE public.payment_p2007_02 OWNER TO postgres;

--
-- Name: payment_p2007_03; Type: TABLE; Schema: public; Owner: postgres; Tablespace: 
--

CREATE TABLE payment_p2007_03 (CONSTRAINT payment_p2007_03_payment_date_check CHECK (((payment_date >= '2007-03-01 00:00:00'::timestamp without time zone) AND (payment_date < '2007-04-01 00:00:00'::timestamp without time zone)))
)
INHERITS (payment);


ALTER TABLE public.payment_p2007_03 OWNER TO postgres;

--
-- Name: payment_p2007_04; Type: TABLE; Schema: public; Owner: postgres; Tablespace: 
--

CREATE TABLE payment_p2007_04 (CONSTRAINT payment_p2007_04_payment_date_check CHECK (((payment_date >= '2007-04-01 00:00:00'::timestamp without time zone) AND (payment_date < '2007-05-01 00:00:00'::timestamp without time zone)))
)
INHERITS (payment);


ALTER TABLE public.payment_p2007_04 OWNER TO postgres;

--
-- Name: payment_p2007_05; Type: TABLE; Schema: public; Owner: postgres; Tablespace: 
--

CREATE TABLE payment_p2007_05 (CONSTRAINT payment_p2007_05_payment_date_check CHECK (((payment_date >= '2007-05-01 00:00:00'::timestamp without time zone) AND (payment_date < '2007-06-01 00:00:00'::timestamp without time zone)))
)
INHERITS (payment);


ALTER TABLE public.payment_p2007_05 OWNER TO postgres;

--
-- Name: payment_p2007_06; Type: TABLE; Schema: public; Owner: postgres; Tablespace: 
--

CREATE TABLE payment_p2007_06 (CONSTRAINT payment_p2007_06_payment_date_check CHECK (((payment_date >= '2007-06-01 00:00:00'::timestamp without time zone) AND (payment_date < '2007-07-01 00:00:00'::timestamp without time zone)))
)
INHERITS (payment);


ALTER TABLE public.payment_p2007_06 OWNER TO postgres;

--
-- Name: rental_rental_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE rental_rental_id_seq
    INCREMENT BY 1
    NO MAXVALUE
    NO MINVALUE
    CACHE 1;


ALTER TABLE public.rental_rental_id_seq OWNER TO postgres;

--
-- Name: rental; Type: TABLE; Schema: public; Owner: postgres; Tablespace: 
--

CREATE TABLE rental (
    rental_id integer DEFAULT nextval('rental_rental_id_seq'::regclass) NOT NULL,
    rental_date timestamp without time zone NOT NULL,
    inventory_id integer NOT NULL,
    customer_id integer NOT NULL,
    return_date timestamp without time zone,
    staff_id integer NOT NULL,
    last_update timestamp without time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.rental OWNER TO postgres;

--
-- Name: sales_by_film_category; Type: VIEW; Schema: public; Owner: postgres
--

CREATE VIEW sales_by_film_category AS
    SELECT c.name AS category, sum(p.amount) AS total_sales FROM (((((payment p JOIN rental r ON ((p.rental_id = r.rental_id))) JOIN inventory i ON ((r.inventory_id = i.inventory_id))) JOIN film f ON ((i.film_id = f.film_id))) JOIN film_category fc ON ((f.film_id = fc.film_id))) JOIN category c ON ((fc.category_id = c.category_id))) GROUP BY c.name ORDER BY sum(p.amount) DESC;


ALTER TABLE public.sales_by_film_category OWNER TO postgres;

--
-- Name: staff_staff_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE staff_staff_id_seq
    INCREMENT BY 1
    NO MAXVALUE
    NO MINVALUE
    CACHE 1;


ALTER TABLE public.staff_staff_id_seq OWNER TO postgres;

--
-- Name: staff; Type: TABLE; Schema: public; Owner: postgres; Tablespace: 
--

CREATE TABLE staff (
    staff_id integer DEFAULT nextval('staff_staff_id_seq'::regclass) NOT NULL,
    first_name character varying(45) NOT NULL,
    last_name character varying(45) NOT NULL,
    address_id integer NOT NULL,
    email character varying(50),
    store_id integer NOT NULL,
    active boolean DEFAULT true NOT NULL,
    username character varying(16) NOT NULL,
    password character varying(40),
    last_update timestamp without time zone DEFAULT now() NOT NULL,
    picture bytea
);


ALTER TABLE public.staff OWNER TO postgres;

--
-- Name: store_store_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE store_store_id_seq
    INCREMENT BY 1
    NO MAXVALUE
    NO MINVALUE
    CACHE 1;


ALTER TABLE public.store_store_id_seq OWNER TO postgres;

--
-- Name: store; Type: TABLE; Schema: public; Owner: postgres; Tablespace: 
--

CREATE TABLE store (
    store_id integer DEFAULT nextval('store_store_id_seq'::regclass) NOT NULL,
    manager_staff_id integer NOT NULL,
    address_id integer NOT NULL,
    last_update timestamp without time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.store OWNER TO postgres;

--
-- Name: sales_by_store; Type: VIEW; Schema: public; Owner: postgres
--

CREATE VIEW sales_by_store AS
    SELECT (((c.city)::text || ','::text) || (cy.country)::text) AS store, (((m.first_name)::text || ' '::text) || (m.last_name)::text) AS manager, sum(p.amount) AS total_sales FROM (((((((payment p JOIN rental r ON ((p.rental_id = r.rental_id))) JOIN inventory i ON ((r.inventory_id = i.inventory_id))) JOIN store s ON ((i.store_id = s.store_id))) JOIN address a ON ((s.address_id = a.address_id))) JOIN city c ON ((a.city_id = c.city_id))) JOIN country cy ON ((c.country_id = cy.country_id))) JOIN staff m ON ((s.manager_staff_id = m.staff_id))) GROUP BY cy.country, c.city, s.store_id, m.first_name, m.last_name ORDER BY cy.country, c.city;


ALTER TABLE public.sales_by_store OWNER TO postgres;

--
-- Name: staff_list; Type: VIEW; Schema: public; Owner: postgres
--

CREATE VIEW staff_list AS
    SELECT s.staff_id AS id, (((s.first_name)::text || ' '::text) || (s.last_name)::text) AS name, a.address, a.postal_code AS "zip code", a.phone, city.city, country.country, s.store_id AS sid FROM (((staff s JOIN address a ON ((s.address_id = a.address_id))) JOIN city ON ((a.city_id = city.city_id))) JOIN country ON ((city.country_id = country.country_id)));


ALTER TABLE public.staff_list OWNER TO postgres;

--
-- Name: film_in_stock(integer, integer); Type: FUNCTION; Schema: public; Owner: postgres
--

CREATE FUNCTION film_in_stock(p_film_id integer, p_store_id integer, OUT p_film_count integer) RETURNS SETOF integer
    AS $_$
     SELECT inventory_id
     FROM inventory
     WHERE film_id = $1
     AND store_id = $2
     AND inventory_in_stock(inventory_id);
$_$
    LANGUAGE sql;


ALTER FUNCTION public.film_in_stock(p_film_id integer, p_store_id integer, OUT p_film_count integer) OWNER TO postgres;

--
-- Name: film_not_in_stock(integer, integer); Type: FUNCTION; Schema: public; Owner: postgres
--

CREATE FUNCTION film_not_in_stock(p_film_id integer, p_store_id integer, OUT p_film_count integer) RETURNS SETOF integer
    AS $_$
    SELECT inventory_id
    FROM inventory
    WHERE film_id = $1
    AND store_id = $2
    AND NOT inventory_in_stock(inventory_id);
$_$
    LANGUAGE sql;


ALTER FUNCTION public.film_not_in_stock(p_film_id integer, p_store_id integer, OUT p_film_count integer) OWNER TO postgres;

--
-- Name: get_customer_balance(integer, timestamp without time zone); Type: FUNCTION; Schema: public; Owner: postgres
--

CREATE FUNCTION get_customer_balance(p_customer_id integer, p_effective_date timestamp without time zone) RETURNS numeric
    AS $$
       --#OK, WE NEED TO CALCULATE THE CURRENT BALANCE GIVEN A CUSTOMER_ID AND A DATE
       --#THAT WE WANT THE BALANCE TO BE EFFECTIVE FOR. THE BALANCE IS:
       --#   1) RENTAL FEES FOR ALL PREVIOUS RENTALS
       --#   2) ONE DOLLAR FOR EVERY DAY THE PREVIOUS RENTALS ARE OVERDUE
       --#   3) IF A FILM IS MORE THAN RENTAL_DURATION * 2 OVERDUE, CHARGE THE REPLACEMENT_COST
       --#   4) SUBTRACT ALL PAYMENTS MADE BEFORE THE DATE SPECIFIED
DECLARE
    v_rentfees DECIMAL(5,2); --#FEES PAID TO RENT THE VIDEOS INITIALLY
    v_overfees INTEGER;      --#LATE FEES FOR PRIOR RENTALS
    v_payments DECIMAL(5,2); --#SUM OF PAYMENTS MADE PREVIOUSLY
BEGIN
    SELECT COALESCE(SUM(film.rental_rate),0) INTO v_rentfees
    FROM film, inventory, rental
    WHERE film.film_id = inventory.film_id
      AND inventory.inventory_id = rental.inventory_id
      AND rental.rental_date <= p_effective_date
      AND rental.customer_id = p_customer_id;

    SELECT COALESCE(SUM(IF((rental.return_date - rental.rental_date) > (film.rental_duration * '1 day'::interval),
        ((rental.return_date - rental.rental_date) - (film.rental_duration * '1 day'::interval)),0)),0) INTO v_overfees
    FROM rental, inventory, film
    WHERE film.film_id = inventory.film_id
      AND inventory.inventory_id = rental.inventory_id
      AND rental.rental_date <= p_effective_date
      AND rental.customer_id = p_customer_id;

    SELECT COALESCE(SUM(payment.amount),0) INTO v_payments
    FROM payment
    WHERE payment.payment_date <= p_effective_date
    AND payment.customer_id = p_customer_id;

    RETURN v_rentfees + v_overfees - v_payments;
END
$$
    LANGUAGE plpgsql;


ALTER FUNCTION public.get_customer_balance(p_customer_id integer, p_effective_date timestamp without time zone) OWNER TO postgres;

--
-- Name: inventory_held_by_customer(integer); Type: FUNCTION; Schema: public; Owner: postgres
--

CREATE FUNCTION inventory_held_by_customer(p_inventory_id integer) RETURNS integer
    AS $$
DECLARE
    v_customer_id INTEGER;
BEGIN

  SELECT customer_id INTO v_customer_id
  FROM rental
  WHERE return_date IS NULL
  AND inventory_id = p_inventory_id;

  RETURN v_customer_id;
END $$
    LANGUAGE plpgsql;


ALTER FUNCTION public.inventory_held_by_customer(p_inventory_id integer) OWNER TO postgres;

--
-- Name: inventory_in_stock(integer); Type: FUNCTION; Schema: public; Owner: postgres
--

CREATE FUNCTION inventory_in_stock(p_inventory_id integer) RETURNS boolean
    AS $$
DECLARE
    v_rentals INTEGER;
    v_out     INTEGER;
BEGIN
    -- AN ITEM IS IN-STOCK IF THERE ARE EITHER NO ROWS IN THE rental TABLE
    -- FOR THE ITEM OR ALL ROWS HAVE return_date POPULATED

    SELECT count(*) INTO v_rentals
    FROM rental
    WHERE inventory_id = p_inventory_id;

    IF v_rentals = 0 THEN
      RETURN TRUE;
    END IF;

    SELECT COUNT(rental_id) INTO v_out
    FROM inventory LEFT JOIN rental USING(inventory_id)
    WHERE inventory.inventory_id = p_inventory_id
    AND rental.return_date IS NULL;

    IF v_out > 0 THEN
      RETURN FALSE;
    ELSE
      RETURN TRUE;
    END IF;
END $$
    LANGUAGE plpgsql;


ALTER FUNCTION public.inventory_in_stock(p_inventory_id integer) OWNER TO postgres;

--
-- Name: last_day(timestamp without time zone); Type: FUNCTION; Schema: public; Owner: postgres
--

CREATE FUNCTION last_day(timestamp without time zone) RETURNS date
    AS $_$
  SELECT CASE
    WHEN EXTRACT(MONTH FROM $1) = 12 THEN
      (((EXTRACT(YEAR FROM $1) + 1) operator(pg_catalog.||) '-01-01')::date - INTERVAL '1 day')::date
    ELSE
      ((EXTRACT(YEAR FROM $1) operator(pg_catalog.||) '-' operator(pg_catalog.||) (EXTRACT(MONTH FROM $1) + 1) operator(pg_catalog.||) '-01')::date - INTERVAL '1 day')::date
    END
$_$
    LANGUAGE sql IMMUTABLE STRICT;


ALTER FUNCTION public.last_day(timestamp without time zone) OWNER TO postgres;

--
-- Name: last_updated(); Type: FUNCTION; Schema: public; Owner: postgres
--

CREATE FUNCTION last_updated() RETURNS trigger
    AS $$
BEGIN
    NEW.last_update = CURRENT_TIMESTAMP;
    RETURN NEW;
END $$
    LANGUAGE plpgsql;


ALTER FUNCTION public.last_updated() OWNER TO postgres;

--
-- Name: rewards_report(integer, numeric); Type: FUNCTION; Schema: public; Owner: postgres
--

CREATE FUNCTION rewards_report(min_monthly_purchases integer, min_dollar_amount_purchased numeric) RETURNS SETOF customer
    AS $_$
DECLARE
    last_month_start DATE;
    last_month_end DATE;
rr RECORD;
tmpSQL TEXT;
BEGIN

    /* Some sanity checks... */
    IF min_monthly_purchases = 0 THEN
        RAISE EXCEPTION 'Minimum monthly purchases parameter must be > 0';
    END IF;
    IF min_dollar_amount_purchased = 0.00 THEN
        RAISE EXCEPTION 'Minimum monthly dollar amount purchased parameter must be > $0.00';
    END IF;

    last_month_start := CURRENT_DATE - '3 month'::interval;
    last_month_start := to_date((extract(YEAR FROM last_month_start) || '-' || extract(MONTH FROM last_month_start) || '-01'),'YYYY-MM-DD');
    last_month_end := LAST_DAY(last_month_start);

    /*
    Create a temporary storage area for Customer IDs.
    */
    CREATE TEMPORARY TABLE tmpCustomer (customer_id INTEGER NOT NULL PRIMARY KEY);

    /*
    Find all customers meeting the monthly purchase requirements
    */

    tmpSQL := 'INSERT INTO tmpCustomer (customer_id)
        SELECT p.customer_id
        FROM payment AS p
        WHERE DATE(p.payment_date) BETWEEN '||quote_literal(last_month_start) ||' AND '|| quote_literal(last_month_end) || '
        GROUP BY customer_id
        HAVING SUM(p.amount) > '|| min_dollar_amount_purchased || '
        AND COUNT(customer_id) > ' ||min_monthly_purchases ;

    EXECUTE tmpSQL;

    /*
    Output ALL customer information of matching rewardees.
    Customize output as needed.
    */
    FOR rr IN EXECUTE 'SELECT c.* FROM tmpCustomer AS t INNER JOIN customer AS c ON t.customer_id = c.customer_id' LOOP
        RETURN NEXT rr;
    END LOOP;

    /* Clean up */
    tmpSQL := 'DROP TABLE tmpCustomer';
    EXECUTE tmpSQL;

RETURN;
END
$_$
    LANGUAGE plpgsql SECURITY DEFINER;


ALTER FUNCTION public.rewards_report(min_monthly_purchases integer, min_dollar_amount_purchased numeric) OWNER TO postgres;

--
-- Name: actor_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres; Tablespace: 
--

ALTER TABLE ONLY actor
    ADD CONSTRAINT actor_pkey PRIMARY KEY (actor_id);


--
-- Name: address_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres; Tablespace: 
--

ALTER TABLE ONLY address
    ADD CONSTRAINT address_pkey PRIMARY KEY (address_id);


--
-- Name: category_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres; Tablespace: 
--

ALTER TABLE ONLY category
    ADD CONSTRAINT category_pkey PRIMARY KEY (category_id);


--
-- Name: city_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres; Tablespace: 
--

ALTER TABLE ONLY city
    ADD CONSTRAINT city_pkey PRIMARY KEY (city_id);


--
-- Name: country_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres; Tablespace: 
--

ALTER TABLE ONLY country
    ADD CONSTRAINT country_pkey PRIMARY KEY (country_id);


--
-- Name: customer_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres; Tablespace: 
--

ALTER TABLE ONLY customer
    ADD CONSTRAINT customer_pkey PRIMARY KEY (customer_id);


--
-- Name: film_actor_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres; Tablespace: 
--

ALTER TABLE ONLY film_actor
    ADD CONSTRAINT film_actor_pkey PRIMARY KEY (actor_id, film_id);


--
-- Name: film_category_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres; Tablespace: 
--

ALTER TABLE ONLY film_category
    ADD CONSTRAINT film_category_pkey PRIMARY KEY (film_id, category_id);


--
-- Name: film_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres; Tablespace: 
--

ALTER TABLE ONLY film
    ADD CONSTRAINT film_pkey PRIMARY KEY (film_id);


--
-- Name: inventory_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres; Tablespace: 
--

ALTER TABLE ONLY inventory
    ADD CONSTRAINT inventory_pkey PRIMARY KEY (inventory_id);


--
-- Name: language_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres; Tablespace: 
--

ALTER TABLE ONLY language
    ADD CONSTRAINT language_pkey PRIMARY KEY (language_id);


--
-- Name: payment_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres; Tablespace: 
--

ALTER TABLE ONLY payment
    ADD CONSTRAINT payment_pkey PRIMARY KEY (payment_id);


--
-- Name: rental_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres; Tablespace: 
--

ALTER TABLE ONLY rental
    ADD CONSTRAINT rental_pkey PRIMARY KEY (rental_id);


--
-- Name: staff_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres; Tablespace: 
--

ALTER TABLE ONLY staff
    ADD CONSTRAINT staff_pkey PRIMARY KEY (staff_id);


--
-- Name: store_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres; Tablespace: 
--

ALTER TABLE ONLY store
    ADD CONSTRAINT store_pkey PRIMARY KEY (store_id);


--
-- Name: film_fulltext_idx; Type: INDEX; Schema: public; Owner: postgres; Tablespace: 
--

CREATE INDEX film_fulltext_idx ON film USING gist (fulltext);


--
-- Name: idx_actor_last_name; Type: INDEX; Schema: public; Owner: postgres; Tablespace: 
--

CREATE INDEX idx_actor_last_name ON actor USING btree (last_name);


--
-- Name: idx_fk_address_id; Type: INDEX; Schema: public; Owner: postgres; Tablespace: 
--

CREATE INDEX idx_fk_address_id ON customer USING btree (address_id);


--
-- Name: idx_fk_city_id; Type: INDEX; Schema: public; Owner: postgres; Tablespace: 
--

CREATE INDEX idx_fk_city_id ON address USING btree (city_id);


--
-- Name: idx_fk_country_id; Type: INDEX; Schema: public; Owner: postgres; Tablespace: 
--

CREATE INDEX idx_fk_country_id ON city USING btree (country_id);


--
-- Name: idx_fk_customer_id; Type: INDEX; Schema: public; Owner: postgres; Tablespace: 
--

CREATE INDEX idx_fk_customer_id ON payment USING btree (customer_id);


--
-- Name: idx_fk_film_id; Type: INDEX; Schema: public; Owner: postgres; Tablespace: 
--

CREATE INDEX idx_fk_film_id ON film_actor USING btree (film_id);


--
-- Name: idx_fk_inventory_id; Type: INDEX; Schema: public; Owner: postgres; Tablespace: 
--

CREATE INDEX idx_fk_inventory_id ON rental USING btree (inventory_id);


--
-- Name: idx_fk_language_id; Type: INDEX; Schema: public; Owner: postgres; Tablespace: 
--

CREATE INDEX idx_fk_language_id ON film USING btree (language_id);


--
-- Name: idx_fk_original_language_id; Type: INDEX; Schema: public; Owner: postgres; Tablespace: 
--

CREATE INDEX idx_fk_original_language_id ON film USING btree (original_language_id);


--
-- Name: idx_fk_payment_p2007_01_customer_id; Type: INDEX; Schema: public; Owner: postgres; Tablespace: 
--

CREATE INDEX idx_fk_payment_p2007_01_customer_id ON payment_p2007_01 USING btree (customer_id);


--
-- Name: idx_fk_payment_p2007_01_staff_id; Type: INDEX; Schema: public; Owner: postgres; Tablespace: 
--

CREATE INDEX idx_fk_payment_p2007_01_staff_id ON payment_p2007_01 USING btree (staff_id);


--
-- Name: idx_fk_payment_p2007_02_customer_id; Type: INDEX; Schema: public; Owner: postgres; Tablespace: 
--

CREATE INDEX idx_fk_payment_p2007_02_customer_id ON payment_p2007_02 USING btree (customer_id);


--
-- Name: idx_fk_payment_p2007_02_staff_id; Type: INDEX; Schema: public; Owner: postgres; Tablespace: 
--

CREATE INDEX idx_fk_payment_p2007_02_staff_id ON payment_p2007_02 USING btree (staff_id);


--
-- Name: idx_fk_payment_p2007_03_customer_id; Type: INDEX; Schema: public; Owner: postgres; Tablespace: 
--

CREATE INDEX idx_fk_payment_p2007_03_customer_id ON payment_p2007_03 USING btree (customer_id);


--
-- Name: idx_fk_payment_p2007_03_staff_id; Type: INDEX; Schema: public; Owner: postgres; Tablespace: 
--

CREATE INDEX idx_fk_payment_p2007_03_staff_id ON payment_p2007_03 USING btree (staff_id);


--
-- Name: idx_fk_payment_p2007_04_customer_id; Type: INDEX; Schema: public; Owner: postgres; Tablespace: 
--

CREATE INDEX idx_fk_payment_p2007_04_customer_id ON payment_p2007_04 USING btree (customer_id);


--
-- Name: idx_fk_payment_p2007_04_staff_id; Type: INDEX; Schema: public; Owner: postgres; Tablespace: 
--

CREATE INDEX idx_fk_payment_p2007_04_staff_id ON payment_p2007_04 USING btree (staff_id);


--
-- Name: idx_fk_payment_p2007_05_customer_id; Type: INDEX; Schema: public; Owner: postgres; Tablespace: 
--

CREATE INDEX idx_fk_payment_p2007_05_customer_id ON payment_p2007_05 USING btree (customer_id);


--
-- Name: idx_fk_payment_p2007_05_staff_id; Type: INDEX; Schema: public; Owner: postgres; Tablespace: 
--

CREATE INDEX idx_fk_payment_p2007_05_staff_id ON payment_p2007_05 USING btree (staff_id);


--
-- Name: idx_fk_payment_p2007_06_customer_id; Type: INDEX; Schema: public; Owner: postgres; Tablespace: 
--

CREATE INDEX idx_fk_payment_p2007_06_customer_id ON payment_p2007_06 USING btree (customer_id);


--
-- Name: idx_fk_payment_p2007_06_staff_id; Type: INDEX; Schema: public; Owner: postgres; Tablespace: 
--

CREATE INDEX idx_fk_payment_p2007_06_staff_id ON payment_p2007_06 USING btree (staff_id);


--
-- Name: idx_fk_staff_id; Type: INDEX; Schema: public; Owner: postgres; Tablespace: 
--

CREATE INDEX idx_fk_staff_id ON payment USING btree (staff_id);


--
-- Name: idx_fk_store_id; Type: INDEX; Schema: public; Owner: postgres; Tablespace: 
--

CREATE INDEX idx_fk_store_id ON customer USING btree (store_id);


--
-- Name: idx_last_name; Type: INDEX; Schema: public; Owner: postgres; Tablespace: 
--

CREATE INDEX idx_last_name ON customer USING btree (last_name);


--
-- Name: idx_store_id_film_id; Type: INDEX; Schema: public; Owner: postgres; Tablespace: 
--

CREATE INDEX idx_store_id_film_id ON inventory USING btree (store_id, film_id);


--
-- Name: idx_title; Type: INDEX; Schema: public; Owner: postgres; Tablespace: 
--

CREATE INDEX idx_title ON film USING btree (title);


--
-- Name: idx_unq_manager_staff_id; Type: INDEX; Schema: public; Owner: postgres; Tablespace: 
--

CREATE UNIQUE INDEX idx_unq_manager_staff_id ON store USING btree (manager_staff_id);


--
-- Name: idx_unq_rental_rental_date_inventory_id_customer_id; Type: INDEX; Schema: public; Owner: postgres; Tablespace: 
--

CREATE UNIQUE INDEX idx_unq_rental_rental_date_inventory_id_customer_id ON rental USING btree (rental_date, inventory_id, customer_id);


--
-- Name: payment_insert_p2007_01; Type: RULE; Schema: public; Owner: postgres
--

CREATE RULE payment_insert_p2007_01 AS ON INSERT TO payment WHERE ((new.payment_date >= '2007-01-01 00:00:00'::timestamp without time zone) AND (new.payment_date < '2007-02-01 00:00:00'::timestamp without time zone)) DO INSTEAD INSERT INTO payment_p2007_01 (payment_id, customer_id, staff_id, rental_id, amount, payment_date) VALUES (DEFAULT, new.customer_id, new.staff_id, new.rental_id, new.amount, new.payment_date);


--
-- Name: payment_insert_p2007_02; Type: RULE; Schema: public; Owner: postgres
--

CREATE RULE payment_insert_p2007_02 AS ON INSERT TO payment WHERE ((new.payment_date >= '2007-02-01 00:00:00'::timestamp without time zone) AND (new.payment_date < '2007-03-01 00:00:00'::timestamp without time zone)) DO INSTEAD INSERT INTO payment_p2007_02 (payment_id, customer_id, staff_id, rental_id, amount, payment_date) VALUES (DEFAULT, new.customer_id, new.staff_id, new.rental_id, new.amount, new.payment_date);


--
-- Name: payment_insert_p2007_03; Type: RULE; Schema: public; Owner: postgres
--

CREATE RULE payment_insert_p2007_03 AS ON INSERT TO payment WHERE ((new.payment_date >= '2007-03-01 00:00:00'::timestamp without time zone) AND (new.payment_date < '2007-04-01 00:00:00'::timestamp without time zone)) DO INSTEAD INSERT INTO payment_p2007_03 (payment_id, customer_id, staff_id, rental_id, amount, payment_date) VALUES (DEFAULT, new.customer_id, new.staff_id, new.rental_id, new.amount, new.payment_date);


--
-- Name: payment_insert_p2007_04; Type: RULE; Schema: public; Owner: postgres
--

CREATE RULE payment_insert_p2007_04 AS ON INSERT TO payment WHERE ((new.payment_date >= '2007-04-01 00:00:00'::timestamp without time zone) AND (new.payment_date < '2007-05-01 00:00:00'::timestamp without time zone)) DO INSTEAD INSERT INTO payment_p2007_04 (payment_id, customer_id, staff_id, rental_id, amount, payment_date) VALUES (DEFAULT, new.customer_id, new.staff_id, new.rental_id, new.amount, new.payment_date);


--
-- Name: payment_insert_p2007_05; Type: RULE; Schema: public; Owner: postgres
--

CREATE RULE payment_insert_p2007_05 AS ON INSERT TO payment WHERE ((new.payment_date >= '2007-05-01 00:00:00'::timestamp without time zone) AND (new.payment_date < '2007-06-01 00:00:00'::timestamp without time zone)) DO INSTEAD INSERT INTO payment_p2007_05 (payment_id, customer_id, staff_id, rental_id, amount, payment_date) VALUES (DEFAULT, new.customer_id, new.staff_id, new.rental_id, new.amount, new.payment_date);


--
-- Name: payment_insert_p2007_06; Type: RULE; Schema: public; Owner: postgres
--

CREATE RULE payment_insert_p2007_06 AS ON INSERT TO payment WHERE ((new.payment_date >= '2007-06-01 00:00:00'::timestamp without time zone) AND (new.payment_date < '2007-07-01 00:00:00'::timestamp without time zone)) DO INSTEAD INSERT INTO payment_p2007_06 (payment_id, customer_id, staff_id, rental_id, amount, payment_date) VALUES (DEFAULT, new.customer_id, new.staff_id, new.rental_id, new.amount, new.payment_date);


--
-- Name: film_fulltext_trigger; Type: TRIGGER; Schema: public; Owner: postgres
--

CREATE TRIGGER film_fulltext_trigger
    BEFORE INSERT OR UPDATE ON film
    FOR EACH ROW
    EXECUTE PROCEDURE tsvector_update_trigger('fulltext', 'pg_catalog.english', 'title', 'description');


--
-- Name: last_updated; Type: TRIGGER; Schema: public; Owner: postgres
--

CREATE TRIGGER last_updated
    BEFORE UPDATE ON actor
    FOR EACH ROW
    EXECUTE PROCEDURE last_updated();


--
-- Name: last_updated; Type: TRIGGER; Schema: public; Owner: postgres
--

CREATE TRIGGER last_updated
    BEFORE UPDATE ON address
    FOR EACH ROW
    EXECUTE PROCEDURE last_updated();


--
-- Name: last_updated; Type: TRIGGER; Schema: public; Owner: postgres
--

CREATE TRIGGER last_updated
    BEFORE UPDATE ON category
    FOR EACH ROW
    EXECUTE PROCEDURE last_updated();


--
-- Name: last_updated; Type: TRIGGER; Schema: public; Owner: postgres
--

CREATE TRIGGER last_updated
    BEFORE UPDATE ON city
    FOR EACH ROW
    EXECUTE PROCEDURE last_updated();


--
-- Name: last_updated; Type: TRIGGER; Schema: public; Owner: postgres
--

CREATE TRIGGER last_updated
    BEFORE UPDATE ON country
    FOR EACH ROW
    EXECUTE PROCEDURE last_updated();


--
-- Name: last_updated; Type: TRIGGER; Schema: public; Owner: postgres
--

CREATE TRIGGER last_updated
    BEFORE UPDATE ON customer
    FOR EACH ROW
    EXECUTE PROCEDURE last_updated();


--
-- Name: last_updated; Type: TRIGGER; Schema: public; Owner: postgres
--

CREATE TRIGGER last_updated
    BEFORE UPDATE ON film
    FOR EACH ROW
    EXECUTE PROCEDURE last_updated();


--
-- Name: last_updated; Type: TRIGGER; Schema: public; Owner: postgres
--

CREATE TRIGGER last_updated
    BEFORE UPDATE ON film_actor
    FOR EACH ROW
    EXECUTE PROCEDURE last_updated();


--
-- Name: last_updated; Type: TRIGGER; Schema: public; Owner: postgres
--

CREATE TRIGGER last_updated
    BEFORE UPDATE ON film_category
    FOR EACH ROW
    EXECUTE PROCEDURE last_updated();


--
-- Name: last_updated; Type: TRIGGER; Schema: public; Owner: postgres
--

CREATE TRIGGER last_updated
    BEFORE UPDATE ON inventory
    FOR EACH ROW
    EXECUTE PROCEDURE last_updated();


--
-- Name: last_updated; Type: TRIGGER; Schema: public; Owner: postgres
--

CREATE TRIGGER last_updated
    BEFORE UPDATE ON language
    FOR EACH ROW
    EXECUTE PROCEDURE last_updated();


--
-- Name: last_updated; Type: TRIGGER; Schema: public; Owner: postgres
--

CREATE TRIGGER last_updated
    BEFORE UPDATE ON rental
    FOR EACH ROW
    EXECUTE PROCEDURE last_updated();


--
-- Name: last_updated; Type: TRIGGER; Schema: public; Owner: postgres
--

CREATE TRIGGER last_updated
    BEFORE UPDATE ON staff
    FOR EACH ROW
    EXECUTE PROCEDURE last_updated();


--
-- Name: last_updated; Type: TRIGGER; Schema: public; Owner: postgres
--

CREATE TRIGGER last_updated
    BEFORE UPDATE ON store
    FOR EACH ROW
    EXECUTE PROCEDURE last_updated();


--
-- Name: address_city_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY address
    ADD CONSTRAINT address_city_id_fkey FOREIGN KEY (city_id) REFERENCES city(city_id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: city_country_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY city
    ADD CONSTRAINT city_country_id_fkey FOREIGN KEY (country_id) REFERENCES country(country_id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: customer_address_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY customer
    ADD CONSTRAINT customer_address_id_fkey FOREIGN KEY (address_id) REFERENCES address(address_id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: customer_store_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY customer
    ADD CONSTRAINT customer_store_id_fkey FOREIGN KEY (store_id) REFERENCES store(store_id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: film_actor_actor_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY film_actor
    ADD CONSTRAINT film_actor_actor_id_fkey FOREIGN KEY (actor_id) REFERENCES actor(actor_id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: film_actor_film_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY film_actor
    ADD CONSTRAINT film_actor_film_id_fkey FOREIGN KEY (film_id) REFERENCES film(film_id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: film_category_category_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY film_category
    ADD CONSTRAINT film_category_category_id_fkey FOREIGN KEY (category_id) REFERENCES category(category_id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: film_category_film_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY film_category
    ADD CONSTRAINT film_category_film_id_fkey FOREIGN KEY (film_id) REFERENCES film(film_id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: film_language_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY film
    ADD CONSTRAINT film_language_id_fkey FOREIGN KEY (language_id) REFERENCES language(language_id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: film_original_language_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY film
    ADD CONSTRAINT film_original_language_id_fkey FOREIGN KEY (original_language_id) REFERENCES language(language_id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: inventory_film_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY inventory
    ADD CONSTRAINT inventory_film_id_fkey FOREIGN KEY (film_id) REFERENCES film(film_id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: inventory_store_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY inventory
    ADD CONSTRAINT inventory_store_id_fkey FOREIGN KEY (store_id) REFERENCES store(store_id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: payment_customer_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY payment
    ADD CONSTRAINT payment_customer_id_fkey FOREIGN KEY (customer_id) REFERENCES customer(customer_id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: payment_p2007_01_customer_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY payment_p2007_01
    ADD CONSTRAINT payment_p2007_01_customer_id_fkey FOREIGN KEY (customer_id) REFERENCES customer(customer_id);


--
-- Name: payment_p2007_01_rental_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY payment_p2007_01
    ADD CONSTRAINT payment_p2007_01_rental_id_fkey FOREIGN KEY (rental_id) REFERENCES rental(rental_id);


--
-- Name: payment_p2007_01_staff_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY payment_p2007_01
    ADD CONSTRAINT payment_p2007_01_staff_id_fkey FOREIGN KEY (staff_id) REFERENCES staff(staff_id);


--
-- Name: payment_p2007_02_customer_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY payment_p2007_02
    ADD CONSTRAINT payment_p2007_02_customer_id_fkey FOREIGN KEY (customer_id) REFERENCES customer(customer_id);


--
-- Name: payment_p2007_02_rental_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY payment_p2007_02
    ADD CONSTRAINT payment_p2007_02_rental_id_fkey FOREIGN KEY (rental_id) REFERENCES rental(rental_id);


--
-- Name: payment_p2007_02_staff_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY payment_p2007_02
    ADD CONSTRAINT payment_p2007_02_staff_id_fkey FOREIGN KEY (staff_id) REFERENCES staff(staff_id);


--
-- Name: payment_p2007_03_customer_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY payment_p2007_03
    ADD CONSTRAINT payment_p2007_03_customer_id_fkey FOREIGN KEY (customer_id) REFERENCES customer(customer_id);


--
-- Name: payment_p2007_03_rental_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY payment_p2007_03
    ADD CONSTRAINT payment_p2007_03_rental_id_fkey FOREIGN KEY (rental_id) REFERENCES rental(rental_id);


--
-- Name: payment_p2007_03_staff_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY payment_p2007_03
    ADD CONSTRAINT payment_p2007_03_staff_id_fkey FOREIGN KEY (staff_id) REFERENCES staff(staff_id);


--
-- Name: payment_p2007_04_customer_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY payment_p2007_04
    ADD CONSTRAINT payment_p2007_04_customer_id_fkey FOREIGN KEY (customer_id) REFERENCES customer(customer_id);


--
-- Name: payment_p2007_04_rental_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY payment_p2007_04
    ADD CONSTRAINT payment_p2007_04_rental_id_fkey FOREIGN KEY (rental_id) REFERENCES rental(rental_id);


--
-- Name: payment_p2007_04_staff_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY payment_p2007_04
    ADD CONSTRAINT payment_p2007_04_staff_id_fkey FOREIGN KEY (staff_id) REFERENCES staff(staff_id);


--
-- Name: payment_p2007_05_customer_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY payment_p2007_05
    ADD CONSTRAINT payment_p2007_05_customer_id_fkey FOREIGN KEY (customer_id) REFERENCES customer(customer_id);


--
-- Name: payment_p2007_05_rental_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY payment_p2007_05
    ADD CONSTRAINT payment_p2007_05_rental_id_fkey FOREIGN KEY (rental_id) REFERENCES rental(rental_id);


--
-- Name: payment_p2007_05_staff_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY payment_p2007_05
    ADD CONSTRAINT payment_p2007_05_staff_id_fkey FOREIGN KEY (staff_id) REFERENCES staff(staff_id);


--
-- Name: payment_p2007_06_customer_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY payment_p2007_06
    ADD CONSTRAINT payment_p2007_06_customer_id_fkey FOREIGN KEY (customer_id) REFERENCES customer(customer_id);


--
-- Name: payment_p2007_06_rental_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY payment_p2007_06
    ADD CONSTRAINT payment_p2007_06_rental_id_fkey FOREIGN KEY (rental_id) REFERENCES rental(rental_id);


--
-- Name: payment_p2007_06_staff_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY payment_p2007_06
    ADD CONSTRAINT payment_p2007_06_staff_id_fkey FOREIGN KEY (staff_id) REFERENCES staff(staff_id);


--
-- Name: payment_rental_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY payment
    ADD CONSTRAINT payment_rental_id_fkey FOREIGN KEY (rental_id) REFERENCES rental(rental_id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: payment_staff_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY payment
    ADD CONSTRAINT payment_staff_id_fkey FOREIGN KEY (staff_id) REFERENCES staff(staff_id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: rental_customer_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY rental
    ADD CONSTRAINT rental_customer_id_fkey FOREIGN KEY (customer_id) REFERENCES customer(customer_id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: rental_inventory_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY rental
    ADD CONSTRAINT rental_inventory_id_fkey FOREIGN KEY (inventory_id) REFERENCES inventory(inventory_id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: rental_staff_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY rental
    ADD CONSTRAINT rental_staff_id_fkey FOREIGN KEY (staff_id) REFERENCES staff(staff_id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: staff_address_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY staff
    ADD CONSTRAINT staff_address_id_fkey FOREIGN KEY (address_id) REFERENCES address(address_id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: staff_store_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY staff
    ADD CONSTRAINT staff_store_id_fkey FOREIGN KEY (store_id) REFERENCES store(store_id);


--
-- Name: store_address_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY store
    ADD CONSTRAINT store_address_id_fkey FOREIGN KEY (address_id) REFERENCES address(address_id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: store_manager_staff_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY store
    ADD CONSTRAINT store_manager_staff_id_fkey FOREIGN KEY (manager_staff_id) REFERENCES staff(staff_id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: public; Type: ACL; Schema: -; Owner: postgres
--

REVOKE ALL ON SCHEMA public FROM PUBLIC;
GRANT ALL ON SCHEMA public TO postgres;
GRANT ALL ON SCHEMA public TO PUBLIC;


--
-- PostgreSQL database dump complete
--

`,fr=`modulepreload`,pr=function(e,t){return new URL(e,t).href},mr={},hr=function(e){return e.pathname.endsWith(`.css`)},gr=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},_r=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=pr(t,n);let r=s(t),i=hr(r);return gr(mr,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:fr,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{t.addEventListener(`load`,e),t.addEventListener(`error`,()=>n(Error(`Unable to preload CSS for ${r}`)))})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},vr=3,yr=3.6,br=11,xr=600,Sr=1e4,Cr={state:`loading`};window.schemaStatus=Cr;var wr=document.getElementById(`drawing`),Tr=document.getElementById(`title`),Er=document.getElementById(`counts`),Dr=document.getElementById(`about`),Or=document.getElementById(`own`),kr=document.getElementById(`sql`),Ar=document.getElementById(`problem`),jr=document.getElementById(`credit`),Mr=document.getElementById(`legend`),Nr=document.getElementById(`skipped`),Pr=document.getElementById(`skipped-list`),Fr=document.getElementById(`note`),Q=null,Ir=0;matchMedia(`(max-width: 600px)`).matches&&(Mr.open=!1),/Mac|iPhone|iPad/.test(navigator.platform)&&(document.getElementById(`copying`).textContent=`Select a table and press ⌘C to copy its SQL.`);var Lr=!1,Rr={title:`Sakila`,page:`Sakila schema`,about:`The sample database of a DVD rental store. `,credit:!0},$={mark(){},done(){}};(new URLSearchParams(location.search).has(`profile`)?_r(()=>import(`./profile-D1JoDvMk.js`).then(e=>{$=e.profile}),[],import.meta.url):Promise.resolve()).then(()=>Gr(wr)).then(()=>{t(document.createElement(`canvas`))?zr(dr,Rr):document.body.classList.add(`no-webgl`)});function zr(e,t){let n;try{if(n=Rn(e),n.tables.length>xr)throw Error(`This schema has ${n.tables.length} tables; the page draws up to ${xr}`)}catch(e){return Cr.state=`error`,Cr.error=e.message,e}return $.mark(`read`),Br(n,t),null}function Br(e,t){Cr.state=`loading`,Fr.textContent=``;let n=new Set(e.tables.map(e=>e.schema||``)).size>1,r=s({multigraph:!0}),i=new Map(e.tables.map(e=>[e.id,new Set]));for(let t of e.references)i.get(t.from).add(t.columns[0]),i.get(t.to).add(t.toColumns[0]);for(let t of e.tables)r.addNode(t.id,{...t,joined:i.get(t.id),qualified:n,label:t.name});for(let t of e.references)r.addLink(t.from,t.to,{from:t.columns[0],to:t.toColumns[0],name:t.name,one:t.one,optional:t.optional});let a=g(or),o=[];r.forEachNode(e=>{o.push(a.of(e))});let p=f(o)||1,m=E(r,{springLength:vr*p}),h=C(m,{size:a.size,room:a.room,margin:yr*p,separate:!1,charge:!1}),_=0,y=performance.now();for($.mark(`measured`);_<Sr&&!m.step();)_+=1;$.mark(`laid out`),h.separate();let b=Kr(),O=[b.clientWidth||innerWidth,b.clientHeight||innerHeight];h.turn(O),h.pack(O);let A=l(b,{wglContextOptions:{antialias:!1}});A.setClearColor(1,1,1,1);let j=v(A,{graph:r,layout:m,theme:`light`,linkColor:522397875,linkWidth:1.25,linkEnd:(e,t)=>e.data[t],nodeLabel:e=>e.data.name,styles:{pointedColor:0,selectedColor:0,pointedScale:1,selectedScale:1,pointedRing:1499688703,selectedRing:157932287,ringHalo:4294967295}});$.mark(`view`);let M=j.use(u,{marks:a,links:S(ur),background:Wn});j.use(T,{clear:1,tiers:[{size:12,weight:600}]}),j.use(c),j.use(D);let N=j.use(Sn,{kind:e=>e.data.optional?`optional`:`required`});j.use(w,{box:!1,copy:e=>e.map(e=>e.data.sql).join(`

`)}),j.on(`copy`,e=>{let t=e.nodes.map(e=>e.data.name);qr(t.length===1?`Copied the SQL of ${t[0]}`:`Copied the SQL of ${t.length} tables`)}),j.use(d,{label:`The tables of ${t.title} and the foreign keys between them`});let P=j.use(x,{leastScale:()=>Lr?0:Math.max(br/p,M.readableScale()),maxScale:br/p,focus:Ur(e)}),F=j.use(k,{label:`Find a table`,placeholder:`A table or a column`,text:e=>e.data.columns.map(e=>e.name),detail:Hr,style:`box-shadow:none;border-color:#1f2328;`});j.on(`search`,e=>{e.node&&P.zoomTo(e.node)}),Lr=!1,P.fit(),$.mark(`modules`),Q={scene:A,view:j,fit:P,search:F},Object.assign(window,{view:j,layout:m,sizes:h,marks:a,graph:r,fit:P,routes:N}),Tr.textContent=t.title;let I=e.notDrawn||[];Er.textContent=Wr(e)+(I.length?`;`:``),Nr.hidden=!I.length,Nr.textContent=`${I.length} not drawn`;let L=document.getElementById(`skipped-items`);L.textContent=``;for(let{text:e,why:t}of I){let n=document.createElement(`li`),r=document.createElement(`code`);r.textContent=e,n.append(r,`: ${t}`),L.append(n)}Dr.textContent=t.about||``,jr.hidden=!t.credit,document.title=t.page||t.title,Object.assign(Cr,{state:`ready`,tables:e.tables.length,references:e.references.length,em:p,steps:_,layoutMs:Math.round(performance.now()-y),overlaps:h.overlaps(),...Vr(r,m,a,p)}),$.done()}function Vr(e,t,n,r){let i=(e,t,n)=>{let r=Math.hypot(t,n)||1;return Math.min(e[0]/2/(Math.abs(t)/r||1e-9),e[1]/2/(Math.abs(n)/r||1e-9))},a=[];e.forEachLink(o=>{let s=t.getNodePosition(o.fromId),c=t.getNodePosition(o.toId),l=c.x-s.x,u=c.y-s.y;a.push((Math.hypot(l,u)-i(n.size(e.getNode(o.fromId)),l,u)-i(n.size(e.getNode(o.toId)),l,u))/r)}),a.sort((e,t)=>e-t);let o=t.getGraphRect(),s=0;return e.forEachNode(e=>{let[t,r]=n.size(e);s+=t*r}),{linkGap:Math.round(a[a.length>>1]*10)/10,covered:Math.round(100*s/((o.max_x-o.min_x)*(o.max_y-o.min_y)))+`%`}}function Hr(e,t){let n=O(t);if(!n||O(e.data.name).includes(n))return``;let r=e.data.columns.find(e=>O(e.name).includes(n));return r?r.name:``}function Ur(e){let t=new Map(e.tables.map(e=>[e.id,0]));for(let{from:n,to:r}of e.references)t.set(n,t.get(n)+1),t.set(r,t.get(r)+1);return[...t].sort((e,t)=>t[1]-e[1])[0][0]}function Wr(e){return`${`${e.tables.length} ${e.tables.length===1?`table`:`tables`}`}, ${`${e.references.length} foreign ${e.references.length===1?`key`:`keys`}`}`}function Gr(e){let t=()=>e.clientWidth>0&&e.clientHeight>0;return t()?Promise.resolve():new Promise(n=>{let r=new ResizeObserver(()=>{t()&&(r.disconnect(),$.mark(`sized`),n())});r.observe(e)})}function Kr(){Q&&(Q.view.dispose(),Q.scene.dispose());for(let e of[...wr.children])e!==Mr&&e!==Fr&&e.remove();let e=document.createElement(`canvas`);return e.id=`cnv`,wr.prepend(e),e}function qr(e){Fr.textContent=e,clearTimeout(Ir),Ir=setTimeout(()=>{Fr.textContent=``},2500)}document.getElementById(`open-own`).addEventListener(`click`,()=>{Ar.textContent=``,Or.showModal(),kr.focus()}),document.getElementById(`cancel`).addEventListener(`click`,()=>Or.close()),Nr.addEventListener(`click`,()=>Pr.showModal()),document.getElementById(`skipped-close`).addEventListener(`click`,()=>Pr.close()),document.getElementById(`find`).addEventListener(`click`,e=>{Q&&Q.search.open(``,e.currentTarget)}),document.getElementById(`whole`).addEventListener(`click`,()=>{Lr=!0,Q&&Q.fit.fit()}),document.getElementById(`own-form`).addEventListener(`submit`,e=>{e.preventDefault(),Jr(kr.value,`Your schema`)}),document.getElementById(`file`).addEventListener(`change`,async e=>{let t=e.target.files[0];t&&Jr(await t.text(),t.name),e.target.value=``}),addEventListener(`dragover`,e=>{e.preventDefault(),document.body.classList.add(`dropping`)}),addEventListener(`dragleave`,e=>{e.relatedTarget||document.body.classList.remove(`dropping`)}),addEventListener(`drop`,async e=>{e.preventDefault(),document.body.classList.remove(`dropping`);let t=e.dataTransfer.files[0];t&&Jr(await t.text(),t.name)});function Jr(e,t){let n=zr(e,{title:t.replace(/\.sql$/i,``),about:``});n?(Ar.textContent=`${n.message}.`,Or.open||Or.showModal()):Or.close()}