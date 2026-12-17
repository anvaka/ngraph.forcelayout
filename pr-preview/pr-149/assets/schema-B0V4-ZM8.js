import{F as e,I as t,M as n,N as r,S as i,a,b as o,c as s,d as c,f as l,h as u,l as d,m as f,n as p,o as m,p as h,r as g,s as _,t as v,x as y,y as b}from"./sizes-CcLeZ5CV.js";import{t as x}from"./drag-Ceg0C_hI.js";import{n as S,t as ee}from"./search-Dl47mtkj.js";var C=e=>({left:e.x-e.width/2,top:e.y-e.height/2,right:e.x+e.width/2,bottom:e.y+e.height/2}),w=.6,T=1.6,E=.6,D=.6,O=8,k=.25,A=.65,te=1,j=1.25,M=Math.floor(2.2/w),N=4,ne=16,P=256,F=15,I=64,L={step:1,bend:6,cross:12,hug:3,near:1.5,clear:.3,touch:8,narrow:3,table:40,couple:.3,mark:25,dot:4,dotNear:12,dotOn:40,markClash:100,markPin:4,slot:1,join:2,trunkShare:.8,crowd:3,history:1,present:1};function re(){let e={capacity:0,tiles:0,generation:0,cost:L,present:L.present,work:0,reset:r,cell:o,peek:s,across:c,gx:l,gy:u,x:d,y:f,inBounds:i},t=new Map;return n(I),e;function n(t){let n=e.capacity?e:null,r=t*P,i=2*r,a=(t,r,i,a)=>{let o=new t(r);a!==void 0&&o.fill(a),n&&o.set(n[i]),e[i]=o};a(Int32Array,t,`tileX`),a(Int32Array,t,`tileY`),a(Int32Array,t*4,`next`,-1),a(Float32Array,i,`base`),a(Uint8Array,i,`occupied`),a(Uint8Array,i,`claim`),a(Float32Array,i,`history`),a(Float32Array,i,`surcharge`),a(Float32Array,i,`prior`),a(Uint8Array,r,`inside`),a(Uint8Array,r,`marks`),a(Int32Array,r,`markRow`,-1),a(Float32Array,r,`dots`),a(Float64Array,i,`g`),a(Float64Array,i,`h`),a(Int32Array,i,`steps`),a(Int32Array,i,`left`),a(Int8Array,i,`origin`),a(Int32Array,i,`parent`),a(Uint32Array,i,`seen`),a(Uint32Array,i,`closed`),a(Int32Array,i,`target`),a(Uint32Array,i,`targetSeen`),a(Uint32Array,i,`own`),a(Uint32Array,r,`forbidden`),n||(e.stamp=0),e.capacity=t,e.generation+=1}function r(n){e.boxes=n;let r=1/0,i=1/0,a=-1/0,o=-1/0;for(let e of n)r=Math.min(r,e.left),i=Math.min(i,e.top),a=Math.max(a,e.right),o=Math.max(o,e.bottom);e.gx0=Math.floor((r-O)/w),e.gy0=Math.floor((i-O)/w),e.gx1=Math.ceil((a+O)/w),e.gy1=Math.ceil((o+O)/w),e.next.fill(-1,0,e.tiles*4),e.tiles=0,t=new Map,e.present=L.present,e.work=0,e.searches=0}function i(t,n){return t>=e.gx0&&t<=e.gx1&&n>=e.gy0&&n<=e.gy1}function a(r,i){let a=r*1048576+i,o=t.get(a);if(o!==void 0)return o;e.tiles===e.capacity&&n(e.capacity*2),o=e.tiles++,t.set(a,o),e.tileX[o]=r,e.tileY[o]=i;let s=(n,a,s,c)=>{let l=t.get((r+n)*1048576+i+a);l!==void 0&&(e.next[o*4+s]=l,e.next[l*4+c]=o)};return s(-1,0,0,1),s(1,0,1,0),s(0,-1,2,3),s(0,1,3,2),p(o),o}function o(e,t){return a(e>>N,t>>N)<<8|(t&F)<<N|e&F}function s(e,n){let r=t.get((e>>N)*1048576+(n>>N));return r===void 0?-1:r<<8|(n&F)<<N|e&F}function c(t,n,r){let i=t&F,o=t>>N&F;switch(n){case 0:if(i>0)return t-1;break;case 1:if(i<F)return t+1;break;case 2:if(o>0)return t-ne;break;default:if(o<F)return t+ne}let s=t>>8,c=e.next[s*4+n];if(c<0){if(!r)return-1;c=a(e.tileX[s]+(n===0?-1:+(n===1)),e.tileY[s]+(n===2?-1:+(n===3)))}let l=n===0?F:n===1?0:i,u=n===2?F:n===3?0:o;return c<<8|u<<N|l}function l(t){return(e.tileX[t>>8]<<N)+(t&F)}function u(t){return(e.tileY[t>>8]<<N)+(t>>N&F)}function d(e){return l(e)*w}function f(e){return u(e)*w}function p(t){let n=t*P,{base:r,inside:i,occupied:a,claim:o,history:s,surcharge:c,prior:l,marks:u,markRow:d,dots:f}=e;r.fill(L.step,2*n,2*(n+P)),a.fill(0,2*n,2*(n+P)),o.fill(0,2*n,2*(n+P)),s.fill(0,2*n,2*(n+P)),c.fill(0,2*n,2*(n+P)),l.fill(0,2*n,2*(n+P)),i.fill(0,n,n+P),u.fill(0,n,n+P),d.fill(-1,n,n+P),f.fill(0,n,n+P);let p=e.tileX[t]<<N,h=e.tileY[t]<<N,g=p+F,_=h+F,v=Math.max(j,2)+.01,y=e.boxes.filter(e=>e.right>p*.6-v&&e.left<g*.6+v&&e.bottom>h*.6-v&&e.top<_*.6+v);if(y.length){for(let e of y){let t=Math.max(p,Math.ceil((e.left-j)/w)),a=Math.min(g,Math.floor((e.right+j)/w)),o=Math.max(h,Math.ceil((e.top-j)/w)),s=Math.min(_,Math.floor((e.bottom+j)/w));for(let c=o;c<=s;++c){let o=c*w;for(let s=t;s<=a;++s){let t=s*w,a=n+(c-h<<N)+(s-p),l=t>e.left&&t<e.right&&o>e.top&&o<e.bottom;l&&(i[a]=1);let u=Math.hypot(Math.max(e.left-t,0,t-e.right),Math.max(e.top-o,0,o-e.bottom)),d=l?L.table:u<k?L.touch:u<A?L.step+L.hug:u<te?L.step+L.near:u<j?L.step+L.clear:L.step;d>r[2*a]&&(r[2*a]=r[2*a+1]=d)}}}for(let e=h;e<=_;++e)m(y,e*w,`y`,p,g,t=>2*(n+(e-h<<N)+(t-p))+1);for(let e=p;e<=g;++e)m(y,e*w,`x`,h,_,t=>2*(n+(t-h<<N)+(e-p)))}}function m(t,n,r,i,a,o){let s=[];for(let e of t)(r===`y`?n>e.top&&n<e.bottom:n>e.left&&n<e.right)&&s.push(r===`y`?[e.left,e.right]:[e.top,e.bottom]);if(s.length<2)return;s.sort((e,t)=>e[0]-t[0]);let c=s[0][1];for(let t=1;t<s.length;++t){let[n,r]=s[t],l=n-c;if(l>0&&l<2)for(let t=Math.max(i,Math.floor(c/w));t<=a&&t*.6<n;++t)t*.6<=c||(e.base[o(t)]+=L.narrow);c=Math.max(c,r)}}}function ie(e){return e>=4.2?2:Math.max(.3,Math.min(2,T,e/2-.1))}function ae(e,t,n,r){let i=1/0;for(let a of e)n<=a.top||n>=a.bottom||(r===`left`&&a.right<=t+1e-6&&(i=Math.min(i,t-a.right)),r===`right`&&a.left>=t-1e-6&&(i=Math.min(i,a.left-t)));return i}function oe(e,t,n,r,i){let a=e.boxes,o=r===`left`?-1:1,s=t.x+o*t.width/2,c=ae(a,s,n.y,r),l=ie(c),u=o>0?Math.floor(s/w+1e-9)+1:Math.ceil(s/w-1e-9)-1,d=e=>(e*w-s)*o,f=o>0?Math.ceil((s+l-w/2)/w-1e-9):Math.floor((s-l+w/2)/w+1e-9);f=o>0?Math.max(f,u):Math.min(f,u),d(f)>=c-.05&&d(f-o)>.25&&(f-=o);let p={s:o,at:s+o*l},m={left:Math.min(s,s+o*T),right:Math.max(s,s+o*T),top:n.y-E,bottom:n.y+E},h=C(t),g=a.some(e=>e.left<m.right-.05&&e.right>m.left+.05&&e.top<m.bottom-.05&&e.bottom>m.top+.05&&!(Math.abs(e.left-h.left)<1e-9&&Math.abs(e.top-h.top)<1e-9&&Math.abs(e.right-h.right)<1e-9)),_=Math.round(n.y/w);return[_,n.y/.6>=_?_+1:_-1].map((t,a)=>{let m=Math.max(e.gy0,Math.min(e.gy1,t)),h=f,_=t=>{let n=e.cell(t,m);return e.inside[n]};for(;_(h)&&h+o>=e.gx0&&h+o<=e.gx1;)h+=o;let v=[];for(let t=u;o>0?t<h:t>h;t+=o)v.push(e.cell(t,m));let y=e.cell(h,m),b=[];for(let t=u;d(t)<=2.2;t+=o)for(let n=Math.max(e.gy0,m-1);n<=Math.min(e.gy1,m+1);++n)b.push(e.cell(t,n));let x=[];for(let t=u;(t-h)*o<0;t+=o)for(let n=Math.max(e.gy0,m-M);n<=Math.min(e.gy1,m+M);++n)x.push(e.cell(t,n));let S=e.base,ee=Math.max(0,S[2*y]-L.step)+a*L.slot+(g?L.markClash:0);for(let e of v)ee+=S[2*e]-L.step;let C=v.filter(t=>e.inside[t]).length;return{side:r,s:o,border:s,y:n.y,band:n.band,least:l,limit:p,room:c,iy:m,entryGx:h,track:t,slot:a,rowSide:i,entry:y,stub:v,markCells:b,inner:x,cost:ee,covered:C}})}function se(e,t){let{occupied:n,history:r,present:i,marks:a,markRow:o,base:s}=e,c=t.cost;for(let e of t.stub)n[2*e]&&(c+=(s[2*e]+r[2*e])*i*n[2*e]);let l=0;for(let e of t.markCells){let n=a[e];n&&(l+=n-+(o[e]===t.rowSide))}return c+L.markPin*l}var ce=60,le=150,ue=1e3,de=4,fe=16,R=15;function pe(e,t){for(;;)try{return z(e,t)}catch(e){if(e!==me)throw e}}var me={};function z(e,{sources:t,targets:n,forbidden:r=[],own:i=[],box:a,shapes:o,most:s=1/0,ends:c=[],rows:l=[-1,-1],still:u=!1}){let d=e.cost,f=e.present,{base:p,inside:m,occupied:h,claim:g,history:_,surcharge:v,prior:y,marks:b,markRow:x,dots:S,tileX:ee,tileY:C}=e,{g:w,h:T,steps:E,left:D,origin:O,parent:k,seen:A,closed:te,target:j,targetSeen:M}=e,N=e.own,ne=e.forbidden,P=(t,n)=>{let r=e.generation,i=e.across(t,n,!0);if(e.generation!==r)throw me;return i},F=++e.stamp,I=e.heap||=new he,[L,re]=l;I.clear();for(let e of r)ne[e]=F;for(let e of i)N[e]=F;let[ie,ae,oe,se]=a,pe=s<1/0&&c.length>0,z=e=>(ee[e>>8]<<de)+(e&R),ge=e=>(C[e>>8]<<de)+(e>>de&R),B=[];for(let[e,t]of n)j[e]=B.length,M[e]=F,B.push(t);let _e=o.length,ve=(e,t,n)=>{let r=1/0;for(let i=0;i<_e;++i){let a=o[i],s=t<a.x0?a.x0:t>a.x1?a.x1:t,c=n<a.y0?a.y0:n>a.y1?a.y1:n,l=t>s?t-s:s-t,u=n>c?n-c:c-n,f=a.extra+(a.slope?a.slope*(Math.abs(s-a.ex)+Math.abs(c-a.ey)):0),p=d.step*(l+u)+((e===0?u:l)>0?d.bend:0)+f;p<r&&(r=p)}return r},ye=(e,t)=>{let n=1/0;for(let r of c)n=Math.min(n,Math.abs(e-r.ix)+Math.abs(t-r.iy));return n},be=Math.min(...t.map(e=>ve(0,z(e.state>>1),ge(e.state>>1)))),xe=be>ce?1+Math.min(.5,(be-ce)/400):1.0001,Se=be>le?1+Math.min(2,(be-le)/100):1,Ce=(e,t,n)=>{let r=ve(e,t,n);return xe*r+(r>le?(Se-1)*(r-le):0)};t.forEach((e,t)=>{let n=e.state,r=e.g+De(n,n>>1,0)-p[n];if(!(A[n]===F&&w[n]<=r)){if(A[n]!==F){let e=z(n>>1),t=ge(n>>1);T[n]=Ce(n&1,e,t),D[n]=pe?ye(e,t):0}A[n]=F,w[n]=r,E[n]=0,O[n]=t,k[n]=-1,I.push(r+T[n],n)}});let V=1/0,H=-1,we=0;for(;I.size;){let e=I.topKey(),n=I.pop();if(we+=1,e>=V)break;let r=n&1,i=n>>1,a=w[n];if(e>a+T[n]+1e-6||te[n]===F)continue;if(M[n]===F){let e=B[j[n]];if(E[n]+(e.rest||0)<=s&&Ee(n,e)&&!Te(n,e)){let t=a+e.extra;t<V&&(V=t,H=n)}else w[n]=1/0;continue}te[n]=F;let o=z(i),c=ge(i),l=i&R,p=i>>de&R;for(let e=0;e<3;++e){let m,y,b,x=o,S=c;if(e<2){if(r===0){if(x=e===0?o-1:o+1,x<ie||x>oe)continue;m=e===0?l>0?i-1:P(i,0):l<R?i+1:P(i,1)}else{if(S=e===0?c-1:c+1,S<ae||S>se)continue;m=e===0?p>0?i-fe:P(i,2):p<R?i+fe:P(i,3)}if(ne[m]===F||r===0&&k[n]===-1&&(e===0?-1:1)===-t[O[n]].pin.s||(y=2*m+r,N[y]===F&&M[y]!==F))continue;b=De(y,m,r)}else{if(m=i,y=n^1,N[y]===F&&M[y]!==F)continue;b=u?d.bend:d.bend+(d.step+_[y])*(1+f*(h[y]+g[y]))-d.step+v[y]}let ee=e<2||r===0?O[n]:-1,C=a+b,j=E[n]+ +(e<2);if(A[y]===F){if(C>=w[y]||te[y]===F)continue}else A[y]=F,T[y]=Ce(y&1,x,S),D[y]=pe?ye(x,S):0;j+D[y]>s||(w[y]=C,E[y]=j,O[y]=ee,k[y]=n,I.push(C+T[y],y))}}if(e.work+=we,e.searches=(e.searches||0)+1,H<0)return null;let U=[];for(let e=H;e!==-1;e=k[e])U.push(e);return U.reverse(),{states:U,source:t.find(e=>e.state===U[0]),target:B[j[H]],cost:V,steps:E[H],pops:we};function Te(e,n){if(!n.ahead||e&1)return!1;let r=k[e];return(r<0?t[O[e]].pin.s:r>>1==e>>1?0:z(e>>1)-z(r>>1))===-n.ahead}function Ee(e,n){if(!n.limits||!n.limits.length||O[e]<0)return!0;let r=-1/0,i=1/0;for(let a of[t[O[e]].pin.limit,...n.limits])a&&(a.s>0?r=Math.max(r,a.at):i=Math.min(i,a.at));return r<=i+1e-9}function De(t,n,r){if(u)return m[n]?ue:p[t];let i=(p[t]+_[t])*(1+f*(h[t]+g[t]));i+=d.cross*(h[t^1]+ +(N[t^1]===F));let a,o;if(r===0){let t=n>>de&R;a=t>0?n-fe:e.across(n,2,!1),o=t<R?n+fe:e.across(n,3,!1)}else{let t=n&R;a=t>0?n-1:e.across(n,0,!1),o=t<R?n+1:e.across(n,1,!1)}return a>=0&&(i+=d.couple*h[2*a+r]),o>=0&&(i+=d.couple*h[2*o+r]),b[n]&&!(x[n]>=0&&(x[n]>>1===L||x[n]>>1===re))&&(i+=d.mark*b[n]),i+=S[n],i+v[t]-y[t]}}var he=class{constructor(){this.keys=new Float64Array(1024),this.values=new Int32Array(1024),this.size=0}clear(){this.size=0}topKey(){return this.keys[0]}push(e,t){if(this.size===this.keys.length){let e=new Float64Array(this.size*2),t=new Int32Array(this.size*2);e.set(this.keys),t.set(this.values),this.keys=e,this.values=t}let n=this.size++,{keys:r,values:i}=this;for(;n>0;){let t=n-1>>1;if(r[t]<=e)break;r[n]=r[t],i[n]=i[t],n=t}r[n]=e,i[n]=t}pop(){let{keys:e,values:t}=this,n=t[0],r=--this.size;if(r>0){let n=e[r],i=t[r],a=0;for(;;){let i=2*a+1;if(i>=r||(i+1<r&&e[i+1]<e[i]&&(i+=1),e[i]>=n))break;e[a]=e[i],t[a]=t[i],a=i}e[a]=n,t[a]=i}return n}},ge=1.1,B=16,_e=12,ve=5,ye=25,be=4e4,xe=4,Se=30,Ce=.7,V={least:20,share:.3};function H(e,t,n){let r=new Map,i=(e,t)=>{let n=e.table+`\0`+e.row;return r.has(n)||r.set(n,r.size),r.get(n)*2+ +(t===`right`)},a=e=>{let r=n.get(e.table);return[`left`,`right`].flatMap(n=>oe(t,r,e,n,i(e,n)))},o=new Map;for(let t of e.links){let e=t.to.table+`\0`+t.to.row+`\0`+String(t.kind===void 0?!!t.optional:t.kind)+(t.from.table===t.to.table?`\0`+t.id:``);o.has(e)||o.set(e,[]),o.get(e).push(t)}let s=[];for(let[e,t]of o){let r=t[0].to,i=n.get(r.table),o=a(r),c=t.map(e=>{let t=n.get(e.from.table),o=Math.abs(t.x-i.x)+Math.abs(e.from.y-r.y);return{link:e,starts:a(e.from),span:o,route:null}});c.sort((e,t)=>t.span-e.span||(e.link.id<t.link.id?-1:1));let l=c.reduce((e,t)=>e+t.span,0);s.push({key:e,items:c,finishes:o,span:l,states:new Set,claims:[],marks:[],marked:new Set,dots:[],junctions:[],before:null,kept:null})}return s.sort((e,t)=>e.span-t.span||(e.items[0].link.id<t.items[0].link.id?-1:1)),s.forEach((e,t)=>{e.id=t}),s}function we(e,t,n=null){let r=e=>!n||n.has(e);for(let n of t)r(n)&&(G(e,n),K(e,n));let i=1/0,a=0;for(let n=1;n<_e;++n){let{nets:n,count:o}=He(e,t);if(![...n].some(r))break;if(o<i)i=o,a=0;else if(++a>=2)break;e.present*=2;for(let i of t)n.has(i)&&r(i)&&(G(e,i),K(e,i))}}function U(e,t,n=null){e.present=Math.max(e.present,64);for(let r of t)(!n||n.has(r))&&(G(e,r),K(e,r))}function Te(e,t){let{occupied:n,claim:r}=e;return t.filter(e=>[...e.states,...e.claims].some(e=>n[e]>1||n[e]&&r[e]))}function Ee(e,t,n=null){let r=xe;for(let i=0;r>0;++i){let a=Le(e,t).filter(([e,t])=>!n||n.has(e)||n.has(t));if(!a.length)return;let o=new Set,s=!1;for(let[c,l]of a){if(o.has(c)||o.has(l))continue;if(!r--){e.debug&&e.debug(`untangle: no more pairs`);return}o.add(c),o.add(l);let a=e.work,u=ke(e,t,c,l,e.work+be,n);e.debug&&e.debug(`untangle round ${i}: ${c.items[0].link.id} (${c.items.length}) / ${l.items[0].link.id} (${l.items.length}): ${u?`changed`:`kept`}, ${e.work-a} steps`),u&&(s=!0)}if(!s)return}}function De(e,t,n,r=null){let i=new Set;for(let{net:a,states:o}of n)if(!r||r.has(t[a])){for(let t of o)e.history[t]+=Se;i.add(t[a])}let a=[...i].sort((e,t)=>e.id-t.id),o=a.map(W),s=a.reduce((t,n)=>t+Ie(e,n),0);for(let t of a)G(e,t),K(e,t);return{price:a.reduce((t,n)=>t+Ie(e,n),0)-s,undo:()=>a.forEach((t,n)=>Fe(e,t,o[n]))}}function Oe(e,t){let n=0;for(let r of Re(e,t).values())n+=je(r);return n}function ke(e,t,n,r,i,a){let o=[W(n),W(r)],s=ze(e,t.filter(e=>e!==n&&e!==r),!1),c=()=>({tangles:Ae(e,[n,r],s),price:Ie(e,n)+Ie(e,r)}),l=c(),u={...l,saved:o},d=(t,n)=>{Pe(e,t,ye),G(e,n),K(e,n),Pe(e,t,-25)},f=(t,i,a)=>{G(e,n),G(e,r),a&&(t.barred=Me(t)),K(e,t),t.barred=null,d(t,i)},p=e=>!a||a.has(e),m=[];p(r)&&m.push(()=>d(n,r)),p(n)&&m.push(()=>d(r,n)),p(n)&&p(r)&&(m.push(()=>f(n,r,!1),()=>f(r,n,!1)),Ne(n,r)&&m.push(()=>f(n,r,!0),()=>f(r,n,!0)));for(let t of m){if(e.work>i)break;Fe(e,n,o[0]),Fe(e,r,o[1]),t();let a=c();if((a.tangles<u.tangles||a.tangles===u.tangles&&a.price<u.price-1e-6)&&(u={...a,saved:[W(n),W(r)]},!a.tangles&&a.price<l.price-1e-6))break}return Fe(e,n,u.saved[0]),Fe(e,r,u.saved[1]),u.saved!==o}function Ae(e,t,n){let r=ze(e,t,!1),i=new Map;for(let[e,t]of r)Be(t,n.get(e)||[],i);let a=0;for(let e of i.values())a+=je(e);return a}var je=e=>Math.max(e.count-1,e.shared?e.count:0);function Me(e){return new Set(e.items.filter(e=>e.route&&!e.route.direct).map(e=>e.route.finish))}function Ne(e,t){let n=new Set([...Me(e)].map(e=>e.rowSide));return[...Me(t)].some(e=>n.has(e.rowSide))}function Pe(e,t,n){for(let r of t.states)e.surcharge[r^1]+=n}function W(e){return{routes:e.items.map(e=>e.route),junctions:e.junctions}}function Fe(e,t,n){G(e,t),t.items.forEach((e,t)=>{e.route=n.routes[t]}),t.junctions=n.junctions;let r=new Set;for(let n of t.items)if(n.route)for(let t of it(e,n.route))r.add(t);Ue(e,t,r)}function Ie(e,t){let{base:n,occupied:r,marks:i,markRow:a,dots:o}=e,s=t.states,c=new Map,l=new Map;for(let e of t.marks)c.set(e,(c.get(e)||0)+1);let u=new Set([t.finishes[0].rowSide>>1,...t.items.map(e=>e.starts[0].rowSide>>1)]);for(let[e,n]of t.dots)l.set(e,(l.get(e)||0)+n);let d=e=>r[e]-+!!s.has(e),f=0;for(let t of s){let r=t>>1,p=t&1;f+=n[t]+L.cross*d(t^1);let m=e.across(r,p===0?2:0,!1),h=e.across(r,p===0?3:1,!1);m>=0&&(f+=L.couple*d(2*m+p)),h>=0&&(f+=L.couple*d(2*h+p));let g=a[r]>=0&&u.has(a[r]>>1);f+=(g?0:L.mark*(i[r]-(c.get(r)||0)))+(o[r]-(l.get(r)||0)),p===1&&s.has(t^1)&&(f+=L.bend)}for(let e of t.items)e.route&&!e.route.direct&&(f+=e.route.start.cost+e.route.finish.cost);return f}function Le(e,t){let n=new Map;for(let r of Re(e,t).values()){let e=je(r);if(!e)continue;let[t,i]=r.nets,a=t.id+`:`+i.id,o=n.get(a);n.set(a,{pair:r.nets,weight:(o?o.weight:0)+e})}return[...n.values()].sort((e,t)=>t.weight-e.weight||e.pair[0].id-t.pair[0].id||e.pair[1].id-t.pair[1].id).map(e=>e.pair)}function Re(e,t){let n=new Map;for(let r of ze(e,t,!0).values())Be(r,[],n);return n}function ze(e,t,n){let{occupied:r}=e,i=new Map;for(let a of t)for(let t of a.items){if(!t.route||t.route.direct)continue;let o=new Set(it(e,t.route));for(let e of o){let s=e>>1;(!n||r[2*s]&&r[2*s+1])&&(o.has(2*s)&&o.has(2*s+1)||(i.has(s)||i.set(s,[]),i.get(s).push({item:t,net:a,layer:e&1})))}}return i}function Be(e,t,n){let r=(e,t)=>{if(e.net===t.net||e.layer===t.layer)return;let[r,i]=e.net.id<t.net.id?[e,t]:[t,e],a=r.item.link.id+`\0`+i.item.link.id;n.has(a)||n.set(a,{nets:[r.net,i.net],count:0,shared:Ve(r.net,i.net)}),n.get(a).count+=1};for(let n=0;n<e.length;++n){for(let t=n+1;t<e.length;++t)r(e[n],e[t]);for(let i of t)r(e[n],i)}}function Ve(e,t){let n=e=>{let t=new Set([e.items[0].link.to.table+`.`+e.items[0].link.to.row]);for(let n of e.items)t.add(n.link.from.table+`.`+n.link.from.row);return t},r=n(e);for(let e of n(t))if(r.has(e))return!0;return!1}function He(e,t){let{occupied:n,claim:r,history:i}=e,a=new Set,o=0;for(let s of t)for(let t of[s.states,s.claims])for(let c of t)(n[c]>1||n[c]&&r[c])&&(a.add(s),i[c]+=e.cost.history/2,o+=1);return{nets:a,count:o}}function Ue(e,t,n){t.states=n,t.claims=nt(e,t);for(let t of n)e.occupied[t]+=1;for(let n of t.claims)e.claim[n]+=1;for(let n of t.items)We(e,t,n);t.dots=[];for(let n of t.junctions){let r=e.gx(n.cell),i=e.gy(n.cell);for(let n=-2;n<=2;++n)for(let a=-2;a<=2;++a){if(!e.inBounds(r+a,i+n))continue;let o=e.cell(r+a,i+n);e.dots[o]+=L.dot,t.dots.push([o,L.dot])}}}function We(e,t,n){let{marks:r,markRow:i}=e;if(n.route){for(let e of[n.route.start,n.route.finish])if(!t.marked.has(e)){t.marked.add(e);for(let n of e.markCells)i[n]=r[n]===0||i[n]===e.rowSide?e.rowSide:-2,r[n]+=1,t.marks.push(n)}}}function G(e,t){let{occupied:n,claim:r,marks:i,markRow:a,dots:o}=e;for(let e of t.states)--n[e];for(let e of t.claims)--r[e];t.claims=[];for(let e of t.marks)--i[e]===0&&(a[e]=-1);for(let[e,n]of t.dots)o[e]-=n;t.states=new Set,t.marks=[],t.marked=new Set,t.dots=[]}function K(e,t){if(t.before)for(let n of t.before)e.prior[n]+=Ce;let n=new Set,r=new Map;r.runs=[],t.junctions=[];let i=new Set;for(let e of t.finishes.concat(t.items.flatMap(e=>e.starts))){for(let t of e.stub)i.add(t);for(let t of e.inner)i.add(t)}let a=new Map;for(let o of t.items)if(o.route=Ze(e,o,t)||Ge(e,o,t,n,r,i,a),o.route){We(e,t,o);for(let t of it(e,o.route))n.add(t);o.route.direct||(et(e,o,r),a.set(o.route.finish.side,o.route.finish.slot))}if(Ue(e,t,n),t.before)for(let n of t.before)e.prior[n]-=Ce}function Ge(e,t,n,r,i,a,o){let s=t.starts.map(t=>({state:2*t.entry,g:se(e,t),pin:t})),c=new Map;for(let t of n.finishes){if(o.has(t.side)&&o.get(t.side)!==t.slot||n.barred&&n.barred.has(t))continue;let r=se(e,t);c.set(2*t.entry,{extra:r,rest:0,ahead:-t.s,pin:t}),c.set(2*t.entry+1,{extra:r+L.bend,rest:0,limits:[t.limit],pin:t})}let l=new Set;for(let n of t.starts)for(let t of n.markCells)(e.x(t)-n.border)*n.s<=1.6&&l.add(t);for(let[t,n]of i){if(l.has(t))continue;let r=n.item.route.cells.length-1-n.at,i=L.join+L.trunkShare*r+Xe(e,t);c.set(2*t,{extra:i,rest:r,limits:n.limits,ahead:n.ahead,join:n}),c.set(2*t+1,{extra:i,rest:r,limits:n.limits,join:n})}let u=Ke(e,n).concat(i.runs);t.most===void 0&&(t.most=qe(e,t,n,a));let d=n.finishes.map(t=>({ix:e.gx(t.entry),iy:e.gy(t.entry)})),f=[t.starts[0].rowSide>>1,n.finishes[0].rowSide>>1],p=(t,n)=>pe(e,{sources:s,targets:c,forbidden:a,own:r,box:t,shapes:u,most:n,ends:d,rows:f}),m=Je(e,[...s.map(e=>e.state),...c.keys()]),h=[e.gx0,e.gy0,e.gx1,e.gy1],g=t.free&&!t.free.every(t=>{let n=e.gx(t),r=e.gy(t);return n>=m[0]&&r>=m[1]&&n<=m[2]&&r<=m[3]}),_=p(g?h:m,t.most);if(!g&&(!_||Ye(e,_,t.starts,n.finishes)>2+t.hidden)){let e=p(h,t.most);e&&(!_||e.cost<_.cost)&&(_=e)}if(_||=(e.fails=(e.fails||0)+1,p(h,1/0)),!_)return null;let{states:v,source:y,target:b}=_,x=rt(v),S=b.pin;if(b.join){let{item:e,at:r}=b.join;n.junctions.push({item:t,index:x.length-1,trunk:e,at:r,cell:x[x.length-1]}),x=x.concat(e.route.cells.slice(r+1)),S=e.route.finish}return{start:y.pin,finish:S,cells:x}}function Ke(e,t){return t.finishes.map(t=>{let n=e.gx(t.entry),r=e.gy(t.entry);return{x0:n,x1:n,y0:r,y1:r,extra:t.cost}})}function qe(e,t,n,r){let i=t.starts.map(e=>({state:2*e.entry,g:e.cost,pin:e})),a=new Map;for(let e of n.finishes)a.set(2*e.entry,{extra:e.cost,ahead:-e.s,pin:e}),a.set(2*e.entry+1,{extra:e.cost+L.bend,pin:e});let o=Ke(e,n),s=Je(e,[...i.map(e=>e.state),...a.keys()]),c=e.work,l=pe(e,{sources:i,targets:a,forbidden:r,box:s,shapes:o,still:!0});if(!l||Ye(e,l,t.starts,n.finishes)>2){let t=pe(e,{sources:i,targets:a,forbidden:r,box:[e.gx0,e.gy0,e.gx1,e.gy1],shapes:o,still:!0});t&&(!l||t.cost<l.cost)&&(l=t)}return e.freeWork=(e.freeWork||0)+e.work-c,t.hidden=l?Ye(e,l,t.starts,n.finishes):0,l?(t.free=rt(l.states),l.steps+Math.ceil((V.least+V.share*l.steps*w)/w)):1/0}function Je(e,t){let n=1/0,r=1/0,i=-1/0,a=-1/0;for(let o of t){let t=o>>1,s=e.gx(t),c=e.gy(t);n=Math.min(n,s),i=Math.max(i,s),r=Math.min(r,c),a=Math.max(a,c)}return[Math.max(e.gx0,n-B),Math.max(e.gy0,r-B),Math.min(e.gx1,i+B),Math.min(e.gy1,a+B)]}function Ye(e,{states:t,source:n,target:r},i,a){let o=0;for(let n of t)e.inside[n>>1]&&(o+=1);let s=e=>Math.min(...e.map(e=>e.covered));return n.pin&&(o+=n.pin.covered-s(i)),r.pin&&(o+=r.pin.covered-s(a)),o}function Xe(e,t){let{occupied:n,marks:r}=e,i=e.gx(t),a=e.gy(t),o=0;for(let t=-2;t<=2;++t)for(let r=-2;r<=2;++r){let s=e.peek(i+r,a+t);s>=0&&(o+=n[2*s]+n[2*s+1])}return L.crowd*o+L.mark*r[t]}function Ze(e,t,n){for(let r of t.starts)if(!r.slot)for(let t of n.finishes){if(t.slot||r.s!==-t.s||(t.border-r.border)*r.s<=0||Math.abs(r.y-t.y)>ge)continue;let n=(r.y+t.y)/2,[i,a]=$e(e,r),[o,s]=$e(e,t);if(n<Math.max(i,o)||n>Math.min(a,s))continue;let c=Math.round(n/w),l=Math.min(r.border,t.border),u=Math.max(r.border,t.border),d=[];for(let t=Math.floor(l/w)+1;t*w<u;++t)d.push(e.cell(t,c));let{base:f,occupied:p}=e;if(d.every(t=>{let n=e.x(t);return p[2*t]?!1:f[2*t]<L.touch||(n-l<.65||u-n<.65)&&f[2*t]<L.table}))return{start:r,finish:t,cells:[],between:d,direct:!0,y:n}}return null}var Qe=.58;function $e(e,t){let n=t.band>=0?t.band:Qe,r=t.y-n,i=t.y+n;for(let n of e.boxes)if(!(t.s<0?n.right>t.border+1e-6:n.left<t.border-1e-6))for(let e of[n.top,n.bottom])e>t.y&&e<i&&(i=e-.02),e<t.y&&e>r&&(r=e+.02);return[r,i]}function et(e,t,n){let{cells:r,start:i,finish:a}=t.route,o=t=>e.gx(t),s=t=>e.gy(t),c=0;for(;c+1<r.length&&s(r[c+1])===s(r[0]);)c+=1;let l=Math.abs(e.x(r[0])-i.border);c=Math.max(c,Math.ceil((ve-l)/w));let u=tt(e,r,i,a),d=null;for(let e=c;e<r.length;++e){let i=r[e];if(n.has(i)){d=null;continue}let l=e+1<r.length?s(r[e+1])===s(i)?o(r[e+1])-o(i):0:-a.s;n.set(i,{item:t,at:e,limits:u[e],ahead:l});let f=o(i),p=s(i),m=e>c?f-o(r[e-1])+2*(p-s(r[e-1])):0;!d||m!==d.way?(d={x0:f,x1:f,y0:p,y1:p,way:d?m:0,extra:0},n.runs.push(d)):d.way||(d.way=m),d.x0=Math.min(d.x0,f),d.x1=Math.max(d.x1,f),d.y0=Math.min(d.y0,p),d.y1=Math.max(d.y1,p),d.extra=L.join+L.trunkShare*(r.length-1-e),d.ex=f,d.ey=p,d.slope=L.trunkShare}}function tt(e,t,n,r){let i=Array(t.length).fill(null),a=[];for(let n=1;n<t.length;++n){if(e.gx(t[n])!==e.gx(t[n-1]))continue;let r=a[a.length-1];r&&r[1]===n-1?r[1]=n:a.push([n-1,n])}if(!a.length)return i;let o=([e,t],n)=>{for(let r=e;r<=t;++r)i[r]=(i[r]||[]).concat([n])};return o(a[0],n.limit),o(a[a.length-1],r.limit),i}function nt(e,t){let n=new Set;for(let r of t.items){if(!r.route||r.route.direct)continue;let{cells:t,start:i,finish:a}=r.route,o=[];for(let n=1;n<t.length;++n){if(e.gx(t[n])!==e.gx(t[n-1]))continue;let r=o[o.length-1];r&&r[1]===n-1?r[1]=n:o.push([n-1,n])}if(!o.length)continue;let s=([r,i],a)=>{if((a.at-e.x(t[r]))*a.s<=1e-9)return;let o=e.gx(t[r])+a.s;for(let a=r;a<=i;++a)n.add(2*e.cell(o,e.gy(t[a]))+1)};s(o[0],i.limit),s(o[o.length-1],a.limit)}for(let e of t.states)n.delete(e);return[...n]}function rt(e){let t=[];for(let n of e){let e=n>>1;t[t.length-1]!==e&&t.push(e)}return t}function it(e,t){if(t.direct)return t.between.map(e=>2*e);let n=[],{cells:r,start:i,finish:a}=t;for(let e of i.stub)n.push(2*e);for(let e of a.stub)n.push(2*e);for(let t=0;t<r.length;++t){let i=r[t],a=t===0||e.gy(r[t-1])===e.gy(i),o=t===r.length-1||e.gy(r[t+1])===e.gy(i);(a||o)&&n.push(2*i),(!a||!o)&&n.push(2*i+1)}return n}var at=Math.max(2,T+D)+w;function ot(e,t,n){let r=t=>[e.gx(t),e.gy(t)],i=e=>({side:e.side,slot:e.slot,entry:r(e.entry)});return{boxes:new Map([...n].map(([e,t])=>[e,C(t)])),nets:new Map(t.map(e=>[e.key,{items:e.items.map(e=>({id:e.link.id,route:e.route&&{start:i(e.route.start),finish:i(e.route.finish),cells:e.route.cells.map(r),direct:e.route.direct?{y:e.route.y,between:e.route.between.map(r)}:null},free:e.free?e.free.map(r):null,most:e.most,hidden:e.hidden})),junctions:e.junctions.map(t=>({item:e.items.indexOf(t.item),index:t.index,trunk:e.items.indexOf(t.trunk),at:t.at,cell:r(t.cell)})),drawn:e.drawn||new Map}]))}}function st(e,t,n,r){let i=([t,n])=>e.cell(t,n),a=new Set,o=[],s=e=>({left:e.left-at,top:e.top-at,right:e.right+at,bottom:e.bottom+at});for(let[e,t]of n){let n=C(t),i=r.boxes.get(e);i&&[`left`,`top`,`right`,`bottom`].every(e=>Math.abs(n[e]-i[e])<1e-9)||(a.add(e),o.push(s(n)),i&&o.push(s(i)))}for(let[e,t]of r.boxes)n.has(e)||(a.add(e),o.push(s(t)));let c=([e,t])=>{let n=e*w,r=t*w;return o.some(e=>n>=e.left&&n<=e.right&&r>=e.top&&r<=e.bottom)},l=(t,n)=>{let r=t.find(e=>e.side===n.side&&e.slot===n.slot);return r&&e.gx(r.entry)===n.entry[0]&&e.gy(r.entry)===n.entry[1]?r:null},u=new Set;for(let n of t){let t=r.nets.get(n.key);if(t){n.before=[];for(let r of t.items){if(!r.route)continue;let t=r.route.direct?r.route.direct.between:r.route.cells;n.before.push(...it(e,{cells:t.map(i),start:{stub:[]},finish:{stub:[]}}))}}if(!(t&&t.items.length===n.items.length&&n.items.every((e,r)=>{let i=t.items[r];if(i.id!==e.link.id||!i.route||a.has(e.link.from.table)||a.has(e.link.to.table))return!1;let o=i.route;return!l(e.starts,o.start)||!l(n.finishes,o.finish)?!1:!(o.direct?o.direct.between:o.cells).some(c)&&!(i.free||[]).some(c)}))){u.add(n);continue}n.items.forEach((e,r)=>{let a=t.items[r],o=a.route,s=l(e.starts,o.start),c=l(n.finishes,o.finish);e.route=o.direct?{start:s,finish:c,cells:[],between:o.direct.between.map(i),direct:!0,y:o.direct.y}:{start:s,finish:c,cells:o.cells.map(i)},e.free=a.free?a.free.map(i):void 0,e.most=a.most,e.hidden=a.hidden}),n.junctions=t.junctions.map(e=>({item:n.items[e.item],index:e.index,trunk:n.items[e.trunk],at:e.at,cell:i(e.cell)})),n.kept=t.drawn;let o=new Set;for(let t of n.items)for(let n of it(e,t.route))o.add(n);Ue(e,n,o)}return u}var ct=.5,lt=.6,q=.5,ut=.3,dt=1,ft=.04,pt=1,mt=6,ht=3,gt=1.2,_t=1,vt=1.5,yt=.6,bt=3,xt=6.6,St=4,Ct=40,wt=.05;function Tt(e,t,n,r,i=[]){let a=(t,n)=>n===0?t.v>=0?e[t.v].u:t.x:t.h>=0?e[t.h].u:t.y,o=[];for(let s=0;s<St;++s){let c=+(s%2==0),l=e.filter(e=>e.axis===c);for(let e of l)e.a=1/0,e.b=-1/0;for(let n of t){let t=e[n.v];if(t.axis!==c)continue;let r=a(n.a,c),i=a(n.b,c);t.a=Math.min(t.a,r,i),t.b=Math.max(t.b,r,i)}let u=l.filter(e=>e.a<=e.b);if(!u.length)continue;for(let e of u)e.pass=s,e.ruleLo=-1/0,e.ruleHi=1/0,e.below=[],e.above=[],e.limits=[],e.walls=[],e.jogs=[],e.inLine=[];for(let t of n){let n=e[t.v];n.pass===s&&(n.ruleLo=Math.max(n.ruleLo,t.lo),n.ruleHi=Math.min(n.ruleHi,t.hi))}let d=new Set;for(let n of t){if(e[n.v].axis===c||!n.before||!n.after)continue;let t=c===1?n.a.v:n.a.h,r=c===1?n.b.v:n.b.h;if(t<0||r<0||t===r||Math.abs(e[t].u-e[r].u)>=_t)continue;let i=e[n.v].u,o=e=>a(e,c)-i;o(n.before)*o(n.after)>=0||(e[t].pass===s&&e[t].jogs.push(e[r]),e[r].pass===s&&e[r].jogs.push(e[t]),d.add(t+`,`+r).add(r+`,`+t))}let f=u.slice().sort((e,t)=>e.u-t.u),p=new Map(e.map((e,t)=>[e,t])),m=[],h=(e,t,n,r,i,a,o)=>{let s={p:e,q:t,want:n,push:r,kind:i,dot:a,span:o};e.above.push(s),t.below.push(s),m.push(s)};for(let e=0;e<f.length;++e){let t=f[e];for(let n=e+1;n<f.length;++n){let e=f[n];if(e.u-t.u>xt)break;let r=Math.max(t.a-e.b,e.a-t.b);if(r>yt){r<ht&&e.u-t.u<gt&&t.net!==e.net&&(t.inLine.push({v:e,side:1}),e.inLine.push({v:t,side:-1}));continue}let i=d.has(p.get(t)+`,`+p.get(e)),a=i?0:t.net===e.net?lt:ct,o=[Math.max(t.a,e.a),Math.min(t.b,e.b)];h(t,e,a,!i,`sep`,null,[Math.min(...o),Math.max(...o)])}}for(let t of i){let n=e[c===1?t.v:t.h],r=e[c===1?t.h:t.v].u;if(n.pass!==s)continue;let i=[r-q,r+q];for(let e of u)e.net===t.net||e.a>r+q||e.b<r-q||(e.u<n.u||e.u===n.u&&p.get(e)<p.get(n)?h(e,n,q,!0,`dot`,n,i):h(n,e,q,!0,`dot`,n,i))}for(let e of r()){let t=c===1?e.top:e.left,n=c===1?e.bottom:e.right,r=c===1?e.left:e.top,i=c===1?e.right:e.bottom,a=e.keep?e.keep[c===1?0:1]:ut;for(let o of u){if(e.net>=0&&e.net===o.net||o.a>n+.3||o.b<t-.3)continue;let s=o.a<n-.01&&o.b>t+.01;if(o.u<=r)s&&o.limits.push({side:1,at:r-a,o:e,span:[t,n]}),o.walls.push({at:r,side:1,push:Math.max(e.push,a)});else if(o.u>=i)s&&o.limits.push({side:-1,at:i+a,o:e,span:[t,n]}),o.walls.push({at:i,side:-1,push:Math.max(e.push,a)});else if(s){let a=o.u-r<i-o.u?r-ut:i+ut;Math.abs(a-o.u)<1.5&&o.walls.push({at:a,side:0,push:0}),e.net>=0&&o.limits.push({side:0,at:[r,i],o:e,span:[t,n]})}}}Et(f,m);for(let e of m)e.sep=Math.min(Math.max(0,e.q.u-e.p.u),e.want);for(let e of u){e.lo=e.u-bt,e.hi=e.u+bt,e.wallLo=-1/0,e.wallHi=1/0;for(let t of e.limits)t.side>0?e.wallHi=Math.min(e.wallHi,Math.max(e.u,t.at)):t.side<0&&(e.wallLo=Math.max(e.wallLo,Math.min(e.u,t.at)))}for(let e=0;e<Ct;++e){let e=0;for(let t of u){let n=-1/0,r=1/0;for(let e of t.below)n=Math.max(n,e.p.u+e.sep);for(let e of t.above)r=Math.min(r,e.q.u-e.sep);let i=Math.max(t.lo,t.ruleLo,t.wallLo,n),a=Math.min(t.hi,t.ruleHi,t.wallHi,r),o=i<=a?kt(t,i,a):Dt(t.u,t.ruleLo,t.ruleHi);e=Math.max(e,Math.abs(o-t.u)),t.u=o}if(e<.004)break}o=o.filter(e=>e.v.axis!==c);for(let e of m)e.q.u-e.p.u<e.want-wt&&o.push({kind:e.kind,v:e.p,w:e.q,dot:e.dot,at:e.span});for(let e of u)for(let t of e.limits)t.o.net<0||(t.side>0?e.u-t.at:t.side<0?t.at-e.u:Math.min(e.u-t.at[0],t.at[1]-e.u))>wt&&o.push({kind:`wall`,v:e,o:t.o,at:t.span})}return o}function Et(e,t){let n=new Map(e.map(e=>[e,e])),r=e=>{for(;n.get(e)!==e;)n.set(e,n.get(n.get(e))),e=n.get(e);return e};for(let e of t)n.set(r(e.p),r(e.q));let i=new Map;for(let t of e){let e=r(t);i.has(e)||i.set(e,[]),i.get(e).push(t)}for(let e of t)e.now=Math.min(Math.max(0,e.q.u-e.p.u),e.want);for(let e of i.values()){let t=e.map(e=>e.u),n=[[e=>e.want,!0],[e=>e.now,!0],[e=>e.now,!1]];for(let[r,i]of n){e.forEach((e,n)=>{e.u=t[n]});let n=e=>i?e.limits.reduce((t,n)=>n.side<0?Math.max(t,Math.min(n.at,e.ruleHi)):t,e.ruleLo):e.ruleLo,a=e=>i?e.limits.reduce((t,n)=>n.side>0?Math.min(t,Math.max(n.at,e.ruleLo)):t,e.ruleHi):e.ruleHi;for(let t of e){let e=Math.max(t.u,n(t));for(let n of t.below)e=Math.max(e,n.p.u+r(n));t.u=e}for(let t=e.length-1;t>=0;--t){let n=e[t],i=Math.min(n.u,a(n));for(let e of n.above)i=Math.min(i,e.q.u-r(e));n.u=i}if(e.every(e=>e.u>=n(e)-1e-6&&e.below.every(t=>e.u-t.p.u>=r(t)-1e-6)))break;if(!i)for(let t of e)t.u=Dt(t.u,t.ruleLo,t.ruleHi)}}}var Dt=(e,t,n)=>Math.max(t,Math.min(n,e));function Ot(e,t){let n=2*(e.held?mt:e.end?pt:ft)*(t-e.home);for(let r of e.inLine){let e=(r.v.u-t)*r.side;e<gt&&(n+=r.side*2*(gt-e))}for(let r of e.below){let e=t-r.p.u;r.push&&e<dt&&(n-=2*(dt-e))}for(let r of e.above){let e=r.q.u-t;r.push&&e<dt&&(n+=2*(dt-e))}for(let r of e.jogs)n+=2*vt*(t-r.u);for(let r of e.walls)if(r.side===0)n+=8*(t-r.at);else if(r.side>0){let e=r.at-t;e<r.push&&(n+=2*(r.push-e))}else{let e=t-r.at;e<r.push&&(n-=2*(r.push-e))}return n}function kt(e,t,n){if(Ot(e,t)>=0)return t;if(Ot(e,n)<=0)return n;let r=t,i=n;for(let t=0;t<24;++t){let t=(r+i)/2;Ot(e,t)>0?i=t:r=t}return(r+i)/2}var At=.6,jt=.5;function Mt(e,t,n=[]){let r={},i={},a=Ft(e,t),o=[],s=[],c=[],l=[],u=[],d=[],f=[];for(let n of t){let t=[];for(let a of n.items){if(!a.route)continue;let{start:o,finish:s}=a.route;if(a.route.direct){let e=Rt(a.route);i[a.link.id]=e,r[a.link.id]=Ut(e.map(([e,t])=>({x:e,y:t})),()=>0);let t=a.route.y;u.push(It(o,t,n.id),It(s,t,n.id));continue}let{cells:c}=a.route,f=[{ix:o.border/w,iy:o.iy}];for(let t of c)f.push({ix:e.gx(t),iy:e.gy(t)});f.push({ix:s.border/w,iy:s.iy});let p=[],m=0;for(let e=1;e<f.length;++e){let t=f[e].iy===f[e-1].iy?0:1;if((e===f.length-1?-1:f[e+1].iy===f[e].iy?0:1)!==t){let n=f[m],r=f[e];p.push({item:a,axis:t,line:t===0?n.iy:n.ix,lo:t===0?Math.min(n.ix,r.ix):Math.min(n.iy,r.iy),hi:t===0?Math.max(n.ix,r.ix):Math.max(n.iy,r.iy),pins:[]}),m=e}}p[0].pins.push(o),p[p.length-1].pins.push(s),t.push(...p),l.push({item:a,net:n,runs:p}),d.push({pin:o,run:p[0],net:n.id},{pin:s,run:p[p.length-1],net:n.id})}let s=new Map;for(let e of t){let t=e.axis+`:`+e.line;s.has(t)||s.set(t,[]),s.get(t).push(e)}n.lines=new Map,n.drawn=new Map;for(let[t,r]of s){r.sort((e,t)=>e.lo-t.lo);let i=null,s=[];for(let e of r)(!i||e.lo>i.hi+1e-9)&&(i={lo:e.lo,hi:e.hi,pieces:[]},s.push(i)),i.hi=Math.max(i.hi,e.hi),i.pieces.push(e);n.lines.set(t,s);for(let r of s){let{axis:i,line:s}=r.pieces[0],l=r.pieces.flatMap(e=>e.pins),u=s*w,d=u;if(r.v=o.length,l.length){let t=new Set(l.map(e=>a(e)));d=t.size===1?[...t][0]:u;let n=Math.max(...l.map(t=>$e(e,t)[0])),i=Math.min(...l.map(t=>$e(e,t)[1]));n>i&&(n=i=d),c.push({v:r.v,lo:n,hi:i})}let f=t+`:`+r.lo+`:`+r.hi,p=n.kept?n.kept.get(f):void 0;p!==void 0&&(d=p),o.push({axis:i,u:d,home:d,end:l.length>0,held:p!==void 0,net:n.id,line:s,from:r.lo,to:r.hi,id:f});for(let e of r.pieces)e.v=r.v}}for(let t of n.junctions){let r=e.gx(t.cell),i=e.gy(t.cell),a=Nt(n,0,i,r),o=Nt(n,1,r,i);a>=0&&o>=0&&f.push({h:a,v:o,net:n.id})}}for(let e of l){let{start:t,finish:n}=e.item.route,r=[{h:e.runs[0].v,v:-1,x:t.border,y:0}];for(let t=0;t+1<e.runs.length;++t){let n=e.runs[t],i=e.runs[t+1];r.push(n.axis===0?{h:n.v,v:i.v}:{h:i.v,v:n.v})}r.push({h:e.runs[e.runs.length-1].v,v:-1,x:n.border,y:0}),e.corners=r;for(let t=0;t<e.runs.length;++t)s.push({v:e.runs[t].v,a:r[t],b:r[t+1],before:r[t-1]||null,after:r[t+2]||null});e.runs.length>1&&(c.push(Pt(e.runs[1].v,t)),c.push(Pt(e.runs[e.runs.length-2].v,n)))}let p=e.boxes.map(e=>({...e,net:-1,push:1.2})),m=e=>({x:e.v>=0?o[e.v].u:e.x,y:e.h>=0?o[e.h].u:e.y}),h=()=>d.map(({pin:e,run:t,net:n})=>It(e,o[t.v].u,n)),g=Tt(o,s,c,()=>p.concat(u,h()),f);for(let e of o)t[e.net].drawn.set(e.id,e.u);for(let t of g)n.push(...Lt(e,t));let _=new Set(f.map(e=>e.h+`,`+e.v)),v=new Map;for(let e of l){e.points=e.corners.map(m);let t=zt(e.points,e.item.route.start.least,e.item.route.finish.least);for(let n=1;n<e.corners.length-1;++n){let r=e.corners[n].h+`,`+e.corners[n].v,i=_.has(r)?0:t[n-1];v.set(r,Math.min(v.has(r)?v.get(r):1/0,i))}}for(let e of l){let t=t=>v.get(e.corners[t].h+`,`+e.corners[t].v);r[e.item.link.id]=Ut(e.points,t),i[e.item.link.id]=e.points.map((n,r)=>r===0||r===e.points.length-1?[n.x,n.y]:[n.x,n.y,t(r)])}return{routes:r,junctions:f.map(e=>({...m(e),links:t[e.net].items.map(e=>e.link.id)})),lines:i,radius:At}}function Nt(e,t,n,r){let i=e.lines.get(t+`:`+n);if(!i)return-1;for(let e of i)if(r>=e.lo-1e-9&&r<=e.hi+1e-9)return e.v;return-1}function Pt(e,t){return t.s>0?{v:e,lo:t.border+t.least,hi:1/0}:{v:e,lo:-1/0,hi:t.border-t.least}}function Ft(e,t){let n=new Map;for(let r of t)for(let t of r.items){if(!t.route||t.route.direct)continue;let{cells:r,start:i,finish:a}=t.route;for(let[t,o]of[[i,r],[a,r.slice().reverse()]]){n.has(t.rowSide)||n.set(t.rowSide,{y:t.y,ends:new Map});let r=n.get(t.rowSide).ends;if(r.has(t.track))continue;let i=1;for(;i<o.length&&e.gy(o[i])===e.gy(o[0]);)i+=1;let a=i<o.length?Math.sign(e.gy(o[i])-e.gy(o[0])):0,s=Math.abs(e.x(o[i-1])-t.border);r.set(t.track,{track:t.track,way:a,out:s})}}let r=new Map;for(let[e,{y:t,ends:i}]of n){let n=[...i.values()].sort((e,t)=>e.way-t.way||(e.way<0?e.out-t.out:e.way>0?t.out-e.out:0)||e.track-t.track),a=n.length,o=a>1?2*jt/(a-1):0;r.set(e,new Map(n.map((e,n)=>[e.track,t+(n-(a-1)/2)*o])))}return e=>r.get(e.rowSide).get(e.track)}function It(e,t,n){let r=e.border+e.s*T;return{left:Math.min(e.border,r),right:Math.max(e.border,r),top:t-E,bottom:t+E,net:n,push:.6,keep:[D,.3]}}function Lt(e,{kind:t,v:n,w:r,dot:i,at:a}){let o=(t,[n,r])=>{let i=t.axis===0?0:1,a=[],o=Math.max(t.from,Math.floor(n/w)-1),s=Math.min(t.to,Math.ceil(r/w)+1);for(let n=Math.ceil(o-1e-9);n<=s+1e-9;++n){let r=t.axis===0?e.peek(n,t.line):e.peek(t.line,n);r>=0&&a.push(2*r+i)}return a},s=e=>({kind:t,net:e.net,states:o(e,a),at:e.axis===0?[a[0],e.u]:[e.u,a[0]]});return t===`wall`?[s(n)]:t===`dot`?[s(i===n?r:n)]:[s(n),s(r)]}function Rt(e){let{start:t,finish:n,y:r}=e,i=t.border,a=n.border,o=t.s,s=Math.max(t.least,n.least);return(a-i)*o>=s?[[i,r],[a,r]]:[[i,r],[i+o*t.least,r,0],[a-o*n.least,r,0],[a,r]]}function zt(e,t,n){let r=e.length,i=[];for(let a=1;a<r-1;++a){let o=e[a-1],s=e[a],c=e[a+1],l=Math.hypot(s.x-o.x,s.y-o.y),u=Math.hypot(c.x-s.x,c.y-s.y),d=a===1?l-t:l/2,f=a===r-2?u-n:u/2;i.push(Math.max(0,Math.min(At,d,f)))}return i}var Bt=3,Vt=Math.PI/2/Bt,Ht=1/Math.cos(Vt/2);function Ut(e,t){let n=[[`M`,e[0].x,e[0].y]],r=e.length;for(let i=1;i<r-1;++i){let r=e[i-1],a=e[i],o=e[i+1],s=Math.hypot(a.x-r.x,a.y-r.y),c=Math.hypot(o.x-a.x,o.y-a.y);if(s<1e-9||c<1e-9)continue;let l=t(i),u=(a.x-r.x)/s,d=(a.y-r.y)/s,f=(o.x-a.x)/c,p=(o.y-a.y)/c;if(n.push([`L`,a.x-u*l,a.y-d*l]),l<=0)continue;let m=a.x-u*l+f*l,h=a.y-d*l+p*l,g=(e,t)=>[m+t*l*(-f*Math.cos(e)+u*Math.sin(e)),h+t*l*(-p*Math.cos(e)+d*Math.sin(e))];for(let e=0;e<Bt;++e)n.push([`Q`,...g((e+.5)*Vt,Ht),...g((e+1)*Vt,1)])}return n.push([`L`,e[r-1].x,e[r-1].y]),n}var Wt=2,Gt=3;function Kt(){let e=re();return function(t,n={}){let r=performance.now(),i=0,a=t=>{if(!n.phase)return;let a=performance.now();n.phase(t,a-r,e.work-i),r=a,i=e.work},{tables:o,links:s}=Jt(t);if(!o.size)return qt({routes:{},junctions:[],lines:{},radius:At},null);e.reset([...o.values()].map(C)),e.debug=n.debug||null,e.fails=0,e.freeWork=0;let c=H({links:s},e,o),l=n.previous&&n.previous.memo,u=l?st(e,c,o,l):null;a(`grid`),we(e,c,u);for(let t=0;u&&t<Gt;++t){let t=Te(e,c).filter(e=>!u.has(e));if(!t.length)break;for(let e of t)u.add(e);we(e,c,u)}a(`negotiate`),U(e,c,u),a(`refine`),Ee(e,c,u),a(`untangle`),n.inspect&&n.inspect(e,c);let d=e=>u?e.filter(e=>u.has(c[e.net])):e,f=[],p=Mt(e,c,f),m=c.map(e=>e.drawn);f=d(f),a(`draw`);for(let t=0;t<Wt&&f.length;++t){let n=Oe(e,c),{price:r,undo:i}=De(e,c,f,u);if(r>2*L.cross*f.length){i();break}let a=[],o=Mt(e,c,a);if(a=d(a),e.debug){let n=e=>e.map(e=>`${e.kind} ${c[e.net].items[0].link.id} (${e.at.map(e=>e.toFixed(1))})`).join(`, `);e.debug(`check ${t}: faults ${f.length} -> ${a.length}, price ${r.toFixed(1)}: ${n(f)} -> ${n(a)}`)}if(a.length<f.length&&Oe(e,c)<=n&&r<=2*L.cross*(f.length-a.length))p=o,f=a,m=c.map(e=>e.drawn);else{i();break}}c.forEach((e,t)=>{e.drawn=m[t]}),a(`check`);for(let e of s)p.routes[e.id]||Yt(e,o,p);return n.stats&&n.stats({fails:e.fails,work:e.work,searches:e.searches,freeWork:e.freeWork,tiles:e.tiles,routed:u?u.size:c.length,nets:c.length}),qt(p,ot(e,c,o))}}function qt(e,t){return Object.defineProperty(e,"memo",{value:t,enumerable:!1})}function Jt(e){let t=new Map,n=e=>typeof e==`number`&&Number.isFinite(e);for(let r of e&&e.tables||[])!r||r.id===void 0||!n(r.x)||!n(r.y)||!n(r.width)||!n(r.height)||r.width<0||r.height<0||t.has(r.id)||t.set(r.id,r);let r=e=>{let r=e&&t.get(e.table);return r&&Array.isArray(r.rows)&&r.rows.find(t=>t&&t.name===e.row&&n(t.y))},i=[],a=new Set;for(let t of e&&e.links||[]){if(!t||t.id===void 0||a.has(t.id)||!r(t.from)||!r(t.to))continue;a.add(t.id);let e=e=>({...e,y:n(e.y)?e.y:r(e).y,band:n(r(e).band)?Math.max(0,r(e).band):-1});i.push({...t,from:e(t.from),to:e(t.to)})}return{tables:t,links:i}}function Yt(e,t,n){let r=t.get(e.from.table),i=t.get(e.to.table),a=r.x+r.width/2,o=e.from.y,s=i.x-i.width/2,c=e.to.y;n.routes[e.id]=[[`M`,a,o],[`L`,a+2,o],[`C`,a+6,o,s-6,c,s-2,c],[`L`,s,c]],n.lines[e.id]=[[a,o],[a+2,o,0],[s-2,c,0],[s,c]]}var Xt=`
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
  }`,Zt=`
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
  }`,Qt={name:`routes`,attach(e,t={}){let n=t.kind||(()=>``),r=t.otherwise===void 0?null:t.otherwise,i=t.dot===void 0?.3:t.dot,a=h(),o=Kt(),s=null,c=new Map,l=[],u=!0,d=0,f=0,p=!1,m=``;return e.onFrame(e=>{(e.positions||e.structure||e.nodes)&&(u=!0,g())}),e.on(`dragend`,()=>{u=!0,g()}),_(),{route:()=>_(!0),through:e=>c.has(e)?c.get(e).through:null,junctions:()=>l.slice(),dispose(){p=!0,clearTimeout(d)}};function h(){let t=e.gl,n=null,r=null,i=[],a=0,o=new Float32Array;return e.addLayer({order:-1,under:!0,draw(c){if(!i.length||!(a>0))return;n||s();let l=e.linkShapes(),u=new Map(l.links.map((e,t)=>[e,t]));o.length!==i.length*6*9&&(o=new Float32Array(i.length*6*9));let d=0;i.forEach(e=>{let t=e.links.length?u.get(e.links[0]):void 0,n=t===void 0?255:l.colors[t];[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]].forEach(t=>{o.set([e.x,e.y,a,(n>>>24&255)/255,(n>>>16&255)/255,(n>>>8&255)/255,(n&255)/255,t[0],t[1]],d),d+=9})}),t.disable(t.DEPTH_TEST),t.useProgram(n.id),t.uniformMatrix4fv(n.mvp,!1,c.mvp),t.bindBuffer(t.ARRAY_BUFFER,r),t.bufferData(t.ARRAY_BUFFER,o,t.DYNAMIC_DRAW),[[n.dot,3,0],[n.color,4,3],[n.corner,2,7]].forEach(([e,n,r])=>{t.enableVertexAttribArray(e),t.vertexAttribPointer(e,n,t.FLOAT,!1,36,r*4)}),t.drawArrays(t.TRIANGLES,0,i.length*6),[n.dot,n.color,n.corner].forEach(e=>t.disableVertexAttribArray(e))},dispose(){n&&t.deleteProgram(n.id),r&&t.deleteBuffer(r)}}),{set(t,n){i=t,a=n,e.requestFrame()}};function s(){t.getExtension(`OES_standard_derivatives`);let e=t.createProgram();if([[t.VERTEX_SHADER,Xt],[t.FRAGMENT_SHADER,Zt]].forEach(([n,r])=>{let i=t.createShader(n);if(t.shaderSource(i,r),t.compileShader(i),!t.getShaderParameter(i,t.COMPILE_STATUS))throw Error(`routeLinks: a dot shader does not compile: `+t.getShaderInfoLog(i));t.attachShader(e,i),t.deleteShader(i)}),t.linkProgram(e),!t.getProgramParameter(e,t.LINK_STATUS))throw Error(`routeLinks: the dot program does not link: `+t.getProgramInfoLog(e));n={id:e,mvp:t.getUniformLocation(e,`modelViewProjection`),dot:t.getAttribLocation(e,`dot`),color:t.getAttribLocation(e,`color`),corner:t.getAttribLocation(e,`corner`)},r=t.createBuffer()}}function g(){d||p||(d=setTimeout(()=>{d=0,u&&!p&&_()},Math.max(0,f-performance.now())))}function _(t){u=!1;let n=performance.now(),{scene:d,links:p}=v(),h=JSON.stringify(d);if(h===m&&t!==!0)return;m=h;let g=o(d,{previous:s});s=g,c=new Map,p.forEach((e,t)=>{let n=g.lines[t];if(n&&n.length>=2){let t=n.slice(1,-1);c.set(e,{through:t.map(e=>[e[0],-e[1]]),corners:t.map(e=>e.length>2?e[2]:null)})}}),l=(g.junctions||[]).map(e=>({x:e.x,y:-e.y,links:(e.links||[]).map(e=>p[e]).filter(Boolean)})),a.set(l,i),e.view.setDrawing({linkPath:e=>c.get(e)||r,linkCorner:{scene:g.radius}});let _=performance.now()-n;f=performance.now()+2*_,e.emit(`routes`,{ms:_,routed:c.size,junctions:l.length})}function v(){let{nodes:t,shapes:r}=e.nodeShapes(),i=e.layout,a=new Map;t.forEach((e,t)=>{let n=i&&i.getNodePosition(e.id);if(!n)return;let o=r[2*t],s=r[2*t+1];s>0||(s=o),o>0&&a.set(e.id,{id:e.id,x:n.x,y:-n.y,width:o,height:s,rows:[],boxed:r[2*t+1]>0})});let o=[],s=[];return e.graph.forEachLink(e=>{let t=y(e,`from`,a),r=y(e,`to`,a);t&&r&&(s.push({id:o.length,from:t,to:r,kind:String(n(e))}),o.push(e))}),{scene:{tables:[...a.values()],links:s},links:o}}function y(t,n,r){let i=r.get(n===`to`?t.toId:t.fromId);if(!i||!i.boxed)return null;let a=e.linkEndShapes(t,n),o=a&&a.filter(e=>e.facing&&e.facing[0]!==0&&!e.facing[1]);if(!o||!o.length)return null;let s=i.y-o[0].y,c=String(Math.round(s*1e3));return i.rows.some(e=>e.name===c)||i.rows.push({name:c,y:s,band:.5*(o[0].height||0)}),{table:i.id,row:c,y:s}}}},$t={'"':`"`,"`":"`","[":`]`};function en(e){let t=[],n=0,r=e.length;for(;n<r;){let i=e[n];if(i===` `||i===`	`||i===`
`||i===`\r`||i===`\f`)n+=1;else if(i===`-`&&e[n+1]===`-`)n=tn(e,n);else if(i===`#`&&(n===0||e[n-1]===`
`))n=tn(e,n);else if(i===`/`&&e[n+1]===`*`){let t=e.indexOf(`*/`,n+2);n=t<0?r:t+2}else if(i===`'`){let i=n+1;for(;i<r&&(e[i]!==`'`||e[i+1]===`'`);)i+=e[i]===`'`||e[i]===`\\`?2:1;t.push({kind:`string`,text:e.slice(n,i+1)}),n=i+1}else if(i===`$`&&/^\$[A-Za-z_]*\$/.test(e.slice(n,n+64))){let i=e.slice(n,e.indexOf(`$`,n+1)+1),a=e.indexOf(i,n+i.length);t.push({kind:`string`,text:i}),n=a<0?r:a+i.length}else if($t[i]&&!(i===`[`&&/[\]\d]/.test(e[n+1]||``))){let a=$t[i],o=n+1,s=``;for(;o<r;)if(e[o]===a&&e[o+1]===a)s+=a,o+=2;else{if(e[o]===a)break;s+=e[o],o+=1}t.push({kind:`name`,text:s,quoted:!0}),n=o+1}else if(/[A-Za-z_0-9\u0080-￿]/.test(i)){let i=n+1;for(;i<r&&/[A-Za-z_0-9$\u0080-￿]/.test(e[i]);)i+=1;t.push({kind:`name`,text:e.slice(n,i)}),n=i}else t.push({kind:`mark`,text:i}),n+=1}return t}function tn(e,t){let n=e.indexOf(`
`,t);return n<0?e.length:n+1}var J=(e,t)=>e&&e.kind===`name`&&!e.quoted&&e.text.toUpperCase()===t,Y=(e,t)=>e&&e.kind===`mark`&&e.text===t;function nn(e){let t=[],n=[],r=0;for(let i of e)Y(i,`(`)&&(r+=1),Y(i,`)`)&&(r=Math.max(0,r-1)),Y(i,`;`)&&r===0?(n.length&&t.push(n),n=[]):n.push(i);return n.length&&t.push(n),t}function rn(e){let t=0,n={peek:(n=0)=>e[t+n],next:()=>e[t++],done:()=>t>=e.length,take(...n){return n.every((n,r)=>J(e[t+r],n))?(t+=n.length,!0):!1},takeMark(n){return Y(e[t],n)?(t+=1,!0):!1},name(){let n=[];do{let r=e[t];if(!r||r.kind!==`name`)break;n.push(r.text),t+=1}while(Y(e[t],`.`)&&(t+=1));return n.length?{name:n[n.length-1],schema:n.length>1?n[n.length-2]:null}:null},list(){if(!Y(e[t],`(`))return null;t+=1;let n=[],r=[],i=0;for(;t<e.length;){let a=e[t++];if(Y(a,`(`)&&(i+=1),Y(a,`)`)){if(i===0)break;--i}Y(a,`,`)&&i===0?(n.push(r),r=[]):r.push(a)}return r.length&&n.push(r),n},names(){let e=n.list();return e?e.map(e=>e[0]&&e[0].text).filter(Boolean):null}};return n}var an=new Set([`NOT`,`NULL`,`DEFAULT`,`PRIMARY`,`REFERENCES`,`UNIQUE`,`CHECK`,`CONSTRAINT`,`COLLATE`,`GENERATED`,`AUTO_INCREMENT`,`AUTOINCREMENT`,`COMMENT`,`ON`,`IDENTITY`,`CHARSET`,`AS`,`ENCODE`,`DISTKEY`,`SORTKEY`,`INVISIBLE`,`VISIBLE`,`STORED`,`VIRTUAL`,`WITHOUT`]),on=new Set([`CONSTRAINT`,`PRIMARY`,`FOREIGN`,`UNIQUE`,`CHECK`,`EXCLUDE`,`LIKE`]),sn=new Set([`KEY`,`INDEX`,`FULLTEXT`,`SPATIAL`]);function cn(e){let t=e[0];if(!t||t.kind!==`name`||t.quoted)return!1;let n=t.text.toUpperCase();if(on.has(n))return!0;if(n===`PERIOD`)return J(e[1],`FOR`);if(!sn.has(n))return!1;let r=1;if((J(e[r],`KEY`)||J(e[r],`INDEX`))&&(r+=1),e[r]&&e[r].kind===`name`&&!J(e[r],`USING`)&&(r+=1),J(e[r],`USING`))return!0;let i=e[r+1];return Y(e[r],`(`)&&!!i&&!/^\d/.test(i.text)&&!J(i,`MAX`)}function ln(e){if(typeof e!=`string`)throw Error(`readSchema() takes the text of SQL statements`);let t=[],n=new Map,r=[],i=[],a=[],o=[],s=(e,t)=>(t?t+`.`:``)+e,c=e=>n.get(s(e.name,e.schema))||(e.schema?n.get(e.name):t.find(t=>t.name===e.name));for(let t of nn(en(e))){let e=rn(t);if(e.take(`CREATE`)){if(e.take(`OR`,`REPLACE`),e.take(`TEMPORARY`)||e.take(`TEMP`)||e.take(`GLOBAL`)||e.take(`LOCAL`))continue;e.take(`UNLOGGED`)||e.take(`FOREIGN`)||e.take(`VIRTUAL`),e.take(`MATERIALIZED`)?e.take(`VIEW`)&&i.push(e.name()):e.take(`VIEW`)?i.push((e.take(`IF`,`NOT`,`EXISTS`),e.name())):e.take(`TABLE`)?l(e):e.take(`UNIQUE`)&&(e.take(`CLUSTERED`)||e.take(`NONCLUSTERED`),e.take(`INDEX`)&&f(e))}else if(e.take(`ALTER`,`TABLE`)){e.take(`ONLY`)||e.take(`IF`,`EXISTS`),e.take(`ONLY`);let t=e.name();if(!t)continue;for(;!e.done();){if(!e.take(`ADD`)){e.next();continue}let n=[],r=0;for(;!e.done()&&!(Y(e.peek(),`,`)&&r===0);){let t=e.next();Y(t,`(`)&&(r+=1),Y(t,`)`)&&--r,n.push(t)}if(e.takeMark(`,`),cn(n))d(n,t);else{let e=c(t),r=+!!J(n[0],`COLUMN`);J(n[r],`IF`)&&J(n[r+1],`NOT`)&&J(n[r+2],`EXISTS`)&&(r+=3),e&&n.length>r&&u(e,t,n.slice(r))}}}}function l(e){e.take(`IF`,`NOT`,`EXISTS`);let r=e.name();if(!r)return;let i={id:s(r.name,r.schema),name:r.name,schema:r.schema,columns:[],partitions:[],parent:null};e.take(`PARTITION`,`OF`)&&(i.parent=e.name());let a=e.list();if(!a&&!i.parent)return;for(let e of a||[])e[0]&&(cn(e)?d(e,r):u(i,r,e));for(;!e.done();)if(e.take(`INHERITS`)){let t=e.list();t&&t[0]&&(i.parent=rn(t[0]).name())}else e.next();let o=i.id;n.has(o)||(n.set(o,i),t.push(i))}function u(e,t,n){let i=rn(n),a=i.next().text,s=[],c=0;for(;!i.done();){let e=i.peek();if(c===0&&e.kind===`name`&&!e.quoted&&an.has(e.text.toUpperCase())||c===0&&J(e,`CHARACTER`)&&J(i.peek(1),`SET`))break;Y(e,`(`)&&(c+=1),Y(e,`)`)&&--c,s.push(i.next())}let l={name:a,type:dn(s),primary:!1,notNull:!1};for(e.columns.push(l);!i.done();)if(i.take(`PRIMARY`,`KEY`))l.primary=!0,l.notNull=!0;else if(i.take(`NOT`,`NULL`))l.notNull=!0;else if(i.take(`UNIQUE`))o.push({ref:t,columns:[a]});else if(i.take(`REFERENCES`)){let e=i.name();e&&r.push({from:t,to:e,columns:[a],toColumns:i.names(),name:null})}else i.next()}function d(e,t){let n=rn(e),i=null;if(n.take(`CONSTRAINT`)&&![`PRIMARY`,`FOREIGN`,`UNIQUE`,`CHECK`].some(e=>J(n.peek(),e))&&(i=n.next().text),n.take(`PRIMARY`,`KEY`))n.take(`CLUSTERED`)||n.take(`NONCLUSTERED`),a.push({ref:t,columns:n.names()||[]});else if(n.take(`FOREIGN`,`KEY`)){n.peek()&&n.peek().kind===`name`&&n.next();let e=n.names()||[];if(!n.take(`REFERENCES`))return;let a=n.name();a&&e.length&&r.push({from:t,to:a,columns:e,toColumns:n.names(),name:i})}else n.take(`UNIQUE`)&&(n.take(`KEY`)||n.take(`INDEX`),n.peek()&&n.peek().kind===`name`&&!J(n.peek(),`USING`)&&n.next(),n.take(`USING`)&&n.next(),o.push({ref:t,columns:n.names()||[]}))}function f(e){if(e.take(`CONCURRENTLY`),e.take(`IF`,`NOT`,`EXISTS`),J(e.peek(),`ON`)||e.name(),!e.take(`ON`))return;e.take(`ONLY`);let t=e.name();e.take(`USING`)&&e.next();let n=e.names();t&&n&&n.length&&o.push({ref:t,columns:n})}for(let{ref:e,columns:t}of a){let n=c(e);if(n)for(let e of n.columns)t.includes(e.name)&&(e.primary=!0,e.notNull=!0)}let p=(e,t)=>e.length===t.length&&e.every(e=>t.includes(e)),m=new Map;for(let{ref:e,columns:t}of o){let n=c(e);n&&t.length&&(m.has(n)||m.set(n,[]),m.get(n).push(t))}function h(e,t){return[e.columns.filter(e=>e.primary).map(e=>e.name),...m.get(e)||[]].some(e=>e.length>0&&p(e,t))}for(let e of t){if(!e.parent)continue;let t=c(e.parent);t&&t!==e&&(t.partitions.push(e.name),e.partOf=t)}let g=e=>e&&(e.partOf||e),_=new Set,v=[];for(let e of r){let t=g(c(e.from)),n=g(c(e.to));if(!t||!n)continue;let r=e.toColumns;(!r||!r.length)&&(r=n.columns.filter(e=>e.primary).map(e=>e.name)),r.length||(r=e.columns);let i=[t.id,e.columns.join(),n.id,r.join()].join(`|`);if(_.has(i))continue;_.add(i);let a=c(e.from),o=e=>a.columns.find(t=>t.name===e)||t.columns.find(t=>t.name===e),s=h(a,e.columns)||a!==t&&h(t,e.columns),l=e.columns.some(e=>{let t=o(e);return!!t&&!t.notNull});v.push({from:t.id,to:n.id,columns:e.columns,toColumns:r,name:e.name,one:s,optional:l})}let y=t.filter(e=>!e.partOf).map(({id:e,name:t,schema:n,columns:r,partitions:i})=>({id:e,name:t,schema:n,columns:r,partitions:i}));if(!y.length)throw Error(`There is no CREATE TABLE statement in this text`);if(new Set(y.map(e=>e.schema||``)).size===1){let e=new Map(y.map(e=>[e.id,e.name]));for(let t of y)t.id=e.get(t.id);for(let t of v)t.from=e.get(t.from),t.to=e.get(t.to)}return{tables:y,references:v,views:i.filter(Boolean).map(e=>e.name)}}var un=[[/^character varying/,`varchar`],[/^character\b/,`char`],[/^timestamp\s*(\(\d+\))?\s+without time zone/,`timestamp$1`],[/^timestamp\s*(\(\d+\))?\s+with time zone/,`timestamptz$1`],[/^time\s*(\(\d+\))?\s+without time zone/,`time$1`],[/^time\s*(\(\d+\))?\s+with time zone/,`timetz$1`],[/^double precision/,`double`],[/^(enum|set)\s*\(.*\)$/,`$1`]];function dn(e){let t=``;for(let n of e){let e=n.kind===`name`&&!n.quoted?n.text.toLowerCase():n.text,r=n.kind===`mark`||/[(.[]$/.test(t)||t===``;t+=(r?``:` `)+e}t=t.replace(/\s*,\s*/g,`,`).replace(/^[a-z_]+\./,``);for(let[e,n]of un)t=t.replace(e,n);return t}var X=`#1f2328`,fn=`#59636e`,pn=`#ffffff`,mn=`system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`,hn=1,gn=1.15,Z=.9,_n=1.8,vn=2,yn=12,bn=18,xn={size:hn,font:mn,weight:400,color:X},Sn={...xn,weight:600},Cn={size:hn*.9,font:mn,weight:400,color:fn},wn={size:gn,font:mn,weight:700,color:X},Tn={...wn,weight:400,color:fn},En=(e,t)=>e.length>t?e.slice(0,t-1)+`…`:e;function Dn(e){let{name:t,schema:n,columns:r,partitions:i,joined:a,qualified:o}=e.data,s=r.map(e=>En(e.type,bn)),d=Math.max(yn,Z*2+u(t,wn)[0]+(o&&n?u(n+`.`,Tn)[0]:0),...r.map((e,t)=>Z*2+u(e.name,e.primary?Sn:xn)[0]+vn+u(s[t],Cn)[0])),p=l(`rect`,{size:[d,_n*1.25],color:0}),g=o&&n?h(`right`,[f(n+`.`,Tn),f(t,wn)],{align:`baseline`}):f(t,wn);c(g,p,`inside-left`,{gap:Z});let _=[p,l(`rect`,{size:[d,.08],color:X}),...r.map((e,t)=>{let n=l(`rect`,{size:[d,_n],color:0}),r=f(e.name,e.primary?Sn:xn);if(c(r,n,`inside-left`,{gap:Z}),e.primary&&c(l(`rect`,{size:[u(e.name,Sn)[0],.07],color:X,fadeWith:r}),r,`baseline`,{anchor:`top`,offset:[0,-.18]}),c(f(s[t],Cn),n,`inside-right`,{gap:Z}),a.has(e.name))for(let t of[`left`,`right`])c(l(`rect`,{size:[0,1.2000000000000002],color:0,end:e.name}),n,t,{anchor:`center`});return n})];if(i.length){let e=l(`rect`,{size:[d,_n],color:0});c(f(`${i.length} ${i.length===1?`partition`:`partitions`}`,{...Cn,weight:`italic 400`}),e,`inside-left`,{gap:Z}),_.push(e)}let v=l(`box`,{color:pn,corner:.3,stroke:{width:.1,color:X}});return m(v,h(`down`,_),[0,.2])}var On={width:.12,color:X},kn=(e,t)=>({mark:l(`rect`,{size:[.12,1.2],color:X}),at:e,offset:[t,0],turn:!0}),An=(e,t)=>({mark:l(`disc`,{size:.75,color:pn,stroke:On}),at:e,offset:[t,0],turn:!0});function jn(e){let{one:t,optional:n}=e.data;return[t?kn(0,.6):{mark:l(`diamond`,{size:[1.6,1.2],color:0,stroke:On,sweep:[0,180]}),at:0,turn:!0},kn(1,-.6),n?An(1,-1.35):kn(1,-1)]}var Mn=`--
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

`,Nn=3,Pn=3.6,Fn=11,In=600,Ln=1e4,Q={state:`loading`};window.schemaStatus=Q;var Rn=document.getElementById(`drawing`),zn=document.getElementById(`title`),Bn=document.getElementById(`counts`),Vn=document.getElementById(`about`),Hn=document.getElementById(`own`),Un=document.getElementById(`sql`),Wn=document.getElementById(`problem`),Gn=document.getElementById(`credit`),$=null,Kn=!1;t(document.createElement(`canvas`))?qn(Mn,{title:`Sakila`,page:`Sakila schema`,about:`The sample database of a DVD rental store. `,credit:!0}):document.body.classList.add(`no-webgl`);function qn(e,t){let n;try{if(n=ln(e),n.tables.length>In)throw Error(`This schema has ${n.tables.length} tables; the page draws up to ${In}`)}catch(e){return Q.state=`error`,Q.error=e.message,e}return Jn(n,t),null}function Jn(t,c){Q.state=`loading`;let l=new Set(t.tables.map(e=>e.schema||``)).size>1,u=n({multigraph:!0}),f=new Map(t.tables.map(e=>[e.id,new Set]));for(let e of t.references)f.get(e.from).add(e.columns[0]),f.get(e.to).add(e.toColumns[0]);for(let e of t.tables)u.addNode(e.id,{...e,joined:f.get(e.id),qualified:l,label:e.name});for(let e of t.references)u.addLink(e.from,e.to,{from:e.columns[0],to:e.toColumns[0],name:e.name,one:e.one,optional:e.optional});let m=d(Dn),h=[];u.forEachNode(e=>{h.push(m.of(e))});let S=s(h)||1,C=r(u,{springLength:Nn*S}),w=v(C,{size:m.size,room:m.room,margin:Pn*S,separate:!1,charge:!1}),T=0,E=performance.now();for(;T<Ln&&!C.step();)T+=1;w.separate();let D=$n(),O=[D.clientWidth||innerWidth,D.clientHeight||innerHeight];w.turn(O),w.pack(O);let k=e(D,{wglContextOptions:{antialias:!1}});k.setClearColor(1,1,1,1);let A=p(k,{graph:u,layout:C,theme:`light`,linkColor:522397875,linkWidth:1.25,linkEnd:(e,t)=>e.data[t],nodeLabel:e=>e.data.name,styles:{pointedColor:0,selectedColor:0,pointedScale:1,selectedScale:1,pointedRing:1499688703,selectedRing:157932287,ringHalo:4294967295}}),te=A.use(a,{marks:m,links:_(jn),background:pn});A.use(b,{clear:1,tiers:[{size:12,weight:600}]}),A.use(i),A.use(x);let j=A.use(Qt,{kind:e=>e.data.optional?`optional`:`required`});A.use(y,{box:!1}),A.use(o,{label:`The tables of ${c.title} and the foreign keys between them`});let M=A.use(g,{leastScale:()=>Kn?0:Math.max(Fn/S,te.readableScale()),maxScale:Fn/S,focus:Zn(t)}),N=A.use(ee,{label:`Find a table`,placeholder:`A table or a column`,text:e=>e.data.columns.map(e=>e.name),detail:Xn,style:`box-shadow:none;border-color:#1f2328;`});A.on(`search`,e=>{e.node&&M.zoomTo(e.node)}),Kn=!1,M.fit(),$={scene:k,view:A,fit:M,search:N},Object.assign(window,{view:A,layout:C,sizes:w,marks:m,graph:u,fit:M,routes:j}),zn.textContent=c.title,Bn.textContent=Qn(t),Vn.textContent=c.about||``,Gn.hidden=!c.credit,document.title=c.page||c.title,Object.assign(Q,{state:`ready`,tables:t.tables.length,references:t.references.length,em:S,steps:T,layoutMs:Math.round(performance.now()-E),overlaps:w.overlaps(),...Yn(u,C,m,S)})}function Yn(e,t,n,r){let i=(e,t,n)=>{let r=Math.hypot(t,n)||1;return Math.min(e[0]/2/(Math.abs(t)/r||1e-9),e[1]/2/(Math.abs(n)/r||1e-9))},a=[];e.forEachLink(o=>{let s=t.getNodePosition(o.fromId),c=t.getNodePosition(o.toId),l=c.x-s.x,u=c.y-s.y;a.push((Math.hypot(l,u)-i(n.size(e.getNode(o.fromId)),l,u)-i(n.size(e.getNode(o.toId)),l,u))/r)}),a.sort((e,t)=>e-t);let o=t.getGraphRect(),s=0;return e.forEachNode(e=>{let[t,r]=n.size(e);s+=t*r}),{linkGap:Math.round(a[a.length>>1]*10)/10,covered:Math.round(100*s/((o.max_x-o.min_x)*(o.max_y-o.min_y)))+`%`}}function Xn(e,t){let n=S(t);if(!n||S(e.data.name).includes(n))return``;let r=e.data.columns.find(e=>S(e.name).includes(n));return r?r.name:``}function Zn(e){let t=new Map(e.tables.map(e=>[e.id,0]));for(let{from:n,to:r}of e.references)t.set(n,t.get(n)+1),t.set(r,t.get(r)+1);return[...t].sort((e,t)=>t[1]-e[1])[0][0]}function Qn(e){return`${`${e.tables.length} ${e.tables.length===1?`table`:`tables`}`}, ${`${e.references.length} foreign ${e.references.length===1?`key`:`keys`}`}`}function $n(){$&&($.view.dispose(),$.scene.dispose()),Rn.textContent=``;let e=document.createElement(`canvas`);return e.id=`cnv`,Rn.appendChild(e),e}document.getElementById(`open-own`).addEventListener(`click`,()=>{Wn.textContent=``,Hn.showModal(),Un.focus()}),document.getElementById(`cancel`).addEventListener(`click`,()=>Hn.close()),document.getElementById(`find`).addEventListener(`click`,e=>{$&&$.search.open(``,e.currentTarget)}),document.getElementById(`whole`).addEventListener(`click`,()=>{Kn=!0,$&&$.fit.fit()}),document.getElementById(`own-form`).addEventListener(`submit`,e=>{e.preventDefault(),er(Un.value,`Your schema`)}),document.getElementById(`file`).addEventListener(`change`,async e=>{let t=e.target.files[0];t&&er(await t.text(),t.name),e.target.value=``}),addEventListener(`dragover`,e=>{e.preventDefault(),document.body.classList.add(`dropping`)}),addEventListener(`dragleave`,e=>{e.relatedTarget||document.body.classList.remove(`dropping`)}),addEventListener(`drop`,async e=>{e.preventDefault(),document.body.classList.remove(`dropping`);let t=e.dataTransfer.files[0];t&&er(await t.text(),t.name)});function er(e,t){let n=qn(e,{title:t.replace(/\.sql$/i,``),about:``});n?(Wn.textContent=`${n.message}.`,Hn.open||Hn.showModal()):Hn.close()}