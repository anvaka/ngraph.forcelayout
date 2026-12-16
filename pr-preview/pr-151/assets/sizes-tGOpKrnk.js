import{n as e}from"./rolldown-runtime-BLXQ4ufn.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var t=function(e){r(e);var t=n(e);return e.on=t.on,e.off=t.off,e.fire=t.fire,e};function n(e){var t=Object.create(null);return{on:function(n,r,i){if(typeof r!=`function`)throw Error(`callback is expected to be a function`);var a=t[n];return(a||=t[n]=[]).push({callback:r,ctx:i}),e},off:function(n,r){if(n===void 0)return t=Object.create(null),e;if(t[n]){if(typeof r!=`function`)delete t[n];else for(var i=t[n],a=0;a<i.length;++a)i[a].callback===r&&i.splice(a,1)}return e},fire:function(n){var r=t[n];if(!r)return e;var i;arguments.length>1&&(i=Array.prototype.splice.call(arguments,1));for(var a=0;a<r.length;++a){var o=r[a];o.callback.apply(o.ctx,i)}return e}}}function r(e){if(!e)throw Error(`Eventify cannot use falsy object as events subject`);for(var t=[`on`,`fire`,`off`],n=0;n<t.length;++n)if(e.hasOwnProperty(t[n]))throw Error(`Subject cannot be eventified, since it already has property '`+t[n]+`'`)}var i=1e-6,a=typeof Float32Array<`u`?Float32Array:Array;Math.hypot||(Math.hypot=function(){for(var e=0,t=arguments.length;t--;)e+=arguments[t]*arguments[t];return Math.sqrt(e)});function o(){var e=new a(9);return a!=Float32Array&&(e[1]=0,e[2]=0,e[3]=0,e[5]=0,e[6]=0,e[7]=0),e[0]=1,e[4]=1,e[8]=1,e}function s(){var e=new a(16);return a!=Float32Array&&(e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0),e[0]=1,e[5]=1,e[10]=1,e[15]=1,e}function c(e,t){return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],e[9]=t[9],e[10]=t[10],e[11]=t[11],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15],e}function l(e,t){var n=t[0],r=t[1],i=t[2],a=t[3],o=t[4],s=t[5],c=t[6],l=t[7],u=t[8],d=t[9],f=t[10],p=t[11],m=t[12],h=t[13],g=t[14],_=t[15],v=n*s-r*o,y=n*c-i*o,b=n*l-a*o,x=r*c-i*s,S=r*l-a*s,C=i*l-a*c,w=u*h-d*m,T=u*g-f*m,E=u*_-p*m,D=d*g-f*h,O=d*_-p*h,k=f*_-p*g,A=v*k-y*O+b*D+x*E-S*T+C*w;return A?(A=1/A,e[0]=(s*k-c*O+l*D)*A,e[1]=(i*O-r*k-a*D)*A,e[2]=(h*C-g*S+_*x)*A,e[3]=(f*S-d*C-p*x)*A,e[4]=(c*E-o*k-l*T)*A,e[5]=(n*k-i*E+a*T)*A,e[6]=(g*b-m*C-_*y)*A,e[7]=(u*C-f*b+p*y)*A,e[8]=(o*O-s*E+l*w)*A,e[9]=(r*E-n*O-a*w)*A,e[10]=(m*S-h*b+_*v)*A,e[11]=(d*b-u*S-p*v)*A,e[12]=(s*T-o*D-c*w)*A,e[13]=(n*D-r*T+i*w)*A,e[14]=(h*y-m*x-g*v)*A,e[15]=(u*x-d*y+f*v)*A,e):null}function u(e,t,n){var r=t[0],i=t[1],a=t[2],o=t[3],s=t[4],c=t[5],l=t[6],u=t[7],d=t[8],f=t[9],p=t[10],m=t[11],h=t[12],g=t[13],_=t[14],v=t[15],y=n[0],b=n[1],x=n[2],S=n[3];return e[0]=y*r+b*s+x*d+S*h,e[1]=y*i+b*c+x*f+S*g,e[2]=y*a+b*l+x*p+S*_,e[3]=y*o+b*u+x*m+S*v,y=n[4],b=n[5],x=n[6],S=n[7],e[4]=y*r+b*s+x*d+S*h,e[5]=y*i+b*c+x*f+S*g,e[6]=y*a+b*l+x*p+S*_,e[7]=y*o+b*u+x*m+S*v,y=n[8],b=n[9],x=n[10],S=n[11],e[8]=y*r+b*s+x*d+S*h,e[9]=y*i+b*c+x*f+S*g,e[10]=y*a+b*l+x*p+S*_,e[11]=y*o+b*u+x*m+S*v,y=n[12],b=n[13],x=n[14],S=n[15],e[12]=y*r+b*s+x*d+S*h,e[13]=y*i+b*c+x*f+S*g,e[14]=y*a+b*l+x*p+S*_,e[15]=y*o+b*u+x*m+S*v,e}function d(e,t,n){var r=n[0],i=n[1],a=n[2],o,s,c,l,u,d,f,p,m,h,g,_;return t===e?(e[12]=t[0]*r+t[4]*i+t[8]*a+t[12],e[13]=t[1]*r+t[5]*i+t[9]*a+t[13],e[14]=t[2]*r+t[6]*i+t[10]*a+t[14],e[15]=t[3]*r+t[7]*i+t[11]*a+t[15]):(o=t[0],s=t[1],c=t[2],l=t[3],u=t[4],d=t[5],f=t[6],p=t[7],m=t[8],h=t[9],g=t[10],_=t[11],e[0]=o,e[1]=s,e[2]=c,e[3]=l,e[4]=u,e[5]=d,e[6]=f,e[7]=p,e[8]=m,e[9]=h,e[10]=g,e[11]=_,e[12]=o*r+u*i+m*a+t[12],e[13]=s*r+d*i+h*a+t[13],e[14]=c*r+f*i+g*a+t[14],e[15]=l*r+p*i+_*a+t[15]),e}function f(e,t,n){var r=n[0],i=n[1],a=n[2];return e[0]=t[0]*r,e[1]=t[1]*r,e[2]=t[2]*r,e[3]=t[3]*r,e[4]=t[4]*i,e[5]=t[5]*i,e[6]=t[6]*i,e[7]=t[7]*i,e[8]=t[8]*a,e[9]=t[9]*a,e[10]=t[10]*a,e[11]=t[11]*a,e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15],e}function p(e,t,n,r){var a=r[0],o=r[1],s=r[2],c=Math.hypot(a,o,s),l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M;return c<i?null:(c=1/c,a*=c,o*=c,s*=c,l=Math.sin(n),u=Math.cos(n),d=1-u,f=t[0],p=t[1],m=t[2],h=t[3],g=t[4],_=t[5],v=t[6],y=t[7],b=t[8],x=t[9],S=t[10],C=t[11],w=a*a*d+u,T=o*a*d+s*l,E=s*a*d-o*l,D=a*o*d-s*l,O=o*o*d+u,k=s*o*d+a*l,A=a*s*d+o*l,j=o*s*d-a*l,M=s*s*d+u,e[0]=f*w+g*T+b*E,e[1]=p*w+_*T+x*E,e[2]=m*w+v*T+S*E,e[3]=h*w+y*T+C*E,e[4]=f*D+g*O+b*k,e[5]=p*D+_*O+x*k,e[6]=m*D+v*O+S*k,e[7]=h*D+y*O+C*k,e[8]=f*A+g*j+b*M,e[9]=p*A+_*j+x*M,e[10]=m*A+v*j+S*M,e[11]=h*A+y*j+C*M,t!==e&&(e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15]),e)}function m(e,t,n){var r=Math.sin(n),i=Math.cos(n),a=t[4],o=t[5],s=t[6],c=t[7],l=t[8],u=t[9],d=t[10],f=t[11];return t!==e&&(e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15]),e[4]=a*i+l*r,e[5]=o*i+u*r,e[6]=s*i+d*r,e[7]=c*i+f*r,e[8]=l*i-a*r,e[9]=u*i-o*r,e[10]=d*i-s*r,e[11]=f*i-c*r,e}function h(e,t,n){var r=Math.sin(n),i=Math.cos(n),a=t[0],o=t[1],s=t[2],c=t[3],l=t[8],u=t[9],d=t[10],f=t[11];return t!==e&&(e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15]),e[0]=a*i-l*r,e[1]=o*i-u*r,e[2]=s*i-d*r,e[3]=c*i-f*r,e[8]=a*r+l*i,e[9]=o*r+u*i,e[10]=s*r+d*i,e[11]=c*r+f*i,e}function g(e,t,n){var r=Math.sin(n),i=Math.cos(n),a=t[0],o=t[1],s=t[2],c=t[3],l=t[4],u=t[5],d=t[6],f=t[7];return t!==e&&(e[8]=t[8],e[9]=t[9],e[10]=t[10],e[11]=t[11],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15]),e[0]=a*i+l*r,e[1]=o*i+u*r,e[2]=s*i+d*r,e[3]=c*i+f*r,e[4]=l*i-a*r,e[5]=u*i-o*r,e[6]=d*i-s*r,e[7]=f*i-c*r,e}function _(e,t,n){var r=t[0],i=t[1],a=t[2],o=t[3],s=r+r,c=i+i,l=a+a,u=r*s,d=r*c,f=r*l,p=i*c,m=i*l,h=a*l,g=o*s,_=o*c,v=o*l;return e[0]=1-(p+h),e[1]=d+v,e[2]=f-_,e[3]=0,e[4]=d-v,e[5]=1-(u+h),e[6]=m+g,e[7]=0,e[8]=f+_,e[9]=m-g,e[10]=1-(u+p),e[11]=0,e[12]=n[0],e[13]=n[1],e[14]=n[2],e[15]=1,e}function v(e,t){return e[0]=t[12],e[1]=t[13],e[2]=t[14],e}function y(e,t){var n=new a(3);(function(e,t){var n=t[0],r=t[1],i=t[2],a=t[4],o=t[5],s=t[6],c=t[8],l=t[9],u=t[10];return e[0]=Math.hypot(n,r,i),e[1]=Math.hypot(a,o,s),e[2]=Math.hypot(c,l,u),e})(n,t);var r=1/n[0],i=1/n[1],o=1/n[2],s=t[0]*r,c=t[1]*i,l=t[2]*o,u=t[4]*r,d=t[5]*i,f=t[6]*o,p=t[8]*r,m=t[9]*i,h=t[10]*o,g=s+d+h,_=0;return g>0?(_=Math.sqrt(g+1)*2,e[3]=.25*_,e[0]=(f-m)/_,e[1]=(p-l)/_,e[2]=(c-u)/_):s>d&&s>h?(_=Math.sqrt(1+s-d-h)*2,e[3]=(f-m)/_,e[0]=.25*_,e[1]=(c+u)/_,e[2]=(p+l)/_):d>h?(_=Math.sqrt(1+d-s-h)*2,e[3]=(p-l)/_,e[0]=(c+u)/_,e[1]=.25*_,e[2]=(f+m)/_):(_=Math.sqrt(1+h-s-d)*2,e[3]=(c-u)/_,e[0]=(p+l)/_,e[1]=(f+m)/_,e[2]=.25*_),e}var b=function(e,t,n,r,i){var a=1/Math.tan(t/2),o;return e[0]=a/n,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=a,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[11]=-1,e[12]=0,e[13]=0,e[15]=0,i!=null&&i!==1/0?(o=1/(r-i),e[10]=(i+r)*o,e[14]=2*i*r*o):(e[10]=-1,e[14]=-2*r),e};function x(e,t,n,r){var i=t[0],a=t[1],o=t[2],s=r[0],c=r[1],l=r[2],u=i-n[0],d=a-n[1],f=o-n[2],p=u*u+d*d+f*f;p>0&&(p=1/Math.sqrt(p),u*=p,d*=p,f*=p);var m=c*f-l*d,h=l*u-s*f,g=s*d-c*u;return(p=m*m+h*h+g*g)>0&&(p=1/Math.sqrt(p),m*=p,h*=p,g*=p),e[0]=m,e[1]=h,e[2]=g,e[3]=0,e[4]=d*g-f*h,e[5]=f*m-u*g,e[6]=u*h-d*m,e[7]=0,e[8]=u,e[9]=d,e[10]=f,e[11]=0,e[12]=i,e[13]=a,e[14]=o,e[15]=1,e}function S(){var e=new a(3);return a!=Float32Array&&(e[0]=0,e[1]=0,e[2]=0),e}function C(e,t,n){var r=new a(3);return r[0]=e,r[1]=t,r[2]=n,r}function w(e,t,n,r){return e[0]=t,e[1]=n,e[2]=r,e}function T(e,t,n,r){return e[0]=t[0]+n[0]*r,e[1]=t[1]+n[1]*r,e[2]=t[2]+n[2]*r,e}function E(e,t){var n=t[0],r=t[1],i=t[2],a=n*n+r*r+i*i;return a>0&&(a=1/Math.sqrt(a)),e[0]=t[0]*a,e[1]=t[1]*a,e[2]=t[2]*a,e}function D(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]}function O(e,t,n){var r=t[0],i=t[1],a=t[2],o=n[0],s=n[1],c=n[2];return e[0]=i*c-a*s,e[1]=a*o-r*c,e[2]=r*s-i*o,e}function k(e,t,n){var r=t[0],i=t[1],a=t[2],o=n[3]*r+n[7]*i+n[11]*a+n[15];return o||=1,e[0]=(n[0]*r+n[4]*i+n[8]*a+n[12])/o,e[1]=(n[1]*r+n[5]*i+n[9]*a+n[13])/o,e[2]=(n[2]*r+n[6]*i+n[10]*a+n[14])/o,e}function A(e,t,n){var r=n[0],i=n[1],a=n[2],o=n[3],s=t[0],c=t[1],l=t[2],u=i*l-a*c,d=a*s-r*l,f=r*c-i*s,p=i*f-a*d,m=a*u-r*f,h=r*d-i*u,g=o*2;return u*=g,d*=g,f*=g,p*=2,m*=2,h*=2,e[0]=s+u+p,e[1]=c+d+m,e[2]=l+f+h,e}var j=function(e,t,n){return e[0]=t[0]-n[0],e[1]=t[1]-n[1],e[2]=t[2]-n[2],e},M=function(e){var t=e[0],n=e[1],r=e[2];return Math.hypot(t,n,r)};(function(){var e=S();return function(t,n,r,i,a,o){var s,c;for(n||=3,r||=0,c=i?Math.min(i*n+r,t.length):t.length,s=r;s<c;s+=n)e[0]=t[s],e[1]=t[s+1],e[2]=t[s+2],a(e,e,o),t[s]=e[0],t[s+1]=e[1],t[s+2]=e[2];return t}})();function N(e,t,n){var r=t[0],i=t[1],a=t[2],o=t[3];return e[0]=n[0]*r+n[4]*i+n[8]*a+n[12]*o,e[1]=n[1]*r+n[5]*i+n[9]*a+n[13]*o,e[2]=n[2]*r+n[6]*i+n[10]*a+n[14]*o,e[3]=n[3]*r+n[7]*i+n[11]*a+n[15]*o,e}(function(){var e=function(){var e=new a(4);return a!=Float32Array&&(e[0]=0,e[1]=0,e[2]=0,e[3]=0),e}();return function(t,n,r,i,a,o){var s,c;for(n||=4,r||=0,c=i?Math.min(i*n+r,t.length):t.length,s=r;s<c;s+=n)e[0]=t[s],e[1]=t[s+1],e[2]=t[s+2],e[3]=t[s+3],a(e,e,o),t[s]=e[0],t[s+1]=e[1],t[s+2]=e[2],t[s+3]=e[3];return t}})();function P(){var e=new a(4);return a!=Float32Array&&(e[0]=0,e[1]=0,e[2]=0),e[3]=1,e}function F(e,t,n){n*=.5;var r=Math.sin(n);return e[0]=r*t[0],e[1]=r*t[1],e[2]=r*t[2],e[3]=Math.cos(n),e}function I(e,t,n,r){var a=t[0],o=t[1],s=t[2],c=t[3],l=n[0],u=n[1],d=n[2],f=n[3],p,m=a*l+o*u+s*d+c*f,h,g,_;return m<0&&(m=-m,l=-l,u=-u,d=-d,f=-f),1-m>i?(p=Math.acos(m),h=Math.sin(p),g=Math.sin((1-r)*p)/h,_=Math.sin(r*p)/h):(g=1-r,_=r),e[0]=g*a+_*l,e[1]=g*o+_*u,e[2]=g*s+_*d,e[3]=g*c+_*f,e}function L(e,t){var n=t[0]+t[4]+t[8],r;if(n>0)r=Math.sqrt(n+1),e[3]=.5*r,r=.5/r,e[0]=(t[5]-t[7])*r,e[1]=(t[6]-t[2])*r,e[2]=(t[1]-t[3])*r;else{var i=0;t[4]>t[0]&&(i=1),t[8]>t[i*3+i]&&(i=2);var a=(i+1)%3,o=(i+2)%3;r=Math.sqrt(t[i*3+i]-t[a*3+a]-t[o*3+o]+1),e[i]=.5*r,r=.5/r,e[3]=(t[a*3+o]-t[o*3+a])*r,e[a]=(t[a*3+i]+t[i*3+a])*r,e[o]=(t[o*3+i]+t[i*3+o])*r}return e}var R=function(e,t,n,r,i){return e[0]=t,e[1]=n,e[2]=r,e[3]=i,e},z=function(e,t){var n=t[0],r=t[1],i=t[2],a=t[3],o=n*n+r*r+i*i+a*a;return o>0&&(o=1/Math.sqrt(o)),e[0]=n*o,e[1]=r*o,e[2]=i*o,e[3]=a*o,e};(function(){var e=S(),t=C(1,0,0),n=C(0,1,0);return function(r,i,a){var o=D(i,a);return o<-.999999?(O(e,t,i),M(e)<1e-6&&O(e,n,i),E(e,e),F(r,e,Math.PI),r):o>.999999?(r[0]=0,r[1]=0,r[2]=0,r[3]=1,r):(O(e,i,a),r[0]=e[0],r[1]=e[1],r[2]=e[2],r[3]=1+o,z(r,r))}})(),(function(){var e=P(),t=P();return function(n,r,i,a,o,s){return I(e,r,o,s),I(t,i,a,s),I(n,e,t,2*s*(1-s)),n}})(),(function(){var e=o();return function(t,n,r,i){return e[0]=r[0],e[3]=r[1],e[6]=r[2],e[1]=i[0],e[4]=i[1],e[7]=i[2],e[2]=-n[0],e[5]=-n[1],e[8]=-n[2],z(t,L(t,e))}})(),(function(){var e=function(){var e=new a(2);return a!=Float32Array&&(e[0]=0,e[1]=0),e}();return function(t,n,r,i,a,o){var s,c;for(n||=2,r||=0,c=i?Math.min(i*n+r,t.length):t.length,s=r;s<c;s+=n)e[0]=t[s],e[1]=t[s+1],a(e,e,o),t[s]=e[0],t[s+1]=e[1];return t}})();var B=class{children;parent;model;worldModel;modelViewProjection;worldTransformNeedsUpdate;modelViewProjectionNeedsUpdate;type;scene;constructor(){this.children=[],this.model=s(),this.worldModel=s(),this.modelViewProjection=s(),this.worldTransformNeedsUpdate=!0,this.modelViewProjectionNeedsUpdate=!0,this.type=`Element`,this.scene=null,this.parent=null}appendChild(e,t=!1){e.parent=this,t?this.children.unshift(e):this.children.push(e),e.bindScene&&e.bindScene(this.scene),this.scene&&this.scene.renderFrame()}insertChildAfter(e,t){e.parent=this;let n=this.children.indexOf(t);if(n<0)throw Error(`Could not find element to insert after`);this.children.splice(n+1,0,e),e.bindScene&&e.bindScene(this.scene),this.scene&&this.scene.renderFrame()}bindScene(e){this.scene=e,this.worldTransformNeedsUpdate=!0,this.modelViewProjectionNeedsUpdate=!0}traverse(e,t){e(this);for(var n=0;n<this.children.length;++n)this.children[n].traverse(e,t);t&&t(this)}rotate(e,t){return p(this.model,this.model,e,t),this.worldTransformNeedsUpdate=!0,this.scene&&this.scene.renderFrame(),this}rotateX(e){return m(this.model,this.model,e),this.worldTransformNeedsUpdate=!0,this.scene&&this.scene.renderFrame(),this}rotateY(e){return h(this.model,this.model,e),this.worldTransformNeedsUpdate=!0,this.scene&&this.scene.renderFrame(),this}rotateZ(e){return g(this.model,this.model,e),this.worldTransformNeedsUpdate=!0,this.scene&&this.scene.renderFrame(),this}scale(e){return f(this.model,this.model,e),this.worldTransformNeedsUpdate=!0,this.scene&&this.scene.renderFrame(),this}translate(e){return d(this.model,this.model,e),this.worldTransformNeedsUpdate=!0,this.scene&&this.scene.renderFrame(),this}removeChild(e){let t=this.children.indexOf(e);t>-1&&(this.children.splice(t,1),e.bindScene(null)),this.scene&&this.scene.renderFrame()}updateWorldTransform(e=!1){(this.worldTransformNeedsUpdate||e)&&(this.parent?u(this.worldModel,this.parent.worldModel,this.model):c(this.worldModel,this.model),this.modelViewProjectionNeedsUpdate=!0,this.worldTransformNeedsUpdate=!1,e=!0);let t=e;for(var n=this.children,r=0;r<n.length;r++)t=n[r].updateWorldTransform(e)||t;return t}scheduleMVPUpdate(){this.modelViewProjectionNeedsUpdate=!0;let e=this.children;for(var t=0;t<e.length;t++)e[t].scheduleMVPUpdate()}updateModelViewProjection(e,t){this.modelViewProjectionNeedsUpdate&&=(u(this.modelViewProjection,e,t),u(this.modelViewProjection,this.modelViewProjection,this.worldModel),!1)}draw(e,t){for(var n=0;n<this.children.length;++n){let r=this.children[n];r.updateModelViewProjection(t.projection,t.view.matrix),r.draw(e,t)}}dispose(){for(var e=0;e<this.children.length;++e)this.children[e].dispose()}},V={maxSingleTouchTime:300,singleTapDistanceSquared:25};function H(e,t,n){var r=Date.now();let i;return e.addEventListener(`click`,s,{passive:!1}),e.addEventListener(`touchend`,o,{passive:!1}),e.addEventListener(`touchstart`,a,{passive:!1}),function(){e.removeEventListener(`click`,s),e.removeEventListener(`touchend`,o),e.removeEventListener(`touchstart`,a)};function a(e){e.touches.length===1&&(r=Date.now(),i={x:e.touches[0].pageX,y:e.touches[0].pageY})}function o(e){if(e.touches.length>1||Date.now()-r>V.maxSingleTouchTime)return;let t=e.changedTouches[0];var n=t.pageX-i.x,a=t.pageY-i.y;n*n+a*a<V.singleTapDistanceSquared&&s(t)}function s(e){t.call(n,e)}}var ee=[0,0,0],U=[1,0,0],W=[0,1,0],te=[0,0,1],ne=class{matrix;cameraWorld;position;orientation;center;constructor(e){this.matrix=e||s(),this.cameraWorld=l(s(),this.matrix),this.position=[0,0,0],this.orientation=[0,0,0,1],this.center=[0,0,0],this.deconstructPositionRotation()}lookAt(e,t,n){return x(this.cameraWorld,e,t,n),l(this.matrix,this.cameraWorld),this.deconstructPositionRotation(),this}update(){return _(this.cameraWorld,this.orientation,this.position),l(this.matrix,this.cameraWorld),this}deconstructPositionRotation(){v(this.position,this.cameraWorld),y(this.orientation,this.cameraWorld)}translateOnAxis(e,t){let n=A(ee,e,this.orientation);return T(this.position,this.position,n,t),this}translateX(e){return this.translateOnAxis(U,e)}translateY(e){return this.translateOnAxis(W,e)}translateZ(e){return this.translateOnAxis(te,e)}},G={exports:{}},re=4,ie=.001,ae=1e-7,K=10,q=11,oe=1/(q-1),se=typeof Float32Array==`function`;function J(e,t){return 1-3*t+3*e}function ce(e,t){return 3*t-6*e}function le(e){return 3*e}function ue(e,t,n){return((J(t,n)*e+ce(t,n))*e+le(t))*e}function de(e,t,n){return 3*J(t,n)*e*e+2*ce(t,n)*e+le(t)}function fe(e,t,n,r,i){var a,o,s=0;do o=t+(n-t)/2,(a=ue(o,r,i)-e)>0?n=o:t=o;while(Math.abs(a)>ae&&++s<K);return o}function Y(e,t,n,r){for(var i=0;i<re;++i){var a=de(t,n,r);if(a===0)return t;var o=ue(t,n,r)-e;t-=o/a}return t}function pe(e){return e}var X=function(e,t,n,r){if(!(0<=e&&e<=1&&0<=n&&n<=1))throw Error(`bezier x values must be in [0, 1] range`);if(e===t&&n===r)return pe;for(var i=se?new Float32Array(q):Array(q),a=0;a<q;++a)i[a]=ue(a*oe,e,n);function o(t){for(var r=0,a=1,o=q-1;a!==o&&i[a]<=t;++a)r+=oe;--a;var s=(t-i[a])/(i[a+1]-i[a]),c=r+s*oe,l=de(c,e,n);return l>=ie?Y(t,c,e,n):l===0?c:fe(t,r,r+oe,e,n)}return function(e){return e===0?0:e===1?1:ue(o(e),t,r)}},me={ease:X(.25,.1,.25,1),easeIn:X(.42,0,1,1),easeOut:X(0,0,.58,1),easeInOut:X(.42,0,.58,1),linear:X(0,0,1,1)};G.exports=function(e,t,n){var r=Object.create(null),i=Object.create(null);n||={};var a=typeof n.easing==`function`?n.easing:me[n.easing];a||=(n.easing&&console.warn(`Unknown easing function in amator: `+n.easing),me.ease);var o=typeof n.step==`function`?n.step:he,s=typeof n.done==`function`?n.done:he,c=ge(n.scheduler),l=Object.keys(t);l.forEach(function(n){r[n]=e[n],i[n]=t[n]-e[n]});var u=typeof n.duration==`number`?n.duration:400,d=Math.max(1,u*.06),f,p=0;return f=c.next(m),{cancel:function(){c.cancel(f),f=0}};function m(){var t=a(p/d);p+=1,function(t){l.forEach(function(n){e[n]=i[n]*t+r[n]})}(t),p<=d?(f=c.next(m),o(e)):(f=0,setTimeout(function(){s(e)},0))}},G.exports.makeAggregateRaf=_e,G.exports.sharedScheduler=_e();function he(){}function ge(e){if(!e)return typeof window<`u`&&window.requestAnimationFrame?{next:window.requestAnimationFrame.bind(window),cancel:window.cancelAnimationFrame.bind(window)}:{next:function(e){return setTimeout(e,1e3/60)},cancel:function(e){return clearTimeout(e)}};if(typeof e.next!=`function`)throw Error(`Scheduler is supposed to have next(cb) function`);if(typeof e.cancel!=`function`)throw Error(`Scheduler is supposed to have cancel(handle) function`);return e}function _e(){var e=new Set,t=new Set,n=0;return{next:r,cancel:r,clearAll:function(){e.clear(),t.clear(),cancelAnimationFrame(n),n=0}};function r(e){t.add(e),n||=requestAnimationFrame(i)}function i(){n=0;var r=t;t=e,(e=r).forEach(function(e){e()}),e.clear()}}function et(e,t,n){typeof n!=`object`&&(n={});let r=.001,i=typeof n.minVelocity==`number`?n.minVelocity:r,a=typeof n.amplitude==`number`?n.amplitude:.01,o=typeof n.cancelAnimationFrame==`function`?n.cancelAnimationFrame:tt(),s=typeof n.requestAnimationFrame==`function`?n.requestAnimationFrame:nt(),c,l,u,d,f,p,m,h,g,_;return{start:function(){c=e(),f=m=d=p=h=0,l=new Date,o(u),o(_),u=s(v)},setAmplitude:function(e){a=e},getAmplitude:function(){return a},stop:function(){u&&(o(u),u=0,o(_),_=0,y(d,p,h))},impulse:y,cancel:function(){o(u),o(_)}};function v(){var t=Date.now(),n=t-l;l=t;var r=e(),i=r.x-c.x,a=r.y-c.y,o=(r.z||0)-c.z;c=r;var f=1e3/(1+n);d=.8*i*f+.2*d,p=.8*a*f+.2*p,h=.8*o*f+.2*h,u=s(v)}function y(e,t,n){l=Date.now(),(e<-i||e>i)&&(f=a*e),(t<-i||t>i)&&(m=a*t),(n<-i||n>i)&&(g=a*n),_=s(b)}function b(){var n=Date.now()-l,i=!1,a=0,o=0,c=0;let u=Math.exp(-n/342);if(f&&((a=f*u)>r||a<-.001?i=!0:a=f=0),m&&((o=m*u)>r||o<-.001?i=!0:o=m=0),g&&((c=g*u)>r||c<-.001?i=!0:c=g=0),i){let n=e();t(n.x+a,n.y+o,n.z+c),_=s(b)}}}function tt(){return typeof cancelAnimationFrame==`function`?cancelAnimationFrame:clearTimeout}function nt(){return typeof requestAnimationFrame==`function`?requestAnimationFrame:function(e){return setTimeout(e,16)}}var rt=class{x;y;lastX;lastY;id;createdAt;constructor(e){this.x=e.clientX,this.y=e.clientY,this.lastX=this.x,this.lastY=this.y,this.id=e.identifier,this.createdAt=Date.now()}move(e){this.lastX=this.x,this.lastY=this.y,this.x=e.clientX,this.y=e.clientY}},it=0,at=1,ot=2,st=3,ct=class{allowRotation;state;canRotate;canScale;canIncline;first;second;stateChanged;constructor(e){this.allowRotation=e,this.state=it,this.canRotate=!1,this.canScale=!1,this.canIncline=!1,this.first=void 0,this.second=void 0,this.stateChanged=!1}reset(){this.state=it,this.canRotate=!1,this.canScale=!1,this.canIncline=!1,this.first=void 0,this.second=void 0}isUnknown(){return this.state===it}track(e,t){if(this.stateChanged=!1,this.state!==it)return;if(!(this.first&&this.second)){this.first={id:e.id,x:e.x,y:e.y},this.second={id:t.id,x:t.x,y:t.y};return}let n=this.first,r=this.second;if(e.id===r.id&&t.id===n.id){let e=n;n=r,r=e}let i=n.y-r.y,a=n.x-r.x,o=e.y-t.y,s=e.x-t.x,c=Math.abs(Math.hypot(i,a)-Math.hypot(o,s)),l=Math.atan2(i,a),u=Math.abs(l-Math.atan2(o,s));if(((l=Math.abs(l)*180/Math.PI)<60||180-l<60)&&this.allowRotation&&Math.abs(e.createdAt-t.createdAt)<100){let i=e.x-n.x+t.x-r.x,a=e.y-n.y+t.y-r.y;Math.abs(i)<10&&Math.abs(a)>42&&(this.canIncline=!0)}this.canIncline?(this.canRotate=!1,this.canScale=!1,this.canIncline=!0,this.state=st):u>.1&&this.allowRotation?(this.canRotate=!0,this.canScale=!0,this.canIncline=!1,this.state=ot):c>15&&(this.canRotate=!1,this.canScale=!0,this.canIncline=!1,this.state=at),this.stateChanged=!0}};function lt(e,t){let n=!1,r=new Map,{allowRotation:i,allowPinchRotation:a,panAnimation:o,rotateAnimation:s}=t,c=new ct(a&&i),l,u=Date.now(),d=u;return e.addEventListener(`touchstart`,f,{passive:!1}),{dispose:function(){e.removeEventListener(`touchstart`,f,{passive:!1}),h()}};function f(e){n||=(document.addEventListener(`touchmove`,p,{passive:!1}),document.addEventListener(`touchend`,m,{passive:!1}),document.addEventListener(`touchcancel `,m,{passive:!1}),!0),o.cancel(),s.cancel(),e.touches.length===1&&o.start();for(let t=0;t<e.touches.length;++t){let n=e.touches[t];r.has(n.identifier)||r.set(n.identifier,new rt(n))}e.stopPropagation(),e.preventDefault()}function p(e){let n=Date.now(),i=0,a=0,l=0,f=0,p,m,h=!1,g=e.touches;for(let e=0;e<g.length;++e){let t=g[e],n=r.get(t.identifier);n&&(n.move(t),l+=n.x,f+=n.y,i+=n.x-n.lastX,a+=n.y-n.lastY,p?m||=n:p=n)}let _=g.length;if(i/=_,a/=_,l/=_,f/=_,m||c.reset(),p&&m){d=n;let r=m.x-p.x,i=m.y-p.y,a=m.lastX-p.lastX,u=m.lastY-p.lastY,g=Math.hypot(r,i)/Math.hypot(a,u)-1,_=Math.atan2(i,r)-Math.atan2(u,a);if(c.track(p,m),c.stateChanged&&(s.start(),o.cancel()),c.canScale&&(t.zoomToClientCoordinates(l,f,g),h=!0),c.canRotate&&(t.rotateByAngle(_,0),h=!0),c.canIncline){let e=m.y-m.lastY+p.y-p.lastY;t.rotateByAbsoluteOffset(0,e),h=!0}e.preventDefault(),e.stopPropagation()}let v=n-u,y=c.canIncline||v<300||e.touches.length>1&&c.isUnknown();i===0&&a===0||y||(t.panByAbsoluteOffset(i,a),h=!0),h&&t.redraw()}function m(e){let i=Date.now(),a=i-u;u=i;let f=e.changedTouches;for(let e=0;e<f.length;++e){let t=f[e];r.delete(t.identifier)}if(e.touches.length<2&&(c.reset(),s.stop(),o.stop()),e.touches.length===0&&r.clear(),r.size===0&&e.changedTouches.length===1){if(n=!1,h(),o.stop(),a<350&&i-d>350){let n=e.changedTouches[0],r=Math.abs(n.clientX-l.clientX),i=Math.abs(n.clientY-l.clientY);Math.hypot(r,i)<30&&t.zoomToClientCoordinates(l.clientX,l.clientY,.5,!0)}l=e.changedTouches[0]}}function h(){document.removeEventListener(`touchmove`,p),document.removeEventListener(`touchend`,m),document.removeEventListener(`touchcancel `,m)}}function ut(e,t,n){let r=e*Math.cos(t);return[e*Math.sin(t)*Math.cos(n),e*Math.sin(t)*Math.sin(n),r]}function Z(e,t,n){return e<t&&(e=t),e>n&&(e=n),e}function dt(e,t){return e===void 0?t:e}function ft(e,t,n){return Math.abs(e)<t?n:e}function pt(e,t){let n=0,r=0,i=0,a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0;return e.getAttribute(`tabindex`)||e.setAttribute(`tabindex`,`0`),e.addEventListener(`keydown`,_),e.addEventListener(`keyup`,v),{dispose:function(){e.removeEventListener(`keydown`,_),e.removeEventListener(`keyup`,v),cancelAnimationFrame(n)}};function h(){n=0;let e=.9,h=!1;if(o=ft(o*e+r,.5,0),s=ft(s*e+i,.5,0),c=ft(c*e+a,.5,0),(o||s)&&(t.panByAbsoluteOffset(o,s),h=!0),c&&(t.slideCenterUpDown(c),h=!0),l=ft(l*e+u/2,Math.PI/360,0),p=ft(p*e+m/6,Math.PI/360,0),(l||p)&&(t.rotateByAbsoluteOffset(l,p),h=!0),d=ft(d*.7+f,.5,0)){let e=Math.sign(d)*.025;t.zoomCenterByScaleFactor(e,0,0),h=!0}h&&(t.redraw(),g())}function g(){n||=requestAnimationFrame(h)}function _(e){y(e,1)}function v(e){y(e,0)}function y(e,t){if(!(e.altKey||e.ctrlKey||e.metaKey)){switch(e.which){case 81:u=-t;break;case 69:u=t;break;case 187:f=t;break;case 189:f=-t;break;case 82:m=t;break;case 70:m=-t;break;case 37:case 65:r=t;break;case 39:case 68:r=-t;break;case 38:case 87:i=t;break;case 40:case 83:i=-t;break;case 71:a=-t;break;case 84:a=t}g()}}}function mt(e,t){let n,r,i,{allowRotation:a,panAnimation:o,rotateAnimation:s}=t;return e.addEventListener(`wheel`,f,{passive:!1}),e.addEventListener(`mousedown`,c,{passive:!1}),e.addEventListener(`dblclick`,d,{passive:!1}),{dispose:function(){e.removeEventListener(`wheel`,f,{passive:!1}),e.removeEventListener(`mousedown`,c,{passive:!1}),e.removeEventListener(`dblclick`,d,{passive:!1}),document.removeEventListener(`mousemove`,l),document.removeEventListener(`mouseup`,u)}};function c(e){(e.button===1&&window.event!==null||e.button===0)&&(document.addEventListener(`mousemove`,l),document.addEventListener(`mouseup`,u),n=e.clientX,r=e.clientY,i=e.altKey&&a,o.cancel(),s.cancel(),i?s.start():o.start())}function l(e){let a=e.clientY-r,o=e.clientX-n;i?t.rotateByAbsoluteOffset(o,a):t.panByAbsoluteOffset(o,a),n=e.clientX,r=e.clientY,t.redraw()}function u(){document.removeEventListener(`mousemove`,l),document.removeEventListener(`mouseup`,u),i?s.stop():o.stop()}function d(e){t.zoomToClientCoordinates(e.clientX,e.clientY,.5,!0),e.preventDefault(),e.stopPropagation()}function f(e){var n;let r=e.deltaMode>0?100:1,i=(n=-e.deltaY*r,Math.sign(n)*Math.min(.25,Math.abs(n/128)));t.zoomToClientCoordinates(e.clientX,e.clientY,i),e.preventDefault()}}function ht(e,t){if(typeof e==`string`){let t=document.querySelector(e);if(!t)throw Error(`Cannot resolve input target element: `+e);return t}return e||t}var gt=class{drawContext;updated;constructor(e){this.drawContext=e.getDrawContext(),this.updated=!1}};function _t(e){let t=e.getDrawContext(),n=t.view,r=Math.PI*2,i=Math.PI*1.618,a=new gt(e),o=e.getOptions()||{},s=o.allowRotation===void 0||!!o.allowRotation,c=o.allowPinchRotation===void 0?s:!!o.allowPinchRotation,l=dt(o.minPhi,-1/0),u=dt(o.maxPhi,1/0),d=Z(-Math.PI/2,l,u),f=dt(o.minTheta,0),p=dt(o.maxTheta,Math.PI),m=Z(0,f,p),h=dt(o.minZoom,-1/0),g=dt(o.maxZoom,1/0),_=Z(1,h,g),v=n.center,b=n.position,S=et(function(){return{x:v[0],y:v[1],z:v[2]}},function(e,t,n){w(v,e,t,n),L()}),C=et(function(){return{x:d,y:m,z:0}},function(e,t){m=Z(t,f,p),d=Z(e,l,u),L()},{minVelocity:1}),O=[0,0,1],k={dispose:function(){C.cancel(),S.cancel(),N.dispose(),M.dispose(),P.dispose()},setViewBox:function(){return b=n.position,_=Math.hypot(b[2]),v[0]=b[0],v[1]=b[1],v[2]=0,m=Z(0,f,p),d=Z(-Math.PI/2,l,u),L(),k},panByAbsoluteOffset:function(e,n){let r=t.width/t.height,i=2*_*Math.tan(t.fov/2);(function(e,t){let n=Math.cos(d),r=Math.sin(d);v[0]+=n*t+r*e,v[1]+=r*t-n*e})(r*i*e/(t.width/t.pixelRatio),-(i*n/(t.height/t.pixelRatio)))},slideCenterUpDown:function(e){v[2]+=e*_*.001},rotateByAngle:function(e,t){d=Z(d+e,l,u),m=Z(m+t,f,p)},rotateByAbsoluteOffset:function(e,n){if(!s)return;let a=t.width/t.height;d-=r*e/t.width,m-=i*n/t.height*a,m=Z(m,f,p),d=Z(d,l,u)},zoomCenterByScaleFactor:I,zoomToClientCoordinates:function(e,t,n,r){let i=F(e,t);if(!i)return;let a=i[0]-v[0],o=i[1]-v[1];if(r){let e={r:_,x:v[0],y:v[1]},t={r:Z(_*(1-n),h,g),x:e.x+a*n,y:e.y+o*n};G.exports(e,t,{step(e){_=e.r,v[0]=e.x,v[1]=e.y,L()}})}else I(n,a,o),L()},redraw:L,allowRotation:s,allowPinchRotation:c,rotateAnimation:C,panAnimation:S},A=ht(o.inputTarget,t.canvas),M=pt(A,k),N=lt(A,k),P=mt(A,k);return L(),k;function F(t,n){let r=e.getSceneCoordinate(t,n),i=j(r,r,b);E(i,i);let a=D(O,i);if(Math.abs(a)>1e-7){let e=D(j([0,0,0],v,b),O)/a;return T([0,0,0],b,i,e)}}function I(e,t,n){let r=Z(_*(1-e),h,g);r!==_&&(_=r,v[0]+=t*e,v[1]+=n*e)}function L(){let t=ut(_,m,d),r=Math.hypot(_,1),i=ut(r,m-Math.acos(_/r),d);j(i,i,t),w(b,t[0],t[1],t[2]),function(e,t,n){return e[0]=t[0]+n[0],e[1]=t[1]+n[1],e[2]=t[2]+n[2],e}(b,b,v),x(n.cameraWorld,b,v,i),y(n.orientation,n.cameraWorld),n.update(),a.updated=!1,e.fire(`transform`,a),a.updated?L():(e.getRoot().scheduleMVPUpdate(),e.renderFrame())}}a=Float64Array;function en(e,n={}){let r,i,a=n.devicePixelRatio||window.devicePixelRatio,o=n.wglContextOptions,c=e.getContext(n.version===2?`webgl2`:`webgl`,o)||e.getContext(`experimental-webgl`,o);c.enable(c.BLEND),c.blendFuncSeparate(c.SRC_ALPHA,c.ONE_MINUS_SRC_ALPHA,c.ONE,c.ONE_MINUS_SRC_ALPHA),c.clearColor(0,0,0,1),c.clear(c.COLOR_BUFFER_BIT|c.DEPTH_BUFFER_BIT);let d=0,f=new B,p=!1,m=!1,h=ht(n.inputTarget,e),g,_=new ne,v=s(),y=s(),x=n.fov===void 0?Math.PI*45/180:n.fov,S=n.near===void 0?.01:n.near,C=n.far===void 0?1/0:n.far,w={width:window.innerWidth,height:window.innerHeight,pixelRatio:a,canvas:e,projection:v,inverseProjection:y,view:_,fov:x};F();let D=t({appendChild:function(e,t=!1){f.appendChild(e,t),D.fire(`append-child`,e)},getSceneCoordinate:L,getClientCoordinate:function(e,t,n=0){var a=u(s(),v,_.matrix);u(a,a,f.model);var o=N([0,0,0,0],[e,t,n,1],a),c=D.getPixelRatio();return{x:r*(o[0]/o[3]+1)*.5/c,y:i*(1-(o[1]/o[3]+1)*.5)/c}},getTransform:function(){return f.model},getRoot:function(){return f},getGL:function(){return c},removeChild:function(e){f.removeChild(e),D.fire(`remove-child`,e)},setViewBox:function(e){let t=w.pixelRatio*Math.max((e.top-e.bottom)/2,(e.right-e.left)/2),{position:n,orientation:r}=w.view;n[0]=(e.left+e.right)/2,n[1]=(e.top+e.bottom)/2,n[2]=t/Math.tan(w.fov/2),R(r,0,0,0,1),w.view.update(),A.setViewBox&&A.setViewBox(e)},setClearColor:function(e,t,n,r){c.clearColor(e,t,n,r)},getClearColor:function(){return c.getParameter(c.COLOR_CLEAR_VALUE)},clear:function(){c.clear(c.COLOR_BUFFER_BIT)},dispose:function(){h.removeEventListener(`mousemove`,I),M&&M(),window.removeEventListener(`resize`,P,!0),A.dispose(),f.dispose(),d&&=(cancelAnimationFrame(d),0)},renderFrame:z,getPixelRatio:function(){return a},setPixelRatio:function(e){a=e,w.pixelRatio=a,F()},updateCanvasSize:F,getCameraController:function(){return A},setCameraController:function(e){return A&&A.dispose(),A=e(D,w)},getDrawContext:function(){return w},getOptions:function(){return n}}),O=D.on;D.on=function(e,t,n){return e===`click`&&(p=!0),e===`mousemove`&&(m=!0),O(e,t,n)},f.bindScene(D);let A=(n.controls||_t)(D),M;return h.addEventListener(`mousemove`,I),M=H(h,function(e){if(p){var t=L(e.clientX,e.clientY);t&&D.fire(`click`,{originalEvent:e,x:t[0],y:t[1],z:t[2]})}}),window.addEventListener(`resize`,P,!0),z(),D;function P(){F()}function F(){n.size?(r=e.width=n.size.width,i=e.height=n.size.height):(r=e.width=e.offsetWidth*a,i=e.height=e.offsetHeight*a),g=e.getBoundingClientRect(),c.viewport(0,0,r,i),w.width=r,w.height=i,f.worldTransformNeedsUpdate=!0,b(v,x,r/i,S,C),l(y,v),z()}function I(e){if(m){var t=L(e.clientX,e.clientY);t&&D.fire(`mousemove`,{originalEvent:e,x:t[0],y:t[1],z:t[2]})}}function L(e,t){e-=g.left,t-=g.top;var n=D.getPixelRatio();let a=k([0,0,0],[n*e/r*2-1,(1-n*t/i)*2-1,0],y);k(a,a,_.cameraWorld),j(a,a,_.position),E(a,a);var o=(0-_.position[2])/a[2];return a[2],T(a,_.position,a,o),a}function z(e=!1){if(e)return V();d||=requestAnimationFrame(V)}function V(){c.clear(c.COLOR_BUFFER_BIT),f.updateWorldTransform(),f.draw(c,w),d=0}}function tn(e){try{return window.WebGLRenderingContext?!!((e||=document.createElement(`canvas`)).getContext(`webgl`)||e.getContext(`experimental-webgl`)):!1}catch{return!1}}function nn(e){an(e);let t=rn(e);return e.on=t.on,e.off=t.off,e.fire=t.fire,e}function rn(e){let t=Object.create(null);return{on:function(n,r,i){if(typeof r!=`function`)throw Error(`callback is expected to be a function`);let a=t[n];return(a||=t[n]=[]).push({callback:r,ctx:i}),e},off:function(n,r){if(n===void 0)return t=Object.create(null),e;if(t[n]){if(typeof r!=`function`)delete t[n];else{let e=t[n];for(let t=0;t<e.length;++t)e[t].callback===r&&e.splice(t,1)}}return e},fire:function(n){let r=t[n],i;if(!r)return e;arguments.length>1&&(i=Array.prototype.slice.call(arguments,1));for(let e=0;e<r.length;++e){let t=r[e];t.callback.apply(t.ctx,i)}return e}}}function an(e){if(!e)throw Error(`Eventify cannot use falsy object as events subject`);let t=[`on`,`fire`,`off`];for(let n=0;n<t.length;++n)if(e.hasOwnProperty(t[n]))throw Error(`Subject cannot be eventified, since it already has property '`+t[n]+`'`)}var on=Object.getOwnPropertyNames,Q=(e,t)=>function(){try{return t||(0,e[on(e)[0]])((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}},sn=Q({"lib/codeGenerators/getVariableName.js"(e,t){t.exports=function(e){return e===0?`x`:e===1?`y`:e===2?`z`:`c`+(e+1)}}}),cn=Q({"lib/codeGenerators/createPatternBuilder.js"(e,t){var n=sn();t.exports=function(e){return function(t,r){let i=r&&r.indent||0,a=r&&r.join!==void 0?r.join:`
`,o=Array(i+1).join(` `),s=[];for(let r=0;r<e;++r){let e=n(r),i=r===0?``:o;s.push(i+t.replace(/{var}/g,e).replace(/{k}/g,String(r)).replace(/{\+k}/g,r===0?``:` + `+r))}return s.join(a)}}}}),ln=Q({"lib/initColumnStore.js"(e,t){t.exports=function(e,t){var i=[],c=[],l=0,u=0;e.n=0,e.capacity=0,e.add=function(){e.n===e.capacity&&m(Math.max(16,e.capacity*2));var t=e.n++,n=t<l;n||(l=t+1);for(var r=n?i:c,a=0;a<r.length;++a)for(var o=r[a],s=o.size,u=o.array,d=t*s,f=0;f<s;++f)u[d+f]=o.initial;return t},e.removeRows=function(t){var n=t.length;if(n!==0){for(var r=e.n,a=0;a<i.length;++a)for(var o=i[a],s=o.size,c=o.array,l=t[0],u=0;u<n;++u){var d=t[u]+1,f=u+1<n?t[u+1]:r;f>d&&(c.copyWithin(l*s,d*s,f*s),l+=f-d)}e.n=r-n}},e.define=function(t,n,r,a){if(p(t))throw Error(`Column `+t+` is already defined`);var o={name:t,ArrayType:n||Float64Array,size:r||1,initial:a||0,array:null};return o.array=new o.ArrayType(e.capacity*o.size),o.initial&&o.array.fill(o.initial),i.push(o),o.initial!==0&&c.push(o),e[t]=o.array,e.columnsVersion+=1,f(t),o.array},e.has=p,e.get=function(e){for(var t=0;t<i.length;++t)if(i[t].name===e)return i[t].array},e.remove=function(t){for(var n=u;n<i.length;++n)if(i[n].name===t){var r=c.indexOf(i[n]);return r>=0&&c.splice(r,1),i.splice(n,1),e[t]=void 0,f(t),e.columnsVersion+=1,!0}return!1},e.names=function(){return i.map(function(e){return e.name})},e.sizeOf=function(e){for(var t=0;t<i.length;++t)if(i[t].name===e)return i[t].size},e.copyTo=function(e,t,n){for(var r=0;r<i.length;++r){var a=i[r],o=t.get(a.name);if(o)for(var s=a.size,c=0;c<s;++c)o[n*s+c]=a.array[e*s+c]}},e.typeOf=function(e){for(var t=0;t<i.length;++t)if(i[t].name===e)return s[i[t].ArrayType.name]||i[t].ArrayType.name};var d=e[a]=new n;return e.writes=new r,e.versionClock=0,Object.defineProperty(e,"versions",{get:o,enumerable:!0}),e.columnsVersion=0,e.changed=f,e.lockBuiltIns=function(){u=i.length},e.reserve=function(t){t>e.capacity&&m(t)},e.onResize=null,t&&m(t),e;function f(t){if(t!==void 0)d[t]=++e.versionClock;else for(var n=0;n<i.length;++n)d[i[n].name]=++e.versionClock}function p(e){return i.some(function(t){return t.name===e})}function m(t){for(var n=0;n<i.length;++n){var r=i[n],a=new r.ArrayType(t*r.size);a.set(r.array.subarray(0,Math.min(r.array.length,e.n*r.size))),r.initial&&a.fill(r.initial,e.n*r.size),r.array=a,e[r.name]=a}e.capacity=t,e.onResize&&e.onResize()}};function n(){}n.prototype=Object.create(null);function r(){this.any=!1,this.pos=!1,this.velocity=!1,this.mass=!1,this.pinned=!1,this.length=!1,this.coefficient=!1}var i=[`pos`,`velocity`,`mass`,`pinned`,`length`,`coefficient`],a=typeof Symbol==`function`?Symbol(`versions`):`$versions`;function o(){var e=this.writes,t=this[a];if(!e.any)return t;e.any=!1;for(var n=0;n<i.length;++n){var r=i[n];e[r]&&(e[r]=!1,t[r]=++this.versionClock)}return t}var s={Float64Array:`f64`,Float32Array:`f32`,Int32Array:`i32`,Uint32Array:`u32`,Int16Array:`i16`,Uint16Array:`u16`,Int8Array:`i8`,Uint8Array:`u8`,Uint8ClampedArray:`u8`}}}),un=Q({"lib/createBodyStore.js"(e,t){t.exports=function(e,t){var i={D:e,n:0,capacity:0,pos:null,velocity:null,force:null,mass:null,pinned:null,springCount:null,springLength:null,degree:null,add:null,removeRows:null,define:null,has:null,get:null,remove:null,names:null,sizeOf:null,copyTo:null,lockBuiltIns:null,reserve:null,onResize:null,typeOf:null,versionClock:0,writes:null,columnsVersion:0,changed:null};return n(i),r(e).forEach(function(e){i.define(e[0],e[1],e[2],e[3])}),i.lockBuiltIns(),t&&i.reserve(t),i},t.exports.createSingleBodyStore=function(e){var t={D:e,n:1};return r(e).forEach(function(e){var n=new e[1](e[2]);e[3]&&n.fill(e[3]),t[e[0]]=n}),t},t.exports.copyBody=function(e,t,n,r){for(var i=e.D,a=0;a<i;++a)n.pos[r*i+a]=e.pos[t*i+a],n.velocity[r*i+a]=e.velocity[t*i+a],n.force[r*i+a]=e.force[t*i+a];n.mass[r]=e.mass[t],n.pinned[r]=e.pinned[t],n.springCount[r]=e.springCount[t],n.springLength[r]=e.springLength[t],n.degree[r]=e.degree[t]},t.exports.builtInColumns=r;var n=ln();function r(e){return[[`pos`,Float64Array,e],[`velocity`,Float64Array,e],[`force`,Float64Array,e],[`mass`,Float64Array,1,1],[`pinned`,Uint8Array,1],[`springCount`,Float64Array,1],[`springLength`,Float64Array,1],[`degree`,Float64Array,1]]}}}),dn=Q({"lib/codeGenerators/generateCreateBody.js"(e,t){var n=cn(),r=sn(),i=un().createSingleBodyStore;t.exports=function(e,t){let n=a(e,t),{Body:r}=Function(`createSingleBodyStore`,n)(i);return r},t.exports.generateCreateBodyFunctionBody=a,t.exports.getVectorCode=l,t.exports.getBodyCode=o;function a(e,t){return`
${l(e,t)}
${o(e,t)}
return {Body: Body, Vector: Vector};
`}function o(e,t){let i=n(e),a=i(`{var}`,{join:`, `}),o=[];for(let t=0;t<e;++t)o.push(t);let l=(e,t)=>o.map(e).join(t===void 0?`
`:t);return`
${c(`PositionView`,`pos`,e,t)}
${c(`ForceView`,`force`,e,t)}
${c(`VelocityView`,`velocity`,e,t)}

function Body(${a}, store, index) {
  if (store === undefined) {
    // Not in a simulator yet: keep the numbers in a store of its own
    store = createSingleBodyStore(${e});
    index = 0;
    if (typeof ${r(0)} === 'object') {
      let v = ${r(0)};
      ${i(`if (!Number.isFinite(v.{var})) throw new Error("Expected value is not a finite number at Vector constructor ({var})");`,{indent:6})}
      ${l(e=>`store.pos[${e}] = v.${r(e)};`,`
      `)}
    } else {
      ${l(e=>`store.pos[${e}] = typeof ${r(e)} === "number" ? ${r(e)} : 0;`,`
      `)}
    }
  }
  this.store = store;
  this.index = index;
  // the store's flags for writes from outside the simulator (see initColumnStore.js)
  this.writes = store.writes || null;
  this.pos = new PositionView(store, index * ${e});
  this.force = new ForceView(store, index * ${e});
  this.velocity = new VelocityView(store, index * ${e});
}

/**
 * Makes a body for slot \`index\` of \`store\`, keeping the numbers that are already there.
 */
Body.inStore = function (store, index) {
  return new Body(${o.map(()=>`undefined`).join(`, `)}, store, index);
};

Object.defineProperties(Body.prototype, {
  mass: {
    get: function () { return this.store.mass[this.index]; },
    set: function (value) {
      this.store.mass[this.index] = value;
      ${s(`this`,`mass`)}
    },
    enumerable: true
  },
  isPinned: {
    get: function () { return this.store.pinned[this.index] === 1; },
    set: function (value) {
      this.store.pinned[this.index] = value ? 1 : 0;
      ${s(`this`,`pinned`)}
    },
    enumerable: true
  },
  springCount: {
    get: function () { return this.store.springCount[this.index]; },
    set: function (value) { this.store.springCount[this.index] = value; },
    enumerable: true
  },
  springLength: {
    get: function () { return this.store.springLength[this.index]; },
    set: function (value) { this.store.springLength[this.index] = value; },
    enumerable: true
  },
  degree: {
    get: function () { return this.store.degree[this.index]; },
    enumerable: true
  }
});

/**
 * Points this body (and its vectors) to slot \`index\` of \`store\`. The numbers are not copied.
 */
Body.prototype.moveTo = function (store, index) {
  var offset = index * ${e};
  this.store = store;
  this.index = index;
  this.writes = this.pos.writes = this.force.writes = this.velocity.writes = store.writes || null;
  this.pos.store = this.force.store = this.velocity.store = store;
  this.pos.offset = this.force.offset = this.velocity.offset = offset;
  this.pos.array = store.pos;
  this.force.array = store.force;
  this.velocity.array = store.velocity;
};

Body.prototype.reset = function() {
  var force = this.store.force, offset = this.index * ${e};
  ${l(e=>`force[offset${e?` + `+e:``}] = 0;`,` `)}
  this.store.springCount[this.index] = 0;
  this.store.springLength[this.index] = 0;
};

Body.prototype.setPosition = function (${a}) {
  var pos = this.store.pos, offset = this.index * ${e};
  ${l(e=>`pos[offset${e?` + `+e:``}] = ${r(e)} || 0;`,`
  `)}
  ${s(`this`,`pos`)}
};

Body.prototype.toJSON = function () {
  return {
    isPinned: this.isPinned,
    pos: this.pos.toJSON(),
    force: this.force.toJSON(),
    velocity: this.velocity.toJSON(),
    mass: this.mass,
    springCount: this.springCount,
    springLength: this.springLength
  };
};
// console.log() in node shows the numbers, not the store behind them
Body.prototype[Symbol.for('nodejs.util.inspect.custom')] = Body.prototype.toJSON;`}function s(e,t){return`var writes = ${e}.writes; if (writes !== null) { writes.${t} = true; writes.any = true; }`}function c(e,t,n,i){let a=[];for(let e=0;e<n;++e)a.push(e);let o=e=>`this.offset${e?` + `+e:``}`,c=e=>i?`if (!Number.isFinite(value)) throw new Error('Cannot set non-numbers to ${e}'); `:``,l=t===`force`?``:` `+s(`this`,t);return`
function ${e}(store, offset) {
  this.store = store;
  this.offset = offset;
  // The store's current array; Body.moveTo() updates it when the store grows
  this.array = store.${t};
  this.writes = store.writes || null;
}
Object.defineProperties(${e}.prototype, {
${a.map(e=>`  ${r(e)}: {
    get: function () { return this.array[${o(e)}]; },
    set: function (value) { ${c(r(e))}this.array[${o(e)}] = value;${l} },
    enumerable: true
  }`).join(`,
`)}
});
${e}.prototype.reset = function () {
  var array = this.array;
  ${a.map(e=>`array[${o(e)}] = 0;`).join(` `)}${l?`
 `+l:``}
};
${e}.prototype.toJSON = function () {
  return { ${a.map(e=>`${r(e)}: this.array[${o(e)}]`).join(`, `)} };
};
${e}.prototype[Symbol.for('nodejs.util.inspect.custom')] = ${e}.prototype.toJSON;`}function l(e,t){let r=n(e),i=``;return t&&(i=`${r(`
   var v{var};
Object.defineProperty(this, '{var}', {
  set: function(v) { 
    if (!Number.isFinite(v)) throw new Error('Cannot set non-numbers to {var}');
    v{var} = v; 
  },
  get: function() { return v{var}; }
});`)}`),`function Vector(${r(`{var}`,{join:`, `})}) {
  ${i}
    if (typeof arguments[0] === 'object') {
      // could be another vector
      let v = arguments[0];
      ${r(`if (!Number.isFinite(v.{var})) throw new Error("Expected value is not a finite number at Vector constructor ({var})");`,{indent:4})}
      ${r(`this.{var} = v.{var};`,{indent:4})}
    } else {
      ${r(`this.{var} = typeof {var} === "number" ? {var} : 0;`,{indent:4})}
    }
  }

  Vector.prototype.reset = function () {
    ${r(`this.{var} = `,{join:``})}0;
  };`}}}),fn=Q({"lib/codeGenerators/generateQuadTree.js"(e,t){var n=cn(),r=sn();t.exports=function(e,t,n){let r=i(e,t,n);return Function(r)()},t.exports.generateQuadTreeFunctionBody=i,t.exports.getInsertStackCode=u,t.exports.getQuadNodeCode=l,t.exports.isSamePosition=o,t.exports.getChildBodyCode=c,t.exports.setChildBodyCode=s;function i(e,t,i){let d=n(e),f=2**e,p=[];for(let t=0;t<e;++t)p.push(t);let m=(e,t)=>p.map(e).join(t===void 0?`
`:t),h=Array.isArray(t)&&t.length>1?a(e,t,i):function(e){let t=Array.isArray(e)?e:[e],n=()=>``;return{count:1,laws:t,anyRange:!!t[0]&&!t[0].isDefault&&!!t[0].hasRange,columns:n,resetNode:n,nodeFields:n,sources:n,centres:n,addToNode:n,noCharge:e=>`mass[${e}] === 0`}}(t);h.count===1&&(t=h.laws[0]);let g=t&&!t.isDefault,_=g&&t.hasRange,v=(n,r)=>h.count>1?h.push(n===`node.mass`,r):g?`${t.emit(e,`r`,`k1`)}
${r}v = gravity * ${n} * sourceMass * k1;`:`v = gravity * ${n} * sourceMass / (r * r * r);`;return`
${u()}
${l(e,h)}
${o(e)}
${c(e)}
${s(e)}

/**
 * Barnes-Hut tree over a body store (see createBodyStore.js). Bodies are body indexes.
 */
function createQuadTree(options, random, law) {
  options = options || {};
${h.count>1?h.lawValues():`  // Values of the law's parameters, refreshed by the simulator every step:
  var lawValues = law ? law.values : null;
  var lawFunctions = law ? law.functions : null;`}
  options.gravity = typeof options.gravity === 'number' ? options.gravity : -1;
  options.theta = typeof options.theta === 'number' ? options.theta : 0.8;

  var gravity = options.gravity;
  var updateQueue = [];
  var insertStack = new InsertStack();
  var theta = options.theta;

  var nodesCache = [];
  var currentInCache = 0;
  var root = newNode();

  // Arrays of the store from the last insertBodies() call (\`sensitivity\`: how strongly
  // bodies feel the push):
  var pos, mass, sensitivity, force${h.columns()};

  return {
    insertBodies: insertBodies,

    /**
     * Gets root node if it is present
     */
    getRoot: function() {
      return root;
    },

    updateBodyForce: update,

    options: function(newOptions) {
      if (newOptions) {
        if (typeof newOptions.gravity === 'number') {
          gravity = newOptions.gravity;
        }
        if (typeof newOptions.theta === 'number') {
          theta = newOptions.theta;
        }

        return this;
      }

      return {
        gravity: gravity,
        theta: theta
      };
    }
  };

  function newNode() {
    // To avoid pressure on GC we reuse nodes.
    var node = nodesCache[currentInCache];
    if (node) {
${function(e){let t=[];for(let n=0;n<f;++n)t.push(`${e}quad${n} = null;`);return t.join(`
`)}(`      node.`)}
      node.body = -1;
      node.mass = ${d(`node.mass_{var} = `,{join:``})}${h.resetNode()}0;
      ${d(`node.min_{var} = node.max_{var} = `,{join:``})}0;
    } else {
      node = new QuadNode();
      nodesCache[currentInCache] = node;
    }

    ++currentInCache;
    return node;
  }

  function update(sourceBody) {
    var queue = updateQueue;
    var v;
    ${d(`var d{var};`,{indent:4})}
    var r; 
    ${d(`var f{var} = 0;`,{indent:4})}
    var queueLength = 1;
    var shiftIdx = 0;
    var pushIdx = 1;
    var sourceOffset = sourceBody * ${e};
    ${m(e=>`var s${r(e)} = pos[sourceOffset${e?` + `+e:``}];`,`
    `)}
    var sourceMass = sensitivity[sourceBody];${h.sources(`    `)}
    ${h.count>1?h.prologue(`    `):g?`var k1; `+t.prologue(`lawValues`):``}

    queue[0] = root;

    while (queueLength) {
      var node = queue[shiftIdx];
      var body = node.body;

      queueLength -= 1;
      shiftIdx += 1;
      var differentBody = (body !== sourceBody);
      if (body >= 0 && differentBody) {
        // If the current node is a leaf node (and it is not source body),
        // calculate the force exerted by the current node on body, and add this
        // amount to body's net force.
        var bodyOffset = body * ${e};
        ${m(e=>`d${r(e)} = pos[bodyOffset${e?` + `+e:``}] - s${r(e)};`,`
        `)}
        r = Math.sqrt(${d(`d{var} * d{var}`,{join:` + `})});

        if (r === 0) {
          // Poor man's protection against zero distance.
          ${d(`d{var} = (random.nextDouble() - 0.5) / 50;`,{indent:10})}
          r = Math.sqrt(${d(`d{var} * d{var}`,{join:` + `})});
        }

        ${_&&h.count===1?`if (r > lawRange) continue;`:``}
        // This is standard gravitation force calculation but we divide
        // by r^3 to save two operations when normalizing force vector.
        ${v(`mass[body]`,`        `)}
        ${d(`f{var} += v * d{var};`,{indent:8})}
      } else if (differentBody) {
        // Otherwise, calculate the ratio s / r,  where s is the width of the region
        // represented by the internal node, and r is the distance between the body
        // and the node's center-of-mass
        ${(e=>h.count>1?h.skipCell(e):h.anyRange?`var boxDistance2 = 0, edge;
${e}${m(e=>`edge = node.min_${r(e)} - s${r(e)}; if (edge > 0) boxDistance2 += edge * edge; else { edge = s${r(e)} - node.max_${r(e)}; if (edge > 0) boxDistance2 += edge * edge; }`,`
`+e)}
${e}if (boxDistance2 > lawRange2) continue;
${e}`:``)(`        `)}${h.count>1?h.openCell(`        `):`${d(`d{var} = node.mass_{var} / node.mass - s{var};`,{indent:8})}
        r = Math.sqrt(${d(`d{var} * d{var}`,{join:` + `})});

        if (r === 0) {
          // Sorry about code duplication. I don't want to create many functions
          // right away. Just want to see performance first.
          ${d(`d{var} = (random.nextDouble() - 0.5) / 50;`,{indent:10})}
          r = Math.sqrt(${d(`d{var} * d{var}`,{join:` + `})});
        }
        // If s / r < θ, treat this internal node as a single body, and calculate the
        // force it exerts on sourceBody, and add this amount to sourceBody's net force.
        if ((node.max_${r(0)} - node.min_${r(0)}) / r < theta) {`}
          // in the if statement above we consider node's width only
          // because the region was made into square during tree creation.
          // Thus there is no difference between using width or height.
          ${v(`node.mass`,`          `)}
          ${d(`f{var} += v * d{var};`,{indent:10})}
        } else {
          // Otherwise, run the procedure recursively on each of the current node's children.

          // I intentionally unfolded this loop, to save several CPU cycles.
${function(){let e=Array(11).join(` `),t=[];for(let n=0;n<f;++n)t.push(e+`if (node.quad${n}) {`),t.push(e+`  queue[pushIdx] = node.quad${n};`),t.push(e+`  queueLength += 1;`),t.push(e+`  pushIdx += 1;`),t.push(e+`}`);return t.join(`
`)}()}
        }
      }
    }

    ${m(e=>`force[sourceOffset${e?` + `+e:``}] += f${r(e)};`,`
    `)}
  }

${h.count>1?h.insertBodies():`  // \`charge\` is the column of charges (masses by default), \`bodySensitivity\` how strongly
  // bodies feel the push (the charges by default). Bodies without charge push nobody, so they
  // are left out of the tree.
  function insertBodies(store, charge, bodySensitivity) {
    pos = store.pos;
    mass = charge || store.mass;
    sensitivity = bodySensitivity || mass;`}
    force = store.force;
    ${d(`var {var}min = Number.MAX_VALUE;`,{indent:4})}
    ${d(`var {var}max = -Number.MAX_VALUE;`,{indent:4})}
    var i = store.n;

    // To reduce quad tree depth we are looking for exact bounding box of all particles.
    while (i--) {
      if (${h.noCharge(`i`)}) continue;
      var offset = i * ${e};
      ${m(e=>`var ${r(e)} = pos[offset${e?` + `+e:``}];`,`
      `)}
      ${d(`if ({var} < {var}min) {var}min = {var};`,{indent:6})}
      ${d(`if ({var} > {var}max) {var}max = {var};`,{indent:6})}
    }

    // Makes the bounds square.
    var maxSideLength = -Infinity;
    ${d(`if ({var}max - {var}min > maxSideLength) maxSideLength = {var}max - {var}min ;`,{indent:4})}

    currentInCache = 0;
    root = newNode();
    ${d(`root.min_{var} = {var}min;`,{indent:4})}
    ${d(`root.max_{var} = {var}min + maxSideLength;`,{indent:4})}

    i = store.n;
    var rootTaken = false;
    while (i--) {
      if (${h.noCharge(`i`)}) continue;
      if (rootTaken) {
        insert(i, root);
      } else {
        root.body = i;
        rootTaken = true;
      }
    }${h.centres(`    `)}
  }

  function insert(newBody) {
    insertStack.reset();
    insertStack.push(root, newBody);

    while (!insertStack.isEmpty()) {
      var stackItem = insertStack.pop();
      var node = stackItem.node;
      var body = stackItem.body;

      if (node.body < 0) {
        // This is internal node. Update the total mass of the node and center-of-mass.
        var bodyOffset = body * ${e};
        ${m(e=>`var ${r(e)} = pos[bodyOffset${e?` + `+e:``}];`,`
        `)}
        var bodyMass = mass[body];
        node.mass += bodyMass;
        ${d(`node.mass_{var} += bodyMass * {var};`,{indent:8})}${h.addToNode(`        `)}

        // Recursively insert the body in the appropriate quadrant.
        // But first find the appropriate quadrant.
        var quadIdx = 0; // Assume we are in the 0's quad.
        ${d(`var min_{var} = node.min_{var};`,{indent:8})}
        ${d(`var max_{var} = (min_{var} + node.max_{var}) / 2;`,{indent:8})}

${function(t){let n=[],i=Array(9).join(` `);for(let t=0;t<e;++t)n.push(i+`if (${r(t)} > max_${r(t)}) {`),n.push(i+`  quadIdx = quadIdx + ${2**t};`),n.push(i+`  min_${r(t)} = max_${r(t)};`),n.push(i+`  max_${r(t)} = node.max_${r(t)};`),n.push(i+`}`);return n.join(`
`)}(8)}

        var child = getChild(node, quadIdx);

        if (!child) {
          // The node is internal but this quadrant is not taken. Add
          // subnode to it.
          child = newNode();
          ${d(`child.min_{var} = min_{var};`,{indent:10})}
          ${d(`child.max_{var} = max_{var};`,{indent:10})}
          child.body = body;

          setChild(node, quadIdx, child);
        } else {
          // continue searching in this quadrant.
          insertStack.push(child, body);
        }
      } else {
        // We are trying to add to the leaf node.
        // We have to convert current leaf into internal node
        // and continue adding two nodes.
        var oldBody = node.body;
        node.body = -1; // internal nodes do not cary bodies

        if (isSamePosition(pos, oldBody, body)) {
          // Prevent infinite subdivision by bumping one node
          // anywhere in this quadrant
          var retriesCount = 3;
          do {
            var offset = random.nextDouble();
            ${d(`var d{var} = (node.max_{var} - node.min_{var}) * offset;`,{indent:12})}

            ${m(t=>`pos[oldBody * ${e}${t?` + `+t:``}] = node.min_${r(t)} + d${r(t)};`,`
            `)}
            retriesCount -= 1;
            // Make sure we don't bump it out of the box. If we do, next iteration should fix it
          } while (retriesCount > 0 && isSamePosition(pos, oldBody, body));

          if (retriesCount === 0 && isSamePosition(pos, oldBody, body)) {
            // This is very bad, we ran out of precision.
            // if we do not return from the method we'll get into
            // infinite loop here. So we sacrifice correctness of layout, and keep the app running
            // Next layout iteration should get larger bounding box in the first step and fix this
            return;
          }
        }
        // Next iteration should subdivide node further.
        insertStack.push(node, oldBody);
        insertStack.push(node, body);
      }
    }
  }
}
return createQuadTree;

`}function a(e,t,i){let a=n(e),o=Array.isArray(t)?t:[t],s=o.length,c=i&&i.centroid;(Array.isArray(c)?c:[c]).forEach(e=>{if(s>1&&e!==void 0&&e!==`own`&&e!==`shared`)throw Error(`Unknown centroid: `+e+". Expected `own` or `shared`")});let l=e=>e>0&&(Array.isArray(c)?c[e]:c)===`shared`,u=e=>!!o[e]&&!o[e].isDefault,d=e=>u(e)&&o[e].hasRange,f=[];for(let e=1;e<s;++e)f.push(e);let p=[0].concat(f),m=f.filter(e=>!l(e)),h=[];p.forEach(e=>{let t=h.find(t=>u(e)?t.law===o[e]:!t.custom);t||h.push(t={law:o[e],custom:u(e),first:e,charges:[]}),t.charges.push(e)});let g=e=>e?`charge`+e:`mass`,_=e=>e?`sourceMass`+e:`sourceMass`,v=e=>e?`node.charge`+e:`node.mass`,y=e=>e?`k1c`+e:`k1`,b=e=>h.find(t=>t.charges.indexOf(e)>=0).first,x=(e,t)=>b(t)?e.replace(/\blaw(?=_|H\d|Range|Values|Functions)/g,`law`+b(t)):e;return{count:s,laws:o,anyRange:p.some(d),lawValues:function(){let e=h.filter(e=>e.custom).map(e=>x(`  var lawValues = law[${e.first}].values, lawFunctions = law[${e.first}].functions;`,e.first));return e.length&&e.unshift(`  // Values of the laws' parameters (a law per charge), refreshed by the simulator every step:`),e.join(`
`)},columns:()=>f.map(e=>`, ${g(e)}, sensitivity${e}`).join(``),resetNode:()=>f.map(e=>l(e)?`${v(e)} = `:`${v(e)} = `+a(`${v(e)}_{var} = `,{join:``})).join(``),nodeFields:function(e){return s===1?``:`

${e}// Sums of the other charges${m.length?m.length===f.length?`, and their centres as for the first one`:`, and the centres of those with their own`:``}
${e}`+f.map(t=>`this.charge${t} = 0;`+(l(t)?``:`
${e}`+a(`this.charge${t}_{var} = 0;`,{indent:e.length}))).join(`
${e}`)},sources:function(e){let t=f.map(e=>`var ${_(e)} = sensitivity${e}[sourceBody];`);return s>1&&t.push(`var theta2 = theta * theta, r2, w;`),m.length&&t.push(a(`var e{var};`,{indent:e.length}),`var er;`),t.map(t=>`
`+e+t).join(``)},prologue:e=>h.filter(e=>e.custom).map(e=>`var weight${e.first}, ${e.charges.map(y).join(`, `)}; `+x(e.law.prologue(`lawValues`),e.first)).join(`
`+e),noCharge:e=>p.map(t=>`${g(t)}[${e}] === 0`).join(` && `),addToNode:e=>f.map(t=>`
`+e+(l(t)?`${v(t)} += ${g(t)}[body];`:`var bodyCharge${t} = ${g(t)}[body];
${e}${v(t)} += bodyCharge${t};
${e}`+a(`${v(t)}_{var} += bodyCharge${t} * {var};`,{indent:e.length}))).join(``),insertBodies:()=>(p.some(d)?`  // Squared distance from a point to the nearest point of a cell
  function boxDistance(node, ${a(`s{var}`,{join:`, `})}) {
    var boxDistance2 = 0, edge;
    ${a(`edge = node.min_{var} - s{var}; if (edge > 0) boxDistance2 += edge * edge; else { edge = s{var} - node.max_{var}; if (edge > 0) boxDistance2 += edge * edge; }`,{indent:4})}
    return boxDistance2;
  }

`:``)+`  // \`charges\` are the K columns of charges, \`sensitivities\` how strongly bodies feel each
  // of them (that charge when missing). Bodies without any charge push nobody, so they are left
  // out of the tree.
  function insertBodies(store, charges, sensitivities) {
    pos = store.pos;
    sensitivities = sensitivities || [];
    mass = charges[0];
    sensitivity = sensitivities[0] || mass;
${f.map(e=>`    ${g(e)} = charges[${e}];
    sensitivity${e} = sensitivities[${e}] || ${g(e)};`).join(`
`)}`,skipCell:function(e){if(!p.some(d))return``;let t=p.filter(d).map(e=>`boxDistance2 <= ${x(`lawRange2`,e)}`).filter((e,t,n)=>n.indexOf(e)===t).join(` || `),n=p.filter(e=>!d(e)).map(e=>`${_(e)} !== 0`+(l(e)?``:` && ${v(e)} !== 0`));return n.length?`var boxDistance2 = -1;
${e}if (!(${n.join(` || `)})) {
${e}  boxDistance2 = boxDistance(node, ${a(`s{var}`,{join:`, `})});
${e}  if (!(${t})) continue;
${e}}
${e}`:`var boxDistance2 = boxDistance(node, ${a(`s{var}`,{join:`, `})});
${e}if (!(${t})) continue;
${e}`},openCell:e=>`${a(`d{var} = node.mass_{var} - s{var};`,{indent:e.length})}
${e}r2 = ${a(`d{var} * d{var}`,{join:` + `})};

${e}if (r2 === 0) {
${e}  // Poor man's protection against zero distance.
${e}  ${a(`d{var} = (random.nextDouble() - 0.5) / 50;`,{indent:e.length+2})}
${e}  r2 = ${a(`d{var} * d{var}`,{join:` + `})};
${e}}
${e}// If s / r < θ, treat this internal node as a single body, and calculate the
${e}// force it exerts on sourceBody, and add this amount to sourceBody's net force.
${e}w = node.max_${r(0)} - node.min_${r(0)};
${e}if (w * w < theta2 * r2) {
${e}  r = Math.sqrt(r2);`,centres:e=>s===1?``:`
${e}for (i = 0; i < currentInCache; ++i) {
${e}  var cell = nodesCache[i];
${e}  if (cell.body >= 0) continue;
${e}  if (cell.mass !== 0) {
${e}    ${a(`cell.mass_{var} /= cell.mass;`,{indent:e.length+4})}
${e}  } else {
${e}    // None of the first charge here: the cell's middle stands in for its centre
${e}    ${a(`cell.mass_{var} = (cell.min_{var} + cell.max_{var}) / 2;`,{indent:e.length+4})}
${e}  }${m.map(t=>`
${e}  if (cell.charge${t} !== 0) {
${e}    ${a(`cell.charge${t}_{var} /= cell.charge${t};`,{indent:e.length+4})}
${e}  }`).join(``)}
${e}}`,push:function(e,t){if(!e)return w(h,e=>`${g(e)}[body]`,e=>`r <= ${x(`lawRange`,e)}`).join(`
`+t);let n=[];m.forEach(e=>{n=n.concat(T(e))});let r=h.map(e=>({law:e.law,custom:e.custom,first:e.first,charges:e.charges.filter(e=>e===0||l(e))})).filter(e=>e.charges.length);return n.concat(w(r,v,S)).join(`
`+t)}};function S(e){return(p.some(e=>!d(e))?`(boxDistance2 < 0 ? (boxDistance2 = boxDistance(node, ${a(`s{var}`,{join:`, `})})) : boxDistance2)`:`boxDistance2`)+` <= ${x(`lawRange2`,e)}`}function C(t,n){return x(o[t].emit(e,n,y(t)),t)}function w(e,t,n){let r=e=>e.charges.map(e=>`${t(e)} * ${_(e)}`).join(` + `),i=e.filter(e=>!e.custom),a=e.filter(e=>e.custom);if(a.length===0)return[`v = gravity * (${r(i[0])}) / (r * r * r);`];let o=[i.length?`v = (${r(i[0])}) / (r * r * r);`:`v = 0;`];return a.forEach(e=>{let t=`weight`+e.first,i=[`${t} !== 0`];d(e.first)&&i.push(n(e.first)),o.push(`${t} = ${r(e)};`,`if (${i.join(` && `)}) {`,`  `+C(e.first,`r`),`  v += ${t} * ${y(e.first)};`,`}`)}),o.push(`v *= gravity;`),o}function T(t){let n=[`${_(t)} !== 0`,`${v(t)} !== 0`];d(t)&&n.push(S(t));let i=[`if (${n.join(` && `)}) {`];i.push(`  if (${a(`${v(t)}_{var} === node.mass_{var}`,{join:` && `})}) {`),i.push(`    ${a(`e{var} = d{var}; `,{join:``})}er = r;`),i.push(`  } else {`);for(let n=0;n<e;++n){let e=r(n);i.push(`    e${e} = ${v(t)}_${e} - s${e};`)}return i.push(`    er = Math.sqrt(${a(`e{var} * e{var}`,{join:` + `})});`),i.push(`    // On the source: push along the cell's centre instead`),i.push(`    if (er === 0) { ${a(`e{var} = d{var}; `,{join:``})}er = r; }`),i.push(`  }`),u(t)?i.push(`  `+C(t,`er`),`  v = gravity * ${v(t)} * ${_(t)} * ${y(t)};`):i.push(`  v = gravity * ${v(t)} * ${_(t)} / (er * er * er);`),i.push(`  ${a(`f{var} += v * e{var};`,{join:` `})}`),i.push(`}`),i}}function o(e){let t=n(e),i=[];for(let t=0;t<e;++t)i.push(t);return`
  function isSamePosition(pos, body1, body2) {
    var offset1 = body1 * ${e}, offset2 = body2 * ${e};
    ${i.map(e=>`var d${r(e)} = Math.abs(pos[offset1${e?` + `+e:``}] - pos[offset2${e?` + `+e:``}]);`).join(`
    `)}
  
    return ${t(`d{var} < 1e-8`,{join:` && `})};
  }  
`}function s(e){var t=2**e;return`
function setChild(node, idx, child) {
  ${function(){let e=[];for(let n=0;n<t;++n){let t=n===0?`  `:`  else `;e.push(`${t}if (idx === ${n}) node.quad${n} = child;`)}return e.join(`
`)}()}
}`}function c(e){return`function getChild(node, idx) {
${function(){let t=[],n=2**e;for(let e=0;e<n;++e)t.push(`  if (idx === ${e}) return node.quad${e};`);return t.join(`
`)}()}
  return null;
}`}function l(e,t){let r=n(e),i=2**e;return`
function QuadNode() {
  // index of the body stored inside this node, or -1. In quad tree only leaf nodes
  // (by construction) contain bodies:
  this.body = -1;

  // Child nodes are stored in quads. Each quad is presented by number:
  // 0 | 1
  // -----
  // 2 | 3
${function(e){let t=[];for(let n=0;n<i;++n)t.push(`${e}quad${n} = null;`);return t.join(`
`)}(`  this.`)}

  // Total mass of current node
  this.mass = 0;

  // Center of mass coordinates
  ${r(`this.mass_{var} = 0;`,{indent:2})}${t?t.nodeFields(`  `):``}

  // bounding box coordinates
  ${r(`this.min_{var} = 0;`,{indent:2})}
  ${r(`this.max_{var} = 0;`,{indent:2})}
}
`}function u(){return`
/**
 * Our implementation of QuadTree is non-recursive to avoid GC hit
 * This data structure represent stack of elements
 * which we are trying to insert into quad tree.
 */
function InsertStack () {
    this.stack = [];
    this.popIdx = 0;
}

InsertStack.prototype = {
    isEmpty: function() {
        return this.popIdx === 0;
    },
    push: function (node, body) {
        var item = this.stack[this.popIdx];
        if (!item) {
            // we are trying to avoid memory pressure: create new element
            // only when absolutely necessary
            this.stack[this.popIdx] = new InsertStackElement(node, body);
        } else {
            item.node = node;
            item.body = body;
        }
        ++this.popIdx;
    },
    pop: function () {
        if (this.popIdx > 0) {
            return this.stack[--this.popIdx];
        }
    },
    reset: function () {
        this.popIdx = 0;
    }
};

function InsertStackElement(node, body) {
    this.node = node; // QuadTree node
    this.body = body; // index of the body which needs to be inserted to node
}
`}}}),pn=Q({"lib/codeGenerators/generateBounds.js"(e,t){t.exports=function(e){let t=r(e);return Function(`store`,`settings`,`random`,t)},t.exports.generateFunctionBody=r;var n=cn();function r(e){let t=n(e);return`
  var boundingBox = {
    ${t(`min_{var}: 0, max_{var}: 0,`,{indent:4})}
  };

  return {
    box: boundingBox,

    update: updateBoundingBox,

    reset: resetBoundingBox,

    getBestNewPosition: function (neighbors) {
      var ${t(`base_{var} = 0`,{join:`, `})};

      if (neighbors.length) {
        var pos = store.pos;
        for (var i = 0; i < neighbors.length; ++i) {
          var offset = neighbors[i].index * ${e};
          ${t(`base_{var} += pos[offset{+k}];`,{indent:10})}
        }

        ${t(`base_{var} /= neighbors.length;`,{indent:8})}
      } else {
        ${t(`base_{var} = (boundingBox.min_{var} + boundingBox.max_{var}) / 2;`,{indent:8})}
      }

      var springLength = settings.springLength;
      return {
        ${t(`{var}: base_{var} + (random.nextDouble() - 0.5) * springLength,`,{indent:8})}
      };
    }
  };

  function updateBoundingBox() {
    var i = store.n;
    if (i === 0) return; // No bodies - no borders.
    var pos = store.pos;

    ${t(`var max_{var} = -Infinity;`,{indent:4})}
    ${t(`var min_{var} = Infinity;`,{indent:4})}

    while(i--) {
      // this is O(n), it could be done faster with quadtree, if we check the root node bounds
      var offset = i * ${e};
      ${t(`var {var} = pos[offset{+k}];`,{indent:6})}
      ${t(`if ({var} < min_{var}) min_{var} = {var};`,{indent:6})}
      ${t(`if ({var} > max_{var}) max_{var} = {var};`,{indent:6})}
    }

    ${t(`boundingBox.min_{var} = min_{var};`,{indent:4})}
    ${t(`boundingBox.max_{var} = max_{var};`,{indent:4})}
  }

  function resetBoundingBox() {
    ${t(`boundingBox.min_{var} = boundingBox.max_{var} = 0;`,{indent:4})}
  }
`}}}),mn=Q({"lib/codeGenerators/generateCreateDragForce.js"(e,t){var n=cn();t.exports=function(e){let t=r(e);return Function(`options`,t)},t.exports.generateCreateDragForceFunctionBody=r;function r(e){return`
  if (!Number.isFinite(options.dragCoefficient)) throw new Error('dragCoefficient is not a finite number');

  return {
    /**
     * Slows down every body of the store that is not pinned.
     */
    update: function(store) {
      var force = store.force, velocity = store.velocity, pinned = store.pinned;
      var dragCoefficient = options.dragCoefficient;
      for (var i = 0, n = store.n; i < n; ++i) {
        if (pinned[i]) continue;
        var offset = i * ${e};
        ${n(e)(`force[offset{+k}] -= dragCoefficient * velocity[offset{+k}];`,{indent:8})}
      }
    }
  };
`}}}),hn=Q({"lib/codeGenerators/generateCreateSpringForce.js"(e,t){var n=cn();t.exports=function(e){let t=r(e);return Function(`options`,`random`,t)},t.exports.generateCreateSpringForceFunctionBody=r;function r(e){let t=n(e),r=(e,n)=>`var d = r - length;
${e}var coefficient = ((springCoefficient[i] > 0) ? springCoefficient[i] : options.springCoefficient) * d / r;

${e}${t(`force[offset1{+k}] += coefficient * d{var};`,{indent:e.length})}
${e}${t(`force[offset2{+k}] -= coefficient * d{var};`,{indent:e.length})}`+(n?`
${e}springCount[body1] += 1;
${e}springLength[body1] += r;
${e}springCount[body2] += 1;
${e}springLength[body2] += r;`:``),i=t=>`var body1 = from[i];
${t}var body2 = to[i];
${t}var offset1 = body1 * ${e};
${t}var offset2 = body2 * ${e};
${t}var length = restLength[i] < 0 ? options.springLength : restLength[i];`,a=e=>`var from = springs.from, to = springs.to, restLength = springs.length, springCoefficient = springs.coefficient;
${e}var pos = store.pos, force = store.force;
${e}var springCount = store.springCount, springLength = store.springLength;`,o=(e,n)=>`
  function ${e}(springs, store, i) {
    ${a(`    `)}
    while (i--) {
      ${i(`      `)}
      ${t(`var d{var} = pos[offset2{+k}] - pos[offset1{+k}];`,{indent:6})}
      var r = Math.sqrt(${t(`d{var} * d{var}`,{join:` + `})});
      if (r === 0) return i;

      ${r(`      `,n)}
    }
    return -1;
  }`;return`
  if (!Number.isFinite(options.springCoefficient)) throw new Error('Spring coefficient is not a number');
  if (!Number.isFinite(options.springLength)) throw new Error('Spring length is not a number');

  return {
    /**
     * Updates forces of all springs in \`springs\` (a spring store), last spring first.
     * Spring ends are bodies of \`store\`. With \`withStats\` it also counts springs and sums
     * their lengths per body (\`store.springCount\`, \`store.springLength\`), which the adaptive
     * time step needs.
     */
    update: function (springs, store, withStats) {
      var i = springs.n;
      var update = withStats ? updateWithStatsUntilZeroLength : updateUntilZeroLength;
      while ((i = update(springs, store, i)) >= 0) {
        updateZeroLength(springs, store, i, withStats);
      }
    }
  };

  // These update springs i - 1, i - 2, ... 0 and return -1, or stop at the first spring whose
  // ends are at the same point and return its index. The loop has no function calls, which
  // lets it keep the arrays in registers.
${o(`updateUntilZeroLength`,!1)}
${o(`updateWithStatsUntilZeroLength`,!0)}

  // Ends at the same point: push them apart in a random direction.
  function updateZeroLength(springs, store, i, withStats) {
    ${a(`    `)}
    ${i(`    `)}
    ${t(`var d{var} = (random.nextDouble() - 0.5) / 50;`,{indent:4})}
    var r = Math.sqrt(${t(`d{var} * d{var}`,{join:` + `})});

    ${r(`    `,!1)}
    if (withStats) {
      springCount[body1] += 1;
      springLength[body1] += r;
      springCount[body2] += 1;
      springLength[body2] += r;
    }
  }
`}}}),gn=Q({"lib/codeGenerators/generateIntegrator.js"(e,t){var n=cn();t.exports=function(e,t){let n=r(e,t);return Function(`store`,`timeStep`,`adaptiveTimeStepWeight`,`maxVelocity`,n)},t.exports.generateIntegratorFunctionBody=r,t.exports.inertiaColumn=i;function r(e,t){let r=n(e);return`
  var length = store.n;
  if (length === 0) return 0;
  var pos = store.pos, velocity = store.velocity, force = store.force, mass = ${i(t)};
  var pinned = store.pinned, springCount = store.springCount, springLength = store.springLength;

  ${r(`var d{var} = 0, t{var} = 0;`,{indent:2})}
  var maxV = maxVelocity > 0 ? maxVelocity : 1;

  for (var i = 0; i < length; ++i) {
    if (pinned[i]) continue;

    var dt = timeStep;
    if (adaptiveTimeStepWeight && springCount[i]) {
      dt = (adaptiveTimeStepWeight * springLength[i]/springCount[i]);
    }

    var coeff = dt / mass[i];
    var offset = i * ${e};

    ${r(`velocity[offset{+k}] += coeff * force[offset{+k}];`,{indent:4})}
    ${r(`var v{var} = velocity[offset{+k}];`,{indent:4})}
    var v = Math.sqrt(${r(`v{var} * v{var}`,{join:` + `})});

    if (v > maxV) {
      // We normalize it so that we move within timeStep range.
      // for the case when v <= maxV - we let velocity to fade out.
      ${r(`velocity[offset{+k}] = maxV * v{var} / v;`,{indent:6})}
    }

    ${r(`d{var} = dt * velocity[offset{+k}];`,{indent:4})}

    ${r(`pos[offset{+k}] += d{var};`,{indent:4})}

    ${r(`t{var} += Math.abs(d{var});`,{indent:4})}
  }

  return (${r(`t{var} * t{var}`,{join:` + `})})/length;
`}function i(e){return!e||e===`mass`?`store.mass`:`store[`+JSON.stringify(e)+`]`}}}),_n=Q({"lib/codeGenerators/generateClearForces.js"(e,t){var n=cn();t.exports=function(e){let t=r(e);return Function(`store`,t)},t.exports.generateClearForcesFunctionBody=r;function r(e){return`
  var force = store.force, pinned = store.pinned;
  var springCount = store.springCount, springLength = store.springLength;
  for (var i = 0, n = store.n; i < n; ++i) {
    if (pinned[i]) continue;
    var offset = i * ${e};
    ${n(e)(`force[offset{+k}] = 0;`,{join:` `})}
    springCount[i] = 0;
    springLength[i] = 0;
  }
`}}}),er=Q({"lib/createSpringStore.js"(e,t){t.exports=function(e){var t={n:0,capacity:0,from:null,to:null,length:null,coefficient:null,add:null,removeRows:null,define:null,has:null,get:null,remove:null,names:null,sizeOf:null,copyTo:null,lockBuiltIns:null,reserve:null,onResize:null,typeOf:null,versionClock:0,writes:null,columnsVersion:0,changed:null};return n(t),t.define(`from`,Int32Array,1),t.define(`to`,Int32Array,1),t.define(`length`,Float64Array,1,-1),t.define(`coefficient`,Float64Array,1,-1),t.lockBuiltIns(),e&&t.reserve(e),t};var n=ln()}}),tr=Q({"lib/formula.js"(e,t){t.exports.parse=function(e){var t=_(e);if(t.length!==1||t[0].target!==null)throw Error(`Expected one expression: `+e);return t[0].expr},t.exports.parseProgram=_,t.exports.children=function(e){if(e.args)return e.args;var t=[];return e.a&&t.push(e.a),e.b&&t.push(e.b),t},t.exports.compile=function(e,t,n){n||=o;var r=_(e),i=t.D,s=[],c=Object.create(null),l=0,u=null;return r.forEach(function(i,a){if(i.target===null){if(a!==r.length-1)throw Error(`Only the last statement of a formula can be a bare expression: `+e);u=t.condition?{type:`bool`,code:g(i.expr)}:h(i.expr,!0)}else{var o=i.target,l=i.op,d=C(i.expr),m=c[o];if(d.type===`bool`&&(l!==`=`||m||t.name(o,!0)))throw Error(`A condition is used as a number in formula `+e+` (use select(condition, 1, 0) to count it)`);if(m)d=f(m,l,d),p(m,d,o),function(e,t,r){var i=r.codes||[r.code];e.forEach(function(e,r){s.push(n.assign(e,t,i[r]))})}(m.codes||[m.code],l,d);else{var _=t.name(o,!0);if(_){if(!_.write)throw Error(o+` cannot be assigned in formula `+e);if(_.ops&&_.ops.indexOf(l)<0)throw Error(o+` can only be changed with `+_.ops.join(` or `)+` in formula `+e);d=f(_,l,d),p(_,d,o),_.write(l,d).forEach(function(e){s.push(e)})}else{if(l!==`=`)throw Error(o+` is used with `+l+` before it has a value, in formula `+e);if(o===`D`||o===`pi`)throw Error(o+` cannot be assigned in formula `+e);m={type:d.type,reads:0},d.type===`vec`?m.codes=d.codes.map(function(e,t){var r=n.local(o)+`_`+t;return s.push(n.declare(r,e,`local`)),r}):(m.code=n.local(o),s.push(n.declare(m.code,d.code,`local`))),c[o]=m}}}}),Object.keys(c).forEach(function(t){if(c[t].reads===0)throw Error(t+` is computed but never used in formula `+e)}),{lines:s,result:u};function f(e,t,n){if(e.type!==`vec`||n.type!==`num`||t!==`*=`&&t!==`/=`)return n;var r=m(n.code);return x(function(){return r})}function p(t,n,r){if(t.type!==n.type)throw Error(r+` is a `+b(t.type)+` but gets a `+b(n.type)+` in formula `+e)}function m(e){if(/^[\w$]+$/.test(e)||/^\(-?[\d.e+-]+\)$/.test(e))return e;var t=n.temp(l++);return s.push(n.declare(t,e,`temp`)),t}function h(t,n){var r=C(t);if(r.type===`bool`)throw Error(`A condition is used as a number in formula `+e+` (use select(condition, 1, 0) to count it)`);if(!n&&r.type===`vec`)throw Error(`A vector is used as a number in formula `+e);return r}function g(t){var n=C(t);if(n.type!==`bool`)throw Error(`Expected a condition (such as a < b) in formula `+e);return n.code}function v(e){return{type:`num`,code:e}}function y(e){return{type:`vec`,codes:e}}function x(e){for(var t=[],n=0;n<i;++n)t.push(e(n));return y(t)}function S(e){return e.type===`vec`?y(e.codes.map(m)):v(m(e.code))}function C(e){switch(e.type){case`num`:return v(n.number(e.value));case`var`:return w(e.name);case`index`:return T(e);case`neg`:var t=h(e.a,!0);return t.type===`vec`?y(t.codes.map(function(e){return`(-`+e+`)`})):v(`(-`+t.code+`)`);case`not`:return{type:`bool`,code:`!`+g(e.a)};case`bin`:return E(e);case`call`:return O(e)}throw Error(`Unknown formula node `+e.type)}function w(r){var a=c[r];if(a)return a.reads+=1,a.type===`bool`?{type:`bool`,code:a.code}:a.type===`vec`?y(a.codes):v(a.code);if(r===`D`)return v(n.number(i));if(r===`pi`)return v(n.number(Math.PI));var o=t.name(r);if(!o||o.call||o.index)throw Error((o?r+` cannot be read as a value`:`Unknown name `+r)+` in formula `+e);return o.type===`vec`?y(o.codes):v(o.code)}function T(n){var r=t.name(n.name);if(!r||!r.index)throw Error(n.name+` cannot be indexed in formula `+e);return r.index(m(h(n.a).code))}function E(t){var r=t.op;if(r===`&&`||r===`||`)return{type:`bool`,code:`(`+g(t.a)+` `+n.operator(r)+` `+g(t.b)+`)`};if(d[r])return{type:`bool`,code:`(`+h(t.a).code+` `+n.operator(r)+` `+h(t.b).code+`)`};if(r===`^`)return D(h(t.a),t.b);var i=h(t.a,!0),a=h(t.b,!0);if(r===`+`||r===`-`){if(i.type!==a.type)throw Error(`Cannot `+(r===`+`?`add`:`subtract`)+` a vector and a number in formula `+e);return i.type===`vec`?x(function(e){return`(`+i.codes[e]+` `+r+` `+a.codes[e]+`)`}):v(`(`+i.code+` `+r+` `+a.code+`)`)}if(i.type===`vec`&&a.type===`vec`)throw Error(`Vectors cannot be multiplied or divided (use dot()) in formula `+e);if(i.type===`vec`||a.type===`vec`){if(r===`/`&&a.type===`vec`)throw Error(`Cannot divide by a vector in formula `+e);var o=i.type===`vec`?i:a,s=m(i.type===`vec`?a.code:i.code);return x(function(e){return`(`+o.codes[e]+` `+r+` `+s+`)`})}return v(`(`+i.code+` `+r+` `+a.code+`)`)}function D(e,t){var r=t.type===`num`?t.value:t.type===`neg`&&t.a.type===`num`?-t.a.value:NaN;if(Number.isInteger(r)&&r>=-4&&r<=4){if(r===0)return v(n.number(1));for(var i=m(e.code),a=[],o=0;o<Math.abs(r);++o)a.push(i);return v(r>0?`(`+a.join(` * `)+`)`:`(`+n.number(1)+` / (`+a.join(` * `)+`))`)}return v(n.call(`pow`,[e.code,h(t).code]))}function O(r){var o=r.name,s=r.args,c=a[o];if(c===void 0){var l=t.name(o);if(!l||!l.call)throw Error(`Unknown function `+o+` in formula `+e);if(s.length!==1)throw Error(o+`() expects 1 argument in formula `+e);return v(l.call([h(s[0]).code]))}if(s.length!==c)throw Error(o+`() expects `+c+` argument(s) in formula `+e);if(o===`select`){var u=m(g(s[0])),d=h(s[1],!0),f=h(s[2],!0);if(d.type!==f.type)throw Error(`Both sides of a choice should be numbers, or both vectors, in formula `+e);return d.type===`vec`?x(function(e){return n.choose(u,d.codes[e],f.codes[e])}):v(n.choose(u,d.code,f.code))}if(o===`dot`||o===`length`){var p=S(h(s[0],!0)),_=o===`dot`?S(h(s[1],!0)):p;if(p.type!==`vec`||_.type!==`vec`)throw Error(o+`() expects vectors in formula `+e);var y=p.codes.map(function(e,t){return e+` * `+_.codes[t]}).join(` + `);return v(o===`dot`?`(`+y+`)`:n.call(`sqrt`,[y]))}if(o===`axis`){var b=k(s[0]);if(!(Number.isInteger(b)&&b>=0&&b<i))throw Error(`axis() takes a whole number from 0 to `+(i-1)+` in formula `+e);return x(function(e){return n.number(+(e===b))})}return v(n.call(o,s.map(function(e){return h(e).code})))}function k(e){if(e.type===`num`)return e.value;if(e.type===`var`&&e.name===`D`&&!c.D)return i;if(e.type===`neg`)return-k(e.a);if(e.type===`bin`&&(e.op===`+`||e.op===`-`)){var t=k(e.a),n=k(e.b);return e.op===`+`?t+n:t-n}return NaN}},t.exports.createTable=function(e,t){if(!t||!(t.values&&t.values.length>=2))throw Error(`Table `+e+` needs at least two values`);if(!(Number.isFinite(t.from)&&Number.isFinite(t.to)&&t.to>t.from))throw Error(`Table `+e+" needs finite `from` < `to`");var n=Float64Array.from(t.values),r=n.length-1,i=t.from,a=r/(t.to-t.from);return{from:i,to:t.to,values:n,value:function(e){var t=(e-i)*a;if(!(t>0))return n[0];if(t>=r)return n[r];var o=t|0;return n[o]+(n[o+1]-n[o])*(t-o)},derivative:function(e){var t=(e-i)*a;if(!(t>0)||t>=r)return 0;var o=t|0;return(n[o+1]-n[o])*a}}},t.exports.numberLiteral=y,t.exports.isCondition=function(e){return e.type===`not`||e.type===`bin`&&(d[e.op]||e.op===`&&`||e.op===`||`)===!0};var n={exp:r(`all`,`Math.exp`,function(e,t,n){return n+` * `+t[0].d}),log:r(`x > 0`,`Math.log`,function(e,t){return t[0].d+` / `+t[0].v}),sqrt:r(`x >= 0`,`Math.sqrt`,function(e,t,n){return t[0].d+` / (`+e.number(2)+` * `+n+`)`}),abs:r(`all`,`Math.abs`,function(e,t){return e.choose(t[0].v+` < `+e.number(0),`-`+t[0].d,t[0].d)}),sign:r(`all`,`Math.sign`,null),floor:r(`all`,`Math.floor`,null),ceil:r(`all`,`Math.ceil`,null),tanh:r(`all`,`Math.tanh`,function(e,t,n){return`(`+e.number(1)+` - `+n+` * `+n+`) * `+t[0].d}),sin:r(`all`,`Math.sin`,function(e,t){return e.call(`cos`,[t[0].v])+` * `+t[0].d}),cos:r(`all`,`Math.cos`,function(e,t){return`-`+e.call(`sin`,[t[0].v])+` * `+t[0].d}),min:i(`min`,` <= `),max:i(`max`,` >= `),pow:{args:[`num`,`num`],result:`num`,domain:`x > 0, or y a whole number`,derivative:null,js:`Math.pow`},select:{args:[`bool`,`any`,`any`],result:`arg`,domain:`all`,derivative:null,js:null},dot:{args:[`vec`,`vec`],result:`num`,domain:`all`,derivative:null,js:null},length:{args:[`vec`],result:`num`,domain:`all`,derivative:null,js:null},axis:{args:[`const`],result:`vec`,domain:`0 <= k < D, whole`,derivative:null,js:null}};function r(e,t,n){return{args:[`num`],result:`num`,domain:e,derivative:n,js:t}}function i(e,t){return{args:[`num`,`num`],result:`num`,domain:`all`,js:`Math.`+e,derivative:function(e,n){return e.choose(n[0].v+t+n[1].v,n[0].d===null?e.number(0):n[0].d,n[1].d===null?e.number(0):n[1].d)}}}var a={};Object.keys(n).forEach(function(e){a[e]=n[e].args.length});var o={name:`js`,number:y,call:function(e,t){return n[e].js+`(`+t.join(`, `)+`)`},choose:function(e,t,n){return`(`+e+` ? `+t+` : `+n+`)`},operator:function(e){return e===`==`?`===`:e===`!=`?`!==`:e},declare:function(e,t){return`var `+e+` = `+t+`;`},result:function(e,t){return e+` = `+t+`;`},assign:function(e,t,n){return e+` `+t+` `+n+`;`},local:function(e){return`$v_`+e},temp:function(e){return`$t`+e}};t.exports.BUILTINS=n,t.exports.JS=o;var s=typeof Symbol==`function`?Symbol.for(`ngraph.forcelayout.settings`):`$settings`;function c(e){var t=e.settings;return t[s]||t}var l={n:function(e){return e.store.n},step:function(e){return e.iteration()},dt:function(e){return c(e).timeStep},unit:function(e){return e.unit()},springLength:u(`springLength`),springCoefficient:u(`springCoefficient`),gravity:u(`gravity`),dragCoefficient:u(`dragCoefficient`),theta:u(`theta`),timeStep:u(`timeStep`),maxVelocity:u(`maxVelocity`)};t.exports.FUNCTIONS=a,t.exports.BUILT_IN_VALUES=l,t.exports.SETTINGS=s,t.exports.liveSettings=c;function u(e){return function(t){return c(t)[e]}}var d={"<":!0,"<=":!0,">":!0,">=":!0,"==":!0,"!=":!0},f={"=":!0,"+=":!0,"-=":!0,"*=":!0,"/=":!0},p=/(\d+\.?\d*(?:[eE][+-]?\d+)?|\.\d+(?:[eE][+-]?\d+)?)|([A-Za-z_]\w*)|(\*\*|===|!==|<=|>=|==|!=|&&|\|\||\+=|-=|\*=|\/=|[-+*/^(),;?:[\]<>!=])/y,m=/(?:\s+|\/\/[^\n]*)*/y;function h(e){for(var t=[],n=0;m.lastIndex=n,m.exec(e),!((n=m.lastIndex)>=e.length);){p.lastIndex=n;var r=p.exec(e);if(!r)throw Error(`Cannot read formula at "`+e.slice(n)+`"`);r[1]===void 0?r[2]===void 0?t.push({type:`op`,value:g[r[3]]||r[3]}):t.push({type:`id`,value:r[2]}):t.push({type:`num`,value:Number(r[1])}),n=p.lastIndex}return t}var g={"**":`^`,"===":`==`,"!==":`!=`};function _(e){if(typeof e!=`string`)throw Error(`A formula should be a string`);for(var t=h(e),n=0,r=[];n<t.length;)if(o(`;`))n++;else{var i,a=t[n+1];t[n].type===`id`&&a&&a.type===`op`&&f[a.value]?(i={target:t[n].value,op:a.value,expr:null},n+=2,i.expr=l()):i={target:null,op:null,expr:l()},r.push(i),n<t.length&&c(`;`)}if(r.length===0)throw Error(`Formula is empty`);return r;function o(e){return n<t.length&&t[n].type===`op`&&t[n].value===e}function s(){return n<t.length&&t[n].type===`op`?t[n].value:null}function c(r){if(!o(r)){var i=n<t.length?`"`+t[n].value+`"`:`the end`;throw Error(`Expected "`+r+`" but found `+i+` in formula `+e)}n++}function l(){var e=function(){for(var e=u();o(`||`);)n++,e={type:`bin`,op:`||`,a:e,b:u()};return e}();if(!o(`?`))return e;n++;var t=l();return c(`:`),{type:`call`,name:`select`,args:[e,t,l()]}}function u(){for(var e=p();o(`&&`);)n++,e={type:`bin`,op:`&&`,a:e,b:p()};return e}function p(){var r=m();if(d[s()]&&(r={type:`bin`,op:t[n++].value,a:r,b:m()},d[s()]))throw Error(`Comparisons cannot be chained (use &&) in formula `+e);return r}function m(){for(var e=g();o(`+`)||o(`-`);)e={type:`bin`,op:t[n++].value,a:e,b:g()};return e}function g(){for(var e=_();o(`*`)||o(`/`);)e={type:`bin`,op:t[n++].value,a:e,b:_()};return e}function _(){return o(`-`)?(n++,{type:`neg`,a:_()}):o(`+`)?(n++,_()):o(`!`)?(n++,{type:`not`,a:_()}):function(){var e=y();return o(`^`)?(n++,{type:`bin`,op:`^`,a:e,b:_()}):e}()}function y(){var r=t[n++];if(!r)throw Error(`Formula ends too early: `+e);if(r.type===`num`)return{type:`num`,value:r.value};if(r.type===`id`){if(o(`(`)){n++;var i=[];if(!o(`)`))for(i.push(l());o(`,`);)n++,i.push(l());return c(`)`),v({type:`call`,name:r.value,args:i})}if(o(`[`)){n++;var a=l();return c(`]`),{type:`index`,name:r.value,a}}return{type:`var`,name:r.value}}if(r.value===`(`){var s=l();return c(`)`),s}throw Error(`Unexpected "`+r.value+`" in formula `+e)}}function v(e){var t=e.args;return e.name===`round`&&t.length===1?{type:`call`,name:`floor`,args:[{type:`bin`,op:`+`,a:t[0],b:{type:`num`,value:.5}}]}:e.name===`clamp`&&t.length===3?{type:`call`,name:`min`,args:[{type:`call`,name:`max`,args:[t[0],t[1]]},t[2]]}:e}function y(e){var t=String(e);return e<0?`(`+t+`)`:t}function b(e){return e===`vec`?`vector`:`number`}}}),nr=Q({"lib/parsedLaw.js"(e,t){var n=rr().DEFAULT_KEY,r=null,i=null,a=null,o=null;t.exports=function(e){s();var t=e.params||{},a=Object.keys(t),v={r:!0,D:!0,pi:!0};a.forEach(function(e){if(!/^[A-Za-z_]\w*$/.test(e)||v[e])throw Error(`Bad law parameter name: `+e);v[e]=!0});var y=Object.keys(e.tables||{}),b=p(e.functions||{},e.tables||{}),S=f(e.force,v);if(m(S,v,b)!==`num`)throw Error(`A law should give a number, not a condition: `+e.force);var C=typeof e.range==`string`?f(e.range,v):null;if(C){if(m(C,v,b)!==`num`)throw Error(`Law range should be a number: `+e.range);if(h(C,`r`))throw Error(`Law range cannot depend on r`)}var w=[];[S,C].forEach(function(e){e&&g(e,function(e){!v[e]&&i[e]&&w.indexOf(e)<0&&w.push(e)})});var T=a.length;a=a.concat(w);var E=typeof e.range==`function`,D=typeof e.range==`number`,O=C!==null||E||D,k=!O&&a.length===0&&d(e.force)===n,A=[];c(S,A);var j=A.map(function(e){return e.key}),M={$range:1/0};a.concat(j).forEach(function(e){M[e]=0});var N=C?Function(`values`,`functions`,`D`,u(a,`values`)+`return `+_(C)+`;`):null,P=A.length&&!k?Function(`values`,`functions`,`D`,u(a,`values`)+A.map(function(e){return`values.`+e.key+` = `+e.code+`;`}).join(` `)):null,F={key:d(e.force)+`|`+a.join(`,`)+`|`+(O?`range`:``)+`|`+Object.keys(b).join(`,`),tableNames:y,isDefault:k,hasRange:O,paramNames:a,functions:b,values:M,spec:e,update:function(n){for(var o=0;o<a.length;++o){var s=a[o],c=o<T?t[s]:i[s];M[s]=typeof c==`function`?c(n):c}var l=r.liveSettings(n).dimensions;D?M.$range=e.range:E?M.$range=e.range(n):N&&(M.$range=N(M,b,l)),P&&P(M,b,l)},describe:function(){return{force:e.force,params:a.slice(0,T).map(function(e){var n=l(t[e]);return n.name=e,n}),builtIns:w.slice(),range:e.range===void 0?null:l(e.range),tables:y.map(function(t){var n=e.tables[t];return{name:t,from:n.from,to:n.to,values:Float64Array.from(n.values)}}),functions:Object.keys(e.functions||{}),isDefault:k,key:F.key}},prologue:function(e){return u(a,e)+A.map(function(t){return` var `+t.variable+` = `+e+`.`+t.key+`;`}).join(``)+(O?` var lawRange = `+e+`.$range, lawRange2 = lawRange * lawRange;`:``)},emit:function(e,t,n,r,i){return typeof e==`number`?x(S,e,t,n,r,o):x(S,t,n,r,i,e)}};return F},t.exports.parse=function(e){return s().parse(e)};function s(){return r||(r=tr(),i=r.BUILT_IN_VALUES,a={},Object.keys(r.BUILTINS).forEach(function(e){var t=r.BUILTINS[e];t.result===`num`&&t.args.every(function(e){return e===`num`})&&(a[e]=t.args.length)}),o=r.JS,r)}function c(e,t){var n=new Map;return i(e)||a(e),t;function i(e){if(n.has(e))return n.get(e);var t=y(e),r=t.map(i),s=e.type===`var`?e.name===`r`:r.some(Boolean);return s&&(t.forEach(function(e,t){r[t]||a(e)}),e.type===`bin`&&e.op===`/`&&!r[1]&&!e.reciprocal&&(e.reciprocal=o(`1 / `+_(e.b)))),n.set(e,s),s}function a(e){e.type===`num`||e.type===`var`||e.hoisted||(r.isCondition(e)?y(e).forEach(a):e.hoisted=o(_(e)))}function o(e){var n=t.length;return t.push({variable:`lawH`+n,key:`$h`+n,code:e}),`lawH`+n}}function l(e){return typeof e==`number`?{kind:`number`,value:e}:typeof e==`string`?{kind:`expression`,text:e}:{kind:`host`}}function u(e,t){return e.map(function(e){return`var law_`+e+` = `+t+`.`+e+`;`}).join(` `)}function d(e){return e.replace(/\s+/g,``)}function f(e,t){var n=r.parseProgram(e),a=Object.create(null),o=Object.create(null),s=null;if(n.forEach(function(r,o){if(r.target===null){if(o!==n.length-1)throw Error(`Only the last part of a law can be its expression: `+e);s=c(r.expr)}else{var l=r.target;if(r.op!==`=`)throw Error(`Law values are set with =, not `+r.op+`: `+e);if(a[l]||t[l]||i[l])throw Error(l+` already has a meaning in law `+e);a[l]=c(r.expr)}}),!s)throw Error(`A law should end with the expression of F(r): `+e);return Object.keys(a).forEach(function(t){if(!o[t])throw Error(t+` is computed but never used in law `+e)}),s;function c(e){if(e.type===`var`&&a[e.name])return o[e.name]=!0,a[e.name];var t={};return Object.keys(e).forEach(function(n){t[n]=e[n]}),e.args&&(t.args=e.args.map(c)),e.a&&(t.a=c(e.a)),e.b&&(t.b=c(e.b)),t}}function p(e,t){var n={};return Object.keys(e).forEach(function(t){n[t]=e[t]}),Object.keys(t).forEach(function(e){if(n[e])throw Error(e+` is both a function and a table`);var i=r.createTable(e,t[e]);n[e]={value:i.value,derivative:i.derivative}}),n}function m(e,t,n){switch(e.type){case`num`:return`num`;case`var`:if(!t[e.name]&&!i[e.name])throw Error(`Unknown name in law expression: `+e.name);return`num`;case`index`:throw Error(`Laws cannot read `+e.name+`[...]`);case`neg`:return c(e.a,`num`);case`not`:return c(e.a,`bool`),`bool`;case`bin`:return e.op===`&&`||e.op===`||`?(c(e.a,`bool`),c(e.b,`bool`),`bool`):(c(e.a,`num`),c(e.b,`num`),r.isCondition(e)?`bool`:`num`);case`call`:if(e.name===`select`){if(e.args.length!==3)throw Error(`select() expects 3 arguments`);return c(e.args[0],`bool`),c(e.args[1],`num`),c(e.args[2],`num`)}var o=a[e.name];if(o===void 0){if(r.FUNCTIONS[e.name])throw Error(`Laws work on numbers; `+e.name+`() is for vectors`);var s=n[e.name];if(!s||typeof s.value!=`function`)throw Error(`Unknown function in law expression: `+e.name);o=1}if(e.args.length!==o)throw Error(e.name+`() expects `+o+` argument(s)`);return e.args.forEach(function(e){c(e,`num`)}),`num`}throw Error(`Unknown law node `+e.type);function c(e,r){var i=m(e,t,n);if(i!==r)throw Error(r===`num`?`A condition is used as a number in a law (use select(condition, 1, 0))`:`Expected a condition (such as a < b) in a law`);return i}}function h(e,t){return e.type===`var`?e.name===t:y(e).some(function(e){return h(e,t)})}function g(e,t){e.type===`var`&&t(e.name),y(e).forEach(function(e){g(e,t)})}function _(e){switch(e.type){case`num`:return b(e.value);case`var`:return e.name===`pi`?b(Math.PI):e.name===`D`?`D`:`law_`+e.name;case`neg`:return`(-`+_(e.a)+`)`;case`not`:return`(!`+_(e.a)+`)`;case`bin`:return e.op===`^`?o.call(`pow`,[_(e.a),_(e.b)]):`(`+_(e.a)+` `+o.operator(e.op)+` `+_(e.b)+`)`;case`call`:var t=e.args.map(_);return e.name===`select`?o.choose(t[0],t[1],t[2]):a[e.name]?o.call(e.name,t):`functions.`+e.name+`.value(`+t.join(`, `)+`)`}}function v(e,t){switch(e.type){case`num`:return e.value;case`var`:return e.name===`D`?t:e.name===`pi`?Math.PI:NaN;case`neg`:return-v(e.a,t);case`bin`:var n=v(e.a,t),r=v(e.b,t);if(e.op===`+`)return n+r;if(e.op===`-`)return n-r;if(e.op===`*`)return n*r;if(e.op===`/`)return n/r;if(e.op===`^`)return n**+r}return NaN}function y(e){return r.children(e)}function b(e){var t=String(e);return e<0?`(`+t+`)`:t}function x(e,t,n,i,o,s){var c=[],l=[],u=0,d=i+`_`,f=new Map,p=y(e,o!==void 0);if(p.dividend===void 0?h(s.result(i,p.v+` / `+n)):h(s.result(i,p.dividend+` / (`+p.divisor+` * `+n+`)`)),o!==void 0){var m=p.d===null?s.number(0):p.d;h(s.result(o,`(`+i+` - `+m+`) / (`+n+` * `+n+`)`))}return function(e,t){for(var n=[],r=``,i=e.length-1;i>=0;--i)(!t[i]||RegExp(`\\b`+t[i]+`\\b`).test(r))&&(n.unshift(e[i]),r+=` `+e[i]);return n}(c,l).join(` `);function h(e,t){c.push(e),l.push(t||null)}function g(e){if(/^[\w.]+$/.test(e))return e;var t=d+u++;return h(s.declare(t,e,`temp`),t),t}function _(e){return e.d===null}function y(e,t){var n=f.get(e);return n||(n=b(e,t),f.set(e,n)),n}function b(e,r){if(e.hoisted){var i=v(e,t);return{v:Number.isFinite(i)?s.number(i):e.hoisted,d:null}}switch(e.type){case`num`:return{v:s.number(e.value),d:null};case`var`:return e.name===`r`?{v:n,d:s.number(1)}:e.name===`D`?{v:s.number(t),d:null}:e.name===`pi`?{v:s.number(Math.PI),d:null}:{v:`law_`+e.name,d:null};case`neg`:var a=y(e.a,r);return{v:g(`-`+a.v),d:a.d===null?null:g(`-`+a.d)};case`not`:return{v:g(`!`+y(e.a,r).v),d:null};case`bin`:return x(e,r);case`call`:return w(e,r)}}function x(e,t){if(e.op===`^`)return S(y(e.a,t),e.b,t);var n=y(e.a,t),i=y(e.b,t);if(r.isCondition(e))return{v:g(n.v+` `+s.operator(e.op)+` `+i.v),d:null};if(e.reciprocal){var a=e.reciprocal;return{v:g(n.v+` * `+a),d:t&&!_(n)?g(n.d+` * `+a):null}}var o=g(n.v+` `+e.op+` `+i.v),c=e.op===`/`?{v:o,d:null,dividend:n.v,divisor:i.v}:{v:o,d:null};return!t||_(n)&&_(i)||(c.d=g(e.op===`+`||e.op===`-`?_(n)?e.op===`+`?i.d:`-`+i.d:_(i)?n.d:n.d+` `+e.op+` `+i.d:e.op===`*`?_(n)?n.v+` * `+i.d:_(i)?n.d+` * `+i.v:n.d+` * `+i.v+` + `+n.v+` * `+i.d:_(i)?n.d+` / `+i.v:_(n)?`-`+o+` * `+i.d+` / `+i.v:`(`+n.d+` - `+o+` * `+i.d+`) / `+i.v)),c}function S(e,n,r){var i=y(n,r),a,o=null;if(_(i)){var c=v(n,t);return a=g(Number.isInteger(c)&&c>=-4&&c<=4?C(e.v,c):s.call(`pow`,[e.v,i.v])),r&&!_(e)&&(o=g(i.v+` * `+a+` / `+e.v+` * `+e.d)),{v:a,d:o}}if(a=g(s.call(`pow`,[e.v,i.v])),r){var l=[i.d+` * `+s.call(`log`,[e.v])];_(e)||l.push(i.v+` * `+e.d+` / `+e.v),o=g(a+` * (`+l.join(` + `)+`)`)}return{v:a,d:o}}function C(e,t){if(t===0)return s.number(1);for(var n=[],r=0;r<Math.abs(t);++r)n.push(e);var i=n.join(` * `);return t>0?`(`+i+`)`:s.number(1)+` / (`+i+`)`}function w(e,t){var n=e.args.map(function(e){return y(e,t)}),i=n[0],o=n[1],c,l=null,u=n.every(_);if(e.name===`select`)return c=g(s.choose(i.v,o.v,n[2].v)),t&&!(_(o)&&_(n[2]))&&(l=g(s.choose(i.v,_(o)?s.number(0):o.d,_(n[2])?s.number(0):n[2].d))),{v:c,d:l};if(e.name===`pow`)return S(i,e.args[1],t);var d=a[e.name]?r.BUILTINS[e.name]:null;if(d)return c=g(s.call(e.name,n.map(function(e){return e.v}))),t&&!u&&d.derivative&&(l=g(d.derivative(s,n,c))),{v:c,d:l};if(c=g(`lawFunctions.`+e.name+`.value(`+i.v+`)`),t&&!u){var f=`lawFunctions.`+e.name+`.derivative`;l=g(`(`+f+` ? `+f+`(`+i.v+`) : 0) * `+i.d)}return{v:c,d:l}}}}}),rr=Q({"lib/repulsionLaw.js"(e,t){var n=null;t.exports=function(e){var n;if(typeof(e||=t.exports.presets.inverseSquare())==`string`&&(e={force:e}),typeof e.force!=`string`)throw Error("A repulsion law needs a `force` expression of r");return(n=e).force.replace(/\s+/g,``)===r&&n.range===void 0&&a(n.params)&&a(n.tables)&&a(n.functions)?o(e):i()(e)},t.exports.parse=function(e){return i().parse(e)},t.exports.presets={inverseSquare:function(){return{force:`r^-2`,isInverseSquare:!0}},power:function(e){return{force:`r^-p`,params:{p:e}}},fading:function(e){return{force:`exp(-r / L) / r^2`,params:{L:e}}}};var r=`r^-2`;t.exports.DEFAULT_KEY=r;function i(){return n||=nr()}function a(e){return!e||Object.keys(e).length===0}function o(e){var t=null;function n(){return t||=i()(e)}return{key:r+`|||`,tableNames:[],isDefault:!0,hasRange:!1,paramNames:[],functions:{},spec:e,get values(){return n().values},update:function(){},describe:function(){return{force:e.force,params:[],builtIns:[],range:null,tables:[],functions:[],isDefault:!0,key:r+`|||`}},prologue:function(e){return n().prologue(e)},emit:function(e,t,r,i,a){return n().emit(e,t,r,i,a)}}}}}),ir=Q({"lib/spring.js"(e,t){t.exports=n;function n(e,t,n,r,i,a){this.from=e,this.to=t,this.store=i||null,this.index=i?a:-1,this.writes=i&&i.writes||null,this.ownLength=n,this.ownCoefficient=r}Object.defineProperties(n.prototype,{length:{get:function(){return this.store===null?this.ownLength:this.store.length[this.index]},set:function(e){if(this.store===null)this.ownLength=e;else{this.store.length[this.index]=e;var t=this.writes;t!==null&&(t.length=!0,t.any=!0)}},enumerable:!0},coefficient:{get:function(){return this.store===null?this.ownCoefficient:this.store.coefficient[this.index]},set:function(e){if(this.store===null)this.ownCoefficient=e;else{this.store.coefficient[this.index]=e;var t=this.writes;t!==null&&(t.coefficient=!0,t.any=!0)}},enumerable:!0}}),n.prototype.moveTo=function(e,t){this.store=e,this.index=t,this.writes=e.writes||null},n.prototype.detach=function(){this.store!==null&&(this.ownLength=this.store.length[this.index],this.ownCoefficient=this.store.coefficient[this.index],this.store=null,this.index=-1,this.writes=null)},n.prototype.toJSON=function(){return{from:this.from,to:this.to,length:this.length,coefficient:this.coefficient}}}}),ar=Q({"node_modules/ngraph.merge/index.js"(e,t){t.exports=n;function n(e,t){var r;if(e||={},t){for(r in t)if(t.hasOwnProperty(r)){var i=e.hasOwnProperty(r),a=typeof t[r];!i||typeof e[r]!==a?e[r]=t[r]:a===`object`&&(e[r]=n(e[r],t[r]))}}return e}}}),or=Q({"node_modules/ngraph.events/index.js"(e,t){t.exports=function(e){r(e);var t=n(e);return e.on=t.on,e.off=t.off,e.fire=t.fire,e};function n(e){var t=Object.create(null);return{on:function(n,r,i){if(typeof r!=`function`)throw Error(`callback is expected to be a function`);var a=t[n];return(a||=t[n]=[]).push({callback:r,ctx:i}),e},off:function(n,r){if(n===void 0)return t=Object.create(null),e;if(t[n]){if(typeof r!=`function`)delete t[n];else for(var i=t[n],a=0;a<i.length;++a)i[a].callback===r&&i.splice(a,1)}return e},fire:function(n){var r=t[n];if(!r)return e;var i;arguments.length>1&&(i=Array.prototype.splice.call(arguments,1));for(var a=0;a<r.length;++a){var o=r[a];o.callback.apply(o.ctx,i)}return e}}}function r(e){if(!e)throw Error(`Eventify cannot use falsy object as events subject`);for(var t=[`on`,`fire`,`off`],n=0;n<t.length;++n)if(e.hasOwnProperty(t[n]))throw Error(`Subject cannot be eventified, since it already has property '`+t[n]+`'`)}}}),sr=Q({"node_modules/ngraph.random/index.js"(e,t){t.exports=n,t.exports.random=n,t.exports.randomIterator=function(e,t){var r=t||n();if(typeof r.next!=`function`)throw Error(`customRandom does not match expected API: next() function is missing`);return{forEach:function(t){for(var n=e.length-1,i,a;n>0;--n)i=r.next(n+1),a=e[i],e[i]=e[n],e[n]=a,t(a);e.length&&t(e[0])},shuffle:function(){for(var t=e.length-1,n,i;t>0;--t)n=r.next(t+1),i=e[n],e[n]=e[t],e[t]=i;return e}}};function n(e){return new r(typeof e==`number`?e:+new Date)}function r(e){this.seed=e}r.prototype.next=function(e){return Math.floor(this.nextDouble()*e)},r.prototype.nextDouble=a,r.prototype.uniform=a,r.prototype.gaussian=function(){var e,t,n;do t=this.nextDouble()*2-1,n=this.nextDouble()*2-1,e=t*t+n*n;while(e>=1||e===0);return t*Math.sqrt(-2*Math.log(e)/e)},r.prototype.levy=function(){var e=1.5,t=(i(1+e)*Math.sin(Math.PI*e/2)/(i((1+e)/2)*e*2**((e-1)/2)))**(1/e);return this.gaussian()*t/Math.abs(this.gaussian())**(1/e)};function i(e){return Math.sqrt(2*Math.PI/e)*(1/Math.E*(e+1/(12*e-1/(10*e))))**e}function a(){var e=this.seed;return e=e+0x7ed55d16+(e<<12)|0,e=e^0xc761c23c^e>>>19,e=e+374761393+(e<<5)|0,e=e+0xd3a2646c^e<<9,e=e+0xfd7046c5+(e<<3)|0,e=e^0xb55a4f09^e>>>16,this.seed=e,(e&0xfffffff)/268435456}}}),cr=Q({"lib/createNeighborGrid.js"(e,t){t.exports=function(e){var t=e,r=1,i=0,a=null,o=null,s=new Int32Array,c=new Int32Array,l=new Int32Array,u=new Int32Array(1),d=0,f=new Int32Array,p=new Int32Array(t),m=3**t,h=n(t),g={build:function(e,n){if(!(n>0))throw Error(`Grid cells need a positive size`);o=e,a=e.pos,i=e.n,r=n,s.length<i*t&&(s=new Int32Array(i*t),c=new Int32Array(i),l=new Int32Array(i));for(var p=1;p<2*i;)p*=2;u.length===p+1?u.fill(0):u=new Int32Array(p+1),d=p-1;for(var m=0;m<i;++m){for(var h=0;h<t;++h)s[m*t+h]=Math.floor(a[m*t+h]/n);var v=_(s,m*t);c[m]=v,u[v+1]+=1}for(var y=0;y<p;++y)u[y+1]+=u[y];for(f.length!==p&&(f=new Int32Array(p)),f.set(u.subarray(0,p)),m=0;m<i;++m)l[f[c[m]]++]=m;return g},forEachPair:x,forEachNeighbor:function(e,t,n){for(var r=0;r<m;++r)for(var i=b(e,r),a=u[i],o=u[i+1];a<o;++a){var s=l[a];if(s!==e&&v(s)){var c=y(e,s);c<t&&n(s,c)}}},applyPairRule:function(e,n,r){var i=o.force;x(e,function(e,s,c){var l=n(e,s,c,o),u=r?l:n(s,e,c,o);if(l||u){if(c===0){var d=((e*0x9e3779b1^s*40503)>>>0)%t;Number.isFinite(l)&&(i[e*t+d]-=l),Number.isFinite(u)&&(i[s*t+d]+=u)}else for(var f=0;f<t;++f){var p=a[e*t+f]-a[s*t+f];i[e*t+f]+=l*p,i[s*t+f]-=u*p}}})},cellSize:function(){return r},internals:function(){return{n:i,cells:s,bucketStart:u,sorted:l,tableMask:d,offsets:h,offsetCount:m}}};return g;function _(e,n){for(var r=374761393,i=0;i<t;++i)r=Math.imul(r^e[n+i],668265261),r^=r>>>15;return r&d}function v(e){for(var n=0;n<t;++n)if(s[e*t+n]!==p[n])return!1;return!0}function y(e,n){for(var r=0,i=0;i<t;++i){var o=a[e*t+i]-a[n*t+i];r+=o*o}return Math.sqrt(r)}function b(e,n){for(var r=0;r<t;++r)p[r]=s[e*t+r]+h[n*t+r];return _(p,0)}function x(e,t){for(var n=0;n<i;++n)for(var r=0;r<m;++r)for(var a=b(n,r),o=u[a],s=u[a+1];o<s;++o){var c=l[o];if(!(c<=n||!v(c))){var d=y(n,c);d<e&&t(n,c,d)}}}};function n(e){for(var t=3**e,n=new Int32Array(t*e),r=0;r<t;++r)for(var i=r,a=0;a<e;++a)n[r*e+a]=i%3-1,i=i/3|0;return n}}}),lr=Q({"lib/codeGenerators/generateDualTree.js"(e,t){t.exports=function(e,t){let r=n(e,t);return Function(r)()},t.exports.generateDualTreeFunctionBody=n;function n(e,t){let n=t&&!t.isDefault,r=n&&t.hasRange,i=[];for(let t=0;t<e;++t)i.push(t);let a=(e,t)=>i.map(e).join(t===void 0?`
`:t),o=[];for(let t=0;t<e;++t)for(let n=t;n<e;++n)o.push([t,n]);let s=(e,t)=>o.findIndex(([n,r])=>n===e&&r===t||n===t&&r===e),c=(e,t)=>i.map(n=>`j${s(e,n)} * ${t}${n}`).join(` + `),l=e===2?.875:1;return`
var D = ${e};
var JN = ${o.length};
var LEAF_SIZE = 16;
var MAX_DEPTH = 60;
var THETA_SCALE = ${l};

return function createDualTree(settings, law) {
  // Values of the law's parameters, refreshed by the simulator every step:
  var lawValues = law ? law.values : null;
  var lawFunctions = law ? law.functions : null;
  var n = 0;
  // Body index of the k-th body in tree order, and the other way around:
  var order, rank;
  // Positions, masses and fields of bodies in tree order:
  var pos, mass, field;
  // Tree topology (grows as needed):
  var nodeCapacity = 0, nodeCount = 0;
  var nodeStart, nodeEnd, nodeSkip;
  // Per node data:
  var dataCapacity = 0;
  var nodeMass, nodeCenter, nodeRadius, localField, localJacobian;

  var cellMin = [], cellSide = new Float64Array(MAX_DEPTH + 2);
  for (var depth = 0; depth < MAX_DEPTH + 2; ++depth) cellMin.push(new Float64Array(D));

  var stack = new Int32Array(1 << 12);

  return {
    computeForces: computeForces
  };

  // Adds the push to the force of every body that is not pinned. \`charge\` is the column of
  // charges (masses by default): how hard bodies push. \`sensitivity\` is how strongly they
  // feel the push (the charge by default).
  function computeForces(store, charge, sensitivity) {
    if (store.n === 0) return;
    charge = charge || store.mass;
    sensitivity = sensitivity || charge;
    buildTree(store, charge);
    walk(settings.theta * THETA_SCALE);
    pushDown();

    var gravity = settings.gravity;
    var force = store.force, pinned = store.pinned;
    for (var i = 0; i < n; ++i) {
      if (pinned[i]) continue;
      var k = rank[i];
      var g = gravity * sensitivity[i];
      ${a(e=>`force[i * D + ${e}] += g * field[k * D + ${e}];`,`
      `)}
    }
  }

  function ensureBodies(count) {
    if (count === n && order) return;
    n = count;
    order = new Int32Array(n);
    rank = new Int32Array(n);
    for (var i = 0; i < n; ++i) order[i] = i;
    pos = new Float64Array(n * D);
    mass = new Float64Array(n);
    field = new Float64Array(n * D);
  }

  function newNode(start, end) {
    if (nodeCount === nodeCapacity) {
      nodeCapacity = Math.max(1024, nodeCapacity * 2);
      nodeStart = grow(Int32Array, nodeStart, nodeCapacity);
      nodeEnd = grow(Int32Array, nodeEnd, nodeCapacity);
      nodeSkip = grow(Int32Array, nodeSkip, nodeCapacity);
    }
    var node = nodeCount++;
    nodeStart[node] = start;
    nodeEnd[node] = end;
    return node;
  }

  function ensureNodeData() {
    if (nodeCount <= dataCapacity) return;
    dataCapacity = nodeCapacity;
    nodeMass = new Float64Array(dataCapacity);
    nodeCenter = new Float64Array(dataCapacity * D);
    nodeRadius = new Float64Array(dataCapacity);
    localField = new Float64Array(dataCapacity * D);
    localJacobian = new Float64Array(dataCapacity * JN);
  }

  function buildTree(store, bodyMass) {
    ensureBodies(store.n);

    ${a(e=>`var min${e} = Infinity, max${e} = -Infinity;`,`
    `)}
    // Bodies are read in their own order (it is cheaper to jump in the tree order arrays):
    var bodyPos = store.pos;
    for (var i = 0; i < n; ++i) rank[order[i]] = i;
    for (var i = 0; i < n; ++i) {
      var k = rank[i];
      mass[k] = bodyMass[i];
      ${a(e=>`var p${e} = bodyPos[i * D + ${e}]; pos[k * D + ${e}] = p${e};`,`
      `)}
      ${a(e=>`if (p${e} < min${e}) min${e} = p${e}; if (p${e} > max${e}) max${e} = p${e};`,`
      `)}
    }

    var side = 0;
    ${a(e=>`if (max${e} - min${e} > side) side = max${e} - min${e};`,`
    `)}
    ${a(e=>`cellMin[0][${e}] = min${e};`,` `)}
    cellSide[0] = side * (1 + 1e-9) + 1e-9;
    nodeCount = 0;
    buildNode(0, n, 0);
    for (var i = 0; i < n; ++i) rank[order[i]] = i;
    ensureNodeData();

    // Children come after parents, so we can aggregate bottom up in reverse order:
    for (var node = nodeCount - 1; node >= 0; --node) {
      var m = 0, r = 0;
      ${a(e=>`var s${e} = 0;`,` `)}
      if (nodeSkip[node] === node + 1) {
        // Leaf: center of mass of its bodies, radius is the farthest body.
        var start = nodeStart[node], end = nodeEnd[node];
        for (var k = start; k < end; ++k) {
          var w = mass[k];
          m += w;
          ${a(e=>`s${e} += w * pos[k * D + ${e}];`,` `)}
        }
        var weight = m;
        if (m === 0) {
          // No charge here (it pushes nobody): the plain middle of its bodies
          ${a(e=>`s${e} = 0;`,` `)}
          for (var k = start; k < end; ++k) { ${a(e=>`s${e} += pos[k * D + ${e}];`,` `)} }
          weight = end - start;
        }
        ${a(e=>`var c${e} = s${e} / weight;`,` `)}
        var r2 = 0;
        for (var k = start; k < end; ++k) {
          ${a(e=>`var h${e} = pos[k * D + ${e}] - c${e};`,` `)}
          var q2 = ${a(e=>`h${e} * h${e}`,` + `)};
          if (q2 > r2) r2 = q2;
        }
        r = Math.sqrt(r2);
      } else {
        // Internal node: aggregate children, radius bounds every child's sphere.
        var skip = nodeSkip[node];
        for (var c = node + 1; c < skip; c = nodeSkip[c]) {
          var w = nodeMass[c];
          m += w;
          ${a(e=>`s${e} += w * nodeCenter[c * D + ${e}];`,` `)}
        }
        var weight = m;
        if (m === 0) {
          ${a(e=>`s${e} = 0;`,` `)}
          weight = 0;
          for (var c = node + 1; c < skip; c = nodeSkip[c]) {
            var count = nodeEnd[c] - nodeStart[c];
            weight += count;
            ${a(e=>`s${e} += count * nodeCenter[c * D + ${e}];`,` `)}
          }
        }
        ${a(e=>`var c${e} = s${e} / weight;`,` `)}
        for (var c = node + 1; c < skip; c = nodeSkip[c]) {
          ${a(e=>`var h${e} = nodeCenter[c * D + ${e}] - c${e};`,` `)}
          var q = Math.sqrt(${a(e=>`h${e} * h${e}`,` + `)}) + nodeRadius[c];
          if (q > r) r = q;
        }
      }
      nodeMass[node] = m;
      nodeRadius[node] = r;
      ${a(e=>`nodeCenter[node * D + ${e}] = c${e}; localField[node * D + ${e}] = 0;`,`
      `)}
      for (var t = 0; t < JN; ++t) localJacobian[node * JN + t] = 0;
    }
    for (var k = 0; k < n * D; ++k) field[k] = 0;
  }

  function buildNode(start, end, depth) {
    var node = newNode(start, end);
    if (end - start > LEAF_SIZE && depth < MAX_DEPTH) splitAxis(start, end, D - 1, 0, depth);
    nodeSkip[node] = nodeCount;
  }

  // Splits bodies of a cell one axis at a time; each non empty orthant becomes a child.
  function splitAxis(start, end, axis, bits, depth) {
    if (axis < 0) {
      var parentMin = cellMin[depth], childMin = cellMin[depth + 1], half = cellSide[depth] / 2;
      ${a(e=>`childMin[${e}] = parentMin[${e}] + ((bits >> ${e}) & 1) * half;`,`
      `)}
      cellSide[depth + 1] = half;
      buildNode(start, end, depth + 1);
      return;
    }
    var mid = partition(start, end, axis, cellMin[depth][axis] + cellSide[depth] / 2);
    if (start < mid) splitAxis(start, mid, axis - 1, bits, depth);
    if (mid < end) splitAxis(mid, end, axis - 1, bits | (1 << axis), depth);
  }

  // Bodies that are already on the correct side cost no swaps, so keeping the
  // order from the previous step makes this cheap.
  function partition(start, end, axis, pivot) {
    var i = start, j = end - 1;
    while (true) {
      while (i <= j && pos[i * D + axis] < pivot) i++;
      while (i <= j && pos[j * D + axis] >= pivot) j--;
      if (i >= j) return i;
      var t = order[i]; order[i] = order[j]; order[j] = t;
      t = mass[i]; mass[i] = mass[j]; mass[j] = t;
      var a = i * D, b = j * D;
      ${a(e=>`t = pos[a + ${e}]; pos[a + ${e}] = pos[b + ${e}]; pos[b + ${e}] = t;`,`
      `)}
      i++; j--;
    }
  }

  function push(a, b, top) {
    if (top + 2 > stack.length) stack = grow(Int32Array, stack, stack.length * 2);
    stack[top] = a;
    stack[top + 1] = b;
    return top + 2;
  }

  function walk(theta) {
    var theta2 = theta * theta;
    ${n?`var r, k1, k2; `+t.prologue(`lawValues`):``}
    var top = push(0, 0, 0);
    while (top) {
      top -= 2;
      var a = stack[top], b = stack[top + 1];
      var skipA = nodeSkip[a];
      if (a === b) {
        // A cell with itself: all pairs of its children, and each child with itself.
        if (skipA === a + 1) {
          direct(nodeStart[a], nodeEnd[a], 0, nodeEnd[a], true);
          continue;
        }
        for (var c = a + 1; c < skipA; c = nodeSkip[c]) {
          top = push(c, c, top);
          for (var u = nodeSkip[c]; u < skipA; u = nodeSkip[u]) top = push(c, u, top);
        }
        continue;
      }

      ${a(e=>`var d${e} = nodeCenter[b * D + ${e}] - nodeCenter[a * D + ${e}];`,` `)}
      var r2 = ${a(e=>`d${e} * d${e}`,` + `)};
      var radiusA = nodeRadius[a], radiusB = nodeRadius[b], radii = radiusA + radiusB;
      ${r?`r = Math.sqrt(r2);
      // All pairs of these two cells are out of the law's range:
      if (r - radii > lawRange) continue;`:``}
      if (radii * radii < theta2 * r2) {
        // Far enough: exchange fields of the two cells, both ways.
        ${n?`${r?``:`r = Math.sqrt(r2);`}
        ${t.emit(e,`r`,`k1`,`k2`)}
        var inv3 = k1, inv5 = k2;`:`var inv2 = 1 / r2, inv3 = Math.sqrt(inv2) * inv2, inv5 = 3 * inv3 * inv2;`}
        var massA = nodeMass[a], massB = nodeMass[b];
        var fieldA = a * D, fieldB = b * D, jacobianA = a * JN, jacobianB = b * JN;
        ${a(e=>`var k${e} = d${e} * inv3; localField[fieldA + ${e}] += massB * k${e}; localField[fieldB + ${e}] -= massA * k${e};`,`
        `)}
        ${o.map(([e,t],n)=>`var j${n} = d${e} * d${t} * inv5${e===t?` - inv3`:``}; localJacobian[jacobianA + ${n}] += massB * j${n}; localJacobian[jacobianB + ${n}] += massA * j${n};`).join(`
        `)}
        continue;
      }

      var skipB = nodeSkip[b], isLeafA = skipA === a + 1, isLeafB = skipB === b + 1;
      if (isLeafA && isLeafB) {
        direct(nodeStart[a], nodeEnd[a], nodeStart[b], nodeEnd[b], false);
        continue;
      }
      // Too close: open the bigger cell.
      if (!isLeafA && (isLeafB || radiusA >= radiusB)) {
        for (var c = a + 1; c < skipA; c = nodeSkip[c]) top = push(c, b, top);
      } else {
        for (var c = b + 1; c < skipB; c = nodeSkip[c]) top = push(a, c, top);
      }
    }
  }

  // Exact interaction of bodies [startA, endA) with bodies [startB, endB), both ways.
  function direct(startA, endA, startB, endB, sameCell) {
    ${n?`var r, k1; `+t.prologue(`lawValues`):``}
    for (var i = startA; i < endA; ++i) {
      ${a(e=>`var x${e} = pos[i * D + ${e}];`,` `)}
      var massI = mass[i];
      ${a(e=>`var a${e} = 0;`,` `)}
      for (var j = sameCell ? i + 1 : startB; j < endB; ++j) {
        ${a(e=>`var d${e} = pos[j * D + ${e}] - x${e};`,` `)}
        var r2 = ${a(e=>`d${e} * d${e}`,` + `)};
        if (r2 === 0) {
          // Two bodies at the same position: push them apart as if they were a unit
          // distance apart, along an axis picked from their ids (deterministic and bounded).
          var lo = order[i] < order[j] ? order[i] : order[j];
          var hi = order[i] < order[j] ? order[j] : order[i];
          var axis = (((lo * 2654435761) ^ (hi * 40503)) >>> 0) % D;
          var sign = order[i] < order[j] ? 1 : -1;
          ${a(e=>`d${e} = axis === ${e} ? sign : 0;`,` `)}
          r2 = 1;
        }
        ${n?`r = Math.sqrt(r2);
        ${r?`if (r > lawRange) continue;`:``}
        ${t.emit(e,`r`,`k1`)}
        var inv3 = k1;`:`var inv3 = 1 / (r2 * Math.sqrt(r2));`}
        var massJ = mass[j] * inv3, massII = massI * inv3;
        ${a(e=>`a${e} += massJ * d${e}; field[j * D + ${e}] -= massII * d${e};`,`
        `)}
      }
      ${a(e=>`field[i * D + ${e}] += a${e};`,` `)}
    }
  }

  // Pushes local expansions from parents to children, and from leaves to bodies.
  function pushDown() {
    for (var node = 0; node < nodeCount; ++node) {
      var offset = node * D, jacobian = node * JN, skip = nodeSkip[node];
      ${a(e=>`var c${e} = nodeCenter[offset + ${e}], g${e} = localField[offset + ${e}];`,` `)}
      ${o.map((e,t)=>`var j${t} = localJacobian[jacobian + ${t}];`).join(` `)}
      if (skip === node + 1) {
        for (var k = nodeStart[node], end = nodeEnd[node]; k < end; ++k) {
          ${a(e=>`var h${e} = pos[k * D + ${e}] - c${e};`,` `)}
          ${a(e=>`field[k * D + ${e}] += g${e} + ${c(e,`h`)};`,`
          `)}
        }
        continue;
      }
      for (var c = node + 1; c < skip; c = nodeSkip[c]) {
        var childOffset = c * D, childJacobian = c * JN;
        ${a(e=>`var h${e} = nodeCenter[childOffset + ${e}] - c${e};`,` `)}
        ${a(e=>`localField[childOffset + ${e}] += g${e} + ${c(e,`h`)};`,`
        `)}
        ${o.map((e,t)=>`localJacobian[childJacobian + ${t}] += j${t};`).join(` `)}
      }
    }
  }
};

function grow(ArrayType, array, size) {
  var bigger = new ArrayType(size);
  if (array) bigger.set(array.subarray(0, Math.min(array.length, size)));
  return bigger;
}
`}}}),ur=Q({"lib/codeGenerators/generateFireIntegrator.js"(e,t){var n=cn(),r=gn().inertiaColumn;t.exports=function(e,t){let n=i(e,t);return Function(n)},t.exports.generateFireIntegratorFunctionBody=i;function i(e,t){let i=n(e);return`
  var ALPHA_START = 0.1;
  var ALPHA_DECAY = 0.99;
  var MIN_POSITIVE_STEPS = 5;

  var alpha = ALPHA_START;
  var positiveSteps = 0;

  return function integrate(store, timeStep, adaptiveTimeStepWeight, maxVelocity) {
    var length = store.n;
    if (length === 0) return 0;
    var pos = store.pos, velocity = store.velocity, force = store.force, mass = ${r(t)};
    var pinned = store.pinned, springCount = store.springCount, springLength = store.springLength;

    var i, offset;
    var power = 0, velocityNorm = 0, forceNorm = 0;
    for (i = 0; i < length; ++i) {
      if (pinned[i]) continue;
      offset = i * ${e};
      ${i(`var f{var} = force[offset{+k}], v{var} = velocity[offset{+k}];`,{indent:6})}
      power += ${i(`f{var} * v{var}`,{join:` + `})};
      velocityNorm += ${i(`v{var} * v{var}`,{join:` + `})};
      forceNorm += ${i(`f{var} * f{var}`,{join:` + `})};
    }

    if (power > 0) {
      // Going downhill: steer velocities towards forces, and trust momentum more over time.
      var keep = 1 - alpha;
      var mix = forceNorm > 0 ? alpha * Math.sqrt(velocityNorm / forceNorm) : 0;
      for (i = 0; i < length; ++i) {
        if (pinned[i]) continue;
        offset = i * ${e};
        ${i(`velocity[offset{+k}] = keep * velocity[offset{+k}] + mix * force[offset{+k}];`,{indent:8})}
      }
      positiveSteps += 1;
      if (positiveSteps > MIN_POSITIVE_STEPS) alpha *= ALPHA_DECAY;
    } else {
      // Going uphill (we overshot): stop everything and start from rest.
      for (i = 0; i < length; ++i) {
        if (pinned[i]) continue;
        offset = i * ${e};
        ${i(`velocity[offset{+k}] = 0;`,{indent:8})}
      }
      positiveSteps = 0;
      alpha = ALPHA_START;
    }

    ${i(`var d{var} = 0, t{var} = 0;`,{indent:4})}
    var maxV = maxVelocity > 0 ? maxVelocity : 1;

    for (i = 0; i < length; ++i) {
      if (pinned[i]) continue;

      var dt = timeStep;
      if (adaptiveTimeStepWeight && springCount[i]) {
        dt = (adaptiveTimeStepWeight * springLength[i]/springCount[i]);
      }

      var coeff = dt / mass[i];
      offset = i * ${e};

      ${i(`velocity[offset{+k}] += coeff * force[offset{+k}];`,{indent:6})}
      ${i(`var u{var} = velocity[offset{+k}];`,{indent:6})}
      var v = Math.sqrt(${i(`u{var} * u{var}`,{join:` + `})});

      if (v > maxV) {
        ${i(`velocity[offset{+k}] = maxV * u{var} / v;`,{indent:8})}
      }

      ${i(`d{var} = dt * velocity[offset{+k}];`,{indent:6})}

      ${i(`pos[offset{+k}] += d{var};`,{indent:6})}

      ${i(`t{var} += Math.abs(d{var});`,{indent:6})}
    }

    return (${i(`t{var} * t{var}`,{join:` + `})})/length;
  };
`}}}),dr=Q({"lib/formulaStages.js"(e,t){var n=tr(),r=n.BUILT_IN_VALUES;t.exports.node=function(e,t,n){var r=E(e,t,n),i=r.scope(p(r,`$i`,`$o`,`any`)),a=k(n.formula,i,t),o=r.prologue();return o.push(`var $n = $store.n;`),o.push(`for (var $i = 0; $i < $n; ++$i) {`),o.push(`  var $o = $i * `+r.D+`;`),A(a.lines,o),o.push(`}`),r.stage(o,`node`,`nodes`)},t.exports.link=function(e,t,n){var r=E(e,t,n),i=r.D,a=[],o=h(r,a),s=!1,c=!1;o.r.onRead=function(){c=!0};var l=v(`$pull`);o.pull={type:`num`,code:`$pull`,write:function(e,t){return s=!0,l(e,t)}};var d=k(n.formula,r.scope(o),t);r.checkAccumulators(a);var f=r.startAtZero(a),p=n.replace===`springs`,m=s||p;(m||c)&&x(r,`pos`);var g;return m?(g=[],u(g,d.lines,i,p,f.map(function(e){return w(r,e)})),r.wrote({space:`nodes`,column:`force`,mode:`add`,via:`pull`})):(g=r.prologue(),C(r,f,g),g.push(`var $from = $springs.from, $to = $springs.to, $restLength = $springs.length, $springCoefficient = $springs.coefficient;`),c&&g.push(`var $pos = $store.pos;`),g.push(`var $defaultLength = $values.$springLength, $defaultCoefficient = $values.$springCoefficient;`),g.push(`for (var $s = $springs.n - 1; $s >= 0; --$s) {`),g.push(`  var $i = $from[$s], $j = $to[$s];`),g.push(`  var $oi = $i * `+i+`, $oj = $j * `+i+`;`),g.push(`  var $length = $restLength[$s] < 0 ? $defaultLength : $restLength[$s];`),c&&(g.push(`  `+j(i,function(e){return`var $d`+e+` = $pos[$oj + `+e+`] - $pos[$oi + `+e+`];`})),g.push(`  var $r = Math.sqrt(`+j(i,function(e){return`$d`+e+` * $d`+e},` + `)+`);`)),g.push(`  var $coefficient = $springCoefficient[$s] > 0 ? $springCoefficient[$s] : $defaultCoefficient;`),A(d.lines,g),g.push(`}`)),r.stage(g,`link`,`links`,{replace:n.replace===void 0?null:n.replace,counters:!1,startAtZero:f},function(t){p&&e.settings.adaptiveTimeStepWeight!==0&&(t.args.counters=!0,t.writes.push({space:`nodes`,column:`springCount`,mode:`add`},{space:`nodes`,column:`springLength`,mode:`add`}))})},t.exports.pair=function(e,t,n){if(n.radius===void 0)throw Error(`Pair formula `+t+` needs a radius`);var r=E(e,t,n),i=r.D,a=n.symmetric!==!1,o=[],s=g(r,o,a,!1),c=k(n.formula,r.scope(s),t),l=null;a||(l=k(n.formula,r.scope(g(r,[],!1,!0),!0),t)),r.checkAccumulators(o);var u=r.startAtZero(o);x(r,`pos`);var d=r.global(n.radius,`radius`),f=r.prologue();f.push(`var $radius = $values.$radius;`),f.push(`var $reach2 = $radius * $radius * (1 + 1e-12);`),f.push(`if (!($reach2 > 1e-290)) $reach2 = Infinity;`),C(r,u,f),f.push(`if (!($radius > 0)) return;`),f.push(`var $grid = $simulator.neighbors($radius).internals();`),f.push(`var $n = $grid.n, $cells = $grid.cells, $bucketStart = $grid.bucketStart, $sorted = $grid.sorted;`),f.push(`var $tableMask = $grid.tableMask, $offsets = $grid.offsets, $offsetCount = $grid.offsetCount;`),f.push(`var $pos = $store.pos, $force = $store.force;`),f.push(`for (var $i = 0; $i < $n; ++$i) {`),f.push(`  var $oi = $i * `+i+`;`),f.push(`  `+j(i,function(e){return`var $c`+e+` = $cells[$oi + `+e+`];`})),f.push(`  `+j(i,function(e){return`var $x`+e+` = $pos[$oi + `+e+`];`})),f.push(`  for (var $cell = 0; $cell < $offsetCount; ++$cell) {`),f.push(`    `+j(i,function(e){return`var $m`+e+` = $c`+e+` + $offsets[$cell * `+i+` + `+e+`];`})),f.push(`    var $hash = 0x165667b1;`);for(var p=0;p<i;++p)f.push(`    $hash = Math.imul($hash ^ $m`+p+`, 0x27d4eb2d); $hash ^= $hash >>> 15;`);return f.push(`    var $bucket = $hash & $tableMask;`),f.push(`    for (var $at = $bucketStart[$bucket], $end = $bucketStart[$bucket + 1]; $at < $end; ++$at) {`),f.push(`      var $j = $sorted[$at];`),f.push(`      if ($j <= $i) continue;`),f.push(`      var $oj = $j * `+i+`;`),f.push(`      // a bucket can hold bodies of other cells too`),f.push(`      if (`+j(i,function(e){return`$cells[$oj + `+e+`] !== $m`+e},` || `)+`) continue;`),f.push(`      `+j(i,function(e){return`var $d`+e+` = $x`+e+` - $pos[$oj + `+e+`];`})),f.push(`      var $r2 = `+j(i,function(e){return`$d`+e+` * $d`+e},` + `)+`;`),f.push(`      if (!($r2 <= $reach2)) continue;`),f.push(`      var $r = Math.sqrt($r2);`),f.push(`      // bodies on the same spot have no direction to push along`),f.push(`      if (!($r < $radius) || $r === 0) continue;`),f.push(`      var $push = 0;`),f.push(`      {`),A(c.lines,f,`        `),f.push(`      }`),f.push(`      var $pushI = $push;`),l&&(f.push(`      $push = 0;`),f.push(`      {`),A(l.lines,f,`        `),f.push(`      }`)),f.push(`      var $pushJ = $push;`),f.push(`      if (!$pushI && !$pushJ) continue;`),f.push(a?`      var $si = $pushI / $r, $sj = $si;`:`      var $si = $pushI / $r, $sj = $pushJ / $r;`),f.push(`      `+j(i,function(e){return`$force[$oi + `+e+`] += $si * $d`+e+`;`})),f.push(`      `+j(i,function(e){return`$force[$oj + `+e+`] -= $sj * $d`+e+`;`})),f.push(`    }`),f.push(`  }`),f.push(`}`),r.wrote({space:`nodes`,column:`force`,mode:`add`,via:`push`}),r.stage(f,`pair`,`pairs`,{radius:T(d),symmetric:a,startAtZero:u})},t.exports.sum=function(e,t,n){var r=E(e,t,n),i=r.D,a=n.over===`links`;if(n.over!==void 0&&n.over!==`nodes`&&!a)throw Error(`Sum `+t+` should be over nodes or links`);var o=n.reduce||`sum`;if(o!==`sum`&&o!==`min`&&o!==`max`)throw Error(`Sum `+t+`: reduce should be sum, min or max`);var s=a?h(r,null):p(r,`$i`,`$o`,null),c=k(n.formula,r.scope(s),t);a&&x(r,`pos`);var l=c.result;if(!l)throw Error(`Sum `+t+` should end with the expression to add up`);var u=l.type===`vec`?i:1,d=l.codes||[l.code],f=o===`sum`?`0`:o===`min`?`Infinity`:`-Infinity`,m=n.group;if(m!==void 0){if(!(a?e.springStore:e.store).has(m))throw Error(`Sum `+t+`: no `+(a?`link`:`body`)+` column named `+m);r.read({space:a?`links`:`nodes`,column:m,rows:`own`})}var g={width:u,grouped:m!==void 0,value:new Float64Array(u),groups:new Float64Array,count:0};g.value.fill(+f);var _=r.prologue();_.push(`var $result = $sums[`+JSON.stringify(t)+`];`),a&&(_.push(`var $from = $springs.from, $to = $springs.to, $restLength = $springs.length, $springCoefficient = $springs.coefficient;`),_.push(`var $pos = $store.pos;`),_.push(`var $defaultLength = $values.$springLength, $defaultCoefficient = $values.$springCoefficient;`));var v=a?`$springs.n`:`$store.n`,y=a?`$s`:`$i`,b=`  `;if(m!==void 0)_.push(`var $group = `+(a?`$springs`:`$store`)+`[`+JSON.stringify(m)+`];`),_.push(`var $count = $result.count, $max = -1, `+y+`;`),_.push(`for (;;) {`),_.push(`  var $acc = $result.resize($count);`),_.push(`  $max = -1;`),b=`    `;else for(var S=0;S<u;++S)_.push(`var $acc`+S+` = `+f+`;`);var C=[];if(C.push(`for (`+y+` = 0; `+y+` < `+v+`; ++`+y+`) {`),m!==void 0&&(C.push(`  var $g = $group[`+y+`];`),C.push(`  if (!($g >= 0)) continue;`),C.push(`  $g = Math.floor($g);`),C.push(`  if ($g >= $count) break;`),C.push(`  if ($g > $max) $max = $g;`),u>1&&C.push(`  $g *= `+u+`;`)),a?(C.push(`  var $i = $from[$s], $j = $to[$s];`),C.push(`  var $oi = $i * `+i+`, $oj = $j * `+i+`;`),C.push(`  var $length = $restLength[$s] < 0 ? $defaultLength : $restLength[$s];`),C.push(`  var $coefficient = $springCoefficient[$s] > 0 ? $springCoefficient[$s] : $defaultCoefficient;`),C.push(`  var $r = Math.sqrt(`+j(i,function(e){return`($pos[$oj + `+e+`] - $pos[$oi + `+e+`]) * ($pos[$oj + `+e+`] - $pos[$oi + `+e+`])`},` + `)+`);`)):C.push(`  var $o = $i * `+i+`;`),A(c.lines,C),d.forEach(function(e,t){var n=m===void 0?`$acc`+t:`$acc[$g + `+t+`]`;C.push(`  `+n+` = `+(o===`sum`?n+` + `+e:`Math.`+o+`(`+n+`, `+e+`)`)+`;`)}),C.push(`}`),m===void 0)for(C[0]=C[0].replace(`for (`,`for (var `),C.forEach(function(e){_.push(e)}),S=0;S<u;++S)_.push(`$result.value[`+S+`] = $acc`+S+`;`);else A(C,_,b.slice(2)),_.push(`  if (`+y+` === `+v+`) break;`),_.push(`  $count = 0;`),_.push(`  for (`+y+` = 0; `+y+` < `+v+`; ++`+y+`) if ($group[`+y+`] >= $count) $count = Math.floor($group[`+y+`]) + 1;`),_.push(`}`),_.push(`$result.count = $max + 1;`);g.resize=function(e){return g.groups.length<e*u&&(g.groups=new Float64Array(Math.max(e,2*g.count)*u)),g.count=e,g.groups.fill(+f,0,e*u),g.groups};var w=r.stage(_,`sum`,a?`links`:`nodes`,{over:a?`links`:`nodes`,reduce:o,group:m===void 0?null:m,width:u});return w.result=g,w},t.exports.gate=function(e,t,n,r){if(typeof n==`function`)return{test:n,describe:function(){return{kind:`host`}}};var i=E(e,t,{formula:``,params:r}).when(n);return{test:function(e){return i.test(e)},describe:function(){return{kind:`expression`,text:n}}}},t.exports.describeValue=T;var i=Object.create(null),a={from:!0,to:!0,length:!0,coefficient:!0},o={springCount:!0,springLength:!0},s={pos:!0,velocity:!0,force:!0},c={"=":`set`,"+=":`add`,"-=":`add`,"*=":`scale`,"/=":`scale`},l=`$prologue$`;function u(e,t,n,r,i){var a=[l,`var $from = $springs.from, $to = $springs.to, $restLength = $springs.length, $springCoefficient = $springs.coefficient;`,`var $pos = $store.pos, $force = $store.force;`,`var $defaultLength = $values.$springLength, $defaultCoefficient = $values.$springCoefficient;`];r&&a.push(`var $springCount = $store.springCount, $springLength = $store.springLength;`);var o=[`var $i = $from[$s], $j = $to[$s];`,`var $oi = $i * `+n+`, $oj = $j * `+n+`;`,`var $length = $restLength[$s] < 0 ? $defaultLength : $restLength[$s];`],s=[`var $coefficient = $springCoefficient[$s] > 0 ? $springCoefficient[$s] : $defaultCoefficient;`,`var $pull = 0;`].concat(t).concat([`var $k = $pull / $r;`,j(n,function(e){return`$force[$oi + `+e+`] += $k * $d`+e+`;`}),j(n,function(e){return`$force[$oj + `+e+`] -= $k * $d`+e+`;`})]),c=`$springCount[$i] += 1; $springLength[$i] += $r; $springCount[$j] += 1; $springLength[$j] += $r;`,u=`$s, $store, $springs, $values, $sums, $tables`,d=function(t,r){e.push(`function `+t+`(`+u+`) {`),A(a,e),e.push(`  while ($s--) {`),A(o,e,`    `),e.push(`    `+j(n,function(e){return`var $d`+e+` = $pos[$oj + `+e+`] - $pos[$oi + `+e+`];`})),e.push(`    var $r = Math.sqrt(`+j(n,function(e){return`$d`+e+` * $d`+e},` + `)+`);`),e.push(`    if ($r === 0) return $s;`),A(s,e,`    `),r&&e.push(`    `+c),e.push(`  }`),e.push(`  return -1;`),e.push(`}`)};d(`$links`,!1),r&&d(`$linksWithCounters`,!0),e.push(`// ends on the same spot: pull along a random direction`),e.push(`function $sameSpot(`+u+`, $random) {`),A(a,e),A(o,e),e.push(`  `+j(n,function(e){return`var $d`+e+` = ($random.nextDouble() - 0.5) / 50;`})),e.push(`  var $r = Math.sqrt(`+j(n,function(e){return`$d`+e+` * $d`+e},` + `)+`);`),A(s,e),r&&e.push(`  if ($values.$stats) { `+c+` }`),e.push(`}`),e.push(`return function ($store, $springs, $values, $sums, $tables, $random) {`),A(i,e),e.push(`  var $loop = `+(r?`$values.$stats ? $linksWithCounters : $links`:`$links`)+`;`),e.push(`  for (var $s = $springs.n; ($s = $loop(`+u+`)) >= 0;) $sameSpot(`+u+`, $random);`),e.push(`};`)}var d=new WeakMap;function f(e,t,n,i){var a=d.get(e);if(a||d.set(e,a=Object.create(null)),a[t])return a[t];var o={},s=null,c=-1,l=!1;return a[t]={params:[],builtIns:n,test:function(e,t){var a=e.iteration();if(t===void 0&&e===s&&a===c)return l;for(var u=t||o,d=0;d<n.length;++d)u[`$`+n[d]]=r[n[d]](e);var f=i(u);return t===void 0&&(s=e,c=a,l=f),f}}}function p(e,t,n,r){var i=Object.create(null);return e.store.names().forEach(function(a){if(!o[a]){var s=m(e,a,t,n,r?null:[],null);s&&(i[a]=s)}}),i}function m(e,t,n,r,i,a){var o=S(e.store,t),s=`$c_`+t,c,l;if(o===1)c=s+`[`+n+`]`,l={type:`num`,code:c};else if(o===e.D){c=[];for(var u=0;u<o;++u)c.push(s+`[`+r+` + `+u+`]`);l={type:`vec`,codes:c}}else return null;return l.write=i&&i.length===0?null:y(e,c,{space:`nodes`,column:t,end:a}),i&&(l.ops=i),l.column=t,l.end=a,l}function h(e,t){var n=Object.create(null);return n.r={type:`num`,code:`$r`},n.length={type:`num`,code:`$length`,builtInColumn:`length`},n.coefficient={type:`num`,code:`$coefficient`,builtInColumn:`coefficient`},t&&(n.length.ops=n.coefficient.ops=[`=`],n.length.write=b(e,`length`,`$restLength`,`$length`,`$restLength[$s] < 0 ? $defaultLength : $restLength[$s]`),n.coefficient.write=b(e,`coefficient`,`$springCoefficient`,`$coefficient`,`$springCoefficient[$s] > 0 ? $springCoefficient[$s] : $defaultCoefficient`)),e.springStore.names().forEach(function(r){if(!a[r]){if(n[r])throw Error(`Link column `+r+` has the name of a value link formulas know`);var i=`$l_`+r;n[r]={type:`num`,code:i+`[$s]`,linkColumn:r,write:t?y(e,i+`[$s]`,{space:`links`,column:r,end:null}):null}}}),_(e,n,t,!0,!1),n}function g(e,t,n,r){var i=Object.create(null);return i.r={type:`num`,code:`$r`},i.push={type:`num`,code:`$push`,write:v(`$push`)},_(e,i,t,n,r),i}function _(e,t,n,r,i){var a=i?[[`_i`,`$j`,`$oj`],[`_j`,`$i`,`$oi`]]:[[`_i`,`$i`,`$oi`],[`_j`,`$j`,`$oj`]];e.store.names().forEach(function(i){o[i]||a.forEach(function(a){var o=n&&(a[0]===`_i`||r),s=m(e,i,a[1],a[2],o?[`+=`,`-=`]:[],a[0].slice(1));if(s){if(o){var c=s.write;s.write=function(e,t){return n.indexOf(i)<0&&n.push(i),c(e,t)}}t[i+a[0]]=s}})})}function v(e){var t=Array.isArray(e)?e:[e];return function(e,n){var r=n.codes||[n.code];return t.map(function(t,n){return t+` `+e+` `+r[n]+`;`})}}function y(e,t,n){var r=v(t);return function(t,i){if(n.space===`nodes`&&n.column===`pos`)throw Error(`pos is read only in formulas: only integrate and host steps move bodies`);return e.wrote({space:n.space,column:n.column,mode:c[t],op:t,end:n.end}),r(t,i)}}function b(e,t,n,r,i){return function(a,o){return e.wrote({space:`links`,column:t,mode:c[a],op:a}),[n+`[$s] = `+o.code+`;`,r+` = `+i+`;`]}}function x(e,t){e.read({space:`nodes`,column:t,rows:`other`,end:`i`}),e.read({space:`nodes`,column:t,rows:`other`,end:`j`})}function S(e,t){return e.sizeOf(t)}function C(e,t,n){t.forEach(function(t){n.push(w(e,t))})}function w(e,t){return`$store[`+JSON.stringify(t)+`].fill(0, 0, $store.n * `+S(e.store,t)+`);`}function T(e){return typeof e==`number`?{kind:`number`,value:e}:typeof e==`string`?{kind:`expression`,text:e}:{kind:`host`}}function E(e,t,a){if(!a||typeof a.formula!=`string`)throw Error(`Formula stage `+t+" needs a `formula` string");var o=e.store,c=o.D,u=e.stepContext(),d=a.params||{},p=Object.keys(d),m={};Object.keys(a.tables||{}).forEach(function(e){m[e]=n.createTable(e,a.tables[e])});var h=e.sums();p.forEach(function(e){if(!/^[A-Za-z_]\w*$/.test(e))throw Error(`Bad parameter name `+e+` in `+t);if(o.has(e)||m[e]||h[e]||r[e]||e===`D`||e===`pi`)throw Error(`Parameter `+e+` of `+t+` has the name of a column, table, sum or built in value`)});var g=[],_=Object.create(null),v=[],y=Object.create(null),b=Object.create(null),x=Object.create(null),S=[],C={},w=null,E=[],A=[],j={D:c,store:o,springStore:e.springStore,scope:function(e,t){return{D:c,name:function(n,r){return P(e,n,r||t)}}},global:function(e,n){if(typeof e==`number`||typeof e==`function`)return S.push({key:n,read:e}),e;if(typeof e!=`string`)throw Error(n+` of `+t+` should be a number, a function or an expression`);var r=k(e,{D:c,name:N},t);if(!r.result||r.result.type!==`num`)throw Error(n+` of `+t+` should be an expression giving a number`);var i=r.lines.join(`
`)+`
return `+r.result.code+`;`;return S.push({key:n,read:Function(`$values`,i),compiled:!0}),e},when:function(n){if(typeof n!=`string`)throw Error(`when of `+t+` should be an expression or a function of the step context`);var i=[],a=[],o=k(n,{D:c,condition:!0,name:function(e){if(Object.prototype.hasOwnProperty.call(d,e))return i.indexOf(e)<0&&i.push(e),{type:`num`,code:`$values[`+JSON.stringify(e)+`]`};if(r[e])return a.indexOf(e)<0&&a.push(e),{type:`num`,code:`$values.$`+e}}},t);if(!o.result)throw Error(`when of `+t+` should end with a condition, such as step > 100`);var s=Function(`$values`,o.lines.join(`
`)+`
return `+o.result.code+`;`);if(i.length===0)return f(e,n,a,s);var l={};return{params:i,builtIns:a,test:function(e,t){t||=l;for(var n=0;n<i.length;++n){var o=d[i[n]];t[i[n]]=typeof o==`function`?o(e):o}for(n=0;n<a.length;++n)t[`$`+a[n]]=r[a[n]](e);return s(t)}}},read:function(e){D(E,e)},wrote:function(e){D(A,e)},checkAccumulators:function(e){E.forEach(function(n){if(n.space===`nodes`&&(n.column===`force`||e.indexOf(n.column)>=0))throw Error(t+` reads `+n.column+`_`+n.end+`, which it adds into; a link or pair formula sees no partial sums (read it in a later stage)`)})},startAtZero:function(e){var n=a.startAtZero||[];if(!Array.isArray(n))throw Error(`startAtZero of `+t+` should be a list of column names`);return n.forEach(function(n){if(s[n])throw Error(`startAtZero of `+t+` cannot zero `+n+`: it holds the state of bodies`);if(e.indexOf(n)<0)throw Error(`startAtZero of `+t+` names `+n+`, which the formula does not add into`)}),A.forEach(function(e){e.mode===`add`&&e.space===`nodes`&&n.indexOf(e.column)>=0&&(e.startAtZero=!0)}),n.slice()},prologue:function(){return g},stage:function(e,n,r,o,s){var c=typeof a.when==`function`?a.when:null;a.when!==void 0&&!c&&(w=j.when(a.when));var f=w?w.params:[],h=p.filter(function(e){return f.indexOf(e)<0}),_=v.concat((w?w.builtIns:[]).filter(function(e){return v.indexOf(e)<0})),S=M();Object.keys(b).forEach(function(e){S.push(`var $c_`+e+` = $store[`+JSON.stringify(e)+`];`),S.push(`if (!$c_`+e+`) throw new Error(`+JSON.stringify(t+` reads the body column `+e+`, which is gone`)+`);`)}),Object.keys(x).forEach(function(e){S.push(`var $l_`+e+` = $springs[`+JSON.stringify(e)+`];`),S.push(`if (!$l_`+e+`) throw new Error(`+JSON.stringify(t+` reads the link column `+e+`, which is gone`)+`);`)}),Object.keys(m).forEach(function(e){S.push(`var $T_`+e+` = $tables[`+JSON.stringify(e)+`];`)});var D=e.some(function(e){return e.indexOf(l)>=0}),k;if(D){var N=[];e.forEach(function(e){var t=e.indexOf(l);t<0?N.push(e):S.forEach(function(n){N.push(e.slice(0,t)+n)})}),k=N.join(`
`)}else g.unshift.apply(g,S),k=e.join(`
`);var P=i[k];P||=i[k]=D?Function(k)():Function(`$store`,`$springs`,`$values`,`$sums`,`$tables`,`$random`,`$simulator`,k);var I=c?{kind:`host`}:w?{kind:`expression`,text:a.when}:null,L=c||(w?w.params.length?function(e){return w.test(e,C)}:function(e){return w.test(e)}:null);return{run:function(e,t){(L===null||L(u))&&(F(u,C,h),P(e,t.springStore,C,t.sums(),m,t.random,t))},values:function(e){var t={},n=c?!!c(e):!w||!!w.test(e,t);F(e,t,h);var r={params:{},when:n,builtIns:{}};return p.forEach(function(e){r.params[e]=t[e]}),_.forEach(function(e){r.builtIns[e]=t[`$`+e]}),t.$radius!==void 0&&(r.radius=t.$radius),r},describe:function(){var e={shape:n,builtIn:null,space:r,when:I,formula:a.formula,reads:E.map(O),writes:A.map(O),params:p.map(function(e){var t=T(d[e]);return t.name=e,t}),builtIns:_.slice(),tables:Object.keys(m).map(function(e){return{name:e,from:m[e].from,to:m[e].to,values:m[e].values}}),sums:Object.keys(y),args:Object.assign({},o),code:k};return s&&s(e),e}}}};return j;function M(){var e=[];return Object.keys(_).forEach(function(t){e.push(`var $p_`+t+` = $values[`+JSON.stringify(t)+`];`)}),v.forEach(function(t){e.push(`var $b_`+t+` = $values.$`+t+`;`)}),Object.keys(y).forEach(function(n){e.push(`var $sum_`+n+` = $sums[`+JSON.stringify(n)+`];`),e.push(`if (!$sum_`+n+`) throw new Error(`+JSON.stringify(t+` reads the sum `+n+`, which is gone`)+`);`),h[n].grouped?e.push(`var $g_`+n+` = $sum_`+n+`.groups, $gn_`+n+` = $sum_`+n+`.count;`):e.push(`var $s_`+n+` = $sum_`+n+`.value;`)}),e}function N(e){if(Object.prototype.hasOwnProperty.call(d,e))return{type:`num`,code:`$values[`+JSON.stringify(e)+`]`};if(r[e])return v.indexOf(e)<0&&v.push(e),{type:`num`,code:`$values.$`+e}}function P(e,n,i){var a=e[n];if(a&&(r[n]||n===`D`||n===`pi`))throw Error(t+`: `+n+` is both a column and a built in value; give the column another name`);if(a)return!i&&a.onRead&&a.onRead(),a.column&&(b[a.column]=!0,i||j.read({space:`nodes`,column:a.column,rows:a.end?`other`:`own`,end:a.end})),a.linkColumn&&(x[a.linkColumn]=!0,i||j.read({space:`links`,column:a.linkColumn,rows:`own`})),a.builtInColumn&&!i&&j.read({space:`links`,column:a.builtInColumn,rows:`own`}),a;if(Object.prototype.hasOwnProperty.call(d,n))return _[n]=!0,{type:`num`,code:`$p_`+n};if(m[n])return{call:function(e){return`$T_`+n+`.value(`+e[0]+`)`}};var o=h[n];if(o){y[n]=!0;var s=o.width;if(o.grouped)return{index:function(e){var t=function(t){return`(`+e+` >= 0 && `+e+` < $gn_`+n+` ? $g_`+n+`[Math.floor(`+e+`) * `+s+` + `+t+`] : 0)`};if(s===1)return{type:`num`,code:t(0)};for(var r=[],i=0;i<s;++i)r.push(t(i));return{type:`vec`,codes:r}}};if(s===1)return{type:`num`,code:`$s_`+n+`[0]`};for(var c=[],l=0;l<s;++l)c.push(`$s_`+n+`[`+l+`]`);return{type:`vec`,codes:c}}if(r[n])return v.indexOf(n)<0&&v.push(n),{type:`num`,code:`$b_`+n}}function F(e,t,i){i||=p;for(var a=0;a<i.length;++a){var o=d[i[a]];t[i[a]]=typeof o==`function`?o(e):o}for(a=0;a<v.length;++a)t[`$`+v[a]]=r[v[a]](e);var s=n.liveSettings(e);for(t.$springLength=s.springLength,t.$springCoefficient=s.springCoefficient,t.$stats=s.adaptiveTimeStepWeight!==0,a=0;a<S.length;++a){var c=S[a];t[`$`+c.key]=typeof c.read==`number`?c.read:c.compiled?c.read(t):c.read(e)}}}function D(e,t){for(var n=JSON.stringify(t),r=0;r<e.length;++r)if(JSON.stringify(e[r])===n)return;e.push(t)}function O(e){var t={};return Object.keys(e).forEach(function(n){e[n]!==null&&e[n]!==void 0&&(t[n]=e[n])}),t}function k(e,t,r){try{return n.compile(e,t)}catch(e){throw e.message=r+`: `+e.message,e}}function A(e,t,n){n||=`  `,e.forEach(function(e){t.push(n+e)})}function j(e,t,n){for(var r=[],i=0;i<e;++i)r.push(t(i));return r.join(n===void 0?` `:n)}}}),fr=Q({"lib/describeProgram.js"(e,t){t.exports.clear=function(){return{shape:`node`,builtIn:`clear`,space:`nodes`,reads:[n(`pinned`)],writes:[i(`force`),i(`springCount`),i(`springLength`)],formula:`force = pinned != 0 ? force : 0 * force`}},t.exports.drag=function(e){return{shape:`node`,builtIn:`drag`,space:`nodes`,reads:[n(`pinned`),n(`velocity`)],writes:[a(`force`)],formula:`force -= pinned == 0 ? dragCoefficient * velocity : 0 * velocity`,builtIns:[`dragCoefficient`],args:{skipped:e.integrator===`fire`}}},t.exports.springs=function(e){var t=e.adaptiveTimeStepWeight!==0,n=[a(`force`)];return n[0].via=`pull`,t&&n.push(a(`springCount`),a(`springLength`)),{shape:`link`,builtIn:`springs`,space:`links`,reads:[r(`pos`,`i`),r(`pos`,`j`),{space:`links`,column:`length`,rows:`own`},{space:`links`,column:`coefficient`,rows:`own`}],writes:n,formula:`pull = coefficient * (r - length)`,builtIns:[`springLength`,`springCoefficient`],args:{counters:t}}},t.exports.integrate=function(e){var t=e.adaptiveTimeStepWeight!==0,r=[n(`pinned`),n(`force`),n(`velocity`),n(`pos`),n(e.inertia)];return t&&r.push(n(`springCount`),n(`springLength`)),{shape:`integrate`,builtIn:`integrate`,space:`nodes`,reads:r,writes:[i(`velocity`),i(`pos`)],builtIns:[`timeStep`,`maxVelocity`],args:{integrator:e.integrator,inertia:e.inertia,maxVelocity:e.maxVelocity,adaptiveTimeStepWeight:e.adaptiveTimeStepWeight}}},t.exports.tree=function(e,t,i,o,s){var c=i.charge(),l=i.sensitivity();return{shape:`tree`,builtIn:e,space:`tree`,reads:[n(`pos`),r(`pos`,null),r(c,null),n(l),n(`pinned`)],writes:[a(`force`)],builtIns:[`gravity`,`theta`],args:{channels:[{law:t.describe(),charge:c,sensitivity:l,centroid:i.centroid}],theta:o.theta,nbody:o.nbody,walk:s}}},t.exports.stage=o,t.exports.builtInValues=function(e,t){e.builtInNames||=o(e).builtIns;var n={};if(e.builtInNames.length===0)return n;var r=tr().BUILT_IN_VALUES;return e.builtInNames.forEach(function(e){n[e]=r[e](t)}),n},t.exports.program=function(e){var t=e.stages.map(o),n=e.dimensions,r={version:e.version,dims:n,spaces:{nodes:e.nodes,links:e.links},settings:{},columns:{nodes:s(e.store,`nodes`,t,n),links:s(e.springStore,`links`,t,n)},tables:[],sums:[],stages:t,hostSteps:[],listeners:{}},i=e.settings;Object.keys(i).forEach(function(e){var t=i[e];(typeof t==`number`||typeof t==`string`||typeof t==`boolean`)&&(r.settings[e]=t)}),t.forEach(function(e){e.tables.forEach(function(t){r.tables.push({stage:e.name,name:t.name,from:t.from,to:t.to,values:t.values})}),e.shape===`sum`&&r.sums.push({name:e.name,over:e.args.over,group:e.args.group,reduce:e.args.reduce,width:e.args.width,when:e.when}),e.shape===`host`&&r.hostSteps.push({name:e.name,when:e.when,reads:e.reads,writes:e.writes})});var a=e.listenerCounts;return Object.keys(a).forEach(function(e){a[e].length&&(r.listeners[e]=a[e].length)}),r},t.exports.plan=function(e,t,n){var r=[],i=c(e);if(t||(i=i.concat(l(e))),t&&t.checkProgram){var a=t.checkProgram(e,n)||[];Array.isArray(a)&&(a={reasons:a}),r=r.concat(a.reasons||[]),i=i.concat(a.warnings||[])}var o=e.stages.map(function(r){var a=t?t.check(r,e,n):{runs:!0,how:f(r)},o={stage:r.name,shape:r.shape,runs:a.runs};return a.runs?o.how=a.how:o.reason=a.reason,r.shape===`host`&&(o.cost=u(r,e)),(a.warnings||[]).forEach(function(e){i.push(r.name+`: `+e)}),o});return o.forEach(function(e){e.runs||r.push(e.stage+`: `+e.reason)}),{backend:t?t.name:`cpu`,runs:r.length===0,reasons:r,warnings:i,stages:o}};function n(e){return{space:`nodes`,column:e,rows:`own`}}function r(e,t){var n={space:`nodes`,column:e,rows:`other`};return t&&(n.end=t),n}function i(e){return{space:`nodes`,column:e,mode:`set`}}function a(e){return{space:`nodes`,column:e,mode:`add`}}function o(e){var t=e.describe?e.describe():{shape:`js`},n={name:e.name,shape:t.shape,builtIn:t.builtIn||null,when:e.gate?e.gate.describe():t.when||null,space:t.space||(t.shape===`js`||t.shape===`pair rules`?`none`:t.shape),reads:t.reads||[],writes:t.writes||[],formula:t.formula||null,params:t.params||[],builtIns:t.builtIns||[],tables:t.tables||[],sums:t.sums||[],args:t.args||{}};return Object.keys(t).forEach(function(e){!(e in n)&&e!==`code`&&(n[e]=t[e])}),n}function s(e,t,n,r){return e.names().map(function(i){var a=e.sizeOf(i),o=[],s=null,c=!1;n.forEach(function(e){e.writes.some(function(e){return e.space===t&&e.column===i})&&(o.push(e.name),e.builtIn?c=!0:e.shape!==`host`&&s===null&&(s=e.name))});var l={name:i,width:a===1?1:a===r?`D`:a,type:e.typeOf(i),writer:c?`engine`:s===null?`host`:`stage:`+s,writers:o};return t===`nodes`&&(i===`springCount`||i===`springLength`)&&(l.hidden=!0),l})}function c(e){var t=[];return e.stages.forEach(function(n,r){n.shape===`host`&&!n.when&&t.push(n.name+": a host step without `when` runs on the host every step"),n.shape!==`link`&&n.shape!==`pair`||n.builtIn||n.when||n.writes.forEach(function(i){if(!(i.mode!==`add`||i.startAtZero||i.space!==`nodes`||i.via)){var a=e.stages.some(function(e,t){return t!==r&&e.writes.some(function(e){return e.space===`nodes`&&e.column===i.column&&(e.mode===`set`||e.mode===`host`||e.startAtZero)})}),o=i.column+` only grows: `+n.name+` adds into it every step and nothing sets it; list it in startAtZero`;!a&&t.indexOf(o)<0&&t.push(o)}})}),t}function l(e){return e.settings.nbody===`dualtree`?e.stages.filter(function(e){var t=e.args&&e.args.walk;return t&&t.index===0&&t.charges>1}).map(function(e){return`nbody 'dualtree' does not apply to tree passes walked together (`+e.args.walk.stages.join(`, `)+`): they walk one quad tree`}):[]}function u(e,t){var n=0,r=[];e.reads.forEach(function(e){for(var i=t.columns[e.space]||[],a=0;a<i.length;++a)i[a].name===e.column&&(n+=i[a].width===`D`?t.dims:i[a].width,r.push(e.column))});var i=r.length?`reads `+r.join(`, `)+` (`+n+`·n numbers)`:`reads nothing`,a=e.writes.length?`writes `+e.writes.map(function(e){return e.column}).join(`, `):`writes nothing`;return(e.when?"on the steps where `when` holds: ":`every step: `)+i+`, `+a}var d={"built in":`built in`,tree:`tree walk with the law compiled in`,node:`generated loop over bodies`,link:`generated loop over links`,sum:`generated loop`,pair:`generated loop over grid neighbors`,"pair rules":`grid neighbors, a call per pair`,host:`JavaScript function, inline`,js:`JavaScript function`};function f(e){var t=e.args&&e.args.walk;return t&&t.charges>1?t.index===0?`one quad tree walk with `+t.charges+` charges: `+t.stages.join(`, `):`in the walk of `+t.stages[0]:e.builtIn?d[`built in`]:typeof e.how==`string`?e.how:d[e.shape]||`add-on stage (`+e.shape+`)`}}}),pr=Q({"lib/createPhysicsSimulator.js"(e,t){t.exports=function(e){var t=ar(),f=or();if(e){if(e.springCoeff!==void 0)throw Error(`springCoeff was renamed to springCoefficient`);if(e.dragCoeff!==void 0)throw Error(`dragCoeff was renamed to dragCoefficient`)}if((e=t(e,{springLength:10,springCoefficient:.8,gravity:-12,theta:.8,dragCoefficient:.9,timeStep:.5,maxVelocity:4,integrator:`euler`,nbody:`quadtree`,repulsionCharge:`mass`,repulsionSensitivity:``,inertia:`mass`,adaptiveTimeStepWeight:0,dimensions:2,debug:!1})).repulsionLaw===void 0&&(e.repulsionLaw=null),e.integrator!==`euler`&&e.integrator!==`fire`)throw Error(`Unknown integrator: `+e.integrator+". Expected `euler` or `fire`");if(e.nbody!==`quadtree`&&e.nbody!==`dualtree`)throw Error(`Unknown nbody: `+e.nbody+". Expected `quadtree` or `dualtree`");var p=e.dimensions,C=_[p];C||(C={Body:n(p,e.debug),createBounds:i(p),createDragForce:a(p),createSpringForce:o(p),integrate:s(p),createFireIntegrator:null,clearForces:c(p)},_[p]=C);var w=C.Body,P,F=sr().random(42),I=l(p),L=[];I.onResize=function(){for(var e=0;e<L.length;++e)L[e].moveTo(I,L[e].index)};var R=[],z=u(),B=[],V=[],H=null,ee=[],U=!1,W=d(e.repulsionLaw),te,ne,G=C.createBounds(I,e,F),re=C.createSpringForce(e,F),ie=C.createDragForce(e),ae,K=[],q=Object.create(null),oe=0,se=0,J=0,ce=null,le=Object.create(null),ue=it(function(){return se}),de=[],fe=-1,Y=[];me(`clear`,function(){C.clearForces(I)},null,_e(`clear`));var pe=me(`repulsion`,pt,null,function(){return et(`repulsion`,W,pe.tree)});pe.law=function(){return W},pe.tree=st(`repulsion`,pt,function(){return e.repulsionCharge},function(){return e.repulsionSensitivity||e.repulsionCharge},pe.law,`own`),me(`drag`,function(){e.integrator!==`fire`&&ie.update(I)},null,_e(`drag`)),me(`springs`,function(){re.update(z,I,e.adaptiveTimeStepWeight!==0)},null,_e(`springs`)),me(`integrate`,function(){var t=C.integrate,n=e.inertia;if(e.integrator===`fire`){if(!P||ce!==n){var r=ur();n===`mass`&&!C.createFireIntegrator&&(C.createFireIntegrator=r(p)),P=n===`mass`?C.createFireIntegrator():r(p,gt(n))(),ce=n}t=P}else n!==`mass`&&(gt(n),C.integrateBy||(C.integrateBy=Object.create(null)),t=C.integrateBy[n]||(C.integrateBy[n]=s(p,n)));oe=t(I,e.timeStep,e.adaptiveTimeStepWeight,e.maxVelocity)},null,_e(`integrate`));var X={bodies:L,store:I,springs:R,springStore:z,settings:e,stages:function(){return Y.map(function(e){return e.name})},addStage:function(e,t,n){var r=n&&n.describe;if(r!==void 0&&typeof r!=`function`){var i=r;r=function(){return i}}var a=me(e,t,n,r);n&&typeof n.values==`function`&&(a.values=n.values)},replaceStage:function(e,t){var n=dt(e);if(!n)throw Error(`No stage named `+e);var r=n.run;n.first||={run:r,describe:n.describe,law:n.law,values:n.values};var i=t===n.first.run;return n.run=t,n.describe=i?n.first.describe:ge,n.law=i?n.first.law:null,n.values=i?n.first.values:null,n.builtInNames=null,J+=1,r},removeStage:function(e){var t=ft(e);if(t<0)return!1;var n=Y[t];return n.replaced?Y.splice(t,1,n.replaced):Y.splice(t,1),n.dispose&&n.dispose(),J+=1,!0},addHostStep:function(e,t){if(!t||typeof t.run!=`function`)throw Error(`Host step `+e+` needs a run(simulator) function`);var n=t.run;me(e,function(){n(X)},t,function(){return{shape:`host`,space:`none`,reads:(t.reads||[]).map(nt),writes:(t.writes||[]).map(function(e){var t=nt(e);return t.mode=`host`,t})}})},addNodeFormula:function(e,t){he(e,O().node(X,e,t),t)},addLinkFormula:function(e,t){he(e,O().link(X,e,t),t)},addPairFormula:function(e,t){var n=t;t&&t.before===void 0&&t.after===void 0&&t.replace===void 0&&(n=dt(`springs`)?{after:`springs`}:void 0);var r=O().pair(X,e,t);if(t&&t.run!==void 0){if(typeof t.run!=`function`)throw Error(`Pair formula `+e+`: run should be a function`);r={run:t.run,describe:r.describe,values:r.values,dispose:r.dispose}}he(e,r,n)},addSum:function(e,t){if(q[e])throw Error(`Sum `+e+` is already added`);var n=tr().BUILT_IN_VALUES;if(!/^[A-Za-z_]\w*$/.test(e)||n[e]||e===`D`||e===`pi`||I.has(e))throw Error(`Sum `+e+` needs a name that is not a column or a built in value`);var r=O().sum(X,e,t);r.dispose=function(){delete q[e]},he(e,r,t),q[e]=r.result},sums:function(){return q},addRepulsion:function(e,t){if((t||={}).centroid!==void 0&&t.centroid!==`own`&&t.centroid!==`shared`)throw Error(e+`: unknown centroid `+t.centroid+". Expected `own` or `shared`");var n=ot(e,t),r=he(e,n,t);r.law=n.law,r.tree=n.tree},program:function(){return rt()},stageValues:function(e,t){var n=dt(e);if(!n)throw Error(`No stage named `+e);t||=ue;var r=n.values?n.values(t):{when:!0};if(n.gate&&(r.when=!!n.gate.test(t)),r.builtIns||=k().builtInValues(n,t),n.law){var i=n.law();i.update(t),r.law=i,r.lawValues=Object.assign({},i.values)}return r},programVersion:function(){return J+I.columnsVersion+z.columnsVersion},stepContext:function(e){return e===void 0?ue:it(function(){return e})},plan:function(e){return k().plan(rt(),e,X)},inertia:function(t){if(t===void 0)return e.inertia;if(typeof t!=`string`||!I.has(t))throw Error(`No body column named `+t+` for inertia`);if(I.sizeOf(t)!==1)throw Error(`Inertia column `+t+` should have one number per body`);return t!==e.inertia&&(e.inertia=t,J+=1,X.fire(`settings`,`inertia`,t)),X},watchListeners:function(e){at(e)},getStage:function(e){var t=dt(e);return t&&t.run},repulsionLaw:function(t){return t===void 0?W:(W=d(t),e.repulsionLaw=t,te=ne=null,J+=1,X.fire(`settings`,`repulsionLaw`,t),X)},addPairRule:function(e,t){if(!t||typeof t.rule!=`function`)throw Error(`Pair rule needs a rule(i, j, r, store) function`);if(K.some(function(t){return t.name===e}))throw Error(`Pair rule `+e+` is already added`);dt(`pairRules`)||me(`pairRules`,_t,dt(`springs`)?{after:`springs`}:void 0,function(){return{shape:`pair rules`,rules:K.map(function(e){return e.name})}}),J+=1,K.push({name:e,radius:t.radius,rule:t.rule,symmetric:t.symmetric!==!1})},removePairRule:function(e){for(var t=0;t<K.length;++t)if(K[t].name===e)return K.splice(t,1),J+=1,K.length===0&&X.removeStage(`pairRules`),!0;return!1},neighbors:function(e){return(ae||=cr()(p)).build(I,e),ae},unit:function(){var t=e.springLength;return t>b?t:b},iteration:function(e){if(e===void 0)return se;if(!(Number.isInteger(e)&&e>=0))throw Error(`Step count should be a whole number, not `+e);return se=e,X},applyEdits:function(){return rn(),U&&(U=!1,I.changed(),z.changed(),X.fire(`topology`)),X},step:function(){X.applyEdits();for(var e=0;e<Y.length;++e)Y[e].run(I,X);return se+=1,oe},addBody:function(e){if(!e)throw Error(`Body is required`);if(e.store===I)throw Error(`Body is already in this simulator`);var t=I.add();return h(e.store,e.index,I,t),I.degree[t]=0,e.moveTo(I,t),L.push(e),U=!0,e},addBodyAt:function(e){if(!e)throw Error(`Body position is required`);(function(e){for(var t=0;t<p;++t)if(!Number.isFinite(e[g(t)]))throw Error(`Expected value is not a finite number at Vector constructor (`+g(t)+`)`)})(e);var t=I.add();(function(e,t){for(var n=e*p,r=0;r<p;++r)I.pos[n+r]=t[g(r)]})(t,e);var n=w.inStore(I,t);return L.push(n),U=!0,n},removeBody:function(e){if(e&&e.store===I){var t=e.index;I.degree[t]>0&&nn(e),H||(H=l(p),H.onResize=an);var n=H.add();return h(I,t,H,n),B.push(t),L.splice(j(L,t),1),e.moveTo(H,n),ee.push(e),U=!0,L.length===0&&G.reset(),!0}},addSpring:function(e,t,n,r){if(!e||!t)throw Error(`Cannot add null spring to force simulator`);if(e.store!==I||t.store!==I)throw Error(`Spring ends should be bodies of this simulator. Use addBody() first`);typeof n!=`number`&&(n=-1);var i=z.add();z.from[i]=e.index,z.to[i]=t.index,z.length[i]=n,z.coefficient[i]=r>=0?r:-1;var a=new m(e,t,void 0,void 0,z,i);return R.push(a),I.degree[e.index]+=1,I.degree[t.index]+=1,U=!0,a},getTotalMovement:function(){return oe},removeSpring:function(e){if(e&&e.store===z)return tn(e),!0},getBestNewBodyPosition:function(e){return G.getBestNewPosition(e)},getBBox:en,getBoundingBox:en,random:F};return function(e,t,n){for(var r in e)N(e,t,r,n)}(e,X,function(e,t,n){(e===`integrator`||e===`nbody`||e===`repulsionCharge`||e===`repulsionSensitivity`||e===`adaptiveTimeStepWeight`&&t===0!=(n===0))&&(J+=1),X.fire(`settings`,e,n)}),f(X),at(X),X;function me(e,t,n,r){if(typeof t!=`function`)throw Error(`Stage `+e+` needs a function`);if(dt(e))throw Error(`Stage `+e+` is already added`);var i={name:e,run:t,describe:r,replaced:null,dispose:null,first:null,gate:null,law:null,values:null,builtInNames:null},a=n?n.when:void 0;if(a!==void 0&&!(n&&n.formulaGate)){var o=i.gate=O().gate(X,e,a,n.params),s=t;i.run=function(e,t){o.test(ue)&&s(e,t)}}J+=1;var c=Y.length,l=n?n.before:void 0,u=n?n.after:void 0,d=n?n.replace:void 0;if(d!==void 0){if((c=ft(d))<0)throw Error(`No stage named `+d);return i.replaced=Y[c],Y[c]=i,i}if(l!==void 0||u!==void 0){if((c=ft(l===void 0?u:l))<0)throw Error(`No stage named `+(l===void 0?u:l));u!==void 0&&(c+=1)}else{var f=ft(`integrate`);f>=0&&(c=f)}return Y.splice(c,0,i),i}function he(e,t,n){var r=n;n&&n.when!==void 0&&t.values&&(r={before:n.before,after:n.after,replace:n.replace,formulaGate:!0});var i=me(e,t.run,r,t.describe);return i.dispose=t.dispose||null,i.values=t.values||null,i}function ge(){return{shape:`js`}}function _e(t){return function(){return k()[t](e)}}function et(t,n,r){return k().tree(t,n,r,e,tt(r))}function tt(t){fe!==J&&ct();var n=t.group;return n?{stages:n.members.map(function(e){return e.name}),index:n.members.indexOf(t),charges:n.members.length,tree:`quadtree`}:{stages:[t.name],index:0,charges:1,tree:e.nbody}}function nt(e){return typeof e==`string`?{space:`nodes`,column:e}:{space:e.space||`nodes`,column:e.column}}function rt(){return k().program({version:X.programVersion(),dimensions:p,nodes:L.length,links:R.length,settings:e,store:I,springStore:z,stages:Y,listenerCounts:le})}function it(t){var n=Object.create(T(Object.keys(e)));return n.iteration=t,n.settings=function(){var t=new S(e);return Object.keys(e).forEach(function(e){Object.defineProperty(t,e,{get:function(e){var t=D[e];return t||=D[e]=function(){return this[x][e]}}(e),enumerable:!0})}),Object.freeze(t)}(),n.store=Object.freeze(new E(I)),Object.freeze(n)}function at(e){var t=e.on,n=e.off;e.on=function(n,r,i){return t(n,r,i),le[n]||(le[n]=[]),le[n].push(r),e},e.off=function(t,r){return n(t,r),Object.keys(le).forEach(function(e){(t===void 0||e===t)&&(le[e]=typeof r==`function`?le[e].filter(function(e){return e!==r}):[])}),e}}function ot(t,n){var r=d(n.law),i,a,o=st(t,s,c,l,function(){return r},n.centroid||`own`);return{law:o.law,tree:o,run:s,describe:function(){return et(null,r,o)}};function s(){if(I.n!==0&&!lt(o)){r.update(ue);var n=I[c()];if(!n)throw Error(t+`: no body column named `+c()+` for charges`);var s=I[l()];if(!s)throw Error(t+`: no body column named `+l()+` for sensitivity`);if(e.nbody===`dualtree`)(a||=mt(r).createDualTree(e,ht(r))).computeForces(I,n,s);else{(i||=mt(r).createQuadTree(e,F,ht(r))).options(e),i.insertBodies(I,n,s);for(var u=I.pinned,d=I.n;d--;)!u[d]&&s[d]!==0&&i.updateBodyForce(d)}}}function c(){return n.charge||e.repulsionCharge}function l(){return n.sensitivity||n.charge||e.repulsionCharge}}function st(e,t,n,r,i,a){var o={name:e,run:t,charge:n,sensitivity:r,law:i,centroid:a,group:null};return de.push(o),o}function ct(){if(fe=J,de.forEach(function(e){e.group=null}),!r.preGenerated)for(var e=[],t=0;t<=Y.length;++t){var n=Y[t],i=n&&n.tree&&n.run===n.tree.run&&!n.gate?n.tree:null;if(i)e.push(i);else{if(e.length>1){var a={members:e,laws:null,tree:null,charges:[],sensitivities:[]};e.forEach(function(e){e.group=a})}e=[]}}}function lt(e){fe!==J&&ct();var t=e.group;return t?(t.members[0]===e&&ut(t),!0):!1}function ut(t){var n=t.members,r=n.length;t.tree||=Z(t);for(var i=t.charges,a=t.sensitivities,o=0;o<r;++o){var s=n[o];t.laws[o].update(ue);var c=s.charge(),l=s.sensitivity();if(i[o]=I[c],!i[o])throw Error(s.name+`: no body column named `+c+` for charges`);if(a[o]=I[l],!a[o])throw Error(s.name+`: no body column named `+l+` for sensitivity`)}var u=t.tree;u.options(e),u.insertBodies(I,i,a);for(var d=I.pinned,f=I.n;f--;)if(!d[f]){for(o=0;o<r;++o)if(a[o][f]!==0){u.updateBodyForce(f);break}}}function Z(t){var n=t.laws=t.members.map(function(e){return e.law()}),i=t.members.map(function(e){return e.centroid}),a=p+`|`+n.map(function(e){return e.key+`#`+n.indexOf(e)}).join(`/`)+`|`+i.join(`,`);return(y[a]||(y[a]=r(p,n,{centroid:i})))(e,F,n)}function dt(e){var t=ft(e);return t<0?void 0:Y[t]}function ft(e){for(var t=0;t<Y.length;++t)if(Y[t].name===e)return t;return-1}function pt(){if(I.n!==0&&!lt(pe.tree)){W.update(ue);var t=I[e.repulsionCharge];if(!t)throw Error(`No body column named `+e.repulsionCharge+` for charges`);var n=e.repulsionSensitivity?I[e.repulsionSensitivity]:t;if(!n)throw Error(`No body column named `+e.repulsionSensitivity+` for sensitivity`);if(e.nbody===`dualtree`)(ne||=mt(W).createDualTree(e,ht(W))).computeForces(I,t,n);else{(te||=mt(W).createQuadTree(e,F,ht(W))).options(e),te.insertBodies(I,t,n);for(var r=I.pinned,i=I.n;i--;)r[i]||te.updateBodyForce(i)}}}function mt(e){var t=p+`|`+e.key,n=v[t];return n||=v[t]={createQuadTree:function(t,i,a){return n.createQuadTree=r(p,e),n.createQuadTree(t,i,a)},createDualTree:function(t,r){return n.createDualTree=lr()(p,e),n.createDualTree(t,r)}}}function ht(e){return e.isDefault?null:e}function gt(e){if(!I[e])throw Error(`No body column named `+e+` for inertia`);return e}function _t(){for(var e=K.map(function(e){return typeof e.radius==`function`?e.radius(ue):e.radius}),t=0,n=0;n<e.length;++n)e[n]>t&&(t=e[n]);if(t>0)for(var r=X.neighbors(t),i=0;i<K.length;++i)r.applyPairRule(e[i],K[i].rule,K[i].symmetric)}function en(){return rn(),G.update(),G.box}function tn(e){var t=e.index;--I.degree[z.from[t]],--I.degree[z.to[t]],V.push(t),R.splice(j(R,t),1),e.detach(),U=!0}function nn(e){for(var t=R.length-1;t>=0;--t){var n=R[t];(n.from===e||n.to===e)&&tn(n)}}function rn(){if(V.length){V.sort(A),z.removeRows(V);for(var e=M(R,V[0]);e<R.length;++e)R[e].moveTo(z,e);V.length=0}if(B.length){if(B.sort(A),z.n>0){for(var t=new Int32Array(I.n),n=0,r=0;n<I.n;++n)B[r]===n?r+=1:t[n]=n-r;for(var i=z.from,a=z.to,o=0;o<z.n;++o)i[o]=t[i[o]],a[o]=t[a[o]]}I.removeRows(B);for(var s=M(L,B[0]);s<L.length;++s)L[s].moveTo(I,s);B.length=0,H=null,ee=[]}}function an(){for(var e=0;e<ee.length;++e){var t=ee[e];t.store===H&&t.moveTo(H,t.index)}}};var n=dn(),r=fn(),i=pn(),a=mn(),o=hn(),s=gn(),c=_n(),l=un(),u=er(),d=rr(),f,p,m=ir(),h=l.copyBody,g=sn(),_={},v={},y={},b=.001,x=typeof Symbol==`function`?Symbol.for(`ngraph.forcelayout.settings`):`$settings`;function S(e){Object.defineProperty(this,x,{value:e})}var C=Object.create(null),w={iteration:!0,settings:!0,store:!0,unit:!0};function T(e){var t=e.join(`,`),n=C[t];return n||(n={unit:function(){var e=this.settings[x].springLength;return e>b?e:b}},e.forEach(function(e){w[e]||(n[e]=function(){return this.settings[x][e]})}),C[t]=Object.freeze(n),n)}function E(e){Object.defineProperty(this,x,{value:e}),this.D=e.D}Object.defineProperty(E.prototype,"n",{get:function(){return this[x].n}});var D=Object.create(null);function O(){return f||=dr()}function k(){return p||=fr()}function A(e,t){return e-t}function j(e,t){for(var n=0,r=e.length-1;n<=r;){var i=n+r>>1,a=e[i].index;if(a===t)return i;a<t?n=i+1:r=i-1}return-1}function M(e,t){for(var n=0,r=e.length;n<r;){var i=n+r>>1;e[i].index<=t?n=i+1:r=i}return n}function N(e,t,n,r){e.hasOwnProperty(n)&&typeof t[n]!=`function`&&(t[n]=Number.isFinite(e[n])?function(i){if(i!==void 0){if(!Number.isFinite(i))throw Error(`Value of `+n+` should be a valid number.`);var a=e[n];return e[n]=i,a!==i&&r(n,a,i),t}return e[n]}:function(i){if(i!==void 0){var a=e[n];return e[n]=i,a!==i&&r(n,a,i),t}return e[n]})}}}),mr=Q({"lib/createStabilityCheck.js"(e,t){t.exports=function(e,t){t||={};var n=t.window>0?t.window:100,r=t.stillness>=0?t.stillness:.002,i=t.noise>=0?t.noise:5,a=t.hold>0?t.hold:3,o=t.sample>0?t.sample:1e3,s=e.store,c=5,l,u,d,f,p,m,h,g,_,v;return y(),{update:function(){if(v.stable)return!0;var t=e.iteration();if(t-h<n)return!1;if(l&&l.length===Math.min(s.n,o)||b(),d===0)return x(`still`,t);h=t,f.copyWithin(d*u,0,(c-1)*d*u),p.copyWithin(1,0,c-1);for(var y=s.pos,w=0;w<d;++w)for(var T=l[w]*u,E=0;E<u;++E)f[w*u+E]=y[T+E];if(p[0]=t,m<c&&(m+=1),m<2)return!1;var D=C(),O=S(1);if(v.stillness=D>0?O.q95/D:0,(g=v.stillness<=r?g+1:0)>=2)return x(`still`,t);if(m===c){var k=S(c-1);if(v.noise=O.msd>0?k.msd/O.msd:1/0,(_=v.noise<i?_+1:0)>=a)return x(`noise`,t)}return!1},reset:y,state:function(){return v}};function y(){l=null,m=0,h=-1/0,_=g=0,v={stable:!1,reason:``,step:-1,stillness:NaN,noise:NaN}}function b(){var e=s.n;if(u=s.D,d=Math.min(e,o),l=new Int32Array(d),d===e)for(var t=0;t<e;++t)l[t]=t;else for(var n=e/d,r=0;r<d;++r)l[r]=Math.floor(r*n+n/2);f=new Float64Array(c*d*u),p=new Float64Array(c)}function x(e,t){return v.stable=!0,v.reason=e,v.step=t,!0}function S(e){var t=s.pinned,n=new Float64Array(u),r=0,i,a,o=e*d*u;for(i=0;i<d;++i)if(!t[l[i]]){for(a=0;a<u;++a)n[a]+=f[i*u+a]-f[o+i*u+a];r+=1}if(r===0)return{q95:0,msd:0};for(a=0;a<u;++a)n[a]/=r;w&&w.length===d||(w=new Float64Array(d));var c=0,p=0;for(i=0;i<d;++i)if(!t[l[i]]){var m=0;for(a=0;a<u;++a){var h=f[i*u+a]-f[o+i*u+a]-n[a];m+=h*h}p+=m,w[c++]=m}var g=w.subarray(0,c).sort();return{q95:Math.sqrt(g[Math.floor(.95*(c-1))]),msd:p/c}}function C(){for(var t=e.getBBox(),n=0,r=0;r<u;++r){var i=r<3?[`x`,`y`,`z`][r]:`c`+(r+1),a=t[`min_`+i],o=t[`max_`+i];o-a>n&&(n=o-a)}return n}var w}}}),hr=Q({"index.js"(e,t){t.exports=function(e,t){if(!e)throw Error(`Graph structure cannot be undefined`);var a=(t&&t.createSimulator||pr())(t);if(Array.isArray(t))throw Error(`Physics settings is expected to be an object`);var o=e.version>19?function(t){var n=e.getLinks(t);return n?1+n.size/3:1}:function(t){var n=e.getLinks(t);return n?1+n.length/3:1};t&&typeof t.nodeMass==`function`&&(o=t.nodeMass);var s=t&&typeof t.nodeCharge==`function`?t.nodeCharge:null;s&&(a.store.define(`charge`,Float64Array,1,1),a.repulsionCharge(`charge`));var c=new Map,l={},u=0,d=a.settings.springTransform||i;(function(){u=0;var t=a.store,n=a.springStore;t&&t.reserve&&e.getNodesCount&&t.reserve(e.getNodesCount()),n&&n.reserve&&e.getLinksCount&&n.reserve(e.getLinksCount()),e.forEachNode(function(e){y(e.id),u+=1}),e.forEachLink(x)})(),e.on(`changed`,v);var f=!1,p=r(a,t&&t.stable);a.on(`settings`,h),a.on(`topology`,h);var m={step:function(){return u===0?(g(!0),!0):(m.lastMove=a.step(),m.fire(`step`),m.checkStable())},checkStable:function(){var e=u===0||p.update();return g(e),e},getStability:function(){return p.state()},getNodePosition:function(e){return T(e).pos},setNodePosition:function(e){var t=T(e);t.setPosition.apply(t,Array.prototype.slice.call(arguments,1)),h()},getLinkPosition:function(e){var t=l[e];if(t)return{from:t.from.pos,to:t.to.pos}},getGraphRect:function(){return a.getBBox()},forEachBody:_,pinNode:function(e,t){var n=T(e.id);n.isPinned=!!t},isNodePinned:function(e){return T(e.id).isPinned},dispose:function(){e.off(`changed`,v),m.fire(`disposed`)},getBody:function(e){return c.get(e)},getSpring:function(t,n){var r;if(n===void 0)r=typeof t==`object`?t.id:t;else{var i=e.hasLink(t,n);if(!i)return;r=i.id}return l[r]},getForceVectorLength:function(){var e=0,t=0;return _(function(n){e+=Math.abs(n.force.x),t+=Math.abs(n.force.y)}),Math.sqrt(e*e+t*t)},simulator:a,graph:e,lastMove:0};return n(m),a.watchListeners&&a.watchListeners(m),m;function h(){p.reset(),g(u===0)}function g(e){f!==e&&(f=e,function(e){m.fire(`stable`,e)}(e))}function _(e){c.forEach(e)}function v(t){for(var n=0;n<t.length;++n){var r=t[n];r.changeType===`add`?(r.node&&y(r.node.id),r.link&&x(r.link)):r.changeType===`remove`&&(r.node&&b(r.node),r.link&&S(r.link))}u=e.getNodesCount()}function y(t){var n=c.get(t);if(!n){var r=e.getNode(t);if(!r)throw Error(`initBody() was called with unknown node id`);var i=r.position;if(!i){var o=C(r);i=a.getBestNewBodyPosition(o)}n=a.addBodyAt(i),n.id=t,c.set(t,n),w(t),function(e){return e&&(e.isPinned||e.data&&e.data.isPinned)}(r)&&(n.isPinned=!0)}}function b(e){var t=e.id,n=c.get(t);n&&(c.delete(t),a.removeBody(n))}function x(e){w(e.fromId),w(e.toId);var t=c.get(e.fromId),n=c.get(e.toId),r=a.addSpring(t,n,e.length);d(e,r),l[e.id]=r}function S(t){var n=l[t.id];if(n){var r=e.getNode(t.fromId),i=e.getNode(t.toId);r&&w(r.id),i&&w(i.id),delete l[t.id],a.removeSpring(n)}}function C(e){var t=[];return e.links&&e.links.forEach(function(n){var r=n.fromId===e.id?c.get(n.toId):c.get(n.fromId);r&&r.pos&&t.push(r)}),t}function w(e){var t=c.get(e),n=t.store.mass;if(n[t.index]=o(e),Number.isNaN(n[t.index]))throw Error(`Node mass should be a number`);if(s){var r=s(e);if(typeof r!=`number`||Number.isNaN(r))throw Error(`Node charge should be a number`);a.store.charge[t.index]=r}}function T(e){var t=c.get(e);return t||=(y(e),c.get(e))}},t.exports.simulator=pr();var n=or(),r=mr();function i(){}}})(),gr=function(e){if(e||={},`uniqueLinkId`in e&&(console.warn("ngraph.graph: Starting from version 0.14 `uniqueLinkId` is deprecated.\nUse `multigraph` option instead\n",`
`,`Note: there is also change in default behavior: From now on each graph
is considered to be not a multigraph by default (each edge is unique).`),e.multigraph=e.uniqueLinkId),e.multigraph===void 0&&(e.multigraph=!1),typeof Map!=`function`)throw Error("ngraph.graph requires `Map` to be defined. Please polyfill it before using ngraph");var t=new Map,n=new Map,r={},i=0,a=e.multigraph?function(e,t,n){var i=ni(e,t),a=r.hasOwnProperty(i);if(a||b(e,t)){a||(r[i]=0);var o=`@`+ ++r[i];i=ni(e+o,t+o)}return new ti(e,t,n,i)}:function(e,t,r){var i=ni(e,t),a=n.get(i);return a?(a.data=r,a):new ti(e,t,r,i)},o=[],s=C,c=C,l=C,u=C,d={version:20,addNode:m,addLink:function(e,t,r){l();var i=h(e)||m(e),o=h(t)||m(t),c=a(e,t,r),d=n.has(c.id);return n.set(c.id,c),ei(i,c),e!==t&&ei(o,c),s(c,d?`update`:`add`),u(),c},removeLink:function(e,t){return t!==void 0&&(e=b(e,t)),y(e)},removeNode:g,getNode:h,getNodeCount:_,getLinkCount:v,getEdgeCount:v,getLinksCount:v,getNodesCount:_,getLinks:function(e){var t=h(e);return t?t.links:null},forEachNode:E,forEachLinkedNode:function(e,t,n){var r=h(e);if(r&&r.links&&typeof t==`function`)return n?S(r.links,e,t):x(r.links,e,t)},forEachLink:function(e){if(typeof e==`function`)for(var t=n.values(),r=t.next();!r.done;){if(e(r.value))return!0;r=t.next()}},beginUpdate:l,endUpdate:u,clear:function(){l(),E(function(e){g(e.id)}),u()},hasLink:b,hasNode:h,getLink:b,getLinkById:function(e){if(e!==void 0)return n.get(e)}};return nn(d),function(){var e=d.on;d.on=function(){return d.beginUpdate=l=w,d.endUpdate=u=T,s=f,c=p,d.on=e,e.apply(d,arguments)}}(),d;function f(e,t){o.push({link:e,changeType:t})}function p(e,t){o.push({node:e,changeType:t})}function m(e,n){if(e===void 0)throw Error(`Invalid node identifier`);l();var r=h(e);return r?(r.data=n,c(r,`update`)):(r=new _r(e,n),c(r,`add`)),t.set(e,r),u(),r}function h(e){return t.get(e)}function g(e){var n=h(e);if(!n)return!1;l();var r=n.links;return r&&(r.forEach(y),n.links=null),t.delete(e),c(n,`remove`),u(),!0}function _(){return t.size}function v(){return n.size}function y(e){if(!e||!n.get(e.id))return!1;l(),n.delete(e.id);var t=h(e.fromId),r=h(e.toId);return t&&t.links.delete(e),r&&r.links.delete(e),s(e,`remove`),u(),!0}function b(e,t){if(e!==void 0&&t!==void 0)return n.get(ni(e,t))}function x(e,n,r){for(var i=e.values(),a=i.next();!a.done;){var o=a.value,s=o.fromId===n?o.toId:o.fromId;if(r(t.get(s),o))return!0;a=i.next()}}function S(e,n,r){for(var i=e.values(),a=i.next();!a.done;){var o=a.value;if(o.fromId===n&&r(t.get(o.toId),o))return!0;a=i.next()}}function C(){}function w(){i+=1}function T(){--i===0&&o.length>0&&(d.fire(`changed`,o),o.length=0)}function E(e){if(typeof e!=`function`)throw Error(`Function is expected to iterate over graph nodes. You passed `+e);for(var n=t.values(),r=n.next();!r.done;){if(e(r.value))return!0;r=n.next()}}};function _r(e,t){this.id=e,this.links=null,this.data=t}function ei(e,t){e.links?e.links.add(t):e.links=new Set([t])}function ti(e,t,n,r){this.fromId=e,this.toId=t,this.data=n,this.id=r}function ni(e,t){return e.toString()+`👉 `+t.toString()}function ri(e,t,n={}){let r=n.dimensions||2,i=n.unit||10,a=n.jitter===void 0?.1:n.jitter,o=fi(n.seed||42),s=ii(e);if(s.n===0)return`empty`;let c=oi(s,r,n.pivots||25,o),l=`pivot MDS`;if(r===2&&s.n>2){let e=li(s,o);ui(s,e)<ui(s,c)&&(c=e,l=`radial tree`)}let u=Array(r+1);for(let e=0;e<s.n;e++){u[0]=s.ids[e];for(let t=0;t<r;t++)u[t+1]=c[t][e]*i+(o()-.5)*a*i;t.setNodePosition.apply(t,u)}return l}function ii(e){let t=[];e.forEachNode(e=>{t.push(e.id)});let n=t.length,r=new Map(t.map((e,t)=>[e,t])),i=new Int32Array(n),a=[];e.forEachLink(e=>{let t=r.get(e.fromId),n=r.get(e.toId);t!==n&&(a.push(t,n),i[t]++,i[n]++)});let o=new Int32Array(n+1);for(let e=0;e<n;e++)o[e+1]=o[e]+i[e];let s=o.slice(0,n),c=new Int32Array(o[n]);for(let e=0;e<a.length;e+=2){let t=a[e],n=a[e+1];c[s[t]++]=n,c[s[n]++]=t}return{ids:t,n,offsets:o,neighbors:c,degree:i}}function ai(e,t,n,r){n.fill(-1),n[t]=0,r[0]=t;let i=0,a=1;for(;i<a;){let t=r[i++],o=n[t]+1;for(let i=e.offsets[t];i<e.offsets[t+1];i++){let t=e.neighbors[i];n[t]<0&&(n[t]=o,r[a++]=t)}}return a}function oi(e,t,n,r){let i=e.n,a=Math.min(n,i),o=new Int32Array(i),s=new Int32Array(i),c=new Float64Array(i).fill(1/0),l=[],u=0;for(let t=1;t<i;t++)e.degree[t]>e.degree[u]&&(u=t);for(let t=0;t<a;t++){ai(e,u,o,s);let t=0;for(let e=0;e<i;e++)o[e]>t&&(t=o[e]);let n=new Float64Array(i);for(let e=0;e<i;e++){let r=o[e]<0?t+1:o[e];n[e]=r*r,r<c[e]&&(c[e]=r)}l.push(n);let r=0;for(let e=1;e<i;e++)c[e]>c[r]&&(r=e);u=r}let d=new Float64Array(i),f=0,p=l.map(e=>{let t=0;for(let n=0;n<i;n++)t+=e[n],d[n]+=e[n];return f+=t,t/i});for(let e=0;e<i;e++)d[e]/=a;f/=i*a,l.forEach((e,t)=>{for(let n=0;n<i;n++)e[n]=-.5*(e[n]-d[n]-p[t]+f)});let m=new Float64Array(a*a);for(let e=0;e<a;e++)for(let t=e;t<a;t++){let n=0,r=l[e],o=l[t];for(let e=0;e<i;e++)n+=r[e]*o[e];m[e*a+t]=m[t*a+e]=n}let h=si(m,a,t,r).map(e=>{let t=new Float64Array(i);return l.forEach((n,r)=>{for(let a=0;a<i;a++)t[a]+=e[r]*n[a]}),t});return ci(e,h,r),h}function si(e,t,n,r){let i=[];for(let a=0;a<n;a++){let n=new Float64Array(t).map(()=>r()-.5);for(let r=0;r<200;r++){let r=new Float64Array(t);for(let i=0;i<t;i++){let a=0;for(let r=0;r<t;r++)a+=e[i*t+r]*n[r];r[i]=a}i.forEach(e=>{let n=0;for(let i=0;i<t;i++)n+=r[i]*e[i];for(let i=0;i<t;i++)r[i]-=n*e[i]});let a=0;for(let e=0;e<t;e++)a+=r[e]*r[e];a=Math.sqrt(a)||1;let o=0;for(let e=0;e<t;e++){let t=r[e]/a;o+=Math.abs(t-n[e]),n[e]=t}if(o<1e-9)break}i.push(n)}return i}function ci(e,t,n){let r=e.n,i=new Int32Array(r),a=new Int32Array(r),o=0,s=0;for(let c=0;c<Math.min(8,r);c++){let c=Math.floor(n()*r);ai(e,c,i,a);for(let e=0;e<r;e++){let n=i[e];if(n<=0)continue;let r=di(t,e,c);o+=r/n,s+=r*r/(n*n)}}let c=s>0?o/s:1;t.forEach(e=>{for(let t=0;t<r;t++)e[t]*=c})}function li(e,t){let n=e.n,r=new Int32Array(n),i=new Int32Array(n);ai(e,0,r,i);let a=0;for(let e=0;e<n;e++)r[e]>r[a]&&(a=e);ai(e,a,r,i);let o=0;for(let e=0;e<n;e++)r[e]>r[o]&&(o=e);let s=r[o]>>1,c=o;for(;r[c]>s;)for(let t=e.offsets[c];t<e.offsets[c+1];t++){let n=e.neighbors[t];if(r[n]===r[c]-1){c=n;break}}let l=ai(e,c,r,i),u=new Int32Array(n).fill(-1);for(let t=0;t<l;t++){let n=i[t];for(let t=e.offsets[n];t<e.offsets[n+1];t++){let i=e.neighbors[t];r[i]===r[n]+1&&u[i]<0&&(u[i]=n)}}let d=new Float64Array(n).fill(1);for(let e=l-1;e>0;e--)d[u[i[e]]]+=d[i[e]];let f=new Float64Array(n),p=new Float64Array(n),m=new Float64Array(n),h=new Float64Array(n);p[c]=2*Math.PI;for(let t=0;t<l;t++){let n=i[t],a=f[n]+p[n]/2;m[n]=r[n]*Math.cos(a),h[n]=r[n]*Math.sin(a);let o=f[n];for(let t=e.offsets[n];t<e.offsets[n+1];t++){let r=e.neighbors[t];u[r]===n&&(f[r]=o,p[r]=p[n]*d[r]/(d[n]-1),o+=p[r])}}let g=0;for(let e=0;e<n;e++)r[e]>g&&(g=r[e]);for(let e=0;e<n;e++)r[e]>=0||(m[e]=(t()-.5)*2*g,h[e]=(t()-.5)*2*g);return[m,h]}function ui(e,t){let n=e.n,r=new Int32Array(n),i=new Int32Array(n),a=fi(3),o=[];for(let t=0;t<Math.min(12,n);t++){let t=Math.floor(a()*n);ai(e,t,r,i);for(let e=0;e<n;e++)r[e]>0&&o.push(t,e,r[e])}let s=0,c=0;for(let e=0;e<o.length;e+=3){let n=di(t,o[e],o[e+1]),r=o[e+2];s+=n/r,c+=n*n/(r*r)}let l=c>0?s/c:1,u=0;for(let e=0;e<o.length;e+=3){let n=l*di(t,o[e],o[e+1]),r=o[e+2];u+=(n-r)*(n-r)/(r*r)}return u/Math.max(1,o.length/3)}function di(e,t,n){let r=0;for(let i=0;i<e.length;i++){let a=e[i][t]-e[i][n];r+=a*a}return Math.sqrt(r)}function fi(e){let t=e>>>0;return function(){t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}}function pi(e){let t=e.getExtension(`ANGLE_instanced_arrays`),n=e.getExtension(`OES_texture_float`),r=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS)>0,i=[];if(t||i.push(`ANGLE_instanced_arrays`),n||i.push(`OES_texture_float`),r||i.push(`textures in vertex shaders`),i.length)throw Error(`This browser's WebGL lacks `+i.join(`, `)+`, which the view needs`);return e.getExtension(`OES_standard_derivatives`),{instancing:t,maxTextureSize:e.getParameter(e.MAX_TEXTURE_SIZE)}}function mi(e,t,n,r,i){let a=hi(e,e.VERTEX_SHADER,t),o=hi(e,e.FRAGMENT_SHADER,n),s=e.createProgram();if(e.attachShader(s,a),e.attachShader(s,o),r.forEach((t,n)=>e.bindAttribLocation(s,n,t)),e.linkProgram(s),e.deleteShader(a),e.deleteShader(o),!e.getProgramParameter(s,e.LINK_STATUS)){let t=e.getProgramInfoLog(s);throw e.deleteProgram(s),Error(`Linking a view program failed: `+t)}let c={};r.forEach((e,t)=>{c[e]=t});let l={};return i.forEach(t=>{l[t]=e.getUniformLocation(s,t)}),{program:s,attributes:c,uniforms:l}}function hi(e,t,n){let r=e.createShader(t);if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS)){let t=e.getShaderInfoLog(r);throw e.deleteShader(r),Error(`Compiling a view shader failed: `+t)}return r}function gi(e,t){let n=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,n),e.bufferData(e.ARRAY_BUFFER,t,e.STATIC_DRAW),n}function _i(e,t,n){e.bindBuffer(e.ARRAY_BUFFER,t),e.bufferData(e.ARRAY_BUFFER,n,e.STATIC_DRAW)}function ea(e,t,n){let r=e.createTexture();return e.bindTexture(e.TEXTURE_2D,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,t,n,0,e.RGBA,e.FLOAT,null),r}function ta(e,t,n,r,i,a,o,s){e.bindBuffer(e.ARRAY_BUFFER,r),e.enableVertexAttribArray(n),e.vertexAttribPointer(n,i,a,o,0,0),t.vertexAttribDivisorANGLE(n,s)}function na(e,t,n){t.vertexAttribDivisorANGLE(n,0),e.disableVertexAttribArray(n)}var ra={disc:0,pill:0,box:1,rect:2,ellipse:3,diamond:4,hexagon:5,triangle:6},ia={circle:`disc`,square:`rect`,rectangle:`rect`,rhombus:`diamond`},aa=[`disc`,`box`,`rect`,`ellipse`,`diamond`,`hexagon`,`triangle`];function oa(e,t){let n=typeof e==`string`?ia[e]||e:``;return Object.prototype.hasOwnProperty.call(ra,n)?n===`disc`&&t?ra.ellipse:n===`ellipse`&&!t?ra.disc:ra[n]:t?ra.box:ra.disc}function sa(e,t,n,r,i,a=0){if(e<=ra.rect){let e=Math.abs(t)-r+a,o=Math.abs(n)-i+a;return Math.hypot(Math.max(e,0),Math.max(o,0))+Math.min(Math.max(e,o),0)-a}if(e===ra.ellipse){let e=Math.hypot(t/r,n/i),a=Math.hypot(t/(r*r),n/(i*i));return a>0?e*(e-1)/a:-Math.min(r,i)}let o=Math.abs(t),s=Math.abs(n),c,l;return e===ra.diamond?(c=ca(o,s,r,0,0,i),l=la(o,s,r,0,0,i)>0):e===ra.hexagon?(c=Math.min(ca(o,s,r,0,.5*r,i),ca(o,s,.5*r,i,0,i)),l=s<i&&la(o,s,r,0,.5*r,i)>0):(c=Math.min(ca(o,n,r,-i,0,i),ca(o,n,0,-i,r,-i)),l=n>-i&&la(o,n,r,-i,0,i)>0),l?-c:c}function ca(e,t,n,r,i,a){let o=i-n,s=a-r,c=e-n,l=t-r,u=Math.min(Math.max((c*o+l*s)/(o*o+s*s),0),1);return Math.hypot(c-o*u,l-s*u)}function la(e,t,n,r,i,a){return(i-n)*(t-r)-(a-r)*(e-n)}var ua=[[1,1,0],[1,1,0],[1,1,0],[.85,.7,0],[.7,.5,0],[.8,.75,0],[.55,.5,-.2]];function da(e){return ua[e]||ua[0]}var fa=`
  float toSegment(vec2 p, vec2 a, vec2 b) {
    vec2 e = b - a, w = p - a;
    return length(w - e * clamp(dot(w, e) / dot(e, e), 0.0, 1.0));
  }
  float sideOf(vec2 p, vec2 a, vec2 b) {
    vec2 e = b - a, w = p - a;
    return e.x * w.y - e.y * w.x;
  }
  float shapeDistance(float kind, vec2 point, vec3 shape) {
    vec2 h = shape.xy;
    if (kind < 2.5) {
      // A box with round corners. A disc is one: as wide as high, its corners half its side
      vec2 q = abs(point) - h + shape.z;
      return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - shape.z;
    }
    if (kind < 3.5) {
      float k0 = length(point / h);
      float k1 = length(point / (h * h));
      return k1 > 0.0 ? k0 * (k0 - 1.0) / k1 : -min(h.x, h.y);
    }
    vec2 p = abs(point);
    float d;
    bool inside;
    if (kind < 4.5) {
      d = toSegment(p, vec2(h.x, 0.0), vec2(0.0, h.y));
      inside = sideOf(p, vec2(h.x, 0.0), vec2(0.0, h.y)) > 0.0;
    } else if (kind < 5.5) {
      vec2 a = vec2(h.x, 0.0), b = vec2(0.5 * h.x, h.y);
      d = min(toSegment(p, a, b), toSegment(p, b, vec2(0.0, h.y)));
      inside = p.y < h.y && sideOf(p, a, b) > 0.0;
    } else {
      p.y = point.y;
      vec2 a = vec2(h.x, -h.y), b = vec2(0.0, h.y);
      d = min(toSegment(p, a, b), toSegment(p, vec2(0.0, -h.y), a));
      inside = p.y > -h.y && sideOf(p, a, b) > 0.0;
    }
    return inside ? -d : d;
  }
`,pa={none:0,to:1,from:2,both:3},ma=.75;function ha(e){return e===!0?pa.to:typeof e==`string`&&Object.prototype.hasOwnProperty.call(pa,e)?pa[e]:0}function ga(e){if(typeof e==`function`)return t=>ha(e(t));let t=ha(e);return t?()=>t:null}var _a=9,eo=`
  // A row per node, as the positions: its width, its height (0: a dot), its shape and its room
  uniform highp sampler2D outlines;
  uniform float width;
  // The length of a head, in pixels
  uniform float head;
  // -1 when the view mirrors the scene
  uniform float upright;
  attribute vec2 ends;
  attribute float arrow;
  ${fa}
  
  float borderAlong(float kind, vec2 toward, vec3 shape) {
    float near = 0.0, far = length(shape.xy);
    if (min(shape.x, shape.y) <= 0.0) return 0.0;
    for (int i = 0; i < 16; i++) {
      float middle = 0.5 * (near + far);
      if (shapeDistance(kind, toward * middle, shape) < 0.0) near = middle;
      else far = middle;
    }
    return 0.5 * (near + far);
  }

  // How far from its middle the node of \`row\` reaches towards \`toward\` (a direction in the
  // plane the node lies in), in scene units
  float reachOf(float row, vec4 position, vec2 toward) {
    float y = floor(row / positionsSize.x);
    float x = row - y * positionsSize.x;
    vec4 outline = texture2D(outlines, vec2((x + 0.5) / positionsSize.x, (y + 0.5) / positionsSize.y));
    vec4 center = modelViewProjection * vec4(position.xyz, 1.0);
    vec2 sides = sidesOf(outline.xy, position.w, outline.w, pixelsPerUnit(center.w));
    return borderAlong(outline.z, vec2(toward.x, toward.y * upright), vec3(0.5 * sides, cornerOf(outline.z, sides)));
  }
  bool linkEnds(vec4 from, vec4 to, out vec4 clip0, out vec4 clip1, out vec2 screen0, out vec2 screen1, out vec2 heads) {
    vec3 start = from.xyz, end = to.xyz;
    heads = vec2(0.0);
    bool atFrom = arrow > 1.5, atTo = arrow > 0.5 && (arrow < 1.5 || arrow > 2.5);
    if (atFrom || atTo) {
      vec3 line = end - start;
      float length3 = length(line);
      // The link as it runs in the plane the nodes lie in: it leaves a node where it crosses the
      // node's border there. A link that leans into the depth is under the node for longer, and
      // one that runs straight into it is under its nodes all the way
      vec2 run = vec2(dot(line, sideOf()), dot(line, topOf()));
      float inPlane = length(run);
      if (length3 <= 0.0 || inPlane <= 1e-6 * length3) return false;
      vec2 toward = run / inPlane;
      float cut0 = reachOf(ends.x, from, toward) / inPlane;
      float cut1 = reachOf(ends.y, to, -toward) / inPlane;
      if (cut0 + cut1 >= 1.0) return false;
      start += line * cut0;
      end -= line * cut1;
    }
    clip0 = modelViewProjection * vec4(start, 1.0);
    clip1 = modelViewProjection * vec4(end, 1.0);
    screen0 = resolution * (0.5 * clip0.xy / clip0.w + 0.5);
    screen1 = resolution * (0.5 * clip1.xy / clip1.w + 0.5);
    if (atFrom || atTo) {
      float size = min(head, 0.5 * length(screen1 - screen0));
      if (${ma.toFixed(4)} * size > width + 0.5) heads = vec2(atFrom ? size : 0.0, atTo ? size : 0.0);
    }
    return true;
  }
`,to=`
  uniform highp sampler2D positions;
  uniform vec2 positionsSize;
  vec4 positionOf(float row) {
    float y = floor(row / positionsSize.x);
    float x = row - y * positionsSize.x;
    return texture2D(positions, vec2((x + 0.5) / positionsSize.x, (y + 0.5) / positionsSize.y));
  }
  // 1.0 when flags has the bit (a power of two)
  float hasFlag(float flags, float bit) {
    return mod(floor(flags / bit + 0.5 / bit), 2.0);
  }
  // Hovered, dragged or focused
  float isPointed(float flags) {
    return max(hasFlag(flags, 1.0), max(hasFlag(flags, 4.0), hasFlag(flags, 8.0)));
  }
  // Out of view: the instance draws nothing
  const vec4 NOWHERE = vec4(0.0, 0.0, 2.0, 1.0);
`,no=`
  uniform vec3 fog;
  float fogOf(float w) {
    if (fog.z >= 1.0) return 1.0;
    return mix(1.0, fog.z, clamp((w - fog.x) / max(fog.y - fog.x, 1e-6), 0.0, 1.0));
  }
`,ro=`
  // 1 when the drawing has depth
  uniform float facing;
  // The plane's two axes in the scene: the screen's right and top, or the layout's x and y
  vec3 sideOf() {
    return facing > 0.5 ? normalize(vec3(modelViewProjection[0][0], modelViewProjection[1][0], modelViewProjection[2][0])) : vec3(1.0, 0.0, 0.0);
  }
  vec3 topOf() {
    return facing > 0.5 ? normalize(vec3(modelViewProjection[0][1], modelViewProjection[1][1], modelViewProjection[2][1])) : vec3(0.0, 1.0, 0.0);
  }
  // The point of the scene that is \`local\` from a node's \`middle\`, in the node's plane
  vec3 inNodePlane(vec3 middle, vec2 local) {
    return middle + sideOf() * local.x + topOf() * local.y;
  }
`;function io(e,t){return!t&&e[0]*e[5]-e[4]*e[1]<0?-1:1}var ao=`
  ${ro}
  // Sizes of flagged nodes: x scales the node, y is the smallest diameter in pixels
  uniform vec2 pointedSize;
  uniform vec2 selectedSize;
  // Smallest diameter, in pixels, of the smallest node (0: none); bigger nodes keep their order:
  // a node size/baseSize times as big is at least sqrt of that times minSize wide
  uniform float minSize;
  uniform float baseSize;
  // How round a box's corners are: their radius as a share of the box's shorter side
  uniform float corner;
  // Pixels per unit of the scene at clip depth w
  float pixelsPerUnit(float w) {
    return 0.5 * resolution.y * length(vec3(modelViewProjection[0][1], modelViewProjection[1][1], modelViewProjection[2][1])) / max(w, 1e-6);
  }
  // Width and height, in scene units, of a node with \`shape\` (a dot: its diameter and 0; a node
  // with sides: its width and height), \`flags\` and \`room\`, where a unit is \`scale\` pixels
  vec2 sidesOf(vec2 shape, float flags, float room, float scale) {
    bool box = shape.y > 0.0;
    vec2 sides = box ? shape : vec2(shape.x);
    // Every node is at least minSize pixels wide, so a node's color shows at any zoom (a disc
    // wider by the square root of its size; a box at least that on each side)
    if (minSize > 0.0) sides = max(sides, vec2(minSize * (box ? 1.0 : sqrt(max(shape.x / baseSize, 1.0))) / scale));
    // ...but a disc is no wider than its room, where nodes crowd (highlighted nodes keep their size)
    if (room > 0.0 && flags == 0.0 && !box) sides = min(sides, vec2(room));
    if (flags > 0.0) {
      // A flagged disc grows. A box doesn't: its size is the one the layout made room for
      if (hasFlag(flags, 2.0) > 0.5) sides = max(box ? sides : sides * selectedSize.x, vec2(selectedSize.y / scale));
      if (isPointed(flags) > 0.5) sides = max(box ? sides : sides * pointedSize.x, vec2(pointedSize.y / scale));
    }
    return sides;
  }
  // The radius of the corners: a disc's are half its side, a box's are set by the view, the
  // others have none
  float cornerOf(float kind, vec2 sides) {
    return (kind < 0.5 ? 0.5 : kind < 1.5 ? clamp(corner, 0.0, 0.5) : 0.0) * min(sides.x, sides.y);
  }
`,oo=`
  precision highp float;
  uniform mat4 modelViewProjection;
  uniform vec2 resolution;
  uniform float pass;
  // Colors of flagged nodes; alpha 0 keeps the node's own color
  uniform vec4 pointedColor;
  uniform vec4 selectedColor;
  // Rings around pointed and selected nodes (alpha 0: none), the halo between a node and its ring
  // (the background's color, so the ring reads on any node color), and in pixels the halo's and
  // the ring's widths
  uniform vec4 pointedRing;
  uniform vec4 selectedRing;
  // The ring of a focused node (the keyboard's place, a node search went to); alpha 0: pointedRing
  uniform vec4 focusedRing;
  uniform vec4 ringHalo;
  uniform vec2 ringSize;
  // Alpha of nodes that are neither selected, next to a selected node, nor pointed at, while
  // something is selected (1 otherwise)
  uniform float dimAlpha;
  ${no}
  ${to}
  ${ao}
  attribute vec2 point; // corner of the quad, per vertex
  attribute float row;  // per node
  // A dot: its diameter and 0. A node with sides: its width and height. In scene units
  attribute vec2 shape;
  // The outline drawn in that room (KINDS of shapes.js)
  attribute float kind;
  // Widest diameter a disc's neighbourhood leaves it, in scene units (0: no cap; see room.js)
  attribute float room;
  attribute vec4 color; // 0xRRGGBBAA as four bytes

  varying vec4 vColor;
  // In scene units: the fragment's place from the node's middle, and the node's half width, half
  // height and the radius of its corners
  varying vec2 vPoint;
  varying vec3 vShape;
  varying float vKind;
  // Scene units from the node's border to where its halo ends and to where its ring ends (both 0
  // for nodes without a ring)
  varying vec2 vRadii;
  varying vec4 vRing;
  varying vec4 vHalo;
  void main() {
    vec4 position = positionOf(row);
    float flags = position.w;
    if (hasFlag(flags, 128.0) != pass) {
      gl_Position = NOWHERE;
      return;
    }
    vec4 c = color.abgr;
    vec4 ring = vec4(0.0);
    float scale = 1.0;
    if (flags > 0.0 || minSize > 0.0) {
      vec4 center = modelViewProjection * vec4(position.xyz, 1.0);
      scale = pixelsPerUnit(center.w);
    }
    vec2 sides = sidesOf(shape, flags, room, scale);
    if (flags > 0.0) {
      float pointed = isPointed(flags);
      float selected = hasFlag(flags, 2.0);
      if (selected > 0.5 && selectedColor.a > 0.0) c = selectedColor;
      if (pointed > 0.5 && pointedColor.a > 0.0) c = pointedColor;
      if (pointed + selected + hasFlag(flags, 16.0) < 0.5) c.a *= dimAlpha;
      // A pointer on the node wins, then focus, then selection
      float pointer = max(hasFlag(flags, 1.0), hasFlag(flags, 4.0));
      float focused = hasFlag(flags, 8.0);
      ring = pointer > 0.5 && pointedRing.a > 0.0 ? pointedRing
        : focused > 0.5 && focusedRing.a > 0.0 ? focusedRing
        : pointed > 0.5 && pointedRing.a > 0.0 ? pointedRing
        : selected > 0.5 ? selectedRing : vec4(0.0);
    } else {
      c.a *= dimAlpha;
    }
    vec2 quad = sides;
    vRadii = vec2(0.0);
    if (ring.a > 0.0) {
      // The quad grows by the halo and the ring, which keep their width in pixels at any zoom
      vRadii = vec2(ringSize.x, ringSize.x + ringSize.y) / scale;
      quad = sides + 2.0 * vRadii.y;
    }
    gl_Position = modelViewProjection * vec4(inNodePlane(position.xyz, point * quad), 1.0);
    if (flags == 0.0) c.a *= fogOf(gl_Position.w);
    vColor = c;
    vRing = ring;
    vHalo = vec4(ringHalo.rgb, ringHalo.a * c.a);
    vPoint = point * quad;
    vShape = vec3(0.5 * sides, cornerOf(kind, sides));
    vKind = kind;
  }`,so=`
  #extension GL_OES_standard_derivatives : enable
  precision highp float;
  // 0: the whole node; 1: only its solid inside; 2: only its smoothed edge
  uniform float part;
  // -1 when the view mirrors the scene: a triangle points up on the screen
  uniform float upright;
  varying vec4 vColor;
  varying vec2 vPoint;
  varying vec3 vShape;
  varying float vKind;
  varying vec2 vRadii;
  varying vec4 vRing;
  varying vec4 vHalo;
  ${fa}
  void main() {
    // The distance to the border of the node's shape, below 0 inside it
    float dist = shapeDistance(vKind, vec2(vPoint.x, vPoint.y * upright), vShape);
  #ifdef GL_OES_standard_derivatives
    // one pixel, in scene units
    float pixel = max(fwidth(dist), 1e-12);
    float coverage = clamp((vRadii.y - dist) / pixel + 0.5, 0.0, 1.0);
    if (coverage <= 0.0 || (part == 1.0 && coverage < 1.0) || (part == 2.0 && coverage >= 1.0)) {discard;}
    vec4 c = vColor;
    if (vRing.a > 0.0) {
      // node, then halo, then ring, each border smoothed over a pixel
      c = mix(c, vHalo, clamp(dist / pixel + 0.5, 0.0, 1.0));
      c = mix(c, vRing, clamp((dist - vRadii.x) / pixel + 0.5, 0.0, 1.0));
    }
    gl_FragColor = vec4(c.rgb, c.a * coverage);
  #else
    if (dist >= vRadii.y) {discard;}
    vec4 c = vColor;
    if (vRing.a > 0.0) c = dist < 0.0 ? vColor : dist < vRadii.x ? vHalo : vRing;
    gl_FragColor = c;
  #endif
  }`,co=`
  precision highp float;
  uniform mat4 modelViewProjection;
  uniform vec2 resolution;
  uniform float pass;
  // Alpha (at least) of links that touch a selected or pointed-at node, and their color (alpha 0:
  // they keep their own)
  uniform float litAlpha;
  uniform vec4 litColor;
  uniform float dimAlpha;
  ${no}
  ${to}
  attribute vec2 point; // corner of the quad, per vertex
  attribute vec4 color;
  varying vec4 vColor;
  // Whether the link is drawn in this pass
  bool inPass(vec4 from, vec4 to) {
    return max(hasFlag(from.w, 128.0), hasFlag(to.w, 128.0)) == pass;
  }
  // The link's color at clip depth w
  vec4 linkColor(vec4 from, vec4 to, float w) {
    vec4 c = color.abgr;
    float lit = max(max(isPointed(from.w), hasFlag(from.w, 2.0)), max(isPointed(to.w), hasFlag(to.w, 2.0)));
    if (lit > 0.5) {
      if (litColor.a > 0.0) c.rgb = litColor.rgb;
      c.a = max(c.a, litAlpha);
    } else c.a *= dimAlpha * fogOf(w);
    return c;
  }
  // A corner of the line from screen0 to screen1 (pixels), half a pixel wider than \`wide\` on each
  // side for its smoothed sides. \`across\`: how far the corner is from the middle of the line
  vec4 lineCorner(vec4 clip0, vec4 clip1, vec2 screen0, vec2 screen1, float wide, out float across) {
    vec2 xBasis = normalize(screen1 - screen0);
    vec2 yBasis = vec2(-xBasis.y, xBasis.x);
    across = (wide + 1.0) * point.x;
    vec2 pt = mix(screen0, screen1, point.y) + across * yBasis;
    vec4 clip = mix(clip0, clip1, point.y);
    return vec4(clip.w * (2.0 * pt / resolution - 1.0), clip.z, clip.w);
  }
`,lo=`
  ${co}
  uniform float width;
  attribute vec2 ends;  // rows of the two nodes, per edge
  varying float vAcross; // distance from the middle of the line, in pixels
  void main() {
    vec4 from = positionOf(ends.x);
    vec4 to = positionOf(ends.y);
    if (!inPass(from, to)) {
      gl_Position = NOWHERE;
      return;
    }
    vec4 clip0 = modelViewProjection * vec4(from.xyz, 1.0);
    vec4 clip1 = modelViewProjection * vec4(to.xyz, 1.0);
    vec2 screen0 = resolution * (0.5 * clip0.xy/clip0.w + 0.5);
    vec2 screen1 = resolution * (0.5 * clip1.xy/clip1.w + 0.5);
    gl_Position = lineCorner(clip0, clip1, screen0, screen1, width, vAcross);
    vColor = linkColor(from, to, gl_Position.w);
  }`,uo=`
  ${co}
  ${ao}
  ${eo}
  varying float vAcross;
  void main() {
    vec4 from = positionOf(ends.x);
    vec4 to = positionOf(ends.y);
    vec4 clip0, clip1;
    vec2 screen0, screen1, heads;
    if (!inPass(from, to) || !linkEnds(from, to, clip0, clip1, screen0, screen1, heads)) {
      gl_Position = NOWHERE;
      return;
    }
    vec2 along = normalize(screen1 - screen0);
    gl_Position = lineCorner(clip0, clip1, screen0 + along * heads.x, screen1 - along * heads.y, width, vAcross);
    vColor = linkColor(from, to, gl_Position.w);
  }`,fo=`
  ${co}
  ${ao}
  ${eo}
  uniform float tip;
  // In pixels: how far the fragment is from the head's base (toward the tip) and from its middle
  // line, and the head's length and width
  varying vec2 vAt;
  varying vec2 vSize;
  void main() {
    vec4 from = positionOf(ends.x);
    vec4 to = positionOf(ends.y);
    vec4 clip0, clip1;
    vec2 screen0, screen1, heads;
    if (!inPass(from, to) || !linkEnds(from, to, clip0, clip1, screen0, screen1, heads)) {
      gl_Position = NOWHERE;
      return;
    }
    float size = tip > 0.5 ? heads.y : heads.x;
    if (size <= 0.0) {
      gl_Position = NOWHERE;
      return;
    }
    vec2 toward = normalize(screen1 - screen0) * (tip > 0.5 ? 1.0 : -1.0);
    vec2 at = tip > 0.5 ? screen1 : screen0;
    vec4 clip = tip > 0.5 ? clip1 : clip0;
    vSize = vec2(size, ${ma.toFixed(4)} * size);
    vAt = vec2(mix(-1.0, size, point.y), (vSize.y + 2.0) * point.x);
    vec2 pt = at - toward * (size - vAt.x) + vec2(-toward.y, toward.x) * vAt.y;
    gl_Position = vec4(clip.w * (2.0 * pt / resolution - 1.0), clip.z, clip.w);
    vColor = linkColor(from, to, clip.w);
  }`,po=`
  precision highp float;
  uniform float width;
  varying vec4 vColor;
  varying vec2 vAt;
  varying vec2 vSize;
  void main() {
    float halfWidth = 0.5 * vSize.y;
    // The distance to the head's slanted sides, below 0 inside it
    float side = (abs(vAt.y) * vSize.x + vAt.x * halfWidth - vSize.x * halfWidth) / length(vec2(vSize.x, halfWidth));
    // The line ends where the head begins: no smoothing where the two meet, so they neither
    // overlap nor part; the base is smoothed beside the line
    float base = abs(vAt.y) <= 0.5 * width ? step(0.0, vAt.x) : clamp(vAt.x + 0.5, 0.0, 1.0);
    gl_FragColor = vec4(vColor.rgb, vColor.a * clamp(0.5 - side, 0.0, 1.0) * base);
  }`,mo=`
  precision highp float;
  uniform float width;
  varying vec4 vColor;
  varying float vAcross;
  void main() {
    // the part of this pixel (one unit wide, centered here) that the line covers
    float coverage = clamp(0.5 * width + 0.5 - abs(vAcross), 0.0, 1.0);
    gl_FragColor = vec4(vColor.rgb, vColor.a * coverage);
  }`,ho=[`modelViewProjection`,`positions`,`positionsSize`],go=new Float32Array([-.5,-.5,-.5,.5,.5,.5,.5,.5,.5,-.5,-.5,-.5]),_o=new Float32Array([-.5,0,-.5,1,.5,1,-.5,0,.5,1,.5,0]);function es(e,t){let n=mi(e,oo,so,[`point`,`row`,`shape`,`kind`,`color`,`room`],ho.concat([`part`,`pass`,`resolution`,`corner`,`upright`,`facing`,`pointedColor`,`pointedSize`,`selectedColor`,`selectedSize`,`dimAlpha`,`minSize`,`baseSize`,`fog`,`pointedRing`,`selectedRing`,`focusedRing`,`ringHalo`,`ringSize`])),r=gi(e,go),i=n.attributes,a=n.uniforms;return{draw(o,s,c,l,u,d){o.count&&(e.useProgram(n.program),as(e,a,s,c),e.uniform1f(a.pass,d),e.uniform2f(a.resolution,l.width,l.height),e.uniform4fv(a.pointedColor,u.pointedColor),e.uniform2fv(a.pointedSize,u.pointedSize),e.uniform4fv(a.selectedColor,u.selectedColor),e.uniform2fv(a.selectedSize,u.selectedSize),e.uniform1f(a.dimAlpha,u.dimAlpha),e.uniform1f(a.minSize,u.minSize||0),e.uniform4fv(a.pointedRing,u.pointedRing),e.uniform4fv(a.selectedRing,u.selectedRing),e.uniform4fv(a.focusedRing,u.focusedRing),e.uniform4fv(a.ringHalo,u.ringHalo),e.uniform2fv(a.ringSize,u.ringSize),e.uniform1f(a.baseSize,u.baseSize||1),e.uniform1f(a.corner,u.corner===void 0?.25:u.corner),e.uniform1f(a.upright,io(c,s.hasDepth)),e.uniform1f(a.facing,+!!s.hasDepth),e.uniform3fv(a.fog,u.fog),ta(e,t,i.point,r,2,e.FLOAT,!1,0),ta(e,t,i.row,o.rows,1,e.FLOAT,!1,1),ta(e,t,i.shape,o.shapes,2,e.FLOAT,!1,1),o.kinds?ta(e,t,i.kind,o.kinds,1,e.FLOAT,!1,1):(e.disableVertexAttribArray(i.kind),e.vertexAttrib1f(i.kind,0)),ta(e,t,i.color,o.colors,4,e.UNSIGNED_BYTE,!0,1),o.rooms?ta(e,t,i.room,o.rooms,1,e.FLOAT,!1,1):(e.disableVertexAttribArray(i.room),e.vertexAttrib1f(i.room,0)),e.enable(e.DEPTH_TEST),e.depthFunc(e.LEQUAL),s.hasDepth?(e.uniform1f(a.part,1),t.drawArraysInstancedANGLE(e.TRIANGLES,0,6,o.count),e.depthMask(!1),e.uniform1f(a.part,2),t.drawArraysInstancedANGLE(e.TRIANGLES,0,6,o.count),e.depthMask(!0)):(e.uniform1f(a.part,0),t.drawArraysInstancedANGLE(e.TRIANGLES,0,6,o.count)),e.disable(e.DEPTH_TEST),[i.point,i.row,i.shape,i.color].forEach(n=>na(e,t,n)),o.rooms&&na(e,t,i.room),o.kinds&&na(e,t,i.kind))},dispose(){e.deleteBuffer(r),e.deleteProgram(n.program)}}}function ts(e,t){let n=mi(e,lo,mo,[`point`,`ends`,`color`],ho.concat(rs)),r=gi(e,_o),i=n.attributes,a=n.uniforms;return{draw(o,s,c,l,u,d){o.count&&(e.useProgram(n.program),as(e,a,s,c),is(e,a,o,l,u,d),ta(e,t,i.point,r,2,e.FLOAT,!1,0),ta(e,t,i.ends,o.ends,2,e.FLOAT,!1,1),ta(e,t,i.color,o.colors,4,e.UNSIGNED_BYTE,!0,1),t.drawArraysInstancedANGLE(e.TRIANGLES,0,6,o.count),[i.point,i.ends,i.color].forEach(n=>na(e,t,n)))},dispose(){e.deleteBuffer(r),e.deleteProgram(n.program)}}}function ns(e,t){let n=[`point`,`ends`,`arrow`,`color`],r=ho.concat(rs,[`outlines`,`head`,`upright`,`facing`,`tip`,`pointedSize`,`selectedSize`,`minSize`,`baseSize`,`corner`]),i=mi(e,uo,mo,n,r),a=mi(e,fo,po,n,r),o=gi(e,_o);return{draw(n,r,s,c,l,u,d){if(!n.count||(f(i),t.drawArraysInstancedANGLE(e.TRIANGLES,0,6,n.count),p(i),!n.heads))return;f(a);for(let r=1;r<=2;++r)n.heads&r&&(e.uniform1f(a.uniforms.tip,+(r===1)),t.drawArraysInstancedANGLE(e.TRIANGLES,0,6,n.count));p(a);function f(i){let a=i.attributes,f=i.uniforms;e.useProgram(i.program),as(e,f,r,c),is(e,f,n,l,u,d),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,s),e.activeTexture(e.TEXTURE0),e.uniform1i(f.outlines,1),e.uniform1f(f.head,n.head),e.uniform1f(f.upright,io(c,r.hasDepth)),e.uniform1f(f.facing,+!!r.hasDepth),e.uniform2fv(f.pointedSize,u.pointedSize),e.uniform2fv(f.selectedSize,u.selectedSize),e.uniform1f(f.minSize,u.minSize||0),e.uniform1f(f.baseSize,u.baseSize||1),e.uniform1f(f.corner,u.corner===void 0?.25:u.corner),ta(e,t,a.point,o,2,e.FLOAT,!1,0),ta(e,t,a.ends,n.ends,2,e.FLOAT,!1,1),ta(e,t,a.arrow,n.arrows,1,e.FLOAT,!1,1),ta(e,t,a.color,n.colors,4,e.UNSIGNED_BYTE,!0,1)}function p(n){let r=n.attributes;[r.point,r.ends,r.arrow,r.color].forEach(n=>na(e,t,n))}},dispose(){e.deleteBuffer(o),e.deleteProgram(i.program),e.deleteProgram(a.program)}}}var rs=[`width`,`resolution`,`pass`,`litAlpha`,`litColor`,`dimAlpha`,`fog`];function is(e,t,n,r,i,a){e.uniform1f(t.pass,a),e.uniform1f(t.litAlpha,i.litAlpha),e.uniform4fv(t.litColor,i.litColor),e.uniform1f(t.dimAlpha,i.dimAlpha),e.uniform3fv(t.fog,i.fog),e.uniform1f(t.width,n.width),e.uniform2f(t.resolution,r.width,r.height)}function as(e,t,n,r){e.uniformMatrix4fv(t.modelViewProjection,!1,r),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,n.texture),e.uniform1i(t.positions,0),e.uniform2f(t.positionsSize,n.width,n.rows)}var os=2048;function ss(e){return Math.max(1,Math.ceil(e/os))}function cs(e,t,n,r){let i,a,o;if(t===2)for(o=a=i=0;i<n;++i,a+=2,o+=4)r[o]=e[a],r[o+1]=e[a+1],r[o+2]=0;else if(t===3)for(o=a=i=0;i<n;++i,a+=3,o+=4)r[o]=e[a],r[o+1]=e[a+1],r[o+2]=e[a+2];else{let s=Math.min(t,3);for(o=a=i=0;i<n;++i,a+=t,o+=4)for(let t=0;t<3;++t)r[o+t]=t<s?e[a+t]:0}return r}function ls(e,t,n,r,i,a){let o=t.simulator.store.n,s=new Uint32Array(o),c=new Float32Array(o),l=new Float32Array(2*o),u=new Float32Array(o),d=Array(o),f=0,p=0,m=0,h=0,g=0;return e.forEachNode(e=>{let o=t.getBody(e.id).index;s[o]=n&&n(e)||i;let _=r(e),v,y;u[o]=oa(a?a(e):void 0,us(_)),us(_)?(v=Math.max(+_[0]||0,0),y=Math.max(+_[1]||0,0),l[2*o]=v,l[2*o+1]=y,c[o]=Math.hypot(v,y),y>0?p+=1:l[2*o]=0):(v=y=Math.max(+_||0,0),l[2*o]=v,c[o]=v,u[o]>0&&v>0&&(m+=1)),d[o]=e,c[o]>f&&(f=c[o]),v>2*h&&(h=v/2),y>2*g&&(g=y/2)}),{colors:s,sizes:c,shapes:l,kinds:u,nodes:d,maxSize:f,boxed:p,cornered:m,extent:{x:h,y:g}}}function us(e){return Array.isArray(e)||ArrayBuffer.isView(e)&&e.length>=2}function ds(e,t,n,r,i){let a=e.getLinksCount(),o=new Float32Array(a*2),s=new Uint32Array(a),c=i?new Float32Array(a):null,l=0,u=0;return e.forEachLink(e=>{o[2*u]=t.getBody(e.fromId).index,o[2*u+1]=t.getBody(e.toId).index,s[u]=n&&n(e)||r,c&&(c[u]=i(e),l|=c[u]),u+=1}),{ends:o.subarray(0,2*u),colors:s.subarray(0,u),arrows:c&&c.subarray(0,u),heads:l,count:u}}function fs(e,t,n){for(let r=0;r<4;++r){let i=n[r*4],a=n[r*4+1],o=n[r*4+2],s=n[r*4+3];for(let n=0;n<4;++n)e[r*4+n]=t[n]*i+t[4+n]*a+t[8+n]*o+t[12+n]*s}return e}function ps(e,t){let n=t[0],r=t[1],i=t[2],a=t[3],o=t[4],s=t[5],c=t[6],l=t[7],u=t[8],d=t[9],f=t[10],p=t[11],m=t[12],h=t[13],g=t[14],_=t[15],v=n*s-r*o,y=n*c-i*o,b=n*l-a*o,x=r*c-i*s,S=r*l-a*s,C=i*l-a*c,w=u*h-d*m,T=u*g-f*m,E=u*_-p*m,D=d*g-f*h,O=d*_-p*h,k=f*_-p*g,A=v*k-y*O+b*D+x*E-S*T+C*w;return A?(A=1/A,e[0]=(s*k-c*O+l*D)*A,e[1]=(i*O-r*k-a*D)*A,e[2]=(h*C-g*S+_*x)*A,e[3]=(f*S-d*C-p*x)*A,e[4]=(c*E-o*k-l*T)*A,e[5]=(n*k-i*E+a*T)*A,e[6]=(g*b-m*C-_*y)*A,e[7]=(u*C-f*b+p*y)*A,e[8]=(o*O-s*E+l*w)*A,e[9]=(r*E-n*O-a*w)*A,e[10]=(m*S-h*b+_*v)*A,e[11]=(d*b-u*S-p*v)*A,e[12]=(s*T-o*D-c*w)*A,e[13]=(n*D-r*T+i*w)*A,e[14]=(h*y-m*x-g*v)*A,e[15]=(u*x-d*y+f*v)*A,e):null}function ms(){let e=new Float64Array(16),t=new Float64Array(16),n=new Float64Array(16),r=1,i=1,a=1,o=!1,s=[0,0,0],c=[0,0,0],l={mvp:e,get width(){return r},get height(){return i},set(s,c,u,d,f){return fs(n,c,u),fs(e,s,n),o=ps(t,e)!==null,r=d||1,i=f||1,a=.5*i*Math.hypot(e[1],e[5],e[9]),l},toScreen(t,n,a,o){let s=e[3]*t+e[7]*n+e[11]*a+e[15];return s>0&&(o.x=((e[0]*t+e[4]*n+e[8]*a+e[12])/s+1)*.5*r,o.y=(1-(e[1]*t+e[5]*n+e[9]*a+e[13])/s)*.5*i,o.w=s,!0)},pixelsPerUnit(e){return a/e},ray(e,t,n){if(!o)return!1;let a=e/r*2-1,l=1-t/i*2;return!d(a,l,-1,s)||!d(a,l,0,c)?!1:(n.origin[0]=s[0],n.origin[1]=s[1],n.origin[2]=s[2],n.direction[0]=c[0]-s[0],n.direction[1]=c[1]-s[1],n.direction[2]=c[2]-s[2],!0)},onPlane(e,t,n,r,i){let a=u;if(!l.ray(e,t,a))return!1;let o=a.origin,s=a.direction,c=s[0]*r[0]+s[1]*r[1]+s[2]*r[2];if(Math.abs(c)<1e-12)return!1;let d=((n[0]-o[0])*r[0]+(n[1]-o[1])*r[1]+(n[2]-o[2])*r[2])/c;return!(d>0)||!Number.isFinite(d)?!1:(i[0]=o[0]+d*s[0],i[1]=o[1]+d*s[1],i[2]=o[2]+d*s[2],!0)},forward(e){let t=u;if(!l.ray(r/2,i/2,t))return!1;let n=t.direction,a=Math.hypot(n[0],n[1],n[2]);return a?(e[0]=n[0]/a,e[1]=n[1]/a,e[2]=n[2]/a,!0):!1}},u={origin:[0,0,0],direction:[0,0,0]};return l;function d(e,n,r,i){let a=t,o=a[3]*e+a[7]*n+a[11]*r+a[15];return o?(i[0]=(a[0]*e+a[4]*n+a[8]*r+a[12])/o,i[1]=(a[1]*e+a[5]*n+a[9]*r+a[13])/o,i[2]=(a[2]*e+a[6]*n+a[10]*r+a[14])/o,!0):!1}}var hs=[0,0,1],gs=[0,0,0],$={x:0,y:0,w:0},_s=[0,0,0],ec=[0,0,0],tc=[0,0,0];function nc(e,t,n,r,i=-1,a=0,o=0){let s={row:-1,inside:!1,covers:0,score:1/0,distance:0,x:0,y:0,w:0,radius:0,near1:1/0,near1Row:-1,near2:1/0},c=r+a+o,l=e.D<3;if(l&&lc(e,t,n,r,c,i,a,s)||uc(e,t,n,r,c,i,a,s,!l),s.row<0)return null;let u=s.near1Row===s.row?s.near2:s.near1;return{row:s.row,distance:s.distance,inside:s.inside,covers:s.covers,x:s.x,y:s.y,radius:s.radius,gap:u-s.distance}}function rc(e,t,n,r,i){let a=Math.min(t,r),o=Math.max(t,r),s=Math.min(n,i),c=Math.max(n,i),{pos:l,D:u,count:d,projector:f}=e,p=[];for(let t=0,n=0;t<d;++t,n+=u){if(!f.toScreen(l[n],u>1?l[n+1]:0,u>2?l[n+2]:0,$))continue;let r=f.pixelsPerUnit($.w),i=$.x<a?a-$.x:$.x>o?$.x-o:0,d=$.y<s?s-$.y:$.y>c?$.y-c:0;if(gc(e,t)){_c(e,t,r,hc),i<=hc.x&&d<=hc.y&&p.push(t);continue}let m=pc(e,t,r);i*i+d*d<=m*m&&p.push(t)}return p}function ic(e){let{pos:t,D:n,count:r,projector:i,sizes:a}=e,o=i.mvp,s=i.width,c=i.height,l=new Float32Array(r).fill(NaN),u=new Float32Array(r).fill(NaN),d=new Uint8Array(r),f=new Float32Array(r);for(let e=0,p=0;e<r;++e,p+=n){let r=t[p],m=n>1?t[p+1]:0,h=n>2?t[p+2]:0,g=o[3]*r+o[7]*m+o[11]*h+o[15];if(!(g>0))continue;let _=((o[0]*r+o[4]*m+o[8]*h+o[12])/g+1)*.5*s,v=(1-(o[1]*r+o[5]*m+o[9]*h+o[13])/g)*.5*c;l[e]=_,u[e]=v,f[e]=a?a[e]*.5*i.pixelsPerUnit(g):0,d[e]=+(_>=0&&v>=0&&_<=s&&v<=c)}return{x:l,y:u,radius:f,onScreen:d,width:s,height:c}}var ac=4e3;function oc(e,t,n,r){let{pos:i,D:a,count:o,projector:s}=e,c=s.mvp,l=s.width,u=s.height,d=[],f=[],p=Math.max(1,Math.floor(o/ac));for(let e=0;e<o;e+=p){let o=e*a,s=i[o],p=a>1?i[o+1]:0,m=a>2?i[o+2]:0,h=c[3]*s+c[7]*p+c[11]*m+c[15];if(!(h>0))continue;let g=((c[0]*s+c[4]*p+c[8]*m+c[12])/h+1)*.5*l,_=(1-(c[1]*s+c[5]*p+c[9]*m+c[13])/h)*.5*u;g>=0&&_>=0&&g<=l&&_<=u&&(f.push(h),Math.hypot(g-t,_-n)<=r&&d.push(h))}let m=d.length?d:f;return m.length?cc(m):null}function sc(e){let{pos:t,D:n,count:r,projector:i}=e,a=i.mvp,o=i.width,s=i.height,c=[],l=[],u=[],d=Math.max(1,Math.floor(r/ac));for(let e=0;e<r;e+=d){let r=e*n,i=t[r],d=n>1?t[r+1]:0,f=n>2?t[r+2]:0,p=a[3]*i+a[7]*d+a[11]*f+a[15];if(!(p>0))continue;let m=((a[0]*i+a[4]*d+a[8]*f+a[12])/p+1)*.5*o,h=(1-(a[1]*i+a[5]*d+a[9]*f+a[13])/p)*.5*s;m>=0&&h>=0&&m<=o&&h<=s&&(c.push(m),l.push(h),u.push(p))}return c.length?{x:cc(c),y:cc(l),depth:cc(u)}:null}function cc(e){return e.sort((e,t)=>e-t),e[Math.floor(e.length/2)]}function lc(e,t,n,r,i,a,o,s){let c=e.projector;if(!c.onPlane(t,n,gs,hs,_s))return!0;if(!c.onPlane(t+1,n,gs,hs,ec)||!c.onPlane(t,n+1,gs,hs,tc))return!1;let l=1.25*Math.max(nl(_s,ec),nl(_s,tc));if(!Number.isFinite(l))return!1;let u=i*l,d=Math.max(tl(e,e.maxSize),e.shapes?mc*(e.minPixels||0):0),f=u+Math.max(e.maxSize,d*l)*.5,{pos:p,D:m,count:h,sizes:g}=e,_=_s[0],v=_s[1],y=c.mvp,b=y&&y[0]*y[5]-y[4]*y[1]<0?-1:1;for(let i=0,d=0;i<h;++i,d+=m){let h=p[d]-_;if(h>f||h<-f)continue;let y=m>1?p[d+1]:0,x=y-v;if(x>f||x<-f)continue;let S=gc(e,i),C=S?mc*(e.minPixels||0):tl(e,g[i]),w=u+Math.max(g[i],C*l)*.5;if(h*h+x*x>w*w||!c.toScreen(p[d],y,0,$))continue;let T=c.pixelsPerUnit($.w);if(S)_c(e,i,T,hc),dc(s,i,el(e,i,-h*T,-x*T*b,hc),Math.min(hc.x,hc.y),r,a,o,!1);else{let c=pc(e,i,T);dc(s,i,Math.hypot($.x-t,$.y-n)-c,c,r,a,o,!1)}}return!0}function uc(e,t,n,r,i,a,o,s,c){let{pos:l,D:u,count:d,projector:f}=e,p=f.mvp,m=f.width,h=f.height,g=i;for(let i=0,_=0;i<d;++i,_+=u){let d=l[_],v=u>1?l[_+1]:0,y=u>2?l[_+2]:0,b=p[3]*d+p[7]*v+p[11]*y+p[15];if(!(b>0))continue;let x=((p[0]*d+p[4]*v+p[8]*y+p[12])/b+1)*.5*m,S=f.pixelsPerUnit(b),C=gc(e,i),w;C?(_c(e,i,S,hc),w=Math.hypot(hc.x,hc.y)):w=pc(e,i,S);let T=g+w;if(x-t>T||t-x>T)continue;let E=(1-(p[1]*d+p[5]*v+p[9]*y+p[13])/b)*.5*h;E-n>T||n-E>T||($.x=x,$.y=E,$.w=b,C?dc(s,i,el(e,i,t-x,E-n,hc),Math.min(hc.x,hc.y),r,a,o,c):dc(s,i,Math.hypot(x-t,E-n)-w,w,r,a,o,c))}}function dc(e,t,n,r,i,a,o,s){let c=Math.max(n,0),l=c-(t===a?o:0);if(c<e.near1?(e.near2=e.near1,e.near1=c,e.near1Row=t):c<e.near2&&(e.near2=c),n<=0){if(e.covers+=1,e.inside&&(e.row===a||t!==a&&(s?$.w>=e.w:t<e.row)))return;e.inside=!0,e.score=-1/0,fc(e,t,0,r)}else e.inside||l>i||l>=e.score||(e.score=l,fc(e,t,n,r))}function fc(e,t,n,r){e.row=t,e.distance=n,e.x=$.x,e.y=$.y,e.w=$.w,e.radius=r}function pc(e,t,n){let r=e.sizes[t],i=Math.max(r*n,tl(e,r)),a=e.rooms;return a&&a[t]>0&&(i=Math.min(i,a[t]*n)),i*.5}var mc=Math.SQRT2,hc={x:0,y:0};function gc(e,t){return!!e.shapes&&e.shapes[2*t+1]>0}function _c(e,t,n,r){let i=e.shapes,a=e.minPixels||0;return r.x=Math.max(i[2*t]*n,a)*.5,r.y=Math.max(i[2*t+1]*n,a)*.5,r}function el(e,t,n,r,i){let a=e.kinds?e.kinds[t]:ra.rect;return sa(a,n,r,i.x,i.y,function(e,t,n,r){let i=2*Math.min(t,n);return e===ra.disc?.5*i:e===ra.box?Math.min(Math.max(+r||0,0),.5)*i:0}(a,i.x,i.y,e.corner))}function tl(e,t){let n=e.minPixels;return n>0?n*Math.sqrt(Math.max(t/(e.baseSize||1),1)):0}function nl(e,t){return Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2])}var rl=e({CUSTOM_1:()=>32,CUSTOM_2:()=>64,DRAGGED:()=>4,FOCUSED:()=>8,HOVERED:()=>1,NEIGHBOR:()=>16,ON_TOP:()=>128,SELECTED:()=>2,createFlags:()=>ol,layoutFlags:()=>sl}),il=111,al=13;function ol(e){let t=new Map,n=new Map;return{set(n,i,a){i&=il;let o=t.get(n)||0,s=a?o|i:o&~i;return s!==o&&(s?t.set(n,s):t.delete(n),r(o,-1),r(s,1),e(),!0)},get(e){return t.get(e)||0},has(e,n){return((t.get(e)||0)&n)!==0},clear(n){let i=!1;return t.forEach((e,a)=>{if(!(e&n))return;let o=e&~n;o?t.set(a,o):t.delete(a),r(e,-1),r(o,1),i=!0}),i&&e(),i},ids(e){let n=[];return t.forEach((t,r)=>{t&e&&n.push(r)}),n},count(e){return n.get(e)||0},forEach(e){t.forEach((t,n)=>e(n,t))},drop(n){let i=t.get(n);i&&(t.delete(n),r(i,-1),e())}};function r(e,t){for(let r=1;r<=64;r<<=1)e&r&&n.set(r,(n.get(r)||0)+t)}}function sl(e,t,n,r,i,a){for(let e=0;e<i.length;++e)r[i[e]]=0;let o=[],s=e.count(2)<=a.nodes;if(s){let n=0;e.forEach((e,r)=>{var i;r&2&&(n+=!(i=t.getNode(e))||!i.links?0:i.links.size===void 0?i.links.length:i.links.size)}),s=n<=a.links}let c=[[],[],[],[]];e.forEach((e,t)=>{let i=n(e);i<0||((t&al||t&2&&s)&&(c[t&1?3:t&4?2:t&8?1:0].push(i,e),t|=128),r[i]=t,o.push(i))}),e.count(2)&&e.forEach((e,i)=>{i&2&&t.forEachLinkedNode(e,e=>{let t=n(e.id);t<0||(r[t]||o.push(t),r[t]|=16)})});let l=c[0].concat(c[1],c[2],c[3]),u=[],d=[];for(let e=0;e<l.length;e+=2){let i=l[e];u.push(i),t.forEachLinkedNode(l[e+1],(e,t)=>{let a=n(e.id);a<0||r[a]&128&&a<i||a===i&&d.length&&d[d.length-1]===t||d.push(t)})}return{rows:o,topNodes:u,topLinks:d}}var cl=0,ll=1,ul=2,dl=3,fl={dragDistance:{mouse:3,pen:6,touch:10},doubleTapTime:300,doubleTapDistance:{mouse:10,pen:30,touch:30},longPressTime:500,longPressFor:{mouse:!1,pen:!0,touch:!0},twoFingerTapTime:400,pinchTime:250};function pl(e,t){let n=t.env||{window:typeof window<`u`?window:null,document:typeof document<`u`?document:null,now:()=>performance.now(),setTimeout:(e,t)=>setTimeout(e,t),clearTimeout:e=>clearTimeout(e)},r=tu(t.settings),i=[],a=new Map,o=null,s=null,c=null,l=0,u=function(e){let t={};return e.style&&Object.keys(nu).forEach(n=>{t[n]=e.style[n],e.style[n]=nu[n]}),t}(e),d=!1;e.setAttribute&&!e.hasAttribute(`tabindex`)&&(e.setAttribute(`tabindex`,`0`),d=!0);let f=[[e,`pointerdown`,function(o){if(a.has(o.pointerId)||o.button>2)return;if(t.onPress&&t.onPress(),o.isTrusted&&e.setPointerCapture)try{e.setPointerCapture(o.pointerId)}catch{}e.focus&&n.document&&n.document.activeElement!==e&&e.focus({preventScroll:!0,focusVisible:!1});let c=new hl(o,N(o),n.now(),t.pick);a.size&&s||(s={start:c.downTime,count:0,touch:!0,moved:!1,cancelled:!1,x:0,y:0,clientX:0,clientY:0}),a.size&&(c.multi=!0,a.forEach(e=>{e.multi=!0,T(e)})),s.count+=1,s.x+=c.downX,s.y+=c.downY,s.clientX+=c.downClientX,s.clientY+=c.downClientY,c.pointerType!==`touch`&&(s.touch=!1),a.set(c.id,c),c.multi&&c.pointerType===`touch`&&y(c)||v(c,0),c.owner&&gl(c.owner,`down`,c),!c.multi&&r.longPressFor[c.pointerType]!==!1&&(t.hasListeners&&t.hasListeners(`longpress`)||i.some(e=>e.longpress))&&(c.timer=n.setTimeout(()=>w(c),r.longPressTime))}],[e,`pointermove`,function(e){let t=a.get(e.pointerId);if(!t)e.pointerType!==`touch`&&!e.buttons&&k(e);else if(t.state!==ul){if(t.pointerType===`mouse`&&e.buttons===0)_(t,!0);else if(t.update(e,N(e)),t.lent){s&&Math.hypot(t.x-t.downX,t.y-t.downY)>_l(r.dragDistance,t.pointerType)&&(s.moved=!0);let e=S();e&&gl(e,`drag`,t)}else t.state===cl?Math.hypot(t.x-t.downX,t.y-t.downY)>_l(r.dragDistance,t.pointerType)&&(T(t),s&&(s.moved=!0),C(t)):t.state===ll&&t.owner&&gl(t.owner,`drag`,t)}}],[e,`pointerup`,function(e){let t=a.get(e.pointerId);t&&(t.state!==ul&&t.update(e,N(e)),_(t,!1),e.pointerType!==`touch`&&k(e))}],[e,`pointercancel`,g],[e,`lostpointercapture`,g],[e,`pointerleave`,function(e){e.pointerType===`touch`||a.has(e.pointerId)||A(null)}],[e,`wheel`,function(n){let r=n.deltaMode,a=r===1?25:r===2?e.clientHeight||800:1,o=N(n);n.preventDefault(),t.onPress&&t.onPress();let s={deltaX:n.deltaX*a,deltaY:n.deltaY*a,deltaMode:r,x:o.x,y:o.y,clientX:n.clientX,clientY:n.clientY,shiftKey:n.shiftKey,altKey:n.altKey,ctrlKey:n.ctrlKey,metaKey:n.metaKey,originalEvent:n};for(let e of i.slice())if(e.wheel&&e.wheel(s)===!0)break},{passive:!1}],[e,`contextmenu`,eu],[e,`gesturestart`,eu],[e,`keydown`,function(e){if(!(e.isComposing||e.key===`Tab`)){for(let t of i.slice())if(t.key&&t.key(e)===!0){e.preventDefault();return}}}],[e,`keyup`,function(e){for(let t of i.slice())t.keyup&&t.keyup(e)}],[e,`blur`,j],[n.window,`blur`,M],[n.document,`visibilitychange`,function(){n.document.visibilityState===`hidden`&&M()}]];return f.forEach(([e,t,n,r])=>e&&e.addEventListener(t,n,r)),{add:function(e){if(!e||typeof e!=`object`)throw Error(`input.add() needs a handler object`);return e.priority===void 0&&(e.priority=100),e.order=l++,i.push(e),i.sort((e,t)=>e.priority-t.priority||e.order-t.order),()=>p(e)},remove:p,cancel:m,cancelAll:h,dragging(){for(let e of a.values())if(e.state===ll)return!0;return!1},busy:()=>a.size>0,hoverPoint:()=>c,tap(e,t){return D(`tap`,new ml(`tap`,e,t),!0)},claimant(e){for(let t of i)if(t.priority!==1/0&&t.press&&t.press(e))return t;return null},settings:r,dispose:function(){h(),f.forEach(([e,t,n,r])=>e&&e.removeEventListener(t,n,r)),function(e,t){e.style&&Object.keys(t).forEach(n=>{e.style[n]=t[n]||``})}(e,u),d&&e.removeAttribute(`tabindex`),i=[],c=null}};function p(e){let t=i.indexOf(e);t<0||(a.forEach(t=>{t.owner===e&&(b(t),(t.state===cl||t.state===ll)&&gl(e,`cancel`,t),t.owner=null,t.state=ul)}),i.splice(t,1))}function m(e){let t=a.get(e);if(!t||t.state===ul)return;T(t),b(t);let n=t.owner;t.state=ul,s&&(s.cancelled=!0),n&&gl(n,`cancel`,t),n&&n===S()&&x()}function h(){Array.from(a.keys()).forEach(m)}function g(e){let t=a.get(e.pointerId);t&&_(t,!0)}function _(e,t){T(e),a.delete(e.id),b(e);let i=e.owner;if(e.state===ll?i&&gl(i,t?`cancel`:`dragend`,e):e.state===cl&&(t?i&&gl(i,`cancel`,e):(i&&gl(i,`up`,e),!e.multi&&!e.longPressed&&E(e))),t&&s&&(s.cancelled=!0),e.state=dl,i&&i===S()&&x(),!a.size&&s){let t=s;s=null,t.count===2&&t.touch&&!t.moved&&!t.cancelled&&n.now()-t.start<=r.twoFingerTapTime&&D(`twofingertap`,new ml(`twofingertap`,null,{x:t.x/2,y:t.y/2,clientX:t.clientX/2,clientY:t.clientY/2,pointerType:`touch`,originalEvent:e.event}),!1)}}function v(e,t){for(let n=t;n<i.length;++n){let t=i[n];if(t.press&&t.press(e))return e.owner=t,!0}return e.owner=null,!1}function y(e){let t=S();if(!t)return!1;let i=[];for(let t of a.values())t!==e&&t.pointerType===`touch`&&t.state!==ul&&i.push(t);return i.length?(i.forEach(e=>{if(e.owner===t||e.lent)return;let i=e.owner;T(e),i&&i.suspend&&n.now()-e.downTime>=r.pinchTime?(e.lent=!0,gl(i,`suspend`,e)):(i&&gl(i,`cancel`,e),e.owner=t),gl(t,`down`,e)}),e.owner=t,!0):!1}function b(e){if(!e.lent)return;e.lent=!1;let t=S();t&&gl(t,`up`,e)}function x(){let e=S();for(let t of a.values())if(t.owner===e&&!t.lent&&(t.state===cl||t.state===ll))return;a.forEach(e=>{e.lent&&(b(e),e.downX=e.x,e.downY=e.y,e.downClientX=e.clientX,e.downClientY=e.clientY,gl(e.owner,`resume`,e))})}function S(){return i.find(e=>e.priority===1/0)||null}function C(e){for(e.state=ll;e.owner;){let t=e.owner;if(!t.dragstart||t.dragstart(e)!==!1){e.owner===t&&e.state===ll&&gl(t,`drag`,e);return}v(e,i.indexOf(t)+1),e.owner&&gl(e.owner,`down`,e)}}function w(e){if(e.timer=0,e.state!==cl||e.multi||a.get(e.id)!==e)return;let n=O(`longpress`,e),r=t.hasListeners&&t.hasListeners(`longpress`);if(t.emit&&t.emit(`longpress`,n),n.defaultPrevented)e.longPressed=!0;else{for(let t of i.slice())if(t.longpress&&t.longpress(e)){e.owner&&e.owner!==t&&gl(e.owner,`cancel`,e),e.owner=t,e.longPressed=!0;return}r&&(e.longPressed=!0)}}function T(e){e.timer&&=(n.clearTimeout(e.timer),0)}function E(e){if(e.button===1)return;if(e.button===2){D(`contextmenu`,O(`contextmenu`,e),!0);return}let t=n.now(),i=o&&o.pointerType===e.pointerType&&t-o.time<=r.doubleTapTime&&Math.hypot(e.downX-o.x,e.downY-o.y)<=_l(r.doubleTapDistance,e.pointerType)?o.count+1:1;o={time:t,x:e.downX,y:e.downY,count:i,pointerType:e.pointerType};let a=O(`tap`,e);if(a.count=i,D(`tap`,a,!0),i===2){let t=O(`doubletap`,e);t.count=2,D(`doubletap`,t,!0)}}function D(e,n,r){if(r&&t.emit&&t.emit(e,n),n.defaultPrevented)return n;for(let t of i.slice())if(t[e]&&t[e](n)===!0)break;return n}function O(e,n){return new ml(e,n.hit,{x:n.downX,y:n.downY,clientX:n.downClientX,clientY:n.downClientY,scene:t.scenePoint?t.scenePoint(n.downX,n.downY):null,pointerType:n.pointerType,pointerId:n.id,button:n.button,shiftKey:n.shiftKey,altKey:n.altKey,ctrlKey:n.ctrlKey,metaKey:n.metaKey,originalEvent:n.event})}function k(e){if(e.pointerType===`touch`)return;let t=N(e);A({x:t.x,y:t.y,clientX:e.clientX,clientY:e.clientY,pointerType:e.pointerType||`mouse`,width:e.width||1,shiftKey:e.shiftKey,altKey:e.altKey,ctrlKey:e.ctrlKey,metaKey:e.metaKey,originalEvent:e})}function A(e){if(e||c){c=e;for(let t of i.slice())t.hover&&t.hover(e)}}function j(){for(let e of i.slice())e.blur&&e.blur()}function M(){h(),j()}function N(t){let n=e.getBoundingClientRect();return{x:t.clientX-n.left,y:t.clientY-n.top}}}var ml=class{constructor(e,t,n){this.type=e,this.node=t?t.node:null,this.id=t?t.node.id:void 0,this.row=t?t.row:-1,this.hit=t||null,this.count=1,this.defaultPrevented=!1,Object.assign(this,n)}preventDefault(){this.defaultPrevented=!0}},hl=class{constructor(e,t,n,r){this.id=e.pointerId,this.pointerType=e.pointerType||`mouse`,this.button=e.button,this.downX=this.x=t.x,this.downY=this.y=t.y,this.downClientX=this.clientX=e.clientX,this.downClientY=this.clientY=e.clientY,this.width=e.width||1,this.height=e.height||1,this.downTime=n,this.state=cl,this.owner=null,this.multi=!1,this.longPressed=!1,this.timer=0,this.event=e,this.shiftKey=!!e.shiftKey,this.altKey=!!e.altKey,this.ctrlKey=!!e.ctrlKey,this.metaKey=!!e.metaKey,this._pick=r,this._hit=void 0}get hit(){return this._hit===void 0&&(this._hit=this._pick&&this._pick(this.downX,this.downY,this)||null),this._hit}get node(){let e=this.hit;return e?e.node:null}get dragging(){return this.state===ll}update(e,t){this.x=t.x,this.y=t.y,this.clientX=e.clientX,this.clientY=e.clientY,this.shiftKey=!!e.shiftKey,this.altKey=!!e.altKey,this.ctrlKey=!!e.ctrlKey,this.metaKey=!!e.metaKey,this.event=e}};function gl(e,t,n){e[t]&&e[t](n)}function _l(e,t){return e[t]===void 0?e.mouse:e[t]}function eu(e){e.preventDefault()}function tu(e={}){let t={...fl,...e};return t.dragDistance={...fl.dragDistance,...e.dragDistance||{}},t.doubleTapDistance={...fl.doubleTapDistance,...e.doubleTapDistance||{}},t.longPressFor={...fl.longPressFor,...e.longPressFor||{}},t}var nu={touchAction:`none`,userSelect:`none`,webkitUserSelect:`none`,webkitTouchCallout:`none`,webkitTapHighlightColor:`transparent`},ru=.5;function iu(e,t){let n=t.box,r=Math.tan(e.fov/2),i=t.smallest>0?t.smallest*e.height/2/r/e.r:0,a=[0,1,2].map(t=>e.center[t]+e.r*e.back[t]),o=(t,n,i)=>{let o=[t-a[0],n-a[1],i-a[2]],s=-cu(o,e.back);if(!(s>0))return null;let c=e.height/2/r/s;return{x:e.width/2+cu(o,e.right)*c,y:e.height/2-cu(o,e.up)*c,depth:s,scale:c}},s=o((n[0]+n[3])/2,(n[1]+n[4])/2,(n[2]+n[5])/2);if(t.round){let e=.5*Math.hypot(n[3]-n[0],n[4]-n[1],n[5]-n[2]);if(!s||!(s.depth>e))return{inside:!0,smallest:i};let t=e*s.scale;return{x:s.x-t,y:s.y-t,width:2*t,height:2*t,depth:s.depth,smallest:i}}if(!s)return null;let c=1/0,l=1/0,u=-1/0,d=-1/0;for(let e=0;e<8;++e){let t=o(n[e&1?3:0],n[e&2?4:1],n[e&4?5:2]);if(!t)return null;t.x<c&&(c=t.x),t.x>u&&(u=t.x),t.y<l&&(l=t.y),t.y>d&&(d=t.y)}return s&&{x:c,y:l,width:u-c,height:d-l,depth:s.depth,smallest:i}}function au(e,t){let n=e.smallest>0?Math.max(1,Math.max(t.width,t.height)/e.smallest):1/0;if(e.inside)return{closer:n,farther:1/0};let r=Math.max(e.width,e.height)>0?Math.min(t.width/Math.max(e.width,1e-9),t.height/Math.max(e.height,1e-9)):0;return{closer:n,farther:r>0?Math.max(1,1/(ru*r)):1/0}}function ou(e,t){return e.inside?[0,0]:[su(e.x+e.width/2-(t.x+t.width/2),Math.max(e.width,t.width)/2),su(e.y+e.height/2-(t.y+t.height/2),Math.max(e.height,t.height)/2)]}function su(e,t){return e>t?e-t:e<-t?e+t:0}function cu(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]}var lu=[1,0,0],uu=[0,1,0],du=[0,0,1],fu=342,pu=.6,mu=400;function hu(e,t={}){let n=e.getDrawContext(),r=n.view,i=e.getOptions&&e.getOptions()||{},a={now:t.now||(()=>performance.now()),raf:t.requestAnimationFrame||(e=>requestAnimationFrame(e)),cancelRaf:t.cancelAnimationFrame||(e=>cancelAnimationFrame(e))},o=i.allowRotation===void 0||!!i.allowRotation,s=i.allowPinchRotation===void 0?o:!!i.allowPinchRotation,c=Number.isFinite(i.minZoom)?i.minZoom:0,l=Number.isFinite(i.maxZoom)?i.maxZoom:1/0,u=r.center,d=F(Math.hypot(r.position[0]-u[0],r.position[1]-u[1],r.position[2]-u[2])||1),f=td(Array.from(r.orientation)),p={drawContext:n,updated:!1},m=[0,0],h=[0,0],g=[0,0],_=0,v=1,y=t.limits||(()=>null),b=null,x=gu(()=>h,(e,t)=>{E(e,t),w()},.05,.5,a),S=gu(()=>g,(e,t)=>{D(e,t,0),w()},.001,.002,a),C={dispose:function(){x.cancel(),S.cancel(),_&&a.cancelRaf(_),_=0,v=1,b=null},setViewBox:function(){let e=r.position;return u[0]=e[0],u[1]=e[1],u[2]=0,d=F(Math.abs(e[2])||1),f=[0,0,0,1],w(),C},redraw:w,panByAbsoluteOffset:E,turn:D,turnAbout:function(e,t){m=e===void 0?[0,0]:N(e,t)},rollAt:function(e,t,n){O(N(e,t),0,0,n)},rotateByAngle:function(e,t){e&&(f=ed(_u(du,e),f)),t&&(f=ed(f,_u(lu,t))),f=td(f)},zoomCenterByScaleFactor:function(e,t,n){M(e,t||n?[t,n,0]:null)},zoomToClientCoordinates:function(e,t,n,r){let i=P(N(e,t));if(!r){M(n,i),w();return}let o=[u[0]+i[0],u[1]+i[1],u[2]+i[2]],s=F(d*A((1-n)*v))/d;if(!(s>0)||(_&&a.cancelRaf(_),_=0,v=s,s===1))return;let c=a.now(),l=0,f=()=>{let e=Math.min(1,(a.now()-c)/mu),t=1-(1-e)**3;M(1-s**+(t-l),[o[0]-u[0],o[1]-u[1],o[2]-u[2]]),l=t,v=e<1?s**(1-t):1,w(),_=e<1?a.raf(f):0};_=a.raf(f)},getOrientation:()=>f.slice(),setOrientation:function(e){f=td(Array.from(e))},getDistance:()=>d,setPivotDistance:function(e){if(!(e>0)||!Number.isFinite(e))return;let t=F(e),n=nd(f,du);for(let e=0;e<3;++e)u[e]+=(d-t)*n[e];d=t},sightToPlane:function(){let e=nd(f,du);if(Math.abs(e[2])<1e-9)return null;let t=(u[2]+d*e[2])/e[2];return t>0&&Number.isFinite(t)?t:null},allowRotation:o,allowPinchRotation:s,panAnimation:x,rotateAnimation:S};return C;function w(){k();let t=nd(f,du),n=r.position,i=r.orientation;for(let e=0;e<3;++e)n[e]=u[e]+d*t[e];for(let e=0;e<4;++e)i[e]=f[e];r.update(),p.updated=!1,e.fire(`transform`,p),p.updated?w():(e.getRoot().scheduleMVPUpdate(),e.renderFrame())}function T(){return 2*d*Math.tan(n.fov/2)/(n.height/n.pixelRatio)}function E(e,t){let n=T(),r=nd(f,lu),i=nd(f,uu);for(let a=0;a<3;++a)u[a]+=(t*i[a]-e*r[a])*n;h[0]+=e,h[1]+=t}function D(e,t,n){O(m,e,t,n),g[0]+=e,g[1]+=t}function O(e,t,n,r){let i=P(e);t&&(f=ed(f,_u(lu,t))),n&&(f=ed(f,_u(uu,n))),r&&(f=ed(f,_u(du,r))),f=td(f);let a=P(e);for(let e=0;e<3;++e)u[e]+=i[e]-a[e]}function k(){let e=y(),t=b;if(b={center:Array.from(u),r:d,q:f.slice()},!e||!t)return;let r=iu(j(u,d,f),e),i=iu(j(t.center,t.r,t.q),e);if(!r||!i)return;let a=function(e,t){return e.map((e,n)=>{let r=t[n];return e>0?Math.max(0,e-Math.max(r,0)):e<0?Math.min(0,e-Math.min(r,0)):0})}(ou(r,e.free),ou(i,e.free));if(!a[0]&&!a[1])return;let o=2*r.depth*Math.tan(n.fov/2)/(n.height/n.pixelRatio),s=nd(f,lu),c=nd(f,uu);for(let e=0;e<3;++e)u[e]+=(a[0]*s[e]-a[1]*c[e])*o;b.center=Array.from(u)}function A(e){let t=y(),n=t&&iu(j(u,d,f),t);if(!n)return e;let r=au(n,t.free);return Math.max(1/r.closer,Math.min(r.farther,e))}function j(e,t,r){return{center:e,r:t,right:nd(r,lu),up:nd(r,uu),back:nd(r,du),width:n.width/n.pixelRatio,height:n.height/n.pixelRatio,fov:n.fov}}function M(e,t){let n=F(d*A(1-e));if(n===d)return;let r=1-n/d;if(d=n,t)for(let e=0;e<3;++e)u[e]+=t[e]*r}function N(e,t){let r=n.canvas.getBoundingClientRect();return[e-r.left-r.width/2,t-r.top-r.height/2]}function P(e){let t=T(),n=nd(f,lu),r=nd(f,uu);return[0,1,2].map(i=>(e[0]*n[i]-e[1]*r[i])*t)}function F(e){return Math.max(c,Math.min(l,e))}}function gu(e,t,n,r,i){let a=0,o=0,s=[0,0],c=0,l=0,u=0;return{start:function(){p();let t=e();s=[t[0],t[1]],c=i.now(),l=u=0,a=i.raf(d)},stop:function(){a&&(i.cancelRaf(a),a=0,Math.hypot(l,u)<n||(l*=pu,u*=pu,c=i.now(),o=i.raf(f)))},cancel:p};function d(){let t=e(),n=i.now(),r=Math.max(1,n-c);l=.8*(t[0]-s[0])/r+.2*l,u=.8*(t[1]-s[1])/r+.2*u,s=[t[0],t[1]],c=n,a=i.raf(d)}function f(){let e=i.now(),n=Math.min(64,e-c);c=e;let a=Math.exp(-n/fu),s=fu*(1-a);t(l*s,u*s),l*=a,u*=a,o=Math.hypot(l,u)*fu>r?i.raf(f):0}function p(){a&&i.cancelRaf(a),o&&i.cancelRaf(o),a=o=0}}function _u(e,t){let n=Math.sin(t/2);return[e[0]*n,e[1]*n,e[2]*n,Math.cos(t/2)]}function ed(e,t){return[e[3]*t[0]+e[0]*t[3]+e[1]*t[2]-e[2]*t[1],e[3]*t[1]-e[0]*t[2]+e[1]*t[3]+e[2]*t[0],e[3]*t[2]+e[0]*t[1]-e[1]*t[0]+e[2]*t[3],e[3]*t[3]-e[0]*t[0]-e[1]*t[1]-e[2]*t[2]]}function td(e){let t=Math.hypot(e[0],e[1],e[2],e[3]);return t>0?[e[0]/t,e[1]/t,e[2]/t,e[3]/t]:[0,0,0,1]}function nd(e,t){let n=e[0],r=e[1],i=e[2],a=e[3],o=r*t[2]-i*t[1],s=i*t[0]-n*t[2],c=n*t[1]-r*t[0];return[t[0]+2*(a*o+r*c-i*s),t[1]+2*(a*s+i*o-n*c),t[2]+2*(a*c+n*s-r*o)]}var rd=[`zoom`,`pan`,`auto`],id=200;function ad(e,t,n,r,i){let a={ax:t,ay:n,bx:r,by:i},o=Math.hypot(r-t,i-n),s=0,c=!1,l=!1;return{move:function(t,n,r,i,u){let d=Math.hypot(a.bx-a.ax,a.by-a.ay),f=Math.hypot(r-t,i-n),p=Math.atan2(i-n,r-t)-Math.atan2(a.by-a.ay,a.bx-a.ax);p>Math.PI&&(p-=2*Math.PI),p<-Math.PI&&(p+=2*Math.PI),s+=p;let m=c;!c&&u&&Math.abs(s)*f/2>e.rotateArc&&(c=!0);let h=l;!l&&o>0&&f>0&&Math.abs(Math.log2(f/o))>=.1&&(l=!0);let g={cx:(t+r)/2,cy:(n+i)/2,panX:(t+r-a.ax-a.bx)/2,panY:(n+i-a.ay-a.by)/2,zoom:h&&d>0&&f>0?1-d/f:0,turn:m&&u?p:0};return a={ax:t,ay:n,bx:r,by:i},g},zooms:()=>l,turns:()=>c}}var od={wheel:`zoom`,rotate:!0,doubleTapZoom:!0,twoFingerTapZoom:!0,inertia:!0,keys:!0,limits:!0,rotateSpeed:.4,rotateArc:25},sd={ArrowLeft:`left`,KeyA:`left`,ArrowRight:`right`,KeyD:`right`,ArrowUp:`up`,KeyW:`up`,ArrowDown:`down`,KeyS:`down`,Equal:`in`,NumpadAdd:`in`,"+":`in`,"=":`in`,Minus:`out`,NumpadSubtract:`out`,"-":`out`,_:`out`,KeyQ:`turnRight`,KeyE:`turnLeft`,KeyR:`tiltUp`,KeyF:`tiltDown`},cd={turnRight:!0,turnLeft:!0,tiltUp:!0,tiltDown:!0},ld=Math.PI/1800,ud=200;function dd(e,t={},n={}){let r=md({...od,...t}),i=n.requestAnimationFrame||(e=>requestAnimationFrame(e)),a=n.cancelAnimationFrame||(e=>cancelAnimationFrame(e)),o=n.now||(()=>performance.now()),s=n.limits||(()=>null);e.setCameraController(()=>hu(e,{now:o,requestAnimationFrame:i,cancelAnimationFrame:a,limits:()=>r.limits?s():null}));let c=e.getCameraController(),l=n.is3D||(()=>!0),u=n.depthAt||(()=>null),d=n.shownAt||(()=>null),f=n.reducedMotion||(()=>typeof matchMedia==`function`&&matchMedia(`(prefers-reduced-motion: reduce)`).matches),p=()=>!!(r.rotate&&c.allowRotation&&(r.rotate===`always`||l())),m=()=>p()&&!!c.allowPinchRotation,h=l(),g=c.getOrientation(),_=new Map,v=null,y=null,b=!1,x=!1,S={pans:!1,at:-1/0},C=-1/0,w=new Map,T=0,E={x:0,y:0,turn:0,tilt:0,zoom:0};return{handler:{name:`camera`,priority:1/0,press:e=>e.button>=0&&e.button<=2,down(e){_.set(e.id,{p:e,x:e.clientX,y:e.clientY}),_.size>=2&&(b=!0,D(),y=null)},dragstart(e){if(_.size===1){let t=e.button===2||e.altKey,n=p()&&e.button!==1&&l()!==t;v=n?`rotate`:`pan`,D(),n?k():O(e.clientX,e.clientY),(x=r.inertia&&!f())&&(n?c.rotateAnimation:c.panAnimation).start()}},drag:function(){if(_.size===1){let e=_.values().next().value,t=e.p.clientX-e.x,n=e.p.clientY-e.y;if(e.x=e.p.clientX,e.y=e.p.clientY,!t&&!n)return;if(v===`rotate`){let e=r.rotateSpeed*Math.PI/180;c.turn(-n*e,-t*e,0)}else c.panByAbsoluteOffset(t,n);c.redraw();return}let e=_.values(),t=e.next().value,n=e.next().value;y||(y=ad(r,t.x,t.y,n.x,n.y),O((t.x+n.x)/2,(t.y+n.y)/2));let i=y.move(t.p.clientX,t.p.clientY,n.p.clientX,n.p.clientY,m());(i.panX||i.panY)&&c.panByAbsoluteOffset(i.panX,i.panY),i.turn&&c.rollAt(i.cx,i.cy,i.turn),c.redraw(),i.zoom&&c.zoomToClientCoordinates(i.cx,i.cy,i.zoom),_.forEach(e=>{e.x=e.p.clientX,e.y=e.p.clientY})},dragend:e=>A(e,!1),up:e=>A(e,!0),cancel:e=>A(e,!0),wheel:function(e){D();let t=o();if(t-C>ud&&O(e.clientX,e.clientY),C=t,!e.ctrlKey&&!e.metaKey&&function(e){return function(e,t,n,r){return e===`pan`||e===`auto`&&(r-n.at>id&&(n.pans=!1),n.at=r,t.deltaX&&(n.pans=!0),n.pans)}(r.wheel,e,S,o())}(e))return c.panByAbsoluteOffset(-e.deltaX,-e.deltaY),c.redraw(),!0;let n=e.deltaY*(e.ctrlKey?.01:.002);return(n=Math.max(-.5,Math.min(.5,n)))&&c.zoomToClientCoordinates(e.clientX,e.clientY,1-Math.exp(n)),!0},doubletap(e){return!r.doubleTapZoom||e.shiftKey||e.metaKey||e.ctrlKey||e.altKey?!1:(O(e.clientX,e.clientY),c.zoomToClientCoordinates(e.clientX,e.clientY,.5,!f()),!0)},twofingertap(e){return r.twoFingerTapZoom?(O(e.clientX,e.clientY),c.zoomToClientCoordinates(e.clientX,e.clientY,-1,!f()),!0):!1},key:function(e){if(!r.keys||e.ctrlKey||e.metaKey||e.altKey)return!1;let t=sd[e.code]||sd[e.key];return!t||cd[t]&&!p()?!1:(!w.size&&!T&&k(),w.set(e.code||e.key,t),j(),!0)},keyup:function(e){e.key===`Meta`?w.clear():w.delete(e.code||e.key)},blur:function(){w.clear()}},stop:D,dispose:function(){D(),T&&a(T),T=0,_.clear(),w.clear(),fd(e)},depthChanged:function(){let e=l();if(e===h)return;if(h=e){g=c.getOrientation();return}D(),c.setOrientation(g);let t=c.sightToPlane();t&&c.setPivotDistance(t),c.redraw()},controls:c,getOptions:()=>({...r}),setOptions(e){r=md({...r,...e}),S.pans=!1}};function D(){c.panAnimation.cancel(),c.rotateAnimation.cancel()}function O(e,t){if(!l())return;let n=u(e,t);n>0&&c.setPivotDistance(n)}function k(){let e=d();e?(l()&&e.depth>0&&c.setPivotDistance(e.depth),c.turnAbout(e.clientX,e.clientY)):c.turnAbout()}function A(e,t){_.delete(e.id)&&(y=null,_.size||(v&&x&&!t&&!b?(v===`rotate`?c.rotateAnimation:c.panAnimation).stop():D(),v=null,b=!1,x=!1))}function j(){T||=i(M)}function M(){T=0;let e={left:0,right:0,up:0,down:0,in:0,out:0,turnLeft:0,turnRight:0,tiltUp:0,tiltDown:0};w.forEach(t=>{e[t]=1}),E.x=pd(E.x*.9+e.left-e.right,.5),E.y=pd(E.y*.9+e.up-e.down,.5),E.turn=pd(E.turn*.9+(e.turnLeft-e.turnRight)*ld,ld/2),E.tilt=pd(E.tilt*.9+(e.tiltUp-e.tiltDown)*ld,ld/2),E.zoom=pd(E.zoom*.7+e.in-e.out,.5);let t=!1;(E.x||E.y)&&(c.panByAbsoluteOffset(E.x,E.y),t=!0),(E.turn||E.tilt)&&(c.turn(-E.tilt,-E.turn,0),t=!0),E.zoom&&(c.zoomCenterByScaleFactor(Math.sign(E.zoom)*.025,0,0),t=!0),t&&(c.redraw(),j())}}function fd(e){let t=e.getDrawContext().view,n=[t.position[0],t.position[1],t.position[2]];e.setCameraController(()=>_t(e));let r=e.getCameraController();t.position[0]=n[0],t.position[1]=n[1],t.position[2]=n[2],r.setViewBox()}function pd(e,t){return Math.abs(e)<t?0:e}function md(e){return function(e){if(rd.indexOf(e)<0)throw Error("Unknown `wheel` of the camera: "+e+". Expected `zoom`, `pan` or `auto`")}(e.wheel),e}var hd=1500,gd=16,_d=1e3,ef=[`pointerup`,`keyup`,`click`,`scroll`,`transitionend`,`animationend`];function tf(e,t){let n=t||of(e),r=null,i=null,a=new Set,o=0,s=()=>{o=0,a.forEach(e=>e())},c=()=>{r&&(i=r),r=null,a.size&&!o&&(o=setTimeout(s,0))},l=typeof document<`u`?document:null,u=typeof window<`u`?window:null;l&&l.addEventListener&&ef.forEach(e=>l.addEventListener(e,c,!0)),u&&u.addEventListener&&u.addEventListener(`resize`,c);let d=u&&u.visualViewport;return d&&d.addEventListener&&d.addEventListener(`resize`,c),{covered(e,t){return n(e,t,f())},coveredIn(e,t,r,i,a){let o=f(),s=Math.max(1,Math.ceil((r-e)/a)),c=Math.max(1,Math.ceil((i-t)/a));for(let a=0;a<=c;++a)for(let l=0;l<=s;++l)if(n(e+(r-e)*l/s,t+(i-t)*a/c,o))return!0;return!1},area(e){let t=f(),i=Date.now();return(e||!r||i-r.time>_d||r.width!==t.width||r.height!==t.height)&&(r=cf(t.width,t.height,(e,r)=>n(e,r,t)),r.time=i),r},last(){return r||i},forget:c,onChange(e){return a.add(e),()=>a.delete(e)},dispose(){r=i=null,a.clear(),clearTimeout(o),l&&l.removeEventListener&&ef.forEach(e=>l.removeEventListener(e,c,!0)),u&&u.removeEventListener&&u.removeEventListener(`resize`,c),d&&d.removeEventListener&&d.removeEventListener(`resize`,c)}};function f(){return e.getBoundingClientRect()}}var nf=12;function rf(e,t,n,r=`top`,i=0){let a=t.getBoundingClientRect(),o=e.offsetWidth,s=Math.max(e.offsetHeight,i),c=af(a,e),l=n?n.spot(o,s,nf,r,c):null;!l&&n&&c.length&&(l=n.spot(o,s,nf,r)),l||={x:nf,y:r===`bottom`?Math.max(nf,a.height-s-nf):nf},e.style.left=a.left+l.x+`px`,e.style.top=a.top+l.y+`px`}function af(e,t=null,n=typeof document<`u`?document:null){let r=[];return n&&n.querySelectorAll(`[data-graph-overlay]`).forEach(n=>{if(t&&(n===t||n.contains(t)||t.contains(n)))return;let i=n.getBoundingClientRect();i.width<=0||i.height<=0||i.right<=e.left||i.left>=e.right||i.bottom<=e.top||i.top>=e.bottom||r.push({x:i.left-e.left,y:i.top-e.top,width:i.width,height:i.height})}),r}function of(e){let t=e.getRootNode?e.getRootNode():null;if(t&&typeof t.elementFromPoint==`function`||(t=typeof document<`u`?document:null),!t)return()=>!1;let n=typeof window<`u`?window.visualViewport:null;return(r,i,a)=>{let o=a.left+r,s=a.top+i;if(n&&s>n.offsetTop+n.height)return!0;let c=t.elementFromPoint(o,s);if(c===e)return!1;if(!c||!sf(c))return!0;let l=t.elementsFromPoint(o,s);for(let t=0;t<l.length;++t){if(l[t]===e)return!1;if(!sf(l[t]))return!0}return!0}}function sf(e){return!!(e.closest&&e.closest(`[data-graph-overlay]`))}function cf(e,t,n,r){let i=r||Math.max(gd,Math.ceil(Math.sqrt(e*t/hd))),a=Math.max(1,Math.ceil(e/i)),o=Math.max(1,Math.ceil(t/i)),s=a*o,c=new Uint8Array(s),l=!1,u=!0;for(let r=0;r<o;++r){let o=Math.min((r+.5)*i,t-.5);for(let t=0;t<a;++t)n(Math.min((t+.5)*i,e-.5),o)?(c[r*a+t]=1,l=!0):u=!1}let d=lf(c,a,o),f,p=null;return{width:e,height:t,cell:i,cols:a,rows:o,hidden:c,clearance:d,anyHidden:l,allHidden:u,isHidden(e,t){let n=Math.floor(e/i),r=Math.floor(t/i);return n<0||r<0||n>=a||r>=o||c[r*a+n]===1},nearest(e,t,n){if(u)return null;for(let r=n;;r/=2){let n=_(e,t,r<1?0:r);if(n||r<1)return n}},center(){if(u)return null;let n=-1,r=-1,s=1/0;for(let l=0;l<o;++l)for(let o=0;o<a;++o){let u=l*a+o;if(c[u])continue;let f=(o+.5)*i,p=(l+.5)*i,m=Math.min((d[u]-.5)*i,f,p,e-f,t-p),h=Math.abs(f-e/2)+Math.abs(p-t/2);(m>r||m===r&&h<s)&&(n=u,r=m,s=h)}return n<0?null:{x:Math.min((n%a+.5)*i,e),y:Math.min((Math.floor(n/a)+.5)*i,t)}},largestRect(){if(f!==void 0)return f;if(u)return f=null;if(!l)return f={x:0,y:0,width:e,height:t};let n=uf(c,a,o);if(!n)return f=null;let r=n.c0*i,s=n.r0*i;return f={x:r,y:s,width:Math.min(e,(n.c1+1)*i)-r,height:Math.min(t,(n.r1+1)*i)-s}},spot(n,r,s=0,c=`top`,l=null){if(u)return null;let d=s,f=e-s-n,p=s,h=t-s-r;if(f<d||h<p)return null;let _=m(),v=Math.max(s,i/2),y=x(d,f),b=x(p,h);c===`bottom`&&b.reverse();for(let e=0;e<b.length;++e)for(let t=0;t<y.length;++t){let c=y[t],u=b[e],d=Math.max(0,Math.floor((c-v)/i)),f=Math.min(a-1,Math.floor((c+n+v)/i));if(g(_,d,Math.max(0,Math.floor((u-v)/i)),f,Math.min(o-1,Math.floor((u+r+v)/i)))===0&&!(l&&l.some(e=>c<e.x+e.width+s&&c+n+s>e.x&&u<e.y+e.height+s&&u+r+s>e.y)))return{x:c,y:u}}return null;function x(e,t){let n=[e];for(let r=Math.ceil(e/i);r*i<t;++r)r*i>e&&n.push(r*i);return t>e&&n.push(t),n}},boxCovered(e,t,n,r,s=i/2){if(!l)return!1;let c=Math.max(0,Math.floor((e-s)/i)),u=Math.min(a-1,Math.floor((e+n+s)/i)),d=Math.max(0,Math.floor((t-s)/i)),f=Math.min(o-1,Math.floor((t+r+s)/i));return u<c||f<d?!1:g(m(),c,d,u,f)>0}};function m(){return p||=h()}function h(){let e=new Uint32Array((a+1)*(o+1));for(let t=0;t<o;++t){let n=0;for(let r=0;r<a;++r)n+=c[t*a+r],e[(t+1)*(a+1)+r+1]=e[t*(a+1)+r+1]+n}return e}function g(e,t,n,r,i){let o=a+1;return e[(i+1)*o+r+1]-e[n*o+r+1]-e[(i+1)*o+t]+e[n*o+t]}function _(n,r,s){let l=s>0?s/i+1:1,u=s,f=s,p=e-s,m=t-s;if(u>p||f>m)return null;let h=null,g=1/0;for(let e=0;e<o;++e){let t=Math.max(e*i,f),o=Math.min((e+1)*i,m);if(t>o)continue;let s=Math.min(Math.max(r,t),o),_=s-r;if(!(_*_>=g))for(let t=0;t<a;++t){let r=e*a+t;if(c[r]||d[r]<l)continue;let o=Math.max(t*i,u),f=Math.min((t+1)*i,p);if(o>f)continue;let m=Math.min(Math.max(n,o),f),v=(m-n)*(m-n)+_*_;v<g&&(g=v,h={x:m,y:s})}}return h}}function lf(e,t,n){let r=65535,i=new Uint16Array(t*n);for(let t=0;t<i.length;++t)i[t]=e[t]?0:r;for(let e=0;e<n;++e)for(let n=0;n<t;++n){let a=e*t+n;if(!i[a])continue;let o=i[a];n>0&&(o=Math.min(o,i[a-1]+1)),e>0&&(o=Math.min(o,i[a-t]+1),n>0&&(o=Math.min(o,i[a-t-1]+1)),n<t-1&&(o=Math.min(o,i[a-t+1]+1))),i[a]=Math.min(o,r)}for(let e=n-1;e>=0;--e)for(let a=t-1;a>=0;--a){let o=e*t+a;if(!i[o])continue;let s=i[o];a<t-1&&(s=Math.min(s,i[o+1]+1)),e<n-1&&(s=Math.min(s,i[o+t]+1),a<t-1&&(s=Math.min(s,i[o+t+1]+1)),a>0&&(s=Math.min(s,i[o+t-1]+1))),i[o]=Math.min(s,r)}return i}function uf(e,t,n){let r=new Int32Array(t),i=new Int32Array(t+1),a=null,o=0;for(let s=0;s<n;++s){for(let n=0;n<t;++n)r[n]=e[s*t+n]?0:r[n]+1;let n=0;for(let e=0;e<=t;++e){let c=e<t?r[e]:0;for(;n>0&&r[i[n-1]]>=c;){let t=r[i[--n]],c=n>0?i[n-1]+1:0,l=t*(e-c);l>o&&(o=l,a={c0:c,c1:e-1,r0:s-t+1,r1:s})}i[n++]=e}}return a}var df=6;function ff(e,t,n,r,i,a,o={}){if(a.fill(0,0,t),t<2)return a;let s=1/0,c=1/0,l=1/0,u=-1/0,d=-1/0,f=-1/0;for(let n=0,r=0;n<t;++n,r+=4){let t=e[r],n=e[r+1],a=i?e[r+2]:0;t<s&&(s=t),t>u&&(u=t),n<c&&(c=n),n>d&&(d=n),a<l&&(l=a),a>f&&(f=a)}if(!(u>=s))return a;let p=u-s,m=d-c,h=i?f-l:0,g=Math.max(pf(e,t,s,c,l,p,m,h,i,o)*1.5,mf(r,t,o)/df);if(!(g>0))return a;let _=1;for(;_<2*t;)_*=2;let v=_-1;(!o.start||o.start.length<_+1)&&(o.start=new Int32Array(_+1),o.fill=new Int32Array(_)),(!o.cellOf||o.cellOf.length<t)&&(o.cellOf=new Int32Array(t*3),o.order=new Int32Array(t));let y=o.start,b=o.fill,x=o.cellOf,S=o.order;y.fill(0,0,_+1);let C=(e,t,n)=>(Math.imul(e,73856093)^Math.imul(t,19349663)^Math.imul(n,83492791))&v;for(let n=0,r=0;n<t;++n,r+=4){let t=Math.floor((e[r]-s)/g),a=Math.floor((e[r+1]-c)/g),o=i?Math.floor((e[r+2]-l)/g):0;x[3*n]=t,x[3*n+1]=a,x[3*n+2]=o,y[C(t,a,o)+1]+=1}for(let e=0;e<_;++e)y[e+1]+=y[e];b.set(y.subarray(0,_));for(let e=0;e<t;++e)S[b[C(x[3*e],x[3*e+1],x[3*e+2])]++]=e;for(let o=0,s=0;o<t;++o,s+=4){let t=r[o];if(!(t>0))continue;let c=Math.min(df,Math.ceil(t/g)),l=e[s],u=e[s+1],d=i?e[s+2]:0,f=n[o],p=x[3*o],m=x[3*o+1],h=x[3*o+2],_=t*t;for(let t=0;t<=c;++t){let r=(t-1)*g;if(t>1&&r*r>=_)break;let a=i?h-t:0,s=i?h+t:0;for(let r=a;r<=s;++r){let a=i&&Math.abs(r-h)===t;for(let s=m-t;s<=m+t;++s){let c=a||Math.abs(s-m)===t||t===0?1:2*t;for(let a=p-t;a<=p+t;a+=c){let t=C(a,s,r);for(let r=y[t],a=y[t+1];r<a;++r){let t=S[r];if(t===o||n[t]<f)continue;let a=t*4,s=e[a]-l,c=e[a+1]-u,p=i?e[a+2]-d:0,m=s*s+c*c+p*p;m<_&&(_=m)}}}}}_<t*t&&(a[o]=Math.sqrt(_))}return a}function pf(e,t,n,r,i,a,o,s,c,l){let u=c?16:32,d=c?u*u*u:u*u;(!l.bins||l.bins.length<d)&&(l.bins=new Int32Array(d));let f=l.bins;f.fill(0,0,d);let p=Math.max(a,1e-9)/u,m=Math.max(o,1e-9)/u,h=Math.max(s,1e-9)/u;for(let a=0,o=0;a<t;++a,o+=4){let t=Math.min(u-1,Math.floor((e[o]-n)/p)),a=Math.min(u-1,Math.floor((e[o+1]-r)/m)),s=c?Math.min(u-1,Math.floor((e[o+2]-i)/h)):0;f[(s*u+a)*u+t]+=1}let g=Array.from(f.subarray(0,d)).filter(e=>e>0).sort((e,t)=>t-e),_=1;for(let e=0,n=0;e<g.length&&(n+=g[e],_=g[e],!(n>=t/2));++e);let v=c?p*m*h:p*m;return(c?Math.cbrt:Math.sqrt)(v/_)}function mf(e,t,n){n.sample||=new Float32Array(1024);let r=n.sample,i=Math.min(t,r.length),a=t/i;for(let t=0;t<i;++t)r[t]=e[Math.floor(t*a)];return r.subarray(0,i).sort()[i>>1]}var hf={dark:{nodeColor:0x90f8fcff,linkColor:0xffffff10,styles:{pointedColor:0xffffffff,selectedColor:0xffc24bff,ringHalo:204},node:`#90f8fc`,link:0xffffff00,linkInk:.25,text:0xe6ebf2ff,pointedRing:0xffffffff,selectedRing:0xffc24bff,focusedRing:0x7fe7efff,labelColor:0xffffffff,labelHalo:0xc2952e6,panel:`rgba(9,22,44,0.96)`,panelText:`#e8f1ff`,panelBorder:`rgba(255,255,255,0.18)`,panelShadow:`0 2px 10px rgba(0,0,0,0.45)`,field:`rgba(0,0,0,0.35)`,fieldBorder:`rgba(255,255,255,0.3)`,chosen:`rgba(255,255,255,0.16)`,box:`rgba(255,255,255,0.08)`,boxBorder:`rgba(255,255,255,0.85)`},light:{nodeColor:0xb7a8aff,linkColor:455357232,styles:{pointedColor:286795775,selectedColor:0xb45309ff,ringHalo:0xffffffcc},node:`#0b7a8a`,link:455357184,linkInk:.35,text:455357439,pointedRing:286795775,selectedRing:0xb45309ff,focusedRing:0xe7490ff,labelColor:455357439,labelHalo:0xffffffe6,panel:`rgba(255,255,255,0.97)`,panelText:`#1b2433`,panelBorder:`rgba(27,36,51,0.2)`,panelShadow:`0 2px 10px rgba(27,36,51,0.18)`,field:`rgba(27,36,51,0.04)`,fieldBorder:`rgba(27,36,51,0.35)`,chosen:`rgba(27,36,51,0.1)`,box:`rgba(27,36,51,0.06)`,boxBorder:`rgba(27,36,51,0.8)`}};function gf(e){if(!Object.prototype.hasOwnProperty.call(hf,e))throw Error(`Unknown theme: `+e+". Expected `dark` or `light`");return hf[e]}function _f(e){return np(tp(e))>.179?`light`:`dark`}function ep(e,t){let n=gf(t),r=e.style;r.background=n.panel,r.color=n.panelText,r.border=`1px solid `+n.panelBorder,r.boxShadow=n.panelShadow}function tp(e){let t=e.replace(`#`,``);return t.length===3&&(t=t.split(``).map(e=>e+e).join(``)),[0,2,4].map(e=>parseInt(t.slice(e,e+2),16))}function np(e){let[t,n,r]=e.map(e=>(e/=255)<=.03928?e/12.92:((e+.055)/1.055)**2.4);return .2126*t+.7152*n+.0722*r}var rp={distance:{mouse:3,pen:6},time:120},ip=20,ap={name:`hover`,attach(e,t={}){let n=null,r=null,i=0,a=null,o=t.rest===!1?null:Object.assign({},rp,t.rest||{}),s=t.stillReach===void 0?ip:t.stillReach,c=!o,l=null,u=0;return e.input.add({name:`hover`,priority:0,hover(e){(n=e)?o&&((!l||Math.hypot(n.x-l.x,n.y-l.y)>=m(n))&&(l={x:n.x,y:n.y,t:performance.now()},c=!1),c||h()):(c=!o,l=null,g()),i||=requestAnimationFrame(d)}}),e.onFrame(e=>{n&&(e.positions||e.camera||e.structure)&&f(!0)}),e.provide(`litAt`,(e,t)=>r&&n&&Math.hypot(e-n.x,t-n.y)<=m(n)?r:null),{get:()=>r?r.node:null,dispose(){i&&cancelAnimationFrame(i),i=0,g(),n=null,v(null)}};function d(){i=0,f(!1)}function f(t){let i=null;n&&!e.input.dragging()&&(i=t&&c&&r&&p(r.node)?r:e.pick(n.x,n.y,{pointerType:n.pointerType,width:n.width,sticky:r?r.node:null})),i&&r&&i.node===r.node?r=i:v(c||!i?i:null),y(i)}function p(t){let r=e.get?e.get(`labelTargets`):null,i=r?r.boxOf(t):null;if(i&&n.x>=i.x&&n.x<=i.x+i.width&&n.y>=i.y&&n.y<=i.y+i.height)return!0;let a=e.discsOf?e.discsOf([t])[0]:null;return!!a&&Math.hypot(a.x-n.x,a.y-n.y)-a.radius<=s}function m(e){let t=o.distance;return typeof t==`number`?t:t[e.pointerType]||t.mouse||3}function h(){u||=setTimeout(_,Math.max(10,l.t+o.time-performance.now()))}function g(){clearTimeout(u),u=0}function _(){u=0,n&&l&&!c&&(performance.now()-l.t>=o.time-1?(c=!0,f(!1)):h())}function v(i){let o=r?r.node:null,s=i?i.node:null;if(r=i,o===s)return;o&&(e.flags.set(o.id,1,!1),b());let c=e.emit(`hover`,{node:s,previous:o,id:s?s.id:void 0,row:i?i.row:-1,hit:i,x:n?n.x:0,y:n?n.y:0,clientX:n?n.clientX:0,clientY:n?n.clientY:0,pointerType:n?n.pointerType:null,originalEvent:n?n.originalEvent:null});s&&!c.defaultPrevented&&(e.flags.set(s.id,1,!0),t.holdStill&&function(t){let n=e.layout;a={node:t,layout:n,wasPinned:n.isNodePinned(t)},n.pinNode(t,!0)}(s))}function y(t){if(!n){e.setCursor(null);return}let r=e.input.claimant({id:-1,pointerType:n.pointerType,button:0,x:n.x,y:n.y,downX:n.x,downY:n.y,shiftKey:n.shiftKey,altKey:n.altKey,ctrlKey:n.ctrlKey,metaKey:n.metaKey,hit:t,node:t?t.node:null}),i=r&&r.cursor?r.cursor:t?`pointer`:null;e.setCursor(i)}function b(){a&&=(a.layout===e.layout&&e.graph.getNode(a.node.id)&&!e.flags.has(a.node.id,e.FLAGS.DRAGGED)&&a.layout.pinNode(a.node,a.wasPinned),null)}}},op={name:`select`,attach(e,t={}){let n=new Set,r=null;return e.input.add({name:`select`,priority:30,cursor:`crosshair`,press:e=>t.box!==!1&&e.button===0&&e.shiftKey,longpress(e){return t.box===!1||e.button!==0||e.node||r?!1:(o(e),!0)},dragstart(e){r||o(e)},up(e){r&&r.pointerId===e.id&&s()},drag(e){r&&r.pointerId===e.id&&(r.x1=e.x,r.y1=e.y,r.clientX1=e.clientX,r.clientY1=e.clientY,u(),r.frame||(r.frame=requestAnimationFrame(c)))},dragend(t){if(!r||r.pointerId!==t.id)return;let n=new Set(r.base);e.nodesInRect(r.x0,r.y0,r.x1,r.y1).forEach(e=>n.add(e.id)),d(),i(n,t)},cancel(e){r&&r.pointerId===e.id&&s()},tap(e){if(e.button!==0)return!1;let t=e.metaKey||e.ctrlKey;if(!e.node)return!e.shiftKey&&!t&&n.size&&i(new Set,e),!1;let r=e.node.id,a;return t?(a=new Set(n)).has(r)?a.delete(r):a.add(r):a=e.shiftKey?new Set(n).add(r):new Set([r]),i(a,e),!1},key(t){return t.key===`Escape`?r?(e.input.cancel(r.pointerId),!0):n.size?(i(new Set,t),!0):!1:!1}}),e.graph.on(`changed`,f),{get(){let t=[];return n.forEach(n=>{let r=e.graph.getNode(n);r&&t.push(r)}),t},set(e){return i(new Set(Array.from(e||[],sp)),null)},clear(){return i(new Set,null)},has(e){return n.has(sp(e))},dispose(){r&&e.input.cancel(r.pointerId),e.graph.off(`changed`,f),a(new Set),n.clear()}};function i(t,r){t.forEach(n=>{e.graph.getNode(n)||t.delete(n)});let i=[],o=[];return t.forEach(e=>{n.has(e)||i.push(e)}),n.forEach(e=>{t.has(e)||o.push(e)}),!i.length&&!o.length?(a(t),!0):e.emit(`select`,{nodes:p(t),added:p(i),removed:p(o),node:r&&r.node?r.node:null,pointerType:r?r.pointerType:null,originalEvent:r?r.originalEvent||r.event||r:null}).defaultPrevented?(a(n),!1):(n=t,a(n),!0)}function a(t){e.flags.ids(2).forEach(n=>{t.has(n)||e.flags.set(n,2,!1)}),t.forEach(t=>e.flags.set(t,2,!0))}function o(t){let i=t.shiftKey||t.metaKey||t.ctrlKey;r={pointerId:t.id,base:i?new Set(n):new Set,x0:t.downX,y0:t.downY,x1:t.x,y1:t.y,clientX0:t.downClientX,clientY0:t.downClientY,clientX1:t.clientX,clientY1:t.clientY,element:l(),frame:0},u(),e.setCursor(`crosshair`,2)}function s(){let e=n;d(),a(e)}function c(){if(!r)return;r.frame=0;let t=new Set(r.base);e.nodesInRect(r.x0,r.y0,r.x1,r.y1).forEach(e=>t.add(e.id)),a(t)}function l(){if(typeof document>`u`)return null;let n=document.createElement(`div`),r=gf(e.view.getTheme());return n.style.cssText=`position:fixed;pointer-events:none;z-index:2147483647;box-sizing:border-box;border:1px solid `+r.boxBorder+`;background:`+r.box+`;`+(t.boxStyle||``),document.body.appendChild(n),n}function u(){if(!r.element)return;let e=Math.min(r.clientX0,r.clientX1),t=Math.min(r.clientY0,r.clientY1),n=Math.abs(r.clientX1-r.clientX0),i=Math.abs(r.clientY1-r.clientY0),a=r.element.style;n<2&&i<2?(a.left=r.clientX0-12+`px`,a.top=r.clientY0-12+`px`,a.width=a.height=`24px`,a.borderRadius=`50%`):(a.borderRadius=`0`,a.left=e+`px`,a.top=t+`px`,a.width=n+`px`,a.height=i+`px`)}function d(){r.frame&&cancelAnimationFrame(r.frame),r.element&&r.element.parentNode&&r.element.parentNode.removeChild(r.element),r=null,e.setCursor(null)}function f(e){e.forEach(e=>{e.changeType===`remove`&&e.node&&n.delete(e.node.id)})}function p(t){let n=[];return t.forEach(t=>{let r=e.graph.getNode(t);r&&n.push(r)}),n}}};function sp(e){return e&&typeof e==`object`&&`id`in e?e.id:e}var cp=`position:fixed;z-index:2147483646;max-width:280px;padding:6px 8px;border-radius:4px;font:12px/1.4 system-ui,-apple-system,"Segoe UI",sans-serif;pointer-events:auto;user-select:text;-webkit-user-select:text;overflow-wrap:anywhere;display:none;touch-action:pan-y;`,lp=14,up=8,dp=200,fp=280,pp=300,mp=12,hp=120,gp=[`below-right`,`above-right`,`below-left`,`above-left`],_p=10,em=12,tm=500,nm=560,rm=150,im=150,am=[{width:220,height:110},{width:160,height:72}];function om(e,t,n,r){let i=e.endsWith(`right`),a=e.startsWith(`below`),o=Math.max(lp,(t.rx||0)+up),s=Math.min(lp,28-(t.ry||0));return{x:i?t.x+o:t.x-o-n,y:a?t.y+s:t.y-s-r,width:n,height:r}}function sm(e,t,n){let r=e.x,i=e.x,a=e.y,o=e.y;for(let e=0;e<t.length;++e){let s=t[e];s.x<0||s.y<0||s.x>n.width||s.y>n.height||(s.x<r&&(r=s.x),s.x>i&&(i=s.x),s.y<a&&(a=s.y),s.y>o&&(o=s.y))}return{left:r-_p,right:i+_p,top:a-_p,bottom:o+_p}}function cm(e,t){let n=0;for(let r=0;r<t.length;++r)lm(t[r],e,e.width,e.height,_p)&&(n+=1);return n}function lm(e,t,n,r,i){return e.x>=t.x-i&&e.x<=t.x+n+i&&e.y>=t.y-i&&e.y<=t.y+r+i}var um={name:`inspect`,attach(e,t={}){let n=t.content||(t=>dm(t,e.graph,e.labelOf?e.labelOf(t):void 0)),r=null,i=null,a=null,o=null,s=null,c=!1,l=null,u=0,d=0,f=-1/0,p=t.delay===void 0?fp:t.delay;return t.hover!==!1&&e.on(`hover`,function(e){if(l=e.node,!(s&&s.pinned)){if(clearTimeout(u),clearTimeout(d),e.node){if(s&&s.source===`hover`||performance.now()-f<pp||p<=0)m(e.node,!1,`hover`);else{let t=e.node;d=setTimeout(()=>{l===t&&!(s&&s.pinned)&&m(t,!1,`hover`)},p)}}else s&&s.source===`hover`&&(u=setTimeout(()=>{!c&&!l&&s&&s.source===`hover`&&h()},dp))}}),e.on(`focus`,e=>{s&&s.pinned||(e.node?m(e.node,!1,`focus`):s&&s.source===`focus`&&h())}),e.input.add({name:`inspect`,priority:25,tap(e){return t.tap===!1||e.button!==0||(e.node?m(e.node,!0,`tap`):s&&h()),!1},key(e){return e.key!==`Escape`||!s?!1:(h(),!0)}}),e.onFrame(()=>{s&&_()}),e.onVisibleAreaChange&&e.onVisibleAreaChange(()=>{s&&(s.size=0,e.requestFrame())}),e.graph.on(`changed`,E),{show:e=>m(e,!0,`api`),hide:h,get:()=>s?s.node:null,dispose(){clearTimeout(u),clearTimeout(d),e.graph.off(`changed`,E),r&&r.parentNode&&r.parentNode.removeChild(r),r=null,s=null}};function m(t,r,a){if(!t)return h();let o=n(t);if(o==null)return h();T(),i!==e.view.getTheme()&&w(),s&&s.node===t||g(o);let c=s&&s.node===t;s={node:t,pinned:r,source:a,side:c?s.side:null,narrow:c?s.narrow:null,size:c?s.size:0},_()}function h(){clearTimeout(u),s&&s.source===`hover`&&(f=performance.now()),s=null,r&&(r.style.display=`none`)}function g(e){if(r.textContent=``,typeof e==`string`){r.textContent=e;return}if(e&&e.nodeType){r.appendChild(e);return}let t=document.createElement(`div`);if(t.style.cssText=`font-weight:600;margin-bottom:2px;`,t.textContent=e.title,r.appendChild(t),!e.rows.length)return;let n=document.createElement(`div`);n.style.cssText=`display:grid;grid-template-columns:auto 1fr;column-gap:8px;`,e.rows.forEach(([e,t])=>{let r=document.createElement(`div`);r.style.cssText=`opacity:0.65;white-space:nowrap;`,r.textContent=e;let i=document.createElement(`div`);i.textContent=t,n.appendChild(r),n.appendChild(i)}),r.appendChild(n)}function _(){let t=e.layout;if(!t||!t.getBody(s.node.id))return h();let n=t.getNodePosition(s.node.id),i=e.toScreen(n.x,n.y||0,n.z||0);if(!i){r.style.display=`none`;return}let a=e.scene.getDrawContext().canvas.getBoundingClientRect();if(i.x<0||i.y<0||i.x>a.width||i.y>a.height){r.style.display=`none`;return}r.style.display=`block`;let o=e.discsOf?e.discsOf([s.node])[0]:null;i={x:i.x,y:i.y,rx:o?(o.width||2*o.radius)/2:0,ry:o?(o.height||2*o.radius)/2:0};let c=a.width<nm;c!==s.narrow&&(s.narrow=c,s.size=0);let l=e.visibleArea?e.visibleArea():null;l&&(l.allHidden||l.width!==a.width||l.height!==a.height)&&(l=null);let u=C(s.node),d=af(a,r),f=e.get(`labelTargets`),p=f?f.boxOf(s.node):null,m=p?d.concat([p]):d,g=v(a,c),_=null;for(let e=Math.min(s.size||0,g.length-1);e<g.length&&!_;++e)y(g[e]),_=b(i,a,l,u,m,c),s.size=e;if(!_&&d.length)r.style.display=`none`;else{if(!_){let e=r.offsetWidth,t=r.offsetHeight,n=om(`below-right`,i,e,t);n.x+e>a.width&&(n.x=om(`below-left`,i,e,t).x),n.y+t>a.height&&(n.y=om(`above-right`,i,e,t).y),_={side:null,box:{x:Math.max(0,n.x),y:Math.max(0,n.y)}}}x(),s.side=_.side,r.style.left=a.left+_.box.x+`px`,r.style.top=a.top+_.box.y+`px`}}function v(e,t){if(!t)return[{width:0,height:0}].concat(am);let n=Math.max(160,Math.min(280,e.width-im));return[rm].concat(am.map(e=>e.height)).map(e=>({width:n,height:e}))}function y(e){let t=e.width?e.width+`px`:a.maxWidth,n=e.height?e.height+`px`:a.maxHeight;r.style.maxWidth!==t&&(r.style.maxWidth=t),r.style.maxHeight!==n&&(r.style.maxHeight=n,r.style.overflowY=n?`auto`:``)}function b(e,t,n,i,a,o){let c=r.offsetWidth,l=r.offsetHeight,u=e=>!a.some(t=>e.x<t.x+t.width&&e.x+c>t.x&&e.y<t.y+t.height&&e.y+l>t.y),d=null;if((o?[]:gp).forEach(r=>{let a=om(r,e,c,l);if(a.x<0||a.y<0||a.x+c>t.width||a.y+l>t.height||n&&n.boxCovered(a.x,a.y,c,l)||!u(a))return;let o=cm(a,i)+(r===s.side?-.5:0);(!d||o<d.cost)&&(d={side:r,box:a,cost:o})}),!o&&(!d||d.cost>0)){let r=sm(e,i,t);[{x:r.right+lp,y:e.y-l/2},{x:r.left-lp-c,y:e.y-l/2},{x:e.x-c/2,y:r.bottom+lp},{x:e.x-c/2,y:r.top-lp-l}].forEach(r=>{let a={x:Math.min(Math.max(r.x,0),t.width-c),y:Math.min(Math.max(r.y,0),t.height-l),width:c,height:l};if(a.x<0||a.y<0||lm(e,a,c,l,lp)||n&&n.boxCovered(a.x,a.y,c,l)||!u(a))return;let o=cm(a,i)+(s.side===`hood`?-.5:0),f=Math.hypot(a.x+c/2-e.x,a.y+l/2-e.y);(!d||o<d.cost||o===d.cost&&d.side===`hood`&&f<d.far)&&(d={side:`hood`,box:a,cost:o,far:f})})}if(!d||d.cost>0){let r={x:e.x-lp,y:e.y-lp,width:28,height:28},o=n?n.spot(c,l,em,`bottom`,a.concat([r])):{x:em,y:t.height-l-em};if(o&&o.y>=0&&!lm(e,o,c,l,lp)&&u(o)){let e={x:o.x,y:o.y,width:c,height:l},t=cm(e,i)+(s.side===`dock`?-.5:0);(!d||t<d.cost)&&(d={side:`dock`,box:e,cost:t})}}return d}function x(){if(!r)return;if(!(r.scrollHeight-r.clientHeight-r.scrollTop>1)){o&&(o.style.display=`none`);return}o||(o=document.createElement(`div`),o.setAttribute(`aria-hidden`,`true`)),o.parentNode!==r&&r.appendChild(o);let e=getComputedStyle(r),t=e.backgroundColor,n=(t.match(/[\d.]+/g)||[0,0,0]).slice(0,3).join(`,`);o.style.cssText=`display:block;position:sticky;pointer-events:none;height:28px;bottom:-`+e.paddingBottom+`;margin:-28px -`+e.paddingRight+` -`+e.paddingBottom+` -`+e.paddingLeft+`;background:linear-gradient(to bottom, rgba(`+n+`,0), `+t+`);`}function S(t){let n=t.deltaMode;!t.ctrlKey&&!t.metaKey&&r.scrollHeight-r.clientHeight>1||(t.preventDefault(),e.scene.getDrawContext().canvas.dispatchEvent(new WheelEvent(`wheel`,{deltaMode:n,deltaX:t.deltaX,deltaY:t.deltaY,deltaZ:t.deltaZ,clientX:t.clientX,clientY:t.clientY,screenX:t.screenX,screenY:t.screenY,ctrlKey:t.ctrlKey,shiftKey:t.shiftKey,altKey:t.altKey,metaKey:t.metaKey,bubbles:!0,cancelable:!0})))}function C(t){let n=[],r=e.layout;return e.graph.forEachLinkedNode(t.id,i=>{if(n.length>=tm||i.id===t.id||!r.getBody(i.id))return;let a=r.getNodePosition(i.id),o=e.toScreen(a.x,a.y||0,a.z||0);o&&n.push(o)}),n}function w(){i=e.view.getTheme(),ep(r,i),t.style&&(r.style.cssText+=`;`+t.style)}function T(){r||(r=document.createElement(`div`),r.setAttribute(`role`,`tooltip`),r.setAttribute(`data-graph-overlay`,``),r.style.cssText=cp,w(),a={maxWidth:r.style.maxWidth,maxHeight:r.style.maxHeight},t.className&&(r.className=t.className),r.addEventListener(`scroll`,x,{passive:!0}),r.addEventListener(`wheel`,S,{passive:!1}),r.addEventListener(`pointerenter`,()=>{c=!0,clearTimeout(u)}),r.addEventListener(`pointerleave`,()=>{c=!1,s&&s.source===`hover`&&!l&&h()}),document.body.appendChild(r))}function E(e){s&&e.forEach(e=>{e.changeType===`remove`&&e.node&&s&&e.node.id===s.node.id&&h()})}}};function dm(e,t,n){let r=[],i=String(n??e.id);i!==String(e.id)&&r.push([`id`,String(e.id)]);let a=0;t&&t.forEachLinkedNode&&t.forEachLinkedNode(e.id,()=>{a+=1}),r.push([`links`,String(a)]);let o=e.data;if(o!=null){if(typeof o==`object`&&!Array.isArray(o)){let e=Object.keys(o);e.slice(0,mp).forEach(e=>r.push([e,fm(o[e])])),e.length>mp&&r.push([`…`,`${e.length-mp} more`])}else r.push([`data`,fm(o)])}return{title:i,rows:r}}function fm(e){let t;if(typeof e==`number`)t=String(Number.isInteger(e)?e:+e.toPrecision(6));else if(typeof e==`string`)t=e;else{try{t=JSON.stringify(e)}catch{t=String(e)}t===void 0&&(t=String(e))}return t.length>hp?t.slice(0,119)+`…`:t}var pm={ArrowRight:{x:1,y:0,name:`to the right`},ArrowLeft:{x:-1,y:0,name:`to the left`},ArrowUp:{x:0,y:-1,name:`above`},ArrowDown:{x:0,y:1,name:`below`}},mm=10,hm=1,gm=`wheel`,_m={zoom:[`Wheel, pinch`,`zoom`],pan:[`Wheel`,`pans; a pinch or Cmd/Ctrl + wheel zooms`],auto:[`Wheel, pinch`,`zoom; a trackpad’s two-finger swipe sideways pans`]},eh=[[`Drag a node or its label`,`moves it; what lights up is what moves`],[`Drag the background`,`pans a 2D drawing and turns a 3D one; a right or middle drag pans`],[`Two fingers`,`pan and pinch to zoom, twist to roll (3D); also while one holds a node`],gm,[`Double click or tap`,`zoom in; a two-finger tap zooms out`],[`Click or tap a node`,`its details and neighbours; Shift adds, Cmd/Ctrl toggles; the background clears`],[`Shift drag, or long press`,`on the background: a box that selects`]],th=[[`Enter`,`focus a node; on a focused node, select it (Shift adds, Cmd/Ctrl toggles)`],[`Arrows`,`nearest node in that direction`],[`] and [`,`next and previous neighbour`],[`Space`,`walk into the focused node’s neighbours`],[`Backspace`,`back to where the walk came from`],[`Shift+arrows`,`move the node (Alt: small steps); release Shift to drop it`],[`/`,`search`],[`Escape`,`close, clear, then leave the nodes`],[`WASD, + and −`,`move and zoom the camera`],[`Q E, R F`,`turn the drawing (3D)`]],nh=`position:fixed;z-index:2147483646;max-width:360px;padding:8px 10px;border-radius:4px;font:12px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif;`,rh=`position:absolute;width:1px;height:1px;margin:-1px;padding:0;border:0;overflow:hidden;clip:rect(0 0 0 0);clip-path:inset(50%);white-space:nowrap;`,ih={name:`navigate`,attach(e,t={}){let n=e.scene.getDrawContext().canvas,r=e.graph,i=null,a=!1,o=null,s=[],c=null,l=t.announce===!1?null:uh(),u=null,d=function(e,t){let n={};return t.forEach(t=>{n[t]=e.getAttribute?e.getAttribute(t):null}),n}(n,[`role`,`aria-roledescription`,`aria-label`]);n.setAttribute(`role`,`application`),n.setAttribute(`aria-roledescription`,`graph`),T(),n.addEventListener(`focus`,E),n.addEventListener(`blur`,D),r.on(`changed`,O),e.on(`tap`,e=>{e.pointerType!==`keyboard`&&e.node&&function(e){i!==e&&(g(),i=e,o=null,s=[])}(e.node)}),e.input.add({name:`navigate-escape`,priority:15,key(e){return e.key===`Escape`?c?(C(!0),!0):u?(j(),!0):!1:!1}}),e.input.add({name:`navigate`,priority:40,key:function(n){if(n.ctrlKey&&n.key!==`Enter`||n.metaKey&&n.key!==`Enter`)return!1;if(n.key===`?`)return t.help!==!1&&(A(),!0);if(n.key===`Enter`){if(!i||!a){let e=i||_();if(!e)return k(`This graph has no nodes.`),!0;p(e,i?`return`:`enter`)}else x(n);return!0}if(n.key===`Escape`)return!i||!a?!1:(m(),k(`Left the nodes. The arrow keys move the camera.`),!0);if(!i||!a)return!1;let r=pm[n.key];return r?(n.shiftKey?S(r,n.altKey?hm:mm):function(t){let n=e.screenPositions(),r=e.layout.getBody(i.id),a=r?r.index:-1,o=a>=0?ah(n,a,t):-1;o<0?k(`No node ${t.name}.`):p(n.nodes[o],`arrow`)}(r),!0):n.key===`]`||n.key===`[`?(v(n.key===`]`?1:-1),!0):n.key===` `||n.code===`Space`?(y(),!0):n.key===`Backspace`&&(b(),!0)},keyup(e){e.key===`Shift`&&c&&C(!1)},blur(){c&&C(!1)}});let f={focus:e=>p(e,`api`),get:()=>i,clear:m,announce:k,help(e){return(e===void 0?!u:e)?u||A():j(),!!u}};return e.provide(`focus`,{get:()=>i,set:(e,t)=>p(e,t||`api`),clear:m}),e.provide(`announce`,k),Object.assign(f,{dispose(){c&&C(!0),g(),j(),n.removeEventListener(`focus`,E),n.removeEventListener(`blur`,D),r.off(`changed`,O),function(e,t){Object.keys(t).forEach(n=>{t[n]===null?e.removeAttribute(n):e.setAttribute(n,t[n])})}(n,d),l&&l.parentNode&&l.parentNode.removeChild(l),l=null,i=null}});function p(t,n){if(!t||!r.getNode(t.id))return;let a=i;c&&c.node!==t&&C(!1),g(),i=t,n!==`neighbour`&&n!==`back`&&(o=null,n!==`walk`&&(s=[])),h(),e.reveal(t),e.emit(`focus`,{node:t,previous:a,reason:n,id:t.id}),k(w(t))}function m(){c&&C(!0);let t=i;g(),i=null,o=null,s=[],t&&e.emit(`focus`,{node:null,previous:t,reason:`clear`})}function h(){i&&!a&&(e.flags.set(i.id,8,!0),a=!0)}function g(){i&&a&&e.flags.set(i.id,8,!1),a=!1}function _(){let t=e.flags.ids(2);if(t.length===1&&r.getNode(t[0]))return r.getNode(t[0]);let n=e.flags.ids(1);if(n.length===1&&r.getNode(n[0]))return r.getNode(n[0]);let i=e.screenPositions(),a=e.get(`labelTargets`),o=a?new Set(a.labelled().map(e=>e.id)):null;o&&!o.size&&(o=null);let s=-1,c=1/0,l=i.width/2,u=i.height/2,d=e.visibleArea(),f=d&&d.anyHidden?d.center():null;f?(l=f.x,u=f.y):d=null;for(let e=+!o;e<2&&s<0;++e)for(let t=0;t<i.x.length;++t){if(!i.onScreen[t]||d&&d.isHidden(i.x[t],i.y[t])||e===0&&!(i.nodes[t]&&o.has(i.nodes[t].id)))continue;let n=(i.x[t]-l)*(i.x[t]-l)+(i.y[t]-u)*(i.y[t]-u);n<c&&(c=n,s=t)}if(s>=0)return i.nodes[s];let p=null,m=-1;return r.forEachNode(e=>{let t=ch(r,e);t>m&&(m=t,p=e)}),p}function v(t){if(!(o||={anchor:i,list:oh(r,i,e.labelOf),index:-1}).list.length){k(`${e.labelOf(o.anchor)} has no neighbours.`);return}let n=o.list.length;o.index=o.index<0?t>0?0:n-1:(o.index+t+n)%n,p(o.list[o.index].node,`neighbour`)}function y(){o&&i!==o.anchor&&s.push(o.anchor),o={anchor:i,list:oh(r,i,e.labelOf),index:-1},k(`${e.labelOf(i)}: ${lh(o.list.length,`neighbour`)}.`+(o.list.length?` Press ] for the first.`:``))}function b(){if(!s.length){k(o?`Back at ${e.labelOf(o.anchor)}, where the walk started.`:`Nothing to go back to.`),o&&i!==o.anchor&&p(o.anchor,`back`);return}let t=s.pop();o={anchor:t,list:oh(r,t,e.labelOf),index:-1},p(t,`back`)}function x(t){let n=i,r=e.flags.has(n.id,2);e.input.tap(n,{shiftKey:t.shiftKey,ctrlKey:t.ctrlKey,metaKey:t.metaKey,altKey:t.altKey,originalEvent:t});let a=e.flags.has(n.id,2);if(a!==r){let t=e.flags.count(2);k(`${e.labelOf(n)} ${a?`selected`:`deselected`}.`+(t>1?` ${t} selected.`:``))}}function S(t,n){let r=e.layout;if(!c){if(e.emit(`dragstart`,{node:i,nodes:[i],id:i.id,pointerType:`keyboard`}).defaultPrevented)return;let t=r.getBody(i.id),n=new Float64Array(t.pos.array.subarray(t.pos.offset,t.pos.offset+r.simulator.store.D));c={node:i,body:t,start:n,layout:r,wasPinned:r.isNodePinned(i),moved:!1},r.pinNode(i,!0),t.velocity.reset(),e.flags.set(i.id,4,!0)}let a=c.body.pos,o=c.start.length,s=a.array[a.offset],l=o>1?a.array[a.offset+1]:0,u=o>2?a.array[a.offset+2]:0,d=e.toScreen(s,l,u);if(!d)return;let f=e.fromScreen(d.x+t.x*n,d.y+t.y*n,o>2?[s,l,u]:null);if(!f)return;let p=[i.id];for(let e=0;e<o;++e)p.push(e<3?f[e]:a.array[a.offset+e]);r.setNodePosition.apply(r,p),c.moved=!0,e.view.invalidate(),e.reveal(i),e.emit(`drag`,{node:i,nodes:[i],id:i.id,pointerType:`keyboard`})}function C(n){let i=c;c=null;let{node:a,layout:o,body:s}=i;if(e.flags.set(a.id,4,!1),o===e.layout&&r.getNode(a.id)){if(n){let e=[a.id].concat(Array.from(i.start));o.setNodePosition.apply(o,e)}o.pinNode(a,i.wasPinned||!!t.pinOnDrop&&!n),s.velocity.reset(),e.view.invalidate()}e.emit(`dragend`,{node:a,nodes:[a],id:a.id,cancelled:n,pointerType:`keyboard`}),i.moved&&k(n?`Put ${e.labelOf(a)} back.`:`Moved ${e.labelOf(a)}.`)}function w(t){let n=[e.labelOf(t)+`.`],i=ch(r,t);if(o&&t!==o.anchor&&o.index>=0&&o.list[o.index].node===t){let t=o.list[o.index];n.push(`Neighbour ${o.index+1} of ${o.list.length} of ${e.labelOf(o.anchor)}`+(t.weight===null?`.`:`, link weight ${t.weight}.`))}return n.push(lh(i,`link`)+`.`),e.flags.has(t.id,2)&&n.push(`Selected.`),e.layout&&e.layout.getBody(t.id)&&e.layout.isNodePinned(t)&&n.push(`Pinned.`),n.join(` `)}function T(){n.setAttribute(`aria-label`,t.label||`Graph with ${lh(r.getNodesCount(),`node`)} and ${lh(r.getLinksCount(),`link`)}`)}function E(){let e=!1;try{e=n.matches(`:focus-visible`)}catch{e=!1}e&&(i?(h(),k(w(i))):k(`Graph with ${lh(r.getNodesCount(),`node`)} and ${lh(r.getLinksCount(),`link`)}. Enter focuses a node, slash searches, question mark lists the keys.`))}function D(){g()}function O(e){T(),e.forEach(e=>{if(e.changeType!==`remove`||!e.node)return;let t=e.node.id;i&&i.id===t&&m(),o&&(o.anchor.id===t?o=null:o.list=o.list.filter(e=>e.node.id!==t)),s=s.filter(e=>e.id!==t)})}function k(e){l&&(l.textContent=l.textContent===e?e+`\xA0`:e)}function A(){if(u)return j();u=document.createElement(`div`),u.style.cssText=nh,ep(u,e.view.getTheme()),u.setAttribute(`data-graph-overlay`,``),u.setAttribute(`role`,`dialog`),u.setAttribute(`aria-label`,`Keys and gestures`);let t=function(){let t=th.slice(),n=e.get(`fit`);return n&&n.key&&t.splice(t.length-1,0,[n.key,`fit the whole graph, and follow it`]),t}(),r=typeof matchMedia==`function`&&matchMedia(`(pointer: coarse)`).matches,i=function(){let t=e.view.getCameraOptions&&e.view.getCameraOptions();return function(e){let t=_m[e]||_m.zoom;return eh.map(e=>e===gm?t:e)}(t?t.wheel:`zoom`)}();(r?[[`Gestures`,i],[`Keys`,t]]:[[`Keys`,t],[`Gestures`,i]]).forEach(([e,t],n)=>{let r=document.createElement(`div`);r.style.cssText=`font-weight:600;margin:`+(n?`8px`:`0`)+` 0 4px;`,r.textContent=e,u.appendChild(r);let i=document.createElement(`div`);i.style.cssText=`display:grid;grid-template-columns:auto 1fr;column-gap:10px;`,t.forEach(([e,t])=>{let n=document.createElement(`div`);n.style.cssText=`white-space:nowrap;font-weight:600;`,n.textContent=e;let r=document.createElement(`div`);r.style.cssText=`opacity:0.8;`,r.textContent=t,i.appendChild(n),i.appendChild(r)}),u.appendChild(i)}),u.style.overflowY=`auto`,document.body.appendChild(u);let a=e.visibleArea&&e.visibleArea(),o=a&&a.largestRect();o&&(u.style.maxWidth=Math.max(200,Math.min(360,o.width-40))+`px`,u.style.maxHeight=Math.max(120,o.height-24-56)+`px`),rf(u,n,a,`top`),k(`Keys: `+t.map(([e,t])=>`${e}: ${t}`).join(`. `)+`. Gestures: `+i.map(([e,t])=>`${e}: ${t}`).join(`. `)+`.`)}function j(){u&&u.parentNode&&u.parentNode.removeChild(u),u=null}}};function ah(e,t,n){let r=e.x[t],i=e.y[t],a=-1,o=1/0;for(let s=0;s<e.x.length;++s){if(s===t)continue;let c=e.x[s]-r,l=e.y[s]-i;if(c!==c||l!==l)continue;let u=c*n.x+l*n.y;if(u<=.5)continue;let d=Math.abs(c*n.y-l*n.x);if(d>2*u)continue;let f=u+2*d;f<o&&(o=f,a=s)}return a}function oh(e,t,n){let r=new Map;e.forEachLinkedNode(t.id,(e,n)=>{if(e.id===t.id)return;let i=sh(n),a=r.get(e.id);a?i!==null&&(a.weight===null||i>a.weight)&&(a.weight=i,a.link=n):r.set(e.id,{node:e,link:n,weight:i})});let i=Array.from(r.values()),a=new Map;return i.forEach(t=>a.set(t.node.id,ch(e,t.node))),i.sort((e,t)=>{let r=e.weight===null?-1/0:e.weight,i=t.weight===null?-1/0:t.weight;if(r!==i)return i-r;let o=a.get(e.node.id),s=a.get(t.node.id);if(o!==s)return s-o;let c=n?n(e.node):String(e.node.id),l=n?n(t.node):String(t.node.id);return c<l?-1:+(c>l)}),i}function sh(e){let t=e&&e.data;if(typeof t==`number`)return t;if(t&&typeof t==`object`){if(typeof t.weight==`number`)return t.weight;if(typeof t.value==`number`)return t.value}return null}function ch(e,t){let n=0;return e.forEachLinkedNode(t.id,()=>{n+=1}),n}function lh(e,t){return`${e.toLocaleString(`en-US`)} ${t}${e===1?``:`s`}`}function uh(){if(typeof document>`u`)return null;let e=document.createElement(`div`);return e.setAttribute(`aria-live`,`polite`),e.setAttribute(`aria-atomic`,`true`),e.setAttribute(`data-graph-announcer`,``),e.setAttribute(`data-graph-overlay`,``),e.style.cssText=rh,document.body.appendChild(e),e}var dh=260,fh=`list-style:none;margin:4px 0 0;padding:0;overflow:auto;overscroll-behavior:contain;`,ph={width:`300px`,font:`13px`,input:`5px 7px`,option:`3px 6px`,row:`0`},mh={width:`420px`,font:`16px`,input:`9px 10px`,option:`8px`,row:`44px`},hh=0,gh={name:`search`,attach(e,t={}){let n=t.limit||8,r=t.key||`/`,i=e.scene.getDrawContext().canvas,a=null,o=null,s=`mouse`,c=e=>{s=e.pointerType||`mouse`};window.addEventListener(`pointerdown`,c,!0);let l=`graph-search-`+ ++hh;e.input.add({name:`search`,priority:35,key(e){return e.key!==r||e.ctrlKey||e.metaKey||e.altKey?!1:(p(``),!0)}}),e.graph.on(`changed`,d);let u=()=>{o&&o.root.style.display!==`none`&&setTimeout(()=>{rf(o.root,i,e.visibleArea(),`top`,dh),m()},300)};return window.addEventListener(`resize`,u),window.visualViewport&&window.visualViewport.addEventListener(`resize`,u),{open:p,close:()=>h(!1),find:e=>tg(f(),e,n).map(e=>e.node),dispose(){h(!1),e.graph.off(`changed`,d),window.removeEventListener(`resize`,u),window.visualViewport&&window.visualViewport.removeEventListener(`resize`,u),window.removeEventListener(`pointerdown`,c,!0)}};function d(){a=null}function f(){return a||=eg(e.graph,e.labelOf,t.text)}function p(t){o||g();let n=e.view.getTheme();o.theme=gf(n),ep(o.root,n),o.root.style.background=function(e){return String(e).replace(/^rgba\(([^)]*),[^,)]*\)$/,`rgb($1)`)}(o.theme.panel),o.input.style.border=`1px solid `+o.theme.fieldBorder,o.input.style.background=o.theme.field,o.input.value=t||``,o.root.style.display=`block`,rf(o.root,i,e.visibleArea(),`top`,dh),o.input.focus({preventScroll:!0}),_(),m()}function m(){if(!o||o.root.style.display===`none`||!o.list.getBoundingClientRect)return;let e=window.visualViewport,t=e?e.offsetTop+e.height:window.innerHeight,n=t-o.list.getBoundingClientRect().top-32;o.list.style.maxHeight=Math.max(88,Math.min(.6*t,n))+`px`}function h(e,t){o&&o.root.style.display!==`none`&&(o.root.style.display=`none`,o.input.setAttribute(`aria-expanded`,`false`),o.input.removeAttribute(`aria-activedescendant`),e&&i.focus&&i.focus(t?{preventScroll:!0,focusVisible:!1}:{preventScroll:!0}))}function g(){let e=typeof matchMedia==`function`&&matchMedia(`(pointer: coarse)`).matches?mh:ph,n=document.createElement(`div`);n.style.cssText=`position:fixed;z-index:2147483646;box-sizing:border-box;max-width:calc(100vw - 24px);padding:6px;border-radius:4px;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;line-height:1.4;touch-action:pan-y;width:${e.width};font-size:${e.font};`,n.setAttribute(`role`,`search`),n.setAttribute(`data-graph-overlay`,``);let r=document.createElement(`input`);r.type=`search`,r.style.cssText=`width:100%;box-sizing:border-box;border-radius:3px;color:inherit;font:inherit;outline-offset:1px;padding:${e.input};`,r.placeholder=t.placeholder||`Find a node`,r.setAttribute(`role`,`combobox`),r.setAttribute(`aria-label`,t.label||`Find a node`),r.setAttribute(`aria-autocomplete`,`list`),r.setAttribute(`aria-expanded`,`false`),r.setAttribute(`aria-controls`,l),r.autocomplete=`off`,r.spellcheck=!1;let i=document.createElement(`ul`);i.id=l,i.setAttribute(`role`,`listbox`),i.setAttribute(`aria-label`,`Matching nodes`),i.style.cssText=fh;let a=document.createElement(`div`);a.setAttribute(`aria-live`,`polite`),a.style.cssText=`opacity:0.65;font-size:12px;margin-top:3px;`,n.appendChild(r),n.appendChild(i),n.appendChild(a),document.body.appendChild(n),r.addEventListener(`input`,_),r.addEventListener(`keydown`,b),n.addEventListener(`focusout`,()=>{setTimeout(()=>{o&&!o.root.contains(document.activeElement)&&h(!1)},0)}),i.addEventListener(`pointerdown`,e=>e.preventDefault()),i.addEventListener(`click`,e=>{let t=e.target.closest(`[role=option]`);t&&x(+t.dataset.index,!0)}),o={root:n,input:r,list:i,status:a,sizes:e,matches:[],active:-1,theme:null}}function _(){let e=o.input.value,t=tg(f(),e,n);o.matches=t,o.active=t.length?0:-1,v(e)}function v(e){let{list:n,input:r,status:i,matches:a}=o;n.textContent=``,a.forEach((e,r)=>{let i=document.createElement(`li`);i.id=`${l}-${r}`,i.setAttribute(`role`,`option`),i.dataset.index=r,i.style.cssText=`display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;column-gap:8px;box-sizing:border-box;border-radius:3px;cursor:pointer;padding:${o.sizes.option};min-height:${o.sizes.row};`;let a=document.createElement(`span`);a.textContent=e.label,a.style.cssText=`min-width:0;overflow-wrap:anywhere;`;let s=document.createElement(`span`);s.textContent=t.detail?t.detail(e.node)||``:e.degree===1?`1 link`:`${e.degree} links`,s.style.cssText=`opacity:0.65;font-size:0.9em;min-width:0;overflow-wrap:anywhere;`,i.appendChild(a),i.appendChild(s),n.appendChild(i)}),r.setAttribute(`aria-expanded`,a.length?`true`:`false`),y();let s=a.total||0;i.textContent=e.trim()?s===0?`No matches`:s>a.length?`${s.toLocaleString(`en-US`)} matches, the first ${a.length} shown`:s===1?`1 match`:`${s} matches`:``}function y(){let e=o.list.children;for(let t=0;t<e.length;++t){let n=t===o.active;e[t].setAttribute(`aria-selected`,n?`true`:`false`),e[t].style.background=n?o.theme.chosen:``}o.active>=0?(o.input.setAttribute(`aria-activedescendant`,`${l}-${o.active}`),e[o.active]&&e[o.active].scrollIntoView&&e[o.active].scrollIntoView({block:`nearest`})):o.input.removeAttribute(`aria-activedescendant`)}function b(e){let t=o.matches.length;if(e.key===`ArrowDown`||e.key===`ArrowUp`){if(e.preventDefault(),!t)return;o.active=(o.active+(e.key===`ArrowDown`?1:-1)+t)%t,y()}else e.key===`Enter`?(e.preventDefault(),o.active>=0&&x(o.active,s===`touch`||s===`pen`)):e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),h(!0))}function x(t,n){let r=o.matches[t];if(!r)return;let i=o.input.value;h(!0,n);let a=r.node,s=e.get(`focus`);s?s.set(a,`search`):e.reveal(a),e.input.tap(a,{}),e.emit(`search`,{node:a,id:a.id,query:i})}}};function _h(e){let t=String(e).toLowerCase();return/[^a-z0-9 ]| {2}/.test(t)?t.normalize(`NFD`).replace(/[\u0300-\u036f'’]/g,``).replace(/[^\p{L}\p{N}]+/gu,` `).trim():t.trim()}function eg(e,t,n){let r=[];return e.forEachNode(i=>{let a=t?t(i):String(i.id),o=n?n(i):null,s=[_h(a)];(Array.isArray(o)?o:[o]).forEach(e=>{let t=e?_h(e):``;t&&s.push(t)});let c=0;e.forEachLinkedNode(i.id,()=>{c+=1}),r.push({node:i,label:a,texts:s,text:s[0],id:_h(i.id),degree:c})}),r}function tg(e,t,n=8){let r=_h(t||``),i=[];if(i.total=0,!r)return i;for(let t=0;t<e.length;++t){let a=e[t],o=ng(a,r);if(o<0)continue;i.total+=1;let s={node:a.node,label:a.label,text:a.text,degree:a.degree,rank:o,exact:a.texts.indexOf(r)>=0};if(i.length===n&&!rg(s,i[n-1]))continue;let c=i.length;for(;c>0&&rg(s,i[c-1]);)--c;i.splice(c,0,s),i.length>n&&i.pop()}return i}function ng(e,t){let n=4;for(let r=0;r<e.texts.length&&n>0;++r){let i=e.texts[r],a=i.indexOf(t);if(a<0)continue;if(a===0){n=Math.min(n,r===0?0:1);continue}let o=2;for(;a>0;a=i.indexOf(t,a+1))if(i.charCodeAt(a-1)===32){o=1;break}n=Math.min(n,o)}return n<4?n:e.id!==e.text&&e.id.indexOf(t)>=0?3:-1}function rg(e,t){return e.exact===t.exact?e.rank===t.rank?e.degree===t.degree?e.text<t.text:e.degree>t.degree:e.rank<t.rank:e.exact}var ig=2048,ag=1024,og=1;function sg(e){let t=document.createElement(`canvas`);t.width=ig,t.height=ag;let n=t.getContext(`2d`,{willReadFrequently:!0}),r=e.createTexture();e.bindTexture(e.TEXTURE_2D,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,ig,ag,0,e.RGBA,e.UNSIGNED_BYTE,null);let i=[],a=0,o=new Map,s=null,c=0;return{texture:r,width:ig,height:ag,get generation(){return c},get(e){return o.get(e)},measure(e,t){return n.font=t,n.measureText(e).width},add(e,t,r,i,a,s){let c=o.get(e);if(c)return c;let d=l(a+2,s+2);if(!d)return null;let f={x:d.x+og,y:d.y+og,width:a,height:s};n.save(),n.beginPath(),n.rect(f.x,f.y,a,s),n.clip(),n.font=r,n.textBaseline=`middle`,n.textAlign=`left`,n.lineJoin=`round`;let p=f.x+i+1,m=f.y+s/2;return i>0&&(n.lineWidth=2*i,n.strokeStyle=`#00ff00`,n.strokeText(t,p,m)),n.fillStyle=`#ff0000`,n.fillText(t,p,m),n.restore(),o.set(e,f),u(f),f},upload(){if(!s)return;let t=s.x0,i=s.y0,a=s.x1-s.x0,o=s.y1-s.y0;if(s=null,a<=0||o<=0)return;let c=n.getImageData(t,i,a,o);e.bindTexture(e.TEXTURE_2D,r),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),e.texSubImage2D(e.TEXTURE_2D,0,t,i,e.RGBA,e.UNSIGNED_BYTE,c),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1)},reset(){n.clearRect(0,0,ig,ag),i=[],a=0,o.clear(),c+=1},dispose(){e.deleteTexture(r),o.clear()}};function l(e,t){if(e>ig)return null;for(let n=0;n<i.length;++n){let r=i[n];if(r.height===t&&r.x+e<=ig){let t={x:r.x,y:r.y};return r.x+=e,t}}if(a+t>ag)return null;let n={y:a,height:t,x:e};return i.push(n),a+=t,{x:0,y:n.y}}function u(e){let t=e.x-og,n=e.y-og,r=e.x+e.width+og,i=e.y+e.height+og;s?(s.x0=Math.min(s.x0,t),s.y0=Math.min(s.y0,n),s.x1=Math.max(s.x1,r),s.y1=Math.max(s.y1,i)):s={x0:t,y0:n,x1:r,y1:i}}}var cg=`
  precision highp float;
  uniform mat4 modelViewProjection;
  uniform vec2 resolution;
  uniform float pixelRatio;
  uniform float gap;
  uniform float time;
  uniform float fadeDuration;
  uniform float dimAlpha;
  uniform vec2 pointedSize;
  uniform vec2 selectedSize;
  // Device pixels a ring adds around pointed and selected nodes (0: no ring)
  uniform vec2 rings;
  ${to}
  attribute vec2 corner; // per vertex, 0..1
  // row, diameter in scene units, side (0 right, 1 left, 2 above, 3 below), and the text's tone
  // (0 to 1), or below 0 for a label in front: -1 at its own place, -2 over the others on a plate
  attribute vec4 node;
  attribute vec2 box;    // width, height in CSS pixels
  attribute vec4 uv;     // the image in the atlas: left, top, right, bottom
  attribute vec3 fade;   // start (seconds), alpha at the start, alpha at the end

  varying vec2 vUv;
  varying float vAlpha;
  varying float vTone;
  varying float vFront;
  void main() {
    vec4 position = positionOf(node.x);
    vec4 clip = modelViewProjection * vec4(position.xyz, 1.0);
    if (clip.w <= 0.0) {
      gl_Position = NOWHERE;
      return;
    }
    vec2 center = (clip.xy / clip.w * 0.5 + 0.5) * resolution;
    // The node's radius in device pixels, as the node program draws it
    float scale = 0.5 * resolution.y * length(vec3(modelViewProjection[0][1], modelViewProjection[1][1], modelViewProjection[2][1])) / clip.w;
    float diameter = node.y * scale;
    float flags = position.w;
    if (hasFlag(flags, 2.0) > 0.5) diameter = max(diameter * selectedSize.x, selectedSize.y);
    // A pointed node is drawn larger; its label makes room only once it is in front, so a pointer
    // passing over nodes doesn't nudge their labels
    float front = 1.0 - step(-0.5, node.w);
    float pointed = isPointed(flags) * front;
    if (pointed > 0.5) diameter = max(diameter * pointedSize.x, pointedSize.y);
    float ring = pointed > 0.5 && rings.x > 0.0 ? rings.x : hasFlag(flags, 2.0) > 0.5 ? rings.y : 0.0;
    float r = 0.5 * diameter + ring + gap * pixelRatio;

    vec2 size = box * pixelRatio;
    vec2 origin;
    if (node.z < 0.5) origin = center + vec2(r, -0.5 * size.y);
    else if (node.z < 1.5) origin = center + vec2(-r - size.x, -0.5 * size.y);
    else if (node.z < 2.5) origin = center + vec2(-0.5 * size.x, r);
    else origin = center + vec2(-0.5 * size.x, -r - size.y);
    // On whole device pixels, so the image maps texel to pixel
    origin = floor(origin + 0.5);
    vec2 at = origin + corner * size;
    gl_Position = vec4(at / resolution * 2.0 - 1.0, 0.0, 1.0);
    // The atlas's rows go down, the screen's go up
    vUv = vec2(mix(uv.x, uv.z, corner.x), mix(uv.w, uv.y, corner.y));

    float t = clamp((time - fade.x) / fadeDuration, 0.0, 1.0);
    float alpha = mix(fade.y, fade.z, t);
    if (isPointed(flags) + hasFlag(flags, 2.0) + hasFlag(flags, 16.0) < 0.5) alpha *= dimAlpha;
    vAlpha = alpha;
    // Pointed and selected nodes' labels at full brightness; others at their tier's tone. A label
    // over the others (-2) is at full brightness on a plate (vTone -1)
    vTone = node.w < -1.5 ? -1.0 : front > 0.5 || isPointed(flags) + hasFlag(flags, 2.0) > 0.5 ? 1.0 : node.w;
    vFront = front;
  }`,lg=`
  precision mediump float;
  uniform sampler2D atlas;
  uniform vec4 textColor;
  uniform vec4 haloColor;
  varying vec2 vUv;
  varying float vAlpha;
  varying float vTone;
  varying float vFront;
  void main() {
    // Premultiplied: red is the text's coverage, green the halo's where the text isn't
    vec4 texel = texture2D(atlas, vUv);
    float text = texel.r;
    // A label over the others sits on a plate: its whole box in the halo's color
    float plate = vTone < 0.0 ? 1.0 : 0.0;
    // A label in front at its own place knocks out what is under its text with a full halo (its
    // node's lit links are brighter than a resting halo hides), and leaves the rest of the drawing
    float haloAlpha = vFront > 0.5 ? 1.0 : haloColor.a;
    float halo = max(texel.g * haloAlpha, plate * (1.0 - text));
    float alpha = text + halo;
    if (alpha <= 0.0) discard;
    // A dimmer tone mixes the text toward the halo (the background): a grey, not a see-through
    vec3 ink = mix(haloColor.rgb, textColor.rgb, abs(vTone));
    vec3 color = (ink * text + haloColor.rgb * halo) / alpha;
    gl_FragColor = vec4(color, alpha * textColor.a * vAlpha);
  }`,ug=new Float32Array([0,0,0,1,1,1,0,0,1,1,1,0]);function dg(e,t){let n=mi(e,cg,lg,[`corner`,`node`,`box`,`uv`,`fade`],[`modelViewProjection`,`positions`,`positionsSize`,`resolution`,`pixelRatio`,`gap`,`time`,`fadeDuration`,`dimAlpha`,`pointedSize`,`selectedSize`,`rings`,`atlas`,`textColor`,`haloColor`]),r=gi(e,ug),i=e.createBuffer(),a=0,o=n.attributes,s=n.uniforms;return{update(t,n){e.bindBuffer(e.ARRAY_BUFFER,i);let r=n*13*4;r>a&&(a=Math.max(r,2*a,1024),e.bufferData(e.ARRAY_BUFFER,a,e.DYNAMIC_DRAW)),n&&e.bufferSubData(e.ARRAY_BUFFER,0,t.subarray(0,n*13))},draw(a,l){if(!l.count)return;let{positions:u,mvp:d,drawContext:f,style:p}=a;e.useProgram(n.program),e.uniformMatrix4fv(s.modelViewProjection,!1,d),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,u.texture),e.uniform1i(s.positions,0),e.uniform2f(s.positionsSize,u.width,u.rows),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,l.atlas),e.uniform1i(s.atlas,1),e.uniform2f(s.resolution,f.width,f.height),e.uniform1f(s.pixelRatio,f.pixelRatio||1),e.uniform1f(s.gap,l.gap),e.uniform1f(s.time,l.time),e.uniform1f(s.fadeDuration,l.fade),e.uniform1f(s.dimAlpha,p.dimAlpha),e.uniform2fv(s.pointedSize,p.pointedSize),e.uniform2fv(s.selectedSize,p.selectedSize);let m=p.ringSize?p.ringSize[0]+p.ringSize[1]:0;e.uniform2f(s.rings,p.pointedRing&&p.pointedRing[3]>0?m:0,p.selectedRing&&p.selectedRing[3]>0?m:0),e.uniform4fv(s.textColor,l.textColor),e.uniform4fv(s.haloColor,l.haloColor),e.bindBuffer(e.ARRAY_BUFFER,r),e.enableVertexAttribArray(o.corner),e.vertexAttribPointer(o.corner,2,e.FLOAT,!1,0,0),t.vertexAttribDivisorANGLE(o.corner,0),e.bindBuffer(e.ARRAY_BUFFER,i),c(o.node,4,52,0),c(o.box,2,52,16),c(o.uv,4,52,24),c(o.fade,3,52,40),e.disable(e.DEPTH_TEST),t.drawArraysInstancedANGLE(e.TRIANGLES,0,6,l.count),[o.corner,o.node,o.box,o.uv,o.fade].forEach(n=>{t.vertexAttribDivisorANGLE(n,0),e.disableVertexAttribArray(n)}),e.activeTexture(e.TEXTURE0)},dispose(){e.deleteBuffer(r),e.deleteBuffer(i),e.deleteProgram(n.program)}};function c(n,r,i,a){e.enableVertexAttribArray(n),e.vertexAttribPointer(n,r,e.FLOAT,!1,i,a),t.vertexAttribDivisorANGLE(n,1)}}var fg=[`right`,`left`,`above`,`below`],pg={right:0,left:1,above:2,below:3};function mg(e,t){let n=t.gap===void 0?3:t.gap,r=t.padding===void 0?2:t.padding,i=t.margin||0,a=t.max===void 0?1/0:t.max,o=t.blocked,s=t.slack||0,c=e_(t.width,t.height,t.cell||32,i),l=t.spacing&&t.spacing.x>0&&t.spacing.y>0?t_(t.spacing,t.keep||.7):null,u=[],d=0,f={x:0,y:0,width:0,height:0};for(let t=0;t<e.length;++t){let r=e[t];if(!r.forced&&d>=a)break;if(l&&!r.forced&&l.near(r.x,r.y,!!r.anchor))continue;let i=r.anchor&&pg[r.anchor]!==void 0?r.anchor:null;for(let e=2;e>=(r.forced?0:2);--e){let t=p(r,i,e);if(t){_g(r,t,n,f),c.add(f),l&&l.add(r.x,r.y),u.push({row:r.row,anchor:t,x:f.x,y:f.y,width:f.width,height:f.height}),r.forced||(d+=1);break}}}return u;function p(e,a,l){for(let u=a?-1:0;u<fg.length;++u){let d=u<0?a:fg[u];if(!(u>=0&&d===a)&&(l===0||(_g(e,d,n,f),!(f.x<-i||f.y<-i||f.x+f.width>t.width+i||f.y+f.height>t.height+i)&&!(o&&o(f))&&!(l===2&&c.collides(f,d===a?r-s:r)))))return d}return null}}function hg(e,t,n={}){let r=n.gap===void 0?3:n.gap,i={x:0,y:0,width:0,height:0},a=fg[0],o=1/0;for(let s=0;s<fg.length;++s){_g(e,fg[s],r,i);let c=0;(n.width>0&&(i.x<0||i.y<0||i.x+i.width>n.width||i.y+i.height>n.height)||n.blocked&&n.blocked(i))&&(c+=1e12);for(let e=0;e<t.length;++e){let n=t[e],r=Math.min(i.x+i.width,n.x+n.width)-Math.max(i.x,n.x),a=Math.min(i.y+i.height,n.y+n.height)-Math.max(i.y,n.y);r>0&&a>0&&(c+=r*a*(n.weight||1))}c<o&&(o=c,a=fg[s])}return a}function gg(e,t,n){for(let r=e.length-1;r>=0;--r){let i=e[r];if(t>=i.x&&t<=i.x+i.width&&n>=i.y&&n<=i.y+i.height)return{node:i.node,x:i.disc?i.disc.x:t,y:i.disc?i.disc.y:n,radius:i.disc?i.disc.radius:0,front:!!i.front}}return null}function _g(e,t,n,r){let i=e.width,a=e.height,o=e.radius+n;return t===`right`?(r.x=e.x+o,r.y=e.y-a/2):t===`left`?(r.x=e.x-o-i,r.y=e.y-a/2):t===`above`?(r.x=e.x-i/2,r.y=e.y-o-a):(r.x=e.x-i/2,r.y=e.y+o),r.width=i,r.height=a,r}function e_(e,t,n,r){let i=-r,a=-r,o=Math.max(1,Math.ceil((e+2*r)/n)),s=Math.max(1,Math.ceil((t+2*r)/n)),c=Array(o*s),l=[];return{add(e){let t=l.length/4;l.push(e.x,e.y,e.x+e.width,e.y+e.height),u(e,0,e=>((c[e]||(c[e]=[])).push(t),!1))},collides(e,t){let n=e.x-t,r=e.y-t,i=e.x+e.width+t,a=e.y+e.height+t;return u(e,t,e=>{let t=c[e];if(!t)return!1;for(let e=0;e<t.length;++e){let o=t[e]*4;if(l[o]<i&&l[o+2]>n&&l[o+1]<a&&l[o+3]>r)return!0}return!1})}};function u(e,t,r){let c=r_(Math.floor((e.x-t-i)/n),o),l=r_(Math.floor((e.x+e.width+t-i)/n),o),u=r_(Math.floor((e.y-t-a)/n),s),d=r_(Math.floor((e.y+e.height+t-a)/n),s);for(let e=u;e<=d;++e)for(let t=c;t<=l;++t)if(r(e*o+t))return!0;return!1}}function t_(e,t){let n=e.x,r=e.y,i=new Map;return{add(e,t){let a=n_(Math.floor(e/n),Math.floor(t/r)),o=i.get(a);o||i.set(a,o=[]),o.push(e,t)},near(e,a,o){let s=o?t*t:1,c=Math.floor(e/n),l=Math.floor(a/r);for(let t=-1;t<=1;++t)for(let o=-1;o<=1;++o){let u=i.get(n_(c+t,l+o));if(u)for(let t=0;t<u.length;t+=2){let i=(u[t]-e)/n,o=(u[t+1]-a)/r;if(i*i+o*o<s)return!0}}return!1}}}function n_(e,t){return e*100003+t}function r_(e,t){return e<0?0:e>=t?t-1:e}function i_(e,t,n,r=`degree`){let i=new Float64Array(n).fill(-1/0);return r===`pagerank`?c_(e,t,n,i):(e.forEachNode(a=>{let o=t(a.id);if(o<0||o>=n)return;let s;if(typeof r==`function`)s=+r(a);else if(r===`degree`)s=0,e.forEachLinkedNode(a.id,()=>{s+=1});else{let e=a.data&&a.data[r];s=typeof e==`number`?e:+e}i[o]=Number.isFinite(s)?s:0}),i)}function a_(e){let t=new Uint32Array(e.length),n=new Uint32Array(e.length);for(let e=0;e<t.length;++e)t[e]=e,n[e]=s_(e);return t.sort((t,r)=>e[r]-e[t]||n[t]-n[r]||t-r),t}function o_(e,t,n,r){let i=new Uint8Array(t.length),a=n.map(e=>{let t=Math.ceil((e.share===void 0?1:e.share)*r);return e.count!==void 0&&(t=Math.min(t,e.count)),Math.max(e.min||0,t)});for(let t=0;t<e.length;++t){let n=0;for(;n<a.length-1&&t>=a[n];)n+=1;i[e[t]]=n}for(let n=0,r=1;r<=e.length;++r){if(r<e.length&&t[e[r]]===t[e[n]])continue;let a=i[e[r-1]];for(let t=n;t<r;++t)i[e[t]]=a;n=r}return i}function s_(e){return e^=e>>>16,e=Math.imul(e,0x7feb352d),e^=e>>>15,e=Math.imul(e,0x846ca68b),(e^=e>>>16)>>>0}function c_(e,t,n,r){let i=[],a=[];e.forEachLink(e=>{let r=t(e.fromId),o=t(e.toId);r<0||o<0||r>=n||o>=n||r===o||(i.push(r),a.push(o))});let o=new Uint8Array(n),s=0;if(e.forEachNode(e=>{let r=t(e.id);r>=0&&r<n&&!o[r]&&(o[r]=1,s+=1)}),!s)return r;let c=new Float64Array(n);for(let e=0;e<i.length;++e)c[i[e]]+=1,c[a[e]]+=1;let l=new Float64Array(n),u=new Float64Array(n);for(let e=0;e<n;++e)l[e]=o[e]?1/s:0;let d=.85;for(let e=0;e<30;++e){let e=0;for(let t=0;t<n;++t)o[t]&&c[t]===0&&(e+=l[t]);let t=.15000000000000002/s+d*e/s;for(let e=0;e<n;++e)u[e]=o[e]?t:0;for(let e=0;e<i.length;++e){let t=i[e],n=a[e];u[n]+=d*l[t]/c[t],u[t]+=d*l[n]/c[n]}let r=l;l=u,u=r}for(let e=0;e<n;++e)o[e]&&(r[e]=l[e]);return r}var l_={importance:`degree`,max:0,tiers:[{count:20,share:.05,min:3,size:16,weight:600,tone:1},{count:200,share:.3,min:10,size:13,weight:500,tone:.85},{share:1,min:0,size:12,weight:400,tone:.75}],spacing:`auto`,area:14e3,padding:`auto`,font:`system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`,color:void 0,halo:void 0,haloWidth:2,gap:3,clear:0,upTo:0,from:0,every:250,fade:300,maxLength:40};function u_(e,t,n){if(e!==`auto`)return e;let r=0;for(let e=0;e<t.onScreen.length;++e)r+=t.onScreen[e];let i=r/Math.max(1,n),a=Math.min(1,Math.max(0,Math.log10(Math.max(i,1))-1.3));return(a*=Math.min(1,Math.min(t.width,t.height)/700))>0?{x:90*a,y:36*a}:null}function d_(e={}){let t=Object.assign({},l_,e);return t.tiers=(e.tiers||l_.tiers).map(e=>Object.assign({share:1,min:0,size:12,weight:400,tone:1},e)),t}var f_=[0,0];function p_(e,t,n){let r=e.sizes?e.sizes[n]:0,i=r>0?2*e.radius[n]/r:0,a=t[2*n]||0,o=t[2*n+1]||0;return f_[0]=a*i,f_[1]=(o>0?o:a)*i,f_}function m_(e,t,n){let r=[];for(let i=0;i<e.x.length;++i){if(!(e.radius[i]*2>=n))continue;let[a,o]=p_(e,t,i);if(Math.max(a,o)<n)continue;let s=e.x[i]-a/2,c=e.y[i]-o/2;s>e.width||c>e.height||s+a<0||c+o<0||r.push(s+1,c+1,a-2,o-2)}return r}var h_=1200,g_=1e3,__=50,e1=200,t1=12,n1=6,r1=[10,3,1],i1=.6,a1=1.5,o1=50,s1={name:`labels`,attach(e,t={}){let n=d_(t),r=e.graph,i=sg(e.gl),a=dg(e.gl,e.instancing),o=performance.now(),s=null,c=new Map,l=!0,u=null,d=new Map,f=null,p=null,m=0,h=new Float32Array(832),g=0,_={count:0,atlas:i.texture,time:0,fade:n.fade/1e3,gap:n.gap,textColor:null,haloColor:null};A(),e.on(`theme`,()=>{A(),e.requestFrame()});let v=!0,y=!0,b=null,x=null,S=0,C=!1,w=-1/0,T={width:0,height:0},E=0,D=0,O={labels:0,placements:0,lastMs:0,maxMs:0};e.onFrame(function(t){t.structure&&(s=null,v=!0),(t.positions||t.camera||t.structure)&&(u=null,y=!0);let r=performance.now();v?I(r):((t.positions||t.camera||k)&&(k=!1,r-w>=n.every||r-w>=o1&&function(){let e=F();return E>0&&e>0&&(e>E*a1||e*a1<E)}()?I(r):P(n.every-(r-w))),l&&(z(r),W())),oe(r)&&e.animate()}),e.addLayer({order:0,draw(e){i.upload(),_.count=g,_.time=(e.time-o)/1e3,a.draw(e,_)},dispose(){a.dispose(),i.dispose()}}),e.on(`select`,j),[`hover`,`focus`,`dragstart`,`dragend`].forEach(t=>e.on(t,()=>{l=!0,e.requestFrame()})),e.provide(`labelTargets`,{at:(e,t)=>gg(U(),e,t),labelled(){let e=[];return c.forEach(t=>{t.to>0&&!t.frontOnly&&e.push(t.node)}),e},boxOf(e){let t=U().find(t=>t.node===e);return t?{x:t.x,y:t.y,width:t.width,height:t.height}:null}});let k=!1;e.onVisibleAreaChange&&e.onVisibleAreaChange(()=>{k=!0,e.requestFrame()}),r.on(`changed`,N),e.requestFrame();function A(){let t=gf(e.view.getTheme());_.textColor=f1(n.color===void 0?t.labelColor:n.color),_.haloColor=f1(n.halo===void 0?t.labelHalo:n.halo)}return{update(e){n=d_(Object.assign({},t,e)),t=Object.assign({},t,e),_.fade=n.fade/1e3,_.gap=n.gap,A(),M()},refresh:M,get(){let e=[];return c.forEach(t=>{t.to>0&&e.push(t.node)}),e},stats:()=>Object.assign({},O),boxes(e){let t=(performance.now()-o)/1e3;return(e&&e.fading?U(!0):U()).map(e=>({node:e.node,x:e.x,y:e.y,width:e.width,height:e.height,alpha:u1(e.label,t,n.fade/1e3),front:!!e.label.front}))},dispose(){clearTimeout(D),r.off(`changed`,N)}};function j(){v=!0,e.requestFrame()}function M(){s=null,d.clear(),i.reset(),c.forEach(e=>{e.entry=null}),j()}function N(){s=null,j()}function P(e){D||=setTimeout(()=>{D=0,j()},Math.max(16,e))}function F(){let t=e.scene.getDrawContext().view;if(!t||!t.position||!t.center)return 0;let n=t.position,r=t.center;return Math.hypot(n[0]-r[0],n[1]-r[1],(n[2]||0)-(r[2]||0))}function I(t){v=!1,p=null,w=t,E=F(),clearTimeout(D),D=0;let r=e.screenPositions(),a=e.scene.getDrawContext();a.pixelRatio!==m&&(m=a.pixelRatio||1,i.reset(),c.forEach(e=>{e.entry=null})),f=r.sizes,s&&s.count===r.x.length||(s=ae(r.x.length));let o=function(e,t){return e.max||Math.round(Math.min(150,Math.max(30,t.width*t.height/e.area)))}(n,r),l=c1(e.visibleArea()),u=u_(n.spacing,r,o),d=q(r,t);p=n.clear>0||n.upTo>0||n.from>0?e.nodeShapes().shapes:null;let h=n.clear>0?m_(r,p,n.clear):[],g=e.flags.ids(2).length>0;g&&!C?(b=new Map,c.forEach((e,t)=>{e.to>0&&!e.frontOnly&&b.set(t,e.anchor)})):!g&&C&&(x=b,S=t+h_,b=null),C=g,x&&(g||t>S)&&(x=null);let _=L(r,o);y=!1;let k=mg(_,{width:r.width,height:r.height,gap:n.gap,padding:function(e,t){return e===`auto`?Math.round(Math.min(8,Math.max(4,Math.min(t.width,t.height)/110))):e}(n.padding,r),slack:n1,max:o,spacing:u,blocked:d.length||h.length?e=>l&&l(e)||l1(e,d)||l1(e,h):l}),A=k.length;(k=K(k,r)).length<A&&P(n.fade+20),T.width=r.width,T.height=r.height,R(k,r,t);let j=performance.now()-t;O.labels=k.length,O.placements+=1,O.lastMs=j,O.maxMs=Math.max(O.maxMs,j)}function L(t,i){let a=[],o=new Set,l=(r,i,l)=>{if(!r||o.has(r.id)||!re(r))return;let u=e.layout.getBody(r.id),d=u?u.index:-1;if(d<0||d>=t.x.length||!t.onScreen[d])return;if(p){let e=p_(t,p,d)[0];if(n.upTo>0&&e>n.upTo||n.from>0&&!i&&e<n.from)return}o.add(r.id);let f=s.tier[d],m=G(r,f),h=H(r,t.radius[d],!1),g=c.get(r.id);a.push({row:d,node:r,tier:f,x:t.x[d],y:t.y[d],radius:h,width:m.width,height:m.height,anchor:l||(g&&g.to>0&&!g.frontOnly?g.anchor:null),forced:i})},u=e.flags.ids(2);u.slice(0,__).forEach(e=>l(r.getNode(e),!0));let d=0;for(let e=0;e<u.length&&e<__&&d<e1;++e)r.forEachLinkedNode(u[e],e=>{d>=e1||(d+=1,l(e,!1))});x&&Array.from(x.keys()).map(e=>r.getNode(e)).filter(Boolean).sort((e,t)=>s.position[ie(e)]-s.position[ie(t)]).forEach(e=>l(e,!1,x.get(e.id)));let f=0;for(;f<s.order.length&&s.tier[s.order[f]]===0;)f+=1;let m=!y;for(let e=0;e<(m?1:2);++e)for(let n=0;n<f;++n){let r=s.order[n];if(!t.onScreen[r])continue;let i=c.get(t.nodes[r].id);!!(i&&i.to>0&&!i.frontOnly)==(e===0)&&l(t.nodes[r],!1)}let h=performance.now(),g=[];c.forEach(e=>{e.to>0&&!e.frontOnly&&g.push(e)}),g.sort((e,t)=>{let n=h-e.placedAt<g_;return n===h-t.placedAt<g_?s.position[ie(e.node)]-s.position[ie(t.node)]:n?-1:1}),g.forEach(e=>l(e.node,!1));let _=i*t1,v=s.order,b=t.nodes;for(let e=0,n=0;e<v.length&&n<_;++e){let r=v[e];t.onScreen[r]&&(n+=1,l(b[r],!1))}return a}function R(e,t,r){let i=(r-o)/1e3,a=new Set;e.forEach(e=>{let o=t.nodes[e.row];a.add(o.id);let l=c.get(o.id);l||(l={node:o,from:0,to:0,start:i,placedAt:r},c.set(o.id,l)),l.to===0&&(l.from=u1(l,i,n.fade/1e3),l.to=1,l.start=i,l.placedAt=r),l.anchor=e.anchor,l.frontOnly=!1,V(l,l.front?B(o):s.tier[e.row]),l.ox=e.x-t.x[e.row],l.oy=e.y-t.y[e.row],l.w=e.width,l.h=e.height}),c.forEach((e,t)=>{a.has(t)||(e.front?e.frontOnly=!0:e.to>0?(e.from=u1(e,i,n.fade/1e3),e.to=0,e.start=i):i-e.start>=n.fade/1e3&&c.delete(t))}),z(r),W()}function z(t){l=!1;let i=(t-o)/1e3,a=new Set(e.flags.ids(8).concat(e.flags.ids(4),e.flags.ids(1)));if(n.upTo>0&&a.forEach(t=>{let i=r.getNode(t),o=i&&e.discsOf([i])[0];o&&(o.width||2*o.radius)>n.upTo&&a.delete(t)}),c.forEach((e,t)=>{e.front&&!a.has(t)&&(e.front=!1,e.frontOnly?(e.from=0,e.to=0,e.start=i):V(e,s?s.tier[ie(e.node)]:0))}),!s)return;let d=null;a.forEach(a=>{let o=r.getNode(a);if(!o||!re(o)||!e.layout.getBody(a))return;let s=c.get(a);if(s||(s={node:o,from:0,to:0,start:i,placedAt:t},c.set(a,s)),!(s.to>0&&!s.frontOnly)){if(s.to!==0&&s.front||(s.from=Math.max(u1(s,i,n.fade/1e3),i1),s.to=1,s.start=i),!s.front||!s.anchor){d||=U().filter(e=>!e.label.front).map(e=>({x:e.x,y:e.y,width:e.width,height:e.height,weight:r1[e.label.tier]||1}));let t=e.discsOf([o])[0],r=G(o,B(o));s.anchor=t?hg({x:t.x,y:t.y,radius:H(o,t.radius,!0),width:r.width,height:r.height},d,{gap:n.gap,width:T.width,height:T.height,blocked:c1(e.visibleArea())}):`right`}s.frontOnly=!0}s.front=!0,V(s,B(o))}),u=null}function B(t){return e.flags.has(t.id,8)||!s?0:s.tier[ie(t)]}function V(e,t){let n=re(e.node),r=t+`|`+n;e.tier=t,e.key===r&&e.entry||(e.key=r,e.text=n,e.entry=null)}function H(t,n,r){let i=e.flags.get(t.id),a=e.view.getStyles?e.view.getStyles():{};return r&&i&13?Math.max(n*(a.pointedScale||1.5),(a.pointedMinSize||8)/2)+d1(a,a.pointedRing):i&2?Math.max(n*(a.selectedScale||1.25),(a.selectedMinSize||6)/2)+d1(a,a.selectedRing):n}function ee(){let e=[],t=[];return c.forEach(n=>(n.front?t:e).push(n)),e.concat(t)}function U(t){if(u&&!t)return u;let r=(performance.now()-o)/1e3,i=n.fade/1e3,a=ee().filter(n=>(n.to>0||t&&r-n.start<i)&&n.anchor&&e.layout.getBody(n.node.id)),s=a.length?e.discsOf(a.map(e=>e.node)):[],c={x:0,y:0,width:0,height:0},l=[];return a.forEach((e,t)=>{let r=s[t];if(!r)return;let i=G(e.node,e.tier);_g({x:r.x,y:r.y,radius:H(e.node,r.radius,!!e.front),width:i.width,height:i.height},e.anchor,n.gap,c),l.push({label:e,node:e.node,x:c.x,y:c.y,width:c.width,height:c.height,disc:{x:r.x,y:r.y,radius:r.radius},front:!!e.front})}),t||(u=l),l}function W(){c.forEach((t,n)=>{e.layout.getBody(n)||c.delete(n)}),te(),h.length<c.size*13&&(h=new Float32Array(Math.max(c.size,2*h.length/13)*13)),g=0,u=null,ee().forEach(t=>{let r=t.node.id;if(!t.entry||t.generation!==i.generation)return;let a=e.layout.getBody(r),o=t.entry,s=g*13;h[s]=a.index,h[s+1]=f&&a.index<f.length?f[a.index]:1,h[s+2]=pg[t.anchor]||0;let c=n.tiers[t.tier]||n.tiers[n.tiers.length-1];h[s+3]=t.front?t.frontOnly?-2:-1:c.tone===void 0?1:c.tone,h[s+4]=o.width/m,h[s+5]=o.height/m,h[s+6]=o.x/i.width,h[s+7]=o.y/i.height,h[s+8]=(o.x+o.width)/i.width,h[s+9]=(o.y+o.height)/i.height,h[s+10]=t.start,h[s+11]=t.from,h[s+12]=t.to,g+=1}),a.update(h,g)}function te(){for(let e=0;;++e){let t=!1;for(let e=0;e<2&&!t;++e)for(let n of c.values()){if(n.to>0!=(e===0)||n.entry&&n.generation===i.generation)continue;let r=ne(n);if(!r){t=!0;break}n.entry=r,n.generation=i.generation}if(!t||e>0)return;i.reset()}}function ne(e){let t=n.tiers[e.tier]||n.tiers[n.tiers.length-1],r=G(e.node,e.tier),a=`${t.weight} ${t.size*m}px ${n.font}`;return i.add(e.key,e.text,a,n.haloWidth*m,Math.ceil(r.width*m),Math.ceil(r.height*m))}function G(e,t){let r=re(e),a=t+`|`+r,o=d.get(a);if(o)return o;let s=n.tiers[t]||n.tiers[n.tiers.length-1],c=i.measure(r,`${s.weight} ${s.size}px ${n.font}`),l=n.haloWidth;return o={width:Math.ceil(c+2*l+2),height:Math.ceil(s.size*1.3+2*l)},d.set(a,o),o}function re(t){let r=e.get(`names`);if(r&&r.has(t))return``;let i=n.text?n.text(t):e.labelOf(t);if(!i)return``;let a=n.maxLength;return i.length>a?i.slice(0,a-1)+`…`:i}function ie(t){let n=e.layout.getBody(t.id);return n?n.index:0}function ae(t){let i=i_(r,t=>{let n=e.layout.getBody(t);return n?n.index:-1},t,n.importance),a=a_(i),o=new Uint32Array(t);for(let e=0;e<a.length;++e)o[a[e]]=e;return{count:t,order:a,position:o,tier:o_(a,i,n.tiers,r.getNodesCount())}}function K(t,n){let r=new Set(t.map(e=>e.row)),i=[];return c.forEach(t=>{if(!(t.to>0)||t.frontOnly||t.ox===void 0)return;let a=e.layout.getBody(t.node.id);!a||r.has(a.index)||a.index>=n.x.length||!n.onScreen[a.index]||i.push(n.x[a.index]+t.ox,n.y[a.index]+t.oy,t.w,t.h)}),i.length?t.filter(e=>{let t=c.get(n.nodes[e.row].id);return!!(t&&t.to>0&&!t.frontOnly)||!l1(e,i)}):t}function q(t,r){let i=(r-o)/1e3,a=n.fade/1e3,s=[];return c.forEach(n=>{if(n.to!==0||i-n.start>=a||n.ox===void 0)return;let r=e.layout.getBody(n.node.id);!r||r.index>=t.x.length||!t.onScreen[r.index]||s.push(t.x[r.index]+n.ox,t.y[r.index]+n.oy,n.w,n.h)}),s}function oe(e){let t=(e-o)/1e3,r=n.fade/1e3;for(let e of c.values())if(t-e.start<r)return!0;return!1}}};function c1(e){if(!e||!e.anyHidden||e.allHidden)return null;let{cell:t,cols:n,rows:r,hidden:i}=e,a=t/2;return e=>{let o=Math.max(0,Math.floor((e.x-a)/t)),s=Math.min(n-1,Math.floor((e.x+e.width+a)/t)),c=Math.max(0,Math.floor((e.y-a)/t)),l=Math.min(r-1,Math.floor((e.y+e.height+a)/t));for(let e=c;e<=l;++e)for(let t=o;t<=s;++t)if(i[e*n+t])return!0;return!1}}function l1(e,t){for(let n=0;n<t.length;n+=4)if(e.x<t[n]+t[n+2]&&e.x+e.width>t[n]&&e.y<t[n+1]+t[n+3]&&e.y+e.height>t[n+1])return!0;return!1}function u1(e,t,n){let r=Math.min(1,Math.max(0,(t-e.start)/n));return e.from+(e.to-e.from)*r}function d1(e,t){return t?(e.ringGap||0)+(e.ringWidth||0):0}function f1(e){return new Float32Array([(e>>>24&255)/255,(e>>>16&255)/255,(e>>>8&255)/255,(e&255)/255])}var p1=1e20;function m1(e,t,n,r,i=new Uint8ClampedArray(t*n)){let a=t*n,o=new Float64Array(a),s=new Float64Array(a);for(let t=0;t<a;++t){let n=e[t]/255;if(n<=0)o[t]=p1;else if(n>=1)s[t]=p1;else{let e=.5-n;o[t]=e>0?e*e:0,s[t]=e<0?e*e:0}}let c=Math.max(t,n),l=new Float64Array(c),u=new Float64Array(c+1),d=new Uint16Array(c);h1(o,t,n,l,d,u),h1(s,t,n,l,d,u);for(let e=0;e<a;++e){let t=Math.sqrt(o[e])-Math.sqrt(s[e]);i[e]=Math.round(255*(.5-t/(2*r)))}return i}function h1(e,t,n,r,i,a){for(let o=0;o<t;++o)g1(e,o,t,n,r,i,a);for(let o=0;o<n;++o)g1(e,o*t,1,t,r,i,a)}function g1(e,t,n,r,i,a,o){a[0]=0,o[0]=-1e20,o[1]=p1,i[0]=e[t];for(let s=1,c=0,l=0;s<r;++s){i[s]=e[t+s*n];let r=s*s;do{let e=a[c];l=(i[s]-i[e]+r-e*e)/(s-e)/2}while(l<=o[c]&&--c>-1);c+=1,a[c]=s,o[c]=l,o[c+1]=p1}for(let s=0,c=0;s<r;++s){for(;o[c+1]<s;)c+=1;let r=a[c],l=s-r;e[t+s*n]=i[r]+l*l}}var _1=1.6,e0=.6,t0=`system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`,n0;function r0(e){if(e=String(e),n0===void 0&&(n0=typeof Intl<`u`&&Intl.Segmenter?new Intl.Segmenter(void 0,{granularity:`grapheme`}):null),!n0)return Array.from(e);let t=[];for(let n of n0.segment(e))t.push(n.segment);return t}var i0=new Map,a0;function o0(e=t0,t=500){let n=t+` `+e,r=i0.get(n);if(r)return r;let i=s0(),a=new Map,o=`${t} 48px ${e}`,s={measured:!!i,capHeight:.72,advance(e){let t=a.get(e);return t===void 0&&(i?(i.font=o,t=i.measureText(e).width/48):t=c0(e),a.set(e,t)),t}};if(i){i.font=o;let e=i.measureText(`H`).actualBoundingBoxAscent;e>0&&(s.capHeight=e/48)}return i0.set(n,s),s}function s0(){return a0===void 0&&(a0=null,typeof document<`u`&&document.createElement?a0=document.createElement(`canvas`).getContext(`2d`):typeof OffscreenCanvas<`u`&&(a0=new OffscreenCanvas(1,1).getContext(`2d`))),a0}function c0(e){let t=e.codePointAt(0);return t>=4352&&(t<=4447||t>=11904&&t<=42191||t>=44032&&t<=55203||t>=63744&&t<=64255||t>=65280&&t<=65376||t>=126976)?1:e===` `||"iljI.,:;!|'`".indexOf(e)>=0?.28:`mwMW@`.indexOf(e)>=0?.85:t>=65&&t<=90?.66:.55}function l0(e,t={}){let n=o0(t.font,t.weight),r=r0(e),i=0;for(let e=0;e<r.length;++e)i+=n.advance(r[e]);return i}function u0(e,t=1,n={}){let r=n.pad===void 0?e0:n.pad,i=n.line===void 0?_1:n.line,a=da(oa(n.shape,!0));return[(l0(e,n)+2*r)*t/a[0],i*t/a[1]]}function d0(e,t,n){let r=da(e);return{width:t*r[0],height:n*r[1],lift:n*r[2]}}function f0(e,t,n,r,i={}){let a=i.pad===void 0?e0:i.pad,o=i.line===void 0?_1:i.line,s=r0(e),c=new Float32Array(s.length),l=0;for(let e=0;e<s.length;++e)c[e]=r.advance(s[e]),l+=c[e];return!(l>0)||!(t>0)||!(n>0)?{letters:0,parts:s,advances:c,total:l}:{letters:Math.min(n/o,t/(l+2*a)),parts:s,advances:c,total:l}}var p0=72,m0=1024,h0=4096;function g0(e,t,n,r){let i=Math.min(h0,r||h0),a=Math.min(m0,i),o=new Uint8Array(a*a),s=document.createElement(`canvas`);s.width=s.height=p0+8;let c=s.getContext(`2d`,{willReadFrequently:!0}),l=`${n} 48px ${t}`,u=e.createTexture(),d=0,f=new Map,p={x:0,y:0,height:0},m=!0;return{texture:u,get size(){return a},glyph(e){let t=f.get(e);if(t)return t;let n=h(e);return n&&f.set(e,n),n},grow(){return a>=i?!1:(a*=2,o=new Uint8Array(a*a),f.clear(),p={x:0,y:0,height:0},m=!0,!0)},upload(){m&&(m=!1,e.bindTexture(e.TEXTURE_2D,u),e.pixelStorei(e.UNPACK_ALIGNMENT,1),e.texImage2D(e.TEXTURE_2D,0,e.ALPHA,a,a,0,e.ALPHA,e.UNSIGNED_BYTE,o),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.generateMipmap(e.TEXTURE_2D),d!==a&&(d=a,e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)))},dispose(){e.deleteTexture(u),f.clear()}};function h(e){c.font=l,c.textBaseline=`alphabetic`,c.textAlign=`left`;let t=c.measureText(e),n=Math.ceil(t.actualBoundingBoxLeft||0),r=Math.ceil(t.actualBoundingBoxRight||0),i=Math.ceil(t.actualBoundingBoxAscent||0),s=Math.ceil(t.actualBoundingBoxDescent||0),u=Math.min(n+r,p0),d=Math.min(i+s,p0);if(u<=0||d<=0)return{blank:!0};let f=u+8,p=d+8,h=g(f,p);if(!h)return null;c.clearRect(0,0,f,p),c.fillStyle=`#000`,c.fillText(e,4+n,4+i);let _=c.getImageData(0,0,f,p).data,v=new Uint8Array(f*p);for(let e=0;e<v.length;++e)v[e]=_[4*e+3];let y=m1(v,f,p,8);for(let e=0;e<p;++e)o.set(y.subarray(e*f,(e+1)*f),(h.y+e)*a+h.x);return m=!0,{x:h.x,y:h.y,width:f,height:p,left:-(n+4),top:i+4}}function g(e,t){if(p.x+e>a&&(p={x:0,y:p.y+p.height,height:0}),p.y+t>a)return null;let n={x:p.x,y:p.y};return p.x+=e,t>p.height&&(p.height=t),n}}var _0=`
  precision highp float;
  uniform mat4 modelViewProjection;
  uniform vec2 resolution;
  uniform float pass;
  // Device pixels: letters lower than x are not drawn, and they are at full strength from y
  uniform vec2 least;
  // -1 when the camera shows the scene mirrored (seen from behind): the names are turned over
  uniform float upright;
  uniform float dimAlpha;
  // The fill of flagged nodes (alpha 0: they keep their color): the ink has to read on it
  uniform vec4 pointedColor;
  uniform vec4 selectedColor;
  uniform vec4 darkInk;
  uniform vec4 lightInk;
  ${to}
  ${ro}
  attribute vec2 corner; // per vertex, 0..1
  attribute vec4 place;  // row, x, y, height of the letters (scene units)
  attribute vec2 size;   // of the glyph's quad, scene units
  attribute vec4 uv;
  attribute float tone;

  varying vec2 vUv;
  varying vec4 vInk;

  float lightOn(vec3 fill) {
    return step(dot(fill, vec3(0.299, 0.587, 0.114)), 0.55);
  }

  void main() {
    vec4 position = positionOf(place.x);
    float flags = position.w;
    vec4 center = modelViewProjection * vec4(position.xyz, 1.0);
    // pixels per unit of the scene here, as the node program measures it
    float scale = 0.5 * resolution.y * length(vec3(modelViewProjection[0][1], modelViewProjection[1][1], modelViewProjection[2][1])) / max(center.w, 1e-6);
    float letters = place.w * scale;
    if (hasFlag(flags, 128.0) != pass || center.w <= 0.0 || letters < least.x) {
      gl_Position = NOWHERE;
      return;
    }
    vec2 local = place.yz + corner * size;
    local.y *= upright;
    gl_Position = modelViewProjection * vec4(inNodePlane(position.xyz, local), 1.0);
    // The atlas's rows go down, the name's go up
    vUv = vec2(mix(uv.x, uv.z, corner.x), mix(uv.w, uv.y, corner.y));

    float light = tone;
    float pointed = isPointed(flags);
    float selected = hasFlag(flags, 2.0);
    if (selected > 0.5 && selectedColor.a > 0.0) light = lightOn(selectedColor.rgb);
    if (pointed > 0.5 && pointedColor.a > 0.0) light = lightOn(pointedColor.rgb);
    vec4 ink = mix(darkInk, lightInk, light);
    float alpha = clamp((letters - least.x) / max(least.y - least.x, 1e-3), 0.0, 1.0);
    // While something is selected the rest fades, as the nodes do
    if (pointed + selected + hasFlag(flags, 16.0) < 0.5) alpha *= dimAlpha;
    vInk = vec4(ink.rgb, ink.a * alpha);
  }`,ev=`
  #extension GL_OES_standard_derivatives : enable
  precision highp float;
  uniform sampler2D atlas;
  varying vec2 vUv;
  varying vec4 vInk;
  void main() {
    float distance = texture2D(atlas, vUv).a;
  #ifdef GL_OES_standard_derivatives
    // about a pixel around the outline
    float soft = clamp(0.7 * fwidth(distance), 0.01, 0.25);
  #else
    float soft = 0.08;
  #endif
    float coverage = smoothstep(0.5 - soft, 0.5 + soft, distance);
    if (coverage <= 0.0) discard;
    gl_FragColor = vec4(vInk.rgb, vInk.a * coverage);
  }`,tv=new Float32Array([0,0,0,1,1,1,0,0,1,1,1,0]);function nv(e,t){let n=mi(e,_0,ev,[`corner`,`place`,`size`,`uv`,`tone`],[`modelViewProjection`,`positions`,`positionsSize`,`resolution`,`pass`,`least`,`upright`,`facing`,`dimAlpha`,`pointedColor`,`selectedColor`,`darkInk`,`lightInk`,`atlas`]),r=gi(e,tv),i=e.createBuffer(),a=n.attributes,o=n.uniforms;return{update(t,n){e.bindBuffer(e.ARRAY_BUFFER,i),e.bufferData(e.ARRAY_BUFFER,t.subarray(0,n*11),e.STATIC_DRAW)},draw(c,l,u){if(!l.count)return;let{positions:d,mvp:f,drawContext:p,style:m}=c,h=p.pixelRatio||1;e.useProgram(n.program),e.uniformMatrix4fv(o.modelViewProjection,!1,f),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,d.texture),e.uniform1i(o.positions,0),e.uniform2f(o.positionsSize,d.width,d.rows),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,l.atlas),e.uniform1i(o.atlas,1),e.uniform2f(o.resolution,p.width,p.height),e.uniform1f(o.pass,u),e.uniform2f(o.least,l.least[0]*h,l.least[1]*h),e.uniform1f(o.upright,io(f,d.hasDepth)),e.uniform1f(o.facing,+!!d.hasDepth),e.uniform1f(o.dimAlpha,m.dimAlpha),e.uniform4fv(o.pointedColor,m.pointedColor),e.uniform4fv(o.selectedColor,m.selectedColor),e.uniform4fv(o.darkInk,l.darkInk),e.uniform4fv(o.lightInk,l.lightInk),e.bindBuffer(e.ARRAY_BUFFER,r),e.enableVertexAttribArray(a.corner),e.vertexAttribPointer(a.corner,2,e.FLOAT,!1,0,0),t.vertexAttribDivisorANGLE(a.corner,0),e.bindBuffer(e.ARRAY_BUFFER,i),s(a.place,4,44,0),s(a.size,2,44,16),s(a.uv,4,44,24),s(a.tone,1,44,40),e.disable(e.DEPTH_TEST),t.drawArraysInstancedANGLE(e.TRIANGLES,0,6,l.count),[a.corner,a.place,a.size,a.uv,a.tone].forEach(n=>{t.vertexAttribDivisorANGLE(n,0),e.disableVertexAttribArray(n)}),e.activeTexture(e.TEXTURE0)},dispose(){e.deleteBuffer(r),e.deleteBuffer(i),e.deleteProgram(n.program)}};function s(n,r,i,a){e.enableVertexAttribArray(n),e.vertexAttribPointer(n,r,e.FLOAT,!1,i,a),t.vertexAttribDivisorANGLE(n,1)}}var rv={text:null,font:t0,weight:500,pad:e0,line:_1,dark:0xe1624ff,light:0xffffffff,minPixels:5,fullPixels:7},iv={name:`names`,attach(e,t={}){let n={...rv,...t},r=e.gl,i=nv(r,e.instancing),a=null,o=``,s={count:0,atlas:null,least:[n.minPixels,n.fullPixels],darkInk:av(n.dark),lightInk:av(n.light)},c=-1,l=new Set,u={names:0,glyphs:0,ms:0};e.onFrame(()=>{let t=e.nodeShapes();t.version!==c&&f(t)}),e.addLayer({order:-1,draw(e){a&&a.upload(),i.draw(e,s,0)},dispose(){i.dispose(),a&&a.dispose()}}),e.addLayer({order:-1,top:!0,draw:e=>i.draw(e,s,1)});let d={update(e){Object.assign(n,e),s.least=[n.minPixels,n.fullPixels],s.darkInk=av(n.dark),s.lightInk=av(n.light),d.refresh()},refresh(){c=-1,e.requestFrame()},count:()=>l.size,has:e=>!!e&&l.has(e.id),stats:()=>({...u}),dispose(){let e=l.size;l.clear(),e&&h()}};return e.provide(`names`,d),e.requestFrame(),d;function f(e){let t=performance.now();c=e.version;let d=l.size;l.clear(),s.count=0;let f=e.boxed?p(e):[];if(f.length){{let e=n.weight+` `+n.font;a&&e===o||(a&&a.dispose(),o=e,a=g0(r,n.font,n.weight,r.getParameter(r.MAX_TEXTURE_SIZE)))}let e=0;f.forEach(t=>{e+=t.fit.parts.length});let t=new Float32Array(e*11),c=m(f,t);for(;c<0&&a.grow();)c=m(f,t);c<0&&(c=m(f,t,!0)),i.update(t,c),s.count=c,s.atlas=a.texture,u.glyphs=c}u.names=l.size,u.ms=performance.now()-t,(d||l.size)&&h()}function p(t){let r=o0(n.font,n.weight),{nodes:i,shapes:a,kinds:o,colors:s}=t,c=[];for(let t=0;t<i.length;++t){let u=a[2*t],d=a[2*t+1],f=i[t];if(!f||!(d>0))continue;let p=n.text?n.text(f):e.labelOf(f);if(!p)continue;let m=d0(o?o[t]:1,u,d),h=f0(p,m.width,m.height,r,n);if(!(h.letters>0))continue;let g=s[t]>>>0,_=(.299*(g>>>24)+.587*(g>>>16&255)+.114*(g>>>8&255))/255;c.push({row:t,fit:h,lift:m.lift,light:+(_<.55)}),l.add(f.id)}return c}function m(e,t,r){let i=o0(n.font,n.weight),o=0,s=a.size;for(let n=0;n<e.length;++n){let{row:c,fit:l,lift:u,light:d}=e[n],f=l.letters,p=f/48,m=-.5*l.total*f,h=u-.5*i.capHeight*f;for(let e=0;e<l.parts.length;++e){let n=a.glyph(l.parts[e]);if(!n&&!r)return-1;if(n&&!n.blank){let e=o*11;t[e]=c,t[e+1]=m+n.left*p,t[e+2]=h+(n.top-n.height)*p,t[e+3]=f,t[e+4]=n.width*p,t[e+5]=n.height*p,t[e+6]=n.x/s,t[e+7]=n.y/s,t[e+8]=(n.x+n.width)/s,t[e+9]=(n.y+n.height)/s,t[e+10]=d,o+=1}m+=l.advances[e]*f}}return o}function h(){let t=e.view.getModule&&e.view.getModule(`labels`);t&&t.refresh&&t.refresh()}}};function av(e){return new Float32Array([(e>>>24&255)/255,(e>>>16&255)/255,(e>>>8&255)/255,(e&255)/255])}function ov(e){let t=1;for(;t<e;)t*=2;return t}function sv(e){if(typeof e==`string`){let t=e.trim();return t?t[0]===`<`?`svg`:`url`:null}return typeof e==`function`?`draw`:e&&typeof e==`object`?`image`:null}function cv(e){let t=/<svg\b[^>]*>/i.exec(e);if(!t)return e;let n=t[0],r=``;/\sxmlns\s*=/.test(n)||(r+=` xmlns="http://www.w3.org/2000/svg"`);let i=/\sviewBox\s*=\s*["']([^"']*)["']/i.exec(n),a=i?i[1].trim().split(/[\s,]+/).map(Number):[],o=a[2]>0?a[2]:100,s=a[3]>0?a[3]:100;if(/\swidth\s*=/.test(n)||(r+=` width="${o}"`),/\sheight\s*=/.test(n)||(r+=` height="${s}"`),!r)return e;let c=t.index+4;return e.slice(0,c)+r+e.slice(c)}function lv(e,t,n){let r=Math.max(e,1),i=Math.min(ov(Math.max(t,16)),n);for(;i>16&&r>n/i*(n/i);)i/=2;let a=n/i,o=Math.min(ov(Math.ceil(Math.sqrt(r))),a),s=Math.min(ov(Math.ceil(r/o)),a);return{cell:i,columns:o,rows:s,width:o*i,height:s*i,capacity:o*s}}function uv(e,t,n,r){let i=ov(Math.ceil(e*t/1.25));return Math.min(Math.max(i,n),Math.max(n,r))}function dv(e,t,n){let r=e.cell-2,i=n>0&&Number.isFinite(n)?n:1,a=i>=1?r:Math.max(1,Math.round(r*i)),o=i>=1?Math.max(1,Math.round(r/i)):r,s=Math.floor((e.cell-a)/2),c=Math.floor((e.cell-o)/2),l=t%e.columns*e.cell,u=Math.floor(t/e.columns)*e.cell,d=l+s,f=u+c;return{cellX:l,cellY:u,left:s,top:c,width:a,height:o,uv:[(d-1)/e.width,(f-1)/e.height,(d+a+1)/e.width,(f+o+1)/e.height],grow:[(a+2)/a,(o+2)/o]}}var fv=[null,[.86,.86,0],[1,1,0],[Math.SQRT1_2,Math.SQRT1_2,0],[.5,.5,0],[.65,.7,0],[.5,.5,-.25]];function pv(e,t,n){let r=!(n>0),i=t,a=r?t:n,o=fv[e];if(o)return{width:i*o[0],height:a*o[1],lift:a*o[2]};let s=Math.min(i,a)*(1-Math.SQRT1_2);return{width:i-s,height:a-s,lift:0}}function mv(e,t,n,r,i){let a=!(n>0),o=t,s=a?t:n;if(!(o>0)||!(s>0))return null;let c=pv(e,t,n),l=r>0&&Number.isFinite(r)?r:1,u=Math.min(c.width/l,c.height)*i;return u>0?{width:u*l/o,height:u/s,lift:c.lift/s}:null}var hv=0,gv=1,_v=2;function ey(e,t,n){let r=new Map,i=[],a=null,o=null,s=null,c=null,l=null,u=64,d=!1,f=!1,p=!1,m=null,h=null;return{want(e){let t=r.get(e);return t||(t={source:e,index:i.length,state:hv,image:null,aspect:1},r.set(e,t),i.push(t),g(t),t)},keep(e){e.size!==i.length&&(i=i.filter(t=>e.has(t)),r.forEach((t,n)=>{e.has(t)||r.delete(n)}),i.forEach((e,t)=>{e.index=t}),d=!0,l=null,f=!0)},resolution(e){return e<=u?!1:(u=e,f=!0,!0)},cell:()=>lv(i.length,u,t).cell,closeUp(e,n){let r=e.length?lv(e.length,n,t):null;return!r||r.cell<=lv(i.length,u,t).cell?!l&&!s&&!c?!1:(l=null,f=!0,!0):l&&ty(l.plan,r)&&ny(l.entries,e)?!1:(l={entries:e.slice(),plan:r},f=!0,!0)},work(e){if(!f||p)return{changed:!1,busy:!1};let n=performance.now(),r={drew:0,late:()=>r.drew>0&&performance.now()-n>e},m=!1,h=!1;if(i.length){let e=lv(i.length,u,t);a&&!d&&ty(a.plan,e)||o&&!d&&ty(o.plan,e)||(b(o),o=y(e,null)),d=!1;let n=o||a,s=x(n,i,!1,r);s.left?h=!0:o&&(b(a),a=o,o=null,m=!0),s.drew&&n===a&&(m=!0)}if(!l)(s||c)&&(m=!0),b(s),b(c),s=c=null;else{!(s&&s.of===l)&&!(c&&c.of===l)&&(b(c),c=y(l.plan,l));let e=c&&c.of===l?c:s,t=x(e,l.entries,!0,r);t.left?h=!0:e===c&&(b(s),s=c,c=null,m=!0),t.drew&&e===s&&(m=!0)}return f=h,{changed:m,busy:h}},texture:()=>a?a.texture:null,closeTexture:()=>s?s.texture:null,quadOf(e){let t=s?s.slots.get(e):void 0;if(t!==void 0){let n=dv(s.plan,t,e.aspect);return n.close=!0,n}return(t=a?a.slots.get(e):void 0)===void 0?null:dv(a.plan,t,e.aspect)},stats(){let e=0,t=0;i.forEach(n=>{n.state===hv?e+=1:n.state===_v&&(t+=1)});let n=a?a.plan:null;return{icons:i.length,loading:e,failed:t,drawn:a?a.slots.size:0,cell:n?n.cell:0,width:n?n.width:0,height:n?n.height:0,close:s?s.slots.size:0,closeCell:s?s.plan.cell:0}},failed:()=>i.filter(e=>e.state===_v).map(e=>e.source),dispose(){p=!0,[a,o,s,c].forEach(b),a=o=s=c=l=null,r.clear(),i=[]}};function g(e){let t=sv(e.source);if(t===`draw`){e.source.aspect>0&&Number.isFinite(e.source.aspect)&&(e.aspect=e.source.aspect),e.state=gv,f=!0,n();return}if(t===`image`){let t=e.source;t.complete===!1&&t.addEventListener?(t.addEventListener(`load`,()=>_(e,t),{once:!0}),t.addEventListener(`error`,()=>v(e),{once:!0})):_(e,t);return}let r=new Image,i=null;t===`svg`?i=URL.createObjectURL(new Blob([cv(e.source)],{type:`image/svg+xml`})):r.crossOrigin=`anonymous`;let a=t=>{i&&URL.revokeObjectURL(i),t?_(e,r):v(e)};r.onload=()=>a(!0),r.onerror=()=>a(!1),r.src=i||e.source}function _(e,t){if(p)return;let r=t.naturalWidth||t.videoWidth||t.displayWidth||t.width,i=t.naturalHeight||t.videoHeight||t.displayHeight||t.height;e.image=t,e.aspect=r>0&&i>0?r/i:1,e.state=gv,f=!0,n()}function v(e){e.state=_v,e.image=null,p||n()}function y(t,n){let r=e.createTexture();return e.bindTexture(e.TEXTURE_2D,r),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,t.width,t.height,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),{plan:t,texture:r,slots:new Map,of:n}}function b(t){t&&e.deleteTexture(t.texture)}function x(t,n,r,i){let a=0,o=0;for(let e=0;e<n.length;++e){let s=n[e];s.state!==gv||t.slots.has(s)||(i.late()?o+=1:S(t,s,r?e:s.index)&&(a+=1,i.drew+=1))}return a&&(e.bindTexture(e.TEXTURE_2D,t.texture),e.generateMipmap(e.TEXTURE_2D)),{drew:a,left:o}}function S(t,n,r){let i=t.plan;if(r>=i.capacity)return!1;let a=dv(i,r,n.aspect);m||(m=document.createElement(`canvas`),h=m.getContext(`2d`,{willReadFrequently:!0})),m.width!==i.cell&&(m.width=m.height=i.cell);try{if(h.clearRect(0,0,i.cell,i.cell),typeof n.source==`function`){h.save(),h.translate(a.left,a.top),h.beginPath(),h.rect(0,0,a.width,a.height),h.clip(),h.beginPath();try{n.source(h,a.width,a.height)}finally{h.restore()}}else h.imageSmoothingQuality=`high`,h.drawImage(n.image,a.left,a.top,a.width,a.height);e.bindTexture(e.TEXTURE_2D,t.texture),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),e.texSubImage2D(e.TEXTURE_2D,0,a.cellX,a.cellY,e.RGBA,e.UNSIGNED_BYTE,m)}catch{return v(n),m=null,!1}finally{e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1)}return t.slots.set(n,r),!0}}function ty(e,t){return e.cell===t.cell&&e.columns===t.columns&&e.rows===t.rows}function ny(e,t){if(e.length!==t.length)return!1;for(let n=0;n<e.length;++n)if(e[n]!==t[n])return!1;return!0}var ry=()=>`
  precision highp float;
  uniform mat4 modelViewProjection;
  uniform vec2 resolution;
  uniform float pass;
  // Device pixels: icons shorter than x are not drawn, and they are at full strength from y
  uniform vec2 least;
  // -1 when the camera shows the scene mirrored (seen from behind): the icons are turned over
  uniform float upright;
  uniform float dimAlpha;
  // The fill of flagged nodes (alpha 0: they keep their color): the ink has to read on it
  uniform vec4 pointedColor;
  uniform vec4 selectedColor;
  uniform vec4 darkInk;
  uniform vec4 lightInk;
  ${no}
  ${to}
  ${ao}
  attribute vec2 point; // corner of the quad, per vertex
  attribute float row;  // these three per node, from the view's buffers
  attribute vec2 shape;
  attribute float room;
  // The icon's part of the atlas: left, top, right, bottom. Nothing when it has no width
  attribute vec4 uv;
  // The icon's width and height as shares of the node's, how far above the node's middle it
  // stands (a share of the node's height), and its ink: -1 its own colors, 0 dark, 1 light
  attribute vec4 place;

  varying vec2 vUv;
  varying vec4 vInk;
  varying float vOwn;

  float lightOn(vec3 fill) {
    return step(dot(fill, vec3(0.299, 0.587, 0.114)), 0.55);
  }

  void main() {
    vec4 position = positionOf(row);
    float flags = position.w;
    vec4 center = modelViewProjection * vec4(position.xyz, 1.0);
    if (uv.z <= uv.x || hasFlag(flags, 128.0) != pass || center.w <= 0.0) {
      gl_Position = NOWHERE;
      return;
    }
    float scale = pixelsPerUnit(center.w);
    vec2 sides = sidesOf(shape, flags, room, scale);
    vec2 size = sides * place.xy;
    float pixels = max(size.x, size.y) * scale;
    if (pixels < least.x) {
      gl_Position = NOWHERE;
      return;
    }
    vec3 side = sideOf();
    vec3 top = topOf() * upright;
    // (the icon's room is where the node's outline has it: above or below the node's own middle)
    vec3 middle = position.xyz + top * (place.z * sides.y);
    // The direction in a flat drawing's plane that goes to the right on the screen
    vec2 right = vec2(modelViewProjection[0][0], modelViewProjection[1][0]);
    if (facing < 0.5 && dot(right, right) > 0.0) {
      side = vec3(normalize(right), 0.0);
      top = vec3(-side.y, side.x, 0.0) * upright;
    }
    vec2 local = point * size;
    gl_Position = modelViewProjection * vec4(middle + side * local.x + top * local.y, 1.0);
    // The atlas's rows go down, the icon's go up
    vUv = vec2(mix(uv.x, uv.z, point.x + 0.5), mix(uv.w, uv.y, point.y + 0.5));

    float pointed = isPointed(flags);
    float selected = hasFlag(flags, 2.0);
    float light = place.w;
    if (selected > 0.5 && selectedColor.a > 0.0) light = lightOn(selectedColor.rgb);
    if (pointed > 0.5 && pointedColor.a > 0.0) light = lightOn(pointedColor.rgb);
    float alpha = clamp((pixels - least.x) / max(least.y - least.x, 1e-3), 0.0, 1.0);
    // While something is selected the rest fades, as the nodes do, and so does what is far (3D)
    if (pointed + selected + hasFlag(flags, 16.0) < 0.5) alpha *= dimAlpha;
    if (flags == 0.0) alpha *= fogOf(gl_Position.w);
    vOwn = place.w < 0.0 ? 1.0 : 0.0;
    vec4 ink = mix(darkInk, lightInk, light);
    vInk = vec4(ink.rgb, mix(ink.a, 1.0, vOwn) * alpha);
  }`,iy=()=>`
  precision highp float;
  uniform sampler2D atlas;
  varying vec2 vUv;
  varying vec4 vInk;
  varying float vOwn;
  void main() {
    // (color times alpha: what is around an icon's edge is no color at all, not black)
    vec4 texel = texture2D(atlas, vUv);
    if (texel.a <= 0.0) discard;
    gl_FragColor = vec4(mix(vInk.rgb, texel.rgb / texel.a, vOwn), texel.a * vInk.a);
  }`;function ay(e,t){let n=mi(e,ry(),iy(),[`point`,`row`,`shape`,`room`,`uv`,`place`],[`modelViewProjection`,`positions`,`positionsSize`,`resolution`,`pass`,`least`,`upright`,`facing`,`dimAlpha`,`pointedColor`,`selectedColor`,`pointedSize`,`selectedSize`,`minSize`,`baseSize`,`fog`,`darkInk`,`lightInk`,`atlas`]),r=gi(e,new Float32Array([-.5,-.5,-.5,.5,.5,.5,.5,.5,.5,-.5,-.5,-.5])),i=[e.createBuffer(),e.createBuffer()],a=n.attributes,o=n.uniforms;return{update(t,n,r=0){e.bindBuffer(e.ARRAY_BUFFER,i[r]),e.bufferData(e.ARRAY_BUFFER,t.subarray(0,n*8),e.STATIC_DRAW)},draw(c,l,u,d=0){let{nodes:f,positions:p,mvp:m,drawContext:h,style:g}=c,_=Math.min(l.count,f.count),v=d?l.close:l.atlas;if(!_||!v)return;let y=h.pixelRatio||1;e.useProgram(n.program),e.uniformMatrix4fv(o.modelViewProjection,!1,m),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,p.texture),e.uniform1i(o.positions,0),e.uniform2f(o.positionsSize,p.width,p.rows),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,v),e.uniform1i(o.atlas,1),e.uniform2f(o.resolution,h.width,h.height),e.uniform1f(o.pass,u),e.uniform2f(o.least,l.least[0]*y,l.least[1]*y),e.uniform1f(o.upright,io(m,p.hasDepth)),e.uniform1f(o.facing,+!!p.hasDepth),e.uniform1f(o.dimAlpha,g.dimAlpha),e.uniform4fv(o.pointedColor,g.pointedColor),e.uniform4fv(o.selectedColor,g.selectedColor),e.uniform2fv(o.pointedSize,g.pointedSize),e.uniform2fv(o.selectedSize,g.selectedSize),e.uniform1f(o.minSize,g.minSize||0),e.uniform1f(o.baseSize,g.baseSize||1),e.uniform3fv(o.fog,g.fog),e.uniform4fv(o.darkInk,l.darkInk),e.uniform4fv(o.lightInk,l.lightInk),ta(e,t,a.point,r,2,e.FLOAT,!1,0),ta(e,t,a.row,f.rows,1,e.FLOAT,!1,1),ta(e,t,a.shape,f.shapes,2,e.FLOAT,!1,1),f.rooms?ta(e,t,a.room,f.rooms,1,e.FLOAT,!1,1):(e.disableVertexAttribArray(a.room),e.vertexAttrib1f(a.room,0)),e.bindBuffer(e.ARRAY_BUFFER,i[d]),s(a.uv,0),s(a.place,16);let b=p.hasDepth&&u===0;b?(e.enable(e.DEPTH_TEST),e.depthFunc(e.LEQUAL),e.depthMask(!1),e.enable(e.POLYGON_OFFSET_FILL),e.polygonOffset(0,-4)):e.disable(e.DEPTH_TEST),t.drawArraysInstancedANGLE(e.TRIANGLES,0,6,_),b&&(e.disable(e.POLYGON_OFFSET_FILL),e.depthMask(!0),e.disable(e.DEPTH_TEST)),[a.point,a.row,a.shape,a.room,a.uv,a.place].forEach(n=>na(e,t,n)),e.activeTexture(e.TEXTURE0)},dispose(){e.deleteBuffer(r),i.forEach(t=>e.deleteBuffer(t)),e.deleteProgram(n.program)}};function s(n,r){e.enableVertexAttribArray(n),e.vertexAttribPointer(n,4,e.FLOAT,!1,32,r),t.vertexAttribDivisorANGLE(n,1)}}var oy={icon:null,size:.85,tint:null,dark:0xe1624ff,light:0xffffffff,minPixels:6,fullPixels:10,cell:64,maxCell:256,atlasSize:2048},sy=6,cy=200,ly={name:`icons`,attach(e,t={}){let n={...oy,...t},r=e.gl,i=ay(r,e.instancing),a=Math.min(n.atlasSize,r.getParameter(r.MAX_TEXTURE_SIZE)),o=ey(r,ov(a)>a?ov(a)/2:a,()=>e.requestFrame()),s={count:0,atlas:null,close:null,least:[0,0],darkInk:null,lightInk:null},c=-1,l=null,u=[],d=new Float32Array,f=new Float32Array,p=new Float32Array,m=new Set,h=!1,g=0;y(),e.onFrame(()=>{let t=e.nodeShapes();t.version!==c&&b(t);let n=o.work(sy);n.busy&&e.animate(),(n.changed||h)&&x()}),e.onCamera(()=>{g||=setTimeout(()=>{g=0,S()},cy)}),e.addLayer({order:-1,draw:e=>v(e,0),dispose(){clearTimeout(g),i.dispose(),o.dispose()}}),e.addLayer({order:-1,top:!0,draw:e=>v(e,1)});let _={update(e){Object.assign(n,e),y(),_.refresh()},refresh(){c=-1,e.requestFrame()},has:e=>!!e&&m.has(e.id),stats:()=>o.stats(),failed:()=>o.failed(),dispose(){m.clear()}};return e.provide(`icons`,_),e.requestFrame(),_;function v(e,t){i.draw(e,s,t,0),i.draw(e,s,t,1)}function y(){let e=typeof n.tint==`number`;s.least=[n.minPixels,n.fullPixels],s.darkInk=fy(e?n.tint:n.dark),s.lightInk=fy(e?n.tint:n.light)}function b(e){c=e.version,l=e;let t=e.nodes.length,r=n.icon||uy,i=new Set;u=Array(t),d=new Float32Array(t);for(let a=0;a<t;++a){let t=e.nodes[a],s=t?r(t):null,c=s?o.want(s):null;if(u[a]=c,!c)continue;i.add(c);let l=mv(e.kinds[a],e.shapes[2*a],e.shapes[2*a+1],c.aspect,n.size);l&&(d[a]=l.height*(e.shapes[2*a+1]||e.shapes[2*a]))}o.keep(i),h=!0,S()}function x(){h=!1;let{nodes:e,shapes:t,kinds:r,colors:a}=l,c=e.length;f.length===c*8?(f.fill(0),p.fill(0)):(f=new Float32Array(c*8),p=new Float32Array(c*8)),m.clear();let d=n.tint===null||n.tint===void 0,g=n.tint===`auto`;for(let i=0;i<c;++i){let s=u[i],c=s?o.quadOf(s):null;if(!c)continue;let l=mv(r[i],t[2*i],t[2*i+1],s.aspect,n.size);if(!l)continue;let h=i*8,_=c.close?p:f;_.set(c.uv,h),_[h+4]=l.width*c.grow[0],_[h+5]=l.height*c.grow[1],_[h+6]=l.lift,_[h+7]=d?-1:g&&dy(a[i])<.55?1:0,m.add(e[i].id)}let _=!!s.close;s.count=c,s.atlas=o.texture(),s.close=o.closeTexture(),i.update(f,c,0),(s.close||_)&&i.update(p,c,1)}function S(){if(!l||!u.length)return;let t=e.screenPositions();if(!t.sizes)return;let r=Math.min(u.length,t.onScreen.length),i=e.scene.getDrawContext().pixelRatio||1,a=e=>{if(!u[e]||!(t.sizes[e]>0))return 0;let n=t.x[e],r=t.y[e],i=t.radius[e];return n+i>=0&&n-i<=t.width&&r+i>=0&&r-i<=t.height?d[e]*2*i/t.sizes[e]:0},s=0;for(let e=0;e<r;++e)s=Math.max(s,a(e));let c=o.resolution(uv(s,i,n.cell,n.maxCell)),f=o.cell(),p=uv(s,i,1,n.maxCell),m=new Set;if(p>f)for(let e=0;e<r;++e){let t=a(e);t>0&&uv(t,i,1,n.maxCell)>f&&m.add(u[e])}o.closeUp([...m],p)&&(c=!0),c&&e.requestFrame()}}};function uy(e){return e.data&&e.data.icon}function dy(e){let t=e>>>0;return(.299*(t>>>24)+.587*(t>>>16&255)+.114*(t>>>8&255))/255}function fy(e){return new Float32Array([(e>>>24&255)/255,(e>>>16&255)/255,(e>>>8&255)/255,(e&255)/255])}var py={on:[`search`],color:void 0,halo:void 0,width:2,radius:64,count:2,duration:900,stagger:300},my=`
  precision highp float;
  uniform mat4 modelViewProjection;
  uniform vec2 resolution;
  uniform float row;
  // Outer edge of the quad, in device pixels
  uniform float reach;
  ${to}
  attribute vec2 point; // corner of the quad, -0.5..0.5
  varying vec2 vPixel;  // device pixels from the node
  void main() {
    vec4 clip = modelViewProjection * vec4(positionOf(row).xyz, 1.0);
    if (clip.w <= 0.0) {
      gl_Position = NOWHERE;
      return;
    }
    vPixel = point * 2.0 * reach;
    gl_Position = vec4(clip.xy + clip.w * vPixel * 2.0 / resolution, 0.0, clip.w);
  }`,hy=`
  precision mediump float;
  uniform vec4 color;
  uniform vec4 halo;
  uniform float radius; // the ring's middle, device pixels
  uniform float width;  // device pixels
  uniform float alpha;
  varying vec2 vPixel;
  void main() {
    float off = abs(length(vPixel) - radius);
    float ring = clamp(0.5 * width + 0.5 - off, 0.0, 1.0);
    float band = clamp(0.5 * width + 2.0 - off, 0.0, 1.0);
    if (band <= 0.0) discard;
    vec4 c = mix(vec4(halo.rgb, halo.a * band), color, ring);
    gl_FragColor = vec4(c.rgb, c.a * alpha);
  }`,gy=new Float32Array([-.5,-.5,-.5,.5,.5,.5,.5,.5,.5,-.5,-.5,-.5]),_y={name:`pulse`,attach(e,t={}){let n=Object.assign({},py,t),r=e.gl,i=mi(r,my,hy,[`point`],[`modelViewProjection`,`positions`,`positionsSize`,`resolution`,`row`,`reach`,`color`,`halo`,`radius`,`width`,`alpha`]),a=gi(r,gy),o=null,s=null,c=null,l=typeof matchMedia==`function`?matchMedia(`(prefers-reduced-motion: reduce)`):null;return n.on.forEach(t=>e.on(t,e=>{e&&e.node&&u(e.node)})),e.addLayer({order:10,draw(t){if(!c)return;let l=t.time-c.start;if(l>n.duration+n.stagger*(n.count-1)){c=null;return}let u=e.layout.getBody(c.node.id);if(!u){c=null;return}let d=t.drawContext.pixelRatio||1,f=i.uniforms;r.useProgram(i.program),r.uniformMatrix4fv(f.modelViewProjection,!1,t.mvp),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,t.positions.texture),r.uniform1i(f.positions,0),r.uniform2f(f.positionsSize,t.positions.width,t.positions.rows),r.uniform2f(f.resolution,t.drawContext.width,t.drawContext.height),r.uniform1f(f.row,u.index),r.uniform1f(f.reach,(n.radius+n.width+4)*d),r.uniform4fv(f.color,o),r.uniform4fv(f.halo,s),r.uniform1f(f.width,n.width*d),r.bindBuffer(r.ARRAY_BUFFER,a),r.enableVertexAttribArray(i.attributes.point),r.vertexAttribPointer(i.attributes.point,2,r.FLOAT,!1,0,0),r.disable(r.DEPTH_TEST);for(let e=0;e<n.count;++e){let t=(l-e*n.stagger)/n.duration;if(t<0||t>1)continue;let i=1-(1-t)*(1-t);r.uniform1f(f.radius,(8+(n.radius-8)*i)*d),r.uniform1f(f.alpha,1-t),r.drawArrays(r.TRIANGLES,0,6)}r.disableVertexAttribArray(i.attributes.point),e.animate()},dispose(){r.deleteBuffer(a),r.deleteProgram(i.program)}}),{start:u,stop(){c=null},dispose(){c=null}};function u(t){if(l&&l.matches)return;let r=typeof t==`object`&&t?t:e.graph.getNode(t);if(!r)return;let i=e.view.getStyles();o=e2(n.color===void 0?i.focusedRing||gf(e.view.getTheme()).pointedRing:n.color),s=e2(n.halo===void 0?(i.ringHalo&0xffffff00|179)>>>0:n.halo),c={node:r,start:performance.now()},e.requestFrame()}}};function e2(e){return new Float32Array([(e>>>24&255)/255,(e>>>16&255)/255,(e>>>8&255)/255,(e&255)/255])}var t2=[`#3987e5`,`#e66700`,`#da5dad`,`#259f56`,`#9e76f2`,`#b18d2a`,`#c3513d`,`#1aa39a`],n2=`#6e7a8d`,r2={colorBy:void 0,palette:null,linkColors:null,color:void 0,background:`#0e1624`,unit:1,ink:void 0,alpha:[.05/255,.5],crossLinks:.6,minSize:3.5,room:.7,fog:.3,rings:!0,dim:.3,linkWidth:2},i2={name:`style`,attach(e,t={}){let n=Object.assign({},r2,t),r=e.view,i=e.graph,a=null,o=n.alpha[1],s=n.minSize,c=0,l=0,u=!1;return f(),e.onFrame(e=>{u||p(),(e.positions||e.camera)&&m()}),e.onCamera(m),i.on(`changed`,d),{legend:()=>a.legend,colorOf:e=>a.nodeColor(e),linkAlpha:()=>o,nodeMinSize:()=>s,update(e){e&&Object.assign(n,e),f()},dispose(){clearTimeout(c),i.off(`changed`,d)}};function d(){f()}function f(){let t=r4(n.background),c=hf[_f(t)];a=l2(i,n);let l=tp(t);e.scene.setClearColor(l[0]/255,l[1]/255,l[2]/255,1),r.setTheme(_f(t));let d=_2(t);r.setDrawing({nodeSize:a2(n.unit),nodeRoom:n.room,fog:n.fog,linkWidth:n.linkWidth}),r.setNodeColor(a.nodeColor),r.setLinkColor(a.linkColor(o)),r.setNodeMinSize(s);let f={litLinkColor:c.text,litLinkAlpha:.7,dimAlpha:n.dim};n.rings&&Object.assign(f,{pointedColor:0,pointedMinSize:10,pointedRing:c.pointedRing,selectedColor:0,selectedMinSize:8,selectedRing:c.selectedRing,focusedRing:c.focusedRing,ringHalo:d,ringGap:2,ringWidth:2}),r.setStyles(f),u=!1,m()}function p(){let e=r.getModule&&r.getModule(`labels`);if(!e)return;u=!0;let t=r4(n.background);e.update({color:hf[_f(t)].text,halo:(_2(t)&0xffffff00|179)>>>0,haloWidth:2})}function m(){c||=setTimeout(h,Math.max(0,300-(performance.now()-l)))}function h(){c=0,l=performance.now();let e=r.getLayout();if(!e||!e.simulator)return;let t=e.simulator,i=t.store.pos,u=t.store.D,d=t.springStore,f=t.store.n;if(!f)return;let p=e.getGraphRect(),m=p.max_x-p.min_x,h=p.max_y-p.min_y,_=g(p);if(!(_>0)||!(m>0)||!(h>0))return;let v=m*h*_*_/f,y=Math.min(n.minSize,Math.max(1,Math.sqrt(.15*v)));if(Math.abs(y-s)>.1&&(s=y,r.setNodeMinSize(y)),!d.n)return;let b=c2(i,u,d,p,_,n.linkWidth);if(!(b>0))return;let[x,S]=n.alpha,C=Math.min(S,Math.max(x,(n.ink===void 0?hf[r.getTheme()].linkInk:n.ink)/Math.max(b,1e-9)));Math.abs(C-o)/o<.15||(o=C,r.setLinkColor(a.linkColor(o)))}function g(e){let t=(e.min_x+e.max_x)/2,n=(e.min_y+e.max_y)/2,i=e.min_z===void 0?0:(e.min_z+e.max_z)/2,a=r.toScreen(t,n,i),o=r.toScreen(t+1,n,i),s=r.toScreen(t,n+1,i);return!a||!o||!s?0:Math.max(Math.hypot(o.x-a.x,o.y-a.y),Math.hypot(s.x-a.x,s.y-a.y))}}};function a2(e=1){return t=>{let n=function(e){let t=e.links;return t?t.size===void 0?t.length:t.size:0}(t);return e*(n<=1?.5:.5*Math.sqrt(n))}}var o2=32,s2=64;function c2(e,t,n,r,i,a){let o=n.n,s=a/i,c=Math.max(r.max_x-r.min_x,o2*s),l=Math.max(r.max_y-r.min_y,o2*s);if(!o||!(c>0)||!(l>0))return 0;let u=(r.min_x+r.max_x)/2-c/2,d=(r.min_y+r.max_y)/2-l/2,f=c/o2,p=l/o2,m=Math.min(f,p),h=new Float64Array(1024),g=Math.max(1,Math.floor(o/2e4));for(let r=0;r<o;r+=g){let i=n.from[r]*t,a=n.to[r]*t,o=e[i],s=e[i+1],c=e[a]-o,l=e[a+1]-s,_=Math.hypot(c,l),v=Math.min(s2,Math.max(1,Math.ceil(_/m))),y=_*g/v;for(let e=0;e<v;++e){let t=(e+.5)/v,n=Math.min(31,Math.max(0,Math.floor((o+c*t-u)/f))),r=Math.min(31,Math.max(0,Math.floor((s+l*t-d)/p)));h[r*o2+n]+=y}}let _=f*p,v=[];for(let e=0;e<h.length;++e)h[e]>0&&v.push(h[e]*s/_);return v.length?(v.sort((e,t)=>e-t),v[Math.floor(.9*(v.length-1))]):0}function l2(e,t={}){let n=Object.assign({},r2,t),r=r4(n.background),i=hf[_f(r)],a=e=>n4(e,r),o=typeof n.colorBy==`function`?n.colorBy:n.colorBy?e=>e.data&&e.data[n.colorBy]:function(e,t){let n=!1,r=0;return e.forEachNode(e=>(r+=1,e.data&&e.data[t]!==void 0&&(n=!0),n||r>=200)),n}(e,`group`)?e=>e.data&&e.data.group:null,s=typeof n.colorBy==`string`?n.colorBy.replace(/^_/,``):`group`,c=_2(a(n.color||i.node)),l=i.link,u=n.linkColors?d2(n.linkColors,a):null;if(!o)return{nodeColor:()=>c,legend:null,linkColor:p2(e=>u?f2(u,e,(l|g2(e))>>>0):(l|g2(e))>>>0)};let d=new Map;e.forEachNode(e=>{let t=o(e);t!=null&&t!==``&&d.set(t,(d.get(t)||0)+1)});let f=Array.from(d.keys()).sort((e,t)=>d.get(t)-d.get(e)||String(e).localeCompare(String(t))),p=new Map,m=null;n.palette?(f.forEach(e=>p.set(e,a(n.palette[e]||`#6e7a8d`))),m=u2(s,f,d,p,10)):f.length&&f.every(e=>t4(String(e)))?f.forEach(e=>p.set(e,a(t4(String(e))))):(f.forEach((e,t)=>p.set(e,t<t2.length?t2[t]:n2)),m=u2(s,f,d,p,t2.length));let h=new Map;p.forEach((e,t)=>h.set(t,_2(e)));let g=_2(n2);return{nodeColor:e=>h.get(o(e))||g,linkColor:p2(t=>{let r=g2(t),i=(l|g2(t*n.crossLinks))>>>0;return u?f2(u,t,i):t=>{let n=e.getNode(t.fromId),a=e.getNode(t.toId),s=n&&o(n),c=a&&o(a);return s===void 0||s!==c||!h.has(s)?i:(h.get(s)&0xffffff00|r)>>>0}}),legend:m}}function u2(e,t,n,r,i){if(t.length<2||t.every(e=>typeof e==`number`||/^\d+$/.test(String(e))))return null;let a=t.slice(0,i),o=t.slice(i);return{title:e,items:a.map(e=>({color:r.get(e),label:String(e),count:n.get(e)})),more:o.length?{count:o.length,nodes:o.reduce((e,t)=>e+n.get(t),0),color:n2}:null}}function d2(e,t){let n=new Map;return r=>{if(!r)return 0;if(!n.has(r)){let i=e===`self`?t4(String(r)):e[r];n.set(r,i?_2(t(i)):0)}return n.get(r)}}function f2(e,t,n){let r=g2(Math.max(t,.8));return t=>{let i=e(t.data);return i?(i&0xffffff00|r)>>>0:n}}function p2(e){let t=1/255;return n=>{if(n>=t)return e(n);let r=n/t,i=e(t),a=typeof i==`function`?i:()=>i;return e=>h2(e)<r?a(e):(a(e)&0xffffff00)>>>0||0xffffff00}}var m2=new WeakMap;function h2(e){let t=m2.get(e);if(t!==void 0)return t;let n=String(e.fromId)+`:`+String(e.toId),r=0x811c9dc5;for(let e=0;e<n.length;++e)r=Math.imul(r^n.charCodeAt(e),16777619);return t=(r>>>0)/4294967296,m2.set(e,t),t}function g2(e){return Math.max(1,Math.min(255,Math.round(e*255)))}function _2(e,t=255){let n=e.replace(`#`,``);return n.length===3&&(n=n.split(``).map(e=>e+e).join(``)),(parseInt(n.slice(0,6),16)<<8|t)>>>0}var e4=null;function t4(e){if(/^#[0-9a-f]{6}$/i.test(e))return e.toLowerCase();if(/^#[0-9a-f]{3}$/i.test(e))return`#`+e.slice(1).split(``).map(e=>e+e).join(``).toLowerCase();if(typeof document>`u`)return null;e4||=document.createElement(`canvas`).getContext(`2d`),e4.fillStyle=`#000001`,e4.fillStyle=e;let t=e4.fillStyle;return t===`#000001`&&e.toLowerCase()!==`#000001`?null:/^#[0-9a-f]{6}$/i.test(t)?t:null}function n4(e,t=`#0e1624`,n=3){let r=tp(e),i=tp(t);if(a4(r,i)>=n)return e;let a=_f(t)===`light`?0:255;for(let e=.05;e<=1.001;e+=.05){let t=r.map(t=>t+(a-t)*e);if(a4(t,i)>=n)return i4(t)}return a?`#ffffff`:`#000000`}function r4(e){let t=t4(String(e));if(!t)throw Error(`The style module needs a color for its background, and got: `+e);return t}function i4(e){return`#`+e.map(e=>Math.round(e).toString(16).padStart(2,`0`)).join(``)}function a4(e,t){let n=np(e),r=np(t);return(Math.max(n,r)+.05)/(Math.min(n,r)+.05)}var o4=Math.SQRT2,s4=.01;function c4(e,t,n){if(!(t>0)||!(n>0))return{length:0,at:()=>({share:1,width:n})};if(!(e>s4*Math.min(t,n))){let e=Math.log(n/t);return{length:Math.abs(e)/o4,at:r=>r>=1?{share:1,width:n}:r<=0?{share:0,width:t}:{share:r,width:t*Math.exp(e*r)}}}let r=o4*o4,i=r*r,a=(n*n-t*t+i*e*e)/(2*t*r*e),o=(n*n-t*t-i*e*e)/(2*n*r*e),s=-Math.asinh(a),c=(-Math.asinh(o)-s)/o4,l=Math.cosh(s),u=Math.sinh(s);return{length:c,at(i){if(i<=0)return{share:0,width:t};if(i>=1)return{share:1,width:n};let a=o4*i*c+s,o=t/r*(l*Math.tanh(a)-u);return{share:Math.max(0,Math.min(1,o/e)),width:t*l/Math.cosh(a)}}}}var l4=32,u4=1.5,d4=3,f4={padding:24,labelRoom:{x:60,y:12},maxScale:12,ease:.08,bulk:.01,bulkSlack:2,tilt:{theta:.6,phi:.5},key:`0`,minRoom:120,orient:1.25,orientTime:400,follow:!0},p4={name:`fit`,attach(e,t){let n={...f4,...t},r=!!n.follow,i=r,a=null,o=!1,s=null,c=new Set,l=e.scene.getDrawContext().canvas,u=typeof matchMedia==`function`?matchMedia(`(prefers-reduced-motion: reduce)`):null,d=null,f=null,p=setInterval(function(){if(!r||!f||typeof document<`u`&&document.hidden)return;let t=e.visibleArea&&e.visibleArea(),i=t&&t.largestRect();if(i&&Math.abs(i.x-f.x)+Math.abs(i.y-f.y)+Math.abs(i.width-f.width)+Math.abs(i.height-f.height)>16){if(O(i)){f=i;return}o=!0,e.requestFrame();let t=e.layout;n.orient&&t&&t.getStability&&t.getStability().stable&&setTimeout(()=>{r&&T()},450)}},400),m=0,h=0,g=!1,_=0,v=null,y=!1;e.onFrame(t=>{if(S(e.layout),C(),h&&D()&&function(){m&&cancelAnimationFrame(m),m=0;let e=M(),t=h;h=0,e&&e.rotateByAngle&&(e.rotateByAngle(-t,0),e.redraw(),r&&(i=!0,a=null))}(),v&&!_&&(a&&P()?v=null:t.positions&&(R(v(),F()),a=N(),e.animate())),r){if(a&&P())j(!1);else if(e.flags&&e.flags.count&&e.flags.count(4))(t.positions||t.structure||o)&&(y=!0);else if(i||t.positions||t.structure||o||y){y=!1;let e=i;i=!1,z(e)}}}),n.key&&e.input.add({name:`fit`,priority:45,key(e){return e.key!==n.key||e.ctrlKey||e.metaKey||e.altKey?!1:(x.fit(),!0)}});let b=()=>{r&&(i=!0,a=null,e.requestFrame())};window.addEventListener(`resize`,b);let x={fit(){k(),v=null,g=!0,i=!0,a=null,j(!0),e.requestFrame()},follow(t){j(!!t),t&&(i=!0,a=null,e.requestFrame())},following:()=>r,zoomTo(e,t={}){return A(e,t)},key:n.key,on(e){return c.add(e),()=>c.delete(e)},dispose(){clearInterval(p),window.removeEventListener(`resize`,b),m&&cancelAnimationFrame(m),_&&cancelAnimationFrame(_),S(null),c.clear()}};return e.provide(`fit`,x),x;function S(e){e!==d&&(d&&d.off&&d.off(`stable`,w),(d=e&&e.on?e:null)&&d.on(`stable`,w),r&&(i=!0,a=null))}function C(){let t=e.layout;if(!n.tilt||!t||s===t)return;s=t;let o=t.simulator&&t.simulator.store,c=M();!c||!o||o.D<3||I().theta>=.05||L(c,n.tilt.theta||0,(n.tilt.phi||0)+I().phi)&&(a&&=N(),r&&(i=!0))}function w(e){e&&r&&n.orient&&T()}function T(){if(D()||e.flags&&e.flags.ids(15).length)return;let t=M(),a=e.layout&&e.layout.simulator&&e.layout.simulator.store;if(!t||!t.allowRotation||!a||a.D!==2||a.n<3||I().theta>.05)return;let o=g4(a);if(!o)return;let s=l.getBoundingClientRect(),c=e.visibleArea&&e.visibleArea(),d=c&&c.largestRect()||{width:s.width,height:s.height};if(Math.abs(d.width/d.height-1)<.15)return;let f=e.toScreen(o.cx,o.cy,0),p=e.toScreen(o.cx+o.ux,o.cy+o.uy,0);if(!f||!p)return;let g=Math.atan2(p.y-f.y,p.x-f.x),_=d.height>d.width?Math.PI/2:0,v=_-g;for(;v>Math.PI/2;)v-=Math.PI;for(;v<-Math.PI/2;)v+=Math.PI;if(Math.abs(v)<.05)return;let y=Math.min(d.width/o.extent(g),d.height/o.extent(g+Math.PI/2)),b=Math.min(d.width/o.extent(_),d.height/o.extent(_+Math.PI/2));if(!(b*b>=n.orient*y*y))return;t.rotateByAngle(.01,0),t.redraw();let x=e.toScreen(o.cx+o.ux,o.cy+o.uy,0),S=e.toScreen(o.cx,o.cy,0);if(t.rotateByAngle(-.01,0),t.redraw(),!x||!S)return;let C=Math.atan2(x.y-S.y,x.x-S.x)-g;C>Math.PI&&(C-=2*Math.PI),C<-Math.PI&&(C+=2*Math.PI);let w=(Math.sign(C)||1)*v,T=0,E=performance.now(),O=u&&u.matches?0:n.orientTime;m&&cancelAnimationFrame(m);let k=()=>{if(m=0,!r)return;let e=O>0?Math.min(1,(performance.now()-E)/O):1,n=e<1?1-(1-e)**3:1,a=w*n;t.rotateByAngle(a-T,0),t.redraw(),h+=a-T,T=a,i=!0,z(!0),e<1&&(m=requestAnimationFrame(k))};k()}function E(){return!!(e.view.hasBoxes&&e.view.hasBoxes())}function D(){return e.view.staysLevel?e.view.staysLevel():E()}function O(t){let r=f;if(!(t.x<=r.x+1&&t.y<=r.y+1&&t.x+t.width>=r.x+r.width-1&&t.y+t.height>=r.y+r.height-1)||Math.hypot(t.x+t.width/2-r.x-r.width/2,t.y+t.height/2-r.y-r.height/2)>l4)return!1;let i=e.layout,a=i&&m4(i,n.bulk,n.bulkSlack),o=a&&B(a);if(!o||!(o.width>0)||!(o.height>0))return!1;let s=e=>Math.min(e.width/o.width,e.height/o.height);return s(t)<1.05*s(r)}function k(){let e=M();e&&e.panAnimation&&e.panAnimation.cancel(),e&&e.rotateAnimation&&e.rotateAnimation.cancel()}function A(t,{linkPixels:n=40,nodePixels:r=0,exact:i=!1,enough:o=0,duration:s=450}={}){let c=M(),d=e.layout;if(!c||!d||!t||!d.getBody(t.id))return!1;let f=d.getNodePosition(t.id),p=[];e.graph.forEachLinkedNode(t.id,e=>{if(!d.getBody(e.id))return;let t=d.getNodePosition(e.id);p.push(Math.hypot(t.x-f.x,(t.y||0)-(f.y||0),(t.z||0)-(f.z||0)))}),p.sort((e,t)=>e-t);let m=p.length?p[Math.floor(p.length/2)]:0;m>0||(m=d.simulator&&d.simulator.springLength&&d.simulator.springLength()||10);let h=l.getBoundingClientRect(),g=e.scene.getDrawContext().fov,y=e.scene.getDrawContext().view,b={center:Array.from(y.center),r:F()},x=e=>h.height/2/(e*Math.tan(g/2)),S=n/m,C=e.discsOf?e.discsOf([t])[0]:null,w=C&&r>0?(C.width||2*C.radius)/x(b.r):0;w>0&&(S=Math.max(S,r/w));let T=h.height/2/(S*Math.tan(g/2)),E=i?T:Math.min(b.r,T);!i&&x(b.r)>=S&&(E=b.r);let D=e.visibleArea&&e.visibleArea(!0),O=D&&D.largestRect()||{x:0,y:0,width:h.width,height:h.height};if(o>0&&C&&x(b.r)>=o*S){let e=(C.width||2*C.radius)/2,t=(C.height||2*C.radius)/2;if(C.x-e>=O.x&&C.x+e<=O.x+O.width&&C.y-t>=O.y&&C.y+t<=O.y+O.height)return!1}let A=-(O.x+O.width/2-h.width/2)/x(E),I=-(O.y+O.height/2-h.height/2)/x(E),L=Array.from(y.cameraWorld),z=()=>{let e=d.getNodePosition(t.id),n=e.x,r=e.y||0,i=e.z||0;return[n+L[0]*A-L[4]*I,r+L[1]*A-L[5]*I,i+L[2]*A-L[6]*I]};j(!1),k(),v=null,_&&cancelAnimationFrame(_);let B=Math.min(O.width,O.height)/x(1),V=()=>{let e=z();return{to:e,flight:c4(Math.hypot(e[0]-b.center[0],e[1]-b.center[1],e[2]-b.center[2]),B*b.r,B*E)}},H=Math.min(d4,Math.max(1,V().flight.length/u4)),ee=(H-1)/2,U=performance.now(),W=u&&u.matches?0:s*H,te=!1,ne=()=>{if(_=0,te&&P()){v=null;return}let e=W>0?Math.min(1,(performance.now()-U)/W):1,{to:t,flight:n}=V(),r=n.at(e<1?function(e,t){let n=1-(1-e)**3;return n+((e<.5?4*e*e*e:1-(2-2*e)**3/2)-n)*t}(e,ee):1);R(b.center.map((e,n)=>e+(t[n]-e)*r.share),r.width/B),a=N(),te=!0,e<1?_=requestAnimationFrame(ne):v=z};return ne(),!0}function j(e){e!==r&&(r=e,e||(a=null),c.forEach(e=>e(r)))}function M(){return e.view.getCamera&&e.view.getCamera()}function N(){let t=e.scene.getDrawContext().view;return Array.from(t.position).concat(Array.from(t.center))}function P(){let e=N(),t=1e-6*Math.max(1,Math.abs(F()));for(let n=0;n<e.length;++n)if(Math.abs(e[n]-a[n])>t)return!0;return!1}function F(){let t=e.scene.getDrawContext().view,n=t.position,r=t.center;return Math.hypot(n[0]-r[0],n[1]-r[1],n[2]-r[2])}function I(){let t=e.scene.getDrawContext().view,n=t.position,r=t.center,i=n[0]-r[0],a=n[1]-r[1],o=n[2]-r[2];return{theta:Math.acos(Math.max(-1,Math.min(1,o/(Math.hypot(i,a,o)||1)))),phi:Math.atan2(a,i)}}function L(e,t,n){if(!e.allowRotation||!e.rotateByAngle)return!1;let r=I();return e.rotateByAngle(n-r.phi,t-r.theta),e.redraw(),!0}function R(t,n){let r=M(),i=e.scene.getDrawContext().view,a=F();i.center[0]=t[0],i.center[1]=t[1],i.center[2]=t[2],a>0&&Math.abs(n/a-1)>1e-9&&r.zoomCenterByScaleFactor(1-n/a,0,0),r.redraw()}function z(t){let r=M(),i=e.layout;if(!r||!i)return;let s=m4(i,n.bulk,n.bulkSlack);if(!s)return;if(E()){let t=e.view.nodeExtent();s.minX-=t.x,s.maxX+=t.x,s.minY-=t.y,s.maxY+=t.y}let c=l.getBoundingClientRect(),d=e.visibleArea&&e.visibleArea(g);g=!1;let p=d&&d.largestRect();if(d&&d.anyHidden&&(!p||p.height<n.minRoom||p.width<n.minRoom))return;let m=p||{x:0,y:0,width:c.width,height:c.height};f=m;let h=e.view.getModule&&e.view.getModule(`labels`)&&n.labelRoom&&!E()?n.labelRoom:{x:0,y:0},_=Math.min(n.padding,Math.max(8,.04*Math.min(m.width,m.height))),v=Math.min(_+Math.min(h.x,.08*m.width),m.width/4),y=Math.min(_+h.y,m.height/4),b={x:m.x+v,y:m.y+y,width:Math.max(1,m.width-2*v),height:Math.max(1,m.height-2*y)},x=e.scene.getDrawContext().view,S={center:Array.from(x.center),r:F()},C=e.scene.getDrawContext().fov,w=e=>c.height/2/(e*Math.tan(C/2)),T=c.height/2/(n.maxScale*Math.tan(C/2)),D=[(s.minX+s.maxX)/2,(s.minY+s.maxY)/2,(s.minZ+s.maxZ)/2],O=Math.max(S.r,T);R(D,O);for(let e=0;e<6;++e){let e=B(s);if(!e){O*=2,R(D,O);continue}let t=Math.max(e.width/b.width,e.height/b.height,.001),n=Math.max(O*t,T),r=w(O),i=w(n),a=c.width/2,o=c.height/2,l=(e.x+e.width/2-a)/r-(b.x+b.width/2-a)/i,u=(e.y+e.height/2-o)/r-(b.y+b.height/2-o)/i,d=x.cameraWorld;D=[D[0]+d[0]*l-d[4]*u,D[1]+d[1]*l-d[5]*u,D[2]+d[2]*l-d[6]*u];let f=Math.abs(n/O-1)<.002&&Math.abs(l*i)<.5&&Math.abs(u*i)<.5;if(O=n,R(D,O),f)break}if(o=!1,!t&&O<S.r*.995&&!(u&&u.matches)){let e=n.ease;O=S.r*(O/S.r)**+e,D=D.map((t,n)=>S.center[n]+(t-S.center[n])*e),R(D,O),o=!0}a=N(),e.animate()}function B(t){if(t.D>2)return H(t);let n=t.corners||=V(t),r=1/0,i=1/0,a=-1/0,o=-1/0;for(let t=0;t<n.length;t+=2){let s=e.toScreen(n[t],n[t+1],0);if(!s)return null;s.x<r&&(r=s.x),s.x>a&&(a=s.x),s.y<i&&(i=s.y),s.y>o&&(o=s.y)}return{x:r,y:i,width:Math.max(a-r,.001),height:Math.max(o-i,.001)}}function V(t){let n=e.scene.getDrawContext().view.cameraWorld,r=n[0],i=n[1],a=n[4],o=n[5],s=Math.hypot(r,i)||1,c=Math.hypot(a,o)||1;if(r/=s,i/=s,a/=c,o/=c,Math.abs(r-1)<1e-9&&Math.abs(o-1)<1e-9)return[t.minX,t.minY,t.maxX,t.minY,t.minX,t.maxY,t.maxX,t.maxY];let{pos:l,D:u,n:d}=e.layout.simulator.store,f=1/0,p=-1/0,m=1/0,h=-1/0;for(let e=0;e<d;++e){let n=l[e*u],s=l[e*u+1];if(!(n>=t.minX&&n<=t.maxX&&s>=t.minY&&s<=t.maxY))continue;let c=n*r+s*i,d=n*a+s*o;c<f&&(f=c),c>p&&(p=c),d<m&&(m=d),d>h&&(h=d)}if(!(f<=p))return[t.minX,t.minY,t.maxX,t.minY,t.minX,t.maxY,t.maxX,t.maxY];let g=(e,t)=>[e*r+t*a,e*i+t*o];return[].concat(g(f,m),g(p,m),g(f,h),g(p,h))}function H(t){let{pos:n,D:r,n:i}=e.layout.simulator.store,a=Math.max(1,Math.floor(i/3e3)),o=1/0,s=1/0,c=-1/0,l=-1/0;for(let u=0;u<i;u+=a){let i=n[u*r],a=n[u*r+1],d=n[u*r+2];if(!(i>=t.minX&&i<=t.maxX&&a>=t.minY&&a<=t.maxY&&d>=t.minZ&&d<=t.maxZ))continue;let f=e.toScreen(i,a,d);if(!f)return null;f.x<o&&(o=f.x),f.x>c&&(c=f.x),f.y<s&&(s=f.y),f.y>l&&(l=f.y)}return o<=c?{x:o,y:s,width:Math.max(c-o,.001),height:Math.max(l-s,.001)}:null}}};function m4(e,t=0,n=1/0){let r=e&&e.simulator&&e.simulator.store;if(!r||!r.pos||!r.n)return null;let{pos:i,D:a,n:o}=r,s=Math.min(a,3),c=[1/0,1/0,1/0],l=[-1/0,-1/0,-1/0];for(let e=0;e<o;++e)for(let t=0;t<s;++t){let n=i[e*a+t];Number.isFinite(n)&&(n<c[t]&&(c[t]=n),n>l[t]&&(l[t]=n))}if(!(c[0]<=l[0]))return null;for(let e=s;e<3;++e)c[e]=l[e]=0;if(t>0&&o>=50){let e=!1,r=c.slice(),u=l.slice();for(let d=0;d<s;++d){let s=h4(i,a,o,d,c[d],l[d],t);l[d]-c[d]>n*(s[1]-s[0])&&(r[d]=s[0],u[d]=s[1],e=!0)}if(e)for(let e=0;e<s;++e){let t=(u[e]-r[e])*.04;c[e]=Math.max(c[e],r[e]-t),l[e]=Math.min(l[e],u[e]+t)}}return{minX:c[0],maxX:l[0],minY:c[1],maxY:l[1],minZ:c[2],maxZ:l[2],D:a}}function h4(e,t,n,r,i,a,o){if(!(a>i))return[i,a];let s=new Uint32Array(4096),c=4095/(a-i),l=0;for(let a=0;a<n;++a){let n=e[a*t+r];Number.isFinite(n)&&(s[Math.floor((n-i)*c)]+=1,l+=1)}let u=Math.floor(l*o),d=0,f=4095;for(let e=0;d<4095&&!((e+=s[d])>u);++d);for(let e=0;f>0&&!((e+=s[f])>u);--f);return[i+d/c,i+(f+1)/c]}function g4(e){let{pos:t,D:n,n:r}=e,i=0,a=0,o=0;for(let e=0;e<r;++e){let r=t[e*n],s=t[e*n+1];Number.isFinite(r)&&Number.isFinite(s)&&(i+=r,a+=s,o+=1)}if(o<3)return null;i/=o,a/=o;let s=0,c=0,l=0;for(let e=0;e<r;++e){let r=t[e*n]-i,o=t[e*n+1]-a;Number.isFinite(r)&&Number.isFinite(o)&&(s+=r*r,c+=o*o,l+=r*o)}let u=.5*Math.atan2(2*l,s-c),d=Math.cos(u),f=Math.sin(u),p=[],m=[],h=Math.max(1,Math.floor(r/5e3));for(let e=0;e<r;e+=h){let r=t[e*n]-i,o=t[e*n+1]-a;Number.isFinite(r)&&Number.isFinite(o)&&(p.push(r*d+o*f),m.push(-r*f+o*d))}let g=e=>{e.sort((e,t)=>e-t);let t=Math.floor(e.length*.01);return Math.max(1e-6,e[e.length-1-t]-e[t])},_=g(p),v=g(m);return{cx:i,cy:a,ux:d,uy:f,extent:e=>Math.abs(_*Math.cos(e))+Math.abs(v*Math.sin(e))}}var _4={nodeLabel:e=>{let t=e.data;if(t&&typeof t==`object`){if(t.label!==void 0&&t.label!==null)return String(t.label);if(t.name!==void 0&&t.name!==null)return String(t.name)}return String(e.id)},theme:`dark`,nodeColor:void 0,linkColor:void 0,linkWidth:2,linkArrow:void 0,linkArrowSize:void 0,nodeSize:e=>e.data&&e.data.size||1,nodeCorner:.25,nodeShape:void 0,nodeMinSize:0,nodeRoom:0,blend:`normal`,fog:1},e3={pointedColor:0xffffffff,pointedScale:1.5,pointedMinSize:8,selectedColor:0xffc24bff,selectedScale:1.25,selectedMinSize:6,pointedRing:0,selectedRing:0,focusedRing:0,ringHalo:204,ringGap:2,ringWidth:2,litLinkAlpha:.8,litLinkColor:0,dimAlpha:.15},t3={mouse:8,pen:10,touch:16,touchMax:32},n3=4,r3={nodes:1e3,links:1e5};function i3(e,t={}){let n=e.getGL(),{instancing:r,maxTextureSize:i}=pi(n),a=t.graph;if(!a)throw Error(`createView() needs a graph`);let o=e.getDrawContext().canvas,s={..._4};[`theme`,`nodeColor`,`linkColor`,`linkWidth`,`linkArrow`,`linkArrowSize`,`nodeSize`,`nodeShape`,`nodeCorner`,`nodeLabel`,`nodeMinSize`,`nodeRoom`,`blend`,`fog`].forEach(e=>{t[e]!==void 0&&(s[e]=t[e])});let c=gf(s.theme),l={...t.styles||{}},u={...e3,...c.styles,...l},d={...t3,...t.reach||{}},f={pointedColor:new Float32Array(4),pointedSize:new Float32Array(2),selectedColor:new Float32Array(4),selectedSize:new Float32Array(2),pointedRing:new Float32Array(4),selectedRing:new Float32Array(4),focusedRing:new Float32Array(4),ringHalo:new Float32Array(4),ringSize:new Float32Array(2),litAlpha:1,litColor:new Float32Array(4),dimAlpha:1,minSize:0,corner:.25,fog:new Float32Array([0,1,1])},p=es(n,r),m=ts(n,r),h=null,g={texture:null,rows:0,data:null,stale:!0},_={texture:null,width:os,rows:0,data:null,hasDepth:!1},v={count:0,rows:n.createBuffer(),shapes:n.createBuffer(),kinds:n.createBuffer(),colors:n.createBuffer(),rooms:null,rowCount:0},y=n.createBuffer(),b={data:new Float32Array,reach:new Float32Array,cache:{},at:-1/0,ms:0,timer:0,stale:!0},x={cx:0,cy:0,cz:0,radius:0,box:[0,0,0,0,0,0],at:-1,found:!1},S=0,C={count:0,ends:n.createBuffer(),colors:n.createBuffer(),arrows:n.createBuffer(),width:s.linkWidth,heads:0,head:0},w={nodes:{count:0,rows:n.createBuffer(),shapes:n.createBuffer(),kinds:n.createBuffer(),colors:n.createBuffer()},edges:{count:0,ends:n.createBuffer(),colors:n.createBuffer(),arrows:n.createBuffer(),width:s.linkWidth,heads:0,head:0}},T={nodes:[],sizes:new Float32Array,shapes:new Float32Array,kinds:new Float32Array,colors:new Uint32Array,maxSize:0,smallest:0,boxed:0,cornered:0,extent:{x:0,y:0}},E=0,D=!0,O=!0,k=!0,A=!0,j=!0,M=!1,N=!1,P=!1,F=null,I=ol(()=>{j=!0,e.renderFrame()}),L=new Uint8Array,R=[],z=s3(),V=ms(),H=new Set,ee=new Set,U=new Map,W=[],te=!1,ne=0,G=[],re=o.style?o.style.cursor:``,ie=new B;ie.type=`GraphView`,ie.draw=function(t,i){lt(),nn(i),n.depthMask(!0),n.clear(n.DEPTH_BUFFER_BIT);let a=ie.modelViewProjection,o=s.blend===`add`;o&&n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE_MINUS_SRC_ALPHA),ct(C,0,a,i),o&&n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA),w.edges.width=C.width,T.boxed&&ct(w.edges,1,a,i),p.draw(v,_,a,i,f,0),T.boxed||ct(w.edges,1,a,i);let c=W.length?{gl:n,instancing:r,nodes:v,positions:_,mvp:a,drawContext:i,style:f,time:performance.now()}:null;W.forEach(e=>{e.top||e.draw(c)}),p.draw(w.nodes,_,a,i,f,1),W.forEach(e=>{e.top&&e.draw(c)}),(D||O||k||A||j||N||te)&&(te=!1,Promise.resolve().then(()=>e.renderFrame()))},ie.dispose=rn,e.appendChild(ie);let ae=t.occlusion===!1?null:tf(o,typeof t.occlusion==`function`?t.occlusion:null),K=null,q=null;t.input!==!1&&(K=dd(e,t.camera,{is3D:()=>!!F&&F.simulator.store.D>=3,depthAt:function(e,t){let n=fe();if(!n)return null;let r=o.getBoundingClientRect();return oc(n,e-r.left,t-r.top,.25*Math.min(r.width,r.height))},shownAt:function(){let e=fe(),t=e&&sc(e);if(!t)return null;let n=o.getBoundingClientRect();return{clientX:t.x+n.left,clientY:t.y+n.top,depth:t.depth}},limits:function(){if(!F||!v.count||!S||(x.at!==S&&pt(),!x.found))return null;let t=x.box,n=_.hasDepth?T.maxSize/2:0,r=Math.max(T.extent.x,n),i=Math.max(T.extent.y,n),a=e.getDrawContext(),o=a.width/a.pixelRatio,s=a.height/a.pixelRatio,c=ae&&ae.last(),l=c&&c.largestRect();return{box:[t[0]-r,t[1]-i,t[2]-n,t[3]+r,t[4]+i,t[5]+n],round:_.hasDepth,smallest:T.smallest,free:l&&l.width>0&&l.height>0?l:{x:0,y:0,width:o,height:s}}}}),(q=pl(o,{pick:function(e,t,n){if(n.pointerType!==`touch`){let n=U.get(`litAt`),r=n?n(e,t):null;if(r&&r.node&&pe(r.node.id)>=0)return r}return de(e,t,{pointerType:n.pointerType,width:n.width})},emit:(e,t)=>z.emit(e,t),hasListeners:e=>z.has(e),scenePoint:function(e,t){let n=rt(e,t);return n?{x:n[0],y:n[1],z:n[2]}:null},onPress:()=>K.stop(),settings:t.input})).add(K.handler)),e.on(`transform`,it),a.on(`changed`,at),se(t.layout);let oe={setLayout:se,setNodeColor:function(t){s.nodeColor=t,O=!0,e.renderFrame()},setLinkColor:function(t){s.linkColor=t,k=!0,e.renderFrame()},setNodeMinSize:function(t){s.nodeMinSize=t||0,e.renderFrame()},setDrawing:function(t){[`nodeSize`,`nodeShape`,`nodeCorner`,`linkWidth`,`linkArrow`,`linkArrowSize`,`nodeRoom`,`fog`,`blend`].forEach(e=>{t[e]!==void 0&&(s[e]=t[e])}),(t.nodeSize!==void 0||t.nodeShape!==void 0)&&(O=!0),(t.linkWidth!==void 0||t.linkArrow!==void 0||t.linkArrowSize!==void 0)&&(k=!0),b.stale=!0,g.stale=!0,e.renderFrame()},setStyles:function(t){Object.assign(l,t),Object.assign(u,t),e.renderFrame()},getStyles:()=>({...u}),setTheme:function(t){c=gf(t),t!==s.theme&&(s.theme=t,u={...e3,...c.styles,...l},s.nodeColor===void 0&&(O=!0),s.linkColor===void 0&&(k=!0),z.emit(`theme`,{theme:t}),e.renderFrame())},getTheme:()=>s.theme,invalidate:J,refresh:function(){O=k=A=!0,e.renderFrame()},use:function(e,t){if(!e||typeof e.attach!=`function`)throw Error(`view.use() needs a module with attach(ctx, options)`);if(!q)throw Error(`The ${e.name||``} module needs input, but this view was created with input: false`);let n={module:e,cleanups:[],cursor:null,disposed:!1};G.push(n);let r;try{r=e.attach(le(n),t||{})||{}}catch(e){throw ce(n),e}let i=r.dispose;return r.dispose=()=>{n.disposed||(i&&i.call(r),ce(n))},n.result=r,r},getModule(e){for(let t=G.length-1;t>=0;--t)if(G[t].module.name===e&&G[t].result)return G[t].result;return null},on:(e,t)=>(z.on(e,t),oe),off:(e,t)=>(z.off(e,t),oe),pick:de,flags:I,labelOf:_e,reveal:X,visibleArea:ge,toScreen:nt,getLayout:()=>F,hasBoxes(){return F&&Z(),T.boxed>0},staysLevel(){return F&&Z(),T.boxed>0||T.cornered>0},nodeExtent(){return F&&Z(),{x:T.extent.x,y:T.extent.y}},getCamera:()=>K&&K.controls,getCameraOptions:()=>K&&K.getOptions(),setCameraOptions(e){return K&&K.setOptions(e),oe},dispose:function(){ne&&cancelAnimationFrame(ne),G.slice().reverse().forEach(e=>e.result?e.result.dispose():ce(e)),q&&q.dispose(),K&&K.dispose(),ae&&ae.dispose(),o.style&&(o.style.cursor=re),e.off(`transform`,it),a.off(`changed`,at),F&&st(F),e.removeChild(ie),rn()},getElement:()=>ie};return oe;function se(t){if(!t)throw Error(`createView() needs a layout`);F&&st(F),F=t,F.on(`step`,J),F.simulator.on(`topology`,ot),D=!0,K&&K.depthChanged(),e.renderFrame()}function J(){A=!0,e.renderFrame()}function ce(e){e.disposed=!0;for(let t=e.cleanups.length-1;t>=0;--t)e.cleanups[t]();e.cleanups=[];let t=G.indexOf(e);t>=0&&G.splice(t,1),ue()}function le(t){let i=t.cleanups;return{view:oe,scene:e,graph:a,get layout(){return F},flags:I,FLAGS:rl,input:{add(e){let t=q.add(e);return i.push(t),t},cancel:e=>q.cancel(e),dragging:()=>q.dragging(),busy:()=>q.busy(),claimant:e=>q.claimant(e),hoverPoint:()=>q.hoverPoint(),tap(e,t){let n=pe(e.id),r=n>=0?et(e):null;return q.tap({node:e,row:n,inside:!0,clear:!0},Object.assign({x:r?r.x:0,y:r?r.y:0,pointerType:`keyboard`,button:0},t))},settings:q.settings},labelOf:_e,reveal:X,visibleArea:ge,screenPositions:tt,provide(e,t){U.set(e,t),i.push(()=>{U.get(e)===t&&U.delete(e)})},get:e=>U.get(e)||null,pick:de,nodesInRect:(e,t,n,r)=>{let i=fe();return i?rc(i,e,t,n,r).map(e=>T.nodes[e]).filter(Boolean):[]},toScreen:nt,fromScreen:rt,discsOf(e){Y();let t={x:0,y:0,w:0};return e.map(e=>{let n=pe(e.id);if(n<0||!F)return null;let r=F.getNodePosition(e.id);if(!r||!V.toScreen(r.x,r.y||0,r.z||0,t))return null;let i=n<T.sizes.length?T.sizes[n]:1,a=V.pixelsPerUnit(t.w),o={x:t.x,y:t.y,radius:i*.5*a},s=T.shapes[2*n+1]>0;return s&&(o.width=T.shapes[2*n]*a,o.height=T.shapes[2*n+1]*a),o.shape=function(e,t){return e===ra.disc?t?`pill`:`disc`:aa[e]||`disc`}(T.kinds[n],s),o})},nodeShapes(){return F&&Z(),{nodes:T.nodes,shapes:T.shapes,kinds:T.kinds,colors:T.colors,boxed:T.boxed,version:E}},emit(e,t){let n=new ml(e,null,t);return z.emit(e,n),n},on(e,t){z.on(e,t),i.push(()=>z.off(e,t))},onFrame(e){H.add(e),i.push(()=>H.delete(e))},onVisibleAreaChange(e){ae&&i.push(ae.onChange(e))},onCamera(e){ee.add(e),i.push(()=>ee.delete(e))},gl:n,instancing:r,addLayer(t){t.order===void 0&&(t.order=0),W.push(t),W.sort((e,t)=>e.order-t.order),i.push(()=>{let n=W.indexOf(t);n>=0&&W.splice(n,1),t.dispose&&t.dispose(),e.renderFrame()})},animate(){te=!0,e.renderFrame()},setCursor(e,n=1){t.cursor=e?{value:e,priority:n}:null,ue()},requestFrame:()=>e.renderFrame()}}function ue(){if(!o.style)return;let e=null;G.forEach(t=>{t.cursor&&(!e||t.cursor.priority>=e.priority)&&(e=t.cursor)}),o.style.cursor=e?e.value:re}function de(e,t,n={}){let r=fe();if(!r||!r.count)return null;let i=n.reach===void 0?function(e,t){return e===`touch`?Math.max(d.touch,Math.min(d.touchMax,(t||0)/2)):e===`pen`?d.pen:d.mouse}(n.pointerType,n.width):n.reach,a=i/2,o=n.sticky?pe(n.sticky.id):-1,s=nc(r,e,t,i,o,o>=0?n3:0,a),c=n.labels===!1?null:U.get(`labelTargets`),l=c?c.at(e,t):null,u=s&&s.inside&&Math.hypot(e-s.x,t-s.y)<=Math.max(1.5,s.radius*.5);if(l&&(l.front||!u)){let e=pe(l.node.id);if(e>=0&&T.nodes[e])return{node:T.nodes[e],row:e,distance:0,inside:!0,covers:1,clear:!1,gap:0,x:l.x,y:l.y,radius:l.radius,label:!0}}return s?(s.node=T.nodes[s.row],s.clear=s.inside&&s.covers===1||s.gap>=a,s.node?s:null):null}function fe(){if(!F)return null;Z();let e=F.simulator.store;return Y(),{pos:e.pos,D:e.D,count:Math.min(e.n,v.count),sizes:T.sizes,maxSize:T.maxSize,projector:V,shapes:T.boxed?T.shapes:null,kinds:T.kinds,corner:s.nodeCorner,minPixels:s.nodeMinSize||0,baseSize:T.minSize||1,rooms:s.nodeRoom>0&&v.rooms?b.data:null}}function Y(){let t=e.getDrawContext(),n=o.getBoundingClientRect();V.set(t.projection,t.view.matrix,ie.worldModel,n.width,n.height)}function pe(e){let t=F&&F.getBody(e);return t&&t.index<v.count?t.index:-1}function X(e,t={}){let n=K&&K.controls;if(!n||!e)return!1;let r=t.margin===void 0?.15:t.margin,i=he(e,r)?ae.area():null,a=me(e,r,i);if(!a||!a.x&&!a.y)return!1;if(ne&&cancelAnimationFrame(ne),ne=0,typeof matchMedia==`function`&&matchMedia(`(prefers-reduced-motion: reduce)`).matches||t.animate===!1){for(let t=0,o=a;t<6&&o&&(Math.abs(o.x)>.5||Math.abs(o.y)>.5);++t)n.panByAbsoluteOffset(o.x,o.y),n.redraw(),o=me(e,r,i);return!0}let o=0,s=()=>{let t=me(e,r,i);o+=1,!t||Math.abs(t.x)<=.5&&Math.abs(t.y)<=.5||o>40?(t&&(t.x||t.y)&&(n.panByAbsoluteOffset(t.x,t.y),n.redraw()),ne=0):(n.panByAbsoluteOffset(t.x/3,t.y/3),n.redraw(),ne=requestAnimationFrame(s))};return ne=requestAnimationFrame(s),!0}function me(e,t,n){let r=et(e);if(!r)return null;let i=o.getBoundingClientRect(),a=Math.min(i.width,i.height)*t,s=n&&n.anyHidden?n.nearest(r.x,r.y,a):null;return s||={x:a3(r.x,a,i.width-a),y:a3(r.y,a,i.height-a)},{x:s.x-r.x,y:s.y-r.y}}function he(e,t){if(!ae)return!1;let n=et(e);if(!n)return!1;let r=o.getBoundingClientRect(),i=Math.min(r.width,r.height)*t,a=a3(n.x,i,r.width-i),s=a3(n.y,i,r.height-i),c=Math.max(i,8);return ae.coveredIn(Math.max(0,a-c),Math.max(0,s-c),Math.min(r.width,a+c),Math.min(r.height,s+c),c/2)}function ge(e){return ae?ae.area(e):null}function _e(e){let t=s.nodeLabel(e);return String(t==null||t===``?e.id:t)}function et(e){let t=F&&F.getBody(e.id)?F.getNodePosition(e.id):null;return t?nt(t.x,t.y||0,t.z||0):null}function tt(){let e=fe();if(!e)return{nodes:[],x:new Float32Array,y:new Float32Array,onScreen:new Uint8Array,width:0,height:0};let t=ic(e);return t.nodes=T.nodes,t.sizes=T.sizes,t}function nt(e,t,n=0){Y();let r={x:0,y:0,w:0,scale:0};return V.toScreen(e,t,n,r)?(r.scale=V.pixelsPerUnit(r.w),r):null}function rt(e,t,n){Y();let r=[0,0,0];if(!n)return V.onPlane(e,t,gs,hs,r)?r:null;let i=[0,0,0];return V.forward(i)&&V.onPlane(e,t,n,i,r)?r:null}function it(){N=!0,ee.forEach(e=>e())}function at(e){P=!0,e&&e.forEach(e=>{e.changeType===`remove`&&e.node&&I.drop(e.node.id)}),ot()}function ot(){D=!0,e.renderFrame()}function st(e){e.off(`step`,J),e.simulator.off(`topology`,ot)}function ct(e,t,i,a){let o=a.pixelRatio||1;if(e.head=function(e,t){return e>0?+e:Math.max(_a,4*t)}(s.linkArrowSize,C.width/o)*o,!C.heads)return m.draw(e,_,i,a,f,t);(h||=ns(n,r)).draw(e,_,g.texture,i,a,f,t)}function lt(){let e=D,t=E;Z(),k&&ht();let n={positions:A,camera:N,structure:e,nodes:E!==t},r=N;N=!1,H.size&&H.forEach(e=>e(n)),j&&en(),A&&(cs(F.simulator.store.pos,F.simulator.store.D,Math.min(F.simulator.store.n,v.count),_.data),_.hasDepth=F.simulator.store.D>=3,S+=1,_.hasDepth&&s.fog<1&&pt(),M=!0,A=!1,b.stale=!0),r&&(b.stale=!0),s.nodeRoom>0&&b.stale&&ft(),M&&tn(),C.heads&&g.stale&&ut()}function ut(){let e=_.rows;g.texture&&g.rows===e||(g.texture&&n.deleteTexture(g.texture),g.texture=ea(n,os,e),g.rows=e,g.data=new Float32Array(os*e*4));let t=g.data,r=Math.min(v.count,T.kinds.length),i=s.nodeRoom>0&&v.rooms?b.data:null;for(let e=0;e<r;++e)t[4*e]=T.shapes[2*e],t[4*e+1]=T.shapes[2*e+1],t[4*e+2]=T.kinds[e],t[4*e+3]=i?i[e]:0;let a=ss(r);n.bindTexture(n.TEXTURE_2D,g.texture),n.texSubImage2D(n.TEXTURE_2D,0,0,0,os,a,n.RGBA,n.FLOAT,t.subarray(0,os*a*4)),g.stale=!1}function Z(){D&&=(P&&(P=!1,F.simulator.applyEdits()),O=k=A=j=!0,!1),O&&dt()}function dt(){let e=s.nodeSize,t=typeof e==`function`?e:()=>e,r=s.nodeColor===void 0?c.nodeColor:s.nodeColor,i=typeof r==`function`?r:null,o=i?c.nodeColor:r,l=s.nodeShape,u=ls(a,F,i,t,o,typeof l==`function`?l:l?()=>l:null),d=u.sizes.length;if(d>v.rowCount){let e=new Float32Array(d);for(let t=0;t<d;++t)e[t]=t;_i(n,v.rows,e),v.rowCount=d}_i(n,v.shapes,u.shapes),_i(n,v.kinds,u.kinds),_i(n,v.colors,u.colors),v.count=d,E+=1,v.rooms=null,g.stale=!0;let f=1/0;for(let e=0;e<d;++e)u.sizes[e]>0&&u.sizes[e]<f&&!(u.shapes[2*e+1]>0)&&(f=u.sizes[e]);u.minSize=Number.isFinite(f)?f:1;let p=1/0;for(let e=0;e<d;++e)u.sizes[e]>0&&u.sizes[e]<p&&(p=u.sizes[e]);u.smallest=Number.isFinite(p)?p:0,b.stale=!0,T=u,_t(d),O=!1,j=!0}function ft(){let t=performance.now(),r=Math.max(400,20*b.ms)-(t-b.at);if(r>0&&v.rooms){b.timer||=setTimeout(()=>{b.timer=0,e.renderFrame()},r);return}b.stale=!1,b.at=t;let i=Math.min(v.count,T.sizes.length);if(!i)return;b.data.length<i&&(b.data=new Float32Array(i),b.reach=new Float32Array(i)),pt(),Y();let a={x:0,y:0,w:1},o=V.toScreen(x.cx,x.cy,x.cz,a)?V.pixelsPerUnit(a.w):0,c=o>0?(s.nodeMinSize||0)/o:0,l=s.nodeRoom,u=T.sizes,d=b.reach,f=T.minSize||1;for(let e=0;e<i;++e)d[e]=Math.max(u[e],c*Math.sqrt(Math.max(u[e]/f,1)))/l;ff(_.data,i,u,d,_.hasDepth,b.data,b.cache);for(let e=0;e<i;++e)b.data[e]*=l;_i(n,y,b.data.subarray(0,i)),v.rooms=y,g.stale=!0,b.ms=performance.now()-t}function pt(){let e=_.data,t=Math.min(v.count,F?F.simulator.store.n:0),n=1/0,r=1/0,i=1/0,a=-1/0,o=-1/0,s=-1/0;for(let c=0,l=0;c<t;++c,l+=4){let t=e[l],c=e[l+1],u=e[l+2];t<n&&(n=t),t>a&&(a=t),c<r&&(r=c),c>o&&(o=c),u<i&&(i=u),u>s&&(s=u)}if(x.at=S,x.found=a>=n,!x.found)return;let c=x.box;c[0]=n,c[1]=r,c[2]=i,c[3]=a,c[4]=o,c[5]=s,x.cx=(n+a)/2,x.cy=(r+o)/2,x.cz=(i+s)/2,x.radius=.5*Math.hypot(a-n,o-r,s-i)}function mt(){let e=f.fog;if(!_.hasDepth||!(s.fog<1)||!(x.radius>0)){e[0]=0,e[1]=1,e[2]=1;return}Y();let t={x:0,y:0,w:1};V.toScreen(x.cx,x.cy,x.cz,t)&&(e[0]=t.w-x.radius,e[1]=t.w+x.radius,e[2]=s.fog)}function ht(){let e=gt(),t=ds(a,F,e,c.linkColor,ga(s.linkArrow));_i(n,C.ends,t.ends),_i(n,C.colors,t.colors),t.heads&&_i(n,C.arrows,t.arrows),t.heads!==C.heads&&(j=!0),C.heads=w.edges.heads=t.heads,C.count=t.count,C.width=s.linkWidth,k=!1,j=!0}function gt(){let e=s.linkColor===void 0?c.linkColor:s.linkColor;return typeof e==`function`?e:()=>e}function _t(e){let t=ss(e);if(t>i)throw Error(`The view draws at most ${os*i} nodes here`);L.length<e&&(L=new Uint8Array(Math.max(e,2*L.length)),R=[]),_.texture&&t<=_.rows||(_.texture&&n.deleteTexture(_.texture),_.texture=ea(n,os,t),_.rows=t,_.data=new Float32Array(os*t*4),L.fill(0),R=[],j=A=!0)}function en(){let e=_.data;for(let t=0;t<R.length;++t)e[R[t]*4+3]=0;let t=sl(I,a,pe,L,R,r3);for(let n=0;n<t.rows.length;++n)e[t.rows[n]*4+3]=L[t.rows[n]];R=t.rows;let r=t.topNodes,i=new Float32Array(r.length),o=new Float32Array(2*r.length),l=new Uint32Array(r.length),u=new Float32Array(r.length);for(let e=0;e<r.length;++e)i[e]=r[e],u[e]=T.kinds[r[e]],o[2*e]=T.shapes[2*r[e]],o[2*e+1]=T.shapes[2*r[e]+1],l[e]=T.colors[r[e]];_i(n,w.nodes.rows,i),_i(n,w.nodes.shapes,o),_i(n,w.nodes.kinds,u),_i(n,w.nodes.colors,l),w.nodes.count=r.length;let d=gt(),f=C.heads?ga(s.linkArrow):null,p=new Float32Array(t.topLinks.length*2),m=new Uint32Array(t.topLinks.length),h=f?new Float32Array(t.topLinks.length):null,g=0;t.topLinks.forEach(e=>{let t=pe(e.fromId),n=pe(e.toId);t<0||n<0||(p[2*g]=t,p[2*g+1]=n,m[g]=d(e)||c.linkColor,h&&(h[g]=f(e)),g+=1)}),_i(n,w.edges.ends,p.subarray(0,2*g)),_i(n,w.edges.colors,m.subarray(0,g)),h&&_i(n,w.edges.arrows,h.subarray(0,g)),w.edges.count=g,j=!1,M=!0}function tn(){let e=ss(v.count);n.bindTexture(n.TEXTURE_2D,_.texture),n.texSubImage2D(n.TEXTURE_2D,0,0,0,os,e,n.RGBA,n.FLOAT,_.data.subarray(0,os*e*4)),M=!1}function nn(e){let t=e.pixelRatio||1;o3(u.pointedColor,f.pointedColor),o3(u.selectedColor,f.selectedColor),f.pointedSize[0]=u.pointedScale,f.pointedSize[1]=u.pointedMinSize*t,f.selectedSize[0]=u.selectedScale,f.selectedSize[1]=u.selectedMinSize*t,f.minSize=(s.nodeMinSize||0)*t,f.baseSize=T.minSize||1,f.corner=s.nodeCorner,f.litAlpha=u.litLinkAlpha,o3(u.litLinkColor||0,f.litColor),o3(u.pointedRing||0,f.pointedRing),o3(u.selectedRing||0,f.selectedRing),o3(u.focusedRing||0,f.focusedRing),o3(u.ringHalo||0,f.ringHalo),f.ringSize[0]=(u.ringGap||0)*t,f.ringSize[1]=(u.ringWidth||0)*t,mt(),f.dimAlpha=I.count(2)?u.dimAlpha:1}function rn(){p.dispose(),m.dispose(),h&&h.dispose(),g.texture&&n.deleteTexture(g.texture),clearTimeout(b.timer),[v.rows,v.shapes,v.kinds,v.colors,y,C.ends,C.colors,C.arrows,w.nodes.rows,w.nodes.shapes,w.nodes.kinds,w.nodes.colors,w.edges.ends,w.edges.colors,w.edges.arrows].forEach(e=>n.deleteBuffer(e)),_.texture&&n.deleteTexture(_.texture),_.texture=null}}function a3(e,t,n){return e<t?t:e>n?n:e}function o3(e,t){t[0]=(e>>>24&255)/255,t[1]=(e>>>16&255)/255,t[2]=(e>>>8&255)/255,t[3]=(e&255)/255}function s3(){let e=new Map;return{on(t,n){if(typeof n!=`function`)throw Error(`view.on('${t}') needs a function`);e.has(t)||e.set(t,[]),e.get(t).push(n)},off(t,n){let r=e.get(t);if(!r)return;let i=r.indexOf(n);i>=0&&r.splice(i,1)},has(t){let n=e.get(t);return!!(n&&n.length)},emit(t,n){let r=e.get(t);return r&&r.slice().forEach(e=>e(n)),n}}}var c3=`#0e1624`,l3={background:[14,22,36],linkAlpha:[.05/255,.5],nodeMinSize:3.5,nodeRoom:.7,labels:{color:0xe6ebf2ff,halo:0xe1624b3,haloWidth:2},inspect:{style:`background:#151e2d;color:#e6ebf2;border-color:rgba(255,255,255,0.1);border-radius:8px;padding:7px 10px;box-shadow:0 8px 24px rgba(0,0,0,0.45);`}};function u3(e,t){let n=e.meta||{},r={background:c3};return n.colorBy&&(r.colorBy=n.colorBy),n.palette&&(r.palette=n.palette),n.linkColors&&(r.linkColors=n.linkColors),t&&t!==10&&(r.unit=t/10),r}function d3(e){let t=0,n=0;return e.forEachNode(e=>{var r;n+=1;let i=e.data;return(i&&(f3(i.label)||f3(i.name))||typeof(r=e.id)==`string`&&r.length>0&&!/^[-+]?\d+(\.\d+)?$/.test(r.trim()))&&(t+=1),n>=200}),n>0&&t>=n/2}function f3(e){return typeof e==`string`&&e.length>0}var p3=[{key:`linkArrow`,value:`none`,choices:[`none`,`to`,`from`,`both`],help:`Which end of a link has an arrow head: 'to' is where the link points.`},{key:`linkArrowSize`,value:9,help:`The length of an arrow head in pixels.`}];function m3(e,t){let n={};return p3.forEach(e=>{n[e.key]=e.value}),g3(e)&&(n.linkArrow=`to`),Object.assign(n,t)}function h3(e,t,n){return{options:Object.assign({graph:e,layout:t},m3(e,n))}}function g3(e){return!!(e&&e.meta&&e.meta.directed)}function _3(e,t){let n=e.meta&&e.meta.icons;return n?{icon:e=>t(e)&&e.data&&n[e.data._icon]||null,tint:`auto`}:null}function e6(e){let t=e.meta||{},n=Object.assign({},l3.labels);return t.importance&&(n.importance=t.importance),d3(e)||(n.text=()=>``),n}function t6(e,t,{springLength:n}={}){let r=u3(t,n),i=e.use(i2,r),a=!1;return{options:r,legend:i.legend(),colorOf:i.colorOf,linkAlpha:i.linkAlpha,nodeMinSize:i.nodeMinSize,setNodeSize(t,n){(t||a)&&(a=!!t,i.update(a?{minSize:0,room:0}:{minSize:l3.nodeMinSize,room:l3.nodeRoom}),a?(e.setDrawing({nodeSize:t,nodeShape:n||null}),e.setNodeMinSize(0)):e.setDrawing({nodeShape:null}))},dispose(){i&&i.dispose&&i.dispose()}}}var n6={"London Underground":`london-underground`,"ALARM Bayesian network":`alarm`,"Programming languages":`programming-languages`,"Map of science":`map-of-science`,Countries:`countries`,"Mammals (WordNet)":`wordnet-mammals`,"Chess openings":`chess-openings`,"US counties":`us-counties`,"Air routes":`air-routes`,"Languages of the world":`languages`,"Metros of the world":`world-metros`,"English nouns (WordNet)":`wordnet-nouns`,"Tree of life":`tree-of-life`};function r6(e){return fetch(`./graphs/data/${n6[e]}.json`).then(e=>e.json()).then(i6)}function i6(e){let t=gr(),n=e.fields,r=n.indexOf(`id`),i=Array(e.nodes.length);e.nodes.forEach((e,a)=>{let o={};n.forEach((t,n)=>{n!==r&&e[n]!==null&&e[n]!==void 0&&(t[0]===`_`?Object.defineProperty(o,t,{value:e[n]}):o[t]=e[n])}),i[a]=r<0?a:e[r],t.addNode(i[a],o)});let a=e.linkData;for(let n=0;n+1<e.links.length;n+=2)t.addLink(i[e.links[n]],i[e.links[n+1]],a?a[n/2]:void 0);return t.meta={title:e.title,about:e.about,source:e.source,license:e.license,importance:e.importance,directed:!!e.directed,icons:e.icons,colorBy:e.colorBy,palette:e.palette,linkColors:e.linkData?e.linkColors:void 0},t}function a6(e,t={}){let n=e.simulator,r=e.graph,i=n.store,a=i.D,o=t.size;if(typeof o!=`function`)throw Error(`Sizes need a size(node) function`);let s=t.margin===void 0?1:t.margin;if(!(s>=0&&s<1/0))throw Error(`The margin between nodes should be a finite number that is not negative`);let c=t.stiffness===void 0?s6:t.stiffness,l=t.pairs===void 0?`auto`:t.pairs;if(l!==`auto`&&l!==`grid`&&l!==`levels`)throw Error(`pairs should be auto, grid or levels`);i.define(`sizeHalf`,Float64Array,a,0),i.define(`sizeRound`,Float64Array,1,0),i.define(`sizeSide`,Float64Array,1,0),i.define(`sizeCharge`,Float64Array,1,1);let u=new Float64Array,d=0,f=rb(a),p=null,m=null,h=[],g=n.settings.repulsionCharge;return t.charge!==!1&&(n.addNodeFormula(`sizeCharge`,{before:`repulsion`,formula:`sizeCharge = ${g} * ((unit + sizeSide) / unit)^1.5`}),n.repulsionCharge(`sizeCharge`),h.push(`sizeCharge`)),t.springs!==!1&&(n.addLinkFormula(`sizeSprings`,{replace:`springs`,formula:tb(a),params:{tiny:o6}}),h.push(`sizeSprings`)),n.applyEdits(),_(),t.spread!==!1&&b(),n.on(`topology`,_),t.separate!==!1&&e.on(`stable`,x),{refresh:_,separate:S,overlaps:w,spread:b,pairs:()=>p,dispose(){e.off(`stable`,x),n.off(`topology`,_),h.forEach(e=>n.removeStage(e)),p&&n.removeStage(`sizePush`),t.charge!==!1&&n.repulsionCharge(g),[`sizeHalf`,`sizeRound`,`sizeSide`,`sizeCharge`].forEach(e=>i.remove(e))}};function _(){let e=i.sizeHalf,t=i.sizeRound,p=i.sizeSide,m=n.bodies,h=i.n;u.length<h&&(u=new Float64Array(Math.max(h,i.capacity||0)));let g=s*Math.sqrt(a)/2,_=0;for(let n=0;n<h;n++){let i=o(r.getNode(m[n].id)),s=0,c=0;if(Array.isArray(i)){if(i.length!==a)throw Error(`A box in ${a} dimensions has ${a} sides, not ${i.length}`);for(let t=0;t<a;t++){if(!(i[t]>=0&&i[t]<1/0))throw Error(`A side of a node should be a finite number that is not negative`);e[n*a+t]=i[t]/2,s+=i[t],c+=i[t]*i[t]/4}t[n]=0,c=Math.sqrt(c)}else{let r=i??0;if(!(r>=0&&r<1/0))throw Error(`The size of a node should be a finite number, or an array of its sides`);for(let t=0;t<a;t++)e[n*a+t]=r/2;t[n]=1,s=r*a,c=r/2}p[n]=s/a,u[n]=c+g,u[n]>_&&(_=u[n])}d=2*_,i.changed(`sizeHalf`),i.changed(`sizeRound`),i.changed(`sizeSide`);let y=f.assign(u,h,e,s);c>0&&v(l===`auto`?y>1?`levels`:`grid`:l)}function v(e){p!==e&&(p&&n.removeStage(`sizePush`),p=e,n.addPairFormula(`sizePush`,{radius:()=>d,params:{margin:s,hard:e=>c*e.springCoefficient(),tiny:o6},formula:nb(a),run:e===`levels`?y:void 0}))}function y(){let e=i.pos,t=i.force,r=i.sizeHalf,o=i.sizeRound,l=c*n.springCoefficient();f.build(e,i.n),f.forEachPair((n,i)=>{let c=n*a,u=i*a,d=o[n]&&o[i],f=0,p=1/0;for(let t=0;t<a;t++){let n=Math.abs(e[u+t]-e[c+t]);if(f+=n*n,d)continue;let i=r[c+t]+r[u+t]+s;if(n>=i)return;let a=i/(n>o6?n:o6);a<p&&(p=a)}if((f=Math.sqrt(f))===0)return;let m=d?r[c]+r[u]+s:f*p;if(!(m>f))return;let h=l*(m-f)/f;for(let n=0;n<a;n++){let r=h*(e[u+n]-e[c+n]);t[c+n]-=r,t[u+n]+=r}},c6)}function b(){let e=i.n;if(e<2)return 1;let t=i.pos,n=i.sizeHalf,r=i.pinned,o=new Float64Array(a);for(let n=0;n<e*a;n++)o[n%a]+=t[n]/e;let c=new Float64Array(a);for(let n=0;n<e*a;n++)c[n%a]+=(t[n]-o[n%a])*(t[n]-o[n%a])/e;let l=1;for(let e=0;e<a;e++)l*=Math.sqrt(12*c[e]);let u=0;for(let t=0;t<e;t++){let e=1;for(let r=0;r<a;r++)e*=2*n[t*a+r]+s;u+=e}let d=(l6*u/l)**(1/a);if(!(d>1)||!Number.isFinite(d))return 1;for(let n=0;n<e;n++)if(!r[n])for(let e=0;e<a;e++)t[n*a+e]=o[e]+(t[n*a+e]-o[e])*d;return i.changed(`pos`),d}function x(e){e&&S()}function S({maxSweeps:e=1e3}={}){if(i.n<2)return{sweeps:0,overlaps:0};let t=i.pos,n=i.sizeHalf,r=i.sizeRound,o=i.pinned,c=1e-9*d,l=0,u=0,p=0,m=0;for(;l<e;l++){let e=0;if(u=0,!p){let e=C();if(!e)break;m++,(e<f6||m===p6)&&(p=m6,m=0)}else if(p--,f.build(t,i.n),f.forEachPair((i,l)=>{let d=i*a,f=l*a,p=r[i]&&r[l],m=1/0,h=-1,g=1,_=0;for(let e=0;e<a;e++){let r=t[f+e]-t[d+e];if(_+=r*r,p)continue;let i=n[d+e]+n[f+e]+s-Math.abs(r);if(i<=0)return;i<m&&(m=i,h=e,g=r>=0?1:-1)}if(p&&(_=Math.sqrt(_),(m=n[d]+n[f]+s-_)<=0))return;if(o[i]&&o[l]){u++;return}e++;let v=m+c,y=o[i]?0:o[l]?1:.5;if(h>=0)t[d+h]-=g*v*y,t[f+h]+=g*v*(1-y);else if(_>0)for(let e=0;e<a;e++){let n=(t[f+e]-t[d+e])/_*v;t[d+e]-=n*y,t[f+e]+=n*(1-y)}else t[d]-=v*y,t[f]+=v*(1-y)}),!e)break}return l&&i.changed(`pos`),{sweeps:l,overlaps:l<e?u:w()}}function C(){let e=i.n,t=i.pos,n=i.sizeHalf,r=i.sizeRound,o=i.pinned;(!m||m.parent.length<e)&&(m={parent:new Int32Array(e),count:new Int32Array(e),center:new Float64Array(e*a),need:new Float64Array(e*a),pairs:new Int32Array(e*a)});let{parent:c,count:l,center:u,need:d,pairs:p}=m;for(let t=0;t<e;t++)c[t]=t;let h=e=>{for(;c[e]!==e;)c[e]=c[c[e]],e=c[e];return e},g=[],_=new Float64Array(a).fill(1),v=!1;if(f.build(t,e),f.forEachPair((e,i)=>{let l=e*a,u=i*a,d=r[e]&&r[i],f=-1,p=1/0,m=0,y;for(let e=0;e<a;e++){let r=Math.abs(t[u+e]-t[l+e]);if(m+=r*r,d)continue;let i=n[l+e]+n[u+e]+s;if(r>=i)return;(f<0||i-r<p)&&(p=i-r,f=e)}if(d){m=Math.sqrt(m);let e=n[l]+n[u]+s;if(m>=e)return;y=e/m}else{let e=Math.abs(t[u+f]-t[l+f]);y=(n[l+f]+n[u+f]+s)/e}if(c[h(e)]=h(i),y<=d6?g.push(e,f,y<u6?y:u6):v=!0,!(o[e]&&o[i]))for(let e=0;e<a;e++)(f<0||f===e)&&y>_[e]&&(_[e]=y)}),!g.length)return+!!v;if(_.every(e=>e<=h6)){let n=new Float64Array(a);for(let r=0;r<e*a;r++)n[r%a]+=t[r]/e;for(let r=0;r<e;r++)if(!o[r])for(let e=0;e<a;e++)t[r*a+e]=n[e]+(t[r*a+e]-n[e])*_[e]*(1+1e-9);return 1}l.fill(0,0,e),u.fill(0,0,e*a),d.fill(0,0,e*a),p.fill(0,0,e*a);for(let n=0;n<e;n++){let e=h(n);l[e]++;for(let r=0;r<a;r++)u[e*a+r]+=t[n*a+r]}for(let e=0;e<g.length;e+=3){let t=h(g[e]),n=g[e+1];for(let r=0;r<a;r++)n>=0&&n!==r||(d[t*a+r]+=g[e+2],p[t*a+r]++)}let y=1;for(let n=0;n<e;n++){let e=h(n);if(!(l[e]<3||o[n]))for(let r=0;r<a;r++){if(!p[e*a+r])continue;let i=d[e*a+r]/p[e*a+r],o=u[e*a+r]/l[e];t[n*a+r]=o+(t[n*a+r]-o)*i,i>y&&(y=i)}}return y}function w(){if(i.n<2)return 0;let e=i.pos,t=i.sizeHalf,n=i.sizeRound,r=0;return f.build(e,i.n),f.forEachPair((i,o)=>{let c=i*a,l=o*a;if(n[i]&&n[o]){let n=0;for(let t=0;t<a;t++)n+=(e[l+t]-e[c+t])*(e[l+t]-e[c+t]);t[c]+t[l]+s-Math.sqrt(n)>0&&r++}else{for(let n=0;n<a;n++)if(t[c+n]+t[l+n]+s-Math.abs(e[l+n]-e[c+n])<=0)return;r++}}),r}}var o6=1e-12,s6=1,c6=48,l6=2,u6=1.5,d6=8,f6=1.1,p6=8,m6=3,h6=1.03,g6=e=>Array.from({length:e},(e,t)=>t),_6=(e,t)=>`dot(${e}, axis(${t}))`,eb=e=>e.reduce((e,t)=>`min(${e}, ${t})`);function tb(e){let t=g6(e),n=[`d = pos_j - pos_i`];for(let e of t)n.push(`a${e} = max(abs(${_6(`d`,e)}), tiny)`);for(let e of[`i`,`j`]){let r=eb(t.map(t=>`${_6(`sizeHalf_${e}`,t)} / a${t}`));n.push(`reach${e} = sizeRound_${e} > 0.5 ? ${_6(`sizeHalf_${e}`,0)} : r * ${r}`)}return n.push(`pull = coefficient * (r - length - reachi - reachj)`),n.join(`; `)}function nb(e){let t=g6(e),n=[`d = pos_j - pos_i`];for(let e of t)n.push(`h${e} = ${_6(`sizeHalf_i`,e)} + ${_6(`sizeHalf_j`,e)} + margin`),n.push(`a${e} = max(abs(${_6(`d`,e)}), tiny)`);let r=eb(t.map(e=>`h${e} / a${e}`));return n.push(`need = (sizeRound_i > 0.5 && sizeRound_j > 0.5) ? h0 : r * ${r}`),n.push(`push = hard * max(0, need - r)`),n.join(`; `)}function rb(e){let t=3**e,n=new Int32Array(t*e);for(let r=0;r<t;r++)for(let t=0,i=r;t<e;t++,i=i/3|0)n[r*e+t]=i%3-1;let r=(t-1)/2,i=new Int8Array,a=new Float64Array(ib*e),o=[],s=[],c=0,l=new Int32Array,u=new Int32Array,d=new Int32Array,f=new Int32Array(1),p=new Int32Array,m=0,h=null,g=null,_=0,v=0,y=new Int32Array(e),b=new Int32Array(e),x=new Int32Array(e);return{assign:function(n,r,l,u){i.length<r&&(i=new Int8Array(n.length));let d=0;for(let e=0;e<r;e++)n[e]>d&&(d=n[e]);let f=ib-1,p=new Int32Array(ib);a.fill(0),g=l,_=u;for(let t=0;t<r;t++){if(!(n[t]>0)){i[t]=-1;continue}let r=Math.max(0,f-Math.floor(Math.log2(d/n[t])));i[t]=r,p[r]++;for(let n=0;n<e;n++){let i=2*l[t*e+n]+u;i>a[r*e+n]&&(a[r*e+n]=i)}}c=0;for(let t=0;t<ib;t++){o[t]=[],s[t]=[],p[t]&&c++;for(let n=0;n<e;n++)t>0&&a[(t-1)*e+n]>a[t*e+n]&&(a[t*e+n]=a[(t-1)*e+n]),p[t]&&!(a[t*e+n]>0)&&(a[t*e+n]=2*d)}for(let n=0;n<ib;n++)if(p[n])for(let r=n+1;r<ib;r++){if(!p[r])continue;let i=p[r];for(let t=0;t<e;t++)i*=a[r*e+t]/a[n*e+t]+2;let c=p[n]*t;i<=4*c?s[r].push(n):o[n].push(r)}return c},build:function(t,n){h=t,v=n,l.length<v*e&&(l=new Int32Array(v*e),u=new Int32Array(v),d=new Int32Array(v));let r=1;for(;r<2*v;)r*=2;f.length===r+1?f.fill(0):(f=new Int32Array(r+1),p=new Int32Array(r)),m=r-1;for(let t=0;t<v;t++){let n=i[t];if(n<0)continue;for(let r=0;r<e;r++)l[t*e+r]=Math.floor(h[t*e+r]/a[n*e+r]);let r=S(l,t*e,n);u[t]=r,f[r+1]+=1}for(let e=0;e<r;e++)f[e+1]+=f[e];p.set(f.subarray(0,r));for(let e=0;e<v;e++)i[e]>=0&&(d[p[u[e]]++]=e)},forEachPair:function(c,u=1/0){for(let d=0;d<v;d++){let f=i[d];if(f<0)continue;let p=d*e,m=0;for(let i=r;i<t;i++){for(let t=0;t<e;t++)y[t]=l[p+t]+n[i*e+t];m=C(c,d,f,i===r?d:-1,m,u)}let v=o[f];for(let r=0;r<v.length&&m<=u;r++){let i=v[r];for(let t=0;t<e;t++)b[t]=Math.floor(h[p+t]/a[i*e+t]);for(let r=0;r<t;r++){for(let t=0;t<e;t++)y[t]=b[t]+n[r*e+t];m=C(c,d,i,-1,m,u)}}let S=s[f];for(let t=0;t<S.length&&m<=u;t++){let n=S[t];for(let t=0;t<e;t++){let r=a[n*e+t],i=g[p+t]+(_+r)/2;b[t]=Math.floor((h[p+t]-i)/r),x[t]=Math.floor((h[p+t]+i)/r),y[t]=b[t]}for(;;){m=C(c,d,n,-1,m,u);let t=0;for(;t<e&&!(++y[t]<=x[t]);t++)y[t]=b[t];if(t===e)break}}}}};function S(t,n,r){let i=374761393^Math.imul(r+1,0x9e3779b1);for(let r=0;r<e;r++)i=Math.imul(i^t[n+r],668265261),i^=i>>>15;return i&m}function C(t,n,r,a,o,s){if(o>s)return o;let c=S(y,0,r);for(let u=f[c],p=f[c+1];u<p;u++){let c=d[u];if(i[c]!==r||c<=a)continue;let f=!0;for(let t=0;t<e;t++)l[c*e+t]!==y[t]&&(f=!1);if(f){if(++o>s)return o;t(n,c)}}return o}}var ib=32;export{nn as A,um as C,ri as D,us as E,tn as M,gr as O,ih as S,ap as T,ly as _,t6 as a,s1 as b,e6 as c,l3 as d,d3 as f,_y as g,p4 as h,p3 as i,en as j,hr as k,h3 as l,i3 as m,n6 as n,_3 as o,u3 as p,r6 as r,g3 as s,a6 as t,m3 as u,iv as v,op as w,gh as x,u0 as y};