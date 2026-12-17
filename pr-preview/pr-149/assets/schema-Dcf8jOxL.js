import{F as e,I as t,M as n,N as r,S as i,a,b as o,c as s,d as c,f as l,h as u,l as d,m as f,n as p,o as m,p as h,r as g,s as _,t as v,x as y,y as b}from"./sizes-SYxj4y9n.js";import{t as x}from"./drag-Ceg0C_hI.js";import{n as S,t as C}from"./search-Dhz6UkS-.js";var w=e=>({left:e.x-e.width/2,top:e.y-e.height/2,right:e.x+e.width/2,bottom:e.y+e.height/2}),T=.6,E=1.6,D=.6,O=.6,k=8,A=.25,j=.65,ee=1,M=1.25,N=Math.floor(2.2/T),P=4,F=16,I=256,L=15,R=64,z={step:1,bend:6,cross:12,hug:3,near:1.5,clear:.3,touch:8,narrow:3,table:40,couple:.3,mark:25,dot:4,dotNear:12,dotOn:40,markClash:100,markPin:4,slot:1,join:2,trunkShare:.8,crowd:3,history:1,present:1};function te(){let e={capacity:0,tiles:0,generation:0,cost:z,present:z.present,work:0,reset:r,cell:o,peek:s,across:c,gx:l,gy:u,x:d,y:f,inBounds:i},t=new Map;return n(R),e;function n(t){let n=e.capacity?e:null,r=t*I,i=2*r,a=(t,r,i,a)=>{let o=new t(r);a!==void 0&&o.fill(a),n&&o.set(n[i]),e[i]=o};a(Int32Array,t,`tileX`),a(Int32Array,t,`tileY`),a(Int32Array,t*4,`next`,-1),a(Float32Array,i,`base`),a(Uint8Array,i,`occupied`),a(Uint8Array,i,`claim`),a(Float32Array,i,`history`),a(Float32Array,i,`surcharge`),a(Float32Array,i,`prior`),a(Uint8Array,r,`inside`),a(Uint8Array,r,`marks`),a(Int32Array,r,`markRow`,-1),a(Float32Array,r,`dots`),a(Float64Array,i,`g`),a(Float64Array,i,`h`),a(Int32Array,i,`steps`),a(Int32Array,i,`left`),a(Int8Array,i,`origin`),a(Int32Array,i,`parent`),a(Uint32Array,i,`seen`),a(Uint32Array,i,`closed`),a(Int32Array,i,`target`),a(Uint32Array,i,`targetSeen`),a(Uint32Array,i,`own`),a(Uint32Array,r,`forbidden`),n||(e.stamp=0),e.capacity=t,e.generation+=1}function r(n){e.boxes=n;let r=1/0,i=1/0,a=-1/0,o=-1/0;for(let e of n)r=Math.min(r,e.left),i=Math.min(i,e.top),a=Math.max(a,e.right),o=Math.max(o,e.bottom);e.gx0=Math.floor((r-k)/T),e.gy0=Math.floor((i-k)/T),e.gx1=Math.ceil((a+k)/T),e.gy1=Math.ceil((o+k)/T),e.next.fill(-1,0,e.tiles*4),e.tiles=0,t=new Map,e.present=z.present,e.work=0,e.searches=0}function i(t,n){return t>=e.gx0&&t<=e.gx1&&n>=e.gy0&&n<=e.gy1}function a(r,i){let a=r*1048576+i,o=t.get(a);if(o!==void 0)return o;e.tiles===e.capacity&&n(e.capacity*2),o=e.tiles++,t.set(a,o),e.tileX[o]=r,e.tileY[o]=i;let s=(n,a,s,c)=>{let l=t.get((r+n)*1048576+i+a);l!==void 0&&(e.next[o*4+s]=l,e.next[l*4+c]=o)};return s(-1,0,0,1),s(1,0,1,0),s(0,-1,2,3),s(0,1,3,2),p(o),o}function o(e,t){return a(e>>P,t>>P)<<8|(t&L)<<P|e&L}function s(e,n){let r=t.get((e>>P)*1048576+(n>>P));return r===void 0?-1:r<<8|(n&L)<<P|e&L}function c(t,n,r){let i=t&L,o=t>>P&L;switch(n){case 0:if(i>0)return t-1;break;case 1:if(i<L)return t+1;break;case 2:if(o>0)return t-F;break;default:if(o<L)return t+F}let s=t>>8,c=e.next[s*4+n];if(c<0){if(!r)return-1;c=a(e.tileX[s]+(n===0?-1:+(n===1)),e.tileY[s]+(n===2?-1:+(n===3)))}let l=n===0?L:n===1?0:i,u=n===2?L:n===3?0:o;return c<<8|u<<P|l}function l(t){return(e.tileX[t>>8]<<P)+(t&L)}function u(t){return(e.tileY[t>>8]<<P)+(t>>P&L)}function d(e){return l(e)*T}function f(e){return u(e)*T}function p(t){let n=t*I,{base:r,inside:i,occupied:a,claim:o,history:s,surcharge:c,prior:l,marks:u,markRow:d,dots:f}=e;r.fill(z.step,2*n,2*(n+I)),a.fill(0,2*n,2*(n+I)),o.fill(0,2*n,2*(n+I)),s.fill(0,2*n,2*(n+I)),c.fill(0,2*n,2*(n+I)),l.fill(0,2*n,2*(n+I)),i.fill(0,n,n+I),u.fill(0,n,n+I),d.fill(-1,n,n+I),f.fill(0,n,n+I);let p=e.tileX[t]<<P,h=e.tileY[t]<<P,g=p+L,_=h+L,v=Math.max(M,2)+.01,y=e.boxes.filter(e=>e.right>p*.6-v&&e.left<g*.6+v&&e.bottom>h*.6-v&&e.top<_*.6+v);if(y.length){for(let e of y){let t=Math.max(p,Math.ceil((e.left-M)/T)),a=Math.min(g,Math.floor((e.right+M)/T)),o=Math.max(h,Math.ceil((e.top-M)/T)),s=Math.min(_,Math.floor((e.bottom+M)/T));for(let c=o;c<=s;++c){let o=c*T;for(let s=t;s<=a;++s){let t=s*T,a=n+(c-h<<P)+(s-p),l=t>e.left&&t<e.right&&o>e.top&&o<e.bottom;l&&(i[a]=1);let u=Math.hypot(Math.max(e.left-t,0,t-e.right),Math.max(e.top-o,0,o-e.bottom)),d=l?z.table:u<A?z.touch:u<j?z.step+z.hug:u<ee?z.step+z.near:u<M?z.step+z.clear:z.step;d>r[2*a]&&(r[2*a]=r[2*a+1]=d)}}}for(let e=h;e<=_;++e)m(y,e*T,`y`,p,g,t=>2*(n+(e-h<<P)+(t-p))+1);for(let e=p;e<=g;++e)m(y,e*T,`x`,h,_,t=>2*(n+(t-h<<P)+(e-p)))}}function m(t,n,r,i,a,o){let s=[];for(let e of t)(r===`y`?n>e.top&&n<e.bottom:n>e.left&&n<e.right)&&s.push(r===`y`?[e.left,e.right]:[e.top,e.bottom]);if(s.length<2)return;s.sort((e,t)=>e[0]-t[0]);let c=s[0][1];for(let t=1;t<s.length;++t){let[n,r]=s[t],l=n-c;if(l>0&&l<2)for(let t=Math.max(i,Math.floor(c/T));t<=a&&t*.6<n;++t)t*.6<=c||(e.base[o(t)]+=z.narrow);c=Math.max(c,r)}}}function ne(e){return e>=4.2?2:Math.max(.3,Math.min(2,E,e/2-.1))}function re(e,t,n,r){let i=1/0;for(let a of e)n<=a.top||n>=a.bottom||(r===`left`&&a.right<=t+1e-6&&(i=Math.min(i,t-a.right)),r===`right`&&a.left>=t-1e-6&&(i=Math.min(i,a.left-t)));return i}function ie(e,t,n,r,i){let a=e.boxes,o=r===`left`?-1:1,s=t.x+o*t.width/2,c=re(a,s,n.y,r),l=ne(c),u=o>0?Math.floor(s/T+1e-9)+1:Math.ceil(s/T-1e-9)-1,d=e=>(e*T-s)*o,f=o>0?Math.ceil((s+l-T/2)/T-1e-9):Math.floor((s-l+T/2)/T+1e-9);f=o>0?Math.max(f,u):Math.min(f,u),d(f)>=c-.05&&d(f-o)>.25&&(f-=o);let p={s:o,at:s+o*l},m={left:Math.min(s,s+o*E),right:Math.max(s,s+o*E),top:n.y-D,bottom:n.y+D},h=w(t),g=a.some(e=>e.left<m.right-.05&&e.right>m.left+.05&&e.top<m.bottom-.05&&e.bottom>m.top+.05&&!(Math.abs(e.left-h.left)<1e-9&&Math.abs(e.top-h.top)<1e-9&&Math.abs(e.right-h.right)<1e-9)),_=Math.round(n.y/T);return[_,n.y/.6>=_?_+1:_-1].map((t,a)=>{let m=Math.max(e.gy0,Math.min(e.gy1,t)),h=f,_=t=>{let n=e.cell(t,m);return e.inside[n]};for(;_(h)&&h+o>=e.gx0&&h+o<=e.gx1;)h+=o;let v=[];for(let t=u;o>0?t<h:t>h;t+=o)v.push(e.cell(t,m));let y=e.cell(h,m),b=[];for(let t=u;d(t)<=2.2;t+=o)for(let n=Math.max(e.gy0,m-1);n<=Math.min(e.gy1,m+1);++n)b.push(e.cell(t,n));let x=[];for(let t=u;(t-h)*o<0;t+=o)for(let n=Math.max(e.gy0,m-N);n<=Math.min(e.gy1,m+N);++n)x.push(e.cell(t,n));let S=e.base,C=Math.max(0,S[2*y]-z.step)+a*z.slot+(g?z.markClash:0);for(let e of v)C+=S[2*e]-z.step;let w=v.filter(t=>e.inside[t]).length;return{side:r,s:o,border:s,y:n.y,band:n.band,least:l,limit:p,room:c,iy:m,entryGx:h,track:t,slot:a,rowSide:i,entry:y,stub:v,markCells:b,inner:x,cost:C,covered:w}})}function ae(e,t){let{occupied:n,history:r,present:i,marks:a,markRow:o,base:s}=e,c=t.cost;for(let e of t.stub)n[2*e]&&(c+=(s[2*e]+r[2*e])*i*n[2*e]);let l=0;for(let e of t.markCells){let n=a[e];n&&(l+=n-+(o[e]===t.rowSide))}return c+z.markPin*l}var oe=60,se=150,ce=1e3,le=4,ue=16,B=15;function de(e,t){for(;;)try{return pe(e,t)}catch(e){if(e!==fe)throw e}}var fe={};function pe(e,{sources:t,targets:n,forbidden:r=[],own:i=[],box:a,shapes:o,most:s=1/0,ends:c=[],rows:l=[-1,-1],still:u=!1}){let d=e.cost,f=e.present,{base:p,inside:m,occupied:h,claim:g,history:_,surcharge:v,prior:y,marks:b,markRow:x,dots:S,tileX:C,tileY:w}=e,{g:T,h:E,steps:D,left:O,origin:k,parent:A,seen:j,closed:ee,target:M,targetSeen:N}=e,P=e.own,F=e.forbidden,I=(t,n)=>{let r=e.generation,i=e.across(t,n,!0);if(e.generation!==r)throw fe;return i},L=++e.stamp,R=e.heap||=new me,[z,te]=l;R.clear();for(let e of r)F[e]=L;for(let e of i)P[e]=L;let[ne,re,ie,ae]=a,de=s<1/0&&c.length>0,pe=e=>(C[e>>8]<<le)+(e&B),he=e=>(w[e>>8]<<le)+(e>>le&B),V=[];for(let[e,t]of n)M[e]=V.length,N[e]=L,V.push(t);let ge=o.length,_e=(e,t,n)=>{let r=1/0;for(let i=0;i<ge;++i){let a=o[i],s=t<a.x0?a.x0:t>a.x1?a.x1:t,c=n<a.y0?a.y0:n>a.y1?a.y1:n,l=t>s?t-s:s-t,u=n>c?n-c:c-n,f=a.extra+(a.slope?a.slope*(Math.abs(s-a.ex)+Math.abs(c-a.ey)):0),p=d.step*(l+u)+((e===0?u:l)>0?d.bend:0)+f;p<r&&(r=p)}return r},ve=(e,t)=>{let n=1/0;for(let r of c)n=Math.min(n,Math.abs(e-r.ix)+Math.abs(t-r.iy));return n},ye=Math.min(...t.map(e=>_e(0,pe(e.state>>1),he(e.state>>1)))),be=ye>oe?1+Math.min(.5,(ye-oe)/400):1.0001,xe=ye>se?1+Math.min(2,(ye-se)/100):1,Se=(e,t,n)=>{let r=_e(e,t,n);return be*r+(r>se?(xe-1)*(r-se):0)};t.forEach((e,t)=>{let n=e.state,r=e.g+De(n,n>>1,0)-p[n];if(!(j[n]===L&&T[n]<=r)){if(j[n]!==L){let e=pe(n>>1),t=he(n>>1);E[n]=Se(n&1,e,t),O[n]=de?ve(e,t):0}j[n]=L,T[n]=r,D[n]=0,k[n]=t,A[n]=-1,R.push(r+E[n],n)}});let H=1/0,U=-1,Ce=0;for(;R.size;){let e=R.topKey(),n=R.pop();if(Ce+=1,e>=H)break;let r=n&1,i=n>>1,a=T[n];if(e>a+E[n]+1e-6||ee[n]===L)continue;if(N[n]===L){let e=V[M[n]];if(D[n]+(e.rest||0)<=s&&Ee(n,e)&&!Te(n,e)){let t=a+e.extra;t<H&&(H=t,U=n)}else T[n]=1/0;continue}ee[n]=L;let o=pe(i),c=he(i),l=i&B,p=i>>le&B;for(let e=0;e<3;++e){let m,y,b,x=o,S=c;if(e<2){if(r===0){if(x=e===0?o-1:o+1,x<ne||x>ie)continue;m=e===0?l>0?i-1:I(i,0):l<B?i+1:I(i,1)}else{if(S=e===0?c-1:c+1,S<re||S>ae)continue;m=e===0?p>0?i-ue:I(i,2):p<B?i+ue:I(i,3)}if(F[m]===L||r===0&&A[n]===-1&&(e===0?-1:1)===-t[k[n]].pin.s||(y=2*m+r,P[y]===L&&N[y]!==L))continue;b=De(y,m,r)}else{if(m=i,y=n^1,P[y]===L&&N[y]!==L)continue;b=u?d.bend:d.bend+(d.step+_[y])*(1+f*(h[y]+g[y]))-d.step+v[y]}let C=e<2||r===0?k[n]:-1,w=a+b,M=D[n]+ +(e<2);if(j[y]===L){if(w>=T[y]||ee[y]===L)continue}else j[y]=L,E[y]=Se(y&1,x,S),O[y]=de?ve(x,S):0;M+O[y]>s||(T[y]=w,D[y]=M,k[y]=C,A[y]=n,R.push(w+E[y],y))}}if(e.work+=Ce,e.searches=(e.searches||0)+1,U<0)return null;let we=[];for(let e=U;e!==-1;e=A[e])we.push(e);return we.reverse(),{states:we,source:t.find(e=>e.state===we[0]),target:V[M[U]],cost:H,steps:D[U],pops:Ce};function Te(e,n){if(!n.ahead||e&1)return!1;let r=A[e];return(r<0?t[k[e]].pin.s:r>>1==e>>1?0:pe(e>>1)-pe(r>>1))===-n.ahead}function Ee(e,n){if(!n.limits||!n.limits.length||k[e]<0)return!0;let r=-1/0,i=1/0;for(let a of[t[k[e]].pin.limit,...n.limits])a&&(a.s>0?r=Math.max(r,a.at):i=Math.min(i,a.at));return r<=i+1e-9}function De(t,n,r){if(u)return m[n]?ce:p[t];let i=(p[t]+_[t])*(1+f*(h[t]+g[t]));i+=d.cross*(h[t^1]+ +(P[t^1]===L));let a,o;if(r===0){let t=n>>le&B;a=t>0?n-ue:e.across(n,2,!1),o=t<B?n+ue:e.across(n,3,!1)}else{let t=n&B;a=t>0?n-1:e.across(n,0,!1),o=t<B?n+1:e.across(n,1,!1)}return a>=0&&(i+=d.couple*h[2*a+r]),o>=0&&(i+=d.couple*h[2*o+r]),b[n]&&!(x[n]>=0&&(x[n]>>1===z||x[n]>>1===te))&&(i+=d.mark*b[n]),i+=S[n],i+v[t]-y[t]}}var me=class{constructor(){this.keys=new Float64Array(1024),this.values=new Int32Array(1024),this.size=0}clear(){this.size=0}topKey(){return this.keys[0]}push(e,t){if(this.size===this.keys.length){let e=new Float64Array(this.size*2),t=new Int32Array(this.size*2);e.set(this.keys),t.set(this.values),this.keys=e,this.values=t}let n=this.size++,{keys:r,values:i}=this;for(;n>0;){let t=n-1>>1;if(r[t]<=e)break;r[n]=r[t],i[n]=i[t],n=t}r[n]=e,i[n]=t}pop(){let{keys:e,values:t}=this,n=t[0],r=--this.size;if(r>0){let n=e[r],i=t[r],a=0;for(;;){let i=2*a+1;if(i>=r||(i+1<r&&e[i+1]<e[i]&&(i+=1),e[i]>=n))break;e[a]=e[i],t[a]=t[i],a=i}e[a]=n,t[a]=i}return n}},he=1.1,V=16,ge=12,_e=5,ve=25,ye=4e4,be=4,xe=30,Se=.7,H={least:20,share:.3};function U(e,t,n){let r=new Map,i=(e,t)=>{let n=e.table+`\0`+e.row;return r.has(n)||r.set(n,r.size),r.get(n)*2+ +(t===`right`)},a=e=>{let r=n.get(e.table);return[`left`,`right`].flatMap(n=>ie(t,r,e,n,i(e,n)))},o=new Map;for(let t of e.links){let e=t.to.table+`\0`+t.to.row+`\0`+String(t.kind===void 0?!!t.optional:t.kind)+(t.from.table===t.to.table?`\0`+t.id:``);o.has(e)||o.set(e,[]),o.get(e).push(t)}let s=[];for(let[e,t]of o){let r=t[0].to,i=n.get(r.table),o=a(r),c=t.map(e=>{let t=n.get(e.from.table),o=Math.abs(t.x-i.x)+Math.abs(e.from.y-r.y);return{link:e,starts:a(e.from),span:o,route:null}});c.sort((e,t)=>t.span-e.span||(e.link.id<t.link.id?-1:1));let l=c.reduce((e,t)=>e+t.span,0);s.push({key:e,items:c,finishes:o,span:l,states:new Set,claims:[],marks:[],marked:new Set,dots:[],junctions:[],before:null,kept:null})}return s.sort((e,t)=>e.span-t.span||(e.items[0].link.id<t.items[0].link.id?-1:1)),s.forEach((e,t)=>{e.id=t}),s}function Ce(e,t,n=null){let r=e=>!n||n.has(e);for(let n of t)r(n)&&(W(e,n),G(e,n));let i=1/0,a=0;for(let n=1;n<ge;++n){let{nets:n,count:o}=Ue(e,t);if(![...n].some(r))break;if(o<i)i=o,a=0;else if(++a>=2)break;e.present*=2;for(let i of t)n.has(i)&&r(i)&&(W(e,i),G(e,i))}}function we(e,t,n=null){e.present=Math.max(e.present,64);for(let r of t)(!n||n.has(r))&&(W(e,r),G(e,r))}function Te(e,t){let{occupied:n,claim:r}=e;return t.filter(e=>[...e.states,...e.claims].some(e=>n[e]>1||n[e]&&r[e]))}function Ee(e,t,n=null){let r=be;for(let i=0;r>0;++i){let a=Re(e,t).filter(([e,t])=>!n||n.has(e)||n.has(t));if(!a.length)return;let o=new Set,s=!1;for(let[c,l]of a){if(o.has(c)||o.has(l))continue;if(!r--){e.debug&&e.debug(`untangle: no more pairs`);return}o.add(c),o.add(l);let a=e.work,u=ke(e,t,c,l,e.work+ye,n);e.debug&&e.debug(`untangle round ${i}: ${c.items[0].link.id} (${c.items.length}) / ${l.items[0].link.id} (${l.items.length}): ${u?`changed`:`kept`}, ${e.work-a} steps`),u&&(s=!0)}if(!s)return}}function De(e,t,n,r=null){let i=new Set;for(let{net:a,states:o}of n)if(!r||r.has(t[a])){for(let t of o)e.history[t]+=xe;i.add(t[a])}let a=[...i].sort((e,t)=>e.id-t.id),o=a.map(Fe),s=a.reduce((t,n)=>t+Le(e,n),0);for(let t of a)W(e,t),G(e,t);return{price:a.reduce((t,n)=>t+Le(e,n),0)-s,undo:()=>a.forEach((t,n)=>Ie(e,t,o[n]))}}function Oe(e,t){let n=0;for(let r of ze(e,t).values())n+=je(r);return n}function ke(e,t,n,r,i,a){let o=[Fe(n),Fe(r)],s=Be(e,t.filter(e=>e!==n&&e!==r),!1),c=()=>({tangles:Ae(e,[n,r],s),price:Le(e,n)+Le(e,r)}),l=c(),u={...l,saved:o},d=(t,n)=>{Pe(e,t,ve),W(e,n),G(e,n),Pe(e,t,-25)},f=(t,i,a)=>{W(e,n),W(e,r),a&&(t.barred=Me(t)),G(e,t),t.barred=null,d(t,i)},p=e=>!a||a.has(e),m=[];p(r)&&m.push(()=>d(n,r)),p(n)&&m.push(()=>d(r,n)),p(n)&&p(r)&&(m.push(()=>f(n,r,!1),()=>f(r,n,!1)),Ne(n,r)&&m.push(()=>f(n,r,!0),()=>f(r,n,!0)));for(let t of m){if(e.work>i)break;Ie(e,n,o[0]),Ie(e,r,o[1]),t();let a=c();if((a.tangles<u.tangles||a.tangles===u.tangles&&a.price<u.price-1e-6)&&(u={...a,saved:[Fe(n),Fe(r)]},!a.tangles&&a.price<l.price-1e-6))break}return Ie(e,n,u.saved[0]),Ie(e,r,u.saved[1]),u.saved!==o}function Ae(e,t,n){let r=Be(e,t,!1),i=new Map;for(let[e,t]of r)Ve(t,n.get(e)||[],i);let a=0;for(let e of i.values())a+=je(e);return a}var je=e=>Math.max(e.count-1,e.shared?e.count:0);function Me(e){return new Set(e.items.filter(e=>e.route&&!e.route.direct).map(e=>e.route.finish))}function Ne(e,t){let n=new Set([...Me(e)].map(e=>e.rowSide));return[...Me(t)].some(e=>n.has(e.rowSide))}function Pe(e,t,n){for(let r of t.states)e.surcharge[r^1]+=n}function Fe(e){return{routes:e.items.map(e=>e.route),junctions:e.junctions}}function Ie(e,t,n){W(e,t),t.items.forEach((e,t)=>{e.route=n.routes[t]}),t.junctions=n.junctions;let r=new Set;for(let n of t.items)if(n.route)for(let t of at(e,n.route))r.add(t);We(e,t,r)}function Le(e,t){let{base:n,occupied:r,marks:i,markRow:a,dots:o}=e,s=t.states,c=new Map,l=new Map;for(let e of t.marks)c.set(e,(c.get(e)||0)+1);let u=new Set([t.finishes[0].rowSide>>1,...t.items.map(e=>e.starts[0].rowSide>>1)]);for(let[e,n]of t.dots)l.set(e,(l.get(e)||0)+n);let d=e=>r[e]-+!!s.has(e),f=0;for(let t of s){let r=t>>1,p=t&1;f+=n[t]+z.cross*d(t^1);let m=e.across(r,p===0?2:0,!1),h=e.across(r,p===0?3:1,!1);m>=0&&(f+=z.couple*d(2*m+p)),h>=0&&(f+=z.couple*d(2*h+p));let g=a[r]>=0&&u.has(a[r]>>1);f+=(g?0:z.mark*(i[r]-(c.get(r)||0)))+(o[r]-(l.get(r)||0)),p===1&&s.has(t^1)&&(f+=z.bend)}for(let e of t.items)e.route&&!e.route.direct&&(f+=e.route.start.cost+e.route.finish.cost);return f}function Re(e,t){let n=new Map;for(let r of ze(e,t).values()){let e=je(r);if(!e)continue;let[t,i]=r.nets,a=t.id+`:`+i.id,o=n.get(a);n.set(a,{pair:r.nets,weight:(o?o.weight:0)+e})}return[...n.values()].sort((e,t)=>t.weight-e.weight||e.pair[0].id-t.pair[0].id||e.pair[1].id-t.pair[1].id).map(e=>e.pair)}function ze(e,t){let n=new Map;for(let r of Be(e,t,!0).values())Ve(r,[],n);return n}function Be(e,t,n){let{occupied:r}=e,i=new Map;for(let a of t)for(let t of a.items){if(!t.route||t.route.direct)continue;let o=new Set(at(e,t.route));for(let e of o){let s=e>>1;(!n||r[2*s]&&r[2*s+1])&&(o.has(2*s)&&o.has(2*s+1)||(i.has(s)||i.set(s,[]),i.get(s).push({item:t,net:a,layer:e&1})))}}return i}function Ve(e,t,n){let r=(e,t)=>{if(e.net===t.net||e.layer===t.layer)return;let[r,i]=e.net.id<t.net.id?[e,t]:[t,e],a=r.item.link.id+`\0`+i.item.link.id;n.has(a)||n.set(a,{nets:[r.net,i.net],count:0,shared:He(r.net,i.net)}),n.get(a).count+=1};for(let n=0;n<e.length;++n){for(let t=n+1;t<e.length;++t)r(e[n],e[t]);for(let i of t)r(e[n],i)}}function He(e,t){let n=e=>{let t=new Set([e.items[0].link.to.table+`.`+e.items[0].link.to.row]);for(let n of e.items)t.add(n.link.from.table+`.`+n.link.from.row);return t},r=n(e);for(let e of n(t))if(r.has(e))return!0;return!1}function Ue(e,t){let{occupied:n,claim:r,history:i}=e,a=new Set,o=0;for(let s of t)for(let t of[s.states,s.claims])for(let c of t)(n[c]>1||n[c]&&r[c])&&(a.add(s),i[c]+=e.cost.history/2,o+=1);return{nets:a,count:o}}function We(e,t,n){t.states=n,t.claims=rt(e,t);for(let t of n)e.occupied[t]+=1;for(let n of t.claims)e.claim[n]+=1;for(let n of t.items)Ge(e,t,n);t.dots=[];for(let n of t.junctions){let r=e.gx(n.cell),i=e.gy(n.cell);for(let n=-2;n<=2;++n)for(let a=-2;a<=2;++a){if(!e.inBounds(r+a,i+n))continue;let o=e.cell(r+a,i+n);e.dots[o]+=z.dot,t.dots.push([o,z.dot])}}}function Ge(e,t,n){let{marks:r,markRow:i}=e;if(n.route){for(let e of[n.route.start,n.route.finish])if(!t.marked.has(e)){t.marked.add(e);for(let n of e.markCells)i[n]=r[n]===0||i[n]===e.rowSide?e.rowSide:-2,r[n]+=1,t.marks.push(n)}}}function W(e,t){let{occupied:n,claim:r,marks:i,markRow:a,dots:o}=e;for(let e of t.states)--n[e];for(let e of t.claims)--r[e];t.claims=[];for(let e of t.marks)--i[e]===0&&(a[e]=-1);for(let[e,n]of t.dots)o[e]-=n;t.states=new Set,t.marks=[],t.marked=new Set,t.dots=[]}function G(e,t){if(t.before)for(let n of t.before)e.prior[n]+=Se;let n=new Set,r=new Map;r.runs=[],t.junctions=[];let i=new Set;for(let e of t.finishes.concat(t.items.flatMap(e=>e.starts))){for(let t of e.stub)i.add(t);for(let t of e.inner)i.add(t)}let a=new Map;for(let o of t.items)if(o.route=Qe(e,o,t)||Ke(e,o,t,n,r,i,a),o.route){Ge(e,t,o);for(let t of at(e,o.route))n.add(t);o.route.direct||(tt(e,o,r),a.set(o.route.finish.side,o.route.finish.slot))}if(We(e,t,n),t.before)for(let n of t.before)e.prior[n]-=Se}function Ke(e,t,n,r,i,a,o){let s=t.starts.map(t=>({state:2*t.entry,g:ae(e,t),pin:t})),c=new Map;for(let t of n.finishes){if(o.has(t.side)&&o.get(t.side)!==t.slot||n.barred&&n.barred.has(t))continue;let r=ae(e,t);c.set(2*t.entry,{extra:r,rest:0,ahead:-t.s,pin:t}),c.set(2*t.entry+1,{extra:r+z.bend,rest:0,limits:[t.limit],pin:t})}let l=new Set;for(let n of t.starts)for(let t of n.markCells)(e.x(t)-n.border)*n.s<=1.6&&l.add(t);for(let[t,n]of i){if(l.has(t))continue;let r=n.item.route.cells.length-1-n.at,i=z.join+z.trunkShare*r+Ze(e,t);c.set(2*t,{extra:i,rest:r,limits:n.limits,ahead:n.ahead,join:n}),c.set(2*t+1,{extra:i,rest:r,limits:n.limits,join:n})}let u=qe(e,n).concat(i.runs);t.most===void 0&&(t.most=Je(e,t,n,a));let d=n.finishes.map(t=>({ix:e.gx(t.entry),iy:e.gy(t.entry)})),f=[t.starts[0].rowSide>>1,n.finishes[0].rowSide>>1],p=(t,n)=>de(e,{sources:s,targets:c,forbidden:a,own:r,box:t,shapes:u,most:n,ends:d,rows:f}),m=Ye(e,[...s.map(e=>e.state),...c.keys()]),h=[e.gx0,e.gy0,e.gx1,e.gy1],g=t.free&&!t.free.every(t=>{let n=e.gx(t),r=e.gy(t);return n>=m[0]&&r>=m[1]&&n<=m[2]&&r<=m[3]}),_=p(g?h:m,t.most);if(!g&&(!_||Xe(e,_,t.starts,n.finishes)>2+t.hidden)){let e=p(h,t.most);e&&(!_||e.cost<_.cost)&&(_=e)}if(_||=(e.fails=(e.fails||0)+1,p(h,1/0)),!_)return null;let{states:v,source:y,target:b}=_,x=it(v),S=b.pin;if(b.join){let{item:e,at:r}=b.join;n.junctions.push({item:t,index:x.length-1,trunk:e,at:r,cell:x[x.length-1]}),x=x.concat(e.route.cells.slice(r+1)),S=e.route.finish}return{start:y.pin,finish:S,cells:x}}function qe(e,t){return t.finishes.map(t=>{let n=e.gx(t.entry),r=e.gy(t.entry);return{x0:n,x1:n,y0:r,y1:r,extra:t.cost}})}function Je(e,t,n,r){let i=t.starts.map(e=>({state:2*e.entry,g:e.cost,pin:e})),a=new Map;for(let e of n.finishes)a.set(2*e.entry,{extra:e.cost,ahead:-e.s,pin:e}),a.set(2*e.entry+1,{extra:e.cost+z.bend,pin:e});let o=qe(e,n),s=Ye(e,[...i.map(e=>e.state),...a.keys()]),c=e.work,l=de(e,{sources:i,targets:a,forbidden:r,box:s,shapes:o,still:!0});if(!l||Xe(e,l,t.starts,n.finishes)>2){let t=de(e,{sources:i,targets:a,forbidden:r,box:[e.gx0,e.gy0,e.gx1,e.gy1],shapes:o,still:!0});t&&(!l||t.cost<l.cost)&&(l=t)}return e.freeWork=(e.freeWork||0)+e.work-c,t.hidden=l?Xe(e,l,t.starts,n.finishes):0,l?(t.free=it(l.states),l.steps+Math.ceil((H.least+H.share*l.steps*T)/T)):1/0}function Ye(e,t){let n=1/0,r=1/0,i=-1/0,a=-1/0;for(let o of t){let t=o>>1,s=e.gx(t),c=e.gy(t);n=Math.min(n,s),i=Math.max(i,s),r=Math.min(r,c),a=Math.max(a,c)}return[Math.max(e.gx0,n-V),Math.max(e.gy0,r-V),Math.min(e.gx1,i+V),Math.min(e.gy1,a+V)]}function Xe(e,{states:t,source:n,target:r},i,a){let o=0;for(let n of t)e.inside[n>>1]&&(o+=1);let s=e=>Math.min(...e.map(e=>e.covered));return n.pin&&(o+=n.pin.covered-s(i)),r.pin&&(o+=r.pin.covered-s(a)),o}function Ze(e,t){let{occupied:n,marks:r}=e,i=e.gx(t),a=e.gy(t),o=0;for(let t=-2;t<=2;++t)for(let r=-2;r<=2;++r){let s=e.peek(i+r,a+t);s>=0&&(o+=n[2*s]+n[2*s+1])}return z.crowd*o+z.mark*r[t]}function Qe(e,t,n){for(let r of t.starts)if(!r.slot)for(let t of n.finishes){if(t.slot||r.s!==-t.s||(t.border-r.border)*r.s<=0||Math.abs(r.y-t.y)>he)continue;let n=(r.y+t.y)/2,[i,a]=et(e,r),[o,s]=et(e,t);if(n<Math.max(i,o)||n>Math.min(a,s))continue;let c=Math.round(n/T),l=Math.min(r.border,t.border),u=Math.max(r.border,t.border),d=[];for(let t=Math.floor(l/T)+1;t*T<u;++t)d.push(e.cell(t,c));let{base:f,occupied:p}=e;if(d.every(t=>{let n=e.x(t);return p[2*t]?!1:f[2*t]<z.touch||(n-l<.65||u-n<.65)&&f[2*t]<z.table}))return{start:r,finish:t,cells:[],between:d,direct:!0,y:n}}return null}var $e=.58;function et(e,t){let n=t.band>=0?t.band:$e,r=t.y-n,i=t.y+n;for(let n of e.boxes)if(!(t.s<0?n.right>t.border+1e-6:n.left<t.border-1e-6))for(let e of[n.top,n.bottom])e>t.y&&e<i&&(i=e-.02),e<t.y&&e>r&&(r=e+.02);return[r,i]}function tt(e,t,n){let{cells:r,start:i,finish:a}=t.route,o=t=>e.gx(t),s=t=>e.gy(t),c=0;for(;c+1<r.length&&s(r[c+1])===s(r[0]);)c+=1;let l=Math.abs(e.x(r[0])-i.border);c=Math.max(c,Math.ceil((_e-l)/T));let u=nt(e,r,i,a),d=null;for(let e=c;e<r.length;++e){let i=r[e];if(n.has(i)){d=null;continue}let l=e+1<r.length?s(r[e+1])===s(i)?o(r[e+1])-o(i):0:-a.s;n.set(i,{item:t,at:e,limits:u[e],ahead:l});let f=o(i),p=s(i),m=e>c?f-o(r[e-1])+2*(p-s(r[e-1])):0;!d||m!==d.way?(d={x0:f,x1:f,y0:p,y1:p,way:d?m:0,extra:0},n.runs.push(d)):d.way||(d.way=m),d.x0=Math.min(d.x0,f),d.x1=Math.max(d.x1,f),d.y0=Math.min(d.y0,p),d.y1=Math.max(d.y1,p),d.extra=z.join+z.trunkShare*(r.length-1-e),d.ex=f,d.ey=p,d.slope=z.trunkShare}}function nt(e,t,n,r){let i=Array(t.length).fill(null),a=[];for(let n=1;n<t.length;++n){if(e.gx(t[n])!==e.gx(t[n-1]))continue;let r=a[a.length-1];r&&r[1]===n-1?r[1]=n:a.push([n-1,n])}if(!a.length)return i;let o=([e,t],n)=>{for(let r=e;r<=t;++r)i[r]=(i[r]||[]).concat([n])};return o(a[0],n.limit),o(a[a.length-1],r.limit),i}function rt(e,t){let n=new Set;for(let r of t.items){if(!r.route||r.route.direct)continue;let{cells:t,start:i,finish:a}=r.route,o=[];for(let n=1;n<t.length;++n){if(e.gx(t[n])!==e.gx(t[n-1]))continue;let r=o[o.length-1];r&&r[1]===n-1?r[1]=n:o.push([n-1,n])}if(!o.length)continue;let s=([r,i],a)=>{if((a.at-e.x(t[r]))*a.s<=1e-9)return;let o=e.gx(t[r])+a.s;for(let a=r;a<=i;++a)n.add(2*e.cell(o,e.gy(t[a]))+1)};s(o[0],i.limit),s(o[o.length-1],a.limit)}for(let e of t.states)n.delete(e);return[...n]}function it(e){let t=[];for(let n of e){let e=n>>1;t[t.length-1]!==e&&t.push(e)}return t}function at(e,t){if(t.direct)return t.between.map(e=>2*e);let n=[],{cells:r,start:i,finish:a}=t;for(let e of i.stub)n.push(2*e);for(let e of a.stub)n.push(2*e);for(let t=0;t<r.length;++t){let i=r[t],a=t===0||e.gy(r[t-1])===e.gy(i),o=t===r.length-1||e.gy(r[t+1])===e.gy(i);(a||o)&&n.push(2*i),(!a||!o)&&n.push(2*i+1)}return n}var ot=Math.max(2,E+O)+T;function st(e,t,n){let r=t=>[e.gx(t),e.gy(t)],i=e=>({side:e.side,slot:e.slot,entry:r(e.entry)});return{boxes:new Map([...n].map(([e,t])=>[e,w(t)])),nets:new Map(t.map(e=>[e.key,{items:e.items.map(e=>({id:e.link.id,route:e.route&&{start:i(e.route.start),finish:i(e.route.finish),cells:e.route.cells.map(r),direct:e.route.direct?{y:e.route.y,between:e.route.between.map(r)}:null},free:e.free?e.free.map(r):null,most:e.most,hidden:e.hidden})),junctions:e.junctions.map(t=>({item:e.items.indexOf(t.item),index:t.index,trunk:e.items.indexOf(t.trunk),at:t.at,cell:r(t.cell)})),drawn:e.drawn||new Map}]))}}function ct(e,t,n,r){let i=([t,n])=>e.cell(t,n),a=new Set,o=[],s=e=>({left:e.left-ot,top:e.top-ot,right:e.right+ot,bottom:e.bottom+ot});for(let[e,t]of n){let n=w(t),i=r.boxes.get(e);i&&[`left`,`top`,`right`,`bottom`].every(e=>Math.abs(n[e]-i[e])<1e-9)||(a.add(e),o.push(s(n)),i&&o.push(s(i)))}for(let[e,t]of r.boxes)n.has(e)||(a.add(e),o.push(s(t)));let c=([e,t])=>{let n=e*T,r=t*T;return o.some(e=>n>=e.left&&n<=e.right&&r>=e.top&&r<=e.bottom)},l=(t,n)=>{let r=t.find(e=>e.side===n.side&&e.slot===n.slot);return r&&e.gx(r.entry)===n.entry[0]&&e.gy(r.entry)===n.entry[1]?r:null},u=new Set;for(let n of t){let t=r.nets.get(n.key);if(t){n.before=[];for(let r of t.items){if(!r.route)continue;let t=r.route.direct?r.route.direct.between:r.route.cells;n.before.push(...at(e,{cells:t.map(i),start:{stub:[]},finish:{stub:[]}}))}}if(!(t&&t.items.length===n.items.length&&n.items.every((e,r)=>{let i=t.items[r];if(i.id!==e.link.id||!i.route||a.has(e.link.from.table)||a.has(e.link.to.table))return!1;let o=i.route;return!l(e.starts,o.start)||!l(n.finishes,o.finish)?!1:!(o.direct?o.direct.between:o.cells).some(c)&&!(i.free||[]).some(c)}))){u.add(n);continue}n.items.forEach((e,r)=>{let a=t.items[r],o=a.route,s=l(e.starts,o.start),c=l(n.finishes,o.finish);e.route=o.direct?{start:s,finish:c,cells:[],between:o.direct.between.map(i),direct:!0,y:o.direct.y}:{start:s,finish:c,cells:o.cells.map(i)},e.free=a.free?a.free.map(i):void 0,e.most=a.most,e.hidden=a.hidden}),n.junctions=t.junctions.map(e=>({item:n.items[e.item],index:e.index,trunk:n.items[e.trunk],at:e.at,cell:i(e.cell)})),n.kept=t.drawn;let o=new Set;for(let t of n.items)for(let n of at(e,t.route))o.add(n);We(e,n,o)}return u}var lt=.5,ut=.6,K=.5,dt=.3,ft=1,pt=.04,mt=1,ht=6,gt=3,_t=1.2,vt=1,yt=1.5,bt=.6,xt=3,St=6.6,Ct=4,wt=40,Tt=.05;function Et(e,t,n,r,i=[]){let a=(t,n)=>n===0?t.v>=0?e[t.v].u:t.x:t.h>=0?e[t.h].u:t.y,o=[];for(let s=0;s<Ct;++s){let c=+(s%2==0),l=e.filter(e=>e.axis===c);for(let e of l)e.a=1/0,e.b=-1/0;for(let n of t){let t=e[n.v];if(t.axis!==c)continue;let r=a(n.a,c),i=a(n.b,c);t.a=Math.min(t.a,r,i),t.b=Math.max(t.b,r,i)}let u=l.filter(e=>e.a<=e.b);if(!u.length)continue;for(let e of u)e.pass=s,e.ruleLo=-1/0,e.ruleHi=1/0,e.below=[],e.above=[],e.limits=[],e.walls=[],e.jogs=[],e.inLine=[];for(let t of n){let n=e[t.v];n.pass===s&&(n.ruleLo=Math.max(n.ruleLo,t.lo),n.ruleHi=Math.min(n.ruleHi,t.hi))}let d=new Set;for(let n of t){if(e[n.v].axis===c||!n.before||!n.after)continue;let t=c===1?n.a.v:n.a.h,r=c===1?n.b.v:n.b.h;if(t<0||r<0||t===r||Math.abs(e[t].u-e[r].u)>=vt)continue;let i=e[n.v].u,o=e=>a(e,c)-i;o(n.before)*o(n.after)>=0||(e[t].pass===s&&e[t].jogs.push(e[r]),e[r].pass===s&&e[r].jogs.push(e[t]),d.add(t+`,`+r).add(r+`,`+t))}let f=u.slice().sort((e,t)=>e.u-t.u),p=new Map(e.map((e,t)=>[e,t])),m=[],h=(e,t,n,r,i,a,o)=>{let s={p:e,q:t,want:n,push:r,kind:i,dot:a,span:o};e.above.push(s),t.below.push(s),m.push(s)};for(let e=0;e<f.length;++e){let t=f[e];for(let n=e+1;n<f.length;++n){let e=f[n];if(e.u-t.u>St)break;let r=Math.max(t.a-e.b,e.a-t.b);if(r>bt){r<gt&&e.u-t.u<_t&&t.net!==e.net&&(t.inLine.push({v:e,side:1}),e.inLine.push({v:t,side:-1}));continue}let i=d.has(p.get(t)+`,`+p.get(e)),a=i?0:t.net===e.net?ut:lt,o=[Math.max(t.a,e.a),Math.min(t.b,e.b)];h(t,e,a,!i,`sep`,null,[Math.min(...o),Math.max(...o)])}}for(let t of i){let n=e[c===1?t.v:t.h],r=e[c===1?t.h:t.v].u;if(n.pass!==s)continue;let i=[r-K,r+K];for(let e of u)e.net===t.net||e.a>r+K||e.b<r-K||(e.u<n.u||e.u===n.u&&p.get(e)<p.get(n)?h(e,n,K,!0,`dot`,n,i):h(n,e,K,!0,`dot`,n,i))}for(let e of r()){let t=c===1?e.top:e.left,n=c===1?e.bottom:e.right,r=c===1?e.left:e.top,i=c===1?e.right:e.bottom,a=e.keep?e.keep[c===1?0:1]:dt;for(let o of u){if(e.net>=0&&e.net===o.net||o.a>n+.3||o.b<t-.3)continue;let s=o.a<n-.01&&o.b>t+.01;if(o.u<=r)s&&o.limits.push({side:1,at:r-a,o:e,span:[t,n]}),o.walls.push({at:r,side:1,push:Math.max(e.push,a)});else if(o.u>=i)s&&o.limits.push({side:-1,at:i+a,o:e,span:[t,n]}),o.walls.push({at:i,side:-1,push:Math.max(e.push,a)});else if(s){let a=o.u-r<i-o.u?r-dt:i+dt;Math.abs(a-o.u)<1.5&&o.walls.push({at:a,side:0,push:0}),e.net>=0&&o.limits.push({side:0,at:[r,i],o:e,span:[t,n]})}}}Dt(f,m);for(let e of m)e.sep=Math.min(Math.max(0,e.q.u-e.p.u),e.want);for(let e of u){e.lo=e.u-xt,e.hi=e.u+xt,e.wallLo=-1/0,e.wallHi=1/0;for(let t of e.limits)t.side>0?e.wallHi=Math.min(e.wallHi,Math.max(e.u,t.at)):t.side<0&&(e.wallLo=Math.max(e.wallLo,Math.min(e.u,t.at)))}for(let e=0;e<wt;++e){let e=0;for(let t of u){let n=-1/0,r=1/0;for(let e of t.below)n=Math.max(n,e.p.u+e.sep);for(let e of t.above)r=Math.min(r,e.q.u-e.sep);let i=Math.max(t.lo,t.ruleLo,t.wallLo,n),a=Math.min(t.hi,t.ruleHi,t.wallHi,r),o=i<=a?At(t,i,a):Ot(t.u,t.ruleLo,t.ruleHi);e=Math.max(e,Math.abs(o-t.u)),t.u=o}if(e<.004)break}o=o.filter(e=>e.v.axis!==c);for(let e of m)e.q.u-e.p.u<e.want-Tt&&o.push({kind:e.kind,v:e.p,w:e.q,dot:e.dot,at:e.span});for(let e of u)for(let t of e.limits)t.o.net<0||(t.side>0?e.u-t.at:t.side<0?t.at-e.u:Math.min(e.u-t.at[0],t.at[1]-e.u))>Tt&&o.push({kind:`wall`,v:e,o:t.o,at:t.span})}return o}function Dt(e,t){let n=new Map(e.map(e=>[e,e])),r=e=>{for(;n.get(e)!==e;)n.set(e,n.get(n.get(e))),e=n.get(e);return e};for(let e of t)n.set(r(e.p),r(e.q));let i=new Map;for(let t of e){let e=r(t);i.has(e)||i.set(e,[]),i.get(e).push(t)}for(let e of t)e.now=Math.min(Math.max(0,e.q.u-e.p.u),e.want);for(let e of i.values()){let t=e.map(e=>e.u),n=[[e=>e.want,!0],[e=>e.now,!0],[e=>e.now,!1]];for(let[r,i]of n){e.forEach((e,n)=>{e.u=t[n]});let n=e=>i?e.limits.reduce((t,n)=>n.side<0?Math.max(t,Math.min(n.at,e.ruleHi)):t,e.ruleLo):e.ruleLo,a=e=>i?e.limits.reduce((t,n)=>n.side>0?Math.min(t,Math.max(n.at,e.ruleLo)):t,e.ruleHi):e.ruleHi;for(let t of e){let e=Math.max(t.u,n(t));for(let n of t.below)e=Math.max(e,n.p.u+r(n));t.u=e}for(let t=e.length-1;t>=0;--t){let n=e[t],i=Math.min(n.u,a(n));for(let e of n.above)i=Math.min(i,e.q.u-r(e));n.u=i}if(e.every(e=>e.u>=n(e)-1e-6&&e.below.every(t=>e.u-t.p.u>=r(t)-1e-6)))break;if(!i)for(let t of e)t.u=Ot(t.u,t.ruleLo,t.ruleHi)}}}var Ot=(e,t,n)=>Math.max(t,Math.min(n,e));function kt(e,t){let n=2*(e.held?ht:e.end?mt:pt)*(t-e.home);for(let r of e.inLine){let e=(r.v.u-t)*r.side;e<_t&&(n+=r.side*2*(_t-e))}for(let r of e.below){let e=t-r.p.u;r.push&&e<ft&&(n-=2*(ft-e))}for(let r of e.above){let e=r.q.u-t;r.push&&e<ft&&(n+=2*(ft-e))}for(let r of e.jogs)n+=2*yt*(t-r.u);for(let r of e.walls)if(r.side===0)n+=8*(t-r.at);else if(r.side>0){let e=r.at-t;e<r.push&&(n+=2*(r.push-e))}else{let e=t-r.at;e<r.push&&(n-=2*(r.push-e))}return n}function At(e,t,n){if(kt(e,t)>=0)return t;if(kt(e,n)<=0)return n;let r=t,i=n;for(let t=0;t<24;++t){let t=(r+i)/2;kt(e,t)>0?i=t:r=t}return(r+i)/2}var jt=.6,Mt=.5;function Nt(e,t,n=[]){let r={},i={},a=It(e,t),o=[],s=[],c=[],l=[],u=[],d=[],f=[];for(let n of t){let t=[];for(let a of n.items){if(!a.route)continue;let{start:o,finish:s}=a.route;if(a.route.direct){let e=zt(a.route);i[a.link.id]=e,r[a.link.id]=Wt(e.map(([e,t])=>({x:e,y:t})),()=>0);let t=a.route.y;u.push(Lt(o,t,n.id),Lt(s,t,n.id));continue}let{cells:c}=a.route,f=[{ix:o.border/T,iy:o.iy}];for(let t of c)f.push({ix:e.gx(t),iy:e.gy(t)});f.push({ix:s.border/T,iy:s.iy});let p=[],m=0;for(let e=1;e<f.length;++e){let t=f[e].iy===f[e-1].iy?0:1;if((e===f.length-1?-1:f[e+1].iy===f[e].iy?0:1)!==t){let n=f[m],r=f[e];p.push({item:a,axis:t,line:t===0?n.iy:n.ix,lo:t===0?Math.min(n.ix,r.ix):Math.min(n.iy,r.iy),hi:t===0?Math.max(n.ix,r.ix):Math.max(n.iy,r.iy),pins:[]}),m=e}}p[0].pins.push(o),p[p.length-1].pins.push(s),t.push(...p),l.push({item:a,net:n,runs:p}),d.push({pin:o,run:p[0],net:n.id},{pin:s,run:p[p.length-1],net:n.id})}let s=new Map;for(let e of t){let t=e.axis+`:`+e.line;s.has(t)||s.set(t,[]),s.get(t).push(e)}n.lines=new Map,n.drawn=new Map;for(let[t,r]of s){r.sort((e,t)=>e.lo-t.lo);let i=null,s=[];for(let e of r)(!i||e.lo>i.hi+1e-9)&&(i={lo:e.lo,hi:e.hi,pieces:[]},s.push(i)),i.hi=Math.max(i.hi,e.hi),i.pieces.push(e);n.lines.set(t,s);for(let r of s){let{axis:i,line:s}=r.pieces[0],l=r.pieces.flatMap(e=>e.pins),u=s*T,d=u;if(r.v=o.length,l.length){let t=new Set(l.map(e=>a(e)));d=t.size===1?[...t][0]:u;let n=Math.max(...l.map(t=>et(e,t)[0])),i=Math.min(...l.map(t=>et(e,t)[1]));n>i&&(n=i=d),c.push({v:r.v,lo:n,hi:i})}let f=t+`:`+r.lo+`:`+r.hi,p=n.kept?n.kept.get(f):void 0;p!==void 0&&(d=p),o.push({axis:i,u:d,home:d,end:l.length>0,held:p!==void 0,net:n.id,line:s,from:r.lo,to:r.hi,id:f});for(let e of r.pieces)e.v=r.v}}for(let t of n.junctions){let r=e.gx(t.cell),i=e.gy(t.cell),a=Pt(n,0,i,r),o=Pt(n,1,r,i);a>=0&&o>=0&&f.push({h:a,v:o,net:n.id})}}for(let e of l){let{start:t,finish:n}=e.item.route,r=[{h:e.runs[0].v,v:-1,x:t.border,y:0}];for(let t=0;t+1<e.runs.length;++t){let n=e.runs[t],i=e.runs[t+1];r.push(n.axis===0?{h:n.v,v:i.v}:{h:i.v,v:n.v})}r.push({h:e.runs[e.runs.length-1].v,v:-1,x:n.border,y:0}),e.corners=r;for(let t=0;t<e.runs.length;++t)s.push({v:e.runs[t].v,a:r[t],b:r[t+1],before:r[t-1]||null,after:r[t+2]||null});e.runs.length>1&&(c.push(Ft(e.runs[1].v,t)),c.push(Ft(e.runs[e.runs.length-2].v,n)))}let p=e.boxes.map(e=>({...e,net:-1,push:1.2})),m=e=>({x:e.v>=0?o[e.v].u:e.x,y:e.h>=0?o[e.h].u:e.y}),h=()=>d.map(({pin:e,run:t,net:n})=>Lt(e,o[t.v].u,n)),g=Et(o,s,c,()=>p.concat(u,h()),f);for(let e of o)t[e.net].drawn.set(e.id,e.u);for(let t of g)n.push(...Rt(e,t));let _=new Set(f.map(e=>e.h+`,`+e.v)),v=new Map;for(let e of l){e.points=e.corners.map(m);let t=Bt(e.points,e.item.route.start.least,e.item.route.finish.least);for(let n=1;n<e.corners.length-1;++n){let r=e.corners[n].h+`,`+e.corners[n].v,i=_.has(r)?0:t[n-1];v.set(r,Math.min(v.has(r)?v.get(r):1/0,i))}}for(let e of l){let t=t=>v.get(e.corners[t].h+`,`+e.corners[t].v);r[e.item.link.id]=Wt(e.points,t),i[e.item.link.id]=e.points.map((n,r)=>r===0||r===e.points.length-1?[n.x,n.y]:[n.x,n.y,t(r)])}return{routes:r,junctions:f.map(e=>({...m(e),links:t[e.net].items.map(e=>e.link.id)})),lines:i,radius:jt}}function Pt(e,t,n,r){let i=e.lines.get(t+`:`+n);if(!i)return-1;for(let e of i)if(r>=e.lo-1e-9&&r<=e.hi+1e-9)return e.v;return-1}function Ft(e,t){return t.s>0?{v:e,lo:t.border+t.least,hi:1/0}:{v:e,lo:-1/0,hi:t.border-t.least}}function It(e,t){let n=new Map;for(let r of t)for(let t of r.items){if(!t.route||t.route.direct)continue;let{cells:r,start:i,finish:a}=t.route;for(let[t,o]of[[i,r],[a,r.slice().reverse()]]){n.has(t.rowSide)||n.set(t.rowSide,{y:t.y,ends:new Map});let r=n.get(t.rowSide).ends;if(r.has(t.track))continue;let i=1;for(;i<o.length&&e.gy(o[i])===e.gy(o[0]);)i+=1;let a=i<o.length?Math.sign(e.gy(o[i])-e.gy(o[0])):0,s=Math.abs(e.x(o[i-1])-t.border);r.set(t.track,{track:t.track,way:a,out:s})}}let r=new Map;for(let[e,{y:t,ends:i}]of n){let n=[...i.values()].sort((e,t)=>e.way-t.way||(e.way<0?e.out-t.out:e.way>0?t.out-e.out:0)||e.track-t.track),a=n.length,o=a>1?2*Mt/(a-1):0;r.set(e,new Map(n.map((e,n)=>[e.track,t+(n-(a-1)/2)*o])))}return e=>r.get(e.rowSide).get(e.track)}function Lt(e,t,n){let r=e.border+e.s*E;return{left:Math.min(e.border,r),right:Math.max(e.border,r),top:t-D,bottom:t+D,net:n,push:.6,keep:[O,.3]}}function Rt(e,{kind:t,v:n,w:r,dot:i,at:a}){let o=(t,[n,r])=>{let i=t.axis===0?0:1,a=[],o=Math.max(t.from,Math.floor(n/T)-1),s=Math.min(t.to,Math.ceil(r/T)+1);for(let n=Math.ceil(o-1e-9);n<=s+1e-9;++n){let r=t.axis===0?e.peek(n,t.line):e.peek(t.line,n);r>=0&&a.push(2*r+i)}return a},s=e=>({kind:t,net:e.net,states:o(e,a),at:e.axis===0?[a[0],e.u]:[e.u,a[0]]});return t===`wall`?[s(n)]:t===`dot`?[s(i===n?r:n)]:[s(n),s(r)]}function zt(e){let{start:t,finish:n,y:r}=e,i=t.border,a=n.border,o=t.s,s=Math.max(t.least,n.least);return(a-i)*o>=s?[[i,r],[a,r]]:[[i,r],[i+o*t.least,r,0],[a-o*n.least,r,0],[a,r]]}function Bt(e,t,n){let r=e.length,i=[];for(let a=1;a<r-1;++a){let o=e[a-1],s=e[a],c=e[a+1],l=Math.hypot(s.x-o.x,s.y-o.y),u=Math.hypot(c.x-s.x,c.y-s.y),d=a===1?l-t:l/2,f=a===r-2?u-n:u/2;i.push(Math.max(0,Math.min(jt,d,f)))}return i}var Vt=3,Ht=Math.PI/2/Vt,Ut=1/Math.cos(Ht/2);function Wt(e,t){let n=[[`M`,e[0].x,e[0].y]],r=e.length;for(let i=1;i<r-1;++i){let r=e[i-1],a=e[i],o=e[i+1],s=Math.hypot(a.x-r.x,a.y-r.y),c=Math.hypot(o.x-a.x,o.y-a.y);if(s<1e-9||c<1e-9)continue;let l=t(i),u=(a.x-r.x)/s,d=(a.y-r.y)/s,f=(o.x-a.x)/c,p=(o.y-a.y)/c;if(n.push([`L`,a.x-u*l,a.y-d*l]),l<=0)continue;let m=a.x-u*l+f*l,h=a.y-d*l+p*l,g=(e,t)=>[m+t*l*(-f*Math.cos(e)+u*Math.sin(e)),h+t*l*(-p*Math.cos(e)+d*Math.sin(e))];for(let e=0;e<Vt;++e)n.push([`Q`,...g((e+.5)*Ht,Ut),...g((e+1)*Ht,1)])}return n.push([`L`,e[r-1].x,e[r-1].y]),n}var Gt=2,Kt=3;function qt(){let e=te();return function(t,n={}){let r=performance.now(),i=0,a=t=>{if(!n.phase)return;let a=performance.now();n.phase(t,a-r,e.work-i),r=a,i=e.work},{tables:o,links:s}=Yt(t);if(!o.size)return Jt({routes:{},junctions:[],lines:{},radius:jt},null);e.reset([...o.values()].map(w)),e.debug=n.debug||null,e.fails=0,e.freeWork=0;let c=U({links:s},e,o),l=n.previous&&n.previous.memo,u=l?ct(e,c,o,l):null;a(`grid`),Ce(e,c,u);for(let t=0;u&&t<Kt;++t){let t=Te(e,c).filter(e=>!u.has(e));if(!t.length)break;for(let e of t)u.add(e);Ce(e,c,u)}a(`negotiate`),we(e,c,u),a(`refine`),Ee(e,c,u),a(`untangle`),n.inspect&&n.inspect(e,c);let d=e=>u?e.filter(e=>u.has(c[e.net])):e,f=[],p=Nt(e,c,f),m=c.map(e=>e.drawn);f=d(f),a(`draw`);for(let t=0;t<Gt&&f.length;++t){let n=Oe(e,c),{price:r,undo:i}=De(e,c,f,u);if(r>2*z.cross*f.length){i();break}let a=[],o=Nt(e,c,a);if(a=d(a),e.debug){let n=e=>e.map(e=>`${e.kind} ${c[e.net].items[0].link.id} (${e.at.map(e=>e.toFixed(1))})`).join(`, `);e.debug(`check ${t}: faults ${f.length} -> ${a.length}, price ${r.toFixed(1)}: ${n(f)} -> ${n(a)}`)}if(a.length<f.length&&Oe(e,c)<=n&&r<=2*z.cross*(f.length-a.length))p=o,f=a,m=c.map(e=>e.drawn);else{i();break}}c.forEach((e,t)=>{e.drawn=m[t]}),a(`check`);for(let e of s)p.routes[e.id]||Xt(e,o,p);return n.stats&&n.stats({fails:e.fails,work:e.work,searches:e.searches,freeWork:e.freeWork,tiles:e.tiles,routed:u?u.size:c.length,nets:c.length}),Jt(p,st(e,c,o))}}function Jt(e,t){return Object.defineProperty(e,"memo",{value:t,enumerable:!1})}function Yt(e){let t=new Map,n=e=>typeof e==`number`&&Number.isFinite(e);for(let r of e&&e.tables||[])!r||r.id===void 0||!n(r.x)||!n(r.y)||!n(r.width)||!n(r.height)||r.width<0||r.height<0||t.has(r.id)||t.set(r.id,r);let r=e=>{let r=e&&t.get(e.table);return r&&Array.isArray(r.rows)&&r.rows.find(t=>t&&t.name===e.row&&n(t.y))},i=[],a=new Set;for(let t of e&&e.links||[]){if(!t||t.id===void 0||a.has(t.id)||!r(t.from)||!r(t.to))continue;a.add(t.id);let e=e=>({...e,y:n(e.y)?e.y:r(e).y,band:n(r(e).band)?Math.max(0,r(e).band):-1});i.push({...t,from:e(t.from),to:e(t.to)})}return{tables:t,links:i}}function Xt(e,t,n){let r=t.get(e.from.table),i=t.get(e.to.table),a=r.x+r.width/2,o=e.from.y,s=i.x-i.width/2,c=e.to.y;n.routes[e.id]=[[`M`,a,o],[`L`,a+2,o],[`C`,a+6,o,s-6,c,s-2,c],[`L`,s,c]],n.lines[e.id]=[[a,o],[a+2,o,0],[s-2,c,0],[s,c]]}var Zt=`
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
  }`,Qt=`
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
  }`,$t={name:`routes`,attach(e,t={}){let n=t.kind||(()=>``),r=t.otherwise===void 0?null:t.otherwise,i=t.dot===void 0?.3:t.dot,a=h(),o=qt(),s=null,c=new Map,l=[],u=!0,d=0,f=0,p=!1,m=``;return e.onFrame(e=>{(e.positions||e.structure||e.nodes)&&(u=!0,g())}),e.on(`dragend`,()=>{u=!0,g()}),_(),{route:()=>_(!0),through:e=>c.has(e)?c.get(e).through:null,junctions:()=>l.slice(),dispose(){p=!0,clearTimeout(d)}};function h(){let t=e.gl,n=null,r=null,i=[],a=0,o=new Float32Array;return e.addLayer({order:-1,under:!0,draw(c){if(!i.length||!(a>0))return;n||s();let l=e.linkShapes(),u=new Map(l.links.map((e,t)=>[e,t]));o.length!==i.length*6*9&&(o=new Float32Array(i.length*6*9));let d=0;i.forEach(e=>{let t=e.links.length?u.get(e.links[0]):void 0,n=t===void 0?255:l.colors[t];[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]].forEach(t=>{o.set([e.x,e.y,a,(n>>>24&255)/255,(n>>>16&255)/255,(n>>>8&255)/255,(n&255)/255,t[0],t[1]],d),d+=9})}),t.disable(t.DEPTH_TEST),t.useProgram(n.id),t.uniformMatrix4fv(n.mvp,!1,c.mvp),t.bindBuffer(t.ARRAY_BUFFER,r),t.bufferData(t.ARRAY_BUFFER,o,t.DYNAMIC_DRAW),[[n.dot,3,0],[n.color,4,3],[n.corner,2,7]].forEach(([e,n,r])=>{t.enableVertexAttribArray(e),t.vertexAttribPointer(e,n,t.FLOAT,!1,36,r*4)}),t.drawArrays(t.TRIANGLES,0,i.length*6),[n.dot,n.color,n.corner].forEach(e=>t.disableVertexAttribArray(e))},dispose(){n&&t.deleteProgram(n.id),r&&t.deleteBuffer(r)}}),{set(t,n){i=t,a=n,e.requestFrame()}};function s(){t.getExtension(`OES_standard_derivatives`);let e=t.createProgram();if([[t.VERTEX_SHADER,Zt],[t.FRAGMENT_SHADER,Qt]].forEach(([n,r])=>{let i=t.createShader(n);if(t.shaderSource(i,r),t.compileShader(i),!t.getShaderParameter(i,t.COMPILE_STATUS))throw Error(`routeLinks: a dot shader does not compile: `+t.getShaderInfoLog(i));t.attachShader(e,i),t.deleteShader(i)}),t.linkProgram(e),!t.getProgramParameter(e,t.LINK_STATUS))throw Error(`routeLinks: the dot program does not link: `+t.getProgramInfoLog(e));n={id:e,mvp:t.getUniformLocation(e,`modelViewProjection`),dot:t.getAttribLocation(e,`dot`),color:t.getAttribLocation(e,`color`),corner:t.getAttribLocation(e,`corner`)},r=t.createBuffer()}}function g(){d||p||(d=setTimeout(()=>{d=0,u&&!p&&_()},Math.max(0,f-performance.now())))}function _(t){u=!1;let n=performance.now(),{scene:d,links:p}=v(),h=JSON.stringify(d);if(h===m&&t!==!0)return;m=h;let g=o(d,{previous:s});s=g,c=new Map,p.forEach((e,t)=>{let n=g.lines[t];if(n&&n.length>=2){let t=n.length>2?n.slice(1,-1):[[(n[0][0]+n[1][0])/2,(n[0][1]+n[1][1])/2]];c.set(e,{through:t.map(e=>[e[0],-e[1]]),corners:t.map(e=>e.length>2?e[2]:null)})}}),l=(g.junctions||[]).map(e=>({x:e.x,y:-e.y,links:(e.links||[]).map(e=>p[e]).filter(Boolean)})),a.set(l,i),e.view.setDrawing({linkPath:e=>c.get(e)||r,linkCorner:{scene:g.radius}});let _=performance.now()-n;f=performance.now()+2*_,e.emit(`routes`,{ms:_,routed:c.size,junctions:l.length})}function v(){let{nodes:t,shapes:r}=e.nodeShapes(),i=e.layout,a=new Map;t.forEach((e,t)=>{let n=i&&i.getNodePosition(e.id);if(!n)return;let o=r[2*t],s=r[2*t+1];s>0||(s=o),o>0&&a.set(e.id,{id:e.id,x:n.x,y:-n.y,width:o,height:s,rows:[],boxed:r[2*t+1]>0})});let o=[],s=[];return e.graph.forEachLink(e=>{let t=y(e,`from`,a),r=y(e,`to`,a);t&&r&&(s.push({id:o.length,from:t,to:r,kind:String(n(e))}),o.push(e))}),{scene:{tables:[...a.values()],links:s},links:o}}function y(t,n,r){let i=r.get(n===`to`?t.toId:t.fromId);if(!i||!i.boxed)return null;let a=e.linkEndShapes(t,n),o=a&&a.filter(e=>e.facing&&e.facing[0]!==0&&!e.facing[1]);if(!o||!o.length)return null;let s=i.y-o[0].y,c=String(Math.round(s*1e3));return i.rows.some(e=>e.name===c)||i.rows.push({name:c,y:s,band:.5*(o[0].height||0)}),{table:i.id,row:c,y:s}}}},en={'"':`"`,"`":"`","[":`]`};function tn(e){let t=[],n=0,r=e.length;for(;n<r;){let i=e[n];if(i===` `||i===`	`||i===`
`||i===`\r`||i===`\f`)n+=1;else if(i===`-`&&e[n+1]===`-`)n=nn(e,n);else if(i===`#`&&(n===0||e[n-1]===`
`))n=nn(e,n);else if(i===`/`&&e[n+1]===`*`){let t=e.indexOf(`*/`,n+2);n=t<0?r:t+2}else if(i===`'`){let i=n+1;for(;i<r&&(e[i]!==`'`||e[i+1]===`'`);)i+=e[i]===`'`||e[i]===`\\`?2:1;let a=Math.min(i+1,r);t.push({kind:`string`,text:e.slice(n,a),start:n,end:a}),n=a}else if(i===`$`&&/^\$[A-Za-z_]*\$/.test(e.slice(n,n+64))){let i=e.slice(n,e.indexOf(`$`,n+1)+1),a=e.indexOf(i,n+i.length),o=a<0?r:a+i.length;t.push({kind:`string`,text:i,start:n,end:o}),n=o}else if(en[i]&&!(i===`[`&&/[\]\d]/.test(e[n+1]||``))){let a=en[i],o=n+1,s=``;for(;o<r;)if(e[o]===a&&e[o+1]===a)s+=a,o+=2;else{if(e[o]===a)break;s+=e[o],o+=1}let c=Math.min(o+1,r);t.push({kind:`name`,text:s,quoted:!0,start:n,end:c}),n=c}else if(/[A-Za-z_0-9\u0080-￿]/.test(i)){let i=n+1;for(;i<r&&/[A-Za-z_0-9$\u0080-￿]/.test(e[i]);)i+=1;t.push({kind:`name`,text:e.slice(n,i),start:n,end:i}),n=i}else t.push({kind:`mark`,text:i,start:n,end:n+1}),n+=1}return t}function nn(e,t){let n=e.indexOf(`
`,t);return n<0?e.length:n+1}var q=(e,t)=>e&&e.kind===`name`&&!e.quoted&&e.text.toUpperCase()===t,J=(e,t)=>e&&e.kind===`mark`&&e.text===t;function Y(e){return e?e.kind===`name`?e.text:e.kind===`string`&&e.text[0]===`'`?e.text.slice(1,-1).replace(/''/g,`'`):null:null}var X=(e,t)=>e===t||e.toLowerCase()===t.toLowerCase();function rn(e,t){let n=[],r=[],i=0,a=e=>n.push({tokens:r,start:r[0].start,sql:t.slice(r[0].start,e.end)});for(let t of e)J(t,`(`)&&(i+=1),J(t,`)`)&&(i=Math.max(0,i-1)),J(t,`;`)&&i===0?(r.length&&a(t),r=[]):r.push(t);return r.length&&a(r[r.length-1]),n}function an(e,t){let n=``;for(let r=0;r<e.length;r++){let i=t.slice(e[r].start,e[r].end).replace(/\s+/g,` `),a=r>0&&e[r-1].end<e[r].start?` `:``;if(n.length+a.length+i.length>80)return(n||i.slice(0,80))+` …`;n+=a+i}return n}function on(e){let t=[],n=[],r=0;for(let i of e)J(i,`(`)&&(r+=1),J(i,`)`)&&--r,J(i,`,`)&&r===0?(t.push(n),n=[]):n.push(i);return n.length&&t.push(n),t}function sn(e){let t=0,n={peek:(n=0)=>e[t+n],next:()=>e[t++],done:()=>t>=e.length,take(...n){return n.every((n,r)=>q(e[t+r],n))?(t+=n.length,!0):!1},takeMark(n){return J(e[t],n)?(t+=1,!0):!1},rest(){let n=e.slice(t);return t=e.length,n},name(){let n=[];do{let r=Y(e[t]);if(r===null)break;n.push(r),t+=1}while(J(e[t],`.`)&&(t+=1));return n.length?{name:n[n.length-1],schema:n.length>1?n[n.length-2]:null}:null},list(){if(!J(e[t],`(`))return null;let n=t,r=0;for(;t<e.length;){let n=e[t++];if(J(n,`(`)&&(r+=1),J(n,`)`)&&--r,r===0)break}return on(e.slice(n+1,r===0?t-1:t))},names(){let e=n.list();return e?e.map(e=>Y(e[0])).filter(Boolean):null}};return n}var cn=new Set([`NOT`,`NULL`,`DEFAULT`,`PRIMARY`,`REFERENCES`,`UNIQUE`,`CHECK`,`CONSTRAINT`,`COLLATE`,`GENERATED`,`AUTO_INCREMENT`,`AUTOINCREMENT`,`COMMENT`,`ON`,`IDENTITY`,`CHARSET`,`AS`,`ENCODE`,`DISTKEY`,`SORTKEY`,`INVISIBLE`,`VISIBLE`,`STORED`,`VIRTUAL`,`WITHOUT`]),ln=new Set([`CONSTRAINT`,`PRIMARY`,`FOREIGN`,`UNIQUE`,`CHECK`,`EXCLUDE`,`LIKE`]),un=new Set([`KEY`,`INDEX`,`FULLTEXT`,`SPATIAL`]),dn={fts3:[`content`,`segments`,`segdir`,`docsize`,`stat`],fts4:[`content`,`segments`,`segdir`,`docsize`,`stat`],fts5:[`data`,`idx`,`content`,`docsize`,`config`],rtree:[`node`,`parent`,`rowid`],rtree_i32:[`node`,`parent`,`rowid`],geopoly:[`node`,`parent`,`rowid`]};function fn(e){let t=e[0];if(!t||t.kind!==`name`||t.quoted)return!1;let n=t.text.toUpperCase();if(ln.has(n))return!0;if(n===`PERIOD`)return q(e[1],`FOR`);if(!un.has(n))return!1;let r=1;if((q(e[r],`KEY`)||q(e[r],`INDEX`))&&(r+=1),e[r]&&e[r].kind===`name`&&!q(e[r],`USING`)&&(r+=1),q(e[r],`USING`))return!0;let i=e[r+1];return J(e[r],`(`)&&!!i&&!/^\d/.test(i.text)&&!q(i,`MAX`)}function pn(e){let t=0;for(let n of e)if(J(n,`(`)&&(t+=1),J(n,`)`)&&--t,J(n,`=`)&&t===0)return!0;return!1}function mn(e){if(typeof e!=`string`)throw Error(`readSchema() takes the text of SQL statements`);let t=[],n=new Map,r=[],i=[],a=[],o=[],s=[],c=[],l=[],u=(e,t)=>(t?t+`.`:``)+e,d=e=>n.get(u(e.name,e.schema))||(e.schema?n.get(e.name):t.find(t=>t.name===e.name))||t.find(t=>X(t.name,e.name)&&(!e.schema||!t.schema||X(t.schema,e.schema))),f=e=>{let t=u(e.name,e.schema);return l.some(t=>X(t.name,e.name))?`the table ${t} is not drawn`:`there is no table ${t} in the text`};for(let t of rn(tn(e),e)){let n=sn(t.tokens),r=(n,r)=>{c.push({at:t.start,text:an(t.tokens,e),why:n}),r&&l.push(r)};if(n.take(`CREATE`)){if(n.take(`OR`,`REPLACE`),n.take(`GLOBAL`)||n.take(`LOCAL`)||q(n.peek(),`TEMPORARY`)||q(n.peek(),`TEMP`)){n.take(`TEMPORARY`)||n.take(`TEMP`),n.take(`UNLOGGED`),n.take(`TABLE`)&&r(`a temporary table`,(n.take(`IF`,`NOT`,`EXISTS`),n.name()));continue}if(n.take(`UNLOGGED`)||n.take(`FOREIGN`),n.take(`VIRTUAL`))n.take(`TABLE`)&&p(n,t,r,!0);else if(n.take(`MATERIALIZED`))n.take(`VIEW`)&&i.push(n.name());else if(n.take(`VIEW`))i.push((n.take(`IF`,`NOT`,`EXISTS`),n.name()));else if(n.take(`TABLE`))p(n,t,r,!1);else{let e=n.take(`UNIQUE`);n.take(`CLUSTERED`)||n.take(`NONCLUSTERED`)||n.take(`FULLTEXT`)||n.take(`SPATIAL`),n.take(`INDEX`)&&_(n,t,e)}}else if(n.take(`ALTER`,`TABLE`)){n.take(`ONLY`)||n.take(`IF`,`EXISTS`),n.take(`ONLY`);let e=n.name();if(!e)continue;let i=on(n.rest());i.some(e=>!e.length||!hn.has(e[0].text.toUpperCase()))&&s.push({ref:e,sql:t.sql});let a=!1;for(let t of i){let n=t.findIndex(e=>q(e,`ADD`));if(n<0||q(t[0],`ALTER`))continue;let i=t.slice(n+1);if(fn(i)){g(i,e);continue}let o=+!!q(i[0],`COLUMN`);if(q(i[o],`IF`)&&q(i[o+1],`NOT`)&&q(i[o+2],`EXISTS`)&&(o+=3),i.length<=o)continue;let s=d(e);s?h(s,e,i.slice(o)):a||=(r(f(e)),!0)}}}function p(e,r,i,a){e.take(`IF`,`NOT`,`EXISTS`);let o=e.name();if(!o)return i(`its name could not be read`);if(/^sqlite_/i.test(o.name))return i(`SQLite keeps this table for itself`,o);let s=u(o.name,o.schema);if(n.has(s))return i(`an earlier statement makes a table of this name`);let c={id:s,name:o.name,schema:o.schema,columns:[],partitions:[],shadows:[],virtual:null,parent:null,key:null,create:r.sql,later:[]};if(a){if(!e.take(`USING`)||Y(e.peek())===null)return i(`the module that makes it could not be read`,o);c.virtual=Y(e.next()).toLowerCase(),m(c,e.list()||[])}else{e.take(`PARTITION`,`OF`)&&(c.parent=e.name());let t=e.list();if(!t&&!c.parent)return i(q(e.peek(),`AS`)?`a table made from a query has no columns to show`:`its columns could not be read`,o);for(let e of t||[])fn(e)?g(e,o):h(c,o,e);for(;!e.done();)if(e.take(`INHERITS`)){let t=e.list();t&&t[0]&&(c.parent=sn(t[0]).name())}else e.next()}n.set(s,c),t.push(c)}function m(e,t){for(let n of t){if(pn(n)||q(n[0],`TOKENIZE`))continue;let t=+!!J(n[0],`+`),r=Y(n[t]);r!==null&&e.columns.push({name:r,type:_n(n.slice(t+1)),primary:!1,notNull:!1})}}function h(e,t,n){let i=sn(n),a=Y(i.next());if(a===null)return;let s=[],c=0;for(;!i.done();){let e=i.peek();if(c===0&&e.kind===`name`&&!e.quoted&&cn.has(e.text.toUpperCase())||c===0&&q(e,`CHARACTER`)&&q(i.peek(1),`SET`))break;J(e,`(`)&&(c+=1),J(e,`)`)&&--c,s.push(i.next())}let l={name:a,type:_n(s),primary:!1,notNull:!1};for(e.columns.push(l);!i.done();)if(i.take(`PRIMARY`,`KEY`))l.primary=!0,l.notNull=!0;else if(i.take(`NOT`,`NULL`))l.notNull=!0;else if(i.take(`UNIQUE`))o.push({ref:t,columns:[a]});else if(i.take(`REFERENCES`)){let e=i.name();e&&r.push({from:t,to:e,columns:[a],toColumns:i.names(),name:null,at:n[0].start})}else i.next()}function g(e,t){let n=sn(e),i=null;if(n.take(`CONSTRAINT`)&&![`PRIMARY`,`FOREIGN`,`UNIQUE`,`CHECK`].some(e=>q(n.peek(),e))&&(i=Y(n.next())),n.take(`PRIMARY`,`KEY`))n.take(`CLUSTERED`)||n.take(`NONCLUSTERED`),a.push({ref:t,columns:n.names()||[]});else if(n.take(`FOREIGN`,`KEY`)){n.peek()&&n.peek().kind===`name`&&n.next();let a=n.names()||[];if(!n.take(`REFERENCES`))return;let o=n.name();o&&a.length&&r.push({from:t,to:o,columns:a,toColumns:n.names(),name:i,at:e[0].start})}else n.take(`UNIQUE`)&&(n.take(`KEY`)||n.take(`INDEX`),n.peek()&&n.peek().kind===`name`&&!q(n.peek(),`USING`)&&n.next(),n.take(`USING`)&&n.next(),o.push({ref:t,columns:n.names()||[]}))}function _(e,t,n){if(e.take(`CONCURRENTLY`),e.take(`IF`,`NOT`,`EXISTS`),q(e.peek(),`ON`)||e.name(),!e.take(`ON`))return;e.take(`ONLY`);let r=e.name();if(!r)return;s.push({ref:r,sql:t.sql}),e.take(`USING`)&&e.next();let i=e.names();n&&i&&i.length&&o.push({ref:r,columns:i})}for(let{ref:e,columns:t}of a){let n=d(e);if(!n)continue;let r=t.map(e=>n.columns.find(t=>X(t.name,e))).filter(Boolean);for(let e of r)e.primary=!0,e.notNull=!0;r.length&&(n.key=r.map(e=>e.name))}let v=e=>e.key||e.columns.filter(e=>e.primary).map(e=>e.name),y=(e,t)=>e.length===t.length&&e.every(e=>t.some(t=>X(e,t))),b=new Map;for(let{ref:e,columns:t}of o){let n=d(e);n&&t.length&&(b.has(n)||b.set(n,[]),b.get(n).push(t))}function x(e,t){return[v(e),...b.get(e)||[]].some(e=>e.length>0&&y(e,t))}for(let e of t){if(!e.parent)continue;let t=d(e.parent);t&&t!==e&&(t.partitions.push(e.name),e.partOf=t)}for(let e of t){if(e.virtual||e.partOf)continue;let n=t.find(t=>t.virtual&&t.schema===e.schema&&(dn[t.virtual]||[]).some(n=>X(e.name,t.name+`_`+n)));n&&(n.shadows.push(e.name),e.shadowOf=n)}let S=e=>e&&(e.partOf||e),C=new Set,w=[],T=({from:e,to:t,columns:n})=>{let r=n.length>1?`(${n.join(`, `)})`:n[0];return`${u(e.name,e.schema)}.${r} → ${u(t.name,t.schema)}`};for(let e of r){let t=d(e.from),n=d(e.to),r=S(t),i=S(n),a=[t,n].find(e=>e&&e.shadowOf);if(!r||!i||a){let t=r?i?`${a.name} keeps the data of the virtual table ${a.shadowOf.name}`:f(e.to):f(e.from);c.push({at:e.at,text:T(e),why:t});continue}let o=e=>t.columns.find(t=>X(t.name,e))||r.columns.find(t=>X(t.name,e)),s=e.columns.map(e=>(o(e)||{name:e}).name),l=e.toColumns;(!l||!l.length)&&(l=v(i)),l.length||(l=s),l=l.map(e=>(i.columns.find(t=>X(t.name,e))||{name:e}).name);let u=[r.id,s.join(),i.id,l.join()].join(`|`);if(C.has(u))continue;C.add(u);let p=x(t,s)||t!==r&&x(r,s),m=s.some(e=>{let t=o(e);return!!t&&!t.notNull});w.push({from:r.id,to:i.id,columns:s,toColumns:l,name:e.name,one:p,optional:m})}for(let{ref:e,sql:t}of s){let n=d(e);n&&n.later.push(t)}let E=t.filter(e=>!e.partOf&&!e.shadowOf).map(e=>({id:e.id,name:e.name,schema:e.schema,columns:e.columns,partitions:e.partitions,shadows:e.shadows,virtual:e.virtual,sql:[e.create,...e.later].join(`
`)})),D=c.sort((e,t)=>e.at-t.at).map(({text:e,why:t})=>({text:e,why:t}));if(!E.length)throw Error(D.length?`There is no table to draw in this text (${D[0].text}: ${D[0].why})`:`There is no CREATE TABLE statement in this text`);if(new Set(E.map(e=>e.schema||``)).size===1){let e=new Map(E.map(e=>[e.id,e.name]));for(let t of E)t.id=e.get(t.id);for(let t of w)t.from=e.get(t.from),t.to=e.get(t.to)}return{tables:E,references:w,views:i.filter(Boolean).map(e=>e.name),notDrawn:D}}var hn=new Set([`OWNER`,`SET`,`RESET`,`ENABLE`,`DISABLE`,`REPLICA`,`CLUSTER`,`FORCE`,`NO`]),gn=[[/^character varying/,`varchar`],[/^character\b/,`char`],[/^timestamp\s*(\(\d+\))?\s+without time zone/,`timestamp$1`],[/^timestamp\s*(\(\d+\))?\s+with time zone/,`timestamptz$1`],[/^time\s*(\(\d+\))?\s+without time zone/,`time$1`],[/^time\s*(\(\d+\))?\s+with time zone/,`timetz$1`],[/^double precision/,`double`],[/^(enum|set)\s*\(.*\)$/,`$1`]];function _n(e){let t=``;for(let n of e){let e=n.kind===`name`&&!n.quoted?n.text.toLowerCase():n.text,r=n.kind===`mark`||/[(.[]$/.test(t)||t===``;t+=(r?``:` `)+e}t=t.replace(/\s*,\s*/g,`,`).replace(/^[a-z_]+\./,``);for(let[e,n]of gn)t=t.replace(e,n);return t}var Z=`#1f2328`,vn=`#59636e`,yn=`#ffffff`,bn=`system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`,xn=1,Sn=1.15,Q=.9,Cn=1.8,wn=2,Tn=12,En=18,Dn={size:xn,font:bn,weight:400,color:Z},On={...Dn,weight:600},kn={size:xn*.9,font:bn,weight:400,color:vn},An={size:Sn,font:bn,weight:700,color:Z},jn={...An,weight:400,color:vn},Mn={...kn,weight:`italic 400`},Nn=(e,t)=>e.length>t?e.slice(0,t-1)+`…`:e;function Pn(e){let{name:t,schema:n,columns:r,partitions:i,joined:a,qualified:o,virtual:s}=e.data,d=r.map(e=>Nn(e.type,En)),p=[];s&&p.push(`${s} virtual table`),i.length&&p.push(`${i.length} ${i.length===1?`partition`:`partitions`}`);let g=Math.max(Tn,...p.map(e=>Q*2+u(e,Mn)[0]),Q*2+u(t,An)[0]+(o&&n?u(n+`.`,jn)[0]:0),...r.map((e,t)=>Q*2+u(e.name,e.primary?On:Dn)[0]+wn+u(d[t],kn)[0])),_=l(`rect`,{size:[g,Cn*1.25],color:0}),v=o&&n?h(`right`,[f(n+`.`,jn),f(t,An)],{align:`baseline`}):f(t,An);c(v,_,`inside-left`,{gap:Q});let y=[_,l(`rect`,{size:[g,.08],color:Z}),...r.map((e,t)=>{let n=l(`rect`,{size:[g,Cn],color:0}),r=f(e.name,e.primary?On:Dn);if(c(r,n,`inside-left`,{gap:Q}),e.primary&&c(l(`rect`,{size:[u(e.name,On)[0],.07],color:Z,fadeWith:r}),r,`baseline`,{anchor:`top`,offset:[0,-.18]}),c(f(d[t],kn),n,`inside-right`,{gap:Q}),a.has(e.name))for(let t of[`left`,`right`])c(l(`rect`,{size:[0,1.2000000000000002],color:0,end:e.name}),n,t,{anchor:`center`});return n})];for(let e of p){let t=l(`rect`,{size:[g,Cn],color:0});c(f(e,Mn),t,`inside-left`,{gap:Q}),y.push(t)}let b=l(`box`,{color:yn,corner:.3,stroke:{width:.1,color:Z}});return m(b,h(`down`,y),[0,.2])}var Fn={width:.12,color:Z},In=(e,t)=>({mark:l(`rect`,{size:[.12,1.2],color:Z}),at:e,offset:[t,0],turn:!0}),Ln=(e,t)=>({mark:l(`disc`,{size:.75,color:yn,stroke:Fn}),at:e,offset:[t,0],turn:!0});function Rn(e){let{one:t,optional:n}=e.data;return[t?In(0,.6):{mark:l(`diamond`,{size:[1.6,1.2],color:0,stroke:Fn,sweep:[0,180]}),at:0,turn:!0},In(1,-.6),n?Ln(1,-1.35):In(1,-1)]}var zn=`--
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

`,Bn=3,Vn=3.6,Hn=11,Un=600,Wn=1e4,Gn={state:`loading`};window.schemaStatus=Gn;var Kn=document.getElementById(`drawing`),qn=document.getElementById(`title`),Jn=document.getElementById(`counts`),Yn=document.getElementById(`about`),Xn=document.getElementById(`own`),Zn=document.getElementById(`sql`),Qn=document.getElementById(`problem`),$n=document.getElementById(`credit`),er=document.getElementById(`legend`),tr=document.getElementById(`skipped`),nr=document.getElementById(`skipped-list`),rr=document.getElementById(`note`),$=null,ir=0;matchMedia(`(max-width: 600px)`).matches&&(er.open=!1),/Mac|iPhone|iPad/.test(navigator.platform)&&(document.getElementById(`copying`).textContent=`Select a table and press ⌘C to copy its SQL.`);var ar=!1;t(document.createElement(`canvas`))?or(zn,{title:`Sakila`,page:`Sakila schema`,about:`The sample database of a DVD rental store. `,credit:!0}):document.body.classList.add(`no-webgl`);function or(e,t){let n;try{if(n=mn(e),n.tables.length>Un)throw Error(`This schema has ${n.tables.length} tables; the page draws up to ${Un}`)}catch(e){return Gn.state=`error`,Gn.error=e.message,e}return sr(n,t),null}function sr(t,c){Gn.state=`loading`,rr.textContent=``;let l=new Set(t.tables.map(e=>e.schema||``)).size>1,u=n({multigraph:!0}),f=new Map(t.tables.map(e=>[e.id,new Set]));for(let e of t.references)f.get(e.from).add(e.columns[0]),f.get(e.to).add(e.toColumns[0]);for(let e of t.tables)u.addNode(e.id,{...e,joined:f.get(e.id),qualified:l,label:e.name});for(let e of t.references)u.addLink(e.from,e.to,{from:e.columns[0],to:e.toColumns[0],name:e.name,one:e.one,optional:e.optional});let m=d(Pn),h=[];u.forEachNode(e=>{h.push(m.of(e))});let S=s(h)||1,w=r(u,{springLength:Bn*S}),T=v(w,{size:m.size,room:m.room,margin:Vn*S,separate:!1,charge:!1}),E=0,D=performance.now();for(;E<Wn&&!w.step();)E+=1;T.separate();let O=fr(),k=[O.clientWidth||innerWidth,O.clientHeight||innerHeight];T.turn(k),T.pack(k);let A=e(O,{wglContextOptions:{antialias:!1}});A.setClearColor(1,1,1,1);let j=p(A,{graph:u,layout:w,theme:`light`,linkColor:522397875,linkWidth:1.25,linkEnd:(e,t)=>e.data[t],nodeLabel:e=>e.data.name,styles:{pointedColor:0,selectedColor:0,pointedScale:1,selectedScale:1,pointedRing:1499688703,selectedRing:157932287,ringHalo:4294967295}}),ee=j.use(a,{marks:m,links:_(Rn),background:yn});j.use(b,{clear:1,tiers:[{size:12,weight:600}]}),j.use(i),j.use(x);let M=j.use($t,{kind:e=>e.data.optional?`optional`:`required`});j.use(y,{box:!1,copy:e=>e.map(e=>e.data.sql).join(`

`)}),j.on(`copy`,e=>{let t=e.nodes.map(e=>e.data.name);pr(t.length===1?`Copied the SQL of ${t[0]}`:`Copied the SQL of ${t.length} tables`)}),j.use(o,{label:`The tables of ${c.title} and the foreign keys between them`});let N=j.use(g,{leastScale:()=>ar?0:Math.max(Hn/S,ee.readableScale()),maxScale:Hn/S,focus:ur(t)}),P=j.use(C,{label:`Find a table`,placeholder:`A table or a column`,text:e=>e.data.columns.map(e=>e.name),detail:lr,style:`box-shadow:none;border-color:#1f2328;`});j.on(`search`,e=>{e.node&&N.zoomTo(e.node)}),ar=!1,N.fit(),$={scene:A,view:j,fit:N,search:P},Object.assign(window,{view:j,layout:w,sizes:T,marks:m,graph:u,fit:N,routes:M}),qn.textContent=c.title;let F=t.notDrawn||[];Jn.textContent=dr(t)+(F.length?`;`:``),tr.hidden=!F.length,tr.textContent=`${F.length} not drawn`;let I=document.getElementById(`skipped-items`);I.textContent=``;for(let{text:e,why:t}of F){let n=document.createElement(`li`),r=document.createElement(`code`);r.textContent=e,n.append(r,`: ${t}`),I.append(n)}Yn.textContent=c.about||``,$n.hidden=!c.credit,document.title=c.page||c.title,Object.assign(Gn,{state:`ready`,tables:t.tables.length,references:t.references.length,em:S,steps:E,layoutMs:Math.round(performance.now()-D),overlaps:T.overlaps(),...cr(u,w,m,S)})}function cr(e,t,n,r){let i=(e,t,n)=>{let r=Math.hypot(t,n)||1;return Math.min(e[0]/2/(Math.abs(t)/r||1e-9),e[1]/2/(Math.abs(n)/r||1e-9))},a=[];e.forEachLink(o=>{let s=t.getNodePosition(o.fromId),c=t.getNodePosition(o.toId),l=c.x-s.x,u=c.y-s.y;a.push((Math.hypot(l,u)-i(n.size(e.getNode(o.fromId)),l,u)-i(n.size(e.getNode(o.toId)),l,u))/r)}),a.sort((e,t)=>e-t);let o=t.getGraphRect(),s=0;return e.forEachNode(e=>{let[t,r]=n.size(e);s+=t*r}),{linkGap:Math.round(a[a.length>>1]*10)/10,covered:Math.round(100*s/((o.max_x-o.min_x)*(o.max_y-o.min_y)))+`%`}}function lr(e,t){let n=S(t);if(!n||S(e.data.name).includes(n))return``;let r=e.data.columns.find(e=>S(e.name).includes(n));return r?r.name:``}function ur(e){let t=new Map(e.tables.map(e=>[e.id,0]));for(let{from:n,to:r}of e.references)t.set(n,t.get(n)+1),t.set(r,t.get(r)+1);return[...t].sort((e,t)=>t[1]-e[1])[0][0]}function dr(e){return`${`${e.tables.length} ${e.tables.length===1?`table`:`tables`}`}, ${`${e.references.length} foreign ${e.references.length===1?`key`:`keys`}`}`}function fr(){$&&($.view.dispose(),$.scene.dispose());for(let e of[...Kn.children])e!==er&&e!==rr&&e.remove();let e=document.createElement(`canvas`);return e.id=`cnv`,Kn.prepend(e),e}function pr(e){rr.textContent=e,clearTimeout(ir),ir=setTimeout(()=>{rr.textContent=``},2500)}document.getElementById(`open-own`).addEventListener(`click`,()=>{Qn.textContent=``,Xn.showModal(),Zn.focus()}),document.getElementById(`cancel`).addEventListener(`click`,()=>Xn.close()),tr.addEventListener(`click`,()=>nr.showModal()),document.getElementById(`skipped-close`).addEventListener(`click`,()=>nr.close()),document.getElementById(`find`).addEventListener(`click`,e=>{$&&$.search.open(``,e.currentTarget)}),document.getElementById(`whole`).addEventListener(`click`,()=>{ar=!0,$&&$.fit.fit()}),document.getElementById(`own-form`).addEventListener(`submit`,e=>{e.preventDefault(),mr(Zn.value,`Your schema`)}),document.getElementById(`file`).addEventListener(`change`,async e=>{let t=e.target.files[0];t&&mr(await t.text(),t.name),e.target.value=``}),addEventListener(`dragover`,e=>{e.preventDefault(),document.body.classList.add(`dropping`)}),addEventListener(`dragleave`,e=>{e.relatedTarget||document.body.classList.remove(`dropping`)}),addEventListener(`drop`,async e=>{e.preventDefault(),document.body.classList.remove(`dropping`);let t=e.dataTransfer.files[0];t&&mr(await t.text(),t.name)});function mr(e,t){let n=or(e,{title:t.replace(/\.sql$/i,``),about:``});n?(Qn.textContent=`${n.message}.`,Xn.open||Xn.showModal()):Xn.close()}