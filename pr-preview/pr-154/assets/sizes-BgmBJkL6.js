import{a as e,c as t,d as n,f as r,i,l as a,n as o,o as s,p as c,r as l,s as u,t as d,u as f}from"./shapes-CNiUX92f.js";var p=Object.create,m=Object.defineProperty,h=Object.getOwnPropertyDescriptor,g=Object.getOwnPropertyNames,_=Object.getPrototypeOf,v=Object.prototype.hasOwnProperty,y=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),b=(e,t)=>{let n={};for(var r in e)m(n,r,{get:e[r],enumerable:!0});return t||m(n,Symbol.toStringTag,{value:`Module`}),n},x=(e,t,n,r)=>{if(t&&typeof t==`object`||typeof t==`function`)for(var i=g(t),a=0,o=i.length,s;a<o;a++)s=i[a],!v.call(e,s)&&s!==n&&m(e,s,{get:(e=>t[e]).bind(null,s),enumerable:!(r=h(t,s))||r.enumerable});return e},S=(e,t,n)=>(n=e==null?{}:p(_(e)),x(t||!e||!e.__esModule||!v.call(e,`default`)?m(n,`default`,{value:e,enumerable:!0}):n,e));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var C=function(e){T(e);var t=w(e);return e.on=t.on,e.off=t.off,e.fire=t.fire,e};function w(e){var t=Object.create(null);return{on:function(n,r,i){if(typeof r!=`function`)throw Error(`callback is expected to be a function`);var a=t[n];return a||=t[n]=[],a.push({callback:r,ctx:i}),e},off:function(n,r){if(n===void 0)return t=Object.create(null),e;if(t[n]){if(typeof r!=`function`)delete t[n];else for(var i=t[n],a=0;a<i.length;++a)i[a].callback===r&&i.splice(a,1)}return e},fire:function(n){var r=t[n];if(!r)return e;var i;arguments.length>1&&(i=Array.prototype.splice.call(arguments,1));for(var a=0;a<r.length;++a){var o=r[a];o.callback.apply(o.ctx,i)}return e}}}function T(e){if(!e)throw Error(`Eventify cannot use falsy object as events subject`);for(var t=[`on`,`fire`,`off`],n=0;n<t.length;++n)if(e.hasOwnProperty(t[n]))throw Error(`Subject cannot be eventified, since it already has property '`+t[n]+`'`)}var E=1e-6,D=typeof Float32Array<`u`?Float32Array:Array;function O(e){D=e}Math.hypot||(Math.hypot=function(){for(var e=0,t=arguments.length;t--;)e+=arguments[t]*arguments[t];return Math.sqrt(e)});function k(){var e=new D(9);return D!=Float32Array&&(e[1]=0,e[2]=0,e[3]=0,e[5]=0,e[6]=0,e[7]=0),e[0]=1,e[4]=1,e[8]=1,e}function A(){var e=new D(16);return D!=Float32Array&&(e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0),e[0]=1,e[5]=1,e[10]=1,e[15]=1,e}function j(e,t){return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],e[9]=t[9],e[10]=t[10],e[11]=t[11],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15],e}function M(e,t){var n=t[0],r=t[1],i=t[2],a=t[3],o=t[4],s=t[5],c=t[6],l=t[7],u=t[8],d=t[9],f=t[10],p=t[11],m=t[12],h=t[13],g=t[14],_=t[15],v=n*s-r*o,y=n*c-i*o,b=n*l-a*o,x=r*c-i*s,S=r*l-a*s,C=i*l-a*c,w=u*h-d*m,T=u*g-f*m,E=u*_-p*m,D=d*g-f*h,O=d*_-p*h,k=f*_-p*g,A=v*k-y*O+b*D+x*E-S*T+C*w;return A?(A=1/A,e[0]=(s*k-c*O+l*D)*A,e[1]=(i*O-r*k-a*D)*A,e[2]=(h*C-g*S+_*x)*A,e[3]=(f*S-d*C-p*x)*A,e[4]=(c*E-o*k-l*T)*A,e[5]=(n*k-i*E+a*T)*A,e[6]=(g*b-m*C-_*y)*A,e[7]=(u*C-f*b+p*y)*A,e[8]=(o*O-s*E+l*w)*A,e[9]=(r*E-n*O-a*w)*A,e[10]=(m*S-h*b+_*v)*A,e[11]=(d*b-u*S-p*v)*A,e[12]=(s*T-o*D-c*w)*A,e[13]=(n*D-r*T+i*w)*A,e[14]=(h*y-m*x-g*v)*A,e[15]=(u*x-d*y+f*v)*A,e):null}function N(e,t,n){var r=t[0],i=t[1],a=t[2],o=t[3],s=t[4],c=t[5],l=t[6],u=t[7],d=t[8],f=t[9],p=t[10],m=t[11],h=t[12],g=t[13],_=t[14],v=t[15],y=n[0],b=n[1],x=n[2],S=n[3];return e[0]=y*r+b*s+x*d+S*h,e[1]=y*i+b*c+x*f+S*g,e[2]=y*a+b*l+x*p+S*_,e[3]=y*o+b*u+x*m+S*v,y=n[4],b=n[5],x=n[6],S=n[7],e[4]=y*r+b*s+x*d+S*h,e[5]=y*i+b*c+x*f+S*g,e[6]=y*a+b*l+x*p+S*_,e[7]=y*o+b*u+x*m+S*v,y=n[8],b=n[9],x=n[10],S=n[11],e[8]=y*r+b*s+x*d+S*h,e[9]=y*i+b*c+x*f+S*g,e[10]=y*a+b*l+x*p+S*_,e[11]=y*o+b*u+x*m+S*v,y=n[12],b=n[13],x=n[14],S=n[15],e[12]=y*r+b*s+x*d+S*h,e[13]=y*i+b*c+x*f+S*g,e[14]=y*a+b*l+x*p+S*_,e[15]=y*o+b*u+x*m+S*v,e}function P(e,t,n){var r=n[0],i=n[1],a=n[2],o,s,c,l,u,d,f,p,m,h,g,_;return t===e?(e[12]=t[0]*r+t[4]*i+t[8]*a+t[12],e[13]=t[1]*r+t[5]*i+t[9]*a+t[13],e[14]=t[2]*r+t[6]*i+t[10]*a+t[14],e[15]=t[3]*r+t[7]*i+t[11]*a+t[15]):(o=t[0],s=t[1],c=t[2],l=t[3],u=t[4],d=t[5],f=t[6],p=t[7],m=t[8],h=t[9],g=t[10],_=t[11],e[0]=o,e[1]=s,e[2]=c,e[3]=l,e[4]=u,e[5]=d,e[6]=f,e[7]=p,e[8]=m,e[9]=h,e[10]=g,e[11]=_,e[12]=o*r+u*i+m*a+t[12],e[13]=s*r+d*i+h*a+t[13],e[14]=c*r+f*i+g*a+t[14],e[15]=l*r+p*i+_*a+t[15]),e}function F(e,t,n){var r=n[0],i=n[1],a=n[2];return e[0]=t[0]*r,e[1]=t[1]*r,e[2]=t[2]*r,e[3]=t[3]*r,e[4]=t[4]*i,e[5]=t[5]*i,e[6]=t[6]*i,e[7]=t[7]*i,e[8]=t[8]*a,e[9]=t[9]*a,e[10]=t[10]*a,e[11]=t[11]*a,e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15],e}function I(e,t,n,r){var i=r[0],a=r[1],o=r[2],s=Math.hypot(i,a,o),c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,D,O,k,A,j,M;return s<E?null:(s=1/s,i*=s,a*=s,o*=s,c=Math.sin(n),l=Math.cos(n),u=1-l,d=t[0],f=t[1],p=t[2],m=t[3],h=t[4],g=t[5],_=t[6],v=t[7],y=t[8],b=t[9],x=t[10],S=t[11],C=i*i*u+l,w=a*i*u+o*c,T=o*i*u-a*c,D=i*a*u-o*c,O=a*a*u+l,k=o*a*u+i*c,A=i*o*u+a*c,j=a*o*u-i*c,M=o*o*u+l,e[0]=d*C+h*w+y*T,e[1]=f*C+g*w+b*T,e[2]=p*C+_*w+x*T,e[3]=m*C+v*w+S*T,e[4]=d*D+h*O+y*k,e[5]=f*D+g*O+b*k,e[6]=p*D+_*O+x*k,e[7]=m*D+v*O+S*k,e[8]=d*A+h*j+y*M,e[9]=f*A+g*j+b*M,e[10]=p*A+_*j+x*M,e[11]=m*A+v*j+S*M,t!==e&&(e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15]),e)}function L(e,t,n){var r=Math.sin(n),i=Math.cos(n),a=t[4],o=t[5],s=t[6],c=t[7],l=t[8],u=t[9],d=t[10],f=t[11];return t!==e&&(e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15]),e[4]=a*i+l*r,e[5]=o*i+u*r,e[6]=s*i+d*r,e[7]=c*i+f*r,e[8]=l*i-a*r,e[9]=u*i-o*r,e[10]=d*i-s*r,e[11]=f*i-c*r,e}function R(e,t,n){var r=Math.sin(n),i=Math.cos(n),a=t[0],o=t[1],s=t[2],c=t[3],l=t[8],u=t[9],d=t[10],f=t[11];return t!==e&&(e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15]),e[0]=a*i-l*r,e[1]=o*i-u*r,e[2]=s*i-d*r,e[3]=c*i-f*r,e[8]=a*r+l*i,e[9]=o*r+u*i,e[10]=s*r+d*i,e[11]=c*r+f*i,e}function z(e,t,n){var r=Math.sin(n),i=Math.cos(n),a=t[0],o=t[1],s=t[2],c=t[3],l=t[4],u=t[5],d=t[6],f=t[7];return t!==e&&(e[8]=t[8],e[9]=t[9],e[10]=t[10],e[11]=t[11],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15]),e[0]=a*i+l*r,e[1]=o*i+u*r,e[2]=s*i+d*r,e[3]=c*i+f*r,e[4]=l*i-a*r,e[5]=u*i-o*r,e[6]=d*i-s*r,e[7]=f*i-c*r,e}function B(e,t,n){var r=t[0],i=t[1],a=t[2],o=t[3],s=r+r,c=i+i,l=a+a,u=r*s,d=r*c,f=r*l,p=i*c,m=i*l,h=a*l,g=o*s,_=o*c,v=o*l;return e[0]=1-(p+h),e[1]=d+v,e[2]=f-_,e[3]=0,e[4]=d-v,e[5]=1-(u+h),e[6]=m+g,e[7]=0,e[8]=f+_,e[9]=m-g,e[10]=1-(u+p),e[11]=0,e[12]=n[0],e[13]=n[1],e[14]=n[2],e[15]=1,e}function V(e,t){return e[0]=t[12],e[1]=t[13],e[2]=t[14],e}function H(e,t){var n=t[0],r=t[1],i=t[2],a=t[4],o=t[5],s=t[6],c=t[8],l=t[9],u=t[10];return e[0]=Math.hypot(n,r,i),e[1]=Math.hypot(a,o,s),e[2]=Math.hypot(c,l,u),e}function U(e,t){var n=new D(3);H(n,t);var r=1/n[0],i=1/n[1],a=1/n[2],o=t[0]*r,s=t[1]*i,c=t[2]*a,l=t[4]*r,u=t[5]*i,d=t[6]*a,f=t[8]*r,p=t[9]*i,m=t[10]*a,h=o+u+m,g=0;return h>0?(g=Math.sqrt(h+1)*2,e[3]=.25*g,e[0]=(d-p)/g,e[1]=(f-c)/g,e[2]=(s-l)/g):o>u&&o>m?(g=Math.sqrt(1+o-u-m)*2,e[3]=(d-p)/g,e[0]=.25*g,e[1]=(s+l)/g,e[2]=(f+c)/g):u>m?(g=Math.sqrt(1+u-o-m)*2,e[3]=(f-c)/g,e[0]=(s+l)/g,e[1]=.25*g,e[2]=(d+p)/g):(g=Math.sqrt(1+m-o-u)*2,e[3]=(s-l)/g,e[0]=(f+c)/g,e[1]=(d+p)/g,e[2]=.25*g),e}function W(e,t,n,r,i){var a=1/Math.tan(t/2),o;return e[0]=a/n,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=a,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[11]=-1,e[12]=0,e[13]=0,e[15]=0,i!=null&&i!==1/0?(o=1/(r-i),e[10]=(i+r)*o,e[14]=2*i*r*o):(e[10]=-1,e[14]=-2*r),e}var G=W;function K(e,t,n,r){var i=t[0],a=t[1],o=t[2],s=r[0],c=r[1],l=r[2],u=i-n[0],d=a-n[1],f=o-n[2],p=u*u+d*d+f*f;p>0&&(p=1/Math.sqrt(p),u*=p,d*=p,f*=p);var m=c*f-l*d,h=l*u-s*f,g=s*d-c*u;return p=m*m+h*h+g*g,p>0&&(p=1/Math.sqrt(p),m*=p,h*=p,g*=p),e[0]=m,e[1]=h,e[2]=g,e[3]=0,e[4]=d*g-f*h,e[5]=f*m-u*g,e[6]=u*h-d*m,e[7]=0,e[8]=u,e[9]=d,e[10]=f,e[11]=0,e[12]=i,e[13]=a,e[14]=o,e[15]=1,e}function ee(){var e=new D(3);return D!=Float32Array&&(e[0]=0,e[1]=0,e[2]=0),e}function te(e){var t=e[0],n=e[1],r=e[2];return Math.hypot(t,n,r)}function ne(e,t,n){var r=new D(3);return r[0]=e,r[1]=t,r[2]=n,r}function q(e,t,n,r){return e[0]=t,e[1]=n,e[2]=r,e}function re(e,t,n){return e[0]=t[0]+n[0],e[1]=t[1]+n[1],e[2]=t[2]+n[2],e}function ie(e,t,n){return e[0]=t[0]-n[0],e[1]=t[1]-n[1],e[2]=t[2]-n[2],e}function ae(e,t,n,r){return e[0]=t[0]+n[0]*r,e[1]=t[1]+n[1]*r,e[2]=t[2]+n[2]*r,e}function oe(e,t){var n=t[0],r=t[1],i=t[2],a=n*n+r*r+i*i;return a>0&&(a=1/Math.sqrt(a)),e[0]=t[0]*a,e[1]=t[1]*a,e[2]=t[2]*a,e}function J(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]}function se(e,t,n){var r=t[0],i=t[1],a=t[2],o=n[0],s=n[1],c=n[2];return e[0]=i*c-a*s,e[1]=a*o-r*c,e[2]=r*s-i*o,e}function Y(e,t,n){var r=t[0],i=t[1],a=t[2],o=n[3]*r+n[7]*i+n[11]*a+n[15];return o||=1,e[0]=(n[0]*r+n[4]*i+n[8]*a+n[12])/o,e[1]=(n[1]*r+n[5]*i+n[9]*a+n[13])/o,e[2]=(n[2]*r+n[6]*i+n[10]*a+n[14])/o,e}function X(e,t,n){var r=n[0],i=n[1],a=n[2],o=n[3],s=t[0],c=t[1],l=t[2],u=i*l-a*c,d=a*s-r*l,f=r*c-i*s,p=i*f-a*d,m=a*u-r*f,h=r*d-i*u,g=o*2;return u*=g,d*=g,f*=g,p*=2,m*=2,h*=2,e[0]=s+u+p,e[1]=c+d+m,e[2]=l+f+h,e}var ce=ie,le=te;(function(){var e=ee();return function(t,n,r,i,a,o){var s,c;for(n||=3,r||=0,c=i?Math.min(i*n+r,t.length):t.length,s=r;s<c;s+=n)e[0]=t[s],e[1]=t[s+1],e[2]=t[s+2],a(e,e,o),t[s]=e[0],t[s+1]=e[1],t[s+2]=e[2];return t}})();function ue(){var e=new D(4);return D!=Float32Array&&(e[0]=0,e[1]=0,e[2]=0,e[3]=0),e}function de(e,t,n,r,i){return e[0]=t,e[1]=n,e[2]=r,e[3]=i,e}function Z(e,t){var n=t[0],r=t[1],i=t[2],a=t[3],o=n*n+r*r+i*i+a*a;return o>0&&(o=1/Math.sqrt(o)),e[0]=n*o,e[1]=r*o,e[2]=i*o,e[3]=a*o,e}function fe(e,t,n){var r=t[0],i=t[1],a=t[2],o=t[3];return e[0]=n[0]*r+n[4]*i+n[8]*a+n[12]*o,e[1]=n[1]*r+n[5]*i+n[9]*a+n[13]*o,e[2]=n[2]*r+n[6]*i+n[10]*a+n[14]*o,e[3]=n[3]*r+n[7]*i+n[11]*a+n[15]*o,e}(function(){var e=ue();return function(t,n,r,i,a,o){var s,c;for(n||=4,r||=0,c=i?Math.min(i*n+r,t.length):t.length,s=r;s<c;s+=n)e[0]=t[s],e[1]=t[s+1],e[2]=t[s+2],e[3]=t[s+3],a(e,e,o),t[s]=e[0],t[s+1]=e[1],t[s+2]=e[2],t[s+3]=e[3];return t}})();function pe(){var e=new D(4);return D!=Float32Array&&(e[0]=0,e[1]=0,e[2]=0),e[3]=1,e}function me(e,t,n){n*=.5;var r=Math.sin(n);return e[0]=r*t[0],e[1]=r*t[1],e[2]=r*t[2],e[3]=Math.cos(n),e}function he(e,t,n,r){var i=t[0],a=t[1],o=t[2],s=t[3],c=n[0],l=n[1],u=n[2],d=n[3],f,p=i*c+a*l+o*u+s*d,m,h,g;return p<0&&(p=-p,c=-c,l=-l,u=-u,d=-d),1-p>E?(f=Math.acos(p),m=Math.sin(f),h=Math.sin((1-r)*f)/m,g=Math.sin(r*f)/m):(h=1-r,g=r),e[0]=h*i+g*c,e[1]=h*a+g*l,e[2]=h*o+g*u,e[3]=h*s+g*d,e}function ge(e,t){var n=t[0]+t[4]+t[8],r;if(n>0)r=Math.sqrt(n+1),e[3]=.5*r,r=.5/r,e[0]=(t[5]-t[7])*r,e[1]=(t[6]-t[2])*r,e[2]=(t[1]-t[3])*r;else{var i=0;t[4]>t[0]&&(i=1),t[8]>t[i*3+i]&&(i=2);var a=(i+1)%3,o=(i+2)%3;r=Math.sqrt(t[i*3+i]-t[a*3+a]-t[o*3+o]+1),e[i]=.5*r,r=.5/r,e[3]=(t[a*3+o]-t[o*3+a])*r,e[a]=(t[a*3+i]+t[i*3+a])*r,e[o]=(t[o*3+i]+t[i*3+o])*r}return e}var _e=de,ve=Z;(function(){var e=ee(),t=ne(1,0,0),n=ne(0,1,0);return function(r,i,a){var o=J(i,a);return o<-.999999?(se(e,t,i),le(e)<1e-6&&se(e,n,i),oe(e,e),me(r,e,Math.PI),r):o>.999999?(r[0]=0,r[1]=0,r[2]=0,r[3]=1,r):(se(e,i,a),r[0]=e[0],r[1]=e[1],r[2]=e[2],r[3]=1+o,ve(r,r))}})(),(function(){var e=pe(),t=pe();return function(n,r,i,a,o,s){return he(e,r,o,s),he(t,i,a,s),he(n,e,t,2*s*(1-s)),n}})(),(function(){var e=k();return function(t,n,r,i){return e[0]=r[0],e[3]=r[1],e[6]=r[2],e[1]=i[0],e[4]=i[1],e[7]=i[2],e[2]=-n[0],e[5]=-n[1],e[8]=-n[2],ve(t,ge(t,e))}})();function ye(){var e=new D(2);return D!=Float32Array&&(e[0]=0,e[1]=0),e}(function(){var e=ye();return function(t,n,r,i,a,o){var s,c;for(n||=2,r||=0,c=i?Math.min(i*n+r,t.length):t.length,s=r;s<c;s+=n)e[0]=t[s],e[1]=t[s+1],a(e,e,o),t[s]=e[0],t[s+1]=e[1];return t}})();var be=class{children;parent;model;worldModel;modelViewProjection;worldTransformNeedsUpdate;modelViewProjectionNeedsUpdate;type;scene;constructor(){this.children=[],this.model=A(),this.worldModel=A(),this.modelViewProjection=A(),this.worldTransformNeedsUpdate=!0,this.modelViewProjectionNeedsUpdate=!0,this.type=`Element`,this.scene=null,this.parent=null}appendChild(e,t=!1){e.parent=this,t?this.children.unshift(e):this.children.push(e),e.bindScene&&e.bindScene(this.scene),this.scene&&this.scene.renderFrame()}insertChildAfter(e,t){e.parent=this;let n=this.children.indexOf(t);if(n<0)throw Error(`Could not find element to insert after`);this.children.splice(n+1,0,e),e.bindScene&&e.bindScene(this.scene),this.scene&&this.scene.renderFrame()}bindScene(e){this.scene=e,this.worldTransformNeedsUpdate=!0,this.modelViewProjectionNeedsUpdate=!0}traverse(e,t){e(this);for(var n=0;n<this.children.length;++n)this.children[n].traverse(e,t);t&&t(this)}rotate(e,t){return I(this.model,this.model,e,t),this.worldTransformNeedsUpdate=!0,this.scene&&this.scene.renderFrame(),this}rotateX(e){return L(this.model,this.model,e),this.worldTransformNeedsUpdate=!0,this.scene&&this.scene.renderFrame(),this}rotateY(e){return R(this.model,this.model,e),this.worldTransformNeedsUpdate=!0,this.scene&&this.scene.renderFrame(),this}rotateZ(e){return z(this.model,this.model,e),this.worldTransformNeedsUpdate=!0,this.scene&&this.scene.renderFrame(),this}scale(e){return F(this.model,this.model,e),this.worldTransformNeedsUpdate=!0,this.scene&&this.scene.renderFrame(),this}translate(e){return P(this.model,this.model,e),this.worldTransformNeedsUpdate=!0,this.scene&&this.scene.renderFrame(),this}removeChild(e){let t=this.children.indexOf(e);t>-1&&(this.children.splice(t,1),e.bindScene(null)),this.scene&&this.scene.renderFrame()}updateWorldTransform(e=!1){(this.worldTransformNeedsUpdate||e)&&(this.parent?N(this.worldModel,this.parent.worldModel,this.model):j(this.worldModel,this.model),this.modelViewProjectionNeedsUpdate=!0,this.worldTransformNeedsUpdate=!1,e=!0);let t=e;for(var n=this.children,r=0;r<n.length;r++)t=n[r].updateWorldTransform(e)||t;return t}scheduleMVPUpdate(){this.modelViewProjectionNeedsUpdate=!0;let e=this.children;for(var t=0;t<e.length;t++)e[t].scheduleMVPUpdate()}updateModelViewProjection(e,t){this.modelViewProjectionNeedsUpdate&&=(N(this.modelViewProjection,e,t),N(this.modelViewProjection,this.modelViewProjection,this.worldModel),!1)}draw(e,t){for(var n=0;n<this.children.length;++n){let r=this.children[n];r.updateModelViewProjection(t.projection,t.view.matrix),r.draw(e,t)}}dispose(){for(var e=0;e<this.children.length;++e)this.children[e].dispose()}},xe={maxSingleTouchTime:300,singleTapDistanceSquared:25};function Se(e,t,n){var r=Date.now();let i;return e.addEventListener(`click`,c,{passive:!1}),e.addEventListener(`touchend`,o,{passive:!1}),e.addEventListener(`touchstart`,a,{passive:!1}),s;function a(e){e.touches.length===1&&(r=Date.now(),i={x:e.touches[0].pageX,y:e.touches[0].pageY})}function o(e){if(e.touches.length>1||Date.now()-r>xe.maxSingleTouchTime)return;let t=e.changedTouches[0];var n=t.pageX-i.x,a=t.pageY-i.y;n*n+a*a<xe.singleTapDistanceSquared&&c(t)}function s(){e.removeEventListener(`click`,c),e.removeEventListener(`touchend`,o),e.removeEventListener(`touchstart`,a)}function c(e){t.call(n,e)}}var Ce=[0,0,0],we=[1,0,0],Te=[0,1,0],Ee=[0,0,1],De=class{matrix;cameraWorld;position;orientation;center;constructor(e){this.matrix=e||A(),this.cameraWorld=M(A(),this.matrix),this.position=[0,0,0],this.orientation=[0,0,0,1],this.center=[0,0,0],this.deconstructPositionRotation()}lookAt(e,t,n){return K(this.cameraWorld,e,t,n),M(this.matrix,this.cameraWorld),this.deconstructPositionRotation(),this}update(){return B(this.cameraWorld,this.orientation,this.position),M(this.matrix,this.cameraWorld),this}deconstructPositionRotation(){V(this.position,this.cameraWorld),U(this.orientation,this.cameraWorld)}translateOnAxis(e,t){let n=X(Ce,e,this.orientation);return ae(this.position,this.position,n,t),this}translateX(e){return this.translateOnAxis(we,e)}translateY(e){return this.translateOnAxis(Te,e)}translateZ(e){return this.translateOnAxis(Ee,e)}},Oe={exports:{}},ke=4,Ae=.001,je=1e-7,Me=10,Ne=11,Pe=1/(Ne-1),Fe=typeof Float32Array==`function`;function Ie(e,t){return 1-3*t+3*e}function Le(e,t){return 3*t-6*e}function Re(e){return 3*e}function ze(e,t,n){return((Ie(t,n)*e+Le(t,n))*e+Re(t))*e}function Be(e,t,n){return 3*Ie(t,n)*e*e+2*Le(t,n)*e+Re(t)}function Ve(e,t,n,r,i){var a,o,s=0;do o=t+(n-t)/2,a=ze(o,r,i)-e,a>0?n=o:t=o;while(Math.abs(a)>je&&++s<Me);return o}function He(e,t,n,r){for(var i=0;i<ke;++i){var a=Be(t,n,r);if(a===0)return t;var o=ze(t,n,r)-e;t-=o/a}return t}function Ue(e){return e}var We=function(e,t,n,r){if(!(0<=e&&e<=1&&0<=n&&n<=1))throw Error(`bezier x values must be in [0, 1] range`);if(e===t&&n===r)return Ue;for(var i=Fe?new Float32Array(Ne):Array(Ne),a=0;a<Ne;++a)i[a]=ze(a*Pe,e,n);function o(t){for(var r=0,a=1,o=Ne-1;a!==o&&i[a]<=t;++a)r+=Pe;--a;var s=(t-i[a])/(i[a+1]-i[a]),c=r+s*Pe,l=Be(c,e,n);return l>=Ae?He(t,c,e,n):l===0?c:Ve(t,r,r+Pe,e,n)}return function(e){return e===0?0:e===1?1:ze(o(e),t,r)}},Ge={ease:We(.25,.1,.25,1),easeIn:We(.42,0,1,1),easeOut:We(0,0,.58,1),easeInOut:We(.42,0,.58,1),linear:We(0,0,1,1)};Oe.exports=Ke,Oe.exports.makeAggregateRaf=Ze,Oe.exports.sharedScheduler=Ze();function Ke(e,t,n){var r=Object.create(null),i=Object.create(null);n||={};var a=typeof n.easing==`function`?n.easing:Ge[n.easing];a||=(n.easing&&console.warn(`Unknown easing function in amator: `+n.easing),Ge.ease);var o=typeof n.step==`function`?n.step:qe,s=typeof n.done==`function`?n.done:qe,c=Je(n.scheduler),l=Object.keys(t);l.forEach(function(n){r[n]=e[n],i[n]=t[n]-e[n]});var u=typeof n.duration==`number`?n.duration:400,d=Math.max(1,u*.06),f,p=0;return f=c.next(h),{cancel:m};function m(){c.cancel(f),f=0}function h(){var t=a(p/d);p+=1,g(t),p<=d?(f=c.next(h),o(e)):(f=0,setTimeout(function(){s(e)},0))}function g(t){l.forEach(function(n){e[n]=i[n]*t+r[n]})}}function qe(){}function Je(e){if(!e)return typeof window<`u`&&window.requestAnimationFrame?Ye():Xe();if(typeof e.next!=`function`)throw Error(`Scheduler is supposed to have next(cb) function`);if(typeof e.cancel!=`function`)throw Error(`Scheduler is supposed to have cancel(handle) function`);return e}function Ye(){return{next:window.requestAnimationFrame.bind(window),cancel:window.cancelAnimationFrame.bind(window)}}function Xe(){return{next:function(e){return setTimeout(e,1e3/60)},cancel:function(e){return clearTimeout(e)}}}function Ze(){var e=new Set,t=new Set,n=0;return{next:i,cancel:i,clearAll:r};function r(){e.clear(),t.clear(),cancelAnimationFrame(n),n=0}function i(e){t.add(e),a()}function a(){n||=requestAnimationFrame(o)}function o(){n=0;var r=t;t=e,e=r,e.forEach(function(e){e()}),e.clear()}}function Qe(e,t,n){typeof n!=`object`&&(n={});let r=.001,i=typeof n.minVelocity==`number`?n.minVelocity:r,a=typeof n.amplitude==`number`?n.amplitude:.01,o=typeof n.cancelAnimationFrame==`function`?n.cancelAnimationFrame:$e(),s=typeof n.requestAnimationFrame==`function`?n.requestAnimationFrame:et(),c,l,u,d,f,p,m,h,g,_;return{start:x,setAmplitude:v,getAmplitude:y,stop:C,impulse:w,cancel:b};function v(e){a=e}function y(){return a}function b(){o(u),o(_)}function x(){c=e(),f=m=d=p=h=0,l=new Date,o(u),o(_),u=s(S)}function S(){var t=Date.now(),n=t-l;l=t;var r=e(),i=r.x-c.x,a=r.y-c.y,o=(r.z||0)-c.z;c=r;var f=1e3/(1+n);d=.8*i*f+.2*d,p=.8*a*f+.2*p,h=.8*o*f+.2*h,u=s(S)}function C(){u&&(o(u),u=0,o(_),_=0,w(d,p,h))}function w(e,t,n){l=Date.now(),(e<-i||e>i)&&(f=a*e),(t<-i||t>i)&&(m=a*t),(n<-i||n>i)&&(g=a*n),_=s(T)}function T(){var n=Date.now()-l,i=!1,a=0,o=0,c=0;let u=Math.exp(-n/342);if(f&&(a=f*u,a>r||a<-.001?i=!0:a=f=0),m&&(o=m*u,o>r||o<-.001?i=!0:o=m=0),g&&(c=g*u,c>r||c<-.001?i=!0:c=g=0),i){let n=e();t(n.x+a,n.y+o,n.z+c),_=s(T)}}}function $e(){return typeof cancelAnimationFrame==`function`?cancelAnimationFrame:clearTimeout}function et(){return typeof requestAnimationFrame==`function`?requestAnimationFrame:function(e){return setTimeout(e,16)}}var tt=class{x;y;lastX;lastY;id;createdAt;constructor(e){this.x=e.clientX,this.y=e.clientY,this.lastX=this.x,this.lastY=this.y,this.id=e.identifier,this.createdAt=Date.now()}move(e){this.lastX=this.x,this.lastY=this.y,this.x=e.clientX,this.y=e.clientY}},nt=0,rt=1,it=2,at=3,ot=class{allowRotation;state;canRotate;canScale;canIncline;first;second;stateChanged;constructor(e){this.allowRotation=e,this.state=nt,this.canRotate=!1,this.canScale=!1,this.canIncline=!1,this.first=void 0,this.second=void 0,this.stateChanged=!1}reset(){this.state=nt,this.canRotate=!1,this.canScale=!1,this.canIncline=!1,this.first=void 0,this.second=void 0}isUnknown(){return this.state===nt}track(e,t){if(this.stateChanged=!1,this.state!==nt)return;if(!(this.first&&this.second)){this.first={id:e.id,x:e.x,y:e.y},this.second={id:t.id,x:t.x,y:t.y};return}let n=this.first,r=this.second;if(e.id===r.id&&t.id===n.id){let e=n;n=r,r=e}let i=n.y-r.y,a=n.x-r.x,o=e.y-t.y,s=e.x-t.x,c=Math.abs(Math.hypot(i,a)-Math.hypot(o,s)),l=Math.atan2(i,a),u=Math.abs(l-Math.atan2(o,s));if(l=Math.abs(l)*180/Math.PI,(l<60||180-l<60)&&this.allowRotation&&Math.abs(e.createdAt-t.createdAt)<100){let i=e.x-n.x+t.x-r.x,a=e.y-n.y+t.y-r.y;Math.abs(i)<10&&Math.abs(a)>42&&(this.canIncline=!0)}this.canIncline?(this.canRotate=!1,this.canScale=!1,this.canIncline=!0,this.state=at):u>.1&&this.allowRotation?(this.canRotate=!0,this.canScale=!0,this.canIncline=!1,this.state=it):c>15&&(this.canRotate=!1,this.canScale=!0,this.canIncline=!1,this.state=rt),this.stateChanged=!0}};function st(e,t){let n=!1,r=new Map,{allowRotation:i,allowPinchRotation:a,panAnimation:o,rotateAnimation:s}=t,c=new ot(a&&i),l,u=Date.now(),d=u;return p(),{dispose:f};function f(){e.removeEventListener(`touchstart`,m,{passive:!1}),v()}function p(){e.addEventListener(`touchstart`,m,{passive:!1})}function m(e){n||=(_(),!0),o.cancel(),s.cancel(),e.touches.length===1&&o.start();for(let t=0;t<e.touches.length;++t){let n=e.touches[t];r.has(n.identifier)||r.set(n.identifier,new tt(n))}e.stopPropagation(),e.preventDefault()}function h(e){let n=Date.now(),i=0,a=0,l=0,f=0,p,m,h=!1,g=e.touches;for(let e=0;e<g.length;++e){let t=g[e],n=r.get(t.identifier);n&&(n.move(t),l+=n.x,f+=n.y,i+=n.x-n.lastX,a+=n.y-n.lastY,p?m||=n:p=n)}let _=g.length;if(i/=_,a/=_,l/=_,f/=_,m||c.reset(),p&&m){d=n;let r=m.x-p.x,i=m.y-p.y,a=m.lastX-p.lastX,u=m.lastY-p.lastY,g=Math.hypot(r,i)/Math.hypot(a,u)-1,_=Math.atan2(i,r)-Math.atan2(u,a);if(c.track(p,m),c.stateChanged&&(s.start(),o.cancel()),c.canScale&&(t.zoomToClientCoordinates(l,f,g),h=!0),c.canRotate&&(t.rotateByAngle(_,0),h=!0),c.canIncline){let e=m.y-m.lastY+p.y-p.lastY;t.rotateByAbsoluteOffset(0,e),h=!0}e.preventDefault(),e.stopPropagation()}let v=n-u,y=c.canIncline||v<300||e.touches.length>1&&c.isUnknown();(i!==0||a!==0)&&!y&&(t.panByAbsoluteOffset(i,a),h=!0),h&&t.redraw()}function g(e){let i=Date.now(),a=i-u;u=i;let f=e.changedTouches;for(let e=0;e<f.length;++e){let t=f[e];r.delete(t.identifier)}if(e.touches.length<2&&(c.reset(),s.stop(),o.stop()),e.touches.length===0&&r.clear(),r.size===0&&e.changedTouches.length===1){if(n=!1,v(),o.stop(),a<350&&i-d>350){let n=e.changedTouches[0],r=Math.abs(n.clientX-l.clientX),i=Math.abs(n.clientY-l.clientY);Math.hypot(r,i)<30&&t.zoomToClientCoordinates(l.clientX,l.clientY,.5,!0)}l=e.changedTouches[0]}}function _(){document.addEventListener(`touchmove`,h,{passive:!1}),document.addEventListener(`touchend`,g,{passive:!1}),document.addEventListener(`touchcancel `,g,{passive:!1})}function v(){document.removeEventListener(`touchmove`,h),document.removeEventListener(`touchend`,g),document.removeEventListener(`touchcancel `,g)}}function ct(e,t,n){let r=e*Math.cos(t);return[e*Math.sin(t)*Math.cos(n),e*Math.sin(t)*Math.sin(n),r]}function lt(e,t,n){return e<t&&(e=t),e>n&&(e=n),e}function ut(e,t){return e===void 0?t:e}function dt(e,t,n){return Math.abs(e)<t?n:e}function ft(e,t){let n=0,r=0,i=0,a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0;return h(),{dispose:g};function h(){e.getAttribute(`tabindex`)||e.setAttribute(`tabindex`,`0`),e.addEventListener(`keydown`,y),e.addEventListener(`keyup`,b)}function g(){e.removeEventListener(`keydown`,y),e.removeEventListener(`keyup`,b),cancelAnimationFrame(n)}function _(){n=0;let e=.9,h=!1;if(o=dt(o*e+r,.5,0),s=dt(s*e+i,.5,0),c=dt(c*e+a,.5,0),(o||s)&&(t.panByAbsoluteOffset(o,s),h=!0),c&&(t.slideCenterUpDown(c),h=!0),l=dt(l*e+u/2,Math.PI/360,0),p=dt(p*e+m/6,Math.PI/360,0),(l||p)&&(t.rotateByAbsoluteOffset(l,p),h=!0),d=dt(d*.7+f,.5,0),d){let e=Math.sign(d)*.025;t.zoomCenterByScaleFactor(e,0,0),h=!0}h&&(t.redraw(),v())}function v(){n||=requestAnimationFrame(_)}function y(e){x(e,1)}function b(e){x(e,0)}function x(e,t){if(!pt(e)){switch(e.which){case 81:u=-t;break;case 69:u=t;break;case 187:f=t;break;case 189:f=-t;break;case 82:m=t;break;case 70:m=-t;break;case 37:case 65:r=t;break;case 39:case 68:r=-t;break;case 38:case 87:i=t;break;case 40:case 83:i=-t;break;case 71:a=-t;break;case 84:a=t}v()}}}function pt(e){return e.altKey||e.ctrlKey||e.metaKey}function mt(e,t){let n,r,i,{allowRotation:a,panAnimation:o,rotateAnimation:s}=t;return e.addEventListener(`wheel`,p,{passive:!1}),e.addEventListener(`mousedown`,l,{passive:!1}),e.addEventListener(`dblclick`,f,{passive:!1}),{dispose:c};function c(){e.removeEventListener(`wheel`,p,{passive:!1}),e.removeEventListener(`mousedown`,l,{passive:!1}),e.removeEventListener(`dblclick`,f,{passive:!1}),document.removeEventListener(`mousemove`,u),document.removeEventListener(`mouseup`,d)}function l(e){(e.button===1&&window.event!==null||e.button===0)&&(document.addEventListener(`mousemove`,u),document.addEventListener(`mouseup`,d),n=e.clientX,r=e.clientY,i=e.altKey&&a,o.cancel(),s.cancel(),i?s.start():o.start())}function u(e){let a=e.clientY-r,o=e.clientX-n;i?t.rotateByAbsoluteOffset(o,a):t.panByAbsoluteOffset(o,a),n=e.clientX,r=e.clientY,t.redraw()}function d(){document.removeEventListener(`mousemove`,u),document.removeEventListener(`mouseup`,d),i?s.stop():o.stop()}function f(e){t.zoomToClientCoordinates(e.clientX,e.clientY,.5,!0),e.preventDefault(),e.stopPropagation()}function p(e){let n=e.deltaMode>0?100:1,r=m(-e.deltaY*n);t.zoomToClientCoordinates(e.clientX,e.clientY,r),e.preventDefault()}function m(e){return Math.sign(e)*Math.min(.25,Math.abs(e/128))}}function ht(e,t){if(typeof e==`string`){let t=document.querySelector(e);if(!t)throw Error(`Cannot resolve input target element: `+e);return t}return e||t}var gt=class{drawContext;updated;constructor(e){this.drawContext=e.getDrawContext(),this.updated=!1}};function _t(e){let t=e.getDrawContext(),n=t.view,r=Math.PI*2,i=Math.PI*1.618,a=new gt(e),o=e.getOptions()||{},s=o.allowRotation===void 0||!!o.allowRotation,c=o.allowPinchRotation===void 0?s:!!o.allowPinchRotation,l=ut(o.minPhi,-1/0),u=ut(o.maxPhi,1/0),d=lt(-Math.PI/2,l,u),f=ut(o.minTheta,0),p=ut(o.maxTheta,Math.PI),m=lt(0,f,p),h=ut(o.minZoom,-1/0),g=ut(o.maxZoom,1/0),_=lt(1,h,g),v=n.center,y=n.position,b=Qe(L,B),x=Qe(R,z,{minVelocity:1}),S=[0,0,1],C={dispose:k,setViewBox:O,panByAbsoluteOffset:N,slideCenterUpDown:I,rotateByAngle:j,rotateByAbsoluteOffset:M,zoomCenterByScaleFactor:V,zoomToClientCoordinates:P,redraw:H,allowRotation:s,allowPinchRotation:c,rotateAnimation:x,panAnimation:b},w=ht(o.inputTarget,t.canvas),T=ft(w,C),E=st(w,C),D=mt(w,C);return H(),C;function O(){return y=n.position,_=Math.hypot(y[2]),v[0]=y[0],v[1]=y[1],v[2]=0,m=lt(0,f,p),d=lt(-Math.PI/2,l,u),H(),C}function k(){x.cancel(),b.cancel(),E.dispose(),T.dispose(),D.dispose()}function A(t,n){let r=e.getSceneCoordinate(t,n),i=ce(r,r,y);oe(i,i);let a=J(S,i);if(Math.abs(a)>1e-7){let e=J(ce([0,0,0],v,y),S)/a;return ae([0,0,0],y,i,e)}}function j(e,t){d=lt(d+e,l,u),m=lt(m+t,f,p)}function M(e,n){if(!s)return;let a=t.width/t.height;d-=r*e/t.width,m-=i*n/t.height*a,m=lt(m,f,p),d=lt(d,l,u)}function N(e,n){let r=t.width/t.height,i=2*_*Math.tan(t.fov/2);F(r*i*e/(t.width/t.pixelRatio),-(i*n/(t.height/t.pixelRatio)))}function P(e,t,n,r){let i=A(e,t);if(!i)return;let a=i[0]-v[0],o=i[1]-v[1];if(r){let e={r:_,x:v[0],y:v[1]},t={r:lt(_*(1-n),h,g),x:e.x+a*n,y:e.y+o*n};Oe.exports(e,t,{step(e){_=e.r,v[0]=e.x,v[1]=e.y,H()}})}else V(n,a,o),H()}function F(e,t){let n=Math.cos(d),r=Math.sin(d);v[0]+=n*t+r*e,v[1]+=r*t-n*e}function I(e){v[2]+=e*_*.001}function L(){return{x:v[0],y:v[1],z:v[2]}}function R(){return{x:d,y:m,z:0}}function z(e,t){m=lt(t,f,p),d=lt(e,l,u),H()}function B(e,t,n){q(v,e,t,n),H()}function V(e,t,n){let r=lt(_*(1-e),h,g);r!==_&&(_=r,v[0]+=t*e,v[1]+=n*e)}function H(){let t=ct(_,m,d),r=Math.hypot(_,1),i=ct(r,m-Math.acos(_/r),d);ce(i,i,t),q(y,t[0],t[1],t[2]),re(y,y,v),K(n.cameraWorld,y,v,i),U(n.orientation,n.cameraWorld),n.update(),a.updated=!1,e.fire(`transform`,a),a.updated?H():(e.getRoot().scheduleMVPUpdate(),e.renderFrame())}}O(Float64Array);function vt(e,t={}){let n,r,i=t.devicePixelRatio||window.devicePixelRatio,a=t.wglContextOptions,o=e.getContext(t.version===2?`webgl2`:`webgl`,a)||e.getContext(`experimental-webgl`,a);o.enable(o.BLEND),o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA),o.clearColor(0,0,0,1),o.clear(o.COLOR_BUFFER_BIT|o.DEPTH_BUFFER_BIT);let s=0,c=new be,l=!1,u=!1,d=ht(t.inputTarget,e),f,p=new De,m=A(),h=A(),g=t.fov===void 0?Math.PI*45/180:t.fov,_=t.near===void 0?.01:t.near,v=t.far===void 0?1/0:t.far,y={width:window.innerWidth,height:window.innerHeight,pixelRatio:i,canvas:e,projection:m,inverseProjection:h,view:p,fov:g};H();let b=C({appendChild:ie,getSceneCoordinate:K,getClientCoordinate:ee,getTransform:I,getRoot:j,getGL:k,removeChild:J,setViewBox:te,setClearColor:L,getClearColor:R,clear:re,dispose:B,renderFrame:ne,getPixelRatio:T,setPixelRatio:O,updateCanvasSize:H,getCameraController:F,setCameraController:P,getDrawContext:E,getOptions:D}),x=b.on;b.on=se,c.bindScene(b);let S=(t.controls||_t)(b),w;return z(),ne(),b;function T(){return i}function E(){return y}function D(){return t}function O(e){i=e,y.pixelRatio=i,H()}function k(){return o}function j(){return c}function P(e){return S&&S.dispose(),S=e(b,y),S}function F(){return S}function I(){return c.model}function L(e,t,n,r){o.clearColor(e,t,n,r)}function R(){return o.getParameter(o.COLOR_CLEAR_VALUE)}function z(){d.addEventListener(`mousemove`,W),w=Se(d,U),window.addEventListener(`resize`,V,!0)}function B(){d.removeEventListener(`mousemove`,W),w&&w(),window.removeEventListener(`resize`,V,!0),S.dispose(),c.dispose(),s&&=(cancelAnimationFrame(s),0)}function V(){H()}function H(){t.size?(n=e.width=t.size.width,r=e.height=t.size.height):(n=e.width=e.offsetWidth*i,r=e.height=e.offsetHeight*i),f=e.getBoundingClientRect(),o.viewport(0,0,n,r),y.width=n,y.height=r,c.worldTransformNeedsUpdate=!0,G(m,g,n/r,_,v),M(h,m),ne()}function U(e){if(l){var t=K(e.clientX,e.clientY);t&&b.fire(`click`,{originalEvent:e,x:t[0],y:t[1],z:t[2]})}}function W(e){if(u){var t=K(e.clientX,e.clientY);t&&b.fire(`mousemove`,{originalEvent:e,x:t[0],y:t[1],z:t[2]})}}function K(e,t){e-=f.left,t-=f.top;var i=b.getPixelRatio();let a=Y([0,0,0],[i*e/n*2-1,(1-i*t/r)*2-1,0],h);Y(a,a,p.cameraWorld),ce(a,a,p.position),oe(a,a);var o=(0-p.position[2])/a[2];return a[2],ae(a,p.position,a,o),a}function ee(e,t,i=0){var a=N(A(),m,p.matrix);N(a,a,c.model);var o=fe([0,0,0,0],[e,t,i,1],a),s=b.getPixelRatio();return{x:n*(o[0]/o[3]+1)*.5/s,y:r*(1-(o[1]/o[3]+1)*.5)/s}}function te(e){let t=y.pixelRatio*Math.max((e.top-e.bottom)/2,(e.right-e.left)/2),{position:n,orientation:r}=y.view;n[0]=(e.left+e.right)/2,n[1]=(e.top+e.bottom)/2,n[2]=t/Math.tan(y.fov/2),_e(r,0,0,0,1),y.view.update(),S.setViewBox&&S.setViewBox(e)}function ne(e=!1){if(e)return q();s||=requestAnimationFrame(q)}function q(){o.clear(o.COLOR_BUFFER_BIT),c.updateWorldTransform(),c.draw(o,y),s=0}function re(){o.clear(o.COLOR_BUFFER_BIT)}function ie(e,t=!1){c.appendChild(e,t),b.fire(`append-child`,e)}function J(e){c.removeChild(e),b.fire(`remove-child`,e)}function se(e,t,n){return e===`click`&&(l=!0),e===`mousemove`&&(u=!0),x(e,t,n)}}function yt(e){try{return window.WebGLRenderingContext?(e||=document.createElement(`canvas`),!!(e.getContext(`webgl`)||e.getContext(`experimental-webgl`))):!1}catch{return!1}}function bt(e){St(e);let t=xt(e);return e.on=t.on,e.off=t.off,e.fire=t.fire,e}function xt(e){let t=Object.create(null);return{on:function(n,r,i){if(typeof r!=`function`)throw Error(`callback is expected to be a function`);let a=t[n];return a||=t[n]=[],a.push({callback:r,ctx:i}),e},off:function(n,r){if(n===void 0)return t=Object.create(null),e;if(t[n]){if(typeof r!=`function`)delete t[n];else{let e=t[n];for(let t=0;t<e.length;++t)e[t].callback===r&&e.splice(t,1)}}return e},fire:function(n){let r=t[n];if(!r)return e;let i;arguments.length>1&&(i=Array.prototype.slice.call(arguments,1));for(let e=0;e<r.length;++e){let t=r[e];t.callback.apply(t.ctx,i)}return e}}}function St(e){if(!e)throw Error(`Eventify cannot use falsy object as events subject`);let t=[`on`,`fire`,`off`];for(let n=0;n<t.length;++n)if(e.hasOwnProperty(t[n]))throw Error(`Subject cannot be eventified, since it already has property '`+t[n]+`'`)}var Ct=Object.getOwnPropertyNames,Q=(e,t)=>function(){try{return t||(0,e[Ct(e)[0]])((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}},wt=Q({"lib/codeGenerators/getVariableName.js"(e,t){t.exports=function(e){return e===0?`x`:e===1?`y`:e===2?`z`:`c`+(e+1)}}}),Tt=Q({"lib/codeGenerators/createPatternBuilder.js"(e,t){var n=wt();t.exports=function(e){return t;function t(t,r){let i=r&&r.indent||0,a=r&&r.join!==void 0?r.join:`
`,o=Array(i+1).join(` `),s=[];for(let r=0;r<e;++r){let e=n(r),i=r===0?``:o;s.push(i+t.replace(/{var}/g,e).replace(/{k}/g,String(r)).replace(/{\+k}/g,r===0?``:` + `+r))}return s.join(a)}}}}),Et=Q({"lib/initColumnStore.js"(e,t){t.exports=c;function n(){}n.prototype=Object.create(null);function r(){this.any=!1,this.pos=!1,this.velocity=!1,this.mass=!1,this.pinned=!1,this.length=!1,this.coefficient=!1}var i=[`pos`,`velocity`,`mass`,`pinned`,`length`,`coefficient`],a=typeof Symbol==`function`?Symbol(`versions`):`$versions`;function o(){var e=this.writes,t=this[a];if(!e.any)return t;e.any=!1;for(var n=0;n<i.length;++n){var r=i[n];e[r]&&(e[r]=!1,t[r]=++this.versionClock)}return t}var s={Float64Array:`f64`,Float32Array:`f32`,Int32Array:`i32`,Uint32Array:`u32`,Int16Array:`i16`,Uint16Array:`u16`,Int8Array:`i8`,Uint8Array:`u8`,Uint8ClampedArray:`u8`};function c(e,t){var i=[],c=[],l=0,u=0;e.n=0,e.capacity=0,e.add=b,e.removeRows=x,e.define=f,e.has=m,e.get=h,e.remove=g,e.names=_,e.sizeOf=y,e.copyTo=S,e.typeOf=v;var d=e[a]=new n;return e.writes=new r,e.versionClock=0,Object.defineProperty(e,"versions",{get:o,enumerable:!0}),e.columnsVersion=0,e.changed=p,e.lockBuiltIns=function(){u=i.length},e.reserve=function(t){t>e.capacity&&C(t)},e.onResize=null,t&&C(t),e;function f(t,n,r,a){if(m(t))throw Error(`Column `+t+` is already defined`);var o={name:t,ArrayType:n||Float64Array,size:r||1,initial:a||0,array:null};return o.array=new o.ArrayType(e.capacity*o.size),o.initial&&o.array.fill(o.initial),i.push(o),o.initial!==0&&c.push(o),e[t]=o.array,e.columnsVersion+=1,p(t),o.array}function p(t){if(t!==void 0)d[t]=++e.versionClock;else for(var n=0;n<i.length;++n)d[i[n].name]=++e.versionClock}function m(e){return i.some(function(t){return t.name===e})}function h(e){for(var t=0;t<i.length;++t)if(i[t].name===e)return i[t].array}function g(t){for(var n=u;n<i.length;++n)if(i[n].name===t){var r=c.indexOf(i[n]);return r>=0&&c.splice(r,1),i.splice(n,1),e[t]=void 0,p(t),e.columnsVersion+=1,!0}return!1}function _(){return i.map(function(e){return e.name})}function v(e){for(var t=0;t<i.length;++t)if(i[t].name===e)return s[i[t].ArrayType.name]||i[t].ArrayType.name}function y(e){for(var t=0;t<i.length;++t)if(i[t].name===e)return i[t].size}function b(){e.n===e.capacity&&C(Math.max(16,e.capacity*2));var t=e.n++,n=t<l;n||(l=t+1);for(var r=n?i:c,a=0;a<r.length;++a)for(var o=r[a],s=o.size,u=o.array,d=t*s,f=0;f<s;++f)u[d+f]=o.initial;return t}function x(t){var n=t.length;if(n!==0){for(var r=e.n,a=0;a<i.length;++a)for(var o=i[a],s=o.size,c=o.array,l=t[0],u=0;u<n;++u){var d=t[u]+1,f=u+1<n?t[u+1]:r;f>d&&(c.copyWithin(l*s,d*s,f*s),l+=f-d)}e.n=r-n}}function S(e,t,n){for(var r=0;r<i.length;++r){var a=i[r],o=t.get(a.name);if(o)for(var s=a.size,c=0;c<s;++c)o[n*s+c]=a.array[e*s+c]}}function C(t){for(var n=0;n<i.length;++n){var r=i[n],a=new r.ArrayType(t*r.size);a.set(r.array.subarray(0,Math.min(r.array.length,e.n*r.size))),r.initial&&a.fill(r.initial,e.n*r.size),r.array=a,e[r.name]=a}e.capacity=t,e.onResize&&e.onResize()}}}}),Dt=Q({"lib/createBodyStore.js"(e,t){t.exports=i,t.exports.createSingleBodyStore=a,t.exports.copyBody=o,t.exports.builtInColumns=r;var n=Et();function r(e){return[[`pos`,Float64Array,e],[`velocity`,Float64Array,e],[`force`,Float64Array,e],[`mass`,Float64Array,1,1],[`pinned`,Uint8Array,1],[`springCount`,Float64Array,1],[`springLength`,Float64Array,1],[`degree`,Float64Array,1]]}function i(e,t){var i={D:e,n:0,capacity:0,pos:null,velocity:null,force:null,mass:null,pinned:null,springCount:null,springLength:null,degree:null,add:null,removeRows:null,define:null,has:null,get:null,remove:null,names:null,sizeOf:null,copyTo:null,lockBuiltIns:null,reserve:null,onResize:null,typeOf:null,versionClock:0,writes:null,columnsVersion:0,changed:null};return n(i),r(e).forEach(function(e){i.define(e[0],e[1],e[2],e[3])}),i.lockBuiltIns(),t&&i.reserve(t),i}function a(e){var t={D:e,n:1};return r(e).forEach(function(e){var n=new e[1](e[2]);e[3]&&n.fill(e[3]),t[e[0]]=n}),t}function o(e,t,n,r){for(var i=e.D,a=0;a<i;++a)n.pos[r*i+a]=e.pos[t*i+a],n.velocity[r*i+a]=e.velocity[t*i+a],n.force[r*i+a]=e.force[t*i+a];n.mass[r]=e.mass[t],n.pinned[r]=e.pinned[t],n.springCount[r]=e.springCount[t],n.springLength[r]=e.springLength[t],n.degree[r]=e.degree[t]}}}),Ot=Q({"lib/codeGenerators/generateCreateBody.js"(e,t){var n=Tt(),r=wt(),i=Dt().createSingleBodyStore;t.exports=a,t.exports.generateCreateBodyFunctionBody=o,t.exports.getVectorCode=u,t.exports.getBodyCode=s;function a(e,t){let n=o(e,t),{Body:r}=Function(`createSingleBodyStore`,n)(i);return r}function o(e,t){return`
${u(e,t)}
${s(e,t)}
return {Body: Body, Vector: Vector};
`}function s(e,t){let i=n(e),a=i(`{var}`,{join:`, `}),o=[];for(let t=0;t<e;++t)o.push(t);let s=(e,t)=>o.map(e).join(t===void 0?`
`:t);return`
${l(`PositionView`,`pos`,e,t)}
${l(`ForceView`,`force`,e,t)}
${l(`VelocityView`,`velocity`,e,t)}

function Body(${a}, store, index) {
  if (store === undefined) {
    // Not in a simulator yet: keep the numbers in a store of its own
    store = createSingleBodyStore(${e});
    index = 0;
    if (typeof ${r(0)} === 'object') {
      let v = ${r(0)};
      ${i(`if (!Number.isFinite(v.{var})) throw new Error("Expected value is not a finite number at Vector constructor ({var})");`,{indent:6})}
      ${s(e=>`store.pos[${e}] = v.${r(e)};`,`
      `)}
    } else {
      ${s(e=>`store.pos[${e}] = typeof ${r(e)} === "number" ? ${r(e)} : 0;`,`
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
      ${c(`this`,`mass`)}
    },
    enumerable: true
  },
  isPinned: {
    get: function () { return this.store.pinned[this.index] === 1; },
    set: function (value) {
      this.store.pinned[this.index] = value ? 1 : 0;
      ${c(`this`,`pinned`)}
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
  ${s(e=>`force[offset${e?` + `+e:``}] = 0;`,` `)}
  this.store.springCount[this.index] = 0;
  this.store.springLength[this.index] = 0;
};

Body.prototype.setPosition = function (${a}) {
  var pos = this.store.pos, offset = this.index * ${e};
  ${s(e=>`pos[offset${e?` + `+e:``}] = ${r(e)} || 0;`,`
  `)}
  ${c(`this`,`pos`)}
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
Body.prototype[Symbol.for('nodejs.util.inspect.custom')] = Body.prototype.toJSON;`}function c(e,t){return`var writes = ${e}.writes; if (writes !== null) { writes.${t} = true; writes.any = true; }`}function l(e,t,n,i){let a=[];for(let e=0;e<n;++e)a.push(e);let o=e=>`this.offset${e?` + `+e:``}`,s=e=>i?`if (!Number.isFinite(value)) throw new Error('Cannot set non-numbers to ${e}'); `:``,l=t===`force`?``:` `+c(`this`,t);return`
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
    set: function (value) { ${s(r(e))}this.array[${o(e)}] = value;${l} },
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
${e}.prototype[Symbol.for('nodejs.util.inspect.custom')] = ${e}.prototype.toJSON;`}function u(e,t){let r=n(e),i=``;return t&&(i=`${r(`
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
  };`}}}),kt=Q({"lib/codeGenerators/generateQuadTree.js"(e,t){var n=Tt(),r=wt();t.exports=i,t.exports.generateQuadTreeFunctionBody=a,t.exports.getInsertStackCode=f,t.exports.getQuadNodeCode=d,t.exports.isSamePosition=c,t.exports.getChildBodyCode=u,t.exports.setChildBodyCode=l;function i(e,t,n){let r=a(e,t,n);return Function(r)()}function a(e,t,i){let a=n(e),p=2**e,m=[];for(let t=0;t<e;++t)m.push(t);let h=(e,t)=>m.map(e).join(t===void 0?`
`:t),g=Array.isArray(t)&&t.length>1?s(e,t,i):o(t);g.count===1&&(t=g.laws[0]);let _=t&&!t.isDefault,v=_&&t.hasRange,y=(n,r)=>g.count>1?g.push(n===`node.mass`,r):_?`${t.emit(e,`r`,`k1`)}
${r}v = gravity * ${n} * sourceMass * k1;`:`v = gravity * ${n} * sourceMass / (r * r * r);`;return`
${f()}
${d(e,g)}
${c(e)}
${u(e)}
${l(e)}

/**
 * Barnes-Hut tree over a body store (see createBodyStore.js). Bodies are body indexes.
 */
function createQuadTree(options, random, law) {
  options = options || {};
${g.count>1?g.lawValues():`  // Values of the law's parameters, refreshed by the simulator every step:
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
  var pos, mass, sensitivity, force${g.columns()};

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
${S(`      node.`)}
      node.body = -1;
      node.mass = ${a(`node.mass_{var} = `,{join:``})}${g.resetNode()}0;
      ${a(`node.min_{var} = node.max_{var} = `,{join:``})}0;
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
    ${a(`var d{var};`,{indent:4})}
    var r; 
    ${a(`var f{var} = 0;`,{indent:4})}
    var queueLength = 1;
    var shiftIdx = 0;
    var pushIdx = 1;
    var sourceOffset = sourceBody * ${e};
    ${h(e=>`var s${r(e)} = pos[sourceOffset${e?` + `+e:``}];`,`
    `)}
    var sourceMass = sensitivity[sourceBody];${g.sources(`    `)}
    ${g.count>1?g.prologue(`    `):_?`var k1; `+t.prologue(`lawValues`):``}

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
        ${h(e=>`d${r(e)} = pos[bodyOffset${e?` + `+e:``}] - s${r(e)};`,`
        `)}
        r = Math.sqrt(${a(`d{var} * d{var}`,{join:` + `})});

        if (r === 0) {
          // Poor man's protection against zero distance.
          ${a(`d{var} = (random.nextDouble() - 0.5) / 50;`,{indent:10})}
          r = Math.sqrt(${a(`d{var} * d{var}`,{join:` + `})});
        }

        ${v&&g.count===1?`if (r > lawRange) continue;`:``}
        // This is standard gravitation force calculation but we divide
        // by r^3 to save two operations when normalizing force vector.
        ${y(`mass[body]`,`        `)}
        ${a(`f{var} += v * d{var};`,{indent:8})}
      } else if (differentBody) {
        // Otherwise, calculate the ratio s / r,  where s is the width of the region
        // represented by the internal node, and r is the distance between the body
        // and the node's center-of-mass
        ${(e=>g.count>1?g.skipCell(e):g.anyRange?`var boxDistance2 = 0, edge;
${e}${h(e=>`edge = node.min_${r(e)} - s${r(e)}; if (edge > 0) boxDistance2 += edge * edge; else { edge = s${r(e)} - node.max_${r(e)}; if (edge > 0) boxDistance2 += edge * edge; }`,`
`+e)}
${e}if (boxDistance2 > lawRange2) continue;
${e}`:``)(`        `)}${g.count>1?g.openCell(`        `):`${a(`d{var} = node.mass_{var} / node.mass - s{var};`,{indent:8})}
        r = Math.sqrt(${a(`d{var} * d{var}`,{join:` + `})});

        if (r === 0) {
          // Sorry about code duplication. I don't want to create many functions
          // right away. Just want to see performance first.
          ${a(`d{var} = (random.nextDouble() - 0.5) / 50;`,{indent:10})}
          r = Math.sqrt(${a(`d{var} * d{var}`,{join:` + `})});
        }
        // If s / r < \u03B8, treat this internal node as a single body, and calculate the
        // force it exerts on sourceBody, and add this amount to sourceBody's net force.
        if ((node.max_${r(0)} - node.min_${r(0)}) / r < theta) {`}
          // in the if statement above we consider node's width only
          // because the region was made into square during tree creation.
          // Thus there is no difference between using width or height.
          ${y(`node.mass`,`          `)}
          ${a(`f{var} += v * d{var};`,{indent:10})}
        } else {
          // Otherwise, run the procedure recursively on each of the current node's children.

          // I intentionally unfolded this loop, to save several CPU cycles.
${x()}
        }
      }
    }

    ${h(e=>`force[sourceOffset${e?` + `+e:``}] += f${r(e)};`,`
    `)}
  }

${g.count>1?g.insertBodies():`  // \`charge\` is the column of charges (masses by default), \`bodySensitivity\` how strongly
  // bodies feel the push (the charges by default). Bodies without charge push nobody, so they
  // are left out of the tree.
  function insertBodies(store, charge, bodySensitivity) {
    pos = store.pos;
    mass = charge || store.mass;
    sensitivity = bodySensitivity || mass;`}
    force = store.force;
    ${a(`var {var}min = Number.MAX_VALUE;`,{indent:4})}
    ${a(`var {var}max = -Number.MAX_VALUE;`,{indent:4})}
    var i = store.n;

    // To reduce quad tree depth we are looking for exact bounding box of all particles.
    while (i--) {
      if (${g.noCharge(`i`)}) continue;
      var offset = i * ${e};
      ${h(e=>`var ${r(e)} = pos[offset${e?` + `+e:``}];`,`
      `)}
      ${a(`if ({var} < {var}min) {var}min = {var};`,{indent:6})}
      ${a(`if ({var} > {var}max) {var}max = {var};`,{indent:6})}
    }

    // Makes the bounds square.
    var maxSideLength = -Infinity;
    ${a(`if ({var}max - {var}min > maxSideLength) maxSideLength = {var}max - {var}min ;`,{indent:4})}

    currentInCache = 0;
    root = newNode();
    ${a(`root.min_{var} = {var}min;`,{indent:4})}
    ${a(`root.max_{var} = {var}min + maxSideLength;`,{indent:4})}

    i = store.n;
    var rootTaken = false;
    while (i--) {
      if (${g.noCharge(`i`)}) continue;
      if (rootTaken) {
        insert(i, root);
      } else {
        root.body = i;
        rootTaken = true;
      }
    }${g.centres(`    `)}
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
        ${h(e=>`var ${r(e)} = pos[bodyOffset${e?` + `+e:``}];`,`
        `)}
        var bodyMass = mass[body];
        node.mass += bodyMass;
        ${a(`node.mass_{var} += bodyMass * {var};`,{indent:8})}${g.addToNode(`        `)}

        // Recursively insert the body in the appropriate quadrant.
        // But first find the appropriate quadrant.
        var quadIdx = 0; // Assume we are in the 0's quad.
        ${a(`var min_{var} = node.min_{var};`,{indent:8})}
        ${a(`var max_{var} = (min_{var} + node.max_{var}) / 2;`,{indent:8})}

${b(8)}

        var child = getChild(node, quadIdx);

        if (!child) {
          // The node is internal but this quadrant is not taken. Add
          // subnode to it.
          child = newNode();
          ${a(`child.min_{var} = min_{var};`,{indent:10})}
          ${a(`child.max_{var} = max_{var};`,{indent:10})}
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
            ${a(`var d{var} = (node.max_{var} - node.min_{var}) * offset;`,{indent:12})}

            ${h(t=>`pos[oldBody * ${e}${t?` + `+t:``}] = node.min_${r(t)} + d${r(t)};`,`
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

`;function b(t){let n=[],i=Array(t+1).join(` `);for(let t=0;t<e;++t)n.push(i+`if (${r(t)} > max_${r(t)}) {`),n.push(i+`  quadIdx = quadIdx + ${2**t};`),n.push(i+`  min_${r(t)} = max_${r(t)};`),n.push(i+`  max_${r(t)} = node.max_${r(t)};`),n.push(i+`}`);return n.join(`
`)}function x(){let e=Array(11).join(` `),t=[];for(let n=0;n<p;++n)t.push(e+`if (node.quad${n}) {`),t.push(e+`  queue[pushIdx] = node.quad${n};`),t.push(e+`  queueLength += 1;`),t.push(e+`  pushIdx += 1;`),t.push(e+`}`);return t.join(`
`)}function S(e){let t=[];for(let n=0;n<p;++n)t.push(`${e}quad${n} = null;`);return t.join(`
`)}}function o(e){let t=Array.isArray(e)?e:[e],n=()=>``;return{count:1,laws:t,anyRange:!!t[0]&&!t[0].isDefault&&!!t[0].hasRange,columns:n,resetNode:n,nodeFields:n,sources:n,centres:n,addToNode:n,noCharge:e=>`mass[${e}] === 0`}}function s(e,t,i){let a=n(e),o=Array.isArray(t)?t:[t],s=o.length,c=i&&i.centroid;(Array.isArray(c)?c:[c]).forEach(e=>{if(s>1&&e!==void 0&&e!==`own`&&e!==`shared`)throw Error(`Unknown centroid: `+e+". Expected `own` or `shared`")});let l=e=>e>0&&(Array.isArray(c)?c[e]:c)===`shared`,u=e=>!!o[e]&&!o[e].isDefault,d=e=>u(e)&&o[e].hasRange,f=[];for(let e=1;e<s;++e)f.push(e);let p=[0].concat(f),m=f.filter(e=>!l(e)),h=[];p.forEach(e=>{let t=h.find(t=>u(e)?t.law===o[e]:!t.custom);t||h.push(t={law:o[e],custom:u(e),first:e,charges:[]}),t.charges.push(e)});let g=e=>e?`charge`+e:`mass`,_=e=>e?`sourceMass`+e:`sourceMass`,v=e=>e?`node.charge`+e:`node.mass`,y=e=>e?`k1c`+e:`k1`,b=e=>h.find(t=>t.charges.indexOf(e)>=0).first,x=(e,t)=>b(t)?e.replace(/\blaw(?=_|H\d|Range|Values|Functions)/g,`law`+b(t)):e;return{count:s,laws:o,anyRange:p.some(d),lawValues:function(){let e=h.filter(e=>e.custom).map(e=>x(`  var lawValues = law[${e.first}].values, lawFunctions = law[${e.first}].functions;`,e.first));return e.length&&e.unshift(`  // Values of the laws' parameters (a law per charge), refreshed by the simulator every step:`),e.join(`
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
${e}// If s / r < \u03B8, treat this internal node as a single body, and calculate the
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
`+t)}};function S(e){return(p.some(e=>!d(e))?`(boxDistance2 < 0 ? (boxDistance2 = boxDistance(node, ${a(`s{var}`,{join:`, `})})) : boxDistance2)`:`boxDistance2`)+` <= ${x(`lawRange2`,e)}`}function C(t,n){return x(o[t].emit(e,n,y(t)),t)}function w(e,t,n){let r=e=>e.charges.map(e=>`${t(e)} * ${_(e)}`).join(` + `),i=e.filter(e=>!e.custom),a=e.filter(e=>e.custom);if(a.length===0)return[`v = gravity * (${r(i[0])}) / (r * r * r);`];let o=[i.length?`v = (${r(i[0])}) / (r * r * r);`:`v = 0;`];return a.forEach(e=>{let t=`weight`+e.first,i=[`${t} !== 0`];d(e.first)&&i.push(n(e.first)),o.push(`${t} = ${r(e)};`,`if (${i.join(` && `)}) {`,`  `+C(e.first,`r`),`  v += ${t} * ${y(e.first)};`,`}`)}),o.push(`v *= gravity;`),o}function T(t){let n=[`${_(t)} !== 0`,`${v(t)} !== 0`];d(t)&&n.push(S(t));let i=[`if (${n.join(` && `)}) {`];i.push(`  if (${a(`${v(t)}_{var} === node.mass_{var}`,{join:` && `})}) {`),i.push(`    ${a(`e{var} = d{var}; `,{join:``})}er = r;`),i.push(`  } else {`);for(let n=0;n<e;++n){let e=r(n);i.push(`    e${e} = ${v(t)}_${e} - s${e};`)}return i.push(`    er = Math.sqrt(${a(`e{var} * e{var}`,{join:` + `})});`),i.push(`    // On the source: push along the cell's centre instead`),i.push(`    if (er === 0) { ${a(`e{var} = d{var}; `,{join:``})}er = r; }`),i.push(`  }`),u(t)?i.push(`  `+C(t,`er`),`  v = gravity * ${v(t)} * ${_(t)} * ${y(t)};`):i.push(`  v = gravity * ${v(t)} * ${_(t)} / (er * er * er);`),i.push(`  ${a(`f{var} += v * e{var};`,{join:` `})}`),i.push(`}`),i}}function c(e){let t=n(e),i=[];for(let t=0;t<e;++t)i.push(t);return`
  function isSamePosition(pos, body1, body2) {
    var offset1 = body1 * ${e}, offset2 = body2 * ${e};
    ${i.map(e=>`var d${r(e)} = Math.abs(pos[offset1${e?` + `+e:``}] - pos[offset2${e?` + `+e:``}]);`).join(`
    `)}
  
    return ${t(`d{var} < 1e-8`,{join:` && `})};
  }  
`}function l(e){var t=2**e;return`
function setChild(node, idx, child) {
  ${n()}
}`;function n(){let e=[];for(let n=0;n<t;++n){let t=n===0?`  `:`  else `;e.push(`${t}if (idx === ${n}) node.quad${n} = child;`)}return e.join(`
`)}}function u(e){return`function getChild(node, idx) {
${t()}
  return null;
}`;function t(){let t=[],n=2**e;for(let e=0;e<n;++e)t.push(`  if (idx === ${e}) return node.quad${e};`);return t.join(`
`)}}function d(e,t){let r=n(e),i=2**e;return`
function QuadNode() {
  // index of the body stored inside this node, or -1. In quad tree only leaf nodes
  // (by construction) contain bodies:
  this.body = -1;

  // Child nodes are stored in quads. Each quad is presented by number:
  // 0 | 1
  // -----
  // 2 | 3
${a(`  this.`)}

  // Total mass of current node
  this.mass = 0;

  // Center of mass coordinates
  ${r(`this.mass_{var} = 0;`,{indent:2})}${t?t.nodeFields(`  `):``}

  // bounding box coordinates
  ${r(`this.min_{var} = 0;`,{indent:2})}
  ${r(`this.max_{var} = 0;`,{indent:2})}
}
`;function a(e){let t=[];for(let n=0;n<i;++n)t.push(`${e}quad${n} = null;`);return t.join(`
`)}}function f(){return`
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
`}}}),At=Q({"lib/codeGenerators/generateBounds.js"(e,t){t.exports=r,t.exports.generateFunctionBody=i;var n=Tt();function r(e){let t=i(e);return Function(`store`,`settings`,`random`,t)}function i(e){let t=n(e);return`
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
`}}}),jt=Q({"lib/codeGenerators/generateCreateDragForce.js"(e,t){var n=Tt();t.exports=r,t.exports.generateCreateDragForceFunctionBody=i;function r(e){let t=i(e);return Function(`options`,t)}function i(e){return`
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
`}}}),Mt=Q({"lib/codeGenerators/generateCreateSpringForce.js"(e,t){var n=Tt();t.exports=r,t.exports.generateCreateSpringForceFunctionBody=i;function r(e){let t=i(e);return Function(`options`,`random`,t)}function i(e){let t=n(e),r=(e,n)=>`var d = r - length;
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
`}}}),Nt=Q({"lib/codeGenerators/generateIntegrator.js"(e,t){var n=Tt();t.exports=r,t.exports.generateIntegratorFunctionBody=i,t.exports.inertiaColumn=a;function r(e,t){let n=i(e,t);return Function(`store`,`timeStep`,`adaptiveTimeStepWeight`,`maxVelocity`,n)}function i(e,t){let r=n(e);return`
  var length = store.n;
  if (length === 0) return 0;
  var pos = store.pos, velocity = store.velocity, force = store.force, mass = ${a(t)};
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
`}function a(e){return!e||e===`mass`?`store.mass`:`store[`+JSON.stringify(e)+`]`}}}),Pt=Q({"lib/codeGenerators/generateClearForces.js"(e,t){var n=Tt();t.exports=r,t.exports.generateClearForcesFunctionBody=i;function r(e){let t=i(e);return Function(`store`,t)}function i(e){return`
  var force = store.force, pinned = store.pinned;
  var springCount = store.springCount, springLength = store.springLength;
  for (var i = 0, n = store.n; i < n; ++i) {
    if (pinned[i]) continue;
    var offset = i * ${e};
    ${n(e)(`force[offset{+k}] = 0;`,{join:` `})}
    springCount[i] = 0;
    springLength[i] = 0;
  }
`}}}),Ft=Q({"lib/createSpringStore.js"(e,t){t.exports=r;var n=Et();function r(e){var t={n:0,capacity:0,from:null,to:null,length:null,coefficient:null,add:null,removeRows:null,define:null,has:null,get:null,remove:null,names:null,sizeOf:null,copyTo:null,lockBuiltIns:null,reserve:null,onResize:null,typeOf:null,versionClock:0,writes:null,columnsVersion:0,changed:null};return n(t),t.define(`from`,Int32Array,1),t.define(`to`,Int32Array,1),t.define(`length`,Float64Array,1,-1),t.define(`coefficient`,Float64Array,1,-1),t.lockBuiltIns(),e&&t.reserve(e),t}}}),It=Q({"lib/formula.js"(e,t){t.exports.parse=_,t.exports.parseProgram=v,t.exports.children=b,t.exports.compile=w,t.exports.createTable=C,t.exports.numberLiteral=S,t.exports.isCondition=x;var n={exp:r(`all`,`Math.exp`,function(e,t,n){return n+` * `+t[0].d}),log:r(`x > 0`,`Math.log`,function(e,t){return t[0].d+` / `+t[0].v}),sqrt:r(`x >= 0`,`Math.sqrt`,function(e,t,n){return t[0].d+` / (`+e.number(2)+` * `+n+`)`}),abs:r(`all`,`Math.abs`,function(e,t){return e.choose(t[0].v+` < `+e.number(0),`-`+t[0].d,t[0].d)}),sign:r(`all`,`Math.sign`,null),floor:r(`all`,`Math.floor`,null),ceil:r(`all`,`Math.ceil`,null),tanh:r(`all`,`Math.tanh`,function(e,t,n){return`(`+e.number(1)+` - `+n+` * `+n+`) * `+t[0].d}),sin:r(`all`,`Math.sin`,function(e,t){return e.call(`cos`,[t[0].v])+` * `+t[0].d}),cos:r(`all`,`Math.cos`,function(e,t){return`-`+e.call(`sin`,[t[0].v])+` * `+t[0].d}),min:i(`min`,` <= `),max:i(`max`,` >= `),pow:{args:[`num`,`num`],result:`num`,domain:`x > 0, or y a whole number`,derivative:null,js:`Math.pow`},select:{args:[`bool`,`any`,`any`],result:`arg`,domain:`all`,derivative:null,js:null},dot:{args:[`vec`,`vec`],result:`num`,domain:`all`,derivative:null,js:null},length:{args:[`vec`],result:`num`,domain:`all`,derivative:null,js:null},axis:{args:[`const`],result:`vec`,domain:`0 <= k < D, whole`,derivative:null,js:null}};function r(e,t,n){return{args:[`num`],result:`num`,domain:e,derivative:n,js:t}}function i(e,t){return{args:[`num`,`num`],result:`num`,domain:`all`,js:`Math.`+e,derivative:function(e,n){return e.choose(n[0].v+t+n[1].v,n[0].d===null?e.number(0):n[0].d,n[1].d===null?e.number(0):n[1].d)}}}var a={};Object.keys(n).forEach(function(e){a[e]=n[e].args.length});var o={name:`js`,number:S,call:function(e,t){return n[e].js+`(`+t.join(`, `)+`)`},choose:function(e,t,n){return`(`+e+` ? `+t+` : `+n+`)`},operator:function(e){return e===`==`?`===`:e===`!=`?`!==`:e},declare:function(e,t){return`var `+e+` = `+t+`;`},result:function(e,t){return e+` = `+t+`;`},assign:function(e,t,n){return e+` `+t+` `+n+`;`},local:function(e){return`$v_`+e},temp:function(e){return`$t`+e}};t.exports.BUILTINS=n,t.exports.JS=o;var s=typeof Symbol==`function`?Symbol.for(`ngraph.forcelayout.settings`):`$settings`;function c(e){var t=e.settings;return t[s]||t}var l={n:function(e){return e.store.n},step:function(e){return e.iteration()},dt:function(e){return c(e).timeStep},unit:function(e){return e.unit()},springLength:u(`springLength`),springCoefficient:u(`springCoefficient`),gravity:u(`gravity`),dragCoefficient:u(`dragCoefficient`),theta:u(`theta`),timeStep:u(`timeStep`),maxVelocity:u(`maxVelocity`)};t.exports.FUNCTIONS=a,t.exports.BUILT_IN_VALUES=l,t.exports.SETTINGS=s,t.exports.liveSettings=c;function u(e){return function(t){return c(t)[e]}}var d={"<":!0,"<=":!0,">":!0,">=":!0,"==":!0,"!=":!0},f={"=":!0,"+=":!0,"-=":!0,"*=":!0,"/=":!0},p=/(\d+\.?\d*(?:[eE][+-]?\d+)?|\.\d+(?:[eE][+-]?\d+)?)|([A-Za-z_]\w*)|(\*\*|===|!==|<=|>=|==|!=|&&|\|\||\+=|-=|\*=|\/=|[-+*/^(),;?:[\]<>!=])/y,m=/(?:\s+|\/\/[^\n]*)*/y;function h(e){for(var t=[],n=0;m.lastIndex=n,m.exec(e),n=m.lastIndex,!(n>=e.length);){p.lastIndex=n;var r=p.exec(e);if(!r)throw Error(`Cannot read formula at "`+e.slice(n)+`"`);r[1]===void 0?r[2]===void 0?t.push({type:`op`,value:g[r[3]]||r[3]}):t.push({type:`id`,value:r[2]}):t.push({type:`num`,value:Number(r[1])}),n=p.lastIndex}return t}var g={"**":`^`,"===":`==`,"!==":`!=`};function _(e){var t=v(e);if(t.length!==1||t[0].target!==null)throw Error(`Expected one expression: `+e);return t[0].expr}function v(e){if(typeof e!=`string`)throw Error(`A formula should be a string`);for(var t=h(e),n=0,r=[];n<t.length;)if(o(`;`))n++;else{var i,a=t[n+1];t[n].type===`id`&&a&&a.type===`op`&&f[a.value]?(i={target:t[n].value,op:a.value,expr:null},n+=2,i.expr=l()):i={target:null,op:null,expr:l()},r.push(i),n<t.length&&c(`;`)}if(r.length===0)throw Error(`Formula is empty`);return r;function o(e){return n<t.length&&t[n].type===`op`&&t[n].value===e}function s(){return n<t.length&&t[n].type===`op`?t[n].value:null}function c(r){if(!o(r)){var i=n<t.length?`"`+t[n].value+`"`:`the end`;throw Error(`Expected "`+r+`" but found `+i+` in formula `+e)}n++}function l(){var e=u();if(!o(`?`))return e;n++;var t=l();return c(`:`),{type:`call`,name:`select`,args:[e,t,l()]}}function u(){for(var e=p();o(`||`);)n++,e={type:`bin`,op:`||`,a:e,b:p()};return e}function p(){for(var e=m();o(`&&`);)n++,e={type:`bin`,op:`&&`,a:e,b:m()};return e}function m(){var r=g();if(d[s()]&&(r={type:`bin`,op:t[n++].value,a:r,b:g()},d[s()]))throw Error(`Comparisons cannot be chained (use &&) in formula `+e);return r}function g(){for(var e=_();o(`+`)||o(`-`);)e={type:`bin`,op:t[n++].value,a:e,b:_()};return e}function _(){for(var e=v();o(`*`)||o(`/`);)e={type:`bin`,op:t[n++].value,a:e,b:v()};return e}function v(){return o(`-`)?(n++,{type:`neg`,a:v()}):o(`+`)?(n++,v()):o(`!`)?(n++,{type:`not`,a:v()}):b()}function b(){var e=x();return o(`^`)?(n++,{type:`bin`,op:`^`,a:e,b:v()}):e}function x(){var r=t[n++];if(!r)throw Error(`Formula ends too early: `+e);if(r.type===`num`)return{type:`num`,value:r.value};if(r.type===`id`){if(o(`(`)){n++;var i=[];if(!o(`)`))for(i.push(l());o(`,`);)n++,i.push(l());return c(`)`),y({type:`call`,name:r.value,args:i})}if(o(`[`)){n++;var a=l();return c(`]`),{type:`index`,name:r.value,a}}return{type:`var`,name:r.value}}if(r.value===`(`){var s=l();return c(`)`),s}throw Error(`Unexpected "`+r.value+`" in formula `+e)}}function y(e){var t=e.args;return e.name===`round`&&t.length===1?{type:`call`,name:`floor`,args:[{type:`bin`,op:`+`,a:t[0],b:{type:`num`,value:.5}}]}:e.name===`clamp`&&t.length===3?{type:`call`,name:`min`,args:[{type:`call`,name:`max`,args:[t[0],t[1]]},t[2]]}:e}function b(e){if(e.args)return e.args;var t=[];return e.a&&t.push(e.a),e.b&&t.push(e.b),t}function x(e){return e.type===`not`||e.type===`bin`&&(d[e.op]||e.op===`&&`||e.op===`||`)===!0}function S(e){var t=String(e);return e<0?`(`+t+`)`:t}function C(e,t){if(!t||!(t.values&&t.values.length>=2))throw Error(`Table `+e+` needs at least two values`);if(!(Number.isFinite(t.from)&&Number.isFinite(t.to)&&t.to>t.from))throw Error(`Table `+e+" needs finite `from` < `to`");var n=Float64Array.from(t.values),r=n.length-1,i=t.from,a=r/(t.to-t.from);return{from:i,to:t.to,values:n,value:function(e){var t=(e-i)*a;if(!(t>0))return n[0];if(t>=r)return n[r];var o=t|0;return n[o]+(n[o+1]-n[o])*(t-o)},derivative:function(e){var t=(e-i)*a;if(!(t>0)||t>=r)return 0;var o=t|0;return(n[o+1]-n[o])*a}}}function w(e,t,n){n||=o;var r=v(e),i=t.D,s=[],c=Object.create(null),l=0,u=null;return r.forEach(function(i,a){if(i.target===null){if(a!==r.length-1)throw Error(`Only the last statement of a formula can be a bare expression: `+e);u=t.condition?{type:`bool`,code:_(i.expr)}:g(i.expr,!0)}else{var o=i.target,l=i.op,d=C(i.expr),h=c[o];if(d.type===`bool`&&(l!==`=`||h||t.name(o,!0)))throw Error(`A condition is used as a number in formula `+e+` (use select(condition, 1, 0) to count it)`);if(h)d=p(h,l,d),m(h,d,o),f(h.codes||[h.code],l,d);else{var v=t.name(o,!0);if(v){if(!v.write)throw Error(o+` cannot be assigned in formula `+e);if(v.ops&&v.ops.indexOf(l)<0)throw Error(o+` can only be changed with `+v.ops.join(` or `)+` in formula `+e);d=p(v,l,d),m(v,d,o),v.write(l,d).forEach(function(e){s.push(e)})}else{if(l!==`=`)throw Error(o+` is used with `+l+` before it has a value, in formula `+e);if(o===`D`||o===`pi`)throw Error(o+` cannot be assigned in formula `+e);h={type:d.type,reads:0},d.type===`vec`?h.codes=d.codes.map(function(e,t){var r=n.local(o)+`_`+t;return s.push(n.declare(r,e,`local`)),r}):(h.code=n.local(o),s.push(n.declare(h.code,d.code,`local`))),c[o]=h}}}}),Object.keys(c).forEach(function(t){if(c[t].reads===0)throw Error(t+` is computed but never used in formula `+e)}),{lines:s,result:u};function f(e,t,r){var i=r.codes||[r.code];e.forEach(function(e,r){s.push(n.assign(e,t,i[r]))})}function p(e,t,n){if(e.type!==`vec`||n.type!==`num`||t!==`*=`&&t!==`/=`)return n;var r=h(n.code);return x(function(){return r})}function m(t,n,r){if(t.type!==n.type)throw Error(r+` is a `+T(t.type)+` but gets a `+T(n.type)+` in formula `+e)}function h(e){if(/^[\w$]+$/.test(e)||/^\(-?[\d.e+-]+\)$/.test(e))return e;var t=n.temp(l++);return s.push(n.declare(t,e,`temp`)),t}function g(t,n){var r=C(t);if(r.type===`bool`)throw Error(`A condition is used as a number in formula `+e+` (use select(condition, 1, 0) to count it)`);if(!n&&r.type===`vec`)throw Error(`A vector is used as a number in formula `+e);return r}function _(t){var n=C(t);if(n.type!==`bool`)throw Error(`Expected a condition (such as a < b) in formula `+e);return n.code}function y(e){return{type:`num`,code:e}}function b(e){return{type:`vec`,codes:e}}function x(e){for(var t=[],n=0;n<i;++n)t.push(e(n));return b(t)}function S(e){return e.type===`vec`?b(e.codes.map(h)):y(h(e.code))}function C(e){switch(e.type){case`num`:return y(n.number(e.value));case`var`:return w(e.name);case`index`:return E(e);case`neg`:var t=g(e.a,!0);return t.type===`vec`?b(t.codes.map(function(e){return`(-`+e+`)`})):y(`(-`+t.code+`)`);case`not`:return{type:`bool`,code:`!`+_(e.a)};case`bin`:return D(e);case`call`:return k(e)}throw Error(`Unknown formula node `+e.type)}function w(r){var a=c[r];if(a)return a.reads+=1,a.type===`bool`?{type:`bool`,code:a.code}:a.type===`vec`?b(a.codes):y(a.code);if(r===`D`)return y(n.number(i));if(r===`pi`)return y(n.number(Math.PI));var o=t.name(r);if(!o||o.call||o.index)throw Error((o?r+` cannot be read as a value`:`Unknown name `+r)+` in formula `+e);return o.type===`vec`?b(o.codes):y(o.code)}function E(n){var r=t.name(n.name);if(!r||!r.index)throw Error(n.name+` cannot be indexed in formula `+e);return r.index(h(g(n.a).code))}function D(t){var r=t.op;if(r===`&&`||r===`||`)return{type:`bool`,code:`(`+_(t.a)+` `+n.operator(r)+` `+_(t.b)+`)`};if(d[r])return{type:`bool`,code:`(`+g(t.a).code+` `+n.operator(r)+` `+g(t.b).code+`)`};if(r===`^`)return O(g(t.a),t.b);var i=g(t.a,!0),a=g(t.b,!0);if(r===`+`||r===`-`){if(i.type!==a.type)throw Error(`Cannot `+(r===`+`?`add`:`subtract`)+` a vector and a number in formula `+e);return i.type===`vec`?x(function(e){return`(`+i.codes[e]+` `+r+` `+a.codes[e]+`)`}):y(`(`+i.code+` `+r+` `+a.code+`)`)}if(i.type===`vec`&&a.type===`vec`)throw Error(`Vectors cannot be multiplied or divided (use dot()) in formula `+e);if(i.type===`vec`||a.type===`vec`){if(r===`/`&&a.type===`vec`)throw Error(`Cannot divide by a vector in formula `+e);var o=i.type===`vec`?i:a,s=h(i.type===`vec`?a.code:i.code);return x(function(e){return`(`+o.codes[e]+` `+r+` `+s+`)`})}return y(`(`+i.code+` `+r+` `+a.code+`)`)}function O(e,t){var r=t.type===`num`?t.value:t.type===`neg`&&t.a.type===`num`?-t.a.value:NaN;if(Number.isInteger(r)&&r>=-4&&r<=4){if(r===0)return y(n.number(1));for(var i=h(e.code),a=[],o=0;o<Math.abs(r);++o)a.push(i);return y(r>0?`(`+a.join(` * `)+`)`:`(`+n.number(1)+` / (`+a.join(` * `)+`))`)}return y(n.call(`pow`,[e.code,g(t).code]))}function k(r){var o=r.name,s=r.args,c=a[o];if(c===void 0){var l=t.name(o);if(!l||!l.call)throw Error(`Unknown function `+o+` in formula `+e);if(s.length!==1)throw Error(o+`() expects 1 argument in formula `+e);return y(l.call([g(s[0]).code]))}if(s.length!==c)throw Error(o+`() expects `+c+` argument(s) in formula `+e);if(o===`select`){var u=h(_(s[0])),d=g(s[1],!0),f=g(s[2],!0);if(d.type!==f.type)throw Error(`Both sides of a choice should be numbers, or both vectors, in formula `+e);return d.type===`vec`?x(function(e){return n.choose(u,d.codes[e],f.codes[e])}):y(n.choose(u,d.code,f.code))}if(o===`dot`||o===`length`){var p=S(g(s[0],!0)),m=o===`dot`?S(g(s[1],!0)):p;if(p.type!==`vec`||m.type!==`vec`)throw Error(o+`() expects vectors in formula `+e);var v=p.codes.map(function(e,t){return e+` * `+m.codes[t]}).join(` + `);return y(o===`dot`?`(`+v+`)`:n.call(`sqrt`,[v]))}if(o===`axis`){var b=A(s[0]);if(!(Number.isInteger(b)&&b>=0&&b<i))throw Error(`axis() takes a whole number from 0 to `+(i-1)+` in formula `+e);return x(function(e){return n.number(+(e===b))})}return y(n.call(o,s.map(function(e){return g(e).code})))}function A(e){if(e.type===`num`)return e.value;if(e.type===`var`&&e.name===`D`&&!c.D)return i;if(e.type===`neg`)return-A(e.a);if(e.type===`bin`&&(e.op===`+`||e.op===`-`)){var t=A(e.a),n=A(e.b);return e.op===`+`?t+n:t-n}return NaN}}function T(e){return e===`vec`?`vector`:`number`}}}),Lt=Q({"lib/parsedLaw.js"(e,t){var n=Rt().DEFAULT_KEY,r=null,i=null,a=null,o=null;t.exports=c,t.exports.parse=function(e){return s().parse(e)};function s(){return r||(r=It(),i=r.BUILT_IN_VALUES,a={},Object.keys(r.BUILTINS).forEach(function(e){var t=r.BUILTINS[e];t.result===`num`&&t.args.every(function(e){return e===`num`})&&(a[e]=t.args.length)}),o=r.JS,r)}function c(e){s();var t=e.params||{},a=Object.keys(t),c={r:!0,D:!0,pi:!0};a.forEach(function(e){if(!/^[A-Za-z_]\w*$/.test(e)||c[e])throw Error(`Bad law parameter name: `+e);c[e]=!0});var y=Object.keys(e.tables||{}),b=m(e.functions||{},e.tables||{}),x=p(e.force,c);if(h(x,c,b)!==`num`)throw Error(`A law should give a number, not a condition: `+e.force);var S=typeof e.range==`string`?p(e.range,c):null;if(S){if(h(S,c,b)!==`num`)throw Error(`Law range should be a number: `+e.range);if(g(S,`r`))throw Error(`Law range cannot depend on r`)}var w=[];[x,S].forEach(function(e){e&&_(e,function(e){!c[e]&&i[e]&&w.indexOf(e)<0&&w.push(e)})});var T=a.length;a=a.concat(w);var E=typeof e.range==`function`,D=typeof e.range==`number`,O=S!==null||E||D,k=!O&&a.length===0&&f(e.force)===n,A=[];l(x,A);var j=A.map(function(e){return e.key}),M={$range:1/0};a.concat(j).forEach(function(e){M[e]=0});var N=S?Function(`values`,`functions`,`D`,d(a,`values`)+`return `+v(S)+`;`):null,P=A.length&&!k?Function(`values`,`functions`,`D`,d(a,`values`)+A.map(function(e){return`values.`+e.key+` = `+e.code+`;`}).join(` `)):null,F={key:f(e.force)+`|`+a.join(`,`)+`|`+(O?`range`:``)+`|`+Object.keys(b).join(`,`),tableNames:y,isDefault:k,hasRange:O,paramNames:a,functions:b,values:M,spec:e,update:function(n){for(var o=0;o<a.length;++o){var s=a[o],c=o<T?t[s]:i[s];M[s]=typeof c==`function`?c(n):c}var l=r.liveSettings(n).dimensions;D?M.$range=e.range:E?M.$range=e.range(n):N&&(M.$range=N(M,b,l)),P&&P(M,b,l)},describe:function(){return{force:e.force,params:a.slice(0,T).map(function(e){var n=u(t[e]);return n.name=e,n}),builtIns:w.slice(),range:e.range===void 0?null:u(e.range),tables:y.map(function(t){var n=e.tables[t];return{name:t,from:n.from,to:n.to,values:Float64Array.from(n.values)}}),functions:Object.keys(e.functions||{}),isDefault:k,key:F.key}},prologue:function(e){return d(a,e)+A.map(function(t){return` var `+t.variable+` = `+e+`.`+t.key+`;`}).join(``)+(O?` var lawRange = `+e+`.$range, lawRange2 = lawRange * lawRange;`:``)},emit:function(e,t,n,r,i){return typeof e==`number`?C(x,e,t,n,r,o):C(x,t,n,r,i,e)}};return F}function l(e,t){var n=new Map;return i(e)||a(e),t;function i(e){if(n.has(e))return n.get(e);var t=b(e),r=t.map(i),s=e.type===`var`?e.name===`r`:r.some(Boolean);return s&&(t.forEach(function(e,t){r[t]||a(e)}),e.type===`bin`&&e.op===`/`&&!r[1]&&!e.reciprocal&&(e.reciprocal=o(`1 / `+v(e.b)))),n.set(e,s),s}function a(e){e.type===`num`||e.type===`var`||e.hoisted||(r.isCondition(e)?b(e).forEach(a):e.hoisted=o(v(e)))}function o(e){var n=t.length;return t.push({variable:`lawH`+n,key:`$h`+n,code:e}),`lawH`+n}}function u(e){return typeof e==`number`?{kind:`number`,value:e}:typeof e==`string`?{kind:`expression`,text:e}:{kind:`host`}}function d(e,t){return e.map(function(e){return`var law_`+e+` = `+t+`.`+e+`;`}).join(` `)}function f(e){return e.replace(/\s+/g,``)}function p(e,t){var n=r.parseProgram(e),a=Object.create(null),o=Object.create(null),s=null;if(n.forEach(function(r,o){if(r.target===null){if(o!==n.length-1)throw Error(`Only the last part of a law can be its expression: `+e);s=c(r.expr)}else{var l=r.target;if(r.op!==`=`)throw Error(`Law values are set with =, not `+r.op+`: `+e);if(a[l]||t[l]||i[l])throw Error(l+` already has a meaning in law `+e);a[l]=c(r.expr)}}),!s)throw Error(`A law should end with the expression of F(r): `+e);return Object.keys(a).forEach(function(t){if(!o[t])throw Error(t+` is computed but never used in law `+e)}),s;function c(e){if(e.type===`var`&&a[e.name])return o[e.name]=!0,a[e.name];var t={};return Object.keys(e).forEach(function(n){t[n]=e[n]}),e.args&&(t.args=e.args.map(c)),e.a&&(t.a=c(e.a)),e.b&&(t.b=c(e.b)),t}}function m(e,t){var n={};return Object.keys(e).forEach(function(t){n[t]=e[t]}),Object.keys(t).forEach(function(e){if(n[e])throw Error(e+` is both a function and a table`);var i=r.createTable(e,t[e]);n[e]={value:i.value,derivative:i.derivative}}),n}function h(e,t,n){switch(e.type){case`num`:return`num`;case`var`:if(!t[e.name]&&!i[e.name])throw Error(`Unknown name in law expression: `+e.name);return`num`;case`index`:throw Error(`Laws cannot read `+e.name+`[...]`);case`neg`:return c(e.a,`num`);case`not`:return c(e.a,`bool`),`bool`;case`bin`:return e.op===`&&`||e.op===`||`?(c(e.a,`bool`),c(e.b,`bool`),`bool`):(c(e.a,`num`),c(e.b,`num`),r.isCondition(e)?`bool`:`num`);case`call`:if(e.name===`select`){if(e.args.length!==3)throw Error(`select() expects 3 arguments`);return c(e.args[0],`bool`),c(e.args[1],`num`),c(e.args[2],`num`)}var o=a[e.name];if(o===void 0){if(r.FUNCTIONS[e.name])throw Error(`Laws work on numbers; `+e.name+`() is for vectors`);var s=n[e.name];if(!s||typeof s.value!=`function`)throw Error(`Unknown function in law expression: `+e.name);o=1}if(e.args.length!==o)throw Error(e.name+`() expects `+o+` argument(s)`);return e.args.forEach(function(e){c(e,`num`)}),`num`}throw Error(`Unknown law node `+e.type);function c(e,r){var i=h(e,t,n);if(i!==r)throw Error(r===`num`?`A condition is used as a number in a law (use select(condition, 1, 0))`:`Expected a condition (such as a < b) in a law`);return i}}function g(e,t){return e.type===`var`?e.name===t:b(e).some(function(e){return g(e,t)})}function _(e,t){e.type===`var`&&t(e.name),b(e).forEach(function(e){_(e,t)})}function v(e){switch(e.type){case`num`:return x(e.value);case`var`:return e.name===`pi`?x(Math.PI):e.name===`D`?`D`:`law_`+e.name;case`neg`:return`(-`+v(e.a)+`)`;case`not`:return`(!`+v(e.a)+`)`;case`bin`:return e.op===`^`?o.call(`pow`,[v(e.a),v(e.b)]):`(`+v(e.a)+` `+o.operator(e.op)+` `+v(e.b)+`)`;case`call`:var t=e.args.map(v);return e.name===`select`?o.choose(t[0],t[1],t[2]):a[e.name]?o.call(e.name,t):`functions.`+e.name+`.value(`+t.join(`, `)+`)`}}function y(e,t){switch(e.type){case`num`:return e.value;case`var`:return e.name===`D`?t:e.name===`pi`?Math.PI:NaN;case`neg`:return-y(e.a,t);case`bin`:var n=y(e.a,t),r=y(e.b,t);if(e.op===`+`)return n+r;if(e.op===`-`)return n-r;if(e.op===`*`)return n*r;if(e.op===`/`)return n/r;if(e.op===`^`)return n**+r}return NaN}function b(e){return r.children(e)}function x(e){var t=String(e);return e<0?`(`+t+`)`:t}function S(e,t){for(var n=[],r=``,i=e.length-1;i>=0;--i)(!t[i]||RegExp(`\\b`+t[i]+`\\b`).test(r))&&(n.unshift(e[i]),r+=` `+e[i]);return n}function C(e,t,n,i,o,s){var c=[],l=[],u=0,d=i+`_`,f=new Map,p=v(e,o!==void 0);if(p.dividend===void 0?h(s.result(i,p.v+` / `+n)):h(s.result(i,p.dividend+` / (`+p.divisor+` * `+n+`)`)),o!==void 0){var m=p.d===null?s.number(0):p.d;h(s.result(o,`(`+i+` - `+m+`) / (`+n+` * `+n+`)`))}return S(c,l).join(` `);function h(e,t){c.push(e),l.push(t||null)}function g(e){if(/^[\w.]+$/.test(e))return e;var t=d+u++;return h(s.declare(t,e,`temp`),t),t}function _(e){return e.d===null}function v(e,t){var n=f.get(e);return n||(n=b(e,t),f.set(e,n)),n}function b(e,r){if(e.hoisted){var i=y(e,t);return{v:Number.isFinite(i)?s.number(i):e.hoisted,d:null}}switch(e.type){case`num`:return{v:s.number(e.value),d:null};case`var`:return e.name===`r`?{v:n,d:s.number(1)}:e.name===`D`?{v:s.number(t),d:null}:e.name===`pi`?{v:s.number(Math.PI),d:null}:{v:`law_`+e.name,d:null};case`neg`:var a=v(e.a,r);return{v:g(`-`+a.v),d:a.d===null?null:g(`-`+a.d)};case`not`:return{v:g(`!`+v(e.a,r).v),d:null};case`bin`:return x(e,r);case`call`:return T(e,r)}}function x(e,t){if(e.op===`^`)return C(v(e.a,t),e.b,t);var n=v(e.a,t),i=v(e.b,t);if(r.isCondition(e))return{v:g(n.v+` `+s.operator(e.op)+` `+i.v),d:null};if(e.reciprocal){var a=e.reciprocal;return{v:g(n.v+` * `+a),d:t&&!_(n)?g(n.d+` * `+a):null}}var o=g(n.v+` `+e.op+` `+i.v),c=e.op===`/`?{v:o,d:null,dividend:n.v,divisor:i.v}:{v:o,d:null};return!t||_(n)&&_(i)||(c.d=g(e.op===`+`||e.op===`-`?_(n)?e.op===`+`?i.d:`-`+i.d:_(i)?n.d:n.d+` `+e.op+` `+i.d:e.op===`*`?_(n)?n.v+` * `+i.d:_(i)?n.d+` * `+i.v:n.d+` * `+i.v+` + `+n.v+` * `+i.d:_(i)?n.d+` / `+i.v:_(n)?`-`+o+` * `+i.d+` / `+i.v:`(`+n.d+` - `+o+` * `+i.d+`) / `+i.v)),c}function C(e,n,r){var i=v(n,r),a,o=null;if(_(i)){var c=y(n,t);return a=g(Number.isInteger(c)&&c>=-4&&c<=4?w(e.v,c):s.call(`pow`,[e.v,i.v])),r&&!_(e)&&(o=g(i.v+` * `+a+` / `+e.v+` * `+e.d)),{v:a,d:o}}if(a=g(s.call(`pow`,[e.v,i.v])),r){var l=[i.d+` * `+s.call(`log`,[e.v])];_(e)||l.push(i.v+` * `+e.d+` / `+e.v),o=g(a+` * (`+l.join(` + `)+`)`)}return{v:a,d:o}}function w(e,t){if(t===0)return s.number(1);for(var n=[],r=0;r<Math.abs(t);++r)n.push(e);var i=n.join(` * `);return t>0?`(`+i+`)`:s.number(1)+` / (`+i+`)`}function T(e,t){var n=e.args.map(function(e){return v(e,t)}),i=n[0],o=n[1],c,l=null,u=n.every(_);if(e.name===`select`)return c=g(s.choose(i.v,o.v,n[2].v)),t&&!(_(o)&&_(n[2]))&&(l=g(s.choose(i.v,_(o)?s.number(0):o.d,_(n[2])?s.number(0):n[2].d))),{v:c,d:l};if(e.name===`pow`)return C(i,e.args[1],t);var d=a[e.name]?r.BUILTINS[e.name]:null;if(d)return c=g(s.call(e.name,n.map(function(e){return e.v}))),t&&!u&&d.derivative&&(l=g(d.derivative(s,n,c))),{v:c,d:l};if(c=g(`lawFunctions.`+e.name+`.value(`+i.v+`)`),t&&!u){var f=`lawFunctions.`+e.name+`.derivative`;l=g(`(`+f+` ? `+f+`(`+i.v+`) : 0) * `+i.d)}return{v:c,d:l}}}}}),Rt=Q({"lib/repulsionLaw.js"(e,t){var n=null;t.exports=i,t.exports.parse=function(e){return a().parse(e)},t.exports.presets={inverseSquare:function(){return{force:`r^-2`,isInverseSquare:!0}},power:function(e){return{force:`r^-p`,params:{p:e}}},fading:function(e){return{force:`exp(-r / L) / r^2`,params:{L:e}}}};var r=`r^-2`;t.exports.DEFAULT_KEY=r;function i(e){if(e||=t.exports.presets.inverseSquare(),typeof e==`string`&&(e={force:e}),typeof e.force!=`string`)throw Error("A repulsion law needs a `force` expression of r");return o(e)?c(e):a()(e)}function a(){return n||=Lt(),n}function o(e){return e.force.replace(/\s+/g,``)===r&&e.range===void 0&&s(e.params)&&s(e.tables)&&s(e.functions)}function s(e){return!e||Object.keys(e).length===0}function c(e){var t=null;function n(){return t||=a()(e),t}return{key:r+`|||`,tableNames:[],isDefault:!0,hasRange:!1,paramNames:[],functions:{},spec:e,get values(){return n().values},update:function(){},describe:function(){return{force:e.force,params:[],builtIns:[],range:null,tables:[],functions:[],isDefault:!0,key:r+`|||`}},prologue:function(e){return n().prologue(e)},emit:function(e,t,r,i,a){return n().emit(e,t,r,i,a)}}}}}),zt=Q({"lib/spring.js"(e,t){t.exports=n;function n(e,t,n,r,i,a){this.from=e,this.to=t,this.store=i||null,this.index=i?a:-1,this.writes=i&&i.writes||null,this.ownLength=n,this.ownCoefficient=r}Object.defineProperties(n.prototype,{length:{get:function(){return this.store===null?this.ownLength:this.store.length[this.index]},set:function(e){if(this.store===null)this.ownLength=e;else{this.store.length[this.index]=e;var t=this.writes;t!==null&&(t.length=!0,t.any=!0)}},enumerable:!0},coefficient:{get:function(){return this.store===null?this.ownCoefficient:this.store.coefficient[this.index]},set:function(e){if(this.store===null)this.ownCoefficient=e;else{this.store.coefficient[this.index]=e;var t=this.writes;t!==null&&(t.coefficient=!0,t.any=!0)}},enumerable:!0}}),n.prototype.moveTo=function(e,t){this.store=e,this.index=t,this.writes=e.writes||null},n.prototype.detach=function(){this.store!==null&&(this.ownLength=this.store.length[this.index],this.ownCoefficient=this.store.coefficient[this.index],this.store=null,this.index=-1,this.writes=null)},n.prototype.toJSON=function(){return{from:this.from,to:this.to,length:this.length,coefficient:this.coefficient}}}}),Bt=Q({"node_modules/ngraph.merge/index.js"(e,t){t.exports=n;function n(e,t){var r;if(e||={},t){for(r in t)if(t.hasOwnProperty(r)){var i=e.hasOwnProperty(r),a=typeof t[r];!i||typeof e[r]!==a?e[r]=t[r]:a===`object`&&(e[r]=n(e[r],t[r]))}}return e}}}),Vt=Q({"node_modules/ngraph.events/index.js"(e,t){t.exports=function(e){r(e);var t=n(e);return e.on=t.on,e.off=t.off,e.fire=t.fire,e};function n(e){var t=Object.create(null);return{on:function(n,r,i){if(typeof r!=`function`)throw Error(`callback is expected to be a function`);var a=t[n];return a||=t[n]=[],a.push({callback:r,ctx:i}),e},off:function(n,r){if(n===void 0)return t=Object.create(null),e;if(t[n]){if(typeof r!=`function`)delete t[n];else for(var i=t[n],a=0;a<i.length;++a)i[a].callback===r&&i.splice(a,1)}return e},fire:function(n){var r=t[n];if(!r)return e;var i;arguments.length>1&&(i=Array.prototype.splice.call(arguments,1));for(var a=0;a<r.length;++a){var o=r[a];o.callback.apply(o.ctx,i)}return e}}}function r(e){if(!e)throw Error(`Eventify cannot use falsy object as events subject`);for(var t=[`on`,`fire`,`off`],n=0;n<t.length;++n)if(e.hasOwnProperty(t[n]))throw Error(`Subject cannot be eventified, since it already has property '`+t[n]+`'`)}}}),Ht=Q({"node_modules/ngraph.random/index.js"(e,t){t.exports=n,t.exports.random=n,t.exports.randomIterator=l;function n(e){return new r(typeof e==`number`?e:+new Date)}function r(e){this.seed=e}r.prototype.next=c,r.prototype.nextDouble=s,r.prototype.uniform=s,r.prototype.gaussian=i;function i(){var e,t,n;do t=this.nextDouble()*2-1,n=this.nextDouble()*2-1,e=t*t+n*n;while(e>=1||e===0);return t*Math.sqrt(-2*Math.log(e)/e)}r.prototype.levy=a;function a(){var e=3/2,t=(o(1+e)*Math.sin(Math.PI*e/2)/(o((1+e)/2)*e*2**((e-1)/2)))**(1/e);return this.gaussian()*t/Math.abs(this.gaussian())**(1/e)}function o(e){return Math.sqrt(2*Math.PI/e)*(1/Math.E*(e+1/(12*e-1/(10*e))))**e}function s(){var e=this.seed;return e=e+2127912214+(e<<12)|0,e=e^3345072700^e>>>19,e=e+374761393+(e<<5)|0,e=e+3550635116^e<<9,e=e+4251993797+(e<<3)|0,e=e^3042594569^e>>>16,this.seed=e,(e&268435455)/268435456}function c(e){return Math.floor(this.nextDouble()*e)}function l(e,t){var r=t||n();if(typeof r.next!=`function`)throw Error(`customRandom does not match expected API: next() function is missing`);return{forEach:a,shuffle:i};function i(){for(var t=e.length-1,n,i;t>0;--t)n=r.next(t+1),i=e[n],e[n]=e[t],e[t]=i;return e}function a(t){for(var n=e.length-1,i,a;n>0;--n)i=r.next(n+1),a=e[i],e[i]=e[n],e[n]=a,t(a);e.length&&t(e[0])}}}}),Ut=Q({"lib/createNeighborGrid.js"(e,t){t.exports=r;function n(e){for(var t=3**e,n=new Int32Array(t*e),r=0;r<t;++r)for(var i=r,a=0;a<e;++a)n[r*e+a]=i%3-1,i=i/3|0;return n}function r(e){var t=e,r=1,i=0,a=null,o=null,s=new Int32Array,c=new Int32Array,l=new Int32Array,u=new Int32Array(1),d=0,f=new Int32Array,p=new Int32Array(t),m=3**t,h=n(t),g={build:_,forEachPair:C,forEachNeighbor:S,applyPairRule:w,cellSize:function(){return r},internals:function(){return{n:i,cells:s,bucketStart:u,sorted:l,tableMask:d,offsets:h,offsetCount:m}}};return g;function _(e,n){if(!(n>0))throw Error(`Grid cells need a positive size`);o=e,a=e.pos,i=e.n,r=n,s.length<i*t&&(s=new Int32Array(i*t),c=new Int32Array(i),l=new Int32Array(i));for(var p=1;p<2*i;)p*=2;u.length===p+1?u.fill(0):u=new Int32Array(p+1),d=p-1;for(var m=0;m<i;++m){for(var h=0;h<t;++h)s[m*t+h]=Math.floor(a[m*t+h]/n);var _=v(s,m*t);c[m]=_,u[_+1]+=1}for(var y=0;y<p;++y)u[y+1]+=u[y];for(f.length!==p&&(f=new Int32Array(p)),f.set(u.subarray(0,p)),m=0;m<i;++m)l[f[c[m]]++]=m;return g}function v(e,n){for(var r=374761393,i=0;i<t;++i)r=Math.imul(r^e[n+i],668265261),r^=r>>>15;return r&d}function y(e){for(var n=0;n<t;++n)if(s[e*t+n]!==p[n])return!1;return!0}function b(e,n){for(var r=0,i=0;i<t;++i){var o=a[e*t+i]-a[n*t+i];r+=o*o}return Math.sqrt(r)}function x(e,n){for(var r=0;r<t;++r)p[r]=s[e*t+r]+h[n*t+r];return v(p,0)}function S(e,t,n){for(var r=0;r<m;++r)for(var i=x(e,r),a=u[i],o=u[i+1];a<o;++a){var s=l[a];if(s!==e&&y(s)){var c=b(e,s);c<t&&n(s,c)}}}function C(e,t){for(var n=0;n<i;++n)for(var r=0;r<m;++r)for(var a=x(n,r),o=u[a],s=u[a+1];o<s;++o){var c=l[o];if(!(c<=n||!y(c))){var d=b(n,c);d<e&&t(n,c,d)}}}function w(e,n,r){var i=o.force;C(e,function(e,s,c){var l=n(e,s,c,o),u=r?l:n(s,e,c,o);if(l||u){if(c===0){var d=((e*2654435761^s*40503)>>>0)%t;Number.isFinite(l)&&(i[e*t+d]-=l),Number.isFinite(u)&&(i[s*t+d]+=u)}else for(var f=0;f<t;++f){var p=a[e*t+f]-a[s*t+f];i[e*t+f]+=l*p,i[s*t+f]-=u*p}}})}}}}),Wt=Q({"lib/codeGenerators/generateDualTree.js"(e,t){t.exports=n,t.exports.generateDualTreeFunctionBody=r;function n(e,t){let n=r(e,t);return Function(n)()}function r(e,t){let n=t&&!t.isDefault,r=n&&t.hasRange,i=[];for(let t=0;t<e;++t)i.push(t);let a=(e,t)=>i.map(e).join(t===void 0?`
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
`}}}),Gt=Q({"lib/codeGenerators/generateFireIntegrator.js"(e,t){var n=Tt(),r=Nt().inertiaColumn;t.exports=i,t.exports.generateFireIntegratorFunctionBody=a;function i(e,t){let n=a(e,t);return Function(n)}function a(e,t){let i=n(e);return`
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
`}}}),Kt=Q({"lib/formulaStages.js"(e,t){var n=It(),r=n.BUILT_IN_VALUES;t.exports.node=u,t.exports.link=d,t.exports.pair=p,t.exports.sum=m,t.exports.gate=h,t.exports.describeValue=A;var i=Object.create(null),a={from:!0,to:!0,length:!0,coefficient:!0},o={springCount:!0,springLength:!0},s={pos:!0,velocity:!0,force:!0},c={"=":`set`,"+=":`add`,"-=":`add`,"*=":`scale`,"/=":`scale`},l=`$prologue$`;function u(e,t,n){var r=j(e,t,n),i=r.scope(v(r,`$i`,`$o`,`any`)),a=P(n.formula,i,t),o=r.prologue();return o.push(`var $n = $store.n;`),o.push(`for (var $i = 0; $i < $n; ++$i) {`),o.push(`  var $o = $i * `+r.D+`;`),F(a.lines,o),o.push(`}`),r.stage(o,`node`,`nodes`)}function d(e,t,n){var r=j(e,t,n),i=r.D,a=[],o=b(r,a),s=!1,c=!1;o.r.onRead=function(){c=!0};var l=C(`$pull`);o.pull={type:`num`,code:`$pull`,write:function(e,t){return s=!0,l(e,t)}};var u=P(n.formula,r.scope(o),t);r.checkAccumulators(a);var d=r.startAtZero(a),p=n.replace===`springs`,m=s||p;(m||c)&&E(r,`pos`);var h;return m?(h=[],f(h,u.lines,i,p,d.map(function(e){return k(r,e)})),r.wrote({space:`nodes`,column:`force`,mode:`add`,via:`pull`})):(h=r.prologue(),O(r,d,h),h.push(`var $from = $springs.from, $to = $springs.to, $restLength = $springs.length, $springCoefficient = $springs.coefficient;`),c&&h.push(`var $pos = $store.pos;`),h.push(`var $defaultLength = $values.$springLength, $defaultCoefficient = $values.$springCoefficient;`),h.push(`for (var $s = $springs.n - 1; $s >= 0; --$s) {`),h.push(`  var $i = $from[$s], $j = $to[$s];`),h.push(`  var $oi = $i * `+i+`, $oj = $j * `+i+`;`),h.push(`  var $length = $restLength[$s] < 0 ? $defaultLength : $restLength[$s];`),c&&(h.push(`  `+I(i,function(e){return`var $d`+e+` = $pos[$oj + `+e+`] - $pos[$oi + `+e+`];`})),h.push(`  var $r = Math.sqrt(`+I(i,function(e){return`$d`+e+` * $d`+e},` + `)+`);`)),h.push(`  var $coefficient = $springCoefficient[$s] > 0 ? $springCoefficient[$s] : $defaultCoefficient;`),F(u.lines,h),h.push(`}`)),r.stage(h,`link`,`links`,{replace:n.replace===void 0?null:n.replace,counters:!1,startAtZero:d},function(t){p&&e.settings.adaptiveTimeStepWeight!==0&&(t.args.counters=!0,t.writes.push({space:`nodes`,column:`springCount`,mode:`add`},{space:`nodes`,column:`springLength`,mode:`add`}))})}function f(e,t,n,r,i){var a=[l,`var $from = $springs.from, $to = $springs.to, $restLength = $springs.length, $springCoefficient = $springs.coefficient;`,`var $pos = $store.pos, $force = $store.force;`,`var $defaultLength = $values.$springLength, $defaultCoefficient = $values.$springCoefficient;`];r&&a.push(`var $springCount = $store.springCount, $springLength = $store.springLength;`);var o=[`var $i = $from[$s], $j = $to[$s];`,`var $oi = $i * `+n+`, $oj = $j * `+n+`;`,`var $length = $restLength[$s] < 0 ? $defaultLength : $restLength[$s];`],s=[`var $coefficient = $springCoefficient[$s] > 0 ? $springCoefficient[$s] : $defaultCoefficient;`,`var $pull = 0;`].concat(t,[`var $k = $pull / $r;`,I(n,function(e){return`$force[$oi + `+e+`] += $k * $d`+e+`;`}),I(n,function(e){return`$force[$oj + `+e+`] -= $k * $d`+e+`;`})]),c=`$springCount[$i] += 1; $springLength[$i] += $r; $springCount[$j] += 1; $springLength[$j] += $r;`,u=`$s, $store, $springs, $values, $sums, $tables`,d=function(t,r){e.push(`function `+t+`(`+u+`) {`),F(a,e),e.push(`  while ($s--) {`),F(o,e,`    `),e.push(`    `+I(n,function(e){return`var $d`+e+` = $pos[$oj + `+e+`] - $pos[$oi + `+e+`];`})),e.push(`    var $r = Math.sqrt(`+I(n,function(e){return`$d`+e+` * $d`+e},` + `)+`);`),e.push(`    if ($r === 0) return $s;`),F(s,e,`    `),r&&e.push(`    `+c),e.push(`  }`),e.push(`  return -1;`),e.push(`}`)};d(`$links`,!1),r&&d(`$linksWithCounters`,!0),e.push(`// ends on the same spot: pull along a random direction`),e.push(`function $sameSpot(`+u+`, $random) {`),F(a,e),F(o,e),e.push(`  `+I(n,function(e){return`var $d`+e+` = ($random.nextDouble() - 0.5) / 50;`})),e.push(`  var $r = Math.sqrt(`+I(n,function(e){return`$d`+e+` * $d`+e},` + `)+`);`),F(s,e),r&&e.push(`  if ($values.$stats) { `+c+` }`),e.push(`}`),e.push(`return function ($store, $springs, $values, $sums, $tables, $random) {`),F(i,e),e.push(`  var $loop = `+(r?`$values.$stats ? $linksWithCounters : $links`:`$links`)+`;`),e.push(`  for (var $s = $springs.n; ($s = $loop(`+u+`)) >= 0;) $sameSpot(`+u+`, $random);`),e.push(`};`)}function p(e,t,n){if(n.radius===void 0)throw Error(`Pair formula `+t+` needs a radius`);var r=j(e,t,n),i=r.D,a=n.symmetric!==!1,o=[],s=x(r,o,a,!1),c=P(n.formula,r.scope(s),t),l=null;a||(l=P(n.formula,r.scope(x(r,[],!1,!0),!0),t)),r.checkAccumulators(o);var u=r.startAtZero(o);E(r,`pos`);var d=r.global(n.radius,`radius`),f=r.prologue();f.push(`var $radius = $values.$radius;`),f.push(`var $reach2 = $radius * $radius * (1 + 1e-12);`),f.push(`if (!($reach2 > 1e-290)) $reach2 = Infinity;`),O(r,u,f),f.push(`if (!($radius > 0)) return;`),f.push(`var $grid = $simulator.neighbors($radius).internals();`),f.push(`var $n = $grid.n, $cells = $grid.cells, $bucketStart = $grid.bucketStart, $sorted = $grid.sorted;`),f.push(`var $tableMask = $grid.tableMask, $offsets = $grid.offsets, $offsetCount = $grid.offsetCount;`),f.push(`var $pos = $store.pos, $force = $store.force;`),f.push(`for (var $i = 0; $i < $n; ++$i) {`),f.push(`  var $oi = $i * `+i+`;`),f.push(`  `+I(i,function(e){return`var $c`+e+` = $cells[$oi + `+e+`];`})),f.push(`  `+I(i,function(e){return`var $x`+e+` = $pos[$oi + `+e+`];`})),f.push(`  for (var $cell = 0; $cell < $offsetCount; ++$cell) {`),f.push(`    `+I(i,function(e){return`var $m`+e+` = $c`+e+` + $offsets[$cell * `+i+` + `+e+`];`})),f.push(`    var $hash = 0x165667b1;`);for(var p=0;p<i;++p)f.push(`    $hash = Math.imul($hash ^ $m`+p+`, 0x27d4eb2d); $hash ^= $hash >>> 15;`);return f.push(`    var $bucket = $hash & $tableMask;`),f.push(`    for (var $at = $bucketStart[$bucket], $end = $bucketStart[$bucket + 1]; $at < $end; ++$at) {`),f.push(`      var $j = $sorted[$at];`),f.push(`      if ($j <= $i) continue;`),f.push(`      var $oj = $j * `+i+`;`),f.push(`      // a bucket can hold bodies of other cells too`),f.push(`      if (`+I(i,function(e){return`$cells[$oj + `+e+`] !== $m`+e},` || `)+`) continue;`),f.push(`      `+I(i,function(e){return`var $d`+e+` = $x`+e+` - $pos[$oj + `+e+`];`})),f.push(`      var $r2 = `+I(i,function(e){return`$d`+e+` * $d`+e},` + `)+`;`),f.push(`      if (!($r2 <= $reach2)) continue;`),f.push(`      var $r = Math.sqrt($r2);`),f.push(`      // bodies on the same spot have no direction to push along`),f.push(`      if (!($r < $radius) || $r === 0) continue;`),f.push(`      var $push = 0;`),f.push(`      {`),F(c.lines,f,`        `),f.push(`      }`),f.push(`      var $pushI = $push;`),l&&(f.push(`      $push = 0;`),f.push(`      {`),F(l.lines,f,`        `),f.push(`      }`)),f.push(`      var $pushJ = $push;`),f.push(`      if (!$pushI && !$pushJ) continue;`),f.push(a?`      var $si = $pushI / $r, $sj = $si;`:`      var $si = $pushI / $r, $sj = $pushJ / $r;`),f.push(`      `+I(i,function(e){return`$force[$oi + `+e+`] += $si * $d`+e+`;`})),f.push(`      `+I(i,function(e){return`$force[$oj + `+e+`] -= $sj * $d`+e+`;`})),f.push(`    }`),f.push(`  }`),f.push(`}`),r.wrote({space:`nodes`,column:`force`,mode:`add`,via:`push`}),r.stage(f,`pair`,`pairs`,{radius:A(d),symmetric:a,startAtZero:u})}function m(e,t,n){var r=j(e,t,n),i=r.D,a=n.over===`links`;if(n.over!==void 0&&n.over!==`nodes`&&!a)throw Error(`Sum `+t+` should be over nodes or links`);var o=n.reduce||`sum`;if(o!==`sum`&&o!==`min`&&o!==`max`)throw Error(`Sum `+t+`: reduce should be sum, min or max`);var s=a?b(r,null):v(r,`$i`,`$o`,null),c=P(n.formula,r.scope(s),t);a&&E(r,`pos`);var l=c.result;if(!l)throw Error(`Sum `+t+` should end with the expression to add up`);var u=l.type===`vec`?i:1,d=l.codes||[l.code],f=o===`sum`?`0`:o===`min`?`Infinity`:`-Infinity`,p=n.group;if(p!==void 0){if(!(a?e.springStore:e.store).has(p))throw Error(`Sum `+t+`: no `+(a?`link`:`body`)+` column named `+p);r.read({space:a?`links`:`nodes`,column:p,rows:`own`})}var m={width:u,grouped:p!==void 0,value:new Float64Array(u),groups:new Float64Array,count:0};m.value.fill(+f);var h=r.prologue();h.push(`var $result = $sums[`+JSON.stringify(t)+`];`),a&&(h.push(`var $from = $springs.from, $to = $springs.to, $restLength = $springs.length, $springCoefficient = $springs.coefficient;`),h.push(`var $pos = $store.pos;`),h.push(`var $defaultLength = $values.$springLength, $defaultCoefficient = $values.$springCoefficient;`));var g=a?`$springs.n`:`$store.n`,_=a?`$s`:`$i`,y=`  `;if(p!==void 0)h.push(`var $group = `+(a?`$springs`:`$store`)+`[`+JSON.stringify(p)+`];`),h.push(`var $count = $result.count, $max = -1, `+_+`;`),h.push(`for (;;) {`),h.push(`  var $acc = $result.resize($count);`),h.push(`  $max = -1;`),y=`    `;else for(var x=0;x<u;++x)h.push(`var $acc`+x+` = `+f+`;`);var S=[];if(S.push(`for (`+_+` = 0; `+_+` < `+g+`; ++`+_+`) {`),p!==void 0&&(S.push(`  var $g = $group[`+_+`];`),S.push(`  if (!($g >= 0)) continue;`),S.push(`  $g = Math.floor($g);`),S.push(`  if ($g >= $count) break;`),S.push(`  if ($g > $max) $max = $g;`),u>1&&S.push(`  $g *= `+u+`;`)),a?(S.push(`  var $i = $from[$s], $j = $to[$s];`),S.push(`  var $oi = $i * `+i+`, $oj = $j * `+i+`;`),S.push(`  var $length = $restLength[$s] < 0 ? $defaultLength : $restLength[$s];`),S.push(`  var $coefficient = $springCoefficient[$s] > 0 ? $springCoefficient[$s] : $defaultCoefficient;`),S.push(`  var $r = Math.sqrt(`+I(i,function(e){return`($pos[$oj + `+e+`] - $pos[$oi + `+e+`]) * ($pos[$oj + `+e+`] - $pos[$oi + `+e+`])`},` + `)+`);`)):S.push(`  var $o = $i * `+i+`;`),F(c.lines,S),d.forEach(function(e,t){var n=p===void 0?`$acc`+t:`$acc[$g + `+t+`]`;S.push(`  `+n+` = `+(o===`sum`?n+` + `+e:`Math.`+o+`(`+n+`, `+e+`)`)+`;`)}),S.push(`}`),p===void 0)for(S[0]=S[0].replace(`for (`,`for (var `),S.forEach(function(e){h.push(e)}),x=0;x<u;++x)h.push(`$result.value[`+x+`] = $acc`+x+`;`);else F(S,h,y.slice(2)),h.push(`  if (`+_+` === `+g+`) break;`),h.push(`  $count = 0;`),h.push(`  for (`+_+` = 0; `+_+` < `+g+`; ++`+_+`) if ($group[`+_+`] >= $count) $count = Math.floor($group[`+_+`]) + 1;`),h.push(`}`),h.push(`$result.count = $max + 1;`);m.resize=function(e){return m.groups.length<e*u&&(m.groups=new Float64Array(Math.max(e,2*m.count)*u)),m.count=e,m.groups.fill(+f,0,e*u),m.groups};var C=r.stage(h,`sum`,a?`links`:`nodes`,{over:a?`links`:`nodes`,reduce:o,group:p===void 0?null:p,width:u});return C.result=m,C}function h(e,t,n,r){if(typeof n==`function`)return{test:n,describe:function(){return{kind:`host`}}};var i=j(e,t,{formula:``,params:r}).when(n);return{test:function(e){return i.test(e)},describe:function(){return{kind:`expression`,text:n}}}}var g=new WeakMap;function _(e,t,n,i){var a=g.get(e);if(a||g.set(e,a=Object.create(null)),a[t])return a[t];var o={},s=null,c=-1,l=!1;return a[t]={params:[],builtIns:n,test:function(e,t){var a=e.iteration();if(t===void 0&&e===s&&a===c)return l;for(var u=t||o,d=0;d<n.length;++d)u[`$`+n[d]]=r[n[d]](e);var f=i(u);return t===void 0&&(s=e,c=a,l=f),f}}}function v(e,t,n,r){var i=Object.create(null);return e.store.names().forEach(function(a){if(!o[a]){var s=y(e,a,t,n,r?null:[],null);s&&(i[a]=s)}}),i}function y(e,t,n,r,i,a){var o=D(e.store,t),s=`$c_`+t,c,l;if(o===1)c=s+`[`+n+`]`,l={type:`num`,code:c};else if(o===e.D){c=[];for(var u=0;u<o;++u)c.push(s+`[`+r+` + `+u+`]`);l={type:`vec`,codes:c}}else return null;return l.write=i&&i.length===0?null:w(e,c,{space:`nodes`,column:t,end:a}),i&&(l.ops=i),l.column=t,l.end=a,l}function b(e,t){var n=Object.create(null);return n.r={type:`num`,code:`$r`},n.length={type:`num`,code:`$length`,builtInColumn:`length`},n.coefficient={type:`num`,code:`$coefficient`,builtInColumn:`coefficient`},t&&(n.length.ops=n.coefficient.ops=[`=`],n.length.write=T(e,`length`,`$restLength`,`$length`,`$restLength[$s] < 0 ? $defaultLength : $restLength[$s]`),n.coefficient.write=T(e,`coefficient`,`$springCoefficient`,`$coefficient`,`$springCoefficient[$s] > 0 ? $springCoefficient[$s] : $defaultCoefficient`)),e.springStore.names().forEach(function(r){if(!a[r]){if(n[r])throw Error(`Link column `+r+` has the name of a value link formulas know`);var i=`$l_`+r;n[r]={type:`num`,code:i+`[$s]`,linkColumn:r,write:t?w(e,i+`[$s]`,{space:`links`,column:r,end:null}):null}}}),S(e,n,t,!0,!1),n}function x(e,t,n,r){var i=Object.create(null);return i.r={type:`num`,code:`$r`},i.push={type:`num`,code:`$push`,write:C(`$push`)},S(e,i,t,n,r),i}function S(e,t,n,r,i){var a=i?[[`_i`,`$j`,`$oj`],[`_j`,`$i`,`$oi`]]:[[`_i`,`$i`,`$oi`],[`_j`,`$j`,`$oj`]];e.store.names().forEach(function(i){o[i]||a.forEach(function(a){var o=n&&(a[0]===`_i`||r),s=y(e,i,a[1],a[2],o?[`+=`,`-=`]:[],a[0].slice(1));if(s){if(o){var c=s.write;s.write=function(e,t){return n.indexOf(i)<0&&n.push(i),c(e,t)}}t[i+a[0]]=s}})})}function C(e){var t=Array.isArray(e)?e:[e];return function(e,n){var r=n.codes||[n.code];return t.map(function(t,n){return t+` `+e+` `+r[n]+`;`})}}function w(e,t,n){var r=C(t);return function(t,i){if(n.space===`nodes`&&n.column===`pos`)throw Error(`pos is read only in formulas: only integrate and host steps move bodies`);return e.wrote({space:n.space,column:n.column,mode:c[t],op:t,end:n.end}),r(t,i)}}function T(e,t,n,r,i){return function(a,o){return e.wrote({space:`links`,column:t,mode:c[a],op:a}),[n+`[$s] = `+o.code+`;`,r+` = `+i+`;`]}}function E(e,t){e.read({space:`nodes`,column:t,rows:`other`,end:`i`}),e.read({space:`nodes`,column:t,rows:`other`,end:`j`})}function D(e,t){return e.sizeOf(t)}function O(e,t,n){t.forEach(function(t){n.push(k(e,t))})}function k(e,t){return`$store[`+JSON.stringify(t)+`].fill(0, 0, $store.n * `+D(e.store,t)+`);`}function A(e){return typeof e==`number`?{kind:`number`,value:e}:typeof e==`string`?{kind:`expression`,text:e}:{kind:`host`}}function j(e,t,a){if(!a||typeof a.formula!=`string`)throw Error(`Formula stage `+t+" needs a `formula` string");var o=e.store,c=o.D,u=e.stepContext(),d=a.params||{},f=Object.keys(d),p={};Object.keys(a.tables||{}).forEach(function(e){p[e]=n.createTable(e,a.tables[e])});var m=e.sums();f.forEach(function(e){if(!/^[A-Za-z_]\w*$/.test(e))throw Error(`Bad parameter name `+e+` in `+t);if(o.has(e)||p[e]||m[e]||r[e]||e===`D`||e===`pi`)throw Error(`Parameter `+e+` of `+t+` has the name of a column, table, sum or built in value`)});var h=[],g=Object.create(null),v=[],y=Object.create(null),b=Object.create(null),x=Object.create(null),S=[],C={},w=null,T=[],E=[],D={D:c,store:o,springStore:e.springStore,scope:function(e,t){return{D:c,name:function(n,r){return j(e,n,r||t)}}},global:function(e,n){if(typeof e==`number`||typeof e==`function`)return S.push({key:n,read:e}),e;if(typeof e!=`string`)throw Error(n+` of `+t+` should be a number, a function or an expression`);var r=P(e,{D:c,name:k},t);if(!r.result||r.result.type!==`num`)throw Error(n+` of `+t+` should be an expression giving a number`);var i=r.lines.join(`
`)+`
return `+r.result.code+`;`;return S.push({key:n,read:Function(`$values`,i),compiled:!0}),e},when:function(n){if(typeof n!=`string`)throw Error(`when of `+t+` should be an expression or a function of the step context`);var i=[],a=[],o=P(n,{D:c,condition:!0,name:function(e){if(Object.prototype.hasOwnProperty.call(d,e))return i.indexOf(e)<0&&i.push(e),{type:`num`,code:`$values[`+JSON.stringify(e)+`]`};if(r[e])return a.indexOf(e)<0&&a.push(e),{type:`num`,code:`$values.$`+e}}},t);if(!o.result)throw Error(`when of `+t+` should end with a condition, such as step > 100`);var s=Function(`$values`,o.lines.join(`
`)+`
return `+o.result.code+`;`);if(i.length===0)return _(e,n,a,s);var l={};return{params:i,builtIns:a,test:function(e,t){t||=l;for(var n=0;n<i.length;++n){var o=d[i[n]];t[i[n]]=typeof o==`function`?o(e):o}for(n=0;n<a.length;++n)t[`$`+a[n]]=r[a[n]](e);return s(t)}}},read:function(e){M(T,e)},wrote:function(e){M(E,e)},checkAccumulators:function(e){T.forEach(function(n){if(n.space===`nodes`&&(n.column===`force`||e.indexOf(n.column)>=0))throw Error(t+` reads `+n.column+`_`+n.end+`, which it adds into; a link or pair formula sees no partial sums (read it in a later stage)`)})},startAtZero:function(e){var n=a.startAtZero||[];if(!Array.isArray(n))throw Error(`startAtZero of `+t+` should be a list of column names`);return n.forEach(function(n){if(s[n])throw Error(`startAtZero of `+t+` cannot zero `+n+`: it holds the state of bodies`);if(e.indexOf(n)<0)throw Error(`startAtZero of `+t+` names `+n+`, which the formula does not add into`)}),E.forEach(function(e){e.mode===`add`&&e.space===`nodes`&&n.indexOf(e.column)>=0&&(e.startAtZero=!0)}),n.slice()},prologue:function(){return h},stage:function(e,n,r,o,s){var c=typeof a.when==`function`?a.when:null;a.when!==void 0&&!c&&(w=D.when(a.when));var m=w?w.params:[],g=f.filter(function(e){return m.indexOf(e)<0}),_=v.concat((w?w.builtIns:[]).filter(function(e){return v.indexOf(e)<0})),S=O();Object.keys(b).forEach(function(e){S.push(`var $c_`+e+` = $store[`+JSON.stringify(e)+`];`),S.push(`if (!$c_`+e+`) throw new Error(`+JSON.stringify(t+` reads the body column `+e+`, which is gone`)+`);`)}),Object.keys(x).forEach(function(e){S.push(`var $l_`+e+` = $springs[`+JSON.stringify(e)+`];`),S.push(`if (!$l_`+e+`) throw new Error(`+JSON.stringify(t+` reads the link column `+e+`, which is gone`)+`);`)}),Object.keys(p).forEach(function(e){S.push(`var $T_`+e+` = $tables[`+JSON.stringify(e)+`];`)});var k=e.some(function(e){return e.indexOf(l)>=0}),j;if(k){var M=[];e.forEach(function(e){var t=e.indexOf(l);t<0?M.push(e):S.forEach(function(n){M.push(e.slice(0,t)+n)})}),j=M.join(`
`)}else h.unshift.apply(h,S),j=e.join(`
`);var P=i[j];P||=i[j]=k?Function(j)():Function(`$store`,`$springs`,`$values`,`$sums`,`$tables`,`$random`,`$simulator`,j);var I=c?{kind:`host`}:w?{kind:`expression`,text:a.when}:null,L=c||(w?w.params.length?function(e){return w.test(e,C)}:function(e){return w.test(e)}:null);return{run:function(e,t){(L===null||L(u))&&(F(u,C,g),P(e,t.springStore,C,t.sums(),p,t.random,t))},values:function(e){var t={},n=c?!!c(e):!w||!!w.test(e,t);F(e,t,g);var r={params:{},when:n,builtIns:{}};return f.forEach(function(e){r.params[e]=t[e]}),_.forEach(function(e){r.builtIns[e]=t[`$`+e]}),t.$radius!==void 0&&(r.radius=t.$radius),r},describe:function(){var e={shape:n,builtIn:null,space:r,when:I,formula:a.formula,reads:T.map(N),writes:E.map(N),params:f.map(function(e){var t=A(d[e]);return t.name=e,t}),builtIns:_.slice(),tables:Object.keys(p).map(function(e){return{name:e,from:p[e].from,to:p[e].to,values:p[e].values}}),sums:Object.keys(y),args:Object.assign({},o),code:j};return s&&s(e),e}}}};return D;function O(){var e=[];return Object.keys(g).forEach(function(t){e.push(`var $p_`+t+` = $values[`+JSON.stringify(t)+`];`)}),v.forEach(function(t){e.push(`var $b_`+t+` = $values.$`+t+`;`)}),Object.keys(y).forEach(function(n){e.push(`var $sum_`+n+` = $sums[`+JSON.stringify(n)+`];`),e.push(`if (!$sum_`+n+`) throw new Error(`+JSON.stringify(t+` reads the sum `+n+`, which is gone`)+`);`),m[n].grouped?e.push(`var $g_`+n+` = $sum_`+n+`.groups, $gn_`+n+` = $sum_`+n+`.count;`):e.push(`var $s_`+n+` = $sum_`+n+`.value;`)}),e}function k(e){if(Object.prototype.hasOwnProperty.call(d,e))return{type:`num`,code:`$values[`+JSON.stringify(e)+`]`};if(r[e])return v.indexOf(e)<0&&v.push(e),{type:`num`,code:`$values.$`+e}}function j(e,n,i){var a=e[n];if(a&&(r[n]||n===`D`||n===`pi`))throw Error(t+`: `+n+` is both a column and a built in value; give the column another name`);if(a)return!i&&a.onRead&&a.onRead(),a.column&&(b[a.column]=!0,i||D.read({space:`nodes`,column:a.column,rows:a.end?`other`:`own`,end:a.end})),a.linkColumn&&(x[a.linkColumn]=!0,i||D.read({space:`links`,column:a.linkColumn,rows:`own`})),a.builtInColumn&&!i&&D.read({space:`links`,column:a.builtInColumn,rows:`own`}),a;if(Object.prototype.hasOwnProperty.call(d,n))return g[n]=!0,{type:`num`,code:`$p_`+n};if(p[n])return{call:function(e){return`$T_`+n+`.value(`+e[0]+`)`}};var o=m[n];if(o){y[n]=!0;var s=o.width;if(o.grouped)return{index:function(e){var t=function(t){return`(`+e+` >= 0 && `+e+` < $gn_`+n+` ? $g_`+n+`[Math.floor(`+e+`) * `+s+` + `+t+`] : 0)`};if(s===1)return{type:`num`,code:t(0)};for(var r=[],i=0;i<s;++i)r.push(t(i));return{type:`vec`,codes:r}}};if(s===1)return{type:`num`,code:`$s_`+n+`[0]`};for(var c=[],l=0;l<s;++l)c.push(`$s_`+n+`[`+l+`]`);return{type:`vec`,codes:c}}if(r[n])return v.indexOf(n)<0&&v.push(n),{type:`num`,code:`$b_`+n}}function F(e,t,i){i||=f;for(var a=0;a<i.length;++a){var o=d[i[a]];t[i[a]]=typeof o==`function`?o(e):o}for(a=0;a<v.length;++a)t[`$`+v[a]]=r[v[a]](e);var s=n.liveSettings(e);for(t.$springLength=s.springLength,t.$springCoefficient=s.springCoefficient,t.$stats=s.adaptiveTimeStepWeight!==0,a=0;a<S.length;++a){var c=S[a];t[`$`+c.key]=typeof c.read==`number`?c.read:c.compiled?c.read(t):c.read(e)}}}function M(e,t){for(var n=JSON.stringify(t),r=0;r<e.length;++r)if(JSON.stringify(e[r])===n)return;e.push(t)}function N(e){var t={};return Object.keys(e).forEach(function(n){e[n]!==null&&e[n]!==void 0&&(t[n]=e[n])}),t}function P(e,t,r){try{return n.compile(e,t)}catch(e){throw e.message=r+`: `+e.message,e}}function F(e,t,n){n||=`  `,e.forEach(function(e){t.push(n+e)})}function I(e,t,n){for(var r=[],i=0;i<e;++i)r.push(t(i));return r.join(n===void 0?` `:n)}}}),qt=Q({"lib/describeProgram.js"(e,t){t.exports.clear=n,t.exports.drag=r,t.exports.springs=i,t.exports.integrate=a,t.exports.tree=o,t.exports.stage=f,t.exports.builtInValues=d,t.exports.program=p,t.exports.plan=h;function n(){return{shape:`node`,builtIn:`clear`,space:`nodes`,reads:[s(`pinned`)],writes:[l(`force`),l(`springCount`),l(`springLength`)],formula:`force = pinned != 0 ? force : 0 * force`}}function r(e){return{shape:`node`,builtIn:`drag`,space:`nodes`,reads:[s(`pinned`),s(`velocity`)],writes:[u(`force`)],formula:`force -= pinned == 0 ? dragCoefficient * velocity : 0 * velocity`,builtIns:[`dragCoefficient`],args:{skipped:e.integrator===`fire`}}}function i(e){var t=e.adaptiveTimeStepWeight!==0,n=[u(`force`)];return n[0].via=`pull`,t&&n.push(u(`springCount`),u(`springLength`)),{shape:`link`,builtIn:`springs`,space:`links`,reads:[c(`pos`,`i`),c(`pos`,`j`),{space:`links`,column:`length`,rows:`own`},{space:`links`,column:`coefficient`,rows:`own`}],writes:n,formula:`pull = coefficient * (r - length)`,builtIns:[`springLength`,`springCoefficient`],args:{counters:t}}}function a(e){var t=e.adaptiveTimeStepWeight!==0,n=[s(`pinned`),s(`force`),s(`velocity`),s(`pos`),s(e.inertia)];return t&&n.push(s(`springCount`),s(`springLength`)),{shape:`integrate`,builtIn:`integrate`,space:`nodes`,reads:n,writes:[l(`velocity`),l(`pos`)],builtIns:[`timeStep`,`maxVelocity`],args:{integrator:e.integrator,inertia:e.inertia,maxVelocity:e.maxVelocity,adaptiveTimeStepWeight:e.adaptiveTimeStepWeight}}}function o(e,t,n,r,i){var a=n.charge(),o=n.sensitivity();return{shape:`tree`,builtIn:e,space:`tree`,reads:[s(`pos`),c(`pos`,null),c(a,null),s(o),s(`pinned`)],writes:[u(`force`)],builtIns:[`gravity`,`theta`],args:{channels:[{law:t.describe(),charge:a,sensitivity:o,centroid:n.centroid}],theta:r.theta,nbody:r.nbody,walk:i}}}function s(e){return{space:`nodes`,column:e,rows:`own`}}function c(e,t){var n={space:`nodes`,column:e,rows:`other`};return t&&(n.end=t),n}function l(e){return{space:`nodes`,column:e,mode:`set`}}function u(e){return{space:`nodes`,column:e,mode:`add`}}function d(e,t){e.builtInNames||=f(e).builtIns;var n={};if(e.builtInNames.length===0)return n;var r=It().BUILT_IN_VALUES;return e.builtInNames.forEach(function(e){n[e]=r[e](t)}),n}function f(e){var t=e.describe?e.describe():{shape:`js`},n={name:e.name,shape:t.shape,builtIn:t.builtIn||null,when:e.gate?e.gate.describe():t.when||null,space:t.space||(t.shape===`js`||t.shape===`pair rules`?`none`:t.shape),reads:t.reads||[],writes:t.writes||[],formula:t.formula||null,params:t.params||[],builtIns:t.builtIns||[],tables:t.tables||[],sums:t.sums||[],args:t.args||{}};return Object.keys(t).forEach(function(e){!(e in n)&&e!==`code`&&(n[e]=t[e])}),n}function p(e){var t=e.stages.map(f),n=e.dimensions,r={version:e.version,dims:n,spaces:{nodes:e.nodes,links:e.links},settings:{},columns:{nodes:m(e.store,`nodes`,t,n),links:m(e.springStore,`links`,t,n)},tables:[],sums:[],stages:t,hostSteps:[],listeners:{}},i=e.settings;Object.keys(i).forEach(function(e){var t=i[e];(typeof t==`number`||typeof t==`string`||typeof t==`boolean`)&&(r.settings[e]=t)}),t.forEach(function(e){e.tables.forEach(function(t){r.tables.push({stage:e.name,name:t.name,from:t.from,to:t.to,values:t.values})}),e.shape===`sum`&&r.sums.push({name:e.name,over:e.args.over,group:e.args.group,reduce:e.args.reduce,width:e.args.width,when:e.when}),e.shape===`host`&&r.hostSteps.push({name:e.name,when:e.when,reads:e.reads,writes:e.writes})});var a=e.listenerCounts;return Object.keys(a).forEach(function(e){a[e].length&&(r.listeners[e]=a[e].length)}),r}function m(e,t,n,r){return e.names().map(function(i){var a=e.sizeOf(i),o=[],s=null,c=!1;n.forEach(function(e){e.writes.some(function(e){return e.space===t&&e.column===i})&&(o.push(e.name),e.builtIn?c=!0:e.shape!==`host`&&s===null&&(s=e.name))});var l={name:i,width:a===1?1:a===r?`D`:a,type:e.typeOf(i),writer:c?`engine`:s===null?`host`:`stage:`+s,writers:o};return t===`nodes`&&(i===`springCount`||i===`springLength`)&&(l.hidden=!0),l})}function h(e,t,n){var r=[],i=g(e);if(t||(i=i.concat(_(e))),t&&t.checkProgram){var a=t.checkProgram(e,n)||[];Array.isArray(a)&&(a={reasons:a}),r=r.concat(a.reasons||[]),i=i.concat(a.warnings||[])}var o=e.stages.map(function(r){var a=t?t.check(r,e,n):{runs:!0,how:b(r)},o={stage:r.name,shape:r.shape,runs:a.runs};return a.runs?o.how=a.how:o.reason=a.reason,r.shape===`host`&&(o.cost=v(r,e)),(a.warnings||[]).forEach(function(e){i.push(r.name+`: `+e)}),o});return o.forEach(function(e){e.runs||r.push(e.stage+`: `+e.reason)}),{backend:t?t.name:`cpu`,runs:r.length===0,reasons:r,warnings:i,stages:o}}function g(e){var t=[];return e.stages.forEach(function(n,r){n.shape===`host`&&!n.when&&t.push(n.name+": a host step without `when` runs on the host every step"),!(n.shape!==`link`&&n.shape!==`pair`||n.builtIn||n.when)&&n.writes.forEach(function(i){if(!(i.mode!==`add`||i.startAtZero||i.space!==`nodes`||i.via)){var a=e.stages.some(function(e,t){return t!==r&&e.writes.some(function(e){return e.space===`nodes`&&e.column===i.column&&(e.mode===`set`||e.mode===`host`||e.startAtZero)})}),o=i.column+` only grows: `+n.name+` adds into it every step and nothing sets it; list it in startAtZero`;!a&&t.indexOf(o)<0&&t.push(o)}})}),t}function _(e){return e.settings.nbody===`dualtree`?e.stages.filter(function(e){var t=e.args&&e.args.walk;return t&&t.index===0&&t.charges>1}).map(function(e){return`nbody 'dualtree' does not apply to tree passes walked together (`+e.args.walk.stages.join(`, `)+`): they walk one quad tree`}):[]}function v(e,t){var n=0,r=[];e.reads.forEach(function(e){for(var i=t.columns[e.space]||[],a=0;a<i.length;++a)i[a].name===e.column&&(n+=i[a].width===`D`?t.dims:i[a].width,r.push(e.column))});var i=r.length?`reads `+r.join(`, `)+` (`+n+`·n numbers)`:`reads nothing`,a=e.writes.length?`writes `+e.writes.map(function(e){return e.column}).join(`, `):`writes nothing`;return(e.when?"on the steps where `when` holds: ":`every step: `)+i+`, `+a}var y={"built in":`built in`,tree:`tree walk with the law compiled in`,node:`generated loop over bodies`,link:`generated loop over links`,sum:`generated loop`,pair:`generated loop over grid neighbors`,"pair rules":`grid neighbors, a call per pair`,host:`JavaScript function, inline`,js:`JavaScript function`};function b(e){var t=e.args&&e.args.walk;return t&&t.charges>1?t.index===0?`one quad tree walk with `+t.charges+` charges: `+t.stages.join(`, `):`in the walk of `+t.stages[0]:e.builtIn?y[`built in`]:typeof e.how==`string`?e.how:y[e.shape]||`add-on stage (`+e.shape+`)`}}}),Jt=Q({"lib/createPhysicsSimulator.js"(e,t){t.exports=x;var n=Ot(),r=kt(),i=At(),a=jt(),o=Mt(),s=Nt(),c=Pt(),l=Dt(),u=Ft(),d=Rt(),f,p,m=zt(),h=l.copyBody,g=wt(),_={},v={},y={},b=.001;function x(e){var t=Bt(),f=Vt();if(e){if(e.springCoeff!==void 0)throw Error(`springCoeff was renamed to springCoefficient`);if(e.dragCoeff!==void 0)throw Error(`dragCoeff was renamed to dragCoefficient`)}if(e=t(e,{springLength:10,springCoefficient:.8,gravity:-12,theta:.8,dragCoefficient:.9,timeStep:.5,maxVelocity:4,integrator:`euler`,nbody:`quadtree`,repulsionCharge:`mass`,repulsionSensitivity:``,inertia:`mass`,adaptiveTimeStepWeight:0,dimensions:2,debug:!1}),e.repulsionLaw===void 0&&(e.repulsionLaw=null),e.integrator!==`euler`&&e.integrator!==`fire`)throw Error(`Unknown integrator: `+e.integrator+". Expected `euler` or `fire`");if(e.nbody!==`quadtree`&&e.nbody!==`dualtree`)throw Error(`Unknown nbody: `+e.nbody+". Expected `quadtree` or `dualtree`");var p=e.dimensions,x=_[p];x||(x={Body:n(p,e.debug),createBounds:i(p),createDragForce:a(p),createSpringForce:o(p),integrate:s(p),createFireIntegrator:null,clearForces:c(p)},_[p]=x);var S=x.Body,w,T=Ht().random(42),O=l(p),I=[];O.onResize=function(){for(var e=0;e<I.length;++e)I[e].moveTo(O,I[e].index)};var L=[],R=u(),z=[],B=[],V=null,H=[],U=!1,W=d(e.repulsionLaw),G,K,ee=x.createBounds(O,e,T),te=x.createSpringForce(e,T),ne=x.createDragForce(e),q,re=[],ie=Object.create(null),ae=0,oe=0,J=0,se=null,Y=Object.create(null),X=be(function(){return oe}),ce=[],le=-1,ue=[];fe(`clear`,Pe,null,he(`clear`));var de=fe(`repulsion`,Fe,null,function(){return ge(`repulsion`,W,de.tree)});de.law=function(){return W},de.tree=De(`repulsion`,Fe,function(){return e.repulsionCharge},function(){return e.repulsionSensitivity||e.repulsionCharge},de.law,`own`),fe(`drag`,Re,null,he(`drag`)),fe(`springs`,ze,null,he(`springs`)),fe(`integrate`,Be,null,he(`integrate`));var Z={bodies:I,store:O,springs:L,springStore:R,settings:e,stages:function(){return ue.map(function(e){return e.name})},addStage:function(e,t,n){var r=n&&n.describe;if(r!==void 0&&typeof r!=`function`){var i=r;r=function(){return i}}var a=fe(e,t,n,r);n&&typeof n.values==`function`&&(a.values=n.values)},replaceStage:function(e,t){var n=Me(e);if(!n)throw Error(`No stage named `+e);var r=n.run;n.first||={run:r,describe:n.describe,law:n.law,values:n.values};var i=t===n.first.run;return n.run=t,n.describe=i?n.first.describe:me,n.law=i?n.first.law:null,n.values=i?n.first.values:null,n.builtInNames=null,J+=1,r},removeStage:function(e){var t=Ne(e);if(t<0)return!1;var n=ue[t];return n.replaced?ue.splice(t,1,n.replaced):ue.splice(t,1),n.dispose&&n.dispose(),J+=1,!0},addHostStep:function(e,t){if(!t||typeof t.run!=`function`)throw Error(`Host step `+e+` needs a run(simulator) function`);var n=t.run;fe(e,function(){n(Z)},t,function(){return{shape:`host`,space:`none`,reads:(t.reads||[]).map(ve),writes:(t.writes||[]).map(function(e){var t=ve(e);return t.mode=`host`,t})}})},addNodeFormula:function(e,t){pe(e,A().node(Z,e,t),t)},addLinkFormula:function(e,t){pe(e,A().link(Z,e,t),t)},addPairFormula:function(e,t){var n=t;t&&t.before===void 0&&t.after===void 0&&t.replace===void 0&&(n=Me(`springs`)?{after:`springs`}:void 0);var r=A().pair(Z,e,t);if(t&&t.run!==void 0){if(typeof t.run!=`function`)throw Error(`Pair formula `+e+`: run should be a function`);r={run:t.run,describe:r.describe,values:r.values,dispose:r.dispose}}pe(e,r,n)},addSum:function(e,t){if(ie[e])throw Error(`Sum `+e+` is already added`);var n=It().BUILT_IN_VALUES;if(!/^[A-Za-z_]\w*$/.test(e)||n[e]||e===`D`||e===`pi`||O.has(e))throw Error(`Sum `+e+` needs a name that is not a column or a built in value`);var r=A().sum(Z,e,t);r.dispose=function(){delete ie[e]},pe(e,r,t),ie[e]=r.result},sums:function(){return ie},addRepulsion:function(e,t){if(t||={},t.centroid!==void 0&&t.centroid!==`own`&&t.centroid!==`shared`)throw Error(e+`: unknown centroid `+t.centroid+". Expected `own` or `shared`");var n=Ee(e,t),r=pe(e,n,t);r.law=n.law,r.tree=n.tree},program:function(){return ye()},stageValues:function(e,t){var n=Me(e);if(!n)throw Error(`No stage named `+e);t||=X;var r=n.values?n.values(t):{when:!0};if(n.gate&&(r.when=!!n.gate.test(t)),r.builtIns||=j().builtInValues(n,t),n.law){var i=n.law();i.update(t),r.law=i,r.lawValues=Object.assign({},i.values)}return r},programVersion:function(){return J+O.columnsVersion+R.columnsVersion},stepContext:function(e){return e===void 0?X:be(function(){return e})},plan:function(e){return j().plan(ye(),e,Z)},inertia:function(t){if(t===void 0)return e.inertia;if(typeof t!=`string`||!O.has(t))throw Error(`No body column named `+t+` for inertia`);if(O.sizeOf(t)!==1)throw Error(`Inertia column `+t+` should have one number per body`);return t!==e.inertia&&(e.inertia=t,J+=1,Z.fire(`settings`,`inertia`,t)),Z},watchListeners:function(e){Te(e)},getStage:function(e){var t=Me(e);return t&&t.run},repulsionLaw:function(t){return t===void 0?W:(W=d(t),e.repulsionLaw=t,G=K=null,J+=1,Z.fire(`settings`,`repulsionLaw`,t),Z)},addPairRule:function(e,t){if(!t||typeof t.rule!=`function`)throw Error(`Pair rule needs a rule(i, j, r, store) function`);if(re.some(function(t){return t.name===e}))throw Error(`Pair rule `+e+` is already added`);Me(`pairRules`)||fe(`pairRules`,He,Me(`springs`)?{after:`springs`}:void 0,function(){return{shape:`pair rules`,rules:re.map(function(e){return e.name})}}),J+=1,re.push({name:e,radius:t.radius,rule:t.rule,symmetric:t.symmetric!==!1})},removePairRule:function(e){for(var t=0;t<re.length;++t)if(re[t].name===e)return re.splice(t,1),J+=1,re.length===0&&Z.removeStage(`pairRules`),!0;return!1},neighbors:function(e){return q||=Ut()(p),q.build(O,e),q},unit:Ce,iteration:function(e){if(e===void 0)return oe;if(!(Number.isInteger(e)&&e>=0))throw Error(`Step count should be a whole number, not `+e);return oe=e,Z},applyEdits:function(){return Je(),U&&(U=!1,O.changed(),R.changed(),Z.fire(`topology`)),Z},step:function(){Z.applyEdits();for(var e=0;e<ue.length;++e)ue[e].run(O,Z);return oe+=1,ae},addBody:function(e){if(!e)throw Error(`Body is required`);if(e.store===O)throw Error(`Body is already in this simulator`);var t=O.add();return h(e.store,e.index,O,t),O.degree[t]=0,e.moveTo(O,t),I.push(e),U=!0,e},addBodyAt:function(e){if(!e)throw Error(`Body position is required`);Ue(e);var t=O.add();We(t,e);var n=S.inStore(O,t);return I.push(n),U=!0,n},removeBody:function(e){if(e&&e.store===O){var t=e.index;O.degree[t]>0&&qe(e),V||(V=l(p),V.onResize=Ye);var n=V.add();return h(O,t,V,n),z.push(t),I.splice(N(I,t),1),e.moveTo(V,n),H.push(e),U=!0,I.length===0&&ee.reset(),!0}},addSpring:function(e,t,n,r){if(!e||!t)throw Error(`Cannot add null spring to force simulator`);if(e.store!==O||t.store!==O)throw Error(`Spring ends should be bodies of this simulator. Use addBody() first`);typeof n!=`number`&&(n=-1);var i=R.add();R.from[i]=e.index,R.to[i]=t.index,R.length[i]=n,R.coefficient[i]=r>=0?r:-1;var a=new m(e,t,void 0,void 0,R,i);return L.push(a),O.degree[e.index]+=1,O.degree[t.index]+=1,U=!0,a},getTotalMovement:function(){return ae},removeSpring:function(e){if(e&&e.store===R)return Ke(e),!0},getBestNewBodyPosition:function(e){return ee.getBestNewPosition(e)},getBBox:Ge,getBoundingBox:Ge,random:T};return F(e,Z,we),f(Z),Te(Z),Z;function fe(e,t,n,r){if(typeof t!=`function`)throw Error(`Stage `+e+` needs a function`);if(Me(e))throw Error(`Stage `+e+` is already added`);var i={name:e,run:t,describe:r,replaced:null,dispose:null,first:null,gate:null,law:null,values:null,builtInNames:null},a=n?n.when:void 0;if(a!==void 0&&!(n&&n.formulaGate)){var o=i.gate=A().gate(Z,e,a,n.params),s=t;i.run=function(e,t){o.test(X)&&s(e,t)}}J+=1;var c=ue.length,l=n?n.before:void 0,u=n?n.after:void 0,d=n?n.replace:void 0;if(d!==void 0){if(c=Ne(d),c<0)throw Error(`No stage named `+d);return i.replaced=ue[c],ue[c]=i,i}if(l!==void 0||u!==void 0){if(c=Ne(l===void 0?u:l),c<0)throw Error(`No stage named `+(l===void 0?u:l));u!==void 0&&(c+=1)}else{var f=Ne(`integrate`);f>=0&&(c=f)}return ue.splice(c,0,i),i}function pe(e,t,n){var r=n;n&&n.when!==void 0&&t.values&&(r={before:n.before,after:n.after,replace:n.replace,formulaGate:!0});var i=fe(e,t.run,r,t.describe);return i.dispose=t.dispose||null,i.values=t.values||null,i}function me(){return{shape:`js`}}function he(t){return function(){return j()[t](e)}}function ge(t,n,r){return j().tree(t,n,r,e,_e(r))}function _e(t){le!==J&&Oe();var n=t.group;return n?{stages:n.members.map(function(e){return e.name}),index:n.members.indexOf(t),charges:n.members.length,tree:`quadtree`}:{stages:[t.name],index:0,charges:1,tree:e.nbody}}function ve(e){return typeof e==`string`?{space:`nodes`,column:e}:{space:e.space||`nodes`,column:e.column}}function ye(){return j().program({version:Z.programVersion(),dimensions:p,nodes:I.length,links:L.length,settings:e,store:O,springStore:R,stages:ue,listenerCounts:Y})}function be(t){var n=Object.create(E(Object.keys(e)));return n.iteration=t,n.settings=xe(),n.store=Se(),Object.freeze(n)}function xe(){var t=new C(e);return Object.keys(e).forEach(function(e){Object.defineProperty(t,e,{get:k(e),enumerable:!0})}),Object.freeze(t)}function Se(){return Object.freeze(new D(O))}function Ce(){var t=e.springLength;return t>b?t:b}function we(e,t,n){(e===`integrator`||e===`nbody`||e===`repulsionCharge`||e===`repulsionSensitivity`||e===`adaptiveTimeStepWeight`&&t===0!=(n===0))&&(J+=1),Z.fire(`settings`,e,n)}function Te(e){var t=e.on,n=e.off;e.on=function(n,r,i){return t(n,r,i),Y[n]||(Y[n]=[]),Y[n].push(r),e},e.off=function(t,r){return n(t,r),Object.keys(Y).forEach(function(e){(t===void 0||e===t)&&(Y[e]=typeof r==`function`?Y[e].filter(function(e){return e!==r}):[])}),e}}function Ee(t,n){var r=d(n.law),i,a,o=De(t,s,c,l,function(){return r},n.centroid||`own`);return{law:o.law,tree:o,run:s,describe:function(){return ge(null,r,o)}};function s(){if(O.n!==0&&!ke(o)){r.update(X);var n=O[c()];if(!n)throw Error(t+`: no body column named `+c()+` for charges`);var s=O[l()];if(!s)throw Error(t+`: no body column named `+l()+` for sensitivity`);if(e.nbody===`dualtree`)a||=Ie(r).createDualTree(e,Le(r)),a.computeForces(O,n,s);else{i||=Ie(r).createQuadTree(e,T,Le(r)),i.options(e),i.insertBodies(O,n,s);for(var u=O.pinned,d=O.n;d--;)!u[d]&&s[d]!==0&&i.updateBodyForce(d)}}}function c(){return n.charge||e.repulsionCharge}function l(){return n.sensitivity||n.charge||e.repulsionCharge}}function De(e,t,n,r,i,a){var o={name:e,run:t,charge:n,sensitivity:r,law:i,centroid:a,group:null};return ce.push(o),o}function Oe(){if(le=J,ce.forEach(function(e){e.group=null}),!r.preGenerated)for(var e=[],t=0;t<=ue.length;++t){var n=ue[t],i=n&&n.tree&&n.run===n.tree.run&&!n.gate?n.tree:null;if(i)e.push(i);else{if(e.length>1){var a={members:e,laws:null,tree:null,charges:[],sensitivities:[]};e.forEach(function(e){e.group=a})}e=[]}}}function ke(e){le!==J&&Oe();var t=e.group;return t?(t.members[0]===e&&Ae(t),!0):!1}function Ae(t){var n=t.members,r=n.length;t.tree||=je(t);for(var i=t.charges,a=t.sensitivities,o=0;o<r;++o){var s=n[o];t.laws[o].update(X);var c=s.charge(),l=s.sensitivity();if(i[o]=O[c],!i[o])throw Error(s.name+`: no body column named `+c+` for charges`);if(a[o]=O[l],!a[o])throw Error(s.name+`: no body column named `+l+` for sensitivity`)}var u=t.tree;u.options(e),u.insertBodies(O,i,a);for(var d=O.pinned,f=O.n;f--;)if(!d[f]){for(o=0;o<r;++o)if(a[o][f]!==0){u.updateBodyForce(f);break}}}function je(t){var n=t.laws=t.members.map(function(e){return e.law()}),i=t.members.map(function(e){return e.centroid}),a=p+`|`+n.map(function(e){return e.key+`#`+n.indexOf(e)}).join(`/`)+`|`+i.join(`,`);return(y[a]||(y[a]=r(p,n,{centroid:i})))(e,T,n)}function Me(e){var t=Ne(e);return t<0?void 0:ue[t]}function Ne(e){for(var t=0;t<ue.length;++t)if(ue[t].name===e)return t;return-1}function Pe(){x.clearForces(O)}function Fe(){if(O.n!==0&&!ke(de.tree)){W.update(X);var t=O[e.repulsionCharge];if(!t)throw Error(`No body column named `+e.repulsionCharge+` for charges`);var n=e.repulsionSensitivity?O[e.repulsionSensitivity]:t;if(!n)throw Error(`No body column named `+e.repulsionSensitivity+` for sensitivity`);if(e.nbody===`dualtree`)K||=Ie(W).createDualTree(e,Le(W)),K.computeForces(O,t,n);else{G||=Ie(W).createQuadTree(e,T,Le(W)),G.options(e),G.insertBodies(O,t,n);for(var r=O.pinned,i=O.n;i--;)r[i]||G.updateBodyForce(i)}}}function Ie(e){var t=p+`|`+e.key,n=v[t];return n||=v[t]={createQuadTree:function(t,i,a){return n.createQuadTree=r(p,e),n.createQuadTree(t,i,a)},createDualTree:function(t,r){return n.createDualTree=Wt()(p,e),n.createDualTree(t,r)}},n}function Le(e){return e.isDefault?null:e}function Re(){e.integrator!==`fire`&&ne.update(O)}function ze(){te.update(R,O,e.adaptiveTimeStepWeight!==0)}function Be(){var t=x.integrate,n=e.inertia;if(e.integrator===`fire`){if(!w||se!==n){var r=Gt();n===`mass`&&!x.createFireIntegrator&&(x.createFireIntegrator=r(p)),w=n===`mass`?x.createFireIntegrator():r(p,Ve(n))(),se=n}t=w}else n!==`mass`&&(Ve(n),x.integrateBy||(x.integrateBy=Object.create(null)),t=x.integrateBy[n]||(x.integrateBy[n]=s(p,n)));ae=t(O,e.timeStep,e.adaptiveTimeStepWeight,e.maxVelocity)}function Ve(e){if(!O[e])throw Error(`No body column named `+e+` for inertia`);return e}function He(){for(var e=re.map(function(e){return typeof e.radius==`function`?e.radius(X):e.radius}),t=0,n=0;n<e.length;++n)e[n]>t&&(t=e[n]);if(t>0)for(var r=Z.neighbors(t),i=0;i<re.length;++i)r.applyPairRule(e[i],re[i].rule,re[i].symmetric)}function Ue(e){for(var t=0;t<p;++t)if(!Number.isFinite(e[g(t)]))throw Error(`Expected value is not a finite number at Vector constructor (`+g(t)+`)`)}function We(e,t){for(var n=e*p,r=0;r<p;++r)O.pos[n+r]=t[g(r)]}function Ge(){return Je(),ee.update(),ee.box}function Ke(e){var t=e.index;--O.degree[R.from[t]],--O.degree[R.to[t]],B.push(t),L.splice(N(L,t),1),e.detach(),U=!0}function qe(e){for(var t=L.length-1;t>=0;--t){var n=L[t];(n.from===e||n.to===e)&&Ke(n)}}function Je(){if(B.length){B.sort(M),R.removeRows(B);for(var e=P(L,B[0]);e<L.length;++e)L[e].moveTo(R,e);B.length=0}if(z.length){if(z.sort(M),R.n>0){for(var t=new Int32Array(O.n),n=0,r=0;n<O.n;++n)z[r]===n?r+=1:t[n]=n-r;for(var i=R.from,a=R.to,o=0;o<R.n;++o)i[o]=t[i[o]],a[o]=t[a[o]]}O.removeRows(z);for(var s=P(I,z[0]);s<I.length;++s)I[s].moveTo(O,s);z.length=0,V=null,H=[]}}function Ye(){for(var e=0;e<H.length;++e){var t=H[e];t.store===V&&t.moveTo(V,t.index)}}}var S=typeof Symbol==`function`?Symbol.for(`ngraph.forcelayout.settings`):`$settings`;function C(e){Object.defineProperty(this,S,{value:e})}var w=Object.create(null),T={iteration:!0,settings:!0,store:!0,unit:!0};function E(e){var t=e.join(`,`),n=w[t];return n||(n={unit:function(){var e=this.settings[S].springLength;return e>b?e:b}},e.forEach(function(e){T[e]||(n[e]=function(){return this.settings[S][e]})}),w[t]=Object.freeze(n),n)}function D(e){Object.defineProperty(this,S,{value:e}),this.D=e.D}Object.defineProperty(D.prototype,"n",{get:function(){return this[S].n}});var O=Object.create(null);function k(e){var t=O[e];return t||=O[e]=function(){return this[S][e]},t}function A(){return f||=Kt(),f}function j(){return p||=qt(),p}function M(e,t){return e-t}function N(e,t){for(var n=0,r=e.length-1;n<=r;){var i=n+r>>1,a=e[i].index;if(a===t)return i;a<t?n=i+1:r=i-1}return-1}function P(e,t){for(var n=0,r=e.length;n<r;){var i=n+r>>1;e[i].index<=t?n=i+1:r=i}return n}function F(e,t,n){for(var r in e)I(e,t,r,n)}function I(e,t,n,r){e.hasOwnProperty(n)&&typeof t[n]!=`function`&&(t[n]=Number.isFinite(e[n])?function(i){if(i!==void 0){if(!Number.isFinite(i))throw Error(`Value of `+n+` should be a valid number.`);var a=e[n];return e[n]=i,a!==i&&r(n,a,i),t}return e[n]}:function(i){if(i!==void 0){var a=e[n];return e[n]=i,a!==i&&r(n,a,i),t}return e[n]})}}}),Yt=Q({"lib/createStabilityCheck.js"(e,t){t.exports=n;function n(e,t){t||={};var n=t.window>0?t.window:100,r=t.stillness>=0?t.stillness:.002,i=t.noise>=0?t.noise:5,a=t.hold>0?t.hold:3,o=t.sample>0?t.sample:1e3,s=e.store,c=5,l,u,d,f,p,m,h,g,_,v;return y(),{update:x,reset:y,state:function(){return v}};function y(){l=null,m=0,h=-1/0,g=0,_=0,v={stable:!1,reason:``,step:-1,stillness:NaN,noise:NaN}}function b(){var e=s.n;if(u=s.D,d=Math.min(e,o),l=new Int32Array(d),d===e)for(var t=0;t<e;++t)l[t]=t;else for(var n=e/d,r=0;r<d;++r)l[r]=Math.floor(r*n+n/2);f=new Float64Array(c*d*u),p=new Float64Array(c)}function x(){if(v.stable)return!0;var t=e.iteration();if(t-h<n)return!1;if((!l||l.length!==Math.min(s.n,o))&&b(),d===0)return S(`still`,t);h=t,f.copyWithin(d*u,0,(c-1)*d*u),p.copyWithin(1,0,c-1);for(var y=s.pos,x=0;x<d;++x)for(var T=l[x]*u,E=0;E<u;++E)f[x*u+E]=y[T+E];if(p[0]=t,m<c&&(m+=1),m<2)return!1;var D=w(),O=C(1);if(v.stillness=D>0?O.q95/D:0,g=v.stillness<=r?g+1:0,g>=2)return S(`still`,t);if(m===c){var k=C(c-1);if(v.noise=O.msd>0?k.msd/O.msd:1/0,_=v.noise<i?_+1:0,_>=a)return S(`noise`,t)}return!1}function S(e,t){return v.stable=!0,v.reason=e,v.step=t,!0}function C(e){var t=s.pinned,n=new Float64Array(u),r=0,i,a,o=e*d*u;for(i=0;i<d;++i)if(!t[l[i]]){for(a=0;a<u;++a)n[a]+=f[i*u+a]-f[o+i*u+a];r+=1}if(r===0)return{q95:0,msd:0};for(a=0;a<u;++a)n[a]/=r;(!T||T.length!==d)&&(T=new Float64Array(d));var c=0,p=0;for(i=0;i<d;++i)if(!t[l[i]]){var m=0;for(a=0;a<u;++a){var h=f[i*u+a]-f[o+i*u+a]-n[a];m+=h*h}p+=m,T[c++]=m}var g=T.subarray(0,c).sort();return{q95:Math.sqrt(g[Math.floor(.95*(c-1))]),msd:p/c}}function w(){for(var t=e.getBBox(),n=0,r=0;r<u;++r){var i=r<3?[`x`,`y`,`z`][r]:`c`+(r+1),a=t[`min_`+i],o=t[`max_`+i];o-a>n&&(n=o-a)}return n}var T}}}),Xt=Q({"index.js"(e,t){t.exports=i,t.exports.simulator=Jt();var n=Vt(),r=Yt();function i(e,t){if(!e)throw Error(`Graph structure cannot be undefined`);var i=(t&&t.createSimulator||Jt())(t);if(Array.isArray(t))throw Error(`Physics settings is expected to be an object`);var o=e.version>19?P:N;t&&typeof t.nodeMass==`function`&&(o=t.nodeMass);var s=t&&typeof t.nodeCharge==`function`?t.nodeCharge:null;s&&(i.store.define(`charge`,Float64Array,1,1),i.repulsionCharge(`charge`));var c=new Map,l={},u=0,d=i.settings.springTransform||a;w(),x();var f=!1,p=r(i,t&&t.stable);i.on(`settings`,h),i.on(`topology`,h);var m={step:function(){return u===0?(g(!0),!0):(m.lastMove=i.step(),m.fire(`step`),m.checkStable())},checkStable:function(){var e=u===0||p.update();return g(e),e},getStability:function(){return p.state()},getNodePosition:function(e){return M(e).pos},setNodePosition:function(e){var t=M(e);t.setPosition.apply(t,Array.prototype.slice.call(arguments,1)),h()},getLinkPosition:function(e){var t=l[e];if(t)return{from:t.from.pos,to:t.to.pos}},getGraphRect:function(){return i.getBBox()},forEachBody:_,pinNode:function(e,t){var n=M(e.id);n.isPinned=!!t},isNodePinned:function(e){return M(e.id).isPinned},dispose:function(){e.off(`changed`,C),m.fire(`disposed`)},getBody:b,getSpring:y,getForceVectorLength:v,simulator:i,graph:e,lastMove:0};return n(m),i.watchListeners&&i.watchListeners(m),m;function h(){p.reset(),g(u===0)}function g(e){f!==e&&(f=e,S(e))}function _(e){c.forEach(e)}function v(){var e=0,t=0;return _(function(n){e+=Math.abs(n.force.x),t+=Math.abs(n.force.y)}),Math.sqrt(e*e+t*t)}function y(t,n){var r;if(n===void 0)r=typeof t==`object`?t.id:t;else{var i=e.hasLink(t,n);if(!i)return;r=i.id}return l[r]}function b(e){return c.get(e)}function x(){e.on(`changed`,C)}function S(e){m.fire(`stable`,e)}function C(t){for(var n=0;n<t.length;++n){var r=t[n];r.changeType===`add`?(r.node&&T(r.node.id),r.link&&D(r.link)):r.changeType===`remove`&&(r.node&&E(r.node),r.link&&O(r.link))}u=e.getNodesCount()}function w(){u=0;var t=i.store,n=i.springStore;t&&t.reserve&&e.getNodesCount&&t.reserve(e.getNodesCount()),n&&n.reserve&&e.getLinksCount&&n.reserve(e.getLinksCount()),e.forEachNode(function(e){T(e.id),u+=1}),e.forEachLink(D)}function T(t){var n=c.get(t);if(!n){var r=e.getNode(t);if(!r)throw Error(`initBody() was called with unknown node id`);var a=r.position;if(!a){var o=k(r);a=i.getBestNewBodyPosition(o)}n=i.addBodyAt(a),n.id=t,c.set(t,n),A(t),j(r)&&(n.isPinned=!0)}}function E(e){var t=e.id,n=c.get(t);n&&(c.delete(t),i.removeBody(n))}function D(e){A(e.fromId),A(e.toId);var t=c.get(e.fromId),n=c.get(e.toId),r=i.addSpring(t,n,e.length);d(e,r),l[e.id]=r}function O(t){var n=l[t.id];if(n){var r=e.getNode(t.fromId),a=e.getNode(t.toId);r&&A(r.id),a&&A(a.id),delete l[t.id],i.removeSpring(n)}}function k(e){var t=[];return e.links&&e.links.forEach(function(n){var r=n.fromId===e.id?c.get(n.toId):c.get(n.fromId);r&&r.pos&&t.push(r)}),t}function A(e){var t=c.get(e),n=t.store.mass;if(n[t.index]=o(e),Number.isNaN(n[t.index]))throw Error(`Node mass should be a number`);if(s){var r=s(e);if(typeof r!=`number`||Number.isNaN(r))throw Error(`Node charge should be a number`);i.store.charge[t.index]=r}}function j(e){return e&&(e.isPinned||e.data&&e.data.isPinned)}function M(e){var t=c.get(e);return t||=(T(e),c.get(e)),t}function N(t){var n=e.getLinks(t);return n?1+n.length/3:1}function P(t){var n=e.getLinks(t);return n?1+n.size/3:1}}function a(){}}})(),Zt=Qt;function Qt(e){if(e||={},`uniqueLinkId`in e&&(console.warn("ngraph.graph: Starting from version 0.14 `uniqueLinkId` is deprecated.\nUse `multigraph` option instead\n",`
`,`Note: there is also change in default behavior: From now on each graph
is considered to be not a multigraph by default (each edge is unique).`),e.multigraph=e.uniqueLinkId),e.multigraph===void 0&&(e.multigraph=!1),typeof Map!=`function`)throw Error("ngraph.graph requires `Map` to be defined. Please polyfill it before using ngraph");var t=new Map,n=new Map,r={},i=0,a=e.multigraph?b:y,o=[],s=N,c=N,l=N,u=N,d={version:20,addNode:h,addLink:v,removeLink:w,removeNode:_,getNode:g,getNodeCount:x,getLinkCount:S,getEdgeCount:S,getLinksCount:S,getNodesCount:x,getLinks:C,forEachNode:I,forEachLinkedNode:A,forEachLink:k,beginUpdate:l,endUpdate:u,clear:O,hasLink:E,hasNode:g,getLink:E,getLinkById:D};return bt(d),f(),d;function f(){var e=d.on;d.on=t;function t(){return d.beginUpdate=l=P,d.endUpdate=u=F,s=p,c=m,d.on=e,e.apply(d,arguments)}}function p(e,t){o.push({link:e,changeType:t})}function m(e,t){o.push({node:e,changeType:t})}function h(e,n){if(e===void 0)throw Error(`Invalid node identifier`);l();var r=g(e);return r?(r.data=n,c(r,`update`)):(r=new $t(e,n),c(r,`add`)),t.set(e,r),u(),r}function g(e){return t.get(e)}function _(e){var n=g(e);if(!n)return!1;l();var r=n.links;return r&&(r.forEach(T),n.links=null),t.delete(e),c(n,`remove`),u(),!0}function v(e,t,r){l();var i=g(e)||h(e),o=g(t)||h(t),c=a(e,t,r),d=n.has(c.id);return n.set(c.id,c),en(i,c),e!==t&&en(o,c),s(c,d?`update`:`add`),u(),c}function y(e,t,r){var i=nn(e,t),a=n.get(i);return a?(a.data=r,a):new tn(e,t,r,i)}function b(e,t,n){var i=nn(e,t),a=r.hasOwnProperty(i);if(a||E(e,t)){a||(r[i]=0);var o=`@`+ ++r[i];i=nn(e+o,t+o)}return new tn(e,t,n,i)}function x(){return t.size}function S(){return n.size}function C(e){var t=g(e);return t?t.links:null}function w(e,t){return t!==void 0&&(e=E(e,t)),T(e)}function T(e){if(!e||!n.get(e.id))return!1;l(),n.delete(e.id);var t=g(e.fromId),r=g(e.toId);return t&&t.links.delete(e),r&&r.links.delete(e),s(e,`remove`),u(),!0}function E(e,t){if(e!==void 0&&t!==void 0)return n.get(nn(e,t))}function D(e){if(e!==void 0)return n.get(e)}function O(){l(),I(function(e){_(e.id)}),u()}function k(e){if(typeof e==`function`)for(var t=n.values(),r=t.next();!r.done;){if(e(r.value))return!0;r=t.next()}}function A(e,t,n){var r=g(e);if(r&&r.links&&typeof t==`function`)return n?M(r.links,e,t):j(r.links,e,t)}function j(e,n,r){for(var i,a=e.values(),o=a.next();!o.done;){var s=o.value,c=s.fromId===n?s.toId:s.fromId;if(i=r(t.get(c),s),i)return!0;o=a.next()}}function M(e,n,r){for(var i,a=e.values(),o=a.next();!o.done;){var s=o.value;if(s.fromId===n&&(i=r(t.get(s.toId),s),i))return!0;o=a.next()}}function N(){}function P(){i+=1}function F(){--i,i===0&&o.length>0&&(d.fire(`changed`,o),o.length=0)}function I(e){if(typeof e!=`function`)throw Error(`Function is expected to iterate over graph nodes. You passed `+e);for(var n=t.values(),r=n.next();!r.done;){if(e(r.value))return!0;r=n.next()}}}function $t(e,t){this.id=e,this.links=null,this.data=t}function en(e,t){e.links?e.links.add(t):e.links=new Set([t])}function tn(e,t,n,r){this.fromId=e,this.toId=t,this.data=n,this.id=r}function nn(e,t){return e.toString()+`👉 `+t.toString()}function rn(e){let t=e.getExtension(`ANGLE_instanced_arrays`),n=e.getExtension(`OES_texture_float`),r=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS)>0,i=[];if(t||i.push(`ANGLE_instanced_arrays`),n||i.push(`OES_texture_float`),r||i.push(`textures in vertex shaders`),i.length)throw Error(`This browser's WebGL lacks `+i.join(`, `)+`, which the view needs`);return e.getExtension(`OES_standard_derivatives`),{instancing:t,maxTextureSize:e.getParameter(e.MAX_TEXTURE_SIZE)}}function an(e,t,n,r,i){let a=on(e,e.VERTEX_SHADER,t),o=on(e,e.FRAGMENT_SHADER,n),s=e.createProgram();if(e.attachShader(s,a),e.attachShader(s,o),r.forEach((t,n)=>e.bindAttribLocation(s,n,t)),e.linkProgram(s),e.deleteShader(a),e.deleteShader(o),!e.getProgramParameter(s,e.LINK_STATUS)){let t=e.getProgramInfoLog(s);throw e.deleteProgram(s),Error(`Linking a view program failed: `+t)}let c={};r.forEach((e,t)=>{c[e]=t});let l={};return i.forEach(t=>{l[t]=e.getUniformLocation(s,t)}),{program:s,attributes:c,uniforms:l}}function on(e,t,n){let r=e.createShader(t);if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS)){let t=e.getShaderInfoLog(r);throw e.deleteShader(r),Error(`Compiling a view shader failed: `+t)}return r}function sn(e,t){let n=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,n),e.bufferData(e.ARRAY_BUFFER,t,e.STATIC_DRAW),n}function cn(e,t,n){e.bindBuffer(e.ARRAY_BUFFER,t),e.bufferData(e.ARRAY_BUFFER,n,e.STATIC_DRAW)}function ln(e,t,n){let r=e.createTexture();return e.bindTexture(e.TEXTURE_2D,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,t,n,0,e.RGBA,e.FLOAT,null),r}function un(e,t,n,r,i,a,o,s){e.bindBuffer(e.ARRAY_BUFFER,r),e.enableVertexAttribArray(n),e.vertexAttribPointer(n,i,a,o,0,0),t.vertexAttribDivisorANGLE(n,s)}function dn(e,t,n){t.vertexAttribDivisorANGLE(n,0),e.disableVertexAttribArray(n)}var fn={linkWidth:`a width: CSS pixels, {scene: n}, or link => one of those`,linkArrowSize:`the length of a head: CSS pixels, {scene: n}, or link => one of those`,linkDash:`[on, off] in CSS pixels, {scene: [on, off]}, null (solid), or link => one of those`,linkGap:`room between a link and its node: CSS pixels, or {scene: n}`};function pn(e,t){if(typeof e==`number`&&e>=0&&e<1/0)return e;if(e&&typeof e==`object`&&!Array.isArray(e)&&Object.keys(e).length===1){let t=e.scene;if(typeof t==`number`&&t>=0&&t<1/0)return-t}throw Error(`${t} is a number of CSS pixels or {scene: n}, n scene units, not ${An(e)}`)}function mn(e,t){if(e==null||e===!1)return[0,0];let n=e&&typeof e==`object`&&!Array.isArray(e)&&Object.keys(e).length===1&&Array.isArray(e.scene),r=n?e.scene:e;if(!Array.isArray(r)||r.length!==2||!r.every(e=>typeof e==`number`&&e>=0&&e<1/0)||!(r[0]>0))throw Error(`${t} is [on, off] in CSS pixels or {scene: [on, off]}, on above 0, or null for a solid line, not ${An(e)}`);return n?[-r[0],-r[1]]:[r[0],r[1]]}function hn(e){let t=e.linkWidth===void 0?1:e.linkWidth,n=e.linkArrowSize,r=e.linkDash,i=[t,n,r].every(e=>typeof e!=`function`),a=e=>e==null||e===0?0:pn(e,`linkArrowSize`);if(i){let[e,i]=mn(r,`linkDash`);return{constant:new Float32Array([pn(t,`linkWidth`),a(n),e,i]),of:null}}let o=(e,t)=>typeof e==`function`?e(t):e;return{constant:null,of(e,i,a){i[a]=pn(o(t,e),`linkWidth of link ${e.fromId} → ${e.toId}`);let s=o(n,e);i[a+1]=s==null||s===0?0:pn(s,`linkArrowSize of link ${e.fromId} → ${e.toId}`);let[c,l]=mn(o(r,e),`linkDash of link ${e.fromId} → ${e.toId}`);i[a+2]=c,i[a+3]=l}}}var gn=[1/3,0,2/3,0],_n={curve:-1,elbow:-2,through:-3};function vn(e,t=`linkPath`,n=6,r=null){if(e==null)return gn.slice();if(e===`curve`)return[_n.curve,0,0,0];if(e===`elbow`)return[_n.elbow,n,0,0];if(yn(e)){let i=xn(e.through,t),a=bn(e.corners,t);if(!r)return[_n.through,n,0,i.length];let o=r.length/4;return i.forEach((e,t)=>{let n=a?a[t]:null;r.push(e[0],e[1],e[2]||0,n??-1)}),[_n.through,n,o,i.length]}let i=Array.isArray(e)&&e.length<=2&&e.every(e=>Array.isArray(e)&&e.length===2&&e.every(Number.isFinite)&&e[0]>0&&e[0]<1);if(i&&e.length===2&&!(e[0][0]<e[1][0])&&(i=!1),!i)throw Error(`${t} is null (straight), 'curve', 'elbow', {through: [[x, y], ...]} (points of the scene it runs through), or one or two points the link runs through, [along, across]: along a share of the way from its from end to its to end, between 0 and 1 (and in order); across a share of that length to the left. Not ${An(e)}`);if(!e.length)return gn.slice();if(e.length===1){let[[t,n]]=e,r=(t-t*t)/(2*t*(1-t)),i=n/(2*t*(1-t));return[2/3*r,2/3*i,1+2/3*(r-1),2/3*i]}let[[a,o],[s,c]]=e,l=3*(1-a)*(1-a)*a,u=3*(1-a)*a*a,d=3*(1-s)*(1-s)*s,f=3*(1-s)*s*s,p=l*f-u*d,m=(e,t)=>[(e*f-u*t)/p,(l*t-d*e)/p],[h,g]=m(a-a*a*a,s-s*s*s),[_,v]=m(o,c);return[h,_,g,v]}function yn(e){return!!e&&typeof e==`object`&&!Array.isArray(e)&&`through`in e}function bn(e,t=`linkPath`){if(e==null)return null;if(!((Array.isArray(e)||ArrayBuffer.isView(e))&&Array.prototype.every.call(e,e=>e===null||Number.isFinite(e)&&e>=0)))throw Error(`${t}.corners is the radius of the corner at each point the link runs through, in scene units (0: sharp, null: linkCorner). Not ${An(e)}`);return e}function xn(e,t=`linkPath`){if(!(Array.isArray(e)&&e.every(e=>(Array.isArray(e)||ArrayBuffer.isView(e))&&(e.length===2||e.length===3)&&Array.prototype.every.call(e,Number.isFinite))))throw Error(`${t}.through is a list of points of the scene, [x, y] or [x, y, z], that the link runs through. Not ${An(e)}`);return e.length>14?e.slice(0,14):e}function Sn(e,t){let n=t==null?6:pn(t,`linkCorner`),r=[];if(typeof e!=`function`){if(yn(e))throw Error(`linkPath {through: points} is a route of one link: give it as link => {through: points}`);let t=new Float32Array(vn(e,`linkPath`,n));return{constant:t,of:null,curved:!Tn(t,0),routed:t[0]<0,through:r}}let i=new Map;return{constant:null,curved:!0,routed:null,through:r,of(t,a,o){let s=i.get(t);s||(s=vn(e(t),`linkPath of link ${t.fromId} → ${t.toId}`,n,r),i.set(t,s)),a.set(s,o)}}}function Cn(e){for(let t=0;t<e.length;t+=4)if(e[t]===_n.through)return!0;return!1}function wn(e){for(let t=0;t<e.length;t+=4)if(e[t]<0)return!0;return!1}function Tn(e,t){return e[t]>=0&&e[t+1]===0&&e[t+3]===0}function En(e){return e==null?0:pn(e,`linkGap`)}function Dn(e,t,n=1){return e<0?-e*t:e*n}function On(e,t,n,r=1){return e?Dn(e,n,r):Math.max(9*r,4*t)}var kn=`
  uniform float pixelRatio;
  // Device pixels of a length as linkLook() writes it, where a scene unit is \`scale\` of them
  float pixelsOf(float length, float scale) {
    return length < 0.0 ? -length * scale : length * pixelRatio;
  }
`;function An(e){if(typeof e==`function`)return`a function`;try{return JSON.stringify(e)}catch{return String(e)}}var jn={none:0,to:1,from:2,both:3},Mn=.75,Nn=5,Pn=16,Fn=12;function In(e,t=`linkArrow`){if(e===!0)return jn.to;if(e==null||e===!1||e===0)return 0;if(typeof e==`string`&&Object.prototype.hasOwnProperty.call(jn,e))return jn[e];throw Error(`${t} is true, 'to', 'from', 'both', or 'none' (false, null), not ${typeof e==`string`?`'${e}'`:e}`)}function Ln(e){if(typeof e==`function`)return t=>In(e(t),`linkArrow of link ${t.fromId} → ${t.toId}`);let t=In(e);return t?()=>t:null}function Rn(e,t,n){let r=Math.min(e,.5*t);return .75*r>n+.5?r:0}function zn(e,t,n,r,i,a=0,o=null,s=0,c=null){if(o&&o[0]===_n.through)return Wn(e,t,n,r,i,a,c||[],s);if(o&&o[0]<0)return Un(e,t,n,r,i,a,o,s);if(o&&(o[1]!==0||o[3]!==0))return Bn(e,t,n,r,i,a,o);let l=t.x-e.x,u=t.y-e.y,d=Math.hypot(l,u);if(!(d>0))return null;let f=e.x,p=e.y,m=t.x,h=t.y,g=l/d,_=u/d,v=n===jn.from||n===jn.both,y=n===jn.to||n===jn.both,b=Qn(e,g,-_)+a,x=Qn(t,-g,_)+a,S=d-b-x;if(!(S>0))return null;let C=n?Rn(r,S,i):0;f+=g*b,p+=_*b,m-=g*x,h-=_*x;let w=[];if(C>0){let e=.5*Mn*C;v&&(w.push([f,p,f+g*C-_*e,p+_*C+g*e,f+g*C+_*e,p+_*C-g*e]),f+=g*C,p+=_*C),y&&(w.push([m,h,m-g*C-_*e,h-_*C+g*e,m-g*C+_*e,h-_*C-g*e]),m-=g*C,h-=_*C)}return{x1:f,y1:p,x2:m,y2:h,heads:w}}function Bn(e,t,n,r,i,a,o){let s=t.x-e.x,c=t.y-e.y;if(!(Math.hypot(s,c)>0))return null;let l=c,u=-s,d=[e.x+s*o[0]+l*o[1],e.y+c*o[0]+u*o[1]],f=[e.x+s*o[2]+l*o[3],e.y+c*o[2]+u*o[3]],p=[d[0]-e.x,d[1]-e.y],m=[f[0]-t.x,f[1]-t.y],h=Math.hypot(p[0],p[1]),g=Math.hypot(m[0],m[1]);if(!(h>0&&g>0))return null;let _=Qn(e,p[0]/h,-p[1]/h),v=Qn(t,m[0]/g,-m[1]/g);return _+v>=h+Math.hypot(f[0]-d[0],f[1]-d[1])+g?null:Vn([[e.x+p[0]*_/h,e.y+p[1]*_/h],d,f,[t.x+m[0]*v/g,t.y+m[1]*v/g]],n,r,i,a)}function Vn(e,t,n,r,i){let a=0;for(let t=1,n=e[0];t<=16;++t){let r=Yn(e,t/16);a+=Math.hypot(r[0]-n[0],r[1]-n[1]),n=r}let o=a-2*i;if(!(o>0))return null;let s=t?Rn(n,o,r):0,c=s>0&&(t===jn.from||t===jn.both),l=s>0&&(t===jn.to||t===jn.both),u=Math.hypot(...Xn(e,0)),d=Math.hypot(...Xn(e,1)),f=(i+(c?s:0))/u,p=1-(i+(l?s:0))/d;c&&(f=Hn(e,i/u,Math.min(f,1),s,1)),l&&(p=Hn(e,1-i/d,Math.max(p,0),s,0));let m=[],h=(t,n)=>{let r=Yn(e,t),i=Yn(e,n),a=r[0]-i[0],o=r[1]-i[1],s=Math.hypot(a,o);if(!(s>0))return;let c=.5*Mn*s;a/=s,o/=s,m.push([r[0],r[1],i[0]-o*c,i[1]+a*c,i[0]+o*c,i[1]-a*c])};c&&h(i/u,f),l&&h(1-i/d,p);let[g,_,v,y]=Zn(e,f,p);return{x1:g[0],y1:g[1],x2:y[0],y2:y[1],heads:m,curve:[_[0],_[1],v[0],v[1]]}}function Hn(e,t,n,r,i){let a=Yn(e,t),o=t=>{let n=Yn(e,t);return Math.hypot(n[0]-a[0],n[1]-a[1])-r},s=t,c=-r,l=i,u=o(i);if(!(u>0))return i;let d=Math.min(Math.max(n,Math.min(s,l)),Math.max(s,l)),f=0;for(let e=0;e<Nn;++e){let e=o(d);e>0?(l=d,u=e,f>0&&(c*=.5),f=1):(s=d,c=e,f<0&&(u*=.5),f=-1),d=s+(l-s)*c/(c-u)}return d}function Un(e,t,n,r,i,a,o,s){let c=t.x-e.x,l=t.y-e.y;if(!(Math.hypot(c,l)>0))return null;let u=Math.abs(c)>=Math.abs(l)?[Math.sign(c),0]:[0,Math.sign(l)],d=[-u[0],-u[1]],f=Qn(e,u[0],-u[1]),p=Qn(t,d[0],-d[1]),m=[e.x+u[0]*f,e.y+u[1]*f],h=[t.x+d[0]*p,t.y+d[1]*p];if(!(Math.hypot(h[0]-m[0],h[1]-m[1])>0))return null;if(o[0]===_n.curve){let e=Math.max(Math.abs((h[0]-m[0])*u[0]+(h[1]-m[1])*u[1])/2,Fn);return Vn([m,[m[0]+u[0]*e,m[1]+u[1]*e],[h[0]+d[0]*e,h[1]+d[1]*e],h],n,r,i,a)}return Kn(m,qn([h[0]-m[0],h[1]-m[1]],u,u,s,Math.max(2*s,Fn)),n,r,i,a)}function Wn(e,t,n,r,i,a,o,s){let c=o.length?o[0]:[t.x,t.y],l=o.length?o[o.length-1]:[e.x,e.y],u=(e,t)=>{if(o.length){let n=Gn(e,t);if(n)return n}let n=[t[0]-e.x,t[1]-e.y],r=Math.hypot(n[0],n[1]);if(!(r>0))return null;let i=Qn(e,n[0]/r,-n[1]/r);return[e.x+n[0]/r*i,e.y+n[1]/r*i]},d=u(e,c),f=u(t,l);return!d||!f?null:Kn(d,Jn([d,...o,f].map(e=>[e[0]-d[0],e[1]-d[1],e[2]]),s,e=>e),n,r,i,a)}function Gn(e,t){let n=t[0]-e.x,r=e.y-t[1],i=a(e.kind,e.hx,e.hy,e.corner),o=Math.abs(r)<e.hy,s=Math.abs(n)<e.hx;if(o&&(!s||Math.abs(n)*e.hy>=Math.abs(r)*e.hx)){let a=u(e.kind,0,r,e.hx,e.hy,i);return a&&[e.x+(n<0?a[0]:a[1]),t[1]]}if(s){let a=u(e.kind,1,n,e.hx,e.hy,i);return a&&[t[0],e.y-(r<0?a[0]:a[1])]}return null}function Kn(e,t,n,r,i,a){let o=t.long-2*a;if(!(o>0))return null;let s=n?Rn(r,o,i):0,c=s>0&&(n===jn.from||n===jn.both),l=s>0&&(n===jn.to||n===jn.both),u=a+(c?s:0),d=t.long-a-(l?s:0),f=n=>{let[r,i]=t.at(n);return[e[0]+r,e[1]+i]},p=[],m=(e,t)=>{let n=f(e),r=f(t),i=n[0]-r[0],a=n[1]-r[1],o=Math.hypot(i,a);if(!(o>0))return;let s=.5*Mn*o;i/=o,a/=o,p.push([n[0],n[1],r[0]-a*s,r[1]+i*s,r[0]+a*s,r[1]-i*s])};c&&m(a,u),l&&m(t.long-a,d);let h=[];t.corners.forEach(t=>{if(t.from<u||t.to>d)return;let n=[e[0]+t.point[0],e[1]+t.point[1]];t.to>t.from?h.push([`L`,...f(t.from)],[`Q`,...n,...f(t.to)]):h.push([`L`,...n])});let g=f(u),_=f(d);return h.push([`L`,..._]),{x1:g[0],y1:g[1],x2:_[0],y2:_[1],heads:p,route:h}}function qn(e,t,n,r,i){let a=([e,n])=>[e*t[0]+n*t[1],t[0]*n-t[1]*e],o=([e,n])=>[e*t[0]-n*t[1],e*t[1]+n*t[0]],s=a(e),c=a(n),l;if(Math.abs(c[0])>.5){if(c[0]>0&&s[0]>=0)l=[[s[0]/2,0],[s[0]/2,s[1]]];else if(c[0]>0)l=[[i,0],[i,s[1]/2],[s[0]-i,s[1]/2],[s[0]-i,s[1]]];else{let e=Math.max(0,s[0])+i;l=[[e,0],[e,s[1]]]}}else{let e=c[1],t=s[1]*e;if(s[0]>0&&t>0)l=[[s[0],0]];else{let n=s[0]>0?s[0]/2:i,r=(t>0?t/2:t-i)*e;l=[[n,0],[n,r],[s[0],r]]}}return Jn([[0,0],...l,s],r,o)}function Jn(e,t,n){let r=e.length,i=e[r-1],a=[],o=[],s=[1,0];for(let t=0;t<r-1;++t){let n=e[t+1][0]-e[t][0],r=e[t+1][1]-e[t][1],i=Math.hypot(n,r);o.push(i),i>0&&(s=[n/i,r/i]),a.push(s)}let c=e.map((e,n)=>n===0||n===r-1?0:Math.min(e[2]>=0?e[2]:t,o[n-1]*(n===1?1:.5),o[n]*(n===r-2?1:.5))),l=c.map((e,t)=>t===0||t===r-1?0:e*(2-.3768*(1-a[t-1][0]*a[t][0]-a[t-1][1]*a[t][1]))),u=[],d=0;for(let t=0;t<r-1;++t)d+=o[t]-c[t]-c[t+1],t+1<r-1&&(u.push({point:n(e[t+1]),from:d,to:d+l[t+1]}),d+=l[t+1]);return{points:e.map(n),long:d,corners:u,at:t=>{let s=0;for(let i=0;i<r-1;++i){let u=a[i],d=o[i]-c[i]-c[i+1];if(i===r-2||t<=s+d){let r=c[i]+Math.min(Math.max(t-s,0),d);return n([e[i][0]+u[0]*r,e[i][1]+u[1]*r])}s+=d;let f=l[i+1];if(t<=s+f){let r=f>0?(t-s)/f:0,o=a[i+1],l=c[i+1],d=e[i+1];return n([d[0]+l*(r*r*o[0]-(1-r)*(1-r)*u[0]),d[1]+l*(r*r*o[1]-(1-r)*(1-r)*u[1])])}s+=f}return n(i)}}}function Yn(e,t){let n=1-t,r=n*n*n,i=3*n*n*t,a=3*n*t*t,o=t*t*t;return[r*e[0][0]+i*e[1][0]+a*e[2][0]+o*e[3][0],r*e[0][1]+i*e[1][1]+a*e[2][1]+o*e[3][1]]}function Xn(e,t){let n=1-t;return[0,1].map(r=>3*n*n*(e[1][r]-e[0][r])+6*n*t*(e[2][r]-e[1][r])+3*t*t*(e[3][r]-e[2][r]))}function Zn(e,t,n){let r=(e,t)=>{let n=(e,n)=>[e[0]+(n[0]-e[0])*t,e[1]+(n[1]-e[1])*t],r=n(e[0],e[1]),i=n(e[1],e[2]),a=n(e[2],e[3]),o=n(r,i),s=n(i,a),c=n(o,s);return[[e[0],r,o,c],[c,s,a,e[3]]]},i=r(e,n)[0];return n>0?r(i,t/n)[1]:i}function Qn(e,n,r){return t(e.kind,n,r,e.hx,e.hy,a(e.kind,e.hx,e.hy,e.corner))}var $n=`
  uniform highp sampler2D outlines;
  uniform highp sampler2D endShapes;
  uniform vec2 endShapesSize;
  ${s}
  ${l}
  ${o}
  // The node of \`row\` as it is drawn: its half sides and the radius of its corners (scene
  // units), and its kind in \`kind\`
  vec3 nodeShape(float row, vec4 position, out float kind) {
    float y = floor(row / positionsSize.x);
    float x = row - y * positionsSize.x;
    vec4 outline = texture2D(outlines, vec2((x + 0.5) / positionsSize.x, (y + 0.5) / positionsSize.y));
    vec4 center = modelViewProjection * vec4(position.xyz, 1.0);
    vec2 sides = sidesOf(outline.xy, position.w, outline.w, pixelsPerUnit(center.w));
    kind = kindOf(outline.z);
    return vec3(0.5 * sides, cornerOf(outline.z, sides));
  }
  // How far from its middle the node of \`row\` reaches towards \`toward\` (a direction in the
  // plane the node lies in), in scene units
  float reachOf(float row, vec4 position, vec2 toward) {
    float kind;
    vec3 shape = nodeShape(row, position, kind);
    return borderAlong(kind, vec2(toward.x, toward.y * upright), shape);
  }
  // Where a route that comes straight from \`p\` (from the node's middle, in the plane's terms)
  // meets the node of \`row\`, when \`p\` is level with its outline or over or under it: the
  // outline's point on the nearer side at its height, or at its x (straightOn() in JS says
  // more). False when it is neither
  bool straightOn(float row, vec4 position, vec2 p, out vec2 at) {
    float kind;
    vec3 shape = nodeShape(row, position, kind);
    // (in the shape's terms, y up)
    vec2 q = vec2(p.x, p.y * upright);
    bool level = abs(q.y) < shape.y, over = abs(q.x) < shape.x;
    at = vec2(0.0);
    if (level && (!over || abs(q.x) * shape.y >= abs(q.y) * shape.x)) {
      vec2 span = borderAcross(kind, 0.0, q.y, shape);
      if (span.x > span.y) return false;
      at = vec2(q.x < 0.0 ? span.x : span.y, p.y);
      return true;
    }
    if (over) {
      vec2 span = borderAcross(kind, 1.0, q.x, shape);
      if (span.x > span.y) return false;
      at = vec2(p.x, (q.y < 0.0 ? span.x : span.y) * upright);
      return true;
    }
    return false;
  }
  vec4 endTexel(float i) {
    float y = floor(i / endShapesSize.x);
    float x = i - y * endShapesSize.x;
    return texture2D(endShapes, vec2((x + 0.5) / endShapesSize.x, (y + 0.5) / endShapesSize.y));
  }
  // Where an end is: the middle of its node, or of a shape of it (\`end\`: x, y from the node's
  // middle, width, height; a width below 0: the node itself)
  vec3 endPoint(vec3 middle, vec4 end) {
    return end.z < 0.0 ? middle : inNodePlane(middle, vec2(end.x, end.y * upright));
  }
  // 2D: the drawing's box out to its nodes' sides (left, bottom, right, top; empty in 3D)
  uniform vec4 drawing;
  // How far the point \`at\` (scene units) is past the drawing's box, across and up: 0 inside it
  float pastDrawing(vec2 at) {
    if (drawing.z < drawing.x) return 0.0;
    vec2 past = max(drawing.xy - at, 0.0) + max(at - drawing.zw, 0.0);
    return past.x + past.y;
  }
  // How far a curve that leaves an end the way \`face\` goes on that way before it turns to the
  // other end, \`toward\` from it (both in the plane's terms): half as far as the other end lies
  // along that way, ahead or behind, and at least \`least\`. Two ends that face each other give
  // the S of a tree drawn left to right, as steep as the ends are far apart across it: a curve
  // that went on for half the whole way overshot the other end and swung back to it
  float curveReach(vec2 toward, vec2 face, float least) {
    return max(0.5 * abs(dot(toward, face)), least);
  }
  // What an end at \`at\` that faces \`face\` costs against one at \`other\` that faces
  // \`otherFace\` (ways in the marks' terms, y up; 0: none): the way between them, and when
  // \`facing\`:
  // - as much again for each that faces away from the other;
  // - how far the link's curve would reach past the drawing where it leaves its ends (as far
  //   as curveReach() reaches out). Two ends one above the other have a pair on their left and
  //   one on their right that cost the same, and the link goes around on the side that stays in
  //   the drawing, not out of the screen.
  float endCost(vec3 at, vec2 face, vec3 other, vec2 otherFace, bool facing) {
    vec3 way = other - at;
    float cost = length(way);
    if (!facing) return cost;
    vec2 run = vec2(dot(way, sideOf()), dot(way, topOf()) * upright);
    float least = -1e-4 * cost;
    float stub = ${Fn.toFixed(1)} * pixelRatio / pixelsPerUnit((modelViewProjection * vec4(at, 1.0)).w);
    float out0 = pastDrawing(at.xy + curveReach(run, face, stub) * vec2(face.x, face.y * upright));
    float out1 = pastDrawing(other.xy + curveReach(-run, otherFace, stub) * vec2(otherFace.x, otherFace.y * upright));
    return cost * (1.0 + (dot(face, run) < least ? 1.0 : 0.0) + (dot(otherFace, -run) < least ? 1.0 : 0.0)) + out0 + out1;
  }
  // Of the \`count\` shapes from \`first\` that a link may end at, at the node at \`at\`, the one
  // that costs least against the end at \`other\` (endCost()): x, y, width, height (a width below
  // 0: the node itself), and in \`more\` its outline (x) and the way it faces (y, z)
  vec4 endAgainst(float first, float count, vec3 at, vec3 other, vec2 otherFace, bool facing, out vec4 more) {
    vec4 best = vec4(0.0, 0.0, -1.0, -1.0);
    more = vec4(0.0);
    float least = -1.0;
    for (int i = 0; i < 16; ++i) {
      if (float(i) >= count) break;
      float texel = 2.0 * (first + float(i));
      vec4 shape = endTexel(texel);
      vec4 extra = endTexel(texel + 1.0);
      float cost = endCost(endPoint(at, shape), extra.yz, other, otherFace, facing);
      if (least < 0.0 || cost < least) {
        least = cost;
        best = shape;
        more = extra;
      }
    }
    return best;
  }
  // Where a link ends at its two nodes (\`places\`: see above): the pair that costs least
  // (endCost()), found in three rounds as endAgainst() gives them (its to end against its from
  // node's middle, its from end against that, and its to end again). The rounds change one end
  // at a time. When the ends face a way (\`facing\`), what a pair costs depends on both ends
  // together, and two tables one above the other could be left with the pair on their left when
  // the pair on their right costs less: up to ${Pn} pairs, those links try them all
  void endPair(vec4 places, vec3 from, vec3 to, bool facing, out vec4 end0, out vec4 end1, out vec4 more0, out vec4 more1) {
    end0 = vec4(0.0, 0.0, -1.0, -1.0);
    end1 = end0;
    more0 = vec4(0.0);
    more1 = more0;
    float pairs = places.y * places.w;
    if (facing && pairs > 0.0 && pairs <= ${Pn}.0) {
      float least = -1.0;
      for (int k = 0; k < ${Pn}; ++k) {
        if (float(k) >= pairs) break;
        float i = floor((float(k) + 0.5) / places.w);
        float j = float(k) - i * places.w;
        float texel0 = 2.0 * (places.x + i), texel1 = 2.0 * (places.z + j);
        vec4 shape0 = endTexel(texel0), extra0 = endTexel(texel0 + 1.0);
        vec4 shape1 = endTexel(texel1), extra1 = endTexel(texel1 + 1.0);
        float cost = endCost(endPoint(from, shape0), extra0.yz, endPoint(to, shape1), extra1.yz, facing);
        if (least < 0.0 || cost < least) {
          least = cost;
          end0 = shape0;
          more0 = extra0;
          end1 = shape1;
          more1 = extra1;
        }
      }
      return;
    }
    if (places.w > 0.0) end1 = endAgainst(places.z, places.w, to, from, vec2(0.0), facing, more1);
    if (places.y > 0.0) end0 = endAgainst(places.x, places.y, from, endPoint(to, end1), more1.yz, facing, more0);
    if (places.y > 0.0 && places.w > 1.0) end1 = endAgainst(places.z, places.w, to, endPoint(from, end0), more0.yz, facing, more1);
  }
  // An end that is a line (a shape with one side 0: a card's whole edge) is where the link ends
  // at the point of it nearest \`other\`, so the links that leave one edge for different nodes
  // spread along it, in the order of the nodes they go to. That point is the end then (size 0).
  // Any other end is as it was
  vec4 onEndLine(vec3 middle, vec4 end, vec3 other) {
    bool across = end.z > 0.0 && end.w == 0.0, up = end.w > 0.0 && end.z == 0.0;
    if (!across && !up) return end;
    vec3 way = other - middle;
    vec2 to = vec2(dot(way, sideOf()), dot(way, topOf()) * upright);
    if (across) return vec4(clamp(to.x, end.x - 0.5 * end.z, end.x + 0.5 * end.z), end.y, 0.0, 0.0);
    return vec4(end.x, clamp(to.y, end.y - 0.5 * end.w, end.y + 0.5 * end.w), 0.0, 0.0);
  }
  // How far from where the link ends at a node (its middle, or a shape of its own) it meets the
  // border there, in scene units
  float endReach(float row, vec4 position, vec4 end, float outline, vec2 toward) {
    if (end.z < 0.0) return reachOf(row, position, toward);
    return borderAlong(kindOf(outline), vec2(toward.x, toward.y * upright), vec3(0.5 * end.zw, cornerOf(outline, end.zw)));
  }
  // To the left of a way in the plane of the nodes, as long as the way is in that plane
  vec3 leftOf(vec3 way) {
    return sideOf() * -dot(way, topOf()) + topOf() * dot(way, sideOf());
  }
  float inPlaneLength(vec3 way) {
    return length(vec2(dot(way, sideOf()), dot(way, topOf())));
  }
#ifdef LINK_ROUTES
  // (the most points of a route: an elbow has 6, a path through points two more than it runs
  // through, ROUTE_MOST as linkPrograms() of programs.js defines it)
#ifndef ROUTE_MOST
#define ROUTE_MOST 6
#endif
  // An elbow, or a path through points, set by linkCurve() (\`elbowed\`): from 2 to ROUTE_MOST
  // points (\`elbowCount\`) from where it leaves its from node's border (\`elbowOrigin\`), in its
  // own terms in the nodes' plane (x the way it leaves, \`elbowAxis\` in the plane's terms; y to
  // the left of that). The ways and lengths of the straight pieces between them, the radius of
  // each point's corner (0 at the ends) and how long the corner is. It crosses the depth between
  // its ends (\`elbowDepth\`) evenly
  bool elbowed;
  vec3 elbowOrigin;
  vec3 elbowDepth;
  vec2 elbowAxis;
  float elbowCount;
  float elbowLong;
  vec2 elbowP[ROUTE_MOST];
  // (one more than there are pieces, so no index runs past them)
  vec2 elbowD[ROUTE_MOST];
  float elbowSeg[ROUTE_MOST - 1];
  float elbowR[ROUTE_MOST];
  float elbowBend[ROUTE_MOST];
  // (the radius each corner asks for, scene units; below 0: the link's)
  float elbowAsk[ROUTE_MOST];
  // The points links run through (pathOf() of links.js: x, y, z, the radius of the corner there
  // or -1), a texel each
  uniform highp sampler2D throughPoints;
  uniform vec2 throughPointsSize;
  vec4 throughTexel(float i) {
    float y = floor(i / throughPointsSize.x);
    float x = i - y * throughPointsSize.x;
    return texture2D(throughPoints, vec2((x + 0.5) / throughPointsSize.x, (y + 0.5) / throughPointsSize.y));
  }
  vec3 throughPoint(float i) {
    return throughTexel(i).xyz;
  }
  void elbowShape(float radius);
  // The elbow that leaves along \`a\` and comes to \`q\` (from where it leaves, both in the plane's
  // terms) moving along \`b\`, with corners of \`radius\`, turning \`stub\` out where it has to go
  // back: worked out as if it left along x (elbowRoute() of arrows.js is the same in JS)
  void elbowRoute(vec3 origin, vec3 depth, vec2 q, vec2 a, vec2 b, float radius, float stub) {
    elbowed = true;
    elbowOrigin = origin;
    elbowDepth = depth;
    elbowAxis = a;
    vec2 to = vec2(dot(q, a), a.x * q.y - a.y * q.x);
    vec2 arrive = vec2(dot(b, a), a.x * b.y - a.y * b.x);
    // (the points after the last are the end too)
    for (int i = 0; i < ROUTE_MOST; ++i) {
      elbowP[i] = to;
      elbowAsk[i] = -1.0;
    }
    elbowP[0] = vec2(0.0);
    if (abs(arrive.x) > 0.5) {
      if (arrive.x > 0.0 && to.x >= 0.0) {
        // Across: out halfway, over, and on
        elbowCount = 4.0;
        elbowP[1] = vec2(0.5 * to.x, 0.0);
        elbowP[2] = vec2(0.5 * to.x, to.y);
      } else if (arrive.x > 0.0) {
        // Behind: out, over halfway, back past the end, over, and in
        elbowCount = 6.0;
        elbowP[1] = vec2(stub, 0.0);
        elbowP[2] = vec2(stub, 0.5 * to.y);
        elbowP[3] = vec2(to.x - stub, 0.5 * to.y);
        elbowP[4] = vec2(to.x - stub, to.y);
      } else {
        // Around: out past both, over, and back in
        float x = max(0.0, to.x) + stub;
        elbowCount = 4.0;
        elbowP[1] = vec2(x, 0.0);
        elbowP[2] = vec2(x, to.y);
      }
    } else {
      // A turn: as if it came in moving up (\`s\` mirrors it)
      float s = arrive.y;
      float y = to.y * s;
      if (to.x > 0.0 && y > 0.0) {
        elbowCount = 3.0;
        elbowP[1] = vec2(to.x, 0.0);
      } else {
        float x = to.x > 0.0 ? 0.5 * to.x : stub;
        float over = (y > 0.0 ? 0.5 * y : y - stub) * s;
        elbowCount = 5.0;
        elbowP[1] = vec2(x, 0.0);
        elbowP[2] = vec2(x, over);
        elbowP[3] = vec2(to.x, over);
      }
    }
    elbowShape(radius);
  }
  // A path through \`count\` points of the scene from \`first\` (throughPoint()), from \`origin\`
  // (where it leaves its from end) to \`q\` (its to end, from there, in the plane's terms), with
  // corners of \`radius\`: in the plane's own terms (its x is the plane's)
  void throughRoute(vec3 origin, vec3 depth, vec2 q, float first, float count, float radius) {
    elbowed = true;
    elbowOrigin = origin;
    elbowDepth = depth;
    elbowAxis = vec2(1.0, 0.0);
    for (int i = 0; i < ROUTE_MOST; ++i) {
      elbowP[i] = q;
      elbowAsk[i] = -1.0;
    }
    elbowP[0] = vec2(0.0);
    float inner = min(count, float(ROUTE_MOST - 2));
    elbowCount = inner + 2.0;
    for (int i = 0; i < ROUTE_MOST - 2; ++i) {
      if (float(i) >= inner) break;
      vec4 point = throughTexel(first + float(i));
      vec3 way = point.xyz - origin;
      elbowP[i + 1] = vec2(dot(way, sideOf()), dot(way, topOf()));
      elbowAsk[i + 1] = point.w;
    }
    elbowShape(radius);
  }
  // The rest of an elbow from its points (elbowP, elbowCount): the ways and lengths of its pieces,
  // its corners and its length
  void elbowShape(float radius) {
    vec2 last = vec2(1.0, 0.0);
    for (int j = 0; j < ROUTE_MOST - 1; ++j) {
      vec2 way = elbowP[j + 1] - elbowP[j];
      float size = length(way);
      elbowSeg[j] = size;
      // (a piece of no length goes the way the one before it went)
      elbowD[j] = size > 0.0 ? way / size : last;
      last = elbowD[j];
    }
    elbowD[ROUTE_MOST - 1] = last;
    elbowR[0] = 0.0;
    elbowR[ROUTE_MOST - 1] = 0.0;
    elbowBend[0] = 0.0;
    elbowBend[ROUTE_MOST - 1] = 0.0;
    for (int i = 1; i < ROUTE_MOST - 1; ++i) {
      // As round as asked, unless a piece beside it is shorter: a piece at an end gives the corner
      // all of itself, one between two corners half
      float before = elbowSeg[i - 1] * (i == 1 ? 1.0 : 0.5);
      float after = elbowSeg[i] * (float(i) == elbowCount - 2.0 ? 1.0 : 0.5);
      float asked = elbowAsk[i] >= 0.0 ? elbowAsk[i] : radius;
      elbowR[i] = float(i) < elbowCount - 1.0 ? min(asked, min(before, after)) : 0.0;
      // (a corner is a quadratic: 1.62 radii long where it turns a right angle)
      elbowBend[i] = elbowR[i] * (2.0 - 0.3768 * (1.0 - dot(elbowD[i - 1], elbowD[i])));
    }
    elbowLong = 0.0;
    for (int j = 0; j < ROUTE_MOST - 1; ++j) {
      if (float(j) >= elbowCount - 1.0) break;
      elbowLong += elbowSeg[j] - elbowR[j] - elbowR[j + 1] + elbowBend[j + 1];
    }
  }
  // The point of the elbow \`s\` along it, in its own terms, and the way it runs there (\`way\`).
  // With \`corner\` (a point, from 1) it is the point \`u\` across that corner (0 to 1) instead, so a
  // corner of no radius still turns: the sides of its line go round it
  vec2 elbowAt(float s, float corner, float u, out vec2 way) {
    float from = 0.0;
    for (int j = 0; j < ROUTE_MOST - 1; ++j) {
      vec2 d = elbowD[j];
      float straight = elbowSeg[j] - elbowR[j] - elbowR[j + 1];
      bool last = float(j) >= elbowCount - 2.0;
      bool there = corner == float(j + 1);
      if (corner < 0.5 && (last || s <= from + straight)) {
        way = d;
        return elbowP[j] + d * (elbowR[j] + clamp(s - from, 0.0, straight));
      }
      from += straight;
      float bend = elbowBend[j + 1];
      if (there || (corner < 0.5 && s <= from + bend)) {
        float v = there ? u : (bend > 0.0 ? (s - from) / bend : 0.0);
        vec2 next = elbowD[j + 1];
        way = normalize(mix(d, next, v));
        return elbowP[j + 1] + elbowR[j + 1] * (v * v * next - (1.0 - v) * (1.0 - v) * d);
      }
      from += bend;
    }
    way = elbowD[ROUTE_MOST - 2];
    return elbowP[ROUTE_MOST - 1];
  }
  // The same in the scene, \`way\` per unit of \`s\`
  vec3 elbowPoint(float s, float corner, float u, out vec3 way) {
    vec2 run;
    vec2 at = elbowAt(s, corner, u, run);
    vec2 left = vec2(-elbowAxis.y, elbowAxis.x);
    vec2 plane = elbowAxis * at.x + left * at.y;
    vec2 runs = elbowAxis * run.x + left * run.y;
    float share = elbowLong > 0.0 ? s / elbowLong : 0.0;
    way = sideOf() * runs.x + topOf() * runs.y + elbowDepth / max(elbowLong, 1e-6);
    return elbowOrigin + sideOf() * plane.x + topOf() * plane.y + elbowDepth * share;
  }
  // A link whose path follows the ways its ends face (path.x below 0: ROUTES of links.js). An end
  // faces out of the side of its node it is on (a shape's way, in \`more\`), or when it faces no
  // way, toward the other end along the way the link mostly runs. A curve (-1) leaves and enters
  // along them (curveReach()); an elbow (-2) runs in right angles, with round corners of path.y
  // (a length as linkLook() writes them)
  bool linkRoute(vec4 from, vec4 to, vec2 rows, vec4 path, vec3 start, vec3 finish, vec4 end0, vec4 end1, vec4 more0, vec4 more1, out vec3 q0, out vec3 q1, out vec3 q2, out vec3 q3) {
    vec3 side = sideOf(), top = topOf();
    vec3 line = finish - start;
    vec2 run = vec2(dot(line, side), dot(line, top));
    vec2 main = abs(run.x) >= abs(run.y) ? vec2(sign(run.x), 0.0) : vec2(0.0, sign(run.y));
    if (path.x < -2.5) {
      // Through points (-3): an end leaves the way it faces, or else toward the point nearest it.
      // An end at the node itself meets a point level with it, or over or under it, straight
      // (straightOn()): where a router brought the line in
      vec3 first = path.w > 0.0 ? throughPoint(path.z) : finish;
      vec3 last = path.w > 0.0 ? throughPoint(path.z + min(path.w, float(ROUTE_MOST - 2)) - 1.0) : start;
      vec2 toFirst = vec2(dot(first - start, side), dot(first - start, top));
      vec2 toLast = vec2(dot(last - finish, side), dot(last - finish, top));
      vec2 face0 = dot(more0.yz, more0.yz) > 0.0 ? vec2(more0.y, more0.z * upright) : (length(toFirst) > 0.0 ? normalize(toFirst) : main);
      vec2 face1 = dot(more1.yz, more1.yz) > 0.0 ? vec2(more1.y, more1.z * upright) : (length(toLast) > 0.0 ? normalize(toLast) : -main);
      vec2 meet;
      if (end0.z < 0.0 && path.w > 0.0 && straightOn(rows.x, from, toFirst, meet)) q0 = start + side * meet.x + top * meet.y;
      else q0 = start + (side * face0.x + top * face0.y) * endReach(rows.x, from, end0, more0.x, face0);
      if (end1.z < 0.0 && path.w > 0.0 && straightOn(rows.y, to, toLast, meet)) q3 = finish + side * meet.x + top * meet.y;
      else q3 = finish + (side * face1.x + top * face1.y) * endReach(rows.y, to, end1, more1.x, face1);
      vec3 span = q3 - q0;
      vec2 gone = vec2(dot(span, side), dot(span, top));
      if (length(gone) <= 1e-6 * length(line) && path.w < 0.5) return false;
      q1 = mix(q0, q3, 1.0 / 3.0);
      q2 = mix(q0, q3, 2.0 / 3.0);
      float scale = pixelsPerUnit((modelViewProjection * vec4(q0, 1.0)).w);
      float radius = path.y < 0.0 ? -path.y : path.y * pixelRatio / scale;
      throughRoute(q0, span - side * gone.x - top * gone.y, gone, path.z, path.w, radius);
      return elbowLong > 0.0;
    }
    // (in the plane's terms: the plane's y is a mark's times upright)
    vec2 face0 = dot(more0.yz, more0.yz) > 0.0 ? vec2(more0.y, more0.z * upright) : main;
    vec2 face1 = dot(more1.yz, more1.yz) > 0.0 ? vec2(more1.y, more1.z * upright) : -main;
    vec3 way0 = side * face0.x + top * face0.y, way1 = side * face1.x + top * face1.y;
    q0 = start + way0 * endReach(rows.x, from, end0, more0.x, face0);
    q3 = finish + way1 * endReach(rows.y, to, end1, more1.x, face1);
    vec3 span = q3 - q0;
    vec2 gone = vec2(dot(span, side), dot(span, top));
    float apart = length(gone);
    if (apart <= 1e-6 * length(line)) return false;
    float scale = pixelsPerUnit((modelViewProjection * vec4(q0, 1.0)).w);
    if (path.x > -1.5) {
      float least = ${Fn.toFixed(1)} * pixelRatio / scale;
      q1 = q0 + way0 * curveReach(gone, face0, least);
      q2 = q3 + way1 * curveReach(-gone, face1, least);
      return true;
    }
    q1 = mix(q0, q3, 1.0 / 3.0);
    q2 = mix(q0, q3, 2.0 / 3.0);
    float radius = path.y < 0.0 ? -path.y : path.y * pixelRatio / scale;
    elbowRoute(q0, span - side * gone.x - top * gone.y, gone, face0, -face1, radius, max(2.0 * radius, ${Fn.toFixed(1)} * pixelRatio / scale));
    return true;
  }
#else
  // (without routes no link is an elbow: see linkPrograms() of programs.js)
  const bool elbowed = false;
#endif
  bool linkCurve(vec4 from, vec4 to, vec2 rows, vec4 places, vec4 path, out vec3 q0, out vec3 q1, out vec3 q2, out vec3 q3) {
    vec4 end0, end1, more0, more1;
#ifdef LINK_ROUTES
    elbowed = false;
#endif
#ifdef LINK_ROUTES
    if (path.x < -2.5) {
      // A route through points ends where it comes nearest them: at the end that costs least
      // against its first point (and its last), as the ways they face count (endCost()). An end
      // that is a line (a row's side) is where the route meets it straight, as near as it can be
      vec3 first = path.w > 0.0 ? throughPoint(path.z) : to.xyz;
      vec3 last = path.w > 0.0 ? throughPoint(path.z + min(path.w, float(ROUTE_MOST - 2)) - 1.0) : from.xyz;
      end0 = vec4(0.0, 0.0, -1.0, -1.0);
      end1 = end0;
      more0 = vec4(0.0);
      more1 = more0;
      if (places.y > 0.0) end0 = onEndLine(from.xyz, endAgainst(places.x, places.y, from.xyz, first, vec2(0.0), true, more0), first);
      if (places.w > 0.0) end1 = onEndLine(to.xyz, endAgainst(places.z, places.w, to.xyz, last, vec2(0.0), true, more1), last);
    } else
#endif
    {
      endPair(places, from.xyz, to.xyz, path.x < 0.0, end0, end1, more0, more1);
      end0 = onEndLine(from.xyz, end0, endPoint(to.xyz, end1));
      end1 = onEndLine(to.xyz, end1, endPoint(from.xyz, end0));
    }
    vec3 start = endPoint(from.xyz, end0);
    vec3 finish = endPoint(to.xyz, end1);
    vec3 line = finish - start;
    float length3 = length(line);
    // The link as it runs in the plane the nodes lie in: it leaves a node where it crosses the
    // node's border there. A link that leans into the depth is under the node for longer, and
    // one that runs straight into it is under its nodes all the way. A route through points runs
    // where its points are, even back to its own node (a loop). (linkRoute() is called in one
    // place only: a shader compiler copies a function into every place that calls it, and this
    // one is long)
#ifdef LINK_ROUTES
    bool runsThrough = path.x < -2.5 && path.w > 0.0;
#else
    const bool runsThrough = false;
#endif
    if (!runsThrough && (length3 <= 0.0 || inPlaneLength(line) <= 1e-6 * length3)) return false;
#ifdef LINK_ROUTES
    if (path.x < 0.0) return linkRoute(from, to, rows, path, start, finish, end0, end1, more0, more1, q0, q1, q2, q3);
#endif
    vec3 c1 = start + line * path.x + leftOf(line) * path.y;
    vec3 c2 = start + line * path.z + leftOf(line) * path.w;
    // ...the way the curve leaves it
    vec3 out0 = c1 - start, out1 = c2 - finish;
    float plane0 = inPlaneLength(out0), plane1 = inPlaneLength(out1);
    if (plane0 <= 1e-6 * length3 || plane1 <= 1e-6 * length3) return false;
    float reach0 = endReach(rows.x, from, end0, more0.x, vec2(dot(out0, sideOf()), dot(out0, topOf())) / plane0);
    float reach1 = endReach(rows.y, to, end1, more1.x, vec2(dot(out1, sideOf()), dot(out1, topOf())) / plane1);
    // (nothing shows when the nodes take all of it: as much as its control points go)
    if (reach0 + reach1 >= plane0 + inPlaneLength(c2 - c1) + plane1) return false;
    q0 = start + out0 * (reach0 / plane0);
    q3 = finish + out1 * (reach1 / plane1);
    // A straight link runs evenly between its borders; a curve keeps its control points
    bool straight = path.y == 0.0 && path.w == 0.0;
    q1 = straight ? mix(q0, q3, 1.0 / 3.0) : c1;
    q2 = straight ? mix(q0, q3, 2.0 / 3.0) : c2;
    return true;
  }
  vec3 bezier(vec3 q0, vec3 q1, vec3 q2, vec3 q3, float t) {
    float s = 1.0 - t;
    return s * s * s * q0 + 3.0 * s * s * t * q1 + 3.0 * s * t * t * q2 + t * t * t * q3;
  }
  // The way it runs at t (its derivative)
  vec3 bezierSlope(vec3 q0, vec3 q1, vec3 q2, vec3 q3, float t) {
    float s = 1.0 - t;
    return 3.0 * s * s * (q1 - q0) + 6.0 * s * t * (q2 - q1) + 3.0 * t * t * (q3 - q2);
  }
  // The point of the link at t (0 where it leaves its from node's border, 1 where it meets its to
  // node's) and the way it runs there, per unit of t: on its cubic, or evenly along its elbow
  vec3 linkPoint(vec3 q0, vec3 q1, vec3 q2, vec3 q3, float t) {
#ifdef LINK_ROUTES
    if (elbowed) {
      vec3 way;
      return elbowPoint(t * elbowLong, 0.0, 0.0, way);
    }
#endif
    return bezier(q0, q1, q2, q3, t);
  }
  vec3 linkSlope(vec3 q0, vec3 q1, vec3 q2, vec3 q3, float t) {
#ifdef LINK_ROUTES
    if (elbowed) {
      vec3 way;
      elbowPoint(t * elbowLong, 0.0, 0.0, way);
      return way * elbowLong;
    }
#endif
    return bezierSlope(q0, q1, q2, q3, t);
  }
#ifdef LINK_ROUTES
  // The point of an elbow for the vertex \`v\` of a line drawn in \`pieces\` pieces: its first at
  // the start, as many on each corner as the pieces allow (up to 7), the rest at its end, held to
  // the part that shows (\`range\`, two shares of it), so a corner is drawn in as many pieces
  // however long the link is (6 in an elbow's 32). Its t
  float elbowVertex(float v, float pieces, vec2 range, out vec3 here, out vec3 way) {
    float corner = 0.0, u = 0.0;
    float s = v < 0.5 ? 0.0 : elbowLong;
    float from = 0.0;
    float each = clamp(floor((pieces - 1.0) / max(elbowCount - 2.0, 1.0)), 2.0, 7.0);
    for (int j = 0; j < ROUTE_MOST - 2; ++j) {
      from += elbowSeg[j] - elbowR[j] - elbowR[j + 1];
      float first = 1.0 + each * float(j);
      if (v >= first && v < first + each && float(j) < elbowCount - 2.0) {
        corner = float(j + 1);
        u = (v - first) / (each - 1.0);
        s = from + u * elbowBend[j + 1];
      }
      from += elbowBend[j + 1];
    }
    float lo = range.x * elbowLong, hi = range.y * elbowLong;
    if (s < lo || s > hi) {
      corner = 0.0;
      s = clamp(s, lo, hi);
    }
    here = elbowPoint(s, corner, u, way);
    return elbowLong > 0.0 ? s / elbowLong : 0.0;
  }
#endif
`,er=`
  uniform float upright;
  // Room between a link and its node's border (a length as linkLook() writes it)
  uniform float gap;
  attribute vec2 ends;
  attribute float arrow;
  // width, head, dash on, dash off (lengths as linkLook() writes them)
  attribute vec4 look;
  attribute vec4 places;
  attribute vec4 path;
  ${kn}
  ${$n}
  // A head's length in pixels where a scene unit is \`scale\` pixels, on a line \`width\` pixels
  // wide of which \`shown\` pixels show (0: no head)
  float headOf(float scale, float width, float shown) {
    float size = look.y != 0.0 ? pixelsOf(look.y, scale) : max(${9 .toFixed(1)} * pixelRatio, 4.0 * width);
    size = min(size, 0.5 * shown);
    return ${Mn.toFixed(4)} * size > width + 0.5 ? size : 0.0;
  }
  bool isStraight() {
    return path.x >= 0.0 && path.y == 0.0 && path.w == 0.0;
  }
  vec2 onScreen(vec4 clip) {
    return resolution * (0.5 * clip.xy / clip.w + 0.5);
  }
  // How the curve runs on the screen where its point is \`clip\` and its slope \`slope\`: pixels
  // per unit of t, the way
  vec2 screenSlope(vec3 slope, vec4 clip) {
    vec4 s = modelViewProjection * vec4(slope, 0.0);
    return 0.5 * resolution * (s.xy * clip.w - clip.xy * s.w) / (clip.w * clip.w);
  }
  // The point at t as clip coordinates. On a straight link t is a share of the way on the
  // screen, which in a view with depth is not the same share of the way in the scene
  vec4 clipAt(vec3 q0, vec3 q1, vec3 q2, vec3 q3, vec4 clip0, vec4 clip1, float t) {
    if (isStraight()) return mix(clip0, clip1, t * clip0.w / mix(clip1.w, clip0.w, t));
    return modelViewProjection * vec4(linkPoint(q0, q1, q2, q3, t), 1.0);
  }
  // A head is as long on the screen as it should be: its base is where the curve is \`head\`
  // pixels from the tip at tipAt, toward the curve's end \`farEnd\`, found from the guess baseAt
  // by the Illinois method (fitHead() in JS, which says why)
  float fitHead(vec3 q0, vec3 q1, vec3 q2, vec3 q3, vec4 clip0, vec4 clip1, float tipAt, float baseAt, float farEnd, float head) {
    vec2 tip = onScreen(clipAt(q0, q1, q2, q3, clip0, clip1, tipAt));
    float near = tipAt, offNear = -head, far = farEnd;
    float offFar = length(onScreen(clipAt(q0, q1, q2, q3, clip0, clip1, farEnd)) - tip) - head;
    if (offFar <= 0.0) return farEnd;
    float t = baseAt, side = 0.0;
    for (int i = 0; i < ${Nn}; i++) {
      float off = length(onScreen(clipAt(q0, q1, q2, q3, clip0, clip1, t)) - tip) - head;
      if (off > 0.0) {
        far = t;
        offFar = off;
        if (side > 0.5) offNear *= 0.5;
        side = 1.0;
      } else {
        near = t;
        offNear = off;
        if (side < -0.5) offFar *= 0.5;
        side = -1.0;
      }
      t = near + (far - near) * offNear / (offNear - offFar);
    }
    return t;
  }
  void fitHeads(vec3 q0, vec3 q1, vec3 q2, vec3 q3, vec4 clip0, vec4 clip1, vec2 heads, inout vec4 part) {
    if (heads.x > 0.0) part.x = fitHead(q0, q1, q2, q3, clip0, clip1, part.z, part.x, 1.0, heads.x);
    if (heads.y > 0.0) part.y = fitHead(q0, q1, q2, q3, clip0, clip1, part.w, part.y, 0.0, heads.y);
  }
  bool linkEnds(vec4 from, vec4 to, out vec3 q0, out vec3 q1, out vec3 q2, out vec3 q3, out vec4 clip0, out vec4 clip1, out float pixels, out vec4 part, out vec2 heads, out vec2 wide) {
    if (!linkCurve(from, to, ends, places, path, q0, q1, q2, q3)) return false;
    clip0 = modelViewProjection * vec4(q0, 1.0);
    clip1 = modelViewProjection * vec4(q3, 1.0);
    vec2 screen0 = onScreen(clip0);
    pixels = length(onScreen(clip1) - screen0);
    float speed0 = pixels, speed1 = pixels;
#ifdef LINK_ROUTES
    if (elbowed) {
      // (t runs evenly along an elbow)
      pixels = elbowLong * 0.5 * (pixelsPerUnit(clip0.w) + pixelsPerUnit(clip1.w));
      speed0 = pixels;
      speed1 = pixels;
    } else
#endif
    if (!isStraight()) {
      // A curve is about as long as the mean of its chord and the path of its control points
      // (Gravesen)
      vec2 screen1 = onScreen(modelViewProjection * vec4(q1, 1.0)), screen2 = onScreen(modelViewProjection * vec4(q2, 1.0));
      pixels = 0.5 * (pixels + length(screen1 - screen0) + length(screen2 - screen1) + length(onScreen(clip1) - screen2));
      // (pixels into t by how fast the curve runs at each end)
      speed0 = length(screenSlope(3.0 * (q1 - q0), clip0));
      speed1 = length(screenSlope(3.0 * (q3 - q2), clip1));
    }
    float scale0 = pixelsPerUnit(clip0.w), scale1 = pixelsPerUnit(clip1.w);
    float gap0 = pixelsOf(gap, scale0), gap1 = pixelsOf(gap, scale1);
    float shown = pixels - gap0 - gap1;
    if (shown <= 0.0) return false;
    wide = vec2(pixelsOf(look.x, scale0), pixelsOf(look.x, scale1));
    heads = vec2(0.0);
    if (arrow > 1.5) heads.x = headOf(scale0, wide.x, shown);
    if (arrow > 0.5 && (arrow < 1.5 || arrow > 2.5)) heads.y = headOf(scale1, wide.y, shown);
    speed0 = max(speed0, 1e-6);
    speed1 = max(speed1, 1e-6);
    // (held to the curve: where it bends hard at an end, pixels into t is only a guess)
    part = clamp(vec4((gap0 + heads.x) / speed0, 1.0 - (gap1 + heads.y) / speed1, gap0 / speed0, 1.0 - gap1 / speed1), 0.0, 1.0);
    bool curved = !isStraight();
#ifdef LINK_ROUTES
    if (elbowed) curved = false;
#endif
    if (curved) fitHeads(q0, q1, q2, q3, clip0, clip1, heads, part);
    return true;
  }
`,tr=`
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
`,nr=`
  uniform vec3 fog;
  float fogOf(float w) {
    if (fog.z >= 1.0) return 1.0;
    return mix(1.0, fog.z, clamp((w - fog.x) / max(fog.y - fog.x, 1e-6), 0.0, 1.0));
  }
`,rr=`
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
`;function ir(e,t){return!t&&e[0]*e[5]-e[4]*e[1]<0?-1:1}var ar=`
  ${rr}
  // Sizes of flagged nodes: x scales the node, y is the smallest diameter in pixels
  uniform vec2 pointedSize;
  uniform vec2 selectedSize;
  // Smallest diameter, in pixels, of the smallest node (0: none); bigger nodes keep their order:
  // a node size/baseSize times as big is at least sqrt of that times minSize wide
  uniform float minSize;
  uniform float baseSize;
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
  // A node's outline as the view passes it: its kind (KINDS of shapes.js), and for a box the
  // radius of its corners as a share of its shorter side after the point (1.25: a box whose
  // corners take a quarter)
  float kindOf(float outline) {
    return floor(outline + 0.001);
  }
  // The radius of the corners: a disc's are half its side, a box's its own share, the others
  // have none
  float cornerOf(float outline, vec2 sides) {
    float kind = kindOf(outline);
    return (kind < 0.5 ? 0.5 : kind < 1.5 ? clamp(outline - kind, 0.0, 0.5) : 0.0) * min(sides.x, sides.y);
  }
`,or=`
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
  ${nr}
  ${tr}
  ${ar}
  attribute vec2 point; // corner of the quad, per vertex
  attribute float row;  // per node
  // A dot: its diameter and 0. A node with sides: its width and height. In scene units
  attribute vec2 shape;
  // The outline drawn in that room (KINDS of shapes.js, and a box's corners after the point)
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
    vKind = kindOf(kind);
  }`,sr=`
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
  ${s}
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
  }`,cr=`
  precision highp float;
  uniform mat4 modelViewProjection;
  uniform vec2 resolution;
  uniform float pass;
  // Alpha (at least) of links that touch a selected or pointed-at node, and their color (alpha 0:
  // they keep their own)
  uniform float litAlpha;
  uniform vec4 litColor;
  uniform float dimAlpha;
  ${nr}
  ${tr}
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
`,lr=`
  ${cr}
  ${ar}
  ${er}
  // How many pieces a curve is drawn in (a straight link is one: see curveStrip())
  uniform float segments;
  // In pixels: how far from the middle of the line, and the line's width
  varying float vAcross;
  varying float vWidth;
  // The dashes, on and off in pixels (0: solid), and where along the line (see below)
  varying vec2 vDash;
  varying vec2 vAlong;
  void main() {
    vec4 from = positionOf(ends.x);
    vec4 to = positionOf(ends.y);
    bool straight = isStraight();
    vec3 q0, q1, q2, q3;
    vec4 clip0, clip1, part;
    float pixels;
    vec2 heads, wide;
    if (!inPass(from, to) || !linkEnds(from, to, q0, q1, q2, q3, clip0, clip1, pixels, part, heads, wide)) {
      gl_Position = NOWHERE;
      return;
    }
    float t;
    vec4 clip;
    vec2 along;
#ifdef LINK_ROUTES
    if (elbowed) {
      // (its pieces go to its corners: see elbowVertex())
      vec3 here, way;
      t = elbowVertex(point.y, segments, part.xy, here, way);
      clip = modelViewProjection * vec4(here, 1.0);
      along = normalize(screenSlope(way, clip));
    } else
#endif
    {
      // (a straight link is the first piece: the pieces after it, a curve's, shrink to its end)
      t = mix(part.x, part.y, straight ? min(point.y, 1.0) : point.y / segments);
      clip = clipAt(q0, q1, q2, q3, clip0, clip1, t);
      along = normalize(straight ? onScreen(clip1) - onScreen(clip0) : screenSlope(bezierSlope(q0, q1, q2, q3, t), clip));
    }
    // Half a pixel wider on each side, for the smoothed sides
    vWidth = mix(wide.x, wide.y, t);
    vAcross = (vWidth + 1.0) * point.x;
    vec2 pt = onScreen(clip) + vec2(-along.y, along.x) * vAcross;
    gl_Position = vec4(clip.w * (2.0 * pt / resolution - 1.0), clip.z, clip.w);
    float scale = pixelsPerUnit(gl_Position.w);
    vDash = look.z == 0.0 ? vec2(0.0) : vec2(pixelsOf(look.z, scale), pixelsOf(look.w, scale));
    // Dashes are counted in pixels along the screen from where the line starts, but a varying is
    // interpolated over depth: it gets the pixels times w, and w, and the fragment divides
    vAlong = vec2((t - part.x) * pixels, 1.0) * gl_Position.w;
    vColor = linkColor(from, to, gl_Position.w);
  }`,ur=`
  ${cr}
  ${ar}
  ${er}
  uniform float tip;
  // In pixels: how far the fragment is from the head's base (toward the tip) and from its middle
  // line, the head's length and width, and the line's width
  varying vec2 vAt;
  varying vec2 vSize;
  varying float vWidth;
  void main() {
    vec4 from = positionOf(ends.x);
    vec4 to = positionOf(ends.y);
    vec3 q0, q1, q2, q3;
    vec4 clip0, clip1, part;
    float pixels;
    vec2 heads, wide;
    if (!inPass(from, to) || !linkEnds(from, to, q0, q1, q2, q3, clip0, clip1, pixels, part, heads, wide) || (tip > 0.5 ? heads.y : heads.x) <= 0.0) {
      gl_Position = NOWHERE;
      return;
    }
    // From where the line stops to its tip, past the gap
    vec4 clip = clipAt(q0, q1, q2, q3, clip0, clip1, tip > 0.5 ? part.w : part.z);
    vec2 at = onScreen(clip);
    vec2 toward = at - onScreen(clipAt(q0, q1, q2, q3, clip0, clip1, tip > 0.5 ? part.y : part.x));
    float size = length(toward);
    if (size <= 0.0) {
      gl_Position = NOWHERE;
      return;
    }
    toward /= size;
    vWidth = tip > 0.5 ? wide.y : wide.x;
    vSize = vec2(size, ${Mn.toFixed(4)} * size);
    vAt = vec2(mix(-1.0, size, point.y), (vSize.y + 2.0) * point.x);
    vec2 pt = at - toward * (size - vAt.x) + vec2(-toward.y, toward.x) * vAt.y;
    gl_Position = vec4(clip.w * (2.0 * pt / resolution - 1.0), clip.z, clip.w);
    vColor = linkColor(from, to, clip.w);
  }`,dr=`
  precision highp float;
  varying vec4 vColor;
  varying vec2 vAt;
  varying vec2 vSize;
  varying float vWidth;
  void main() {
    float halfWidth = 0.5 * vSize.y;
    // The distance to the head's slanted sides, below 0 inside it
    float side = (abs(vAt.y) * vSize.x + vAt.x * halfWidth - vSize.x * halfWidth) / length(vec2(vSize.x, halfWidth));
    // The line ends where the head begins: no smoothing where the two meet, so they neither
    // overlap nor part; the base is smoothed beside the line
    float base = abs(vAt.y) <= 0.5 * vWidth ? step(0.0, vAt.x) : clamp(vAt.x + 0.5, 0.0, 1.0);
    gl_FragColor = vec4(vColor.rgb, vColor.a * clamp(0.5 - side, 0.0, 1.0) * base);
  }`,fr=`
  precision highp float;
  varying vec4 vColor;
  varying float vAcross;
  varying float vWidth;
  varying vec2 vDash;
  varying vec2 vAlong;
  void main() {
    // the part of this pixel (one unit wide, centered here) that the line covers
    float coverage = clamp(0.5 * vWidth + 0.5 - abs(vAcross), 0.0, 1.0);
    if (vDash.x > 0.0) {
      // ...and of its dash: from the dash's start and end, or the next dash's start
      float period = vDash.x + vDash.y;
      float at = mod(vAlong.x / vAlong.y, period);
      coverage *= clamp(max(min(at, vDash.x - at), at - period) + 0.5, 0.0, 1.0);
    }
    gl_FragColor = vec4(vColor.rgb, vColor.a * coverage);
  }`,pr=[`modelViewProjection`,`positions`,`positionsSize`],mr=new Float32Array([-.5,-.5,-.5,.5,.5,.5,.5,.5,.5,-.5,-.5,-.5]),hr=new Float32Array([-.5,0,-.5,1,.5,1,-.5,0,.5,1,.5,0]);function gr(){let e=new Float32Array(260);for(let t=0;t<=64;++t)e.set([-.5,t,.5,t],4*t);return e}function _r(e,t){let n=an(e,or,sr,[`point`,`row`,`shape`,`kind`,`color`,`room`],pr.concat([`part`,`pass`,`resolution`,`upright`,`facing`,`pointedColor`,`pointedSize`,`selectedColor`,`selectedSize`,`dimAlpha`,`minSize`,`baseSize`,`fog`,`pointedRing`,`selectedRing`,`focusedRing`,`ringHalo`,`ringSize`])),r=sn(e,mr),i=n.attributes,a=n.uniforms;return{draw(o,s,c,l,u,d){o.count&&(e.useProgram(n.program),yr(e,a,s,c),e.uniform1f(a.pass,d),e.uniform2f(a.resolution,l.width,l.height),e.uniform4fv(a.pointedColor,u.pointedColor),e.uniform2fv(a.pointedSize,u.pointedSize),e.uniform4fv(a.selectedColor,u.selectedColor),e.uniform2fv(a.selectedSize,u.selectedSize),e.uniform1f(a.dimAlpha,u.dimAlpha),e.uniform1f(a.minSize,u.minSize||0),e.uniform4fv(a.pointedRing,u.pointedRing),e.uniform4fv(a.selectedRing,u.selectedRing),e.uniform4fv(a.focusedRing,u.focusedRing),e.uniform4fv(a.ringHalo,u.ringHalo),e.uniform2fv(a.ringSize,u.ringSize),e.uniform1f(a.baseSize,u.baseSize||1),e.uniform1f(a.upright,ir(c,s.hasDepth)),e.uniform1f(a.facing,+!!s.hasDepth),e.uniform3fv(a.fog,u.fog),un(e,t,i.point,r,2,e.FLOAT,!1,0),un(e,t,i.row,o.rows,1,e.FLOAT,!1,1),un(e,t,i.shape,o.shapes,2,e.FLOAT,!1,1),o.kinds?un(e,t,i.kind,o.kinds,1,e.FLOAT,!1,1):(e.disableVertexAttribArray(i.kind),e.vertexAttrib1f(i.kind,0)),un(e,t,i.color,o.colors,4,e.UNSIGNED_BYTE,!0,1),o.rooms?un(e,t,i.room,o.rooms,1,e.FLOAT,!1,1):(e.disableVertexAttribArray(i.room),e.vertexAttrib1f(i.room,0)),e.enable(e.DEPTH_TEST),e.depthFunc(e.LEQUAL),s.hasDepth?(e.uniform1f(a.part,1),t.drawArraysInstancedANGLE(e.TRIANGLES,0,6,o.count),e.depthMask(!1),e.uniform1f(a.part,2),t.drawArraysInstancedANGLE(e.TRIANGLES,0,6,o.count),e.depthMask(!0)):(e.uniform1f(a.part,0),t.drawArraysInstancedANGLE(e.TRIANGLES,0,6,o.count)),e.disable(e.DEPTH_TEST),[i.point,i.row,i.shape,i.color].forEach(n=>dn(e,t,n)),o.rooms&&dn(e,t,i.room),o.kinds&&dn(e,t,i.kind))},dispose(){e.deleteBuffer(r),e.deleteProgram(n.program)}}}function vr(e,t){let n=[`point`,`ends`,`arrow`,`look`,`color`,`places`,`path`],r=pr.concat([`resolution`,`pass`,`litAlpha`,`litColor`,`dimAlpha`,`fog`,`segments`,`outlines`,`endShapes`,`endShapesSize`,`throughPoints`,`throughPointsSize`,`upright`,`facing`,`tip`,`pointedSize`,`selectedSize`,`minSize`,`baseSize`,`pixelRatio`,`gap`,`drawing`]),i=[null,null,null],a=t=>{let a=t.through?2:+!!t.routed;if(!i[a]){let t=a?`#define LINK_ROUTES
`:``;a===2&&(t+=`#define ROUTE_MOST 16
`),i[a]={lines:an(e,t+lr,fr,n,r),heads:an(e,t+ur,dr,n,r)}}return i[a]},o=sn(e,hr),s=sn(e,gr());return{drawLines(n,r,i,o,u,d,f){if(!n.count)return;let p=a(n).lines;c(p,n,r,i,o,u,d,f);let m=n.through?64:n.curved?32:1;e.uniform1f(p.uniforms.segments,m),un(e,t,p.attributes.point,s,2,e.FLOAT,!1,0),t.drawArraysInstancedANGLE(e.TRIANGLE_STRIP,0,2*(m+1),n.count),l(p,n)},drawHeads(n,r,i,o,s,u,d){if(!n.count||!n.heads||!n.arrows)return;let f=a(n).heads;c(f,n,r,i,o,s,u,d);for(let r=1;r<=2;++r)n.heads&r&&(e.uniform1f(f.uniforms.tip,+(r===1)),t.drawArraysInstancedANGLE(e.TRIANGLES,0,6,n.count));l(f,n)},dispose(){e.deleteBuffer(o),e.deleteBuffer(s),i.forEach(t=>{t&&(e.deleteProgram(t.lines.program),e.deleteProgram(t.heads.program))})}};function c(n,r,i,a,s,c,l,u){let d=n.attributes,f=n.uniforms;e.useProgram(n.program),yr(e,f,i,s),e.uniform1f(f.pass,u),e.uniform1f(f.litAlpha,l.litAlpha),e.uniform4fv(f.litColor,l.litColor),e.uniform1f(f.dimAlpha,l.dimAlpha),e.uniform3fv(f.fog,l.fog),e.uniform2f(f.resolution,c.width,c.height),e.uniform1f(f.pixelRatio,c.pixelRatio||1),e.uniform1f(f.gap,r.gap||0),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,a);let p=r.places&&r.endShapes;e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,p?p.texture:a),e.activeTexture(e.TEXTURE0),e.uniform1i(f.outlines,1),e.uniform1i(f.endShapes,2),e.uniform2f(f.endShapesSize,p?p.width:1,p?p.rows:1);let m=r.through;e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,m?m.texture:a),e.activeTexture(e.TEXTURE0),f.throughPoints&&e.uniform1i(f.throughPoints,3),f.throughPointsSize&&e.uniform2f(f.throughPointsSize,m?m.width:1,m?m.rows:1),e.uniform4fv(f.drawing,l.drawing),e.uniform1f(f.upright,ir(s,i.hasDepth)),e.uniform1f(f.facing,+!!i.hasDepth),e.uniform2fv(f.pointedSize,l.pointedSize),e.uniform2fv(f.selectedSize,l.selectedSize),e.uniform1f(f.minSize,l.minSize||0),e.uniform1f(f.baseSize,l.baseSize||1),un(e,t,d.point,o,2,e.FLOAT,!1,0),un(e,t,d.ends,r.ends,2,e.FLOAT,!1,1),un(e,t,d.color,r.colors,4,e.UNSIGNED_BYTE,!0,1),r.arrows?un(e,t,d.arrow,r.arrows,1,e.FLOAT,!1,1):(e.disableVertexAttribArray(d.arrow),e.vertexAttrib1f(d.arrow,0)),p?un(e,t,d.places,r.places,4,e.FLOAT,!1,1):(e.disableVertexAttribArray(d.places),e.vertexAttrib4f(d.places,0,0,0,0)),r.looks?un(e,t,d.look,r.looks,4,e.FLOAT,!1,1):(e.disableVertexAttribArray(d.look),e.vertexAttrib4fv(d.look,r.look)),r.paths?un(e,t,d.path,r.paths,4,e.FLOAT,!1,1):(e.disableVertexAttribArray(d.path),e.vertexAttrib4fv(d.path,r.path))}function l(n,r){let i=n.attributes;[i.point,i.ends,i.color].forEach(n=>dn(e,t,n)),r.arrows&&dn(e,t,i.arrow),r.looks&&dn(e,t,i.look),r.paths&&dn(e,t,i.path),r.places&&r.endShapes&&dn(e,t,i.places)}}function yr(e,t,n,r){e.uniformMatrix4fv(t.modelViewProjection,!1,r),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,n.texture),e.uniform1i(t.positions,0),e.uniform2f(t.positionsSize,n.width,n.rows)}var br=2048;function xr(e){return Math.max(1,Math.ceil(e/br))}function Sr(e,t,n,r){let i,a,o;if(t===2)for(i=0,a=0,o=0;i<n;++i,a+=2,o+=4)r[o]=e[a],r[o+1]=e[a+1],r[o+2]=0;else if(t===3)for(i=0,a=0,o=0;i<n;++i,a+=3,o+=4)r[o]=e[a],r[o+1]=e[a+1],r[o+2]=e[a+2];else{let s=Math.min(t,3);for(i=0,a=0,o=0;i<n;++i,a+=t,o+=4)for(let t=0;t<3;++t)r[o+t]=t<s?e[a+t]:0}return r}function Cr(e,t,n,r,i,a,o=.25){let s=t.simulator.store.n,c=typeof o==`function`?o:()=>o,l=new Float32Array(s),u=new Uint32Array(s),d=new Float32Array(s),p=new Float32Array(2*s),m=new Float32Array(s),h=Array(s),g=0,_=0,v=0,y=0,b=0;return e.forEachNode(e=>{let o=t.getBody(e.id).index;u[o]=n&&n(e)||i;let s=r(e),x,S;m[o]=f(a?a(e):void 0,wr(s)),l[o]=Math.min(Math.max(+c(e)||0,0),.5),wr(s)?(x=Math.max(+s[0]||0,0),S=Math.max(+s[1]||0,0),p[2*o]=x,p[2*o+1]=S,d[o]=Math.hypot(x,S),S>0?_+=1:p[2*o]=0):(x=S=Math.max(+s||0,0),p[2*o]=x,d[o]=x,m[o]>0&&x>0&&(v+=1)),h[o]=e,d[o]>g&&(g=d[o]),x>2*y&&(y=x/2),S>2*b&&(b=S/2)}),{colors:u,sizes:d,shapes:p,kinds:m,corners:l,nodes:h,maxSize:g,boxed:_,cornered:v,extent:{x:y,y:b}}}function wr(e){return Array.isArray(e)||ArrayBuffer.isView(e)&&e.length>=2}function Tr(e,t,n,r,i,a,o,s){let c=e.getLinksCount(),l=new Float32Array(c*2),u=new Uint32Array(c),d=i?new Float32Array(c):null,f=a?new Float32Array(c*4):null,p=o?new Float32Array(c*4):null,m=s?new Float32Array(c*4):null,h=Array(c),g=0,_=0;return e.forEachLink(e=>{h[_]=e,l[2*_]=t.getBody(e.fromId).index,l[2*_+1]=t.getBody(e.toId).index,u[_]=n&&n(e)||r,d&&(d[_]=i(e),g|=d[_]),f&&a(e,f,4*_),p&&o(e,p,4*_),m&&s(e,m,4*_),_+=1}),{ends:l.subarray(0,2*_),colors:u.subarray(0,_),arrows:d&&d.subarray(0,_),looks:f&&f.subarray(0,4*_),places:p&&p.subarray(0,4*_),paths:m&&m.subarray(0,4*_),heads:g,count:_,links:_<c?h.slice(0,_):h}}var Er=e=>typeof e==`function`,Dr=(e,t=0,n=1/0)=>typeof e==`number`&&e>=t&&e<=n&&e<1/0,Or=e=>e===null||Er(e)||Number.isInteger(e)&&e>=0&&e<=4294967295,kr=e=>!!e&&typeof e==`object`&&!Array.isArray(e),Ar=e=>t=>{try{return e(t),!0}catch{return!1}},jr={graph:[kr,`an ngraph.graph`],layout:[kr,`an ngraph.forcelayout layout`],theme:[e=>e===`dark`||e===`light`,`'dark' or 'light'`],nodeColor:[Or,`0xRRGGBBAA, or node => color`],linkColor:[Or,`0xRRGGBBAA, or link => color`],linkWidth:[e=>Er(e)||Ar(e=>pn(e))(e),fn.linkWidth],linkArrowSize:[e=>e===null||e===0||Er(e)||Ar(e=>pn(e))(e),fn.linkArrowSize],linkDash:[e=>Er(e)||Ar(e=>mn(e))(e),fn.linkDash],linkGap:[e=>e===null||Ar(e=>pn(e))(e),fn.linkGap],linkArrow:[e=>Er(e)||Ar(In)(e),`true, 'to', 'from', 'both', 'none' (false, null), or link => one of those`],linkEnd:[e=>e===null||Er(e),`(link, side) => the name of an end of the node's marks, or null`],linkPath:[e=>Er(e)||!(e&&e.through)&&Ar(e=>vn(e))(e),`null (straight), one or two points [along, across] that links run through, 'curve', 'elbow', or link => one of those or {through: [[x, y], ...]} (points of the scene the link runs through: a route)`],linkCorner:[e=>e===null||Ar(e=>pn(e))(e),`the radius of an elbow's corners: CSS pixels or {scene: n}`],nodeSize:[e=>Er(e)||Dr(e)||Array.isArray(e)&&e.length===2&&e.every(e=>Dr(e)),`a diameter, [width, height], or node => one of those`],nodeShape:[t=>t===null||Er(t)||e.indexOf(t)>=0||Object.prototype.hasOwnProperty.call(d,t),`one of ${e.join(`, `)}, null, or node => one of those`],nodeCorner:[e=>Er(e)||Dr(e,0,.5),`a share of the shorter side from 0 to 0.5, or node => that`],nodeLabel:[Er,`node => text`],nodeMinSize:[e=>Dr(e),`CSS pixels, 0 or more`],nodeRoom:[e=>Dr(e),`a share, 0 (off) or more`],blend:[e=>e===`normal`||e===`add`,`'normal' or 'add'`],fog:[e=>Dr(e,0,1),`a share of alpha from 0 to 1`],styles:[kr,`an object of styles (see STYLES in index.js)`],camera:[kr,`camera options (see camera.js)`],input:[e=>e===!1||kr(e),`input options (see input.js), or false`],reach:[kr,`{mouse, pen, touch, touchMax} in pixels`],occlusion:[e=>typeof e==`boolean`||Er(e),`true, false, or (x, y) => boolean`]},Mr=Object.keys(jr),Nr=[`nodeSize`,`nodeShape`,`nodeCorner`,`linkWidth`,`linkArrow`,`linkArrowSize`,`linkDash`,`linkGap`,`linkEnd`,`linkPath`,`linkCorner`,`nodeRoom`,`fog`,`blend`];function Pr(e,t,n){if(!kr(e))throw Error(`${n} takes its options as an object`);for(let r of Object.keys(e)){if(t.indexOf(r)<0)throw Error(`${n} has no option ${r}. Its options: ${t.join(`, `)}`);let i=e[r];if(i===void 0)continue;let[a,o]=jr[r];if(!a(i))throw Error(`${n}: ${r} is ${o}, not ${Fr(i)}`)}}function Fr(e){if(Er(e))return`a function`;if(typeof e==`string`)return`'${e}'`;try{return JSON.stringify(e)}catch{return String(e)}}function Ir(e,t,n){for(let r=0;r<4;++r){let i=n[r*4],a=n[r*4+1],o=n[r*4+2],s=n[r*4+3];for(let n=0;n<4;++n)e[r*4+n]=t[n]*i+t[4+n]*a+t[8+n]*o+t[12+n]*s}return e}function Lr(e,t){let n=t[0],r=t[1],i=t[2],a=t[3],o=t[4],s=t[5],c=t[6],l=t[7],u=t[8],d=t[9],f=t[10],p=t[11],m=t[12],h=t[13],g=t[14],_=t[15],v=n*s-r*o,y=n*c-i*o,b=n*l-a*o,x=r*c-i*s,S=r*l-a*s,C=i*l-a*c,w=u*h-d*m,T=u*g-f*m,E=u*_-p*m,D=d*g-f*h,O=d*_-p*h,k=f*_-p*g,A=v*k-y*O+b*D+x*E-S*T+C*w;return A?(A=1/A,e[0]=(s*k-c*O+l*D)*A,e[1]=(i*O-r*k-a*D)*A,e[2]=(h*C-g*S+_*x)*A,e[3]=(f*S-d*C-p*x)*A,e[4]=(c*E-o*k-l*T)*A,e[5]=(n*k-i*E+a*T)*A,e[6]=(g*b-m*C-_*y)*A,e[7]=(u*C-f*b+p*y)*A,e[8]=(o*O-s*E+l*w)*A,e[9]=(r*E-n*O-a*w)*A,e[10]=(m*S-h*b+_*v)*A,e[11]=(d*b-u*S-p*v)*A,e[12]=(s*T-o*D-c*w)*A,e[13]=(n*D-r*T+i*w)*A,e[14]=(h*y-m*x-g*v)*A,e[15]=(u*x-d*y+f*v)*A,e):null}function Rr(){let e=new Float64Array(16),t=new Float64Array(16),n=new Float64Array(16),r=1,i=1,a=1,o=!1,s=[0,0,0],c=[0,0,0],l={mvp:e,get width(){return r},get height(){return i},set(s,c,u,d,f){return Ir(n,c,u),Ir(e,s,n),o=Lr(t,e)!==null,r=d||1,i=f||1,a=.5*i*Math.hypot(e[1],e[5],e[9]),l},toScreen(t,n,a,o){let s=e[3]*t+e[7]*n+e[11]*a+e[15];return s>0&&(o.x=((e[0]*t+e[4]*n+e[8]*a+e[12])/s+1)*.5*r,o.y=(1-(e[1]*t+e[5]*n+e[9]*a+e[13])/s)*.5*i,o.w=s,!0)},pixelsPerUnit(e){return a/e},ray(e,t,n){if(!o)return!1;let a=e/r*2-1,l=1-t/i*2;return!d(a,l,-1,s)||!d(a,l,0,c)?!1:(n.origin[0]=s[0],n.origin[1]=s[1],n.origin[2]=s[2],n.direction[0]=c[0]-s[0],n.direction[1]=c[1]-s[1],n.direction[2]=c[2]-s[2],!0)},onPlane(e,t,n,r,i){let a=u;if(!l.ray(e,t,a))return!1;let o=a.origin,s=a.direction,c=s[0]*r[0]+s[1]*r[1]+s[2]*r[2];if(Math.abs(c)<1e-12)return!1;let d=((n[0]-o[0])*r[0]+(n[1]-o[1])*r[1]+(n[2]-o[2])*r[2])/c;return!(d>0)||!Number.isFinite(d)?!1:(i[0]=o[0]+d*s[0],i[1]=o[1]+d*s[1],i[2]=o[2]+d*s[2],!0)},forward(e){let t=u;if(!l.ray(r/2,i/2,t))return!1;let n=t.direction,a=Math.hypot(n[0],n[1],n[2]);return a?(e[0]=n[0]/a,e[1]=n[1]/a,e[2]=n[2]/a,!0):!1}},u={origin:[0,0,0],direction:[0,0,0]};return l;function d(e,n,r,i){let a=t,o=a[3]*e+a[7]*n+a[11]*r+a[15];return o?(i[0]=(a[0]*e+a[4]*n+a[8]*r+a[12])/o,i[1]=(a[1]*e+a[5]*n+a[9]*r+a[13])/o,i[2]=(a[2]*e+a[6]*n+a[10]*r+a[14])/o,!0):!1}}var zr=[0,0,1],Br=[0,0,0],$={x:0,y:0,w:0},Vr=[0,0,0],Hr=[0,0,0],Ur=[0,0,0];function Wr(e,t,n,r,i=-1,a=0,o=0){let s={row:-1,inside:!1,covers:0,score:1/0,distance:0,x:0,y:0,w:0,radius:0,near1:1/0,near1Row:-1,near2:1/0},c=r+a+o,l=e.D<3;if((!l||!Zr(e,t,n,r,c,i,a,s))&&Qr(e,t,n,r,c,i,a,s,!l),s.row<0)return null;let u=s.near1Row===s.row?s.near2:s.near1;return{row:s.row,distance:s.distance,inside:s.inside,covers:s.covers,x:s.x,y:s.y,radius:s.radius,gap:u-s.distance}}function Gr(e,t,n,r,i){let a=Math.min(t,r),o=Math.max(t,r),s=Math.min(n,i),c=Math.max(n,i),{pos:l,D:u,count:d,projector:f}=e,p=[];for(let t=0,n=0;t<d;++t,n+=u){if(!f.toScreen(l[n],u>1?l[n+1]:0,u>2?l[n+2]:0,$))continue;let r=f.pixelsPerUnit($.w),i=$.x<a?a-$.x:$.x>o?$.x-o:0,d=$.y<s?s-$.y:$.y>c?$.y-c:0;if(ii(e,t)){ai(e,t,r,ri),i<=ri.x&&d<=ri.y&&p.push(t);continue}let m=ti(e,t,r);i*i+d*d<=m*m&&p.push(t)}return p}function Kr(e){let{pos:t,D:n,count:r,projector:i,sizes:a}=e,o=i.mvp,s=i.width,c=i.height,l=new Float32Array(r).fill(NaN),u=new Float32Array(r).fill(NaN),d=new Uint8Array(r),f=new Float32Array(r),p=new Float32Array(r);for(let e=0,m=0;e<r;++e,m+=n){let r=t[m],h=n>1?t[m+1]:0,g=n>2?t[m+2]:0,_=o[3]*r+o[7]*h+o[11]*g+o[15];if(!(_>0))continue;let v=((o[0]*r+o[4]*h+o[8]*g+o[12])/_+1)*.5*s,y=(1-(o[1]*r+o[5]*h+o[9]*g+o[13])/_)*.5*c;l[e]=v,u[e]=y,p[e]=i.pixelsPerUnit(_),f[e]=a?a[e]*.5*p[e]:0,d[e]=+(v>=0&&y>=0&&v<=s&&y<=c)}return{x:l,y:u,radius:f,scale:p,onScreen:d,width:s,height:c}}var qr=4e3;function Jr(e,t,n,r){let{pos:i,D:a,count:o,projector:s}=e,c=s.mvp,l=s.width,u=s.height,d=[],f=[],p=Math.max(1,Math.floor(o/qr));for(let e=0;e<o;e+=p){let o=e*a,s=i[o],p=a>1?i[o+1]:0,m=a>2?i[o+2]:0,h=c[3]*s+c[7]*p+c[11]*m+c[15];if(!(h>0))continue;let g=((c[0]*s+c[4]*p+c[8]*m+c[12])/h+1)*.5*l,_=(1-(c[1]*s+c[5]*p+c[9]*m+c[13])/h)*.5*u;g>=0&&_>=0&&g<=l&&_<=u&&(f.push(h),Math.hypot(g-t,_-n)<=r&&d.push(h))}let m=d.length?d:f;return m.length?Xr(m):null}function Yr(e){let{pos:t,D:n,count:r,projector:i}=e,a=i.mvp,o=i.width,s=i.height,c=[],l=[],u=[],d=Math.max(1,Math.floor(r/qr));for(let e=0;e<r;e+=d){let r=e*n,i=t[r],d=n>1?t[r+1]:0,f=n>2?t[r+2]:0,p=a[3]*i+a[7]*d+a[11]*f+a[15];if(!(p>0))continue;let m=((a[0]*i+a[4]*d+a[8]*f+a[12])/p+1)*.5*o,h=(1-(a[1]*i+a[5]*d+a[9]*f+a[13])/p)*.5*s;m>=0&&h>=0&&m<=o&&h<=s&&(c.push(m),l.push(h),u.push(p))}return c.length?{x:Xr(c),y:Xr(l),depth:Xr(u)}:null}function Xr(e){return e.sort((e,t)=>e-t),e[Math.floor(e.length/2)]}function Zr(e,t,n,r,i,a,o,s){let c=e.projector;if(!c.onPlane(t,n,Br,zr,Vr))return!0;if(!c.onPlane(t+1,n,Br,zr,Hr)||!c.onPlane(t,n+1,Br,zr,Ur))return!1;let l=1.25*Math.max(ci(Vr,Hr),ci(Vr,Ur));if(!Number.isFinite(l))return!1;let u=i*l,d=Math.max(si(e,e.maxSize),e.shapes?ni*(e.minPixels||0):0),f=u+Math.max(e.maxSize,d*l)*.5,{pos:p,D:m,count:h,sizes:g}=e,_=Vr[0],v=Vr[1],y=c.mvp,b=y&&y[0]*y[5]-y[4]*y[1]<0?-1:1;for(let i=0,d=0;i<h;++i,d+=m){let h=p[d]-_;if(h>f||h<-f)continue;let y=m>1?p[d+1]:0,x=y-v;if(x>f||x<-f)continue;let S=ii(e,i),C=S?ni*(e.minPixels||0):si(e,g[i]),w=u+Math.max(g[i],C*l)*.5;if(h*h+x*x>w*w||!c.toScreen(p[d],y,0,$))continue;let T=c.pixelsPerUnit($.w);if(S)ai(e,i,T,ri),$r(s,i,oi(e,i,-h*T,-x*T*b,ri),Math.min(ri.x,ri.y),r,a,o,!1);else{let c=ti(e,i,T);$r(s,i,Math.hypot($.x-t,$.y-n)-c,c,r,a,o,!1)}}return!0}function Qr(e,t,n,r,i,a,o,s,c){let{pos:l,D:u,count:d,projector:f}=e,p=f.mvp,m=f.width,h=f.height,g=i;for(let i=0,_=0;i<d;++i,_+=u){let d=l[_],v=u>1?l[_+1]:0,y=u>2?l[_+2]:0,b=p[3]*d+p[7]*v+p[11]*y+p[15];if(!(b>0))continue;let x=((p[0]*d+p[4]*v+p[8]*y+p[12])/b+1)*.5*m,S=f.pixelsPerUnit(b),C=ii(e,i),w;C?(ai(e,i,S,ri),w=Math.hypot(ri.x,ri.y)):w=ti(e,i,S);let T=g+w;if(x-t>T||t-x>T)continue;let E=(1-(p[1]*d+p[5]*v+p[9]*y+p[13])/b)*.5*h;E-n>T||n-E>T||($.x=x,$.y=E,$.w=b,C?$r(s,i,oi(e,i,t-x,E-n,ri),Math.min(ri.x,ri.y),r,a,o,c):$r(s,i,Math.hypot(x-t,E-n)-w,w,r,a,o,c))}}function $r(e,t,n,r,i,a,o,s){let c=Math.max(n,0),l=c-(t===a?o:0);if(c<e.near1?(e.near2=e.near1,e.near1=c,e.near1Row=t):c<e.near2&&(e.near2=c),n<=0){if(e.covers+=1,e.inside&&(e.row===a||t!==a&&(s?$.w>=e.w:t<e.row)))return;e.inside=!0,e.score=-1/0,ei(e,t,0,r)}else e.inside||l>i||l>=e.score||(e.score=l,ei(e,t,n,r))}function ei(e,t,n,r){e.row=t,e.distance=n,e.x=$.x,e.y=$.y,e.w=$.w,e.radius=r}function ti(e,t,n){let r=e.sizes[t],i=Math.max(r*n,si(e,r)),a=e.rooms;return a&&a[t]>0&&(i=Math.min(i,a[t]*n)),i*.5}var ni=Math.SQRT2,ri={x:0,y:0};function ii(e,t){return!!e.shapes&&e.shapes[2*t+1]>0}function ai(e,t,n,r){let i=e.shapes,a=e.minPixels||0;return r.x=Math.max(i[2*t]*n,a)*.5,r.y=Math.max(i[2*t+1]*n,a)*.5,r}function oi(e,t,n,o,s){let c=e.kinds?e.kinds[t]:i.rect;return r(c,n,o,s.x,s.y,a(c,s.x,s.y,e.corners?e.corners[t]:0))}function si(e,t){let n=e.minPixels;return n>0?n*Math.sqrt(Math.max(t/(e.baseSize||1),1)):0}function ci(e,t){return Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2])}var li=b({CUSTOM_1:()=>32,CUSTOM_2:()=>64,DRAGGED:()=>4,FOCUSED:()=>8,HOVERED:()=>1,NEIGHBOR:()=>16,ON_TOP:()=>128,SELECTED:()=>2,createFlags:()=>fi,layoutFlags:()=>pi}),ui=111,di=13;function fi(e){let t=new Map,n=new Map;return{set(n,i,a){i&=ui;let o=t.get(n)||0,s=a?o|i:o&~i;return s!==o&&(s?t.set(n,s):t.delete(n),r(o,-1),r(s,1),e(),!0)},get(e){return t.get(e)||0},has(e,n){return((t.get(e)||0)&n)!==0},clear(n){let i=!1;return t.forEach((e,a)=>{if(!(e&n))return;let o=e&~n;o?t.set(a,o):t.delete(a),r(e,-1),r(o,1),i=!0}),i&&e(),i},ids(e){let n=[];return t.forEach((t,r)=>{t&e&&n.push(r)}),n},count(e){return n.get(e)||0},forEach(e){t.forEach((t,n)=>e(n,t))},drop(n){let i=t.get(n);i&&(t.delete(n),r(i,-1),e())}};function r(e,t){for(let r=1;r<=64;r<<=1)e&r&&n.set(r,(n.get(r)||0)+t)}}function pi(e,t,n,r,i,a){for(let e=0;e<i.length;++e)r[i[e]]=0;let o=[],s=e.count(2)<=a.nodes;if(s){let n=0;e.forEach((e,r)=>{r&2&&(n+=mi(t.getNode(e)))}),s=n<=a.links}let c=[[],[],[],[]];e.forEach((e,t)=>{let i=n(e);i<0||((t&di||t&2&&s)&&(c[t&1?3:t&4?2:t&8?1:0].push(i,e),t|=128),r[i]=t,o.push(i))}),e.count(2)&&e.forEach((e,i)=>{i&2&&t.forEachLinkedNode(e,e=>{let t=n(e.id);t<0||(r[t]||o.push(t),r[t]|=16)})});let l=c[0].concat(c[1],c[2],c[3]),u=[],d=[];for(let e=0;e<l.length;e+=2){let i=l[e];u.push(i),t.forEachLinkedNode(l[e+1],(e,t)=>{let a=n(e.id);a<0||r[a]&128&&a<i||a===i&&d.length&&d[d.length-1]===t||d.push(t)})}return{rows:o,topNodes:u,topLinks:d}}function mi(e){return!e||!e.links?0:e.links.size===void 0?e.links.length:e.links.size}var hi=0,gi=1,_i=2,vi=3,yi={dragDistance:{mouse:3,pen:6,touch:10},doubleTapTime:300,doubleTapDistance:{mouse:10,pen:30,touch:30},longPressTime:500,longPressFor:{mouse:!1,pen:!0,touch:!0},twoFingerTapTime:400,pinchTime:250};function bi(e,t){let n=t.env||Ai(),r=Ei(t.settings),i=[],a=new Map,o=null,s=null,c=null,l=0,u=Oi(e),d=!1;e.setAttribute&&!e.hasAttribute(`tabindex`)&&(e.setAttribute(`tabindex`,`0`),d=!0);let f=[[e,`pointerdown`,_],[e,`pointermove`,v],[e,`pointerup`,y],[e,`pointercancel`,b],[e,`lostpointercapture`,b],[e,`pointerleave`,x],[e,`wheel`,L,{passive:!1}],[e,`contextmenu`,Ti],[e,`gesturestart`,Ti],[e,`keydown`,R],[e,`keyup`,z],[e,`blur`,B],[n.window,`blur`,V],[n.document,`visibilitychange`,H]];return f.forEach(([e,t,n,r])=>e&&e.addEventListener(t,n,r)),{add:p,remove:m,cancel:h,cancelAll:g,dragging(){for(let e of a.values())if(e.state===gi)return!0;return!1},busy:()=>a.size>0,hoverPoint:()=>c,tap(e,t){return N(`tap`,new xi(`tap`,e,t),!0)},claimant(e){for(let t of i)if(t.priority!==1/0&&t.press&&t.press(e))return t;return null},settings:r,dispose:W};function p(e){if(!e||typeof e!=`object`)throw Error(`input.add() needs a handler object`);return e.priority===void 0&&(e.priority=100),e.order=l++,i.push(e),i.sort((e,t)=>e.priority-t.priority||e.order-t.order),()=>m(e)}function m(e){let t=i.indexOf(e);t<0||(a.forEach(t=>{t.owner===e&&(T(t),(t.state===hi||t.state===gi)&&Ci(e,`cancel`,t),t.owner=null,t.state=_i)}),i.splice(t,1))}function h(e){let t=a.get(e);if(!t||t.state===_i)return;j(t),T(t);let n=t.owner;t.state=_i,s&&(s.cancelled=!0),n&&Ci(n,`cancel`,t),n&&n===D()&&E()}function g(){Array.from(a.keys()).forEach(h)}function _(i){if(a.has(i.pointerId)||i.button>2)return;if(t.onPress&&t.onPress(),i.isTrusted&&e.setPointerCapture)try{e.setPointerCapture(i.pointerId)}catch{}e.focus&&n.document&&n.document.activeElement!==e&&e.focus({preventScroll:!0,focusVisible:!1});let o=new Si(i,U(i),n.now(),t.pick);(!a.size||!s)&&(s={start:o.downTime,count:0,touch:!0,moved:!1,cancelled:!1,x:0,y:0,clientX:0,clientY:0}),a.size&&(o.multi=!0,a.forEach(e=>{e.multi=!0,j(e)})),s.count+=1,s.x+=o.downX,s.y+=o.downY,s.clientX+=o.downClientX,s.clientY+=o.downClientY,o.pointerType!==`touch`&&(s.touch=!1),a.set(o.id,o),o.multi&&o.pointerType===`touch`&&w(o)||C(o,0),o.owner&&Ci(o.owner,`down`,o),!o.multi&&r.longPressFor[o.pointerType]!==!1&&k()&&(o.timer=n.setTimeout(()=>A(o),r.longPressTime))}function v(e){let t=a.get(e.pointerId);if(!t)e.pointerType!==`touch`&&!e.buttons&&F(e);else if(t.state!==_i){if(t.pointerType===`mouse`&&e.buttons===0)S(t,!0);else if(t.update(e,U(e)),t.lent){s&&Math.hypot(t.x-t.downX,t.y-t.downY)>wi(r.dragDistance,t.pointerType)&&(s.moved=!0);let e=D();e&&Ci(e,`drag`,t)}else t.state===hi?Math.hypot(t.x-t.downX,t.y-t.downY)>wi(r.dragDistance,t.pointerType)&&(j(t),s&&(s.moved=!0),O(t)):t.state===gi&&t.owner&&Ci(t.owner,`drag`,t)}}function y(e){let t=a.get(e.pointerId);t&&(t.state!==_i&&t.update(e,U(e)),S(t,!1),e.pointerType!==`touch`&&F(e))}function b(e){let t=a.get(e.pointerId);t&&S(t,!0)}function x(e){e.pointerType===`touch`||a.has(e.pointerId)||I(null)}function S(e,t){j(e),a.delete(e.id),T(e);let i=e.owner;if(e.state===gi?i&&Ci(i,t?`cancel`:`dragend`,e):e.state===hi&&(t?i&&Ci(i,`cancel`,e):(i&&Ci(i,`up`,e),!e.multi&&!e.longPressed&&M(e))),t&&s&&(s.cancelled=!0),e.state=vi,i&&i===D()&&E(),!a.size&&s){let t=s;s=null,t.count===2&&t.touch&&!t.moved&&!t.cancelled&&n.now()-t.start<=r.twoFingerTapTime&&N(`twofingertap`,new xi(`twofingertap`,null,{x:t.x/2,y:t.y/2,clientX:t.clientX/2,clientY:t.clientY/2,pointerType:`touch`,originalEvent:e.event}),!1)}}function C(e,t){for(let n=t;n<i.length;++n){let t=i[n];if(t.press&&t.press(e))return e.owner=t,!0}return e.owner=null,!1}function w(e){let t=D();if(!t)return!1;let i=[];for(let t of a.values())t!==e&&t.pointerType===`touch`&&t.state!==_i&&i.push(t);return i.length?(i.forEach(e=>{if(e.owner===t||e.lent)return;let i=e.owner;j(e),i&&i.suspend&&n.now()-e.downTime>=r.pinchTime?(e.lent=!0,Ci(i,`suspend`,e)):(i&&Ci(i,`cancel`,e),e.owner=t),Ci(t,`down`,e)}),e.owner=t,!0):!1}function T(e){if(!e.lent)return;e.lent=!1;let t=D();t&&Ci(t,`up`,e)}function E(){let e=D();for(let t of a.values())if(t.owner===e&&!t.lent&&(t.state===hi||t.state===gi))return;a.forEach(e=>{e.lent&&(T(e),e.downX=e.x,e.downY=e.y,e.downClientX=e.clientX,e.downClientY=e.clientY,Ci(e.owner,`resume`,e))})}function D(){return i.find(e=>e.priority===1/0)||null}function O(e){for(e.state=gi;e.owner;){let t=e.owner;if(!t.dragstart||t.dragstart(e)!==!1){e.owner===t&&e.state===gi&&Ci(t,`drag`,e);return}C(e,i.indexOf(t)+1),e.owner&&Ci(e.owner,`down`,e)}}function k(){return t.hasListeners&&t.hasListeners(`longpress`)?!0:i.some(e=>e.longpress)}function A(e){if(e.timer=0,e.state!==hi||e.multi||a.get(e.id)!==e)return;let n=P(`longpress`,e),r=t.hasListeners&&t.hasListeners(`longpress`);if(t.emit&&t.emit(`longpress`,n),n.defaultPrevented)e.longPressed=!0;else{for(let t of i.slice())if(t.longpress&&t.longpress(e)){e.owner&&e.owner!==t&&Ci(e.owner,`cancel`,e),e.owner=t,e.longPressed=!0;return}r&&(e.longPressed=!0)}}function j(e){e.timer&&=(n.clearTimeout(e.timer),0)}function M(e){if(e.button===1)return;if(e.button===2){N(`contextmenu`,P(`contextmenu`,e),!0);return}let t=n.now(),i=o&&o.pointerType===e.pointerType&&t-o.time<=r.doubleTapTime&&Math.hypot(e.downX-o.x,e.downY-o.y)<=wi(r.doubleTapDistance,e.pointerType)?o.count+1:1;o={time:t,x:e.downX,y:e.downY,count:i,pointerType:e.pointerType};let a=P(`tap`,e);if(a.count=i,N(`tap`,a,!0),i===2){let t=P(`doubletap`,e);t.count=2,N(`doubletap`,t,!0)}}function N(e,n,r){if(r&&t.emit&&t.emit(e,n),n.defaultPrevented)return n;for(let t of i.slice())if(t[e]&&t[e](n)===!0)break;return n}function P(e,n){let r=n.hit;return new xi(e,r,{x:n.downX,y:n.downY,clientX:n.downClientX,clientY:n.downClientY,scene:t.scenePoint?t.scenePoint(n.downX,n.downY):null,pointerType:n.pointerType,pointerId:n.id,button:n.button,shiftKey:n.shiftKey,altKey:n.altKey,ctrlKey:n.ctrlKey,metaKey:n.metaKey,originalEvent:n.event})}function F(e){if(e.pointerType===`touch`)return;let t=U(e);I({x:t.x,y:t.y,clientX:e.clientX,clientY:e.clientY,pointerType:e.pointerType||`mouse`,width:e.width||1,shiftKey:e.shiftKey,altKey:e.altKey,ctrlKey:e.ctrlKey,metaKey:e.metaKey,originalEvent:e})}function I(e){if(e||c){c=e;for(let t of i.slice())t.hover&&t.hover(e)}}function L(n){let r=n.deltaMode,a=r===1?25:r===2?e.clientHeight||800:1,o=U(n);n.preventDefault(),t.onPress&&t.onPress();let s={deltaX:n.deltaX*a,deltaY:n.deltaY*a,deltaMode:r,x:o.x,y:o.y,clientX:n.clientX,clientY:n.clientY,shiftKey:n.shiftKey,altKey:n.altKey,ctrlKey:n.ctrlKey,metaKey:n.metaKey,originalEvent:n};for(let e of i.slice())if(e.wheel&&e.wheel(s)===!0)break}function R(e){if(!(e.isComposing||e.key===`Tab`)){for(let t of i.slice())if(t.key&&t.key(e)===!0){e.preventDefault();return}}}function z(e){for(let t of i.slice())t.keyup&&t.keyup(e)}function B(){for(let e of i.slice())e.blur&&e.blur()}function V(){g(),B()}function H(){n.document.visibilityState===`hidden`&&V()}function U(t){let n=e.getBoundingClientRect();return{x:t.clientX-n.left,y:t.clientY-n.top}}function W(){g(),f.forEach(([e,t,n,r])=>e&&e.removeEventListener(t,n,r)),ki(e,u),d&&e.removeAttribute(`tabindex`),i=[],c=null}}var xi=class{constructor(e,t,n){this.type=e,this.node=t?t.node:null,this.id=t?t.node.id:void 0,this.row=t?t.row:-1,this.hit=t||null,this.count=1,this.defaultPrevented=!1,Object.assign(this,n)}preventDefault(){this.defaultPrevented=!0}},Si=class{constructor(e,t,n,r){this.id=e.pointerId,this.pointerType=e.pointerType||`mouse`,this.button=e.button,this.downX=this.x=t.x,this.downY=this.y=t.y,this.downClientX=this.clientX=e.clientX,this.downClientY=this.clientY=e.clientY,this.width=e.width||1,this.height=e.height||1,this.downTime=n,this.state=hi,this.owner=null,this.multi=!1,this.longPressed=!1,this.timer=0,this.event=e,this.shiftKey=!!e.shiftKey,this.altKey=!!e.altKey,this.ctrlKey=!!e.ctrlKey,this.metaKey=!!e.metaKey,this._pick=r,this._hit=void 0}get hit(){return this._hit===void 0&&(this._hit=this._pick&&this._pick(this.downX,this.downY,this)||null),this._hit}get node(){let e=this.hit;return e?e.node:null}get dragging(){return this.state===gi}update(e,t){this.x=t.x,this.y=t.y,this.clientX=e.clientX,this.clientY=e.clientY,this.shiftKey=!!e.shiftKey,this.altKey=!!e.altKey,this.ctrlKey=!!e.ctrlKey,this.metaKey=!!e.metaKey,this.event=e}};function Ci(e,t,n){e[t]&&e[t](n)}function wi(e,t){return e[t]===void 0?e.mouse:e[t]}function Ti(e){e.preventDefault()}function Ei(e={}){let t={...yi,...e};return t.dragDistance={...yi.dragDistance,...e.dragDistance||{}},t.doubleTapDistance={...yi.doubleTapDistance,...e.doubleTapDistance||{}},t.longPressFor={...yi.longPressFor,...e.longPressFor||{}},t}var Di={touchAction:`none`,userSelect:`none`,webkitUserSelect:`none`,webkitTouchCallout:`none`,webkitTapHighlightColor:`transparent`};function Oi(e){let t={};return e.style&&Object.keys(Di).forEach(n=>{t[n]=e.style[n],e.style[n]=Di[n]}),t}function ki(e,t){e.style&&Object.keys(t).forEach(n=>{e.style[n]=t[n]||``})}function Ai(){return{window:typeof window<`u`?window:null,document:typeof document<`u`?document:null,now:()=>performance.now(),setTimeout:(e,t)=>setTimeout(e,t),clearTimeout:e=>clearTimeout(e)}}var ji=.5;function Mi(e,t){let n=t.box,r=Math.tan(e.fov/2),i=t.smallest>0?t.smallest*e.height/2/r/e.r:0,a=[0,1,2].map(t=>e.center[t]+e.r*e.back[t]),o=(t,n,i)=>{let o=[t-a[0],n-a[1],i-a[2]],s=-Li(o,e.back);if(!(s>0))return null;let c=e.height/2/r/s;return{x:e.width/2+Li(o,e.right)*c,y:e.height/2-Li(o,e.up)*c,depth:s,scale:c}},s=o((n[0]+n[3])/2,(n[1]+n[4])/2,(n[2]+n[5])/2);if(t.round){let e=.5*Math.hypot(n[3]-n[0],n[4]-n[1],n[5]-n[2]);if(!s||!(s.depth>e))return{inside:!0,smallest:i};let t=e*s.scale;return{x:s.x-t,y:s.y-t,width:2*t,height:2*t,depth:s.depth,smallest:i}}if(!s)return null;let c=1/0,l=1/0,u=-1/0,d=-1/0;for(let e=0;e<8;++e){let t=o(n[e&1?3:0],n[e&2?4:1],n[e&4?5:2]);if(!t)return null;t.x<c&&(c=t.x),t.x>u&&(u=t.x),t.y<l&&(l=t.y),t.y>d&&(d=t.y)}return s&&{x:c,y:l,width:u-c,height:d-l,depth:s.depth,smallest:i}}function Ni(e,t){let n=e.smallest>0?Math.max(1,Math.max(t.width,t.height)/e.smallest):1/0;if(e.inside)return{closer:n,farther:1/0};let r=Math.max(e.width,e.height)>0?Math.min(t.width/Math.max(e.width,1e-9),t.height/Math.max(e.height,1e-9)):0;return{closer:n,farther:r>0?Math.max(1,1/(ji*r)):1/0}}function Pi(e,t){return e.inside?[0,0]:[Ii(e.x+e.width/2-(t.x+t.width/2),Math.max(e.width,t.width)/2),Ii(e.y+e.height/2-(t.y+t.height/2),Math.max(e.height,t.height)/2)]}function Fi(e,t){return e.map((e,n)=>{let r=t[n];return e>0?Math.max(0,e-Math.max(r,0)):e<0?Math.min(0,e-Math.min(r,0)):0})}function Ii(e,t){return e>t?e-t:e<-t?e+t:0}function Li(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]}var Ri=[1,0,0],zi=[0,1,0],Bi=[0,0,1],Vi=342,Hi=.6,Ui=400;function Wi(e,t={}){let n=e.getDrawContext(),r=n.view,i=e.getOptions&&e.getOptions()||{},a={now:t.now||(()=>performance.now()),raf:t.requestAnimationFrame||(e=>requestAnimationFrame(e)),cancelRaf:t.cancelAnimationFrame||(e=>cancelAnimationFrame(e))},o=i.allowRotation===void 0||!!i.allowRotation,s=i.allowPinchRotation===void 0?o:!!i.allowPinchRotation,c=Number.isFinite(i.minZoom)?i.minZoom:0,l=Number.isFinite(i.maxZoom)?i.maxZoom:1/0,u=r.center,d=G(Math.hypot(r.position[0]-u[0],r.position[1]-u[1],r.position[2]-u[2])||1),f=Ji(Array.from(r.orientation)),p={drawContext:n,updated:!1},m=[0,0],h=[0,0],g=[0,0],_=0,v=1,y=t.limits||(()=>null),b=null,x=Gi(()=>h,(e,t)=>{O(e,t),E()},.05,.5,a),S=Gi(()=>g,(e,t)=>{k(e,t,0),E()},.001,.002,a),C={dispose:w,setViewBox:T,redraw:E,panByAbsoluteOffset:O,turn:k,turnAbout:A,rollAt:j,rotateByAngle:N,zoomCenterByScaleFactor:R,zoomToClientCoordinates:z,getOrientation:()=>f.slice(),setOrientation:H,getDistance:()=>d,setPivotDistance:U,sightToPlane:W,allowRotation:o,allowPinchRotation:s,panAnimation:x,rotateAnimation:S};return C;function w(){x.cancel(),S.cancel(),_&&a.cancelRaf(_),_=0,v=1,b=null}function T(){let e=r.position;return u[0]=e[0],u[1]=e[1],u[2]=0,d=G(Math.abs(e[2])||1),f=[0,0,0,1],E(),C}function E(){P();let t=Yi(f,Bi),n=r.position,i=r.orientation;for(let e=0;e<3;++e)n[e]=u[e]+d*t[e];for(let e=0;e<4;++e)i[e]=f[e];r.update(),p.updated=!1,e.fire(`transform`,p),p.updated?E():(e.getRoot().scheduleMVPUpdate(),e.renderFrame())}function D(){return 2*d*Math.tan(n.fov/2)/(n.height/n.pixelRatio)}function O(e,t){let n=D(),r=Yi(f,Ri),i=Yi(f,zi);for(let a=0;a<3;++a)u[a]+=(t*i[a]-e*r[a])*n;h[0]+=e,h[1]+=t}function k(e,t,n){M(m,e,t,n),g[0]+=e,g[1]+=t}function A(e,t){m=e===void 0?[0,0]:B(e,t)}function j(e,t,n){M(B(e,t),0,0,n)}function M(e,t,n,r){let i=V(e);t&&(f=qi(f,Ki(Ri,t))),n&&(f=qi(f,Ki(zi,n))),r&&(f=qi(f,Ki(Bi,r))),f=Ji(f);let a=V(e);for(let e=0;e<3;++e)u[e]+=i[e]-a[e]}function N(e,t){e&&(f=qi(Ki(Bi,e),f)),t&&(f=qi(f,Ki(Ri,t))),f=Ji(f)}function P(){let e=y(),t=b;if(b={center:Array.from(u),r:d,q:f.slice()},!e||!t)return;let r=Mi(I(u,d,f),e),i=Mi(I(t.center,t.r,t.q),e);if(!r||!i)return;let a=Fi(Pi(r,e.free),Pi(i,e.free));if(!a[0]&&!a[1])return;let o=2*r.depth*Math.tan(n.fov/2)/(n.height/n.pixelRatio),s=Yi(f,Ri),c=Yi(f,zi);for(let e=0;e<3;++e)u[e]+=(a[0]*s[e]-a[1]*c[e])*o;b.center=Array.from(u)}function F(e){let t=y(),n=t&&Mi(I(u,d,f),t);if(!n)return e;let r=Ni(n,t.free);return Math.max(1/r.closer,Math.min(r.farther,e))}function I(e,t,r){return{center:e,r:t,right:Yi(r,Ri),up:Yi(r,zi),back:Yi(r,Bi),width:n.width/n.pixelRatio,height:n.height/n.pixelRatio,fov:n.fov}}function L(e,t){let n=G(d*F(1-e));if(n===d)return;let r=1-n/d;if(d=n,t)for(let e=0;e<3;++e)u[e]+=t[e]*r}function R(e,t,n){L(e,t||n?[t,n,0]:null)}function z(e,t,n,r){let i=V(B(e,t));if(!r){L(n,i),E();return}let o=[u[0]+i[0],u[1]+i[1],u[2]+i[2]],s=G(d*F((1-n)*v))/d;if(!(s>0)||(_&&a.cancelRaf(_),_=0,v=s,s===1))return;let c=a.now(),l=0,f=()=>{let e=Math.min(1,(a.now()-c)/Ui),t=1-(1-e)**3;L(1-s**+(t-l),[o[0]-u[0],o[1]-u[1],o[2]-u[2]]),l=t,v=e<1?s**(1-t):1,E(),_=e<1?a.raf(f):0};_=a.raf(f)}function B(e,t){let r=n.canvas.getBoundingClientRect();return[e-r.left-r.width/2,t-r.top-r.height/2]}function V(e){let t=D(),n=Yi(f,Ri),r=Yi(f,zi);return[0,1,2].map(i=>(e[0]*n[i]-e[1]*r[i])*t)}function H(e){f=Ji(Array.from(e))}function U(e){if(!(e>0)||!Number.isFinite(e))return;let t=G(e),n=Yi(f,Bi);for(let e=0;e<3;++e)u[e]+=(d-t)*n[e];d=t}function W(){let e=Yi(f,Bi);if(Math.abs(e[2])<1e-9)return null;let t=(u[2]+d*e[2])/e[2];return t>0&&Number.isFinite(t)?t:null}function G(e){return Math.max(c,Math.min(l,e))}}function Gi(e,t,n,r,i){let a=0,o=0,s=[0,0],c=0,l=0,u=0;return{start:d,stop:p,cancel:h};function d(){h();let t=e();s=[t[0],t[1]],c=i.now(),l=u=0,a=i.raf(f)}function f(){let t=e(),n=i.now(),r=Math.max(1,n-c);l=.8*(t[0]-s[0])/r+.2*l,u=.8*(t[1]-s[1])/r+.2*u,s=[t[0],t[1]],c=n,a=i.raf(f)}function p(){a&&(i.cancelRaf(a),a=0,!(Math.hypot(l,u)<n)&&(l*=Hi,u*=Hi,c=i.now(),o=i.raf(m)))}function m(){let e=i.now(),n=Math.min(64,e-c);c=e;let a=Math.exp(-n/Vi),s=Vi*(1-a);t(l*s,u*s),l*=a,u*=a,o=Math.hypot(l,u)*Vi>r?i.raf(m):0}function h(){a&&i.cancelRaf(a),o&&i.cancelRaf(o),a=o=0}}function Ki(e,t){let n=Math.sin(t/2);return[e[0]*n,e[1]*n,e[2]*n,Math.cos(t/2)]}function qi(e,t){return[e[3]*t[0]+e[0]*t[3]+e[1]*t[2]-e[2]*t[1],e[3]*t[1]-e[0]*t[2]+e[1]*t[3]+e[2]*t[0],e[3]*t[2]+e[0]*t[1]-e[1]*t[0]+e[2]*t[3],e[3]*t[3]-e[0]*t[0]-e[1]*t[1]-e[2]*t[2]]}function Ji(e){let t=Math.hypot(e[0],e[1],e[2],e[3]);return t>0?[e[0]/t,e[1]/t,e[2]/t,e[3]/t]:[0,0,0,1]}function Yi(e,t){let n=e[0],r=e[1],i=e[2],a=e[3],o=r*t[2]-i*t[1],s=i*t[0]-n*t[2],c=n*t[1]-r*t[0];return[t[0]+2*(a*o+r*c-i*s),t[1]+2*(a*s+i*o-n*c),t[2]+2*(a*c+n*s-r*o)]}var Xi=[`zoom`,`pan`,`auto`],Zi=200;function Qi(e,t,n,r){return e===`pan`||e===`auto`&&(r-n.at>Zi&&(n.pans=!1),n.at=r,t.deltaX&&(n.pans=!0),n.pans)}function $i(e){if(Xi.indexOf(e)<0)throw Error("Unknown `wheel` of the camera: "+e+". Expected `zoom`, `pan` or `auto`")}function ea(e,t,n,r,i){let a={ax:t,ay:n,bx:r,by:i},o=Math.hypot(r-t,i-n),s=0,c=!1,l=!1;return{move:u,zooms:()=>l,turns:()=>c};function u(t,n,r,i,u){let d=Math.hypot(a.bx-a.ax,a.by-a.ay),f=Math.hypot(r-t,i-n),p=Math.atan2(i-n,r-t)-Math.atan2(a.by-a.ay,a.bx-a.ax);p>Math.PI&&(p-=2*Math.PI),p<-Math.PI&&(p+=2*Math.PI),s+=p;let m=c;!c&&u&&Math.abs(s)*f/2>e.rotateArc&&(c=!0);let h=l;!l&&o>0&&f>0&&Math.abs(Math.log2(f/o))>=.1&&(l=!0);let g={cx:(t+r)/2,cy:(n+i)/2,panX:(t+r-a.ax-a.bx)/2,panY:(n+i-a.ay-a.by)/2,zoom:h&&d>0&&f>0?1-d/f:0,turn:m&&u?p:0};return a={ax:t,ay:n,bx:r,by:i},g}}var ta={wheel:`zoom`,rotate:!0,doubleTapZoom:!0,twoFingerTapZoom:!0,inertia:!0,keys:!0,limits:!0,rotateSpeed:.4,rotateArc:25},na={ArrowLeft:`left`,KeyA:`left`,ArrowRight:`right`,KeyD:`right`,ArrowUp:`up`,KeyW:`up`,ArrowDown:`down`,KeyS:`down`,Equal:`in`,NumpadAdd:`in`,"+":`in`,"=":`in`,Minus:`out`,NumpadSubtract:`out`,"-":`out`,_:`out`,KeyQ:`turnRight`,KeyE:`turnLeft`,KeyR:`tiltUp`,KeyF:`tiltDown`},ra={turnRight:!0,turnLeft:!0,tiltUp:!0,tiltDown:!0},ia=Math.PI/1800,aa=200;function oa(e,t={},n={}){let r=la({...ta,...t}),i=n.requestAnimationFrame||(e=>requestAnimationFrame(e)),a=n.cancelAnimationFrame||(e=>cancelAnimationFrame(e)),o=n.now||(()=>performance.now()),s=n.limits||(()=>null);e.setCameraController(()=>Wi(e,{now:o,requestAnimationFrame:i,cancelAnimationFrame:a,limits:()=>r.limits?s():null}));let c=e.getCameraController(),l=n.is3D||(()=>!0),u=n.depthAt||(()=>null),d=n.shownAt||(()=>null),f=n.reducedMotion||(()=>typeof matchMedia==`function`&&matchMedia(`(prefers-reduced-motion: reduce)`).matches),p=()=>!!(r.rotate&&c.allowRotation&&(r.rotate===`always`||l())),m=()=>p()&&!!c.allowPinchRotation,h=l(),g=c.getOrientation(),_=new Map,v=null,y=null,b=!1,x=!1,S={pans:!1,at:-1/0},C=-1/0,w=new Map,T=0,E={x:0,y:0,turn:0,tilt:0,zoom:0};return{handler:{name:`camera`,priority:1/0,press:e=>e.button>=0&&e.button<=2,down(e){_.set(e.id,{p:e,x:e.clientX,y:e.clientY}),_.size>=2&&(b=!0,D(),y=null)},dragstart(e){if(_.size===1){let t=e.button===2||e.altKey,n=p()&&e.button!==1&&l()!==t;v=n?`rotate`:`pan`,D(),n?A():k(e.clientX,e.clientY),x=r.inertia&&!f(),x&&(n?c.rotateAnimation:c.panAnimation).start()}},drag:j,dragend:e=>M(e,!1),up:e=>M(e,!0),cancel:e=>M(e,!0),wheel:N,doubletap(e){return!r.doubleTapZoom||e.shiftKey||e.metaKey||e.ctrlKey||e.altKey?!1:(k(e.clientX,e.clientY),c.zoomToClientCoordinates(e.clientX,e.clientY,.5,!f()),!0)},twofingertap(e){return r.twoFingerTapZoom?(k(e.clientX,e.clientY),c.zoomToClientCoordinates(e.clientX,e.clientY,-1,!f()),!0):!1},key:F,keyup:I,blur:L},stop:D,dispose:B,depthChanged:O,controls:c,getOptions:()=>({...r}),setOptions(e){r=la({...r,...e}),S.pans=!1}};function D(){c.panAnimation.cancel(),c.rotateAnimation.cancel()}function O(){let e=l();if(e===h)return;if(h=e,h){g=c.getOrientation();return}D(),c.setOrientation(g);let t=c.sightToPlane();t&&c.setPivotDistance(t),c.redraw()}function k(e,t){if(!l())return;let n=u(e,t);n>0&&c.setPivotDistance(n)}function A(){let e=d();e?(l()&&e.depth>0&&c.setPivotDistance(e.depth),c.turnAbout(e.clientX,e.clientY)):c.turnAbout()}function j(){if(_.size===1){let e=_.values().next().value,t=e.p.clientX-e.x,n=e.p.clientY-e.y;if(e.x=e.p.clientX,e.y=e.p.clientY,!t&&!n)return;if(v===`rotate`){let e=r.rotateSpeed*Math.PI/180;c.turn(-n*e,-t*e,0)}else c.panByAbsoluteOffset(t,n);c.redraw();return}let e=_.values(),t=e.next().value,n=e.next().value;y||(y=ea(r,t.x,t.y,n.x,n.y),k((t.x+n.x)/2,(t.y+n.y)/2));let i=y.move(t.p.clientX,t.p.clientY,n.p.clientX,n.p.clientY,m());(i.panX||i.panY)&&c.panByAbsoluteOffset(i.panX,i.panY),i.turn&&c.rollAt(i.cx,i.cy,i.turn),c.redraw(),i.zoom&&c.zoomToClientCoordinates(i.cx,i.cy,i.zoom),_.forEach(e=>{e.x=e.p.clientX,e.y=e.p.clientY})}function M(e,t){_.delete(e.id)&&(y=null,!_.size&&(v&&x&&!t&&!b?(v===`rotate`?c.rotateAnimation:c.panAnimation).stop():D(),v=null,b=!1,x=!1))}function N(e){D();let t=o();if(t-C>aa&&k(e.clientX,e.clientY),C=t,!e.ctrlKey&&!e.metaKey&&P(e))return c.panByAbsoluteOffset(-e.deltaX,-e.deltaY),c.redraw(),!0;let n=e.deltaY*(e.ctrlKey?.01:.002);return n=Math.max(-.5,Math.min(.5,n)),n&&c.zoomToClientCoordinates(e.clientX,e.clientY,1-Math.exp(n)),!0}function P(e){return Qi(r.wheel,e,S,o())}function F(e){if(!r.keys||e.ctrlKey||e.metaKey||e.altKey)return!1;let t=na[e.code]||na[e.key];return!t||ra[t]&&!p()?!1:(!w.size&&!T&&A(),w.set(e.code||e.key,t),R(),!0)}function I(e){e.key===`Meta`?w.clear():w.delete(e.code||e.key)}function L(){w.clear()}function R(){T||=i(z)}function z(){T=0;let e={left:0,right:0,up:0,down:0,in:0,out:0,turnLeft:0,turnRight:0,tiltUp:0,tiltDown:0};w.forEach(t=>{e[t]=1}),E.x=ca(E.x*.9+e.left-e.right,.5),E.y=ca(E.y*.9+e.up-e.down,.5),E.turn=ca(E.turn*.9+(e.turnLeft-e.turnRight)*ia,ia/2),E.tilt=ca(E.tilt*.9+(e.tiltUp-e.tiltDown)*ia,ia/2),E.zoom=ca(E.zoom*.7+e.in-e.out,.5);let t=!1;(E.x||E.y)&&(c.panByAbsoluteOffset(E.x,E.y),t=!0),(E.turn||E.tilt)&&(c.turn(-E.tilt,-E.turn,0),t=!0),E.zoom&&(c.zoomCenterByScaleFactor(Math.sign(E.zoom)*.025,0,0),t=!0),t&&(c.redraw(),R())}function B(){D(),T&&a(T),T=0,_.clear(),w.clear(),sa(e)}}function sa(e){let t=e.getDrawContext().view,n=[t.position[0],t.position[1],t.position[2]];e.setCameraController(()=>_t(e));let r=e.getCameraController();t.position[0]=n[0],t.position[1]=n[1],t.position[2]=n[2],r.setViewBox()}function ca(e,t){return Math.abs(e)<t?0:e}function la(e){return $i(e.wheel),e}var ua=1500,da=16,fa=1e3,pa=[`pointerup`,`keyup`,`click`,`scroll`,`transitionend`,`animationend`];function ma(e,t){let n=t||va(e),r=null,i=null,a=new Set,o=0,s=()=>{o=0,a.forEach(e=>e())},c=()=>{r&&(i=r),r=null,a.size&&!o&&(o=setTimeout(s,0))},l=typeof document<`u`?document:null,u=typeof window<`u`?window:null;l&&l.addEventListener&&pa.forEach(e=>l.addEventListener(e,c,!0)),u&&u.addEventListener&&u.addEventListener(`resize`,c);let d=u&&u.visualViewport;return d&&d.addEventListener&&d.addEventListener(`resize`,c),{covered(e,t){return n(e,t,f())},coveredIn(e,t,r,i,a){let o=f(),s=Math.max(1,Math.ceil((r-e)/a)),c=Math.max(1,Math.ceil((i-t)/a));for(let a=0;a<=c;++a)for(let l=0;l<=s;++l)if(n(e+(r-e)*l/s,t+(i-t)*a/c,o))return!0;return!1},area(e){let t=f(),i=Date.now();return(e||!r||i-r.time>fa||r.width!==t.width||r.height!==t.height)&&(r=ba(t.width,t.height,(e,r)=>n(e,r,t)),r.time=i),r},last(){return r||i},forget:c,onChange(e){return a.add(e),()=>a.delete(e)},dispose(){r=i=null,a.clear(),clearTimeout(o),l&&l.removeEventListener&&pa.forEach(e=>l.removeEventListener(e,c,!0)),u&&u.removeEventListener&&u.removeEventListener(`resize`,c),d&&d.removeEventListener&&d.removeEventListener(`resize`,c)}};function f(){return e.getBoundingClientRect()}}var ha=12;function ga(e,t,n,r=`top`,i=0){let a=t.getBoundingClientRect(),o=e.offsetWidth,s=Math.max(e.offsetHeight,i),c=_a(a,e),l=n?n.spot(o,s,ha,r,c):null;!l&&n&&c.length&&(l=n.spot(o,s,ha,r)),l||={x:ha,y:r===`bottom`?Math.max(ha,a.height-s-ha):ha},e.style.left=a.left+l.x+`px`,e.style.top=a.top+l.y+`px`}function _a(e,t=null,n=typeof document<`u`?document:null){let r=[];return n&&n.querySelectorAll(`[data-graph-overlay]`).forEach(n=>{if(t&&(n===t||n.contains(t)||t.contains(n)))return;let i=n.getBoundingClientRect();i.width<=0||i.height<=0||i.right<=e.left||i.left>=e.right||i.bottom<=e.top||i.top>=e.bottom||r.push({x:i.left-e.left,y:i.top-e.top,width:i.width,height:i.height})}),r}function va(e){let t=e.getRootNode?e.getRootNode():null;if((!t||typeof t.elementFromPoint!=`function`)&&(t=typeof document<`u`?document:null),!t)return()=>!1;let n=typeof window<`u`?window.visualViewport:null;return(r,i,a)=>{let o=a.left+r,s=a.top+i;if(n&&s>n.offsetTop+n.height)return!0;let c=t.elementFromPoint(o,s);if(c===e)return!1;if(!c||!ya(c))return!0;let l=t.elementsFromPoint(o,s);for(let t=0;t<l.length;++t){if(l[t]===e)return!1;if(!ya(l[t]))return!0}return!0}}function ya(e){return!!(e.closest&&e.closest(`[data-graph-overlay]`))}function ba(e,t,n,r){let i=r||Math.max(da,Math.ceil(Math.sqrt(e*t/ua))),a=Math.max(1,Math.ceil(e/i)),o=Math.max(1,Math.ceil(t/i)),s=a*o,c=new Uint8Array(s),l=!1,u=!0;for(let r=0;r<o;++r){let o=Math.min((r+.5)*i,t-.5);for(let t=0;t<a;++t)n(Math.min((t+.5)*i,e-.5),o)?(c[r*a+t]=1,l=!0):u=!1}let d=xa(c,a,o),f,p=null;return{width:e,height:t,cell:i,cols:a,rows:o,hidden:c,clearance:d,anyHidden:l,allHidden:u,isHidden(e,t){let n=Math.floor(e/i),r=Math.floor(t/i);return n<0||r<0||n>=a||r>=o||c[r*a+n]===1},nearest(e,t,n){if(u)return null;for(let r=n;;r/=2){let n=_(e,t,r<1?0:r);if(n||r<1)return n}},center(){if(u)return null;let n=-1,r=-1,s=1/0;for(let l=0;l<o;++l)for(let o=0;o<a;++o){let u=l*a+o;if(c[u])continue;let f=(o+.5)*i,p=(l+.5)*i,m=Math.min((d[u]-.5)*i,f,p,e-f,t-p),h=Math.abs(f-e/2)+Math.abs(p-t/2);(m>r||m===r&&h<s)&&(n=u,r=m,s=h)}return n<0?null:{x:Math.min((n%a+.5)*i,e),y:Math.min((Math.floor(n/a)+.5)*i,t)}},largestRect(){if(f!==void 0)return f;if(u)return f=null;if(!l)return f={x:0,y:0,width:e,height:t};let n=Sa(c,a,o);if(!n)return f=null;let r=n.c0*i,s=n.r0*i;return f={x:r,y:s,width:Math.min(e,(n.c1+1)*i)-r,height:Math.min(t,(n.r1+1)*i)-s},f},spot(n,r,s=0,c=`top`,l=null){if(u)return null;let d=s,f=e-s-n,p=s,h=t-s-r;if(f<d||h<p)return null;let _=m(),v=Math.max(s,i/2),y=x(d,f),b=x(p,h);c===`bottom`&&b.reverse();for(let e=0;e<b.length;++e)for(let t=0;t<y.length;++t){let c=y[t],u=b[e],d=Math.max(0,Math.floor((c-v)/i)),f=Math.min(a-1,Math.floor((c+n+v)/i));if(g(_,d,Math.max(0,Math.floor((u-v)/i)),f,Math.min(o-1,Math.floor((u+r+v)/i)))===0&&!(l&&l.some(e=>c<e.x+e.width+s&&c+n+s>e.x&&u<e.y+e.height+s&&u+r+s>e.y)))return{x:c,y:u}}return null;function x(e,t){let n=[e];for(let r=Math.ceil(e/i);r*i<t;++r)r*i>e&&n.push(r*i);return t>e&&n.push(t),n}},boxCovered(e,t,n,r,s=i/2){if(!l)return!1;let c=Math.max(0,Math.floor((e-s)/i)),u=Math.min(a-1,Math.floor((e+n+s)/i)),d=Math.max(0,Math.floor((t-s)/i)),f=Math.min(o-1,Math.floor((t+r+s)/i));return u<c||f<d?!1:g(m(),c,d,u,f)>0}};function m(){return p||=h(),p}function h(){let e=new Uint32Array((a+1)*(o+1));for(let t=0;t<o;++t){let n=0;for(let r=0;r<a;++r)n+=c[t*a+r],e[(t+1)*(a+1)+r+1]=e[t*(a+1)+r+1]+n}return e}function g(e,t,n,r,i){let o=a+1;return e[(i+1)*o+r+1]-e[n*o+r+1]-e[(i+1)*o+t]+e[n*o+t]}function _(n,r,s){let l=s>0?s/i+1:1,u=s,f=s,p=e-s,m=t-s;if(u>p||f>m)return null;let h=null,g=1/0;for(let e=0;e<o;++e){let t=Math.max(e*i,f),o=Math.min((e+1)*i,m);if(t>o)continue;let s=Math.min(Math.max(r,t),o),_=s-r;if(!(_*_>=g))for(let t=0;t<a;++t){let r=e*a+t;if(c[r]||d[r]<l)continue;let o=Math.max(t*i,u),f=Math.min((t+1)*i,p);if(o>f)continue;let m=Math.min(Math.max(n,o),f),v=(m-n)*(m-n)+_*_;v<g&&(g=v,h={x:m,y:s})}}return h}}function xa(e,t,n){let r=65535,i=new Uint16Array(t*n);for(let t=0;t<i.length;++t)i[t]=e[t]?0:r;for(let e=0;e<n;++e)for(let n=0;n<t;++n){let a=e*t+n;if(!i[a])continue;let o=i[a];n>0&&(o=Math.min(o,i[a-1]+1)),e>0&&(o=Math.min(o,i[a-t]+1),n>0&&(o=Math.min(o,i[a-t-1]+1)),n<t-1&&(o=Math.min(o,i[a-t+1]+1))),i[a]=Math.min(o,r)}for(let e=n-1;e>=0;--e)for(let a=t-1;a>=0;--a){let o=e*t+a;if(!i[o])continue;let s=i[o];a<t-1&&(s=Math.min(s,i[o+1]+1)),e<n-1&&(s=Math.min(s,i[o+t]+1),a<t-1&&(s=Math.min(s,i[o+t+1]+1)),a>0&&(s=Math.min(s,i[o+t-1]+1))),i[o]=Math.min(s,r)}return i}function Sa(e,t,n){let r=new Int32Array(t),i=new Int32Array(t+1),a=null,o=0;for(let s=0;s<n;++s){for(let n=0;n<t;++n)r[n]=e[s*t+n]?0:r[n]+1;let n=0;for(let e=0;e<=t;++e){let c=e<t?r[e]:0;for(;n>0&&r[i[n-1]]>=c;){let t=r[i[--n]],c=n>0?i[n-1]+1:0,l=t*(e-c);l>o&&(o=l,a={c0:c,c1:e-1,r0:s-t+1,r1:s})}i[n++]=e}}return a}var Ca=6;function wa(e,t,n,r,i,a,o={}){if(a.fill(0,0,t),t<2)return a;let s=1/0,c=1/0,l=1/0,u=-1/0,d=-1/0,f=-1/0;for(let n=0,r=0;n<t;++n,r+=4){let t=e[r],n=e[r+1],a=i?e[r+2]:0;t<s&&(s=t),t>u&&(u=t),n<c&&(c=n),n>d&&(d=n),a<l&&(l=a),a>f&&(f=a)}if(!(u>=s))return a;let p=u-s,m=d-c,h=i?f-l:0,g=Math.max(Ta(e,t,s,c,l,p,m,h,i,o)*1.5,Ea(r,t,o)/Ca);if(!(g>0))return a;let _=1;for(;_<2*t;)_*=2;let v=_-1;(!o.start||o.start.length<_+1)&&(o.start=new Int32Array(_+1),o.fill=new Int32Array(_)),(!o.cellOf||o.cellOf.length<t)&&(o.cellOf=new Int32Array(t*3),o.order=new Int32Array(t));let y=o.start,b=o.fill,x=o.cellOf,S=o.order;y.fill(0,0,_+1);let C=(e,t,n)=>(Math.imul(e,73856093)^Math.imul(t,19349663)^Math.imul(n,83492791))&v;for(let n=0,r=0;n<t;++n,r+=4){let t=Math.floor((e[r]-s)/g),a=Math.floor((e[r+1]-c)/g),o=i?Math.floor((e[r+2]-l)/g):0;x[3*n]=t,x[3*n+1]=a,x[3*n+2]=o,y[C(t,a,o)+1]+=1}for(let e=0;e<_;++e)y[e+1]+=y[e];b.set(y.subarray(0,_));for(let e=0;e<t;++e)S[b[C(x[3*e],x[3*e+1],x[3*e+2])]++]=e;for(let o=0,s=0;o<t;++o,s+=4){let t=r[o];if(!(t>0))continue;let c=Math.min(Ca,Math.ceil(t/g)),l=e[s],u=e[s+1],d=i?e[s+2]:0,f=n[o],p=x[3*o],m=x[3*o+1],h=x[3*o+2],_=t*t;for(let t=0;t<=c;++t){let r=(t-1)*g;if(t>1&&r*r>=_)break;let a=i?h-t:0,s=i?h+t:0;for(let r=a;r<=s;++r){let a=i&&Math.abs(r-h)===t;for(let s=m-t;s<=m+t;++s){let c=a||Math.abs(s-m)===t||t===0?1:2*t;for(let a=p-t;a<=p+t;a+=c){let t=C(a,s,r);for(let r=y[t],a=y[t+1];r<a;++r){let t=S[r];if(t===o||n[t]<f)continue;let a=t*4,s=e[a]-l,c=e[a+1]-u,p=i?e[a+2]-d:0,m=s*s+c*c+p*p;m<_&&(_=m)}}}}}_<t*t&&(a[o]=Math.sqrt(_))}return a}function Ta(e,t,n,r,i,a,o,s,c,l){let u=c?16:32,d=c?u*u*u:u*u;(!l.bins||l.bins.length<d)&&(l.bins=new Int32Array(d));let f=l.bins;f.fill(0,0,d);let p=Math.max(a,1e-9)/u,m=Math.max(o,1e-9)/u,h=Math.max(s,1e-9)/u;for(let a=0,o=0;a<t;++a,o+=4){let t=Math.min(u-1,Math.floor((e[o]-n)/p)),a=Math.min(u-1,Math.floor((e[o+1]-r)/m)),s=c?Math.min(u-1,Math.floor((e[o+2]-i)/h)):0;f[(s*u+a)*u+t]+=1}let g=Array.from(f.subarray(0,d)).filter(e=>e>0).sort((e,t)=>t-e),_=1;for(let e=0,n=0;e<g.length&&(n+=g[e],_=g[e],!(n>=t/2));++e);let v=c?p*m*h:p*m;return(c?Math.cbrt:Math.sqrt)(v/_)}function Ea(e,t,n){n.sample||=new Float32Array(1024);let r=n.sample,i=Math.min(t,r.length),a=t/i;for(let t=0;t<i;++t)r[t]=e[Math.floor(t*a)];return r.subarray(0,i).sort()[i>>1]}var Da={dark:{nodeColor:2432236799,linkColor:4294967056,styles:{pointedColor:4294967295,selectedColor:4290923519,ringHalo:204},node:`#90f8fc`,link:4294967040,linkInk:.25,text:3874222847,pointedRing:4294967295,selectedRing:4290923519,focusedRing:2145906687,labelColor:4294967295,labelHalo:204034790,panel:`rgba(9,22,44,0.96)`,panelText:`#e8f1ff`,panelBorder:`rgba(255,255,255,0.18)`,panelShadow:`0 2px 10px rgba(0,0,0,0.45)`,field:`rgba(0,0,0,0.35)`,fieldBorder:`rgba(255,255,255,0.3)`,chosen:`rgba(255,255,255,0.16)`,box:`rgba(255,255,255,0.08)`,boxBorder:`rgba(255,255,255,0.85)`},light:{nodeColor:192580351,linkColor:455357232,styles:{pointedColor:286795775,selectedColor:3025340927,ringHalo:4294967244},node:`#0b7a8a`,link:455357184,linkInk:.35,text:455357439,pointedRing:286795775,selectedRing:3025340927,focusedRing:242520319,labelColor:455357439,labelHalo:4294967270,panel:`rgba(255,255,255,0.97)`,panelText:`#1b2433`,panelBorder:`rgba(27,36,51,0.2)`,panelShadow:`0 2px 10px rgba(27,36,51,0.18)`,field:`rgba(27,36,51,0.04)`,fieldBorder:`rgba(27,36,51,0.35)`,chosen:`rgba(27,36,51,0.1)`,box:`rgba(27,36,51,0.06)`,boxBorder:`rgba(27,36,51,0.8)`}};function Oa(e){if(!Object.prototype.hasOwnProperty.call(Da,e))throw Error(`Unknown theme: `+e+". Expected `dark` or `light`");return Da[e]}function ka(e){return Ma(ja(e))>.179?`light`:`dark`}function Aa(e,t){let n=Oa(t),r=e.style;r.background=n.panel,r.color=n.panelText,r.border=`1px solid `+n.panelBorder,r.boxShadow=n.panelShadow}function ja(e){let t=e.replace(`#`,``);return t.length===3&&(t=t.split(``).map(e=>e+e).join(``)),[0,2,4].map(e=>parseInt(t.slice(e,e+2),16))}function Ma(e){let[t,n,r]=e.map(e=>(e/=255,e<=.03928?e/12.92:((e+.055)/1.055)**2.4));return .2126*t+.7152*n+.0722*r}var Na={distance:{mouse:3,pen:6},time:120},Pa=20,Fa={name:`hover`,attach(e,t={}){let n=null,r=null,i=0,a=null,o=t.rest===!1?null:Object.assign({},Na,t.rest||{}),s=t.stillReach===void 0?Pa:t.stillReach,c=!o,l=null,u=0;return e.input.add({name:`hover`,priority:0,hover(e){n=e,n?o&&((!l||Math.hypot(n.x-l.x,n.y-l.y)>=m(n))&&(l={x:n.x,y:n.y,t:performance.now()},c=!1),c||h()):(c=!o,l=null,g()),i||=requestAnimationFrame(d)}}),e.onFrame(e=>{n&&(e.positions||e.camera||e.structure)&&f(!0)}),e.provide(`litAt`,(e,t)=>r&&n&&Math.hypot(e-n.x,t-n.y)<=m(n)?r:null),{get:()=>r?r.node:null,dispose(){i&&cancelAnimationFrame(i),i=0,g(),n=null,v(null)}};function d(){i=0,f(!1)}function f(t){let i=null;n&&!e.input.dragging()&&(i=t&&c&&r&&p(r.node)?r:e.pick(n.x,n.y,{pointerType:n.pointerType,width:n.width,sticky:r?r.node:null})),i&&r&&i.node===r.node?r=i:v(c||!i?i:null),y(i)}function p(t){let r=e.get?e.get(`labelTargets`):null,i=r?r.boxOf(t):null;if(i&&n.x>=i.x&&n.x<=i.x+i.width&&n.y>=i.y&&n.y<=i.y+i.height)return!0;let a=e.discsOf?e.discsOf([t])[0]:null;return!!a&&Math.hypot(a.x-n.x,a.y-n.y)-a.radius<=s}function m(e){let t=o.distance;return typeof t==`number`?t:t[e.pointerType]||t.mouse||3}function h(){u||=setTimeout(_,Math.max(10,l.t+o.time-performance.now()))}function g(){clearTimeout(u),u=0}function _(){u=0,n&&l&&!c&&(performance.now()-l.t>=o.time-1?(c=!0,f(!1)):h())}function v(i){let a=r?r.node:null,o=i?i.node:null;if(r=i,a===o)return;a&&(e.flags.set(a.id,1,!1),x());let s=e.emit(`hover`,{node:o,previous:a,id:o?o.id:void 0,row:i?i.row:-1,hit:i,x:n?n.x:0,y:n?n.y:0,clientX:n?n.clientX:0,clientY:n?n.clientY:0,pointerType:n?n.pointerType:null,originalEvent:n?n.originalEvent:null});o&&!s.defaultPrevented&&(e.flags.set(o.id,1,!0),t.holdStill&&b(o))}function y(t){if(!n){e.setCursor(null);return}let r=e.input.claimant({id:-1,pointerType:n.pointerType,button:0,x:n.x,y:n.y,downX:n.x,downY:n.y,shiftKey:n.shiftKey,altKey:n.altKey,ctrlKey:n.ctrlKey,metaKey:n.metaKey,hit:t,node:t?t.node:null}),i=r&&r.cursor?r.cursor:t?`pointer`:null;e.setCursor(i)}function b(t){let n=e.layout;a={node:t,layout:n,wasPinned:n.isNodePinned(t)},n.pinNode(t,!0)}function x(){a&&=(a.layout===e.layout&&e.graph.getNode(a.node.id)&&!e.flags.has(a.node.id,e.FLAGS.DRAGGED)&&a.layout.pinNode(a.node,a.wasPinned),null)}}},Ia={name:`select`,attach(e,t={}){let n=new Set,r=null;e.input.add({name:`select`,priority:30,cursor:`crosshair`,press:e=>t.box!==!1&&e.button===0&&e.shiftKey,longpress(e){return t.box===!1||e.button!==0||e.node||r?!1:(u(e),!0)},dragstart(e){r||u(e)},up(e){r&&r.pointerId===e.id&&d()},drag(e){r&&r.pointerId===e.id&&(r.x1=e.x,r.y1=e.y,r.clientX1=e.clientX,r.clientY1=e.clientY,m(),r.frame||(r.frame=requestAnimationFrame(f)))},dragend(t){if(!r||r.pointerId!==t.id)return;let n=new Set(r.base);e.nodesInRect(r.x0,r.y0,r.x1,r.y1).forEach(e=>n.add(e.id)),h(),c(n,t)},cancel(e){r&&r.pointerId===e.id&&d()},tap(e){if(e.button!==0)return!1;let t=e.metaKey||e.ctrlKey;if(!e.node)return!e.shiftKey&&!t&&n.size&&c(new Set,e),!1;let r=e.node.id,i;return t?(i=new Set(n),i.has(r)?i.delete(r):i.add(r)):i=e.shiftKey?new Set(n).add(r):new Set([r]),c(i,e),!1},key(t){return t.key===`Escape`?r?(e.input.cancel(r.pointerId),!0):n.size?(c(new Set,t),!0):!1:!1}}),e.graph.on(`changed`,g);let i=e.scene&&e.scene.getDrawContext?e.scene.getDrawContext().canvas:null,a=i&&i.ownerDocument;return a&&t.copy!==!1&&a.addEventListener(`copy`,s),{get:o,set(e){return c(new Set(Array.from(e||[],La)),null)},clear(){return c(new Set,null)},has(e){return n.has(La(e))},dispose(){r&&e.input.cancel(r.pointerId),e.graph.off(`changed`,g),a&&a.removeEventListener(`copy`,s),l(new Set),n.clear()}};function o(){let t=[];return n.forEach(n=>{let r=e.graph.getNode(n);r&&t.push(r)}),t}function s(r){if(!n.size||!r.clipboardData||a.getSelection&&String(a.getSelection()||``))return;let s=a.activeElement;if(s&&s!==i&&s!==a.body&&(s.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(s.tagName)))return;let c=o(),l=typeof t.copy==`function`?t.copy(c):c.map(t=>e.labelOf(t)).join(`
`);if(typeof l!=`string`||!l)return;r.clipboardData.setData(`text/plain`,l),r.preventDefault(),e.emit(`copy`,{nodes:c,text:l});let u=e.get(`announce`);u&&u(c.length===1?`Copied ${e.labelOf(c[0])}.`:`Copied ${c.length} nodes.`)}function c(t,r){t.forEach(n=>{e.graph.getNode(n)||t.delete(n)});let i=[],a=[];return t.forEach(e=>{n.has(e)||i.push(e)}),n.forEach(e=>{t.has(e)||a.push(e)}),!i.length&&!a.length?(l(t),!0):e.emit(`select`,{nodes:_(t),added:_(i),removed:_(a),node:r&&r.node?r.node:null,pointerType:r?r.pointerType:null,originalEvent:r?r.originalEvent||r.event||r:null}).defaultPrevented?(l(n),!1):(n=t,l(n),!0)}function l(t){e.flags.ids(2).forEach(n=>{t.has(n)||e.flags.set(n,2,!1)}),t.forEach(t=>e.flags.set(t,2,!0))}function u(t){let i=t.shiftKey||t.metaKey||t.ctrlKey;r={pointerId:t.id,base:i?new Set(n):new Set,x0:t.downX,y0:t.downY,x1:t.x,y1:t.y,clientX0:t.downClientX,clientY0:t.downClientY,clientX1:t.clientX,clientY1:t.clientY,element:p(),frame:0},m(),e.setCursor(`crosshair`,2)}function d(){let e=n;h(),l(e)}function f(){if(!r)return;r.frame=0;let t=new Set(r.base);e.nodesInRect(r.x0,r.y0,r.x1,r.y1).forEach(e=>t.add(e.id)),l(t)}function p(){if(typeof document>`u`)return null;let n=document.createElement(`div`),r=Oa(e.view.getTheme());return n.style.cssText=`position:fixed;pointer-events:none;z-index:2147483647;box-sizing:border-box;border:1px solid `+r.boxBorder+`;background:`+r.box+`;`+(t.boxStyle||``),document.body.appendChild(n),n}function m(){if(!r.element)return;let e=Math.min(r.clientX0,r.clientX1),t=Math.min(r.clientY0,r.clientY1),n=Math.abs(r.clientX1-r.clientX0),i=Math.abs(r.clientY1-r.clientY0),a=r.element.style;n<2&&i<2?(a.left=r.clientX0-12+`px`,a.top=r.clientY0-12+`px`,a.width=a.height=`24px`,a.borderRadius=`50%`):(a.borderRadius=`0`,a.left=e+`px`,a.top=t+`px`,a.width=n+`px`,a.height=i+`px`)}function h(){r.frame&&cancelAnimationFrame(r.frame),r.element&&r.element.parentNode&&r.element.parentNode.removeChild(r.element),r=null,e.setCursor(null)}function g(e){e.forEach(e=>{e.changeType===`remove`&&e.node&&n.delete(e.node.id)})}function _(t){let n=[];return t.forEach(t=>{let r=e.graph.getNode(t);r&&n.push(r)}),n}}};function La(e){return e&&typeof e==`object`&&`id`in e?e.id:e}var Ra={ArrowRight:{x:1,y:0,name:`to the right`},ArrowLeft:{x:-1,y:0,name:`to the left`},ArrowUp:{x:0,y:-1,name:`above`},ArrowDown:{x:0,y:1,name:`below`}},za=10,Ba=1,Va=`wheel`,Ha={zoom:[`Wheel, pinch`,`zoom`],pan:[`Wheel`,`pans; a pinch or Cmd/Ctrl + wheel zooms`],auto:[`Wheel, pinch`,`zoom; a trackpad’s two-finger swipe sideways pans`]},Ua=[[`Drag a node or its label`,`moves it; what lights up is what moves`],[`Drag the background`,`pans a 2D drawing and turns a 3D one; a right or middle drag pans`],[`Two fingers`,`pan and pinch to zoom, twist to roll (3D); also while one holds a node`],Va,[`Double click or tap`,`zoom in; a two-finger tap zooms out`],[`Click or tap a node`,`its details and neighbours; Shift adds, Cmd/Ctrl toggles; the background clears`],[`Shift drag, or long press`,`on the background: a box that selects`]],Wa=[[`Enter`,`focus a node; on a focused node, select it (Shift adds, Cmd/Ctrl toggles)`],[`Arrows`,`nearest node in that direction`],[`] and [`,`next and previous neighbour`],[`Space`,`walk into the focused node’s neighbours`],[`Backspace`,`back to where the walk came from`],[`Shift+arrows`,`move the node (Alt: small steps); release Shift to drop it`],[`/`,`search`],[`Escape`,`close, clear, then leave the nodes`],[`WASD, + and −`,`move and zoom the camera`],[`Q E, R F`,`turn the drawing (3D)`]],Ga=`position:fixed;z-index:2147483646;max-width:360px;padding:8px 10px;border-radius:4px;font:12px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif;`,Ka=`position:absolute;width:1px;height:1px;margin:-1px;padding:0;border:0;overflow:hidden;clip:rect(0 0 0 0);clip-path:inset(50%);white-space:nowrap;`;function qa(e){let t=Ha[e]||Ha.zoom;return Ua.map(e=>e===Va?t:e)}var Ja={name:`navigate`,attach(e,t={}){let n=e.scene.getDrawContext().canvas,r=e.graph,i=null,a=!1,o=null,s=[],c=null,l=t.announce===!1?null:eo(),u=null,d=to(n,[`role`,`aria-roledescription`,`aria-label`]);n.setAttribute(`role`,`application`),n.setAttribute(`aria-roledescription`,`graph`),O(),n.addEventListener(`focus`,k),n.addEventListener(`blur`,A),r.on(`changed`,j),e.on(`tap`,e=>{e.pointerType!==`keyboard`&&e.node&&h(e.node)}),e.input.add({name:`navigate-escape`,priority:15,key(e){return e.key===`Escape`?c?(E(!0),!0):u?(I(),!0):!1:!1}}),e.input.add({name:`navigate`,priority:40,key:p,keyup(e){e.key===`Shift`&&c&&E(!1)},blur(){c&&E(!1)}});let f={focus:e=>m(e,`api`),get:()=>i,clear:g,announce:M,help(e){return(e===void 0?!u:e)?u||N():I(),!!u}};return e.provide(`focus`,{get:()=>i,set:(e,t)=>m(e,t||`api`),clear:g}),e.provide(`announce`,M),Object.assign(f,{dispose(){c&&E(!0),v(),I(),n.removeEventListener(`focus`,k),n.removeEventListener(`blur`,A),r.off(`changed`,j),no(n,d),l&&l.parentNode&&l.parentNode.removeChild(l),l=null,i=null}});function p(e){if(e.ctrlKey&&e.key!==`Enter`||e.metaKey&&e.key!==`Enter`)return!1;if(e.key===`?`)return t.help!==!1&&(N(),!0);if(e.key===`Enter`){if(!i||!a){let e=i||y();if(!e)return M(`This graph has no nodes.`),!0;m(e,i?`return`:`enter`)}else w(e);return!0}if(e.key===`Escape`)return!i||!a?!1:(g(),M(`Left the nodes. The arrow keys move the camera.`),!0);if(!i||!a)return!1;let n=Ra[e.key];return n?(e.shiftKey?T(n,e.altKey?Ba:za):b(n),!0):e.key===`]`||e.key===`[`?(x(e.key===`]`?1:-1),!0):e.key===` `||e.code===`Space`?(S(),!0):e.key===`Backspace`&&(C(),!0)}function m(t,n){if(!t||!r.getNode(t.id))return;let a=i;c&&c.node!==t&&E(!1),v(),i=t,n!==`neighbour`&&n!==`back`&&(o=null,n!==`walk`&&(s=[])),_(),e.reveal(t),e.emit(`focus`,{node:t,previous:a,reason:n,id:t.id}),M(D(t))}function h(e){i!==e&&(v(),i=e,o=null,s=[])}function g(){c&&E(!0);let t=i;v(),i=null,o=null,s=[],t&&e.emit(`focus`,{node:null,previous:t,reason:`clear`})}function _(){i&&!a&&(e.flags.set(i.id,8,!0),a=!0)}function v(){i&&a&&e.flags.set(i.id,8,!1),a=!1}function y(){let t=e.flags.ids(2);if(t.length===1&&r.getNode(t[0]))return r.getNode(t[0]);let n=e.flags.ids(1);if(n.length===1&&r.getNode(n[0]))return r.getNode(n[0]);let i=e.screenPositions(),a=e.get(`labelTargets`),o=a?new Set(a.labelled().map(e=>e.id)):null;o&&!o.size&&(o=null);let s=-1,c=1/0,l=i.width/2,u=i.height/2,d=e.visibleArea(),f=d&&d.anyHidden?d.center():null;f?(l=f.x,u=f.y):d=null;for(let e=+!o;e<2&&s<0;++e)for(let t=0;t<i.x.length;++t){if(!i.onScreen[t]||d&&d.isHidden(i.x[t],i.y[t])||e===0&&!(i.nodes[t]&&o.has(i.nodes[t].id)))continue;let n=(i.x[t]-l)*(i.x[t]-l)+(i.y[t]-u)*(i.y[t]-u);n<c&&(c=n,s=t)}if(s>=0)return i.nodes[s];let p=null,m=-1;return r.forEachNode(e=>{let t=Qa(r,e);t>m&&(m=t,p=e)}),p}function b(t){let n=e.screenPositions(),r=e.layout.getBody(i.id),a=r?r.index:-1,o=a>=0?Ya(n,a,t):-1;o<0?M(`No node ${t.name}.`):m(n.nodes[o],`arrow`)}function x(t){if(o||={anchor:i,list:Xa(r,i,e.labelOf),index:-1},!o.list.length){M(`${e.labelOf(o.anchor)} has no neighbours.`);return}let n=o.list.length;o.index=o.index<0?t>0?0:n-1:(o.index+t+n)%n,m(o.list[o.index].node,`neighbour`)}function S(){o&&i!==o.anchor&&s.push(o.anchor),o={anchor:i,list:Xa(r,i,e.labelOf),index:-1},M(`${e.labelOf(i)}: ${$a(o.list.length,`neighbour`)}.`+(o.list.length?` Press ] for the first.`:``))}function C(){if(!s.length){M(o?`Back at ${e.labelOf(o.anchor)}, where the walk started.`:`Nothing to go back to.`),o&&i!==o.anchor&&m(o.anchor,`back`);return}let t=s.pop();o={anchor:t,list:Xa(r,t,e.labelOf),index:-1},m(t,`back`)}function w(t){let n=i,r=e.flags.has(n.id,2);e.input.tap(n,{shiftKey:t.shiftKey,ctrlKey:t.ctrlKey,metaKey:t.metaKey,altKey:t.altKey,originalEvent:t});let a=e.flags.has(n.id,2);if(a!==r){let t=e.flags.count(2);M(`${e.labelOf(n)} ${a?`selected`:`deselected`}.`+(t>1?` ${t} selected.`:``))}}function T(t,n){let r=e.layout;if(!c){if(e.emit(`dragstart`,{node:i,nodes:[i],id:i.id,pointerType:`keyboard`}).defaultPrevented)return;let t=r.getBody(i.id),n=new Float64Array(t.pos.array.subarray(t.pos.offset,t.pos.offset+r.simulator.store.D));c={node:i,body:t,start:n,layout:r,wasPinned:r.isNodePinned(i),moved:!1},r.pinNode(i,!0),t.velocity.reset(),e.flags.set(i.id,4,!0)}let a=c.body.pos,o=c.start.length,s=a.array[a.offset],l=o>1?a.array[a.offset+1]:0,u=o>2?a.array[a.offset+2]:0,d=e.toScreen(s,l,u);if(!d)return;let f=e.fromScreen(d.x+t.x*n,d.y+t.y*n,o>2?[s,l,u]:null);if(!f)return;let p=[i.id];for(let e=0;e<o;++e)p.push(e<3?f[e]:a.array[a.offset+e]);r.setNodePosition.apply(r,p),c.moved=!0,e.view.invalidate(),e.reveal(i),e.emit(`drag`,{node:i,nodes:[i],id:i.id,pointerType:`keyboard`})}function E(n){let i=c;c=null;let{node:a,layout:o,body:s}=i;if(e.flags.set(a.id,4,!1),o===e.layout&&r.getNode(a.id)){if(n){let e=[a.id].concat(Array.from(i.start));o.setNodePosition.apply(o,e)}o.pinNode(a,i.wasPinned||!!t.pinOnDrop&&!n),s.velocity.reset(),e.view.invalidate()}e.emit(`dragend`,{node:a,nodes:[a],id:a.id,cancelled:n,pointerType:`keyboard`}),i.moved&&M(n?`Put ${e.labelOf(a)} back.`:`Moved ${e.labelOf(a)}.`)}function D(t){let n=[e.labelOf(t)+`.`],i=Qa(r,t);if(o&&t!==o.anchor&&o.index>=0&&o.list[o.index].node===t){let t=o.list[o.index];n.push(`Neighbour ${o.index+1} of ${o.list.length} of ${e.labelOf(o.anchor)}`+(t.weight===null?`.`:`, link weight ${t.weight}.`))}return n.push($a(i,`link`)+`.`),e.flags.has(t.id,2)&&n.push(`Selected.`),e.layout&&e.layout.getBody(t.id)&&e.layout.isNodePinned(t)&&n.push(`Pinned.`),n.join(` `)}function O(){n.setAttribute(`aria-label`,t.label||`Graph with ${$a(r.getNodesCount(),`node`)} and ${$a(r.getLinksCount(),`link`)}`)}function k(){let e=!1;try{e=n.matches(`:focus-visible`)}catch{e=!1}e&&(i?(_(),M(D(i))):M(`Graph with ${$a(r.getNodesCount(),`node`)} and ${$a(r.getLinksCount(),`link`)}. Enter focuses a node, slash searches, question mark lists the keys.`))}function A(){v()}function j(e){O(),e.forEach(e=>{if(e.changeType!==`remove`||!e.node)return;let t=e.node.id;i&&i.id===t&&g(),o&&(o.anchor.id===t?o=null:o.list=o.list.filter(e=>e.node.id!==t)),s=s.filter(e=>e.id!==t)})}function M(e){l&&(l.textContent=l.textContent===e?e+`\xA0`:e)}function N(){if(u)return I();u=document.createElement(`div`),u.style.cssText=Ga,Aa(u,e.view.getTheme()),u.setAttribute(`data-graph-overlay`,``),u.setAttribute(`role`,`dialog`),u.setAttribute(`aria-label`,`Keys and gestures`);let t=F(),r=typeof matchMedia==`function`&&matchMedia(`(pointer: coarse)`).matches,i=P();(r?[[`Gestures`,i],[`Keys`,t]]:[[`Keys`,t],[`Gestures`,i]]).forEach(([e,t],n)=>{let r=document.createElement(`div`);r.style.cssText=`font-weight:600;margin:`+(n?`8px`:`0`)+` 0 4px;`,r.textContent=e,u.appendChild(r);let i=document.createElement(`div`);i.style.cssText=`display:grid;grid-template-columns:auto 1fr;column-gap:10px;`,t.forEach(([e,t])=>{let n=document.createElement(`div`);n.style.cssText=`white-space:nowrap;font-weight:600;`,n.textContent=e;let r=document.createElement(`div`);r.style.cssText=`opacity:0.8;`,r.textContent=t,i.appendChild(n),i.appendChild(r)}),u.appendChild(i)}),u.style.overflowY=`auto`,document.body.appendChild(u);let a=e.visibleArea&&e.visibleArea(),o=a&&a.largestRect();o&&(u.style.maxWidth=Math.max(200,Math.min(360,o.width-40))+`px`,u.style.maxHeight=Math.max(120,o.height-24-56)+`px`),ga(u,n,a,`top`),M(`Keys: `+t.map(([e,t])=>`${e}: ${t}`).join(`. `)+`. Gestures: `+i.map(([e,t])=>`${e}: ${t}`).join(`. `)+`.`)}function P(){let t=e.view.getCameraOptions&&e.view.getCameraOptions();return qa(t?t.wheel:`zoom`)}function F(){let t=Wa.slice(),n=e.get(`fit`);return n&&n.key&&t.splice(t.length-1,0,[n.key,`fit the whole graph, and follow it`]),t}function I(){u&&u.parentNode&&u.parentNode.removeChild(u),u=null}}};function Ya(e,t,n){let r=e.x[t],i=e.y[t],a=-1,o=1/0;for(let s=0;s<e.x.length;++s){if(s===t)continue;let c=e.x[s]-r,l=e.y[s]-i;if(c!==c||l!==l)continue;let u=c*n.x+l*n.y;if(u<=.5)continue;let d=Math.abs(c*n.y-l*n.x);if(d>2*u)continue;let f=u+2*d;f<o&&(o=f,a=s)}return a}function Xa(e,t,n){let r=new Map;e.forEachLinkedNode(t.id,(e,n)=>{if(e.id===t.id)return;let i=Za(n),a=r.get(e.id);a?i!==null&&(a.weight===null||i>a.weight)&&(a.weight=i,a.link=n):r.set(e.id,{node:e,link:n,weight:i})});let i=Array.from(r.values()),a=new Map;return i.forEach(t=>a.set(t.node.id,Qa(e,t.node))),i.sort((e,t)=>{let r=e.weight===null?-1/0:e.weight,i=t.weight===null?-1/0:t.weight;if(r!==i)return i-r;let o=a.get(e.node.id),s=a.get(t.node.id);if(o!==s)return s-o;let c=n?n(e.node):String(e.node.id),l=n?n(t.node):String(t.node.id);return c<l?-1:+(c>l)}),i}function Za(e){let t=e&&e.data;if(typeof t==`number`)return t;if(t&&typeof t==`object`){if(typeof t.weight==`number`)return t.weight;if(typeof t.value==`number`)return t.value}return null}function Qa(e,t){let n=0;return e.forEachLinkedNode(t.id,()=>{n+=1}),n}function $a(e,t){return`${e.toLocaleString(`en-US`)} ${t}${e===1?``:`s`}`}function eo(){if(typeof document>`u`)return null;let e=document.createElement(`div`);return e.setAttribute(`aria-live`,`polite`),e.setAttribute(`aria-atomic`,`true`),e.setAttribute(`data-graph-announcer`,``),e.setAttribute(`data-graph-overlay`,``),e.style.cssText=Ka,document.body.appendChild(e),e}function to(e,t){let n={};return t.forEach(t=>{n[t]=e.getAttribute?e.getAttribute(t):null}),n}function no(e,t){Object.keys(t).forEach(n=>{t[n]===null?e.removeAttribute(n):e.setAttribute(n,t[n])})}var ro=2048,io=1024,ao=1;function oo(e){let t=document.createElement(`canvas`);t.width=ro,t.height=io;let n=t.getContext(`2d`,{willReadFrequently:!0}),r=e.createTexture();e.bindTexture(e.TEXTURE_2D,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,ro,io,0,e.RGBA,e.UNSIGNED_BYTE,null);let i=[],a=0,o=new Map,s=null,c=0;return{texture:r,width:ro,height:io,get generation(){return c},get(e){return o.get(e)},measure(e,t){return n.font=t,n.measureText(e).width},add(e,t,r,i,a,s){let c=o.get(e);if(c)return c;let d=l(a+2,s+2);if(!d)return null;let f={x:d.x+ao,y:d.y+ao,width:a,height:s};n.save(),n.beginPath(),n.rect(f.x,f.y,a,s),n.clip(),n.font=r,n.textBaseline=`middle`,n.textAlign=`left`,n.lineJoin=`round`;let p=f.x+i+1,m=f.y+s/2;return i>0&&(n.lineWidth=2*i,n.strokeStyle=`#00ff00`,n.strokeText(t,p,m)),n.fillStyle=`#ff0000`,n.fillText(t,p,m),n.restore(),o.set(e,f),u(f),f},upload(){if(!s)return;let t=s.x0,i=s.y0,a=s.x1-s.x0,o=s.y1-s.y0;if(s=null,a<=0||o<=0)return;let c=n.getImageData(t,i,a,o);e.bindTexture(e.TEXTURE_2D,r),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),e.texSubImage2D(e.TEXTURE_2D,0,t,i,e.RGBA,e.UNSIGNED_BYTE,c),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1)},reset(){n.clearRect(0,0,ro,io),i=[],a=0,o.clear(),c+=1},dispose(){e.deleteTexture(r),o.clear()}};function l(e,t){if(e>ro)return null;for(let n=0;n<i.length;++n){let r=i[n];if(r.height===t&&r.x+e<=ro){let t={x:r.x,y:r.y};return r.x+=e,t}}if(a+t>io)return null;let n={y:a,height:t,x:e};return i.push(n),a+=t,{x:0,y:n.y}}function u(e){let t=e.x-ao,n=e.y-ao,r=e.x+e.width+ao,i=e.y+e.height+ao;s?(s.x0=Math.min(s.x0,t),s.y0=Math.min(s.y0,n),s.x1=Math.max(s.x1,r),s.y1=Math.max(s.y1,i)):s={x0:t,y0:n,x1:r,y1:i}}}var so=`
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
  ${tr}
  attribute vec2 corner; // per vertex, 0..1
  // row, diameter in scene units, side (0 right, 1 left, 2 above, 3 below, 4 over its middle), and the text's tone
  // (0 to 1), or below 0 for a label in front: -1 at its own place, -2 over the others on a plate
  attribute vec4 node;
  attribute vec2 box;    // width, height in CSS pixels
  attribute vec4 uv;     // the image in the atlas: left, top, right, bottom
  attribute vec3 fade;   // start (seconds), alpha at the start, alpha at the end
  // Over its node's name: the point of the name that stays put (scene units from the node's
  // middle, y up) and how far along the label's width it is (0.5 and 0 0: the node's middle),
  // and the name's width and height (scene units)
  attribute vec3 name;
  attribute vec2 nameSize;

  varying vec2 vUv;
  varying float vAlpha;
  varying float vTone;
  varying float vFront;
  varying float vPlate;
  varying vec2 vLocal;
  varying vec4 vName;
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
    else if (node.z < 3.5) origin = center + vec2(-0.5 * size.x, -r - size.y);
    else origin = center + vec2(name.x * scale - name.z * size.x, name.y * scale - 0.5 * size.y);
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
    vPlate = node.w < -1.5 ? 1.0 : 0.0;
    // A label over its node's name takes its place: it hides the name, too small to read here,
    // on a plate of the name's own box (device pixels in the label's box), and leaves the rest
    // of the node (its border, its rules) as it is
    vLocal = corner * size;
    vec2 named = node.z > 3.5 ? nameSize * scale : vec2(0.0);
    vec2 nameFrom = vec2(name.z * (size.x - named.x), 0.5 * (size.y - named.y));
    vName = vec4(nameFrom, nameFrom + named);
  }`,co=`
  precision mediump float;
  uniform sampler2D atlas;
  uniform vec4 textColor;
  uniform vec4 haloColor;
  varying vec2 vUv;
  varying float vAlpha;
  varying float vTone;
  varying float vFront;
  varying float vPlate;
  varying vec2 vLocal;
  varying vec4 vName;
  void main() {
    // Premultiplied: red is the text's coverage, green the halo's where the text isn't
    vec4 texel = texture2D(atlas, vUv);
    float text = texel.r;
    // A label over the others sits on a plate: its whole box in the halo's color
    float plate = max(vPlate, step(vName.x, vLocal.x) * step(vLocal.x, vName.z) * step(vName.y, vLocal.y) * step(vLocal.y, vName.w));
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
  }`,lo=new Float32Array([0,0,0,1,1,1,0,0,1,1,1,0]);function uo(e,t){let n=an(e,so,co,[`corner`,`node`,`box`,`uv`,`fade`,`name`,`nameSize`],[`modelViewProjection`,`positions`,`positionsSize`,`resolution`,`pixelRatio`,`gap`,`time`,`fadeDuration`,`dimAlpha`,`pointedSize`,`selectedSize`,`rings`,`atlas`,`textColor`,`haloColor`]),r=sn(e,lo),i=e.createBuffer(),a=0,o=n.attributes,s=n.uniforms;return{update(t,n){e.bindBuffer(e.ARRAY_BUFFER,i);let r=n*18*4;r>a&&(a=Math.max(r,2*a,1024),e.bufferData(e.ARRAY_BUFFER,a,e.DYNAMIC_DRAW)),n&&e.bufferSubData(e.ARRAY_BUFFER,0,t.subarray(0,n*18))},draw(a,l){if(!l.count)return;let{positions:u,mvp:d,drawContext:f,style:p}=a;e.useProgram(n.program),e.uniformMatrix4fv(s.modelViewProjection,!1,d),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,u.texture),e.uniform1i(s.positions,0),e.uniform2f(s.positionsSize,u.width,u.rows),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,l.atlas),e.uniform1i(s.atlas,1),e.uniform2f(s.resolution,f.width,f.height),e.uniform1f(s.pixelRatio,f.pixelRatio||1),e.uniform1f(s.gap,l.gap),e.uniform1f(s.time,l.time),e.uniform1f(s.fadeDuration,l.fade),e.uniform1f(s.dimAlpha,p.dimAlpha),e.uniform2fv(s.pointedSize,p.pointedSize),e.uniform2fv(s.selectedSize,p.selectedSize);let m=p.ringSize?p.ringSize[0]+p.ringSize[1]:0;e.uniform2f(s.rings,p.pointedRing&&p.pointedRing[3]>0?m:0,p.selectedRing&&p.selectedRing[3]>0?m:0),e.uniform4fv(s.textColor,l.textColor),e.uniform4fv(s.haloColor,l.haloColor),e.bindBuffer(e.ARRAY_BUFFER,r),e.enableVertexAttribArray(o.corner),e.vertexAttribPointer(o.corner,2,e.FLOAT,!1,0,0),t.vertexAttribDivisorANGLE(o.corner,0),e.bindBuffer(e.ARRAY_BUFFER,i),c(o.node,4,72,0),c(o.box,2,72,16),c(o.uv,4,72,24),c(o.fade,3,72,40),c(o.name,3,72,52),c(o.nameSize,2,72,64),e.disable(e.DEPTH_TEST),t.drawArraysInstancedANGLE(e.TRIANGLES,0,6,l.count),[o.corner,o.node,o.box,o.uv,o.fade,o.name,o.nameSize].forEach(n=>{t.vertexAttribDivisorANGLE(n,0),e.disableVertexAttribArray(n)}),e.activeTexture(e.TEXTURE0)},dispose(){e.deleteBuffer(r),e.deleteBuffer(i),e.deleteProgram(n.program)}};function c(n,r,i,a){e.enableVertexAttribArray(n),e.vertexAttribPointer(n,r,e.FLOAT,!1,i,a),t.vertexAttribDivisorANGLE(n,1)}}var fo=[`right`,`left`,`above`,`below`],po={right:0,left:1,above:2,below:3,over:4};function mo(e,t){let n=t.gap===void 0?3:t.gap,r=t.padding===void 0?2:t.padding,i=t.margin||0,a=t.max===void 0?1/0:t.max,o=t.blocked,s=t.slack||0,c=vo(t.width,t.height,t.cell||32,i),l=t.spacing&&t.spacing.x>0&&t.spacing.y>0?yo(t.spacing,t.keep||.7):null,u=[],d=0,f={x:0,y:0,width:0,height:0};for(let t=0;t<e.length;++t){let r=e[t];if(!r.forced&&d>=a)break;if(l&&!r.forced&&l.near(r.x,r.y,!!r.anchor))continue;let i=r.over?`over`:r.anchor&&po[r.anchor]!==void 0?r.anchor:null;for(let e=2;e>=(r.forced?0:2);--e){let t=p(r,i,e);if(t){_o(r,t,n,f),c.add(f),l&&l.add(r.x,r.y),u.push({row:r.row,anchor:t,x:f.x,y:f.y,width:f.width,height:f.height}),r.forced||(d+=1);break}}}return u;function p(e,a,l){for(let u=a?-1:0;u<fo.length;++u){let d=u<0?a:fo[u];if(!(u>=0&&d===a)&&(l===0||(_o(e,d,n,f),!(f.x<-i||f.y<-i||f.x+f.width>t.width+i||f.y+f.height>t.height+i)&&!(o&&o(f,d===`over`))&&!(l===2&&c.collides(f,d===a?r-s:r)))))return d}return null}}function ho(e,t,n={}){let r=n.gap===void 0?3:n.gap,i={x:0,y:0,width:0,height:0},a=fo[0],o=1/0;for(let s=0;s<fo.length;++s){_o(e,fo[s],r,i);let c=0;(n.width>0&&(i.x<0||i.y<0||i.x+i.width>n.width||i.y+i.height>n.height)||n.blocked&&n.blocked(i))&&(c+=0xe8d4a51000);for(let e=0;e<t.length;++e){let n=t[e],r=Math.min(i.x+i.width,n.x+n.width)-Math.max(i.x,n.x),a=Math.min(i.y+i.height,n.y+n.height)-Math.max(i.y,n.y);r>0&&a>0&&(c+=r*a*(n.weight||1))}c<o&&(o=c,a=fo[s])}return a}function go(e,t,n){for(let r=e.length-1;r>=0;--r){let i=e[r];if(t>=i.x&&t<=i.x+i.width&&n>=i.y&&n<=i.y+i.height)return{node:i.node,x:i.disc?i.disc.x:t,y:i.disc?i.disc.y:n,radius:i.disc?i.disc.radius:0,front:!!i.front}}return null}function _o(e,t,n,r){let i=e.width,a=e.height,o=e.radius+n;if(t===`right`)r.x=e.x+o,r.y=e.y-a/2;else if(t===`left`)r.x=e.x-o-i,r.y=e.y-a/2;else if(t===`above`)r.x=e.x-i/2,r.y=e.y-o-a;else if(t===`over`){let t=e.name;r.x=t?e.x+t.x-t.t*i:e.x-i/2,r.y=t?e.y+t.y-a/2:e.y-a/2}else r.x=e.x-i/2,r.y=e.y+o;return r.width=i,r.height=a,r}function vo(e,t,n,r){let i=-r,a=-r,o=Math.max(1,Math.ceil((e+2*r)/n)),s=Math.max(1,Math.ceil((t+2*r)/n)),c=Array(o*s),l=[];return{add(e){let t=l.length/4;l.push(e.x,e.y,e.x+e.width,e.y+e.height),u(e,0,e=>((c[e]||(c[e]=[])).push(t),!1))},collides(e,t){let n=e.x-t,r=e.y-t,i=e.x+e.width+t,a=e.y+e.height+t;return u(e,t,e=>{let t=c[e];if(!t)return!1;for(let e=0;e<t.length;++e){let o=t[e]*4;if(l[o]<i&&l[o+2]>n&&l[o+1]<a&&l[o+3]>r)return!0}return!1})}};function u(e,t,r){let c=xo(Math.floor((e.x-t-i)/n),o),l=xo(Math.floor((e.x+e.width+t-i)/n),o),u=xo(Math.floor((e.y-t-a)/n),s),d=xo(Math.floor((e.y+e.height+t-a)/n),s);for(let e=u;e<=d;++e)for(let t=c;t<=l;++t)if(r(e*o+t))return!0;return!1}}function yo(e,t){let n=e.x,r=e.y,i=new Map;return{add(e,t){let a=bo(Math.floor(e/n),Math.floor(t/r)),o=i.get(a);o||i.set(a,o=[]),o.push(e,t)},near(e,a,o){let s=o?t*t:1,c=Math.floor(e/n),l=Math.floor(a/r);for(let t=-1;t<=1;++t)for(let o=-1;o<=1;++o){let u=i.get(bo(c+t,l+o));if(u)for(let t=0;t<u.length;t+=2){let i=(u[t]-e)/n,o=(u[t+1]-a)/r;if(i*i+o*o<s)return!0}}return!1}}}function bo(e,t){return e*100003+t}function xo(e,t){return e<0?0:e>=t?t-1:e}function So(e,t,n,r=`degree`){let i=new Float64Array(n).fill(-1/0);return r===`pagerank`?Eo(e,t,n,i):(e.forEachNode(a=>{let o=t(a.id);if(o<0||o>=n)return;let s;if(typeof r==`function`)s=+r(a);else if(r===`degree`)s=0,e.forEachLinkedNode(a.id,()=>{s+=1});else{let e=a.data&&a.data[r];s=typeof e==`number`?e:+e}i[o]=Number.isFinite(s)?s:0}),i)}function Co(e){let t=new Uint32Array(e.length),n=new Uint32Array(e.length);for(let e=0;e<t.length;++e)t[e]=e,n[e]=To(e);return t.sort((t,r)=>e[r]-e[t]||n[t]-n[r]||t-r),t}function wo(e,t,n,r){let i=new Uint8Array(t.length),a=n.map(e=>{let t=Math.ceil((e.share===void 0?1:e.share)*r);return e.count!==void 0&&(t=Math.min(t,e.count)),Math.max(e.min||0,t)});for(let t=0;t<e.length;++t){let n=0;for(;n<a.length-1&&t>=a[n];)n+=1;i[e[t]]=n}for(let n=0,r=1;r<=e.length;++r){if(r<e.length&&t[e[r]]===t[e[n]])continue;let a=i[e[r-1]];for(let t=n;t<r;++t)i[e[t]]=a;n=r}return i}function To(e){return e^=e>>>16,e=Math.imul(e,2146121005),e^=e>>>15,e=Math.imul(e,2221713035),e^=e>>>16,e>>>0}function Eo(e,t,n,r){let i=[],a=[];e.forEachLink(e=>{let r=t(e.fromId),o=t(e.toId);r<0||o<0||r>=n||o>=n||r===o||(i.push(r),a.push(o))});let o=new Uint8Array(n),s=0;if(e.forEachNode(e=>{let r=t(e.id);r>=0&&r<n&&!o[r]&&(o[r]=1,s+=1)}),!s)return r;let c=new Float64Array(n);for(let e=0;e<i.length;++e)c[i[e]]+=1,c[a[e]]+=1;let l=new Float64Array(n),u=new Float64Array(n);for(let e=0;e<n;++e)l[e]=o[e]?1/s:0;let d=.85;for(let e=0;e<30;++e){let e=0;for(let t=0;t<n;++t)o[t]&&c[t]===0&&(e+=l[t]);let t=.15000000000000002/s+d*e/s;for(let e=0;e<n;++e)u[e]=o[e]?t:0;for(let e=0;e<i.length;++e){let t=i[e],n=a[e];u[n]+=d*l[t]/c[t],u[t]+=d*l[n]/c[n]}let r=l;l=u,u=r}for(let e=0;e<n;++e)o[e]&&(r[e]=l[e]);return r}var Do={importance:`degree`,max:0,tiers:[{count:20,share:.05,min:3,size:16,weight:600,tone:1},{count:200,share:.3,min:10,size:13,weight:500,tone:.85},{share:1,min:0,size:12,weight:400,tone:.75}],spacing:`auto`,area:14e3,padding:`auto`,font:`system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`,color:void 0,halo:void 0,haloWidth:2,gap:3,clear:0,upTo:0,from:0,every:250,fade:300,maxLength:40};function Oo(e,t){return e===`auto`?Math.round(Math.min(8,Math.max(4,Math.min(t.width,t.height)/110))):e}function ko(e,t,n){if(e!==`auto`)return e;let r=0;for(let e=0;e<t.onScreen.length;++e)r+=t.onScreen[e];let i=r/Math.max(1,n),a=Math.min(1,Math.max(0,Math.log10(Math.max(i,1))-1.3));return a*=Math.min(1,Math.min(t.width,t.height)/700),a>0?{x:90*a,y:36*a}:null}function Ao(e,t){return e.max||Math.round(Math.min(150,Math.max(30,t.width*t.height/e.area)))}function jo(e={}){let t=Object.assign({},Do,e);return t.tiers=(e.tiers||Do.tiers).map(e=>Object.assign({share:1,min:0,size:12,weight:400,tone:1},e)),t}var Mo=[0,0];function No(e,t,n){let r=e.sizes?e.sizes[n]:0,i=r>0?2*e.radius[n]/r:0,a=t[2*n]||0,o=t[2*n+1]||0;return Mo[0]=a*i,Mo[1]=(o>0?o:a)*i,Mo}function Po(e,t,n){let r=[];for(let i=0;i<e.x.length;++i){if(!(e.radius[i]*2>=n))continue;let[a,o]=No(e,t,i);if(Math.max(a,o)<n)continue;let s=e.x[i]-a/2,c=e.y[i]-o/2;s>e.width||c>e.height||s+a<0||c+o<0||r.push(s+1,c+1,a-2,o-2)}return r}var Fo=1200,Io=1e3,Lo=50,Ro=200,zo=12,Bo=6,Vo=[10,3,1],Ho=.6,Uo=1.5,Wo=50,Go={name:`labels`,attach(e,t={}){let n=jo(t),r=e.graph,i=oo(e.gl),a=uo(e.gl,e.instancing),o=performance.now(),s=null,c=new Map,l=!0,u=null,d=new Map,f=null,p=null,m=0,h=new Float32Array(1152),g=0,_={count:0,atlas:i.texture,time:0,fade:n.fade/1e3,gap:n.gap,textColor:null,haloColor:null};A(),e.on(`theme`,()=>{A(),e.requestFrame()});let v=!0,y=!0,b=null,x=null,S=0,C=!1,w=-1/0,T={width:0,height:0},E=0,D=0,O={labels:0,placements:0,lastMs:0,maxMs:0};e.onFrame(P),e.addLayer({order:0,draw(e){i.upload(),_.count=g,_.time=(e.time-o)/1e3,a.draw(e,_)},dispose(){a.dispose(),i.dispose()}}),e.on(`select`,j),[`hover`,`focus`,`dragstart`,`dragend`].forEach(t=>e.on(t,()=>{l=!0,e.requestFrame()})),e.provide(`labelTargets`,{at:(e,t)=>go(K(),e,t),labelled(){let e=[];return c.forEach(t=>{t.to>0&&!t.frontOnly&&e.push(t.node)}),e},boxOf(e){let t=K().find(t=>t.node===e);return t?{x:t.x,y:t.y,width:t.width,height:t.height}:null}});let k=!1;e.onVisibleAreaChange&&e.onVisibleAreaChange(()=>{k=!0,e.requestFrame()}),r.on(`changed`,N),e.requestFrame();function A(){let t=Oa(e.view.getTheme());_.textColor=Xo(n.color===void 0?t.labelColor:n.color),_.haloColor=Xo(n.halo===void 0?t.labelHalo:n.halo)}return{update(e){n=jo(Object.assign({},t,e)),t=Object.assign({},t,e),_.fade=n.fade/1e3,_.gap=n.gap,A(),M()},refresh:M,get(){let e=[];return c.forEach(t=>{t.to>0&&e.push(t.node)}),e},stats:()=>Object.assign({},O),boxes(e){let t=(performance.now()-o)/1e3;return(e&&e.fading?K(!0):K()).map(e=>({node:e.node,x:e.x,y:e.y,width:e.width,height:e.height,alpha:Jo(e.label,t,n.fade/1e3),front:!!e.label.front}))},dispose(){clearTimeout(D),r.off(`changed`,N)}};function j(){v=!0,e.requestFrame()}function M(){s=null,d.clear(),i.reset(),c.forEach(e=>{e.entry=null}),j()}function N(){s=null,j()}function P(t){t.structure&&(s=null,v=!0),(t.positions||t.camera||t.structure)&&(u=null,y=!0);let r=performance.now();v?R(r):((t.positions||t.camera||k)&&(k=!1,r-w>=n.every||r-w>=Wo&&I()?R(r):F(n.every-(r-w))),l&&(V(r),ee())),X(r)&&e.animate()}function F(e){D||=setTimeout(()=>{D=0,j()},Math.max(16,e))}function I(){let e=L();return E>0&&e>0&&(e>E*Uo||e*Uo<E)}function L(){let t=e.scene.getDrawContext().view;if(!t||!t.position||!t.center)return 0;let n=t.position,r=t.center;return Math.hypot(n[0]-r[0],n[1]-r[1],(n[2]||0)-(r[2]||0))}function R(t){v=!1,p=null,w=t,E=L(),clearTimeout(D),D=0;let r=e.screenPositions(),a=e.scene.getDrawContext();a.pixelRatio!==m&&(m=a.pixelRatio||1,i.reset(),c.forEach(e=>{e.entry=null})),f=r.sizes,(!s||s.count!==r.x.length)&&(s=J(r.x.length));let o=Ao(n,r),l=Ko(e.visibleArea()),u=ko(n.spacing,r,o),d=Y(r,t);p=n.clear>0||n.upTo>0||n.from>0?e.nodeShapes().shapes:null;let h=n.clear>0?Po(r,p,n.clear):[],g=e.flags.ids(2).length>0;g&&!C?(b=new Map,c.forEach((e,t)=>{e.to>0&&!e.frontOnly&&b.set(t,e.anchor)})):!g&&C&&(x=b,S=t+Fo,b=null),C=g,x&&(g||t>S)&&(x=null);let _=z(r,o);y=!1;let k=mo(_,{width:r.width,height:r.height,gap:n.gap,padding:Oo(n.padding,r),slack:Bo,max:o,spacing:u,blocked:d.length||h.length?(e,t)=>l&&l(e)||qo(e,d)||!t&&qo(e,h):l}),A=k.length;k=se(k,r);let j=new Map(_.map(e=>[e.row,e]));k.forEach(e=>{e.nameAt=e.anchor===`over`&&j.has(e.row)?j.get(e.row).nameAt:null}),k.length<A&&F(n.fade+20),T.width=r.width,T.height=r.height,B(k,r,t);let M=performance.now()-t;O.labels=k.length,O.placements+=1,O.lastMs=M,O.maxMs=Math.max(O.maxMs,M)}function z(t,i){let a=[],o=new Set,l=(r,i,l)=>{if(!r||o.has(r.id)||!ae(r))return;let u=e.layout.getBody(r.id),d=u?u.index:-1;if(d<0||d>=t.x.length||!t.onScreen[d]||re(r,()=>t.scale[d]))return;let f=e.get(`names`),m=!!(f&&f.reads&&f.has(r)),h=m&&f.nameAt?f.nameAt(r):null;if(p){let e=No(t,p,d)[0];if(n.upTo>0&&e>n.upTo||n.from>0&&!i&&e<n.from)return}o.add(r.id);let g=s.tier[d],_=q(r,g),v=W(r,t.radius[d],!1),y=c.get(r.id);a.push({row:d,node:r,tier:g,x:t.x[d],y:t.y[d],radius:v,width:_.width,height:_.height,anchor:l||(y&&y.to>0&&!y.frontOnly?y.anchor:null),forced:i,over:m,name:h&&{x:h.x*t.scale[d],y:-h.y*t.scale[d],t:h.t},nameAt:h})},u=e.flags.ids(2);u.slice(0,Lo).forEach(e=>l(r.getNode(e),!0));let d=0;for(let e=0;e<u.length&&e<Lo&&d<Ro;++e)r.forEachLinkedNode(u[e],e=>{d>=Ro||(d+=1,l(e,!1))});x&&Array.from(x.keys()).map(e=>r.getNode(e)).filter(Boolean).sort((e,t)=>s.position[oe(e)]-s.position[oe(t)]).forEach(e=>l(e,!1,x.get(e.id)));let f=0;for(;f<s.order.length&&s.tier[s.order[f]]===0;)f+=1;let m=!y;for(let e=0;e<(m?1:2);++e)for(let n=0;n<f;++n){let r=s.order[n];if(!t.onScreen[r])continue;let i=c.get(t.nodes[r].id);!!(i&&i.to>0&&!i.frontOnly)==(e===0)&&l(t.nodes[r],!1)}let h=performance.now(),g=[];c.forEach(e=>{e.to>0&&!e.frontOnly&&g.push(e)}),g.sort((e,t)=>{let n=h-e.placedAt<Io;return n===h-t.placedAt<Io?s.position[oe(e.node)]-s.position[oe(t.node)]:n?-1:1}),g.forEach(e=>l(e.node,!1));let _=i*zo,v=s.order,b=t.nodes;for(let e=0,n=0;e<v.length&&n<_;++e){let r=v[e];t.onScreen[r]&&(n+=1,l(b[r],!1))}return a}function B(e,t,r){let i=(r-o)/1e3,a=new Set;e.forEach(e=>{let o=t.nodes[e.row];a.add(o.id);let l=c.get(o.id);l||(l={node:o,from:0,to:0,start:i,placedAt:r},c.set(o.id,l)),l.to===0&&(l.from=Jo(l,i,n.fade/1e3),l.to=1,l.start=i,l.placedAt=r),l.anchor=e.anchor,l.nameAt=e.nameAt||null,l.frontOnly=!1,U(l,l.front?H(o):s.tier[e.row]),l.ox=e.x-t.x[e.row],l.oy=e.y-t.y[e.row],l.w=e.width,l.h=e.height}),c.forEach((e,t)=>{a.has(t)||(e.front?e.frontOnly=!0:e.to>0?(e.from=Jo(e,i,n.fade/1e3),e.to=0,e.start=i):i-e.start>=n.fade/1e3&&c.delete(t))}),V(r),ee()}function V(t){l=!1;let i=(t-o)/1e3,a=new Set(e.flags.ids(8).concat(e.flags.ids(4),e.flags.ids(1)));if(n.upTo>0&&a.forEach(t=>{let i=r.getNode(t),o=i&&e.discsOf([i])[0];o&&(o.width||2*o.radius)>n.upTo&&a.delete(t)}),c.forEach((e,t)=>{e.front&&!a.has(t)&&(e.front=!1,e.frontOnly?(e.from=0,e.to=0,e.start=i):U(e,s?s.tier[oe(e.node)]:0))}),!s)return;let d=null;a.forEach(a=>{let o=r.getNode(a);if(!o||!ae(o)||!e.layout.getBody(a)||re(o,()=>ie(o)))return;let s=c.get(a);if(s||(s={node:o,from:0,to:0,start:i,placedAt:t},c.set(a,s)),!(s.to>0&&!s.frontOnly)){if((s.to===0||!s.front)&&(s.from=Math.max(Jo(s,i,n.fade/1e3),Ho),s.to=1,s.start=i),!s.front||!s.anchor){d||=K().filter(e=>!e.label.front).map(e=>({x:e.x,y:e.y,width:e.width,height:e.height,weight:Vo[e.label.tier]||1}));let t=e.discsOf([o])[0],r=q(o,H(o));s.anchor=t?ho({x:t.x,y:t.y,radius:W(o,t.radius,!0),width:r.width,height:r.height},d,{gap:n.gap,width:T.width,height:T.height,blocked:Ko(e.visibleArea())}):`right`}s.frontOnly=!0}s.front=!0,U(s,H(o))}),u=null}function H(t){return e.flags.has(t.id,8)||!s?0:s.tier[oe(t)]}function U(e,t){let n=ae(e.node),r=t+`|`+n;e.tier=t,(e.key!==r||!e.entry)&&(e.key=r,e.text=n,e.entry=null)}function W(t,n,r){let i=e.flags.get(t.id),a=e.view.getStyles?e.view.getStyles():{};return r&&i&13?Math.max(n*(a.pointedScale||1.5),(a.pointedMinSize||8)/2)+Yo(a,a.pointedRing):i&2?Math.max(n*(a.selectedScale||1.25),(a.selectedMinSize||6)/2)+Yo(a,a.selectedRing):n}function G(){let e=[],t=[];return c.forEach(n=>(n.front?t:e).push(n)),e.concat(t)}function K(t){if(u&&!t)return u;let r=(performance.now()-o)/1e3,i=n.fade/1e3,a=G().filter(n=>(n.to>0||t&&r-n.start<i)&&n.anchor&&e.layout.getBody(n.node.id)),s=a.length?e.discsOf(a.map(e=>e.node)):[],c={x:0,y:0,width:0,height:0},l=[];return a.forEach((e,t)=>{let r=s[t];if(!r)return;let i=q(e.node,e.tier),a=e.anchor===`over`&&e.nameAt;_o({x:r.x,y:r.y,radius:W(e.node,r.radius,!!e.front),width:i.width,height:i.height,name:a&&{x:a.x*r.scale,y:-a.y*r.scale,t:a.t}},e.anchor,n.gap,c),l.push({label:e,node:e.node,x:c.x,y:c.y,width:c.width,height:c.height,disc:{x:r.x,y:r.y,radius:r.radius},front:!!e.front})}),t||(u=l),l}function ee(){c.forEach((t,n)=>{e.layout.getBody(n)||c.delete(n)}),te(),h.length<c.size*18&&(h=new Float32Array(Math.max(c.size,2*h.length/18)*18)),g=0,u=null,G().forEach(t=>{let r=t.node.id;if(!t.entry||t.generation!==i.generation)return;let a=e.layout.getBody(r),o=t.entry,s=g*18;h[s]=a.index,h[s+1]=f&&a.index<f.length?f[a.index]:1,h[s+2]=po[t.anchor]||0;let c=n.tiers[t.tier]||n.tiers[n.tiers.length-1];h[s+3]=t.front?t.frontOnly?-2:-1:c.tone===void 0?1:c.tone,h[s+4]=o.width/m,h[s+5]=o.height/m,h[s+6]=o.x/i.width,h[s+7]=o.y/i.height,h[s+8]=(o.x+o.width)/i.width,h[s+9]=(o.y+o.height)/i.height,h[s+10]=t.start,h[s+11]=t.from,h[s+12]=t.to;let l=t.anchor===`over`&&t.nameAt;h[s+13]=l?l.x:0,h[s+14]=l?l.y:0,h[s+15]=l?l.t:.5,h[s+16]=l?l.width:0,h[s+17]=l?l.height:0,g+=1}),a.update(h,g)}function te(){for(let e=0;;++e){let t=!1;for(let e=0;e<2&&!t;++e)for(let n of c.values()){if(n.to>0!=(e===0)||n.entry&&n.generation===i.generation)continue;let r=ne(n);if(!r){t=!0;break}n.entry=r,n.generation=i.generation}if(!t||e>0)return;i.reset()}}function ne(e){let t=n.tiers[e.tier]||n.tiers[n.tiers.length-1],r=q(e.node,e.tier),a=`${t.weight} ${t.size*m}px ${n.font}`;return i.add(e.key,e.text,a,n.haloWidth*m,Math.ceil(r.width*m),Math.ceil(r.height*m))}function q(e,t){let r=ae(e),a=t+`|`+r,o=d.get(a);if(o)return o;let s=n.tiers[t]||n.tiers[n.tiers.length-1],c=i.measure(r,`${s.weight} ${s.size}px ${n.font}`),l=n.haloWidth;return o={width:Math.ceil(c+2*l+2),height:Math.ceil(s.size*1.3+2*l)},d.set(a,o),o}function re(t,n){let r=e.get(`names`);return r?r.reads?r.reads(t,n()):r.has(t):!1}function ie(t){let n=e.layout.getNodePosition(t.id),r=n&&e.view.toScreen(n.x,n.y||0,n.z||0);return r?r.scale:0}function ae(t){let r=n.text?n.text(t):e.labelOf(t);if(!r)return``;let i=n.maxLength;return r.length>i?r.slice(0,i-1)+`…`:r}function oe(t){let n=e.layout.getBody(t.id);return n?n.index:0}function J(t){let i=So(r,t=>{let n=e.layout.getBody(t);return n?n.index:-1},t,n.importance),a=Co(i),o=new Uint32Array(t);for(let e=0;e<a.length;++e)o[a[e]]=e;return{count:t,order:a,position:o,tier:wo(a,i,n.tiers,r.getNodesCount())}}function se(t,n){let r=new Set(t.map(e=>e.row)),i=[];return c.forEach(t=>{if(!(t.to>0)||t.frontOnly||t.ox===void 0)return;let a=e.layout.getBody(t.node.id);!a||r.has(a.index)||a.index>=n.x.length||!n.onScreen[a.index]||i.push(n.x[a.index]+t.ox,n.y[a.index]+t.oy,t.w,t.h)}),i.length?t.filter(e=>{let t=c.get(n.nodes[e.row].id);return!!(t&&t.to>0&&!t.frontOnly)||!qo(e,i)}):t}function Y(t,r){let i=(r-o)/1e3,a=n.fade/1e3,s=[];return c.forEach(n=>{if(n.to!==0||i-n.start>=a||n.ox===void 0)return;let r=e.layout.getBody(n.node.id);!r||r.index>=t.x.length||!t.onScreen[r.index]||s.push(t.x[r.index]+n.ox,t.y[r.index]+n.oy,n.w,n.h)}),s}function X(e){let t=(e-o)/1e3,r=n.fade/1e3;for(let e of c.values())if(t-e.start<r)return!0;return!1}}};function Ko(e){if(!e||!e.anyHidden||e.allHidden)return null;let{cell:t,cols:n,rows:r,hidden:i}=e,a=t/2;return e=>{let o=Math.max(0,Math.floor((e.x-a)/t)),s=Math.min(n-1,Math.floor((e.x+e.width+a)/t)),c=Math.max(0,Math.floor((e.y-a)/t)),l=Math.min(r-1,Math.floor((e.y+e.height+a)/t));for(let e=c;e<=l;++e)for(let t=o;t<=s;++t)if(i[e*n+t])return!0;return!1}}function qo(e,t){for(let n=0;n<t.length;n+=4)if(e.x<t[n]+t[n+2]&&e.x+e.width>t[n]&&e.y<t[n+1]+t[n+3]&&e.y+e.height>t[n+1])return!0;return!1}function Jo(e,t,n){let r=Math.min(1,Math.max(0,(t-e.start)/n));return e.from+(e.to-e.from)*r}function Yo(e,t){return t?(e.ringGap||0)+(e.ringWidth||0):0}function Xo(e){return new Float32Array([(e>>>24&255)/255,(e>>>16&255)/255,(e>>>8&255)/255,(e&255)/255])}var Zo=0x56bc75e2d63100000;function Qo(e,t,n,r,i=new Uint8ClampedArray(t*n)){let a=t*n,o=new Float64Array(a),s=new Float64Array(a);for(let t=0;t<a;++t){let n=e[t]/255;if(n<=0)o[t]=Zo;else if(n>=1)s[t]=Zo;else{let e=.5-n;o[t]=e>0?e*e:0,s[t]=e<0?e*e:0}}let c=Math.max(t,n),l=new Float64Array(c),u=new Float64Array(c+1),d=new Uint16Array(c);$o(o,t,n,l,d,u),$o(s,t,n,l,d,u);for(let e=0;e<a;++e){let t=Math.sqrt(o[e])-Math.sqrt(s[e]);i[e]=Math.round(255*(.5-t/(2*r)))}return i}function $o(e,t,n,r,i,a){for(let o=0;o<t;++o)es(e,o,t,n,r,i,a);for(let o=0;o<n;++o)es(e,o*t,1,t,r,i,a)}function es(e,t,n,r,i,a,o){a[0]=0,o[0]=-0x56bc75e2d63100000,o[1]=Zo,i[0]=e[t];for(let s=1,c=0,l=0;s<r;++s){i[s]=e[t+s*n];let r=s*s;do{let e=a[c];l=(i[s]-i[e]+r-e*e)/(s-e)/2}while(l<=o[c]&&--c>-1);c+=1,a[c]=s,o[c]=l,o[c+1]=Zo}for(let s=0,c=0;s<r;++s){for(;o[c+1]<s;)c+=1;let r=a[c],l=s-r;e[t+s*n]=i[r]+l*l}}var ts=1.6,ns=.6,rs=`system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`,is=14,as;function os(e){if(e=String(e),as===void 0&&(as=typeof Intl<`u`&&Intl.Segmenter?new Intl.Segmenter(void 0,{granularity:`grapheme`}):null),!as)return Array.from(e);let t=[];for(let n of as.segment(e))t.push(n.segment);return t}var ss=new Map,cs;function ls(e=rs,t=500){let n=t+` `+e,r=ss.get(n);if(r)return r;let i=us(),a=new Map,o=`${t} ${is}px ${e}`,s={measured:!!i,capHeight:.72,advance(e){let t=a.get(e);return t===void 0&&(i?(i.font=o,t=i.measureText(e).width/is):t=ds(e),a.set(e,t)),t}};if(i){i.font=`${t} 48px ${e}`;let n=i.measureText(`H`).actualBoundingBoxAscent;n>0&&(s.capHeight=n/48)}return ss.set(n,s),s}function us(){return cs===void 0&&(cs=null,typeof document<`u`&&document.createElement?cs=document.createElement(`canvas`).getContext(`2d`):typeof OffscreenCanvas<`u`&&(cs=new OffscreenCanvas(1,1).getContext(`2d`))),cs}function ds(e){let t=e.codePointAt(0);return t>=4352&&(t<=4447||t>=11904&&t<=42191||t>=44032&&t<=55203||t>=63744&&t<=64255||t>=65280&&t<=65376||t>=126976)?1:e===` `||"iljI.,:;!|'`".indexOf(e)>=0?.28:`mwMW@`.indexOf(e)>=0?.85:t>=65&&t<=90?.66:.55}function fs(e,t={}){let n=ls(t.font,t.weight),r=os(e),i=0;for(let e=0;e<r.length;++e)i+=n.advance(r[e]);return i}function ps(e,t=1,r={}){let i=r.pad===void 0?ns:r.pad,a=r.line===void 0?ts:r.line,o=n(f(r.shape,!0));return[(fs(e,r)+2*i)*t/o[0],a*t/o[1]]}function ms(e,t,r){let i=n(e);return{width:t*i[0],height:r*i[1],lift:r*i[2]}}function hs(e,t,n,r,i={}){let a=i.pad===void 0?ns:i.pad,o=i.line===void 0?ts:i.line,s=os(e),c=new Float32Array(s.length),l=0;for(let e=0;e<s.length;++e)c[e]=r.advance(s[e]),l+=c[e];return!(l>0)||!(t>0)||!(n>0)?{letters:0,parts:s,advances:c,total:l}:{letters:Math.min(n/o,t/(l+2*a)),parts:s,advances:c,total:l}}var gs=72,_s=1024,vs=4096;function ys(e,t,n,r){let i=Math.min(vs,r||vs),a=Math.min(_s,i),o=new Uint8Array(a*a),s=document.createElement(`canvas`);s.width=s.height=gs+8;let c=s.getContext(`2d`,{willReadFrequently:!0}),l=`${n} 48px ${t}`,u=e.createTexture(),d=0,f=new Map,p={x:0,y:0,height:0},m=!0;return{texture:u,get size(){return a},glyph(e){let t=f.get(e);if(t)return t;let n=h(e);return n&&f.set(e,n),n},grow(){return a>=i?!1:(a*=2,o=new Uint8Array(a*a),f.clear(),p={x:0,y:0,height:0},m=!0,!0)},upload(){m&&(m=!1,e.bindTexture(e.TEXTURE_2D,u),e.pixelStorei(e.UNPACK_ALIGNMENT,1),e.texImage2D(e.TEXTURE_2D,0,e.ALPHA,a,a,0,e.ALPHA,e.UNSIGNED_BYTE,o),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.generateMipmap(e.TEXTURE_2D),d!==a&&(d=a,e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)))},dispose(){e.deleteTexture(u),f.clear()}};function h(e){c.font=l,c.textBaseline=`alphabetic`,c.textAlign=`left`;let t=c.measureText(e),n=Math.ceil(t.actualBoundingBoxLeft||0),r=Math.ceil(t.actualBoundingBoxRight||0),i=Math.ceil(t.actualBoundingBoxAscent||0),s=Math.ceil(t.actualBoundingBoxDescent||0),u=Math.min(n+r,gs),d=Math.min(i+s,gs);if(u<=0||d<=0)return{blank:!0};let f=u+8,p=d+8,h=g(f,p);if(!h)return null;c.clearRect(0,0,f,p),c.fillStyle=`#000`,c.fillText(e,4+n,4+i);let _=c.getImageData(0,0,f,p).data,v=new Uint8Array(f*p);for(let e=0;e<v.length;++e)v[e]=_[4*e+3];let y=Qo(v,f,p,8);for(let e=0;e<p;++e)o.set(y.subarray(e*f,(e+1)*f),(h.y+e)*a+h.x);return m=!0,{x:h.x,y:h.y,width:f,height:p,left:-(n+4),top:i+4}}function g(e,t){if(p.x+e>a&&(p={x:0,y:p.y+p.height,height:0}),p.y+t>a)return null;let n={x:p.x,y:p.y};return p.x+=e,t>p.height&&(p.height=t),n}}var bs={level:0,along:1,readable:2},xs={left:0,up:1},Ss=[`onLink`,`linkPlaces`,`linkPath`,`linkHow`,`linkRoom`],Cs=[`outlines`,`endShapes`,`endShapesSize`,`throughPoints`,`throughPointsSize`,`drawing`,`pointedSize`,`selectedSize`,`minSize`,`baseSize`],ws=()=>`
  ${ar}
#define LINK_ROUTES
#define ROUTE_MOST 16
  ${$n}
  attribute vec4 onLink;
  attribute vec4 linkPlaces;
  attribute vec4 linkPath;
  attribute vec4 linkHow;
  attribute vec4 linkRoom;
  // The parameter of the curve where it is \`gap\` (scene units) from its point at \`t0\`, toward
  // \`farEnd\`, found as heads are (Illinois); -1 when the curve ends nearer than that
  float alongCurve(vec3 q0, vec3 q1, vec3 q2, vec3 q3, float t0, float farEnd, float gap) {
    vec3 start = linkPoint(q0, q1, q2, q3, t0);
    float near = t0, offNear = -gap, far = farEnd;
    float offFar = length(linkPoint(q0, q1, q2, q3, farEnd) - start) - gap;
    if (offFar < 0.0) return -1.0;
    float t = near + (far - near) * offNear / (offNear - offFar), side = 0.0;
    for (int i = 0; i < 6; i++) {
      float off = length(linkPoint(q0, q1, q2, q3, t) - start) - gap;
      if (off > 0.0) {
        far = t;
        offFar = off;
        if (side > 0.5) offNear *= 0.5;
        side = 1.0;
      } else {
        near = t;
        offNear = off;
        if (side < -0.5) offFar *= 0.5;
        side = -1.0;
      }
      t = near + (far - near) * offNear / (offNear - offFar);
    }
    return t;
  }
  // How far the box \`room\` (lowest x, lowest y, highest x, highest y from its middle) reaches
  // the way \`way\`
  float roomToward(vec4 room, vec2 way) {
    return max(way.x * room.x, way.x * room.z) + max(way.y * room.y, way.y * room.w);
  }
  // Where the mark whose node is \`row\` is drawn from, the flags it is drawn by, and the way its
  // x runs, in its own units (y up on the screen). False: it is not drawn
  bool anchorOf(float row, out vec3 at, out float flags, out vec2 xAxis) {
    vec4 from = positionOf(row);
    at = from.xyz;
    flags = from.w;
    xAxis = vec2(1.0, 0.0);
    if (onLink.x < 0.0) return true;
    vec4 to = positionOf(onLink.x);
    vec3 q0, q1, q2, q3;
    if (!linkCurve(from, to, vec2(row, onLink.x), linkPlaces, linkPath, q0, q1, q2, q3)) return false;
    // On the link's path, or on the straight line between its nodes' middles (between two
    // curves that bow apart: the ends of a curve that shows lean the way it bows)
    bool straight = linkHow.w > 0.5;
    vec3 point = straight ? mix(from.xyz, to.xyz, onLink.y) : linkPoint(q0, q1, q2, q3, onLink.y);
    vec3 slope = straight ? to.xyz - from.xyz : linkSlope(q0, q1, q2, q3, onLink.y);
    vec2 run = vec2(dot(slope, sideOf()), dot(slope, topOf()));
    if (length(run) <= 0.0) return false;
    // The way the link runs there, in the mark's units
    vec2 along = normalize(vec2(run.x, run.y * upright));
    // Never upside down: along the link as it reads, from left to right on the screen
    if (linkHow.x > 1.5) {
      vec4 c = modelViewProjection * vec4(point, 1.0), s = modelViewProjection * vec4(slope, 0.0);
      if (s.x * c.w - c.x * s.w < 0.0) along = -along;
    }
    // Across: to the left of that way, or toward the top (to the right of a line that runs
    // straight up or down)
    vec2 across = vec2(-along.y, along.x);
    float flip = linkHow.z > 0.5 && (across.y < -1e-3 || (abs(across.y) <= 1e-3 && across.x < 0.0)) ? -1.0 : 1.0;
    across *= flip;
    vec2 offset = onLink.zw;
    if (linkHow.y > 0.5) {
      // The offset is a gap from the mark's edge: the mark is moved the way the offset goes (at
      // an end, into the link) by the gap and by as far as its box reaches back toward the point
      bool turned = linkHow.x > 0.5;
      vec2 ownAlong = turned ? vec2(1.0, 0.0) : along;
      vec2 ownAcross = turned ? vec2(0.0, flip) : across;
      float ahead = offset.x != 0.0 ? sign(offset.x) : onLink.y <= 0.0 ? 1.0 : onLink.y >= 1.0 ? -1.0 : 0.0;
      float aside = sign(offset.y);
      offset = vec2(ahead * (abs(offset.x) + roomToward(linkRoom, -ahead * ownAlong)),
        aside * (abs(offset.y) + roomToward(linkRoom, -aside * ownAcross)));
    }
    // On a curve, an offset along the link follows it: the mark goes to the point of the curve
    // that far away and turns the way the curve runs there, so marks at an end stay on their
    // line where it turns soon after the node (a crow's foot and the bars of a key)
    if (!straight && abs(offset.x) > 0.0) {
      float t = alongCurve(q0, q1, q2, q3, onLink.y, offset.x > 0.0 ? 1.0 : 0.0, abs(offset.x));
      vec3 there = t >= 0.0 ? linkSlope(q0, q1, q2, q3, t) : vec3(0.0);
      vec2 runThere = vec2(dot(there, sideOf()), dot(there, topOf()));
      if (length(runThere) > 0.0) {
        point = linkPoint(q0, q1, q2, q3, t);
        float wasFlipped = dot(along, normalize(vec2(run.x, run.y * upright))) < 0.0 ? -1.0 : 1.0;
        along = wasFlipped * normalize(vec2(runThere.x, runThere.y * upright));
        across = vec2(-along.y, along.x);
        across *= linkHow.z > 0.5 && (across.y < -1e-3 || (abs(across.y) <= 1e-3 && across.x < 0.0)) ? -1.0 : 1.0;
        offset.x = 0.0;
      }
    }
    vec2 moved = along * offset.x + across * offset.y;
    at = inNodePlane(point, vec2(moved.x, moved.y * upright));
    if (linkHow.x > 0.5) xAxis = along;
    // As its link is: on top with its nodes, and not dimmed when one of them is lit (NEIGHBOR)
    float top = max(hasFlag(from.w, 128.0), hasFlag(to.w, 128.0));
    float lit = max(max(isPointed(from.w), hasFlag(from.w, 2.0)), max(isPointed(to.w), hasFlag(to.w, 2.0)));
    flags = 128.0 * top + 16.0 * lit;
    return true;
  }
  // The point \`local\` of a mark (its units, from its middle) in the scene
  vec3 markPoint(vec3 at, vec2 xAxis, vec2 local) {
    vec2 turned = xAxis * local.x + vec2(-xAxis.y, xAxis.x) * local.y;
    return inNodePlane(at, vec2(turned.x, turned.y * upright));
  }
`,Ts=[-1,0,0,0];function Es(e,t,n,r,i,a){let o=n.attributes,s=n.uniforms,c=i&&r.links;if(!c||!c.outlines){Os(e,o),e.vertexAttrib4fv(o.onLink,Ts),e.uniform1i(s.outlines,0),e.uniform1i(s.endShapes,0),e.uniform1i(s.throughPoints,0);return}let l=r.style;e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,c.outlines),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,c.endShapes?c.endShapes.texture:c.outlines),e.activeTexture(e.TEXTURE4),e.bindTexture(e.TEXTURE_2D,c.through?c.through.texture:c.outlines),e.activeTexture(e.TEXTURE0),e.uniform1i(s.outlines,2),e.uniform1i(s.endShapes,3),e.uniform2f(s.endShapesSize,c.endShapes?c.endShapes.width:1,c.endShapes?c.endShapes.rows:1),e.uniform1i(s.throughPoints,4),e.uniform2f(s.throughPointsSize,c.through?c.through.width:1,c.through?c.through.rows:1),e.uniform4fv(s.drawing,l.drawing),e.uniform2fv(s.pointedSize,l.pointedSize),e.uniform2fv(s.selectedSize,l.selectedSize),e.uniform1f(s.minSize,l.minSize||0),e.uniform1f(s.baseSize,l.baseSize||1);let u=a*80;e.bindBuffer(e.ARRAY_BUFFER,i),[[o.onLink,4,0],[o.linkPlaces,4,16],[o.linkPath,4,32],[o.linkHow,4,48],[o.linkRoom,4,64]].forEach(([n,r,i])=>{e.enableVertexAttribArray(n),e.vertexAttribPointer(n,r,e.FLOAT,!1,80,u+i),t.vertexAttribDivisorANGLE(n,1)})}function Ds(e,t,n,r){if(!r)return;let i=n.attributes;Ss.forEach(n=>dn(e,t,i[n]))}function Os(e,t){Ss.forEach(n=>e.disableVertexAttribArray(t[n]))}function ks(e,t,n){if(!n)return t&&e.deleteBuffer(t),null;let r=t||e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,r),e.bufferData(e.ARRAY_BUFFER,n,e.STATIC_DRAW),r}function As(e,t,n){let r=e>>>0;t[n]=(r>>>24)*256+(r>>>16&255)+1,t[n+1]=(r>>>8&255)*256+(r&255)}var js=`
  vec4 paintColor(vec2 paint) {
    float rg = paint.x - 1.0;
    return vec4(floor(rg / 256.0), mod(rg, 256.0), floor(paint.y / 256.0), mod(paint.y, 256.0)) / 255.0;
  }
`,Ms={DARK:0,LIGHT:1,FIXED_DARK:2,FIXED_LIGHT:3,OVER:4,BARE:5},Ns=()=>`
  precision highp float;
  uniform mat4 modelViewProjection;
  uniform vec2 resolution;
  uniform float pass;
  // Device pixels: letters lower than x are not drawn, and they are at full strength from y
  uniform vec2 least;
  uniform float pixelRatio;
  // -1 when the camera shows the scene mirrored (seen from behind): the names are turned over
  uniform float upright;
  uniform float dimAlpha;
  // The fill of flagged nodes (alpha 0: they keep their color): the ink has to read on it
  uniform vec4 pointedColor;
  uniform vec4 selectedColor;
  uniform vec4 darkInk;
  uniform vec4 lightInk;
  // The ink of text over the background (TONE.OVER), and its halo
  uniform vec4 overInk;
  uniform vec4 overHalo;
  ${tr}
  ${ws()}
  ${js}
  attribute vec2 corner; // per vertex, 0..1
  attribute vec4 place;  // row, x, y, height of the letters (scene units)
  attribute vec2 size;   // of the glyph's quad, scene units
  attribute vec4 uv;
  attribute float tone;
  attribute vec2 paint;
  attribute vec2 fade;   // CSS pixels: this glyph's own least, or 0 0

  varying vec2 vUv;
  varying vec4 vInk;
  varying vec4 vHalo;

  float lightOn(vec3 fill) {
    return step(dot(fill, vec3(0.299, 0.587, 0.114)), 0.55);
  }

  void main() {
    // (a name at its node; a mark's text may be on a link: see anchor.js)
    vec3 at;
    float flags;
    vec2 xAxis;
    if (!anchorOf(place.x, at, flags, xAxis)) {
      gl_Position = NOWHERE;
      return;
    }
    vec4 center = modelViewProjection * vec4(at, 1.0);
    float letters = place.w * pixelsPerUnit(center.w);
    vec2 lowest = fade.y > 0.0 ? fade * pixelRatio : least;
    if (hasFlag(flags, 128.0) != pass || center.w <= 0.0 || letters < lowest.x) {
      gl_Position = NOWHERE;
      return;
    }
    gl_Position = modelViewProjection * vec4(markPoint(at, xAxis, place.yz + corner * size), 1.0);
    // The atlas's rows go down, the name's go up
    vUv = vec2(mix(uv.x, uv.z, corner.x), mix(uv.w, uv.y, corner.y));

    float light = mod(tone, 2.0);
    float pointed = isPointed(flags);
    float selected = hasFlag(flags, 2.0);
    // Ink on the node's fill follows the fill of a highlighted node
    if (tone < 1.5 && selected > 0.5 && selectedColor.a > 0.0) light = lightOn(selectedColor.rgb);
    if (tone < 1.5 && pointed > 0.5 && pointedColor.a > 0.0) light = lightOn(pointedColor.rgb);
    vec4 ink = paint.x > 0.5 ? paintColor(paint) : tone > 3.5 ? overInk : mix(darkInk, lightInk, light);
    float alpha = clamp((letters - lowest.x) / max(lowest.y - lowest.x, 1e-3), 0.0, 1.0);
    // While something is selected the rest fades, as the nodes do
    if (pointed + selected + hasFlag(flags, 16.0) < 0.5) alpha *= dimAlpha;
    vInk = vec4(ink.rgb, ink.a * alpha);
    vHalo = tone > 3.5 && tone < 4.5 ? vec4(overHalo.rgb, overHalo.a * alpha) : vec4(0.0);
  }`,Ps=()=>`
  #extension GL_OES_standard_derivatives : enable
  precision highp float;
  uniform sampler2D atlas;
  varying vec2 vUv;
  varying vec4 vInk;
  varying vec4 vHalo;
  // Where the halo ends: 3 texels of the glyph's image out of the outline (the field falls by 1/16
  // per texel, and a glyph's quad has 4 texels of room around it)
  const float HALO_EDGE = 0.5 - 3.0 / 16.0;
  void main() {
    // One mipmap level finer than the size asks for. A level of the field is its average over
    // squares of texels, and where a square is wider than a stem (an i at 11 px is a fifth of
    // the raster) the average falls below the outline and the stem is lost; one level finer it
    // stays. The smoothing below is measured on what is read, so the edges stay a pixel wide
    float distance = texture2D(atlas, vUv, -1.0).a;
  #ifdef GL_OES_standard_derivatives
    // about a pixel around the outline
    float soft = clamp(0.7 * fwidth(distance), 0.01, 0.25);
  #else
    float soft = 0.08;
  #endif
    float coverage = smoothstep(0.5 - soft, 0.5 + soft, distance);
    float halo = vHalo.a > 0.0 ? vHalo.a * smoothstep(HALO_EDGE - soft, HALO_EDGE + soft, distance) : 0.0;
    float ink = vInk.a * coverage;
    float alpha = ink + halo * (1.0 - ink);
    if (alpha <= 0.0) discard;
    gl_FragColor = vec4((vInk.rgb * ink + vHalo.rgb * halo * (1.0 - ink)) / alpha, alpha);
  }`,Fs=new Float32Array([0,0,0,1,1,1,0,0,1,1,1,0]),Is=new Float32Array(4);function Ls(e,t){let n=an(e,Ns(),Ps(),[`corner`,`place`,`size`,`uv`,`tone`,`paint`,`fade`,...Ss],[`modelViewProjection`,`positions`,`positionsSize`,`resolution`,`pass`,`least`,`pixelRatio`,`upright`,`facing`,`dimAlpha`,`pointedColor`,`selectedColor`,`darkInk`,`lightInk`,`overInk`,`overHalo`,`atlas`,...Cs]),r=sn(e,Fs),i=e.createBuffer(),a=null,o=n.attributes,s=n.uniforms;return{update(t,n,r){e.bindBuffer(e.ARRAY_BUFFER,i),e.bufferData(e.ARRAY_BUFFER,t.subarray(0,n*15),e.STATIC_DRAW),a=ks(e,a,r?r.subarray(0,n*20):null)},draw(l,u,d,f=0,p=u.count-f){if(!(p>0))return;let{positions:m,mvp:h,drawContext:g,style:_}=l,v=g.pixelRatio||1;e.useProgram(n.program),e.uniformMatrix4fv(s.modelViewProjection,!1,h),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,m.texture),e.uniform1i(s.positions,0),e.uniform2f(s.positionsSize,m.width,m.rows),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,u.atlas),e.uniform1i(s.atlas,1),e.uniform2f(s.resolution,g.width,g.height),e.uniform1f(s.pass,d),e.uniform2f(s.least,u.least[0]*v,u.least[1]*v),e.uniform1f(s.pixelRatio,v),e.uniform1f(s.upright,ir(h,m.hasDepth)),e.uniform1f(s.facing,+!!m.hasDepth),e.uniform1f(s.dimAlpha,_.dimAlpha),e.uniform4fv(s.pointedColor,_.pointedColor),e.uniform4fv(s.selectedColor,_.selectedColor),e.uniform4fv(s.darkInk,u.darkInk),e.uniform4fv(s.lightInk,u.lightInk),e.uniform4fv(s.overInk,u.overInk||u.lightInk),e.uniform4fv(s.overHalo,u.overHalo||Is),Es(e,t,n,l,a,f),e.bindBuffer(e.ARRAY_BUFFER,r),e.enableVertexAttribArray(o.corner),e.vertexAttribPointer(o.corner,2,e.FLOAT,!1,0,0),t.vertexAttribDivisorANGLE(o.corner,0),e.bindBuffer(e.ARRAY_BUFFER,i);let y=f*60;c(o.place,4,60,y),c(o.size,2,60,y+16),c(o.uv,4,60,y+24),c(o.tone,1,60,y+40),c(o.paint,2,60,y+44),c(o.fade,2,60,y+52),e.disable(e.DEPTH_TEST),t.drawArraysInstancedANGLE(e.TRIANGLES,0,6,p),[o.corner,o.place,o.size,o.uv,o.tone,o.paint,o.fade].forEach(n=>{t.vertexAttribDivisorANGLE(n,0),e.disableVertexAttribArray(n)}),Ds(e,t,n,a),e.activeTexture(e.TEXTURE0)},dispose(){e.deleteBuffer(r),e.deleteBuffer(i),a&&e.deleteBuffer(a),e.deleteProgram(n.program)}};function c(n,r,i,a){e.enableVertexAttribArray(n),e.vertexAttribPointer(n,r,e.FLOAT,!1,i,a),t.vertexAttribDivisorANGLE(n,1)}}var Rs={text:null,font:rs,weight:500,pad:ns,line:ts,dark:236332287,light:4294967295,minPixels:5,fullPixels:7},zs={name:`names`,attach(e,t={}){let n={...Rs,...t},r=e.gl,i=Ls(r,e.instancing),a=null,o=``,s={count:0,atlas:null,least:[n.minPixels,n.fullPixels],darkInk:Bs(n.dark),lightInk:Bs(n.light)},c=-1,l=new Set,u={names:0,glyphs:0,ms:0};e.onFrame(()=>{let t=e.nodeShapes();t.version!==c&&f(t)}),e.addLayer({order:-1,draw(e){a&&a.upload(),i.draw(e,s,0)},dispose(){i.dispose(),a&&a.dispose()}}),e.addLayer({order:-1,top:!0,draw:e=>i.draw(e,s,1)});let d={update(e){Object.assign(n,e),s.least=[n.minPixels,n.fullPixels],s.darkInk=Bs(n.dark),s.lightInk=Bs(n.light),d.refresh()},refresh(){c=-1,e.requestFrame()},count:()=>l.size,has:e=>!!e&&l.has(e.id),stats:()=>({...u}),dispose(){let e=l.size;l.clear(),e&&g()}};return e.provide(`names`,d),e.requestFrame(),d;function f(e){let t=performance.now();c=e.version;let n=l.size;l.clear(),s.count=0;let r=e.boxed?p(e):[];if(r.length){h();let e=0;r.forEach(t=>{e+=t.fit.parts.length});let t=new Float32Array(e*15),n=m(r,t);for(;n<0&&a.grow();)n=m(r,t);n<0&&(n=m(r,t,!0)),i.update(t,n),s.count=n,s.atlas=a.texture,u.glyphs=n}u.names=l.size,u.ms=performance.now()-t,(n||l.size)&&g()}function p(t){let r=ls(n.font,n.weight),{nodes:i,shapes:a,kinds:o,colors:s}=t,c=[];for(let t=0;t<i.length;++t){let u=a[2*t],d=a[2*t+1],f=i[t];if(!f||!(d>0))continue;let p=n.text?n.text(f):e.labelOf(f);if(!p)continue;let m=ms(o?o[t]:1,u,d),h=hs(p,m.width,m.height,r,n);if(!(h.letters>0))continue;let g=s[t]>>>0,_=(.299*(g>>>24)+.587*(g>>>16&255)+.114*(g>>>8&255))/255;c.push({row:t,fit:h,lift:m.lift,light:+(_<.55)}),l.add(f.id)}return c}function m(e,t,r){let i=ls(n.font,n.weight),o=0,s=a.size;for(let n=0;n<e.length;++n){let{row:c,fit:l,lift:u,light:d}=e[n],f=l.letters,p=f/48,m=-.5*l.total*f,h=u-.5*i.capHeight*f;for(let e=0;e<l.parts.length;++e){let n=a.glyph(l.parts[e]);if(!n&&!r)return-1;if(n&&!n.blank){let e=o*15;t[e]=c,t[e+1]=m+n.left*p,t[e+2]=h+(n.top-n.height)*p,t[e+3]=f,t[e+4]=n.width*p,t[e+5]=n.height*p,t[e+6]=n.x/s,t[e+7]=n.y/s,t[e+8]=(n.x+n.width)/s,t[e+9]=(n.y+n.height)/s,t[e+10]=d,o+=1}m+=l.advances[e]*f}}return o}function h(){let e=n.weight+` `+n.font;a&&e===o||(a&&a.dispose(),o=e,a=ys(r,n.font,n.weight,r.getParameter(r.MAX_TEXTURE_SIZE)))}function g(){let t=e.view.getModule&&e.view.getModule(`labels`);t&&t.refresh&&t.refresh()}}};function Bs(e){return new Float32Array([(e>>>24&255)/255,(e>>>16&255)/255,(e>>>8&255)/255,(e&255)/255])}function Vs(e){let t=1;for(;t<e;)t*=2;return t}function Hs(e){if(typeof e==`string`){let t=e.trim();return t?t[0]===`<`?`svg`:`url`:null}return typeof e==`function`?`draw`:e&&typeof e==`object`?`image`:null}function Us(e){let t=/<svg\b[^>]*>/i.exec(e);if(!t)return e;let n=t[0],r=``;/\sxmlns\s*=/.test(n)||(r+=` xmlns="http://www.w3.org/2000/svg"`);let i=/\sviewBox\s*=\s*["']([^"']*)["']/i.exec(n),a=i?i[1].trim().split(/[\s,]+/).map(Number):[],o=a[2]>0?a[2]:100,s=a[3]>0?a[3]:100;if(/\swidth\s*=/.test(n)||(r+=` width="${o}"`),/\sheight\s*=/.test(n)||(r+=` height="${s}"`),!r)return e;let c=t.index+4;return e.slice(0,c)+r+e.slice(c)}function Ws(e,t,n){let r=Math.max(e,1),i=Math.min(Vs(Math.max(t,16)),n);for(;i>16&&r>n/i*(n/i);)i/=2;let a=n/i,o=Math.min(Vs(Math.ceil(Math.sqrt(r))),a),s=Math.min(Vs(Math.ceil(r/o)),a);return{cell:i,columns:o,rows:s,width:o*i,height:s*i,capacity:o*s}}function Gs(e,t,n,r){let i=Vs(Math.ceil(e*t/1.25));return Math.min(Math.max(i,n),Math.max(n,r))}function Ks(e,t,n){let r=e.cell-2,i=n>0&&Number.isFinite(n)?n:1,a=i>=1?r:Math.max(1,Math.round(r*i)),o=i>=1?Math.max(1,Math.round(r/i)):r,s=Math.floor((e.cell-a)/2),c=Math.floor((e.cell-o)/2),l=t%e.columns*e.cell,u=Math.floor(t/e.columns)*e.cell,d=l+s,f=u+c;return{cellX:l,cellY:u,left:s,top:c,width:a,height:o,uv:[(d-1)/e.width,(f-1)/e.height,(d+a+1)/e.width,(f+o+1)/e.height],grow:[(a+2)/a,(o+2)/o]}}var qs=[null,[.86,.86,0],[1,1,0],[Math.SQRT1_2,Math.SQRT1_2,0],[.5,.5,0],[.65,.7,0],[.5,.5,-.25]];function Js(e,t,n){let r=!(n>0),i=t,a=r?t:n,o=qs[e];if(o)return{width:i*o[0],height:a*o[1],lift:a*o[2]};let s=Math.min(i,a)*(1-Math.SQRT1_2);return{width:i-s,height:a-s,lift:0}}function Ys(e,t,n,r,i){let a=!(n>0),o=t,s=a?t:n;if(!(o>0)||!(s>0))return null;let c=Js(e,t,n),l=r>0&&Number.isFinite(r)?r:1,u=Math.min(c.width/l,c.height)*i;return u>0?{width:u*l/o,height:u/s,lift:c.lift/s}:null}var Xs=0,Zs=1,Qs=2;function $s(e,t,n){let r=new Map,i=[],a=null,o=null,s=null,c=null,l=null,u=64,d=!1,f=!1,p=!1,m=null,h=null;return{want(e){let t=r.get(e);return t||(t={source:e,index:i.length,state:Xs,image:null,aspect:1},r.set(e,t),i.push(t),g(t),t)},keep(e){e.size!==i.length&&(i=i.filter(t=>e.has(t)),r.forEach((t,n)=>{e.has(t)||r.delete(n)}),i.forEach((e,t)=>{e.index=t}),d=!0,l=null,f=!0)},resolution(e){return e<=u?!1:(u=e,f=!0,!0)},cell:()=>Ws(i.length,u,t).cell,closeUp(e,n){let r=e.length?Ws(e.length,n,t):null;return!r||r.cell<=Ws(i.length,u,t).cell?!l&&!s&&!c?!1:(l=null,f=!0,!0):l&&ec(l.plan,r)&&tc(l.entries,e)?!1:(l={entries:e.slice(),plan:r},f=!0,!0)},work(e){if(!f||p)return{changed:!1,busy:!1};let n=performance.now(),r={drew:0,late:()=>r.drew>0&&performance.now()-n>e},m=!1,h=!1;if(i.length){let e=Ws(i.length,u,t);(!a||d||!ec(a.plan,e))&&(!o||d||!ec(o.plan,e))&&(b(o),o=y(e,null)),d=!1;let n=o||a,s=x(n,i,!1,r);s.left?h=!0:o&&(b(a),a=o,o=null,m=!0),s.drew&&n===a&&(m=!0)}if(!l)(s||c)&&(m=!0),b(s),b(c),s=c=null;else{!(s&&s.of===l)&&!(c&&c.of===l)&&(b(c),c=y(l.plan,l));let e=c&&c.of===l?c:s,t=x(e,l.entries,!0,r);t.left?h=!0:e===c&&(b(s),s=c,c=null,m=!0),t.drew&&e===s&&(m=!0)}return f=h,{changed:m,busy:h}},texture:()=>a?a.texture:null,closeTexture:()=>s?s.texture:null,quadOf(e){let t=s?s.slots.get(e):void 0;if(t!==void 0){let n=Ks(s.plan,t,e.aspect);return n.close=!0,n}return t=a?a.slots.get(e):void 0,t===void 0?null:Ks(a.plan,t,e.aspect)},stats(){let e=0,t=0;i.forEach(n=>{n.state===Xs?e+=1:n.state===Qs&&(t+=1)});let n=a?a.plan:null;return{icons:i.length,loading:e,failed:t,drawn:a?a.slots.size:0,cell:n?n.cell:0,width:n?n.width:0,height:n?n.height:0,close:s?s.slots.size:0,closeCell:s?s.plan.cell:0}},failed:()=>i.filter(e=>e.state===Qs).map(e=>e.source),dispose(){p=!0,[a,o,s,c].forEach(b),a=o=s=c=l=null,r.clear(),i=[]}};function g(e){let t=Hs(e.source);if(t===`draw`){e.source.aspect>0&&Number.isFinite(e.source.aspect)&&(e.aspect=e.source.aspect),e.state=Zs,f=!0,n();return}if(t===`image`){let t=e.source;t.complete===!1&&t.addEventListener?(t.addEventListener(`load`,()=>_(e,t),{once:!0}),t.addEventListener(`error`,()=>v(e),{once:!0})):_(e,t);return}let r=new Image,i=null;t===`svg`?i=URL.createObjectURL(new Blob([Us(e.source)],{type:`image/svg+xml`})):r.crossOrigin=`anonymous`;let a=t=>{i&&URL.revokeObjectURL(i),t?_(e,r):v(e)};r.onload=()=>a(!0),r.onerror=()=>a(!1),r.src=i||e.source}function _(e,t){if(p)return;let r=t.naturalWidth||t.videoWidth||t.displayWidth||t.width,i=t.naturalHeight||t.videoHeight||t.displayHeight||t.height;e.image=t,e.aspect=r>0&&i>0?r/i:1,e.state=Zs,f=!0,n()}function v(e){e.state=Qs,e.image=null,p||n()}function y(t,n){let r=e.createTexture();return e.bindTexture(e.TEXTURE_2D,r),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,t.width,t.height,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),{plan:t,texture:r,slots:new Map,of:n}}function b(t){t&&e.deleteTexture(t.texture)}function x(t,n,r,i){let a=0,o=0;for(let e=0;e<n.length;++e){let s=n[e];s.state!==Zs||t.slots.has(s)||(i.late()?o+=1:S(t,s,r?e:s.index)&&(a+=1,i.drew+=1))}return a&&(e.bindTexture(e.TEXTURE_2D,t.texture),e.generateMipmap(e.TEXTURE_2D)),{drew:a,left:o}}function S(t,n,r){let i=t.plan;if(r>=i.capacity)return!1;let a=Ks(i,r,n.aspect);m||(m=document.createElement(`canvas`),h=m.getContext(`2d`,{willReadFrequently:!0})),m.width!==i.cell&&(m.width=m.height=i.cell);try{if(h.clearRect(0,0,i.cell,i.cell),typeof n.source==`function`){h.save(),h.translate(a.left,a.top),h.beginPath(),h.rect(0,0,a.width,a.height),h.clip(),h.beginPath();try{n.source(h,a.width,a.height)}finally{h.restore()}}else h.imageSmoothingQuality=`high`,h.drawImage(n.image,a.left,a.top,a.width,a.height);e.bindTexture(e.TEXTURE_2D,t.texture),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),e.texSubImage2D(e.TEXTURE_2D,0,a.cellX,a.cellY,e.RGBA,e.UNSIGNED_BYTE,m)}catch{return v(n),m=null,!1}finally{e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1)}return t.slots.set(n,r),!0}}function ec(e,t){return e.cell===t.cell&&e.columns===t.columns&&e.rows===t.rows}function tc(e,t){if(e.length!==t.length)return!1;for(let n=0;n<e.length;++n)if(e[n]!==t[n])return!1;return!0}var nc=`
  float edgeMask(vec2 uv, vec4 box) {
  #ifdef GL_OES_standard_derivatives
    vec2 inner = min(uv - box.xy, box.zw - uv) / max(fwidth(uv), vec2(1e-9));
    return clamp(2.0 * min(inner.x, inner.y) - 1.0, 0.0, 1.0);
  #else
    return 1.0;
  #endif
  }
`,rc=()=>`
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
  ${nr}
  ${tr}
  ${ar}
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
  varying vec4 vBox;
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
    vBox = uv;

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
  }`,ic=()=>`
  #extension GL_OES_standard_derivatives : enable
  precision highp float;
  uniform sampler2D atlas;
  varying vec2 vUv;
  varying vec4 vBox;
  varying vec4 vInk;
  varying float vOwn;
  ${nc}
  void main() {
    // (color times alpha: what is around an icon's edge is no color at all, not black)
    vec4 texel = texture2D(atlas, vUv);
    float alpha = texel.a * edgeMask(vUv, vBox);
    if (alpha <= 0.0) discard;
    gl_FragColor = vec4(mix(vInk.rgb, texel.rgb / texel.a, vOwn), alpha * vInk.a);
  }`;function ac(e,t){let n=an(e,rc(),ic(),[`point`,`row`,`shape`,`room`,`uv`,`place`],[`modelViewProjection`,`positions`,`positionsSize`,`resolution`,`pass`,`least`,`upright`,`facing`,`dimAlpha`,`pointedColor`,`selectedColor`,`pointedSize`,`selectedSize`,`minSize`,`baseSize`,`fog`,`darkInk`,`lightInk`,`atlas`]),r=sn(e,new Float32Array([-.5,-.5,-.5,.5,.5,.5,.5,.5,.5,-.5,-.5,-.5])),i=[e.createBuffer(),e.createBuffer()],a=n.attributes,o=n.uniforms;return{update(t,n,r=0){e.bindBuffer(e.ARRAY_BUFFER,i[r]),e.bufferData(e.ARRAY_BUFFER,t.subarray(0,n*8),e.STATIC_DRAW)},draw(c,l,u,d=0){let{nodes:f,positions:p,mvp:m,drawContext:h,style:g}=c,_=Math.min(l.count,f.count),v=d?l.close:l.atlas;if(!_||!v)return;let y=h.pixelRatio||1;e.useProgram(n.program),e.uniformMatrix4fv(o.modelViewProjection,!1,m),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,p.texture),e.uniform1i(o.positions,0),e.uniform2f(o.positionsSize,p.width,p.rows),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,v),e.uniform1i(o.atlas,1),e.uniform2f(o.resolution,h.width,h.height),e.uniform1f(o.pass,u),e.uniform2f(o.least,l.least[0]*y,l.least[1]*y),e.uniform1f(o.upright,ir(m,p.hasDepth)),e.uniform1f(o.facing,+!!p.hasDepth),e.uniform1f(o.dimAlpha,g.dimAlpha),e.uniform4fv(o.pointedColor,g.pointedColor),e.uniform4fv(o.selectedColor,g.selectedColor),e.uniform2fv(o.pointedSize,g.pointedSize),e.uniform2fv(o.selectedSize,g.selectedSize),e.uniform1f(o.minSize,g.minSize||0),e.uniform1f(o.baseSize,g.baseSize||1),e.uniform3fv(o.fog,g.fog),e.uniform4fv(o.darkInk,l.darkInk),e.uniform4fv(o.lightInk,l.lightInk),un(e,t,a.point,r,2,e.FLOAT,!1,0),un(e,t,a.row,f.rows,1,e.FLOAT,!1,1),un(e,t,a.shape,f.shapes,2,e.FLOAT,!1,1),f.rooms?un(e,t,a.room,f.rooms,1,e.FLOAT,!1,1):(e.disableVertexAttribArray(a.room),e.vertexAttrib1f(a.room,0)),e.bindBuffer(e.ARRAY_BUFFER,i[d]),s(a.uv,0),s(a.place,16);let b=p.hasDepth&&u===0;b?(e.enable(e.DEPTH_TEST),e.depthFunc(e.LEQUAL),e.depthMask(!1),e.enable(e.POLYGON_OFFSET_FILL),e.polygonOffset(0,-4)):e.disable(e.DEPTH_TEST),t.drawArraysInstancedANGLE(e.TRIANGLES,0,6,_),b&&(e.disable(e.POLYGON_OFFSET_FILL),e.depthMask(!0),e.disable(e.DEPTH_TEST)),[a.point,a.row,a.shape,a.room,a.uv,a.place].forEach(n=>dn(e,t,n)),e.activeTexture(e.TEXTURE0)},dispose(){e.deleteBuffer(r),i.forEach(t=>e.deleteBuffer(t)),e.deleteProgram(n.program)}};function s(n,r){e.enableVertexAttribArray(n),e.vertexAttribPointer(n,4,e.FLOAT,!1,32,r),t.vertexAttribDivisorANGLE(n,1)}}var oc={icon:null,size:.85,tint:null,dark:236332287,light:4294967295,minPixels:6,fullPixels:10,cell:64,maxCell:256,atlasSize:2048},sc=6,cc=200,lc={name:`icons`,attach(e,t={}){let n={...oc,...t},r=e.gl,i=ac(r,e.instancing),a=Math.min(n.atlasSize,r.getParameter(r.MAX_TEXTURE_SIZE)),o=$s(r,Vs(a)>a?Vs(a)/2:a,()=>e.requestFrame()),s={count:0,atlas:null,close:null,least:[0,0],darkInk:null,lightInk:null},c=-1,l=null,u=[],d=new Float32Array,f=new Float32Array,p=new Float32Array,m=new Set,h=!1,g=0;y(),e.onFrame(()=>{let t=e.nodeShapes();t.version!==c&&b(t);let n=o.work(sc);n.busy&&e.animate(),(n.changed||h)&&x()}),e.onCamera(()=>{g||=setTimeout(()=>{g=0,S()},cc)}),e.addLayer({order:-1,draw:e=>v(e,0),dispose(){clearTimeout(g),i.dispose(),o.dispose()}}),e.addLayer({order:-1,top:!0,draw:e=>v(e,1)});let _={update(e){Object.assign(n,e),y(),_.refresh()},refresh(){c=-1,e.requestFrame()},has:e=>!!e&&m.has(e.id),stats:()=>o.stats(),failed:()=>o.failed(),dispose(){m.clear()}};return e.provide(`icons`,_),e.requestFrame(),_;function v(e,t){i.draw(e,s,t,0),i.draw(e,s,t,1)}function y(){let e=typeof n.tint==`number`;s.least=[n.minPixels,n.fullPixels],s.darkInk=fc(e?n.tint:n.dark),s.lightInk=fc(e?n.tint:n.light)}function b(e){c=e.version,l=e;let t=e.nodes.length,r=n.icon||uc,i=new Set;u=Array(t),d=new Float32Array(t);for(let a=0;a<t;++a){let t=e.nodes[a],s=t?r(t):null,c=s?o.want(s):null;if(u[a]=c,!c)continue;i.add(c);let l=Ys(e.kinds[a],e.shapes[2*a],e.shapes[2*a+1],c.aspect,n.size);l&&(d[a]=l.height*(e.shapes[2*a+1]||e.shapes[2*a]))}o.keep(i),h=!0,S()}function x(){h=!1;let{nodes:e,shapes:t,kinds:r,colors:a}=l,c=e.length;f.length===c*8?(f.fill(0),p.fill(0)):(f=new Float32Array(c*8),p=new Float32Array(c*8)),m.clear();let d=n.tint===null||n.tint===void 0,g=n.tint===`auto`;for(let i=0;i<c;++i){let s=u[i],c=s?o.quadOf(s):null;if(!c)continue;let l=Ys(r[i],t[2*i],t[2*i+1],s.aspect,n.size);if(!l)continue;let h=i*8,_=c.close?p:f;_.set(c.uv,h),_[h+4]=l.width*c.grow[0],_[h+5]=l.height*c.grow[1],_[h+6]=l.lift,_[h+7]=d?-1:g&&dc(a[i])<.55?1:0,m.add(e[i].id)}let _=!!s.close;s.count=c,s.atlas=o.texture(),s.close=o.closeTexture(),i.update(f,c,0),(s.close||_)&&i.update(p,c,1)}function S(){if(!l||!u.length)return;let t=e.screenPositions();if(!t.sizes)return;let r=Math.min(u.length,t.onScreen.length),i=e.scene.getDrawContext().pixelRatio||1,a=e=>{if(!u[e]||!(t.sizes[e]>0))return 0;let n=t.x[e],r=t.y[e],i=t.radius[e];return n+i>=0&&n-i<=t.width&&r+i>=0&&r-i<=t.height?d[e]*2*i/t.sizes[e]:0},s=0;for(let e=0;e<r;++e)s=Math.max(s,a(e));let c=o.resolution(Gs(s,i,n.cell,n.maxCell)),f=o.cell(),p=Gs(s,i,1,n.maxCell),m=new Set;if(p>f)for(let e=0;e<r;++e){let t=a(e);t>0&&Gs(t,i,1,n.maxCell)>f&&m.add(u[e])}o.closeUp([...m],p)&&(c=!0),c&&e.requestFrame()}}};function uc(e){return e.data&&e.data.icon}function dc(e){let t=e>>>0;return(.299*(t>>>24)+.587*(t>>>16&255)+.114*(t>>>8&255))/255}function fc(e){return new Float32Array([(e>>>24&255)/255,(e>>>16&255)/255,(e>>>8&255)/255,(e&255)/255])}var pc=()=>`
  precision highp float;
  uniform mat4 modelViewProjection;
  uniform vec2 resolution;
  uniform float pass;
  // -1 when the camera shows the scene mirrored (seen from behind)
  uniform float upright;
  uniform float dimAlpha;
  uniform float pixelRatio;
  ${tr}
  ${ws()}
  // Selected, pointed or next to a selected node: not dimmed while something is selected
  float dimmed(float flags) {
    return isPointed(flags) + hasFlag(flags, 2.0) + hasFlag(flags, 16.0) < 0.5 ? dimAlpha : 1.0;
  }
`,mc=()=>`
  ${pc()}
  ${js}
  // Device pixels: pictures shorter than x are not drawn, and they are at full strength from y
  uniform vec2 least;
  uniform vec4 pointedColor;
  uniform vec4 selectedColor;
  uniform vec4 darkInk;
  uniform vec4 lightInk;
  uniform vec4 overInk;
  attribute vec2 corner; // per vertex, -0.5..0.5
  attribute vec4 place;  // row, x, y
  attribute vec2 size;
  attribute vec4 uv;
  attribute float tone;
  attribute vec2 paint;
  attribute vec2 fade;   // CSS pixels: this picture's own least, or 0 0
  varying vec2 vUv;
  varying vec4 vBox;
  varying vec4 vInk;
  varying float vOwn;

  float lightOn(vec3 fill) {
    return step(dot(fill, vec3(0.299, 0.587, 0.114)), 0.55);
  }

  void main() {
    vec3 at;
    float flags;
    vec2 xAxis;
    if (!anchorOf(place.x, at, flags, xAxis)) {
      gl_Position = NOWHERE;
      return;
    }
    vec4 center = modelViewProjection * vec4(at, 1.0);
    float pixels = max(size.x, size.y) * pixelsPerUnit(center.w);
    vec2 lowest = fade.y > 0.0 ? fade * pixelRatio : least;
    if (uv.z <= uv.x || hasFlag(flags, 128.0) != pass || center.w <= 0.0 || pixels < lowest.x) {
      gl_Position = NOWHERE;
      return;
    }
    gl_Position = modelViewProjection * vec4(markPoint(at, xAxis, place.yz + corner * size), 1.0);
    // The atlas's rows go down, the picture's go up
    vUv = vec2(mix(uv.x, uv.z, corner.x + 0.5), mix(uv.w, uv.y, corner.y + 0.5));
    vBox = uv;
    float light = mod(max(tone, 0.0), 2.0);
    if (tone >= 0.0 && tone < 1.5) {
      if (hasFlag(flags, 2.0) > 0.5 && selectedColor.a > 0.0) light = lightOn(selectedColor.rgb);
      if (isPointed(flags) > 0.5 && pointedColor.a > 0.0) light = lightOn(pointedColor.rgb);
    }
    vec4 ink = paint.x > 0.5 ? paintColor(paint) : tone > 3.5 ? overInk : mix(darkInk, lightInk, light);
    float alpha = clamp((pixels - lowest.x) / max(lowest.y - lowest.x, 1e-3), 0.0, 1.0) * dimmed(flags);
    vOwn = tone < 0.0 && paint.x < 0.5 ? 1.0 : 0.0;
    vInk = vec4(ink.rgb, mix(ink.a, 1.0, vOwn) * alpha);
  }`,hc=()=>`
  #extension GL_OES_standard_derivatives : enable
  precision highp float;
  uniform sampler2D atlas;
  varying vec2 vUv;
  varying vec4 vBox;
  varying vec4 vInk;
  varying float vOwn;
  ${nc}
  void main() {
    // (color times alpha: what is around a picture's edge is no color at all, not black)
    vec4 texel = texture2D(atlas, vUv);
    float alpha = texel.a * edgeMask(vUv, vBox);
    if (alpha <= 0.0) discard;
    gl_FragColor = vec4(mix(vInk.rgb, texel.rgb / texel.a, vOwn), alpha * vInk.a);
  }`,gc=()=>`
  ${pc()}
  ${js}
  attribute vec2 corner; // per vertex, -0.5..0.5
  attribute vec4 place;  // row, x, y, kind
  attribute vec4 size;   // width, height, radius of the corners, width of the stroke
  attribute vec4 color;
  attribute vec4 line;   // the stroke's color (paintOf()), and the CSS pixels it fades in between
  attribute vec4 cut;    // dash on, off; sweep from, to (degrees clockwise from the top)
  varying vec2 vPoint;
  varying vec4 vShape;
  varying float vKind;
  varying vec4 vColor;
  varying vec4 vStroke;
  varying vec4 vCut;
  void main() {
    vec3 at;
    float flags;
    vec2 xAxis;
    if (!anchorOf(place.x, at, flags, xAxis)) {
      gl_Position = NOWHERE;
      return;
    }
    vec4 center = modelViewProjection * vec4(at, 1.0);
    float scale = pixelsPerUnit(center.w);
    float pixels = max(size.x, size.y) * scale;
    vec2 lowest = line.w > 0.0 ? line.zw * pixelRatio : vec2(1.0, 0.0);
    if (hasFlag(flags, 128.0) != pass || center.w <= 0.0 || pixels < max(lowest.x, 1.0)) {
      gl_Position = NOWHERE;
      return;
    }
    // A pixel of room around the shape for its smoothed edge
    vec2 quad = size.xy + 2.0 / scale;
    gl_Position = modelViewProjection * vec4(markPoint(at, xAxis, place.yz + corner * quad), 1.0);
    vPoint = corner * quad;
    vShape = vec4(0.5 * size.xy, size.z, size.w);
    vKind = place.w;
    // A shape thinner than a pixel fades with its thickness: its smoothed edge alone would ink a
    // whole pixel
    float thin = min(size.x, size.y) * scale;
    float alpha = (line.w > 0.0 ? clamp((pixels - lowest.x) / max(lowest.y - lowest.x, 1e-3), 0.0, 1.0) : 1.0) * dimmed(flags) * min(1.0, thin / (0.5 + 0.5 * thin));
    vColor = vec4(color.rgb, color.a * alpha);
    vec4 stroke = size.w > 0.0 ? paintColor(line.xy) : vec4(0.0);
    vStroke = vec4(stroke.rgb, stroke.a * alpha);
    vCut = cut;
  }`,_c=()=>`
  #extension GL_OES_standard_derivatives : enable
  precision highp float;
  varying vec2 vPoint;
  varying vec4 vShape;
  varying float vKind;
  varying vec4 vColor;
  varying vec4 vStroke;
  varying vec4 vCut;
  ${s}
  ${vc}
  const float TURN = 6.2831853;
  void main() {
    vec3 shape = vShape.xyz;
    float dist = shapeDistance(vKind, vPoint, shape);
  #ifdef GL_OES_standard_derivatives
    // (a pixel, in the shape's units)
    float pixel = max(fwidth(dist), 1e-12);
  #else
    float pixel = 1e-12;
  #endif
    float inside = clamp(0.5 - dist / pixel, 0.0, 1.0);
    if (inside <= 0.0) discard;
    // The sweep: the part between two angles around the middle, smoothed across its two edges
    float sweep = 1.0;
    float spread = radians(vCut.w - vCut.z);
    if (spread < TURN - 1e-4) {
      float angle = mod(atan(vPoint.x, vPoint.y) - radians(vCut.z), TURN);
      float far = length(vPoint);
      float edge = angle <= spread ? min(angle, spread - angle) : -min(angle - spread, TURN - angle);
      sweep = clamp(0.5 + edge * far / pixel, 0.0, 1.0);
    }
    // The stroke: inside the outline, as wide as asked, in dashes that close evenly
    float band = 0.0;
    if (vShape.w > 0.0) {
      band = clamp(0.5 + (dist + vShape.w) / pixel, 0.0, 1.0);
      if (vCut.x > 0.0) {
        vec2 along = alongOutline(vKind, vPoint, shape);
        float period = vCut.x + vCut.y;
        float stretch = along.y / (max(1.0, floor(along.y / period + 0.5)) * period);
        float on = vCut.x * stretch, at = mod(along.x + 0.5 * on, period * stretch);
        band *= clamp(0.5 + min(at, on - at) / pixel, 0.0, 1.0);
      }
    }
    float stroke = vStroke.a * band;
    float fill = vColor.a * (1.0 - stroke);
    float alpha = (stroke + fill) * inside * sweep;
    if (alpha <= 0.0) discard;
    gl_FragColor = vec4((vStroke.rgb * stroke + vColor.rgb * fill) / max(stroke + fill, 1e-6), alpha);
  }`,vc=`
  vec2 alongOutline(float kind, vec2 point, vec3 shape) {
    vec2 h = shape.xy;
    vec2 p = abs(point);
    float local, quarter;
    if (kind < 2.5) {
      // A box with round corners: its top side, a corner, its right side
      float r = shape.z;
      vec2 c = max(h - r, 0.0);
      vec2 q = p - c;
      quarter = c.x + 1.5707963 * r + c.y;
      if (q.x > 0.0 && q.y > 0.0) local = c.x + r * atan(q.x, q.y);
      else if (q.x <= 0.0 && (q.y > 0.0 || h.y - p.y <= h.x - p.x)) local = p.x;
      else local = quarter - p.y;
    } else if (kind < 3.5) {
      // An ellipse: its length (Ramanujan), shared out by the angle
      quarter = 0.7853982 * (3.0 * (h.x + h.y) - sqrt((3.0 * h.x + h.y) * (h.x + 3.0 * h.y)));
      local = quarter * atan(p.x / h.x, p.y / h.y) / 1.5707963;
    } else if (kind < 4.5) {
      quarter = length(h);
      vec2 e = vec2(h.x, -h.y);
      local = quarter * clamp(dot(p - vec2(0.0, h.y), e) / dot(e, e), 0.0, 1.0);
    } else if (kind < 5.5) {
      // A hexagon: half its top side, then a slanted side
      vec2 b = vec2(0.5 * h.x, h.y), e = vec2(h.x, 0.0) - b;
      float slant = length(e);
      quarter = b.x + slant;
      bool top = toSegment(p, vec2(0.0, h.y), b) <= toSegment(p, b, vec2(h.x, 0.0));
      local = top ? min(p.x, b.x) : b.x + slant * clamp(dot(p - b, e) / dot(e, e), 0.0, 1.0);
    } else {
      // A triangle: its right half from the top, then its base; the left half mirrors it
      vec2 q = vec2(p.x, point.y), apex = vec2(0.0, h.y), e = vec2(h.x, -2.0 * h.y);
      float slant = length(e);
      float halfway = slant + h.x;
      float s = toSegment(q, apex, apex + e) <= toSegment(q, vec2(0.0, -h.y), apex + e) ?
        slant * clamp(dot(q - apex, e) / dot(e, e), 0.0, 1.0) : slant + h.x - min(p.x, h.x);
      return vec2(point.x >= 0.0 ? s : 2.0 * halfway - s, 2.0 * halfway);
    }
    float s = point.x >= 0.0 ? (point.y >= 0.0 ? local : 2.0 * quarter - local) : (point.y < 0.0 ? 2.0 * quarter + local : 4.0 * quarter - local);
    return vec2(s, 4.0 * quarter);
  }
`,yc=new Float32Array([-.5,-.5,-.5,.5,.5,.5,-.5,-.5,.5,.5,.5,-.5]);function bc(e,t){return Sc(e,t,an(e,mc(),hc(),[`corner`,`place`,`size`,`uv`,`tone`,`paint`,`fade`,...Ss],[`modelViewProjection`,`positions`,`positionsSize`,`resolution`,`pass`,`least`,`pixelRatio`,`upright`,`facing`,`dimAlpha`,`pointedColor`,`selectedColor`,`darkInk`,`lightInk`,`overInk`,`atlas`,...Cs]),15,[[`place`,4,0],[`size`,2,4],[`uv`,4,6],[`tone`,1,10],[`paint`,2,11],[`fade`,2,13]],(t,n,r,i)=>{e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,n.atlas),e.uniform1i(t.atlas,1),e.uniform2f(t.least,n.least[0]*r,n.least[1]*r),e.uniform4fv(t.pointedColor,i.pointedColor),e.uniform4fv(t.selectedColor,i.selectedColor),e.uniform4fv(t.darkInk,n.darkInk),e.uniform4fv(t.lightInk,n.lightInk),e.uniform4fv(t.overInk,n.overInk)},e=>!!e.atlas)}function xc(e,t){return Sc(e,t,an(e,gc(),_c(),[`corner`,`place`,`size`,`color`,`line`,`cut`,...Ss],[`modelViewProjection`,`positions`,`positionsSize`,`resolution`,`pass`,`pixelRatio`,`upright`,`facing`,`dimAlpha`,...Cs]),20,[[`place`,4,0],[`size`,4,4],[`color`,4,8],[`line`,4,12],[`cut`,4,16]],()=>{},()=>!0)}function Sc(e,t,n,r,i,a,o){let s=sn(e,yc),c=e.createBuffer(),l=null,u=0,d=n.attributes,f=n.uniforms;return{update(t,n,i){u=n,e.bindBuffer(e.ARRAY_BUFFER,c),e.bufferData(e.ARRAY_BUFFER,t.subarray(0,n*r),e.STATIC_DRAW),l=ks(e,l,i&&i.subarray(0,n*20))},draw(p,m,h,g=0,_=u-g){if(!(_>0)||!o(m))return;let{positions:v,mvp:y,drawContext:b,style:x}=p;e.useProgram(n.program),e.uniformMatrix4fv(f.modelViewProjection,!1,y),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,v.texture),e.uniform1i(f.positions,0),e.uniform2f(f.positionsSize,v.width,v.rows),e.uniform2f(f.resolution,b.width,b.height),e.uniform1f(f.pass,h),e.uniform1f(f.upright,ir(y,v.hasDepth)),e.uniform1f(f.facing,+!!v.hasDepth),e.uniform1f(f.dimAlpha,x.dimAlpha),e.uniform1f(f.pixelRatio,b.pixelRatio||1),a(f,m,b.pixelRatio||1,x),Es(e,t,n,p,l,g),e.bindBuffer(e.ARRAY_BUFFER,s),e.enableVertexAttribArray(d.corner),e.vertexAttribPointer(d.corner,2,e.FLOAT,!1,0,0),t.vertexAttribDivisorANGLE(d.corner,0),e.bindBuffer(e.ARRAY_BUFFER,c);for(let[n,a,o]of i)e.enableVertexAttribArray(d[n]),e.vertexAttribPointer(d[n],a,e.FLOAT,!1,r*4,(g*r+o)*4),t.vertexAttribDivisorANGLE(d[n],1);e.disable(e.DEPTH_TEST),t.drawArraysInstancedANGLE(e.TRIANGLES,0,6,_);for(let n of[`corner`,...i.map(e=>e[0])])t.vertexAttribDivisorANGLE(d[n],0),e.disableVertexAttribArray(d[n]);Ds(e,t,n,l),e.activeTexture(e.TEXTURE0)},dispose(){e.deleteBuffer(s),e.deleteBuffer(c),l&&e.deleteBuffer(l),e.deleteProgram(n.program)}}}var Cc=1.2,wc=.25,Tc=[`x`,`y`],Ec=[`auto`,`dark`,`light`],Dc=0,Oc=null;function kc(t=`disc`,n){let r=ll(`shape()`,n,[`size`,`color`,`stroke`,`sweep`,`corner`,`end`,`layer`,`minPixels`,`fadeWith`,`name`]);if(e.indexOf(t)<0)throw Error(`Unknown shape ${t}. Expected one of ${e.join(`, `)}`);let i=tl(`shape`,r.name||t,r);if(i.kind=t,i.color=r.color===void 0?null:fl(r.color,i.name),i.corner=null,r.corner!==void 0){if(t!==`box`&&t!==`rect`)throw Error(`${i.name}: only a box (or a rect) takes a corner; a ${t}'s outline is its own`);i.corner=dl(r.corner,`${i.name}'s corner`),i.kind=`box`}if(i.stroke=r.stroke===void 0||r.stroke===null?null:Ac(r.stroke,i.name),i.sweep=null,r.sweep!==void 0&&r.sweep!==null){let e=r.sweep;if(!Array.isArray(e)||e.length!==2||!e.every(Number.isFinite)||e[1]<e[0])throw Error(`${i.name}: sweep is [from, to], degrees clockwise from the top with to not below from, not ${e}`);i.sweep=e.slice()}if(r.end!==void 0&&r.end!==null&&(typeof r.end!=`string`||!r.end))throw Error(`${i.name}: end is the name links know this shape by, a string, not ${r.end}`);return i.end=r.end||null,r.size!==void 0&&hl(i,r.size),i}function Ac(e,t){let n=ll(`${t}'s stroke`,e,[`width`,`color`,`dash`]);if(n.width===void 0)throw Error(`${t}'s stroke needs a width, in scene units`);let r=dl(n.width,`${t}'s stroke width`),i=null;if(n.dash!==void 0&&n.dash!==null){if(i=n.dash,!Array.isArray(i)||i.length!==2||!i.every(e=>Number.isFinite(e)&&e>=0)||!(i[0]>0))throw Error(`${t}'s stroke dash is [on, off] in scene units, on above 0, not ${i}`);i=i.slice()}return{width:r,color:n.color===void 0?null:fl(n.color,`${t}'s stroke`),dash:i}}var jc=[`size`,`font`,`weight`,`color`,`ink`,`halo`,`layer`,`minPixels`,`fadeWith`,`name`];function Mc(e,t){let n=ll(`text()`,t,jc),r=e==null?``:String(e),i=tl(`text`,n.name||`text "${r.length>24?r.slice(0,23)+`…`:r}"`,n);if(i.string=r,i.color=ul(n,`ink`,i),i.ink=n.ink===void 0?`auto`:n.ink,n.halo!==void 0&&typeof n.halo!=`boolean`)throw Error(`${i.name}: halo is true or false, not ${n.halo}`);i.halo=n.halo!==!1;let{size:a,...o}=Pc(r,n,i.name);return Object.assign(i,o),i.sides=a,i}function Nc(e,t){let n=ll(`textSize()`,t,jc);return Pc(e==null?``:String(e),n,`textSize()`).size}function Pc(e,t,n){let r=t.size===void 0?1:t.size;if(!(r>0&&r<1/0))throw Error(`${n}: the size of a text is its font size, a finite number above 0`);let i=t.font||`system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`,a=t.weight||500,o=ls(i,a),s=0;for(let t of os(e))s+=o.advance(t);return{em:r,font:i,weight:a,size:[s*r,e?Cc*r:0],baseline:e?-.5*o.capHeight*r:0}}function Fc(e,t){let n=ll(`picture()`,t,[`size`,`color`,`tint`,`layer`,`minPixels`,`fadeWith`,`name`]),r=tl(`picture`,n.name||`picture`,n);return r.source=e,r.color=ul(n,`tint`,r),r.tint=n.tint===void 0?null:n.tint,hl(r,n.size===void 0?1:n.size),r}function Ic(...e){let t=e.flat();t.forEach((e,t)=>nl(e,`group()'s mark ${t+1}`)),t.length||(t=[tl(`space`,`nothing`)]),t[0].type===`space`&&(t[0].sides=[0,0]);let n=tl(`group`,`group(${t.map(e=>e.name).join(`, `)})`);return n.members=t,gl({name:n.name,marks:[n,...t],run:()=>!0}),n}function Lc(e,t,n=0){if(nl(e,`around()'s shape`),e.type!==`shape`)throw Error(`around() puts a shape around marks, and ${e.name} is a ${e.type}`);let r=Array.isArray(t)?Ic(...t):nl(t,`around()'s content`),i=Array.isArray(n)?n:[n,n];if(i.length!==2)throw Error(`around(${e.name}): pad is a number or [across, up and down]`);i=i.map(t=>dl(t,`around(${e.name})'s pad`));let a={name:`around(${e.name}, ${r.name})`,marks:[e,r],outline:e,content:r};if(e.sizedBy)throw Error(`${e.name}'s size is set by ${e.sizedBy.name} and by ${a.name}`);e.sizedBy=a;let o=e.sides||[0,0];return e.sides=null,vl(r,0,a),vl(r,1,a),a.run=()=>{let t=[Sl(r,0),Sl(r,1)];if(!t[0]||!t[1])return!1;let n=[0,1].map(e=>Math.max(o[e],t[e][1]-t[e][0]+2*i[e]));e.kind===`disc`&&(n[0]=n[1]=Math.max(n[0],n[1])),e.sides=n;for(let n=0;n<2;++n)yl(r,n,e,-(t[n][0]+t[n][1])/2,a);return!0},gl(a),e}function Rc(e,t,n){let r=ll(`stack()`,n,[`gap`,`align`]),i=e===`right`||e===`left`?0:e===`up`||e===`down`?1:-1;if(i<0)throw Error(`A stack goes down, up, right or left, not ${e}`);if(!Array.isArray(t))throw Error(`stack(${e}) takes a list of marks`);let a=t.flat();a.forEach((e,t)=>nl(e,`stack()'s mark ${t+1}`));let o=e===`right`||e===`up`?1:-1,s=r.gap===void 0?0:dl(r.gap,`the gap of a stack`,!0),c=r.align||`center`;if([`center`,`start`,`end`,`baseline`].indexOf(c)<0)throw Error(`A stack aligns its marks at their center, start, end or (in a row) baseline, not ${c}`);if(c===`baseline`&&i!==0)throw Error(`A stack ${e} has no baseline to align on: only a row (right or left) does`);let l=1-i;if(a.length>1){let t={name:`stack(${e}: ${a.map(e=>e.name).join(`, `)})`,marks:a};for(let e=1;e<a.length;++e)vl(a[e],0,t),vl(a[e],1,t);t.run=()=>{let e=a.map(e=>[Sl(e,0),Sl(e,1)]);if(e.some(e=>!e[0]||!e[1]))return!1;for(let n=1;n<a.length;++n){let r=e[n-1],u=e[n],d=_l(a[n-1]),f=o>0?r[i][1]+s-u[i][0]:r[i][0]-s-u[i][1];yl(a[n],i,d,f,t);let p=c===`baseline`?Cl(a[n-1])-Cl(a[n]):Tl(r[l],u[l],c,l);yl(a[n],l,d,p,t)}return!0},gl(t)}return Ic(...a)}function zc(e,t,n=`center`,r){let i=ll(`pin()`,r,[`gap`,`anchor`,`offset`,`axis`]);nl(e,`pin()'s mark`),nl(t,`pin()'s target`);let a=Ol(n),o=i.anchor===void 0?a.baseline?`baseline`:null:i.anchor===`baseline`?`baseline`:Dl(i.anchor,`pin()'s anchor`),s=[0,0];if(i.offset!==void 0){if(!Array.isArray(i.offset)||i.offset.length!==2)throw Error(`pin()'s offset is [dx, dy], not ${i.offset}`);s=i.offset.map(e=>dl(e,`pin()'s offset`,!0))}let c=i.gap===void 0?0:dl(i.gap,`pin()'s gap`,!0),l=i.axis===void 0?[0,1]:i.axis===`x`?[0]:i.axis===`y`?[1]:null;if(!l)throw Error(`pin() places a mark on both axes, or on the one its axis names: 'x' or 'y', not ${i.axis}`);let u=o||(a.inside?a.side:a.corner||a.point?[0,0]:[-a.side[0],-a.side[1]]),d=u===`baseline`?[0,0]:u,f={name:`pin(${e.name}, ${t.name}, ${a.name}${l.length<2?`, `+Tc[l[0]]:``})`,marks:[e,t]};return l.forEach(t=>vl(e,t,f)),f.run=()=>{let n=[Sl(e,0),Sl(e,1)],r=[Sl(t,0),Sl(t,1)];if(!r[0]||!r[1]||l.some(e=>!n[e]))return!1;let i=_l(t),o=a.corner&&!a.inside?kl(t,r,a):null;for(let p of l){let[l,m]=r[p],[h,g]=n[p],_=a.side[p],v=o?o[p]:a.baseline&&p===1?Cl(t):(l+m)/2+_*(m-l)/2,y=a.point?0:(a.inside?-_:_)*c,b=u===`baseline`&&p===1?Cl(e):(h+g)/2+d[p]*(g-h)/2;yl(e,p,i,v+y+s[p]-b,f)}return!0},gl(f),e}var Bc=Object.freeze({port:{kind:`disc`,size:[1,1],color:null,radius:0,stroke:null},room:[-.5,-.5,.5,.5],marks:[],ends:{},framed:0}),Vc=new WeakSet;function Hc(e){Vc.has(e)||(Vc.add(e),console.error(e))}function Uc(e){if(typeof e!=`function`)throw Error(`nodeMarks() needs a function look(node) that returns the port`);let t=new Map,n=n=>{let r=t.get(n.id);if(r&&r.error)throw r.error;if(r)return r;let i=Oc,a=Oc={marks:[]};try{let{result:t,marks:i}=Jc(e(n)),o=a.marks.filter(e=>!e.members&&e.type!==`space`&&!i.has(e));if(o.length)throw Error(`${o.map(e=>e.name).join(`, `)} ${o.length>1?`were`:`was`} made but not tied to the port: place ${o.length>1?`them`:`it`} against a mark of the node (pin, stack, around), or don't make ${o.length>1?`them`:`it`}`);r=t}catch(e){let r=Error(`Node ${n.id}: ${e.message}`,{cause:e});throw t.set(n.id,{error:r}),r}finally{Oc=i}return t.set(n.id,r),r},r=e=>{try{return n(e)}catch(e){return Hc(e),Bc}};return{look:e,of:n,size:e=>r(e).port.size,shape:e=>r(e).port.kind===`disc`?`pill`:r(e).port.kind,color:e=>{let t=r(e).port.color;return t===null?void 0:t===0?4294967040:t},corner:e=>{let t=r(e).port,n=Math.min(t.size[0],t.size[1]);return t.kind===`box`&&n>0?t.radius/n:wc},room:e=>r(e).room,end(e,t){let n=r(e);if(n===Bc)return[];let i=n.ends[t];if(i)return i;let a=Object.keys(n.ends);throw Error(`Node ${e.id} has no end ${t}. ${a.length?`Its ends: ${a.join(`, `)}`:`None of its shapes has an end name (shape(kind, {end: name}))`}`)},refresh(e){e?t.delete(e.id):t.clear()}}}var Wc=[!1,!0,`readable`],Gc=[`left`,`up`];function Kc(e){if(typeof e!=`function`)throw Error(`linkMarks() needs a function look(link) that gives the marks on the link: a mark, {mark, at, offset, turn}, or a list of them`);let t=new Map;return{look:e,of:n=>{let r=t.get(n);if(r&&r.error)throw r.error;if(r)return r;let i=Oc,a=Oc={marks:[]},o=new Set;try{let t=e(n),i=t==null?[]:Array.isArray(t)?t:[t];r=i.map((e,t)=>{let n=qc(e,i.length>1?`The link look's item ${t+1}`:`What the link look gave`),{result:r,marks:a}=Jc(n.mark,!0);return a.forEach(e=>o.add(e)),{at:n.at,offset:n.offset,turn:n.turn,clear:n.clear,side:n.side,straight:n.straight,marks:r.marks,room:r.room}});let s=a.marks.filter(e=>!e.members&&e.type!==`space`&&!o.has(e));if(s.length)throw Error(`${s.map(e=>e.name).join(`, `)} ${s.length>1?`were`:`was`} made but not given: give the link look's mark, or place ${s.length>1?`them`:`it`} against it`)}catch(e){let r=Error(`Link ${n.fromId} → ${n.toId}: ${e.message}`,{cause:e});throw t.set(n,{error:r}),r}finally{Oc=i}return t.set(n,r),r},refresh(e){e?t.delete(e):t.clear()}}}function qc(e,t){if(e&&e.type&&e.relations)return{mark:e,at:.5,offset:[0,0],turn:!1,clear:!1,side:`left`,straight:!1};if(!e||typeof e!=`object`||Array.isArray(e))throw Error(`${t} is ${rl(e)}: a mark, or {mark, at, offset, turn, clear, side, straight}`);let n=ll(t,e,[`mark`,`at`,`offset`,`turn`,`clear`,`side`,`straight`]);nl(n.mark,`${t}'s mark`);let r=n.at===void 0?.5:n.at;if(typeof r!=`number`||!(r>=0&&r<=1))throw Error(`${t}: at is a share of the link, from 0 (its from node) to 1 (its to node), not ${rl(n.at)}`);let i=n.offset===void 0?[0,0]:n.offset;if(!Array.isArray(i)||i.length!==2||!i.every(Number.isFinite))throw Error(`${t}: offset is [along, across], scene units, not ${rl(n.offset)}`);let a=n.turn!==void 0&&n.turn;if(Wc.indexOf(a)<0)throw Error(`${t}: turn is false, true or 'readable', not ${rl(n.turn)}`);let o=n.clear!==void 0&&n.clear;if(typeof o!=`boolean`)throw Error(`${t}: clear is true (the offset is a gap from the mark's edge) or false (from its middle), not ${rl(n.clear)}`);let s=n.side===void 0?`left`:n.side;if(Gc.indexOf(s)<0)throw Error(`${t}: side is 'left' (of the way the link runs) or 'up', where the offset's across goes, not ${rl(n.side)}`);let c=n.straight!==void 0&&n.straight;if(typeof c!=`boolean`)throw Error(`${t}: straight is true (on the straight line between the link's nodes) or false (on its path), not ${rl(n.straight)}`);return{mark:n.mark,at:r,offset:i.slice(),turn:a,clear:o,side:s,straight:c}}function Jc(e,t){if(nl(e,t?`What the link look gave`:`What look() returned`),!t){if(e.type!==`shape`)throw Error(`A node's port is the shape its links end at, and ${e.name} is a ${e.type}`);if(e.sweep)throw Error(`${e.name} is the port, which the view draws whole: sweep is for the other shapes`);if(e.minPixels)throw Error(`${e.name} is the port, which the view draws at any size: minPixels is for the other marks`)}let{marks:n,leaves:r,relations:i}=Al(e),a=r.find(e=>!e.sides&&!e.sizedBy);if(a)throw Error(`${a.name} has no size: give it one, or put it around() something`);let o=i.filter(e=>!e.done);for(;o.length;){let e=o.filter(e=>!(e.done=e.run()));if(e.length===o.length)throw Error(`These relations wait for each other, or for a shape that nothing sizes: ${e.map(e=>e.name).join(`; `)}`);o=e}let s=e.members?Xc(r.filter(e=>e.type!==`space`)):[bl(e,0),bl(e,1)],c=[1/0,1/0,-1/0,-1/0],l=[],u=[],d=0,f=Object.create(null);for(let n of Qc(r,i)){let r=bl(n,0)-s[0],i=bl(n,1)-s[1],[a,o]=n.sides;if(c[0]=Math.min(c[0],r-a/2),c[1]=Math.min(c[1],i-o/2),c[2]=Math.max(c[2],r+a/2),c[3]=Math.max(c[3],i+o/2),n.end){if(t)throw Error(`${n.name} is on a link: an end name is for the shapes of a node, where links end`);(f[n.end]||(f[n.end]=[])).push({name:n.name,x:r,y:i,width:a,height:o,kind:n.kind,radius:el(n)})}if(n===e&&!t){d=l.length;continue}let p={type:n.type,name:n.name,x:r,y:i,width:a,height:o,minPixels:n.minPixels,fadeWith:ol(n)};n.type===`shape`?Object.assign(p,{kind:n.kind,color:n.color,radius:el(n),stroke:n.stroke,sweep:n.sweep}):n.type===`text`?Object.assign(p,{string:n.string,em:n.em,font:n.font,weight:n.weight,color:n.color,ink:n.ink,halo:n.halo,baseline:i+n.baseline}):Object.assign(p,{source:n.source,color:n.color,tint:n.tint}),l.push(p),u.push(n.layer)}let p=d;if(e.stroke&&!t){let t=d;for(;t<l.length&&u[t]===e.layer;)++t;let n=l.slice(d,t).filter(t=>Zc(t,e)),r=l.slice(d,t).filter(e=>n.indexOf(e)<0);l.splice(d,t-d,...n,...r),p=d+n.length}if(t)return{result:{marks:l,room:c},marks:n};for(let t in f)f[t].forEach(t=>{t.facing=Yc(t.x,t.y,e.sides[0]/2,e.sides[1]/2)});return{result:{port:{kind:e.kind,size:e.sides.slice(),color:e.color,radius:el(e),stroke:e.stroke},marks:l,under:d,framed:p,room:c,ends:f},marks:n}}function Yc(e,t,n,r){let i=Math.sign(e),a=Math.sign(t);return!i&&!a?[0,0]:!a||i&&n-Math.abs(e)<=r-Math.abs(t)?[i,0]:[0,a]}function Xc(e){let t=[1/0,1/0,-1/0,-1/0];for(let n of e){let e=bl(n,0),r=bl(n,1);t[0]=Math.min(t[0],e-n.sides[0]/2),t[1]=Math.min(t[1],r-n.sides[1]/2),t[2]=Math.max(t[2],e+n.sides[0]/2),t[3]=Math.max(t[3],r+n.sides[1]/2)}return e.length?[(t[0]+t[2])/2,(t[1]+t[3])/2]:[0,0]}function Zc(e,t){let n=t.sides[0]/2,i=t.sides[1]/2,a=1e-6*Math.max(n,i);if(Math.abs(e.x)+e.width/2>n+a||Math.abs(e.y)+e.height/2>i+a)return!1;let o=f(t.kind===`disc`?`pill`:t.kind,!0);return r(o,e.x,e.y,n,i,el(t))<-.001*Math.max(n,i)}function Qc(e,t){let n=e.filter(e=>e.type!==`space`).sort((e,t)=>e.layer-t.layer||e.order-t.order),r=t.filter(e=>e.outline);for(let e=0;e<=n.length;++e){let e=!1;for(let t of r){let r=n.indexOf(t.outline),i=t.outline.layer,a=Math.min(...$c(t.content).filter(e=>e.layer===i).map(e=>n.indexOf(e)).filter(e=>e>=0));r>a&&(n.splice(r,1),n.splice(a,0,t.outline),e=!0)}if(!e)break}return n}function $c(e){return e.members?e.members.flatMap($c):[e]}function el(e){let t=Math.min(e.sides[0],e.sides[1]);return e.kind===`disc`||e.kind===`pill`?t/2:e.kind===`box`?Math.min(e.corner===null?wc*t:e.corner,t/2):0}function tl(e,t,n={}){let r=Object.create(il);return Object.assign(r,{type:e,name:t,order:Dc++,layer:n.layer===void 0?0:dl(n.layer,`${t}'s layer`,!0),minPixels:n.minPixels===void 0?null:cl(n.minPixels,t),fadeWith:n.fadeWith===void 0?null:al(n,t),sides:null,sizedBy:null,at:[{by:null,base:null,offset:void 0},{by:null,base:null,offset:void 0}],relations:[],members:null,look:Oc}),Oc&&Oc.marks.push(r),r}function nl(e,t=`A mark`){if(!e||typeof e!=`object`||!e.at||!e.relations)throw Error(`${t} is ${rl(e)}, not a mark: what shape(), text(), picture(), group() or stack() make`);if(Oc&&e.look!==Oc)throw Error(`${e.name} was made outside the look() that lays it out, and a mark belongs to one node or link: make every mark inside its look()`);return e}function rl(e){return e==null?String(e):Array.isArray(e)?`a list of ${e.length}`:typeof e==`object`?`an object`:`${typeof e} ${String(e).slice(0,24)}`}var il={get size(){if(this.sides)return this.sides.slice();throw this.members?Error(`${this.name} is a group: its size is the box around its marks, known when the node is laid out. Place against it with a relation instead`):Error(`${this.name} is sized by ${this.sizedBy?this.sizedBy.name:`a relation`}, which runs when the node is laid out: measure its content with textSize(), or place against it with a relation`)}};function al(e,t){let n=nl(e.fadeWith,`${t}'s fadeWith`);if([`text`,`shape`,`picture`].indexOf(n.type)<0)throw Error(`${t}'s fadeWith is ${n.name}, a ${n.type}: a mark fades with a text, a shape or a picture`);if(e.minPixels!==void 0)throw Error(`${t} has minPixels and fadeWith: it fades at its own size or with another mark, not both`);return n}function ol(e){if(!e.fadeWith)return null;let t=e=>e.type===`text`?e.em:Math.max(...e.size),n=1,r=e;for(;r.fadeWith;)n*=t(r)/t(r.fadeWith),r=r.fadeWith;return{type:r.type,minPixels:r.minPixels,scale:n}}function sl(e){let t=[],n=0;for(let r of e)for(let e of r.marks)e.type===`text`&&e.minPixels===null&&e.string&&e.em>0&&(t.push(e),n+=e.string.length);t.sort((e,t)=>t.em-e.em);let r=0;for(let e of t)if(r+=e.string.length,2*r>=n)return e.em;return 0}function cl(e,t){let n=Array.isArray(e)?e:[e,1.4*e];if(n.length!==2||!n.every(e=>Number.isFinite(e)&&e>=0)||n[1]<n[0])throw Error(`${t}: minPixels is a number of CSS pixels (or [from, full]), not ${e}`);return n.slice()}function ll(e,t,n){if(t==null)return{};if(typeof t!=`object`||Array.isArray(t))throw Error(`${e} takes its options as an object, not ${t}`);for(let r of Object.keys(t))if(n.indexOf(r)<0)throw Error(`${e} has no option ${r}. Its options: ${n.join(`, `)}`);return t}function ul(e,t,n){if(e[t]!==void 0&&e[t]!==null&&Ec.indexOf(e[t])<0)throw Error(`${n.name}: ${t} is ${Ec.join(`, `)}${t===`tint`?` or null`:``}, not ${e[t]}. For a color of your own, give color`);if(e.color===void 0)return null;if(e[t]!==void 0)throw Error(`${n.name}: give a color or ${t===`ink`?`an ink`:`a tint`}, not both`);return fl(e.color,n.name)}function dl(e,t,n){if(typeof e!=`number`||!Number.isFinite(e)||!n&&e<0)throw Error(`${t} is a finite number${n?``:` not below 0`}, not ${e}`);return e}function fl(e,t=`color`){if(typeof e==`number`){if(Number.isInteger(e)&&e>=0&&e<=4294967295)return e>>>0}else if(typeof e==`string`){let n=e.trim(),r=/^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.exec(n);if(r){let e=r[1].length<=4?r[1].split(``).map(e=>e+e).join(``):r[1];return parseInt(e.length===6?e+`ff`:e,16)>>>0}let i=/^rgba?\(\s*([\d.]+)\s*[,\s]\s*([\d.]+)\s*[,\s]\s*([\d.]+)\s*(?:[,/]\s*([\d.]+)(%?)\s*)?\)$/i.exec(n);if(i){let e=i[4]===void 0?1:Number(i[4])/(i[5]?100:1),t=[i[1],i[2],i[3]].map(Number).concat(e*255).map(e=>Math.round(Math.min(Math.max(e,0),255)));return(t[0]<<24|t[1]<<16|t[2]<<8|t[3])>>>0}let a=ml(n);if(a!==null)return fl(a,t)}throw Error(`${t}: ${e} is not a color. Give 0xRRGGBBAA or a CSS color, such as '#e42313'`)}var pl=null;function ml(e){if(typeof document>`u`)return null;pl||=document.createElement(`canvas`).getContext(`2d`),pl.fillStyle=`#000001`,pl.fillStyle=e;let t=pl.fillStyle;return t===`#000001`?null:t}function hl(e,t){let n=Array.isArray(t)?t:[t,t];if(n.length!==2||!n.every(e=>e>=0&&e<1/0))throw Error(`The size of ${e.name} is a number or [width, height], finite and not negative`);e.sides=n.slice()}function gl(e){e.done=!1,e.marks.forEach(t=>t.relations.push(e))}function _l(e){for(;e.members;)e=e.members[0];return e}function vl(e,t,n){let r=_l(e),i=r.at[t];if(i.by&&i.by!==n){let a=r===e?e.name:`${e.name} (by ${r.name})`;throw i.by.name===n.name?Error(`${a}: its ${Tc[t]} is set by two relations, both ${n.name}, and one relation sets it. (Give the marks names to tell such relations apart)`):Error(`${a}: its ${Tc[t]} is set by ${i.by.name} and by ${n.name}`)}i.by=n}function yl(e,t,n,r,i){let a=_l(e);for(let e=n;e;e=e.at[t].by?e.at[t].base:null)if(e===a)throw Error(`${i.name} places ${a.name} against a mark that is placed against it`);a.at[t].base=n,a.at[t].offset=r}function bl(e,t){let n=0;for(let r=e;r.at[t].by;r=r.at[t].base)n+=r.at[t].offset;return n}function xl(e,t,n){let r=e=>{let t=new Map,r=0,i=e;for(;;){t.set(i,r);let e=i.at[n];if(!e.by)return{steps:t,complete:!0};if(e.offset===void 0)return{steps:t,complete:!1};r+=e.offset,i=e.base}},i=r(e),a=r(t);for(let[e,t]of i.steps)if(a.steps.has(e))return t-a.steps.get(e);if(i.complete&&a.complete){let e=e=>Array.from(e.values()).pop();return e(i.steps)-e(a.steps)}}function Sl(e,t){if(!e.members)return e.sides?[-e.sides[t]/2,e.sides[t]/2]:void 0;let n=_l(e),r=1/0,i=-1/0;for(let a of e.members){let e=Sl(a,t),o=xl(_l(a),n,t);if(!e||o===void 0)return;r=Math.min(r,o+e[0]),i=Math.max(i,o+e[1])}return[r,i]}function Cl(e){let t=wl(e);return t?t.baseline+(t===e?0:xl(t,_l(e),1)):Sl(e,1)[0]}function wl(e){if(e.type===`text`&&e.string)return e;if(!e.members)return null;for(let t of e.members){let e=wl(t);if(e)return e}return null}function Tl(e,t,n,r){if(n===`center`)return(e[0]+e[1])/2-(t[0]+t[1])/2;let i=r===1,a=i?e[1]-t[1]:e[0]-t[0],o=i?e[0]-t[0]:e[1]-t[1];return n===`start`?a:o}var El={center:[0,0],top:[0,1],bottom:[0,-1],left:[-1,0],right:[1,0],"top-left":[-1,1],"top-right":[1,1],"bottom-left":[-1,-1],"bottom-right":[1,-1]};function Dl(e,t){if(Array.isArray(e)){if(e.length!==2||!e.every(Number.isFinite))throw Error(`${t}: a point of a box is [x, y], shares of its width and height`);return[2*e[0]-1,2*e[1]-1]}let n=El[e];if(!n)throw Error(`${t} is center, a side (top, bottom, left, right), a corner (top-left...), baseline or [x, y], not ${e}`);return n}function Ol(e){if(Array.isArray(e))return{side:Dl(e,`pin()`),inside:!1,corner:!1,point:!0,name:`[${e.join(`, `)}]`};if(e===`baseline`)return{side:[0,0],inside:!1,corner:!1,point:!0,baseline:!0,name:e};let t=typeof e==`string`&&e.indexOf(`inside-`)===0,n=t?e.slice(7):e,r=El[n];if(!r||t&&n===`center`)throw Error(`pin() puts a mark at the center, a side (top, bottom, left, right), a corner (top-left...), inside- one of them, the baseline, or [x, y], not ${e}`);return{side:r,inside:t,corner:r[0]!==0&&r[1]!==0,point:!1,name:e}}function kl(e,n,r){let i=(n[0][0]+n[0][1])/2,a=(n[1][0]+n[1][1])/2,o=(n[0][1]-n[0][0])/2,s=(n[1][1]-n[1][0])/2,[c,l]=r.side;if(e.type!==`shape`)return[i+c*o,a+l*s];let u=f(e.kind===`disc`?`pill`:e.kind,!0),d=t(u,c*o,l*s,o,s,el(e)),p=Math.hypot(o,s);return[i+c*o*d/p,a+l*s*d/p]}function Al(e){let t=new Set([e]),n=new Set,r=[e];for(;r.length;){let e=r.pop();e.members&&e.members.forEach(e=>{t.has(e)||(t.add(e),r.push(e))});for(let i of e.relations){n.add(i);for(let e of i.marks)t.has(e)||(t.add(e),r.push(e))}}return{marks:t,leaves:Array.from(t).filter(e=>!e.members),relations:Array.from(n)}}var jl={marks:null,links:null,background:null,halo:null,dark:236332287,light:4294967295,minPixels:5,fullPixels:7,pictureMinPixels:6,pictureFullPixels:10,cell:64,maxCell:256,atlasSize:2048},Ml=6,Nl=200,Pl={shape:0,picture:1,text:2},Fl=new Float32Array(20);Fl[0]=-1;var Il={name:`marks`,attach(e,t={}){let n={...jl,...t};Ll(n.marks),Rl(n.links),k();let r=e.gl,i=xc(r,e.instancing),a=bc(r,e.instancing),o=Math.min(n.atlasSize,r.getParameter(r.MAX_TEXTURE_SIZE)),s=$s(r,Vs(o)>o?Vs(o)/2:o,()=>e.requestFrame()),c=new Map,l={atlas:null,least:[0,0],darkInk:null,lightInk:null,overInk:null},u=0,d=e.view.getNodeColor(),p=-1,m=null,h=[],g=[],_=new Float32Array,v=null,y=[],b=0,x=0,S=new Map,C=!1,w=0,T={x:0,y:0},E={nodes:0,shapes:0,texts:0,glyphs:0,pictures:0,layers:0,ms:0};O(),M(),e.onFrame(()=>{let t=e.nodeShapes(),r=n.links?e.linkShapes():null;t.version+`:`+(r?r.version:-1)!==p&&N(t,r);let i=s.work(Ml);i.busy&&e.animate(),(i.changed||C)&&z()}),e.onCamera(()=>{w||=setTimeout(()=>{w=0,B()},Nl)}),e.on(`theme`,()=>{M(),p=-1,e.requestFrame()}),e.addLayer({order:-1,under:!0,draw:e=>{c.forEach(e=>e.atlas.upload()),j(e,0,b,0)},dispose(){clearTimeout(w),i.dispose(),a.dispose(),s.dispose(),c.forEach(e=>{e.program.dispose(),e.atlas.dispose()})}}),e.addLayer({order:-1,draw:e=>j(e,b,y.length,0)}),e.addLayer({order:-1,under:!0,top:!0,draw:e=>{j(e,0,b,1),j(e,x,y.length,1)}}),e.addLayer({order:-1,top:!0,draw:e=>j(e,b,x,1)});let D={update(t){Object.assign(n,t),t.links!==void 0&&(Rl(n.links),p=-1),t.marks?(O(),D.refresh()):(t.links&&k(),M(),p=-1,e.requestFrame())},refresh(){n.marks.refresh(),n.links&&n.links.refresh(),k(),p=-1,e.view.setDrawing({nodeSize:n.marks.size}),e.requestFrame()},has:e=>!!e&&S.has(e.id),reads:(e,t)=>!!e&&S.has(e.id)&&S.get(e.id).em*t>=n.fullPixels,nameAt(e){let t=e&&S.get(e.id);return t&&t.em>0?{x:t.x,y:t.y,t:t.t,width:t.width,height:t.height}:null},at:(e,t)=>H(e,t),readableScale(){let t=[];e.graph.forEachNode(e=>{let r=n.marks.of(e);r.error||t.push(r)});let r=sl(t);return r>0?n.fullPixels/r:0},stats:()=>({...E,atlas:s.stats()}),dispose(){let e=S.size;S.clear(),e&&U()}};return e.provide(`names`,D),e.provide(`markTargets`,{at:(e,t)=>H(e,t)}),e.provide(`nodeReach`,()=>T),e.provide(`nodeEnd`,(e,t)=>n.marks.end(e,t)),e.requestFrame(),D;function O(){let t=Ll(n.marks);e.view.setDrawing({nodeSize:t.size,nodeShape:t.shape,nodeCorner:t.corner});let r=typeof d==`function`?d:()=>d;e.view.setNodeColor(e=>{let n=t.color(e);return n===void 0?r(e):n})}function k(){e.graph.forEachNode(e=>{n.marks.of(e)}),n.links&&e.graph.forEachLink(e=>{n.links.of(e)})}function A(e,t){try{return e.of(t)}catch(e){return Hc(e),null}}function j(e,t,n,r){for(let o=t;o<n;++o){let t=y[o];i.draw(e,null,r,t.shapes[0],t.shapes[1]),a.draw(e,l,r,t.pictures[0],t.pictures[1]),c.forEach((n,i)=>{let a=t.glyphs.get(i);a&&n.program.draw(e,n.look,r,a[0],a[1])})}}function M(){let t=Oa(e.view.getTheme()),r=n.background===null||n.background===void 0?null:fl(n.background,`markNodes' background`);u=((r===null?t.labelHalo:r)>>>8)*256+255>>>0;let i=n.halo===!1?0:n.halo!==null&&n.halo!==void 0?fl(n.halo,`markNodes' halo`):r===null?t.labelHalo:(r&4294967040|230)>>>0,a={least:[n.minPixels,n.fullPixels],darkInk:ql(n.dark),lightInk:ql(n.light),overInk:ql(t.text),overHalo:ql(i)};c.forEach(e=>Object.assign(e.look,a)),Object.assign(l,a,{least:[n.pictureMinPixels,n.pictureFullPixels]})}function N(e,t){let r=performance.now();p=e.version+`:`+(t?t.version:-1),m=e;let a=e.nodes.length,o=S.size;S.clear(),h=Array(a);let l=[[],[],[]],u=0,d=0;for(let t=0;t<a;++t){let r=e.nodes[t];if(!r)continue;let i=A(n.marks,r);if(h[t]=i,!i)continue;let[a,o,c,f]=i.room;u=Math.max(u,-a,c),d=Math.max(d,-o,f);let p=i.port.stroke?i.marks.slice(0,i.framed).concat(Bl(i.port),i.marks.slice(i.framed)):i.marks,m=zl(i,p),g=[0,0],_=[-1,-1];p.forEach((n,a)=>{let o=a<i.under?0:1,c=Pl[n.type];c<_[o]&&(g[o]+=1),_[o]=c;let u=l[o];for(;u.length<=g[o];)u.push({shapes:[],pictures:[],texts:new Map});let d=u[g[o]];if(n.type===`shape`)n.width>0&&n.height>0&&d.shapes.push({row:t,mark:n,color:e.colors[t]});else if(n.type===`text`){if(!n.string)return;let o=n.weight+` `+n.font;d.texts.has(o)||d.texts.set(o,[]);let s=V(m,a<i.under?a:a+1,n.ink,e.colors[t]);s===Ms.OVER&&!n.halo&&(s=Ms.BARE),d.texts.get(o).push({row:t,mark:n,tone:s});let c=n.minPixels===null&&n.em>0?n.em:0,l=S.get(r.id);(!l||c>l.em)&&S.set(r.id,Vl(n,c,i.port))}else if(n.source){let r=n.tint===null&&n.color===null?-1:V(m,a<i.under?a:a+1,n.tint,e.colors[t]);d.pictures.push({row:t,mark:n,entry:s.want(n.source),tone:r})}})}let _=t?I(t,l[2]):0;b=l[0].length,x=b+l[1].length;let w=l[0].concat(l[1],l[2]);y=w.map(()=>({shapes:[0,0],pictures:[0,0],glyphs:new Map}));let D=w.reduce((e,t)=>e+t.shapes.length,0),O=new Float32Array(D*20),k=_?new Float32Array(D*20):null,j=0;w.forEach((e,t)=>{y[t].shapes=[j,e.shapes.length];for(let{row:t,mark:n,color:r,anchor:i}of e.shapes){k&&k.set(i||Fl,j*20);let e=j++*20,a=n.stroke;O[e]=t,O[e+1]=n.x,O[e+2]=n.y,O[e+3]=f(n.kind===`disc`?`pill`:n.kind,!0),O[e+4]=n.width,O[e+5]=n.height,O[e+6]=n.radius,O[e+7]=a?a.width:0,O.set(ql(n.color===null?r:n.color),e+8),a&&As(a.color===null?r:a.color,O,e+12),Hl(P(n),O,e+14),a&&a.dash&&(O[e+16]=a.dash[0],O[e+17]=a.dash[1]),O[e+18]=n.sweep?n.sweep[0]:0,O[e+19]=n.sweep?n.sweep[1]:360}}),i.update(O,D,k);let M=new Map;w.forEach((e,t)=>e.texts.forEach((e,n)=>{M.has(n)||M.set(n,[]),e.forEach(e=>M.get(n).push({...e,slot:t}))}));let N=0;c.forEach((e,t)=>{M.has(t)||(e.program.update(new Float32Array,0),e.look.count=0)}),M.forEach(e=>{N+=L(F(e[0].mark),e,_>0)}),g=[],v=_?[]:null,w.forEach((e,t)=>e.pictures.forEach(e=>g.push({...e,slot:t}))),s.keep(new Set(g.map(e=>e.entry))),T={x:u,y:d},C=!0,B(),E={nodes:a,links:_,shapes:D,texts:w.reduce((e,t)=>e+Array.from(t.texts.values()).reduce((e,t)=>e+t.length,0),0),glyphs:N,pictures:g.length,layers:w.length,ms:performance.now()-r},(o||S.size)&&U()}function P(e){let t=e.fadeWith;if(!t)return e.minPixels;let r=t.minPixels||(t.type===`text`?[n.minPixels,n.fullPixels]:t.type===`picture`?[n.pictureMinPixels,n.pictureFullPixels]:null);return r&&[r[0]*t.scale,r[1]*t.scale]}function F(t){let n=t.weight+` `+t.font,i=c.get(n);return i||(i={atlas:ys(r,t.font,t.weight,r.getParameter(r.MAX_TEXTURE_SIZE)),program:Ls(r,e.instancing),look:{count:0,atlas:null},measure:ls(t.font,t.weight)},c.set(n,i),M()),i}function I(e,t){let r=0,i=e.links;for(let a=0;a<i.length;++a){let o=A(n.links,i[a]);if(!o||!o.length)continue;r+=1;let c=e.ends[2*a],l=e.ends[2*a+1],u=e.colors[a];for(let n of o){let r=new Float32Array(20);r[0]=l,r[1]=n.at,r[2]=n.offset[0],r[3]=n.offset[1],e.places&&r.set(e.places.subarray(4*a,4*a+4),4),r.set(e.paths?e.paths.subarray(4*a,4*a+4):e.path,8),r[12]=n.turn===`readable`?bs.readable:n.turn?bs.along:bs.level,r[13]=+!!n.clear,r[14]=xs[n.side],r[15]=+!!n.straight,r.set(n.room,16);let i=0,o=-1;n.marks.forEach((e,a)=>{let l=Pl[e.type];for(l<o&&(i+=1),o=l;t.length<=i;)t.push({shapes:[],pictures:[],texts:new Map});let d=t[i];if(e.type===`shape`)e.width>0&&e.height>0&&d.shapes.push({row:c,mark:e,color:u,anchor:r});else if(e.type===`text`){if(!e.string)return;let t=e.weight+` `+e.font;d.texts.has(t)||d.texts.set(t,[]);let i=V(n.marks,a,e.ink,u);i===Ms.OVER&&!e.halo&&(i=Ms.BARE),d.texts.get(t).push({row:c,mark:e,tone:i,anchor:r})}else if(e.source){let t=e.tint===null&&e.color===null?-1:V(n.marks,a,e.tint,u);d.pictures.push({row:c,mark:e,entry:s.want(e.source),tone:t,anchor:r})}})}}return r}function L(e,t,n){let r=t.map(e=>os(e.mark.string)),i=r.reduce((e,t)=>e+t.length,0),a=new Float32Array(i*15),o=n?new Float32Array(i*20):null,s=R(e,t,r,a,o);for(;s<0&&e.atlas.grow();)s=R(e,t,r,a,o);return s<0&&(s=R(e,t,r,a,o,!0)),e.program.update(a,s,o),e.look.count=s,e.look.atlas=e.atlas.texture,s}function R(e,t,n,r,i,a){let{atlas:o,measure:s}=e,c=t[0].mark.weight+` `+t[0].mark.font,l=0,u=o.size,d=new Map;for(let e=0;e<t.length;++e){let{row:c,mark:f,tone:p,slot:m,anchor:h}=t[e];d.has(m)||d.set(m,[l,0]);let g=f.em,_=g/48,v=f.x-f.width/2,y=f.y-.5*s.capHeight*g;for(let t of n[e]){let e=o.glyph(t);if(!e&&!a)return-1;if(e&&!e.blank){i&&i.set(h||Fl,l*20);let t=l*15;r[t]=c,r[t+1]=v+e.left*_,r[t+2]=y+(e.top-e.height)*_,r[t+3]=g,r[t+4]=e.width*_,r[t+5]=e.height*_,r[t+6]=e.x/u,r[t+7]=e.y/u,r[t+8]=(e.x+e.width)/u,r[t+9]=(e.y+e.height)/u,r[t+10]=p,f.color===null?r[t+11]=r[t+12]=0:As(f.color,r,t+11),Hl(P(f),r,t+13),l+=1}v+=s.advance(t)*g}d.get(m)[1]=l-d.get(m)[0]}return y.forEach(e=>e.glyphs.delete(c)),d.forEach((e,t)=>y[t].glyphs.set(c,e)),l}function z(){C=!1,_.length<g.length*15&&(_=new Float32Array(g.length*15));let e=v?new Float32Array(g.length*20):null,t=0;y.forEach(e=>{e.pictures=[0,0]});for(let{row:n,mark:r,entry:i,tone:a,slot:o,anchor:c}of g){let l=s.quadOf(i);if(!l)continue;let u=y[o].pictures;u[1]||(u[0]=t),u[1]+=1;let d=r.width,f=r.height;i.aspect>0&&(i.aspect>d/f?f=d/i.aspect:d=f*i.aspect),e&&e.set(c||Fl,t*20);let p=t*15;_[p]=n,_[p+1]=r.x,_[p+2]=r.y,_[p+3]=0,_[p+4]=d*l.grow[0],_[p+5]=f*l.grow[1],_.set(l.uv,p+6),_[p+10]=a,r.color===null?_[p+11]=_[p+12]=0:As(r.color,_,p+11),Hl(P(r),_,p+13),t+=1}a.update(_,t,e),l.atlas=s.texture()}function B(){if(!m||!g.length)return;let t=e.screenPositions();if(!t.sizes)return;let r=e.scene.getDrawContext().pixelRatio||1,i=0;for(let{row:e,mark:n}of g){if(!(t.sizes[e]>0)||e>=t.onScreen.length||!t.onScreen[e])continue;let r=2*t.radius[e]/t.sizes[e];i=Math.max(i,Math.max(n.width,n.height)*r)}s.resolution(Gs(i,r,n.cell,n.maxCell))&&e.requestFrame()}function V(e,t,n,r){if(n===`dark`)return Ms.FIXED_DARK;if(n===`light`)return Ms.FIXED_LIGHT;let i=e[t],a=[],o=null,s=!1,c=!1;for(let n=t-1;n>=0;--n){let t=e[n];if(t.type===`picture`&&t.source&&Ul(t,i.x,i.y)){if(t.color===null||(t.color&255)<250){c=!0;continue}o=t.color>>>0;break}if(t.type!==`shape`||!Wl(t,i.x,i.y))continue;let l=(t.color===null?r:t.color)>>>0,u=l&255;if(u){if(u>=250){o=l,s=t.port&&!a.length;break}a.push(l)}}if(o===null){if(a.reduce((e,t)=>e*(1-(t&255)/255),1)>.5&&!c)return Ms.OVER;o=u}if(s)return Kl(o)?Ms.LIGHT:Ms.DARK;let l=Gl(o);for(let e=a.length-1;e>=0;--e){let t=(a[e]&255)/255,n=Gl(a[e]);l=l.map((e,r)=>e+(n[r]-e)*t)}return Kl((l[0]<<24|l[1]<<16|l[2]<<8|255)>>>0)?Ms.FIXED_LIGHT:Ms.FIXED_DARK}function H(t,n){if(!m)return null;let r=e.fromScreen(t,n);if(!r)return null;for(let i=h.length-1;i>=0;--i){let a=h[i],o=m.nodes[i];if(!a||!o)continue;let s=e.layout.getNodePosition(o.id),c=r[0]-s.x,l=r[1]-s.y,u=a.room;if(c<u[0]||c>u[2]||l<u[1]||l>u[3])continue;let d=a.marks.find(e=>Math.abs(c-e.x)<=e.width/2&&Math.abs(l-e.y)<=e.height/2);if(!d)continue;let f=e.toScreen(s.x+d.x,s.y+d.y,s.z||0);return{node:o,x:f?f.x:t,y:f?f.y:n,radius:f?Math.max(d.width,d.height)*f.scale/2:0}}return null}function U(){let t=e.view.getModule&&e.view.getModule(`labels`);t&&t.refresh&&t.refresh()}}};function Ll(e){if(!e||typeof e.of!=`function`||typeof e.color!=`function`)throw Error("The marks module needs `marks`: what nodeMarks(look) returns");return e}function Rl(e){if(e!=null&&(typeof e.of!=`function`||typeof e.refresh!=`function`||typeof e.color==`function`))throw Error("The marks module's `links` is what linkMarks(look) returns")}function zl(e,t){let n={type:`shape`,port:!0,kind:e.port.kind,x:0,y:0,width:e.port.size[0],height:e.port.size[1],radius:e.port.radius,color:null};return t.slice(0,e.under).concat(n,t.slice(e.under))}function Bl(e){return{type:`shape`,name:`stroke of the port`,kind:e.kind,x:0,y:0,width:e.size[0],height:e.size[1],radius:e.radius,color:0,stroke:e.stroke,sweep:null,minPixels:null}}function Vl(e,t,n){let r=n.size[0]/2,i=e.x-e.width/2+r,a=r-(e.x+e.width/2),o=i+a>0?Math.min(1,Math.max(0,i/(i+a))):.5;return{em:t,x:e.x-e.width/2+o*e.width,y:e.y,t:o,width:e.width,height:e.height}}function Hl(e,t,n){t[n]=e?e[0]:0,t[n+1]=e?Math.max(e[1],.001):0}function Ul(e,t,n){return Math.abs(t-e.x)<=e.width/2&&Math.abs(n-e.y)<=e.height/2}function Wl(e,t,n){let i=f(e.kind===`disc`?`pill`:e.kind,!0);return r(i,t-e.x,n-e.y,e.width/2,e.height/2,e.radius)<=0}function Gl(e){return[e>>>24,e>>>16&255,e>>>8&255]}function Kl(e){let t=e>>>0;return(.299*(t>>>24)+.587*(t>>>16&255)+.114*(t>>>8&255))/255<.55}function ql(e){return new Float32Array([(e>>>24&255)/255,(e>>>16&255)/255,(e>>>8&255)/255,(e&255)/255])}var Jl={on:[`search`],color:void 0,halo:void 0,width:2,radius:64,count:2,duration:900,stagger:300},Yl=`
  precision highp float;
  uniform mat4 modelViewProjection;
  uniform vec2 resolution;
  uniform float row;
  // Outer edge of the quad, in device pixels
  uniform float reach;
  ${tr}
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
  }`,Xl=`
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
  }`,Zl=new Float32Array([-.5,-.5,-.5,.5,.5,.5,.5,.5,.5,-.5,-.5,-.5]),Ql={name:`pulse`,attach(e,t={}){let n=Object.assign({},Jl,t),r=e.gl,i=an(r,Yl,Xl,[`point`],[`modelViewProjection`,`positions`,`positionsSize`,`resolution`,`row`,`reach`,`color`,`halo`,`radius`,`width`,`alpha`]),a=sn(r,Zl),o=null,s=null,c=null,l=typeof matchMedia==`function`?matchMedia(`(prefers-reduced-motion: reduce)`):null;return n.on.forEach(t=>e.on(t,e=>{e&&e.node&&u(e.node)})),e.addLayer({order:10,draw(t){if(!c)return;let l=t.time-c.start;if(l>n.duration+n.stagger*(n.count-1)){c=null;return}let u=e.layout.getBody(c.node.id);if(!u){c=null;return}let d=t.drawContext.pixelRatio||1,f=i.uniforms;r.useProgram(i.program),r.uniformMatrix4fv(f.modelViewProjection,!1,t.mvp),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,t.positions.texture),r.uniform1i(f.positions,0),r.uniform2f(f.positionsSize,t.positions.width,t.positions.rows),r.uniform2f(f.resolution,t.drawContext.width,t.drawContext.height),r.uniform1f(f.row,u.index),r.uniform1f(f.reach,(n.radius+n.width+4)*d),r.uniform4fv(f.color,o),r.uniform4fv(f.halo,s),r.uniform1f(f.width,n.width*d),r.bindBuffer(r.ARRAY_BUFFER,a),r.enableVertexAttribArray(i.attributes.point),r.vertexAttribPointer(i.attributes.point,2,r.FLOAT,!1,0,0),r.disable(r.DEPTH_TEST);for(let e=0;e<n.count;++e){let t=(l-e*n.stagger)/n.duration;if(t<0||t>1)continue;let i=1-(1-t)*(1-t);r.uniform1f(f.radius,(8+(n.radius-8)*i)*d),r.uniform1f(f.alpha,1-t),r.drawArrays(r.TRIANGLES,0,6)}r.disableVertexAttribArray(i.attributes.point),e.animate()},dispose(){r.deleteBuffer(a),r.deleteProgram(i.program)}}),{start:u,stop(){c=null},dispose(){c=null}};function u(t){if(l&&l.matches)return;let r=typeof t==`object`&&t?t:e.graph.getNode(t);if(!r)return;let i=e.view.getStyles();o=$l(n.color===void 0?i.focusedRing||Oa(e.view.getTheme()).pointedRing:n.color),s=$l(n.halo===void 0?(i.ringHalo&4294967040|179)>>>0:n.halo),c={node:r,start:performance.now()},e.requestFrame()}}};function $l(e){return new Float32Array([(e>>>24&255)/255,(e>>>16&255)/255,(e>>>8&255)/255,(e&255)/255])}var eu=Math.SQRT2,tu=.01;function nu(e,t,n){if(!(t>0)||!(n>0))return{length:0,at:()=>({share:1,width:n})};if(!(e>tu*Math.min(t,n))){let e=Math.log(n/t);return{length:Math.abs(e)/eu,at:r=>r>=1?{share:1,width:n}:r<=0?{share:0,width:t}:{share:r,width:t*Math.exp(e*r)}}}let r=eu*eu,i=r*r,a=(n*n-t*t+i*e*e)/(2*t*r*e),o=(n*n-t*t-i*e*e)/(2*n*r*e),s=-Math.asinh(a),c=(-Math.asinh(o)-s)/eu,l=Math.cosh(s),u=Math.sinh(s);return{length:c,at(i){if(i<=0)return{share:0,width:t};if(i>=1)return{share:1,width:n};let a=eu*i*c+s,o=t/r*(l*Math.tanh(a)-u);return{share:Math.max(0,Math.min(1,o/e)),width:t*l/Math.cosh(a)}}}}var ru=32,iu=1.5,au=3,ou={padding:24,labelRoom:{x:60,y:12},maxScale:12,leastScale:0,focus:null,ease:.08,bulk:.01,bulkSlack:2,tilt:{theta:.6,phi:.5},key:`0`,minRoom:120,orient:1.25,orientTime:400,follow:!0},su={name:`fit`,attach(e,t){let n={...ou,...t},r=!!n.follow,i=r,a=null,o=!1,s=null,c=new Set,l=e.scene.getDrawContext().canvas,u=typeof matchMedia==`function`?matchMedia(`(prefers-reduced-motion: reduce)`):null,d=null,f=null,p=setInterval(M,400),m=0,h=0,g=!1,_=0,v=null,y=!1,b=null,x=!1;e.onFrame(t=>{w(e.layout),T(),h&&A()&&j(),v&&!_&&(a&&B()?v=null:t.positions&&(W(v(),V()),a=z(),e.animate()));let n=!!(e.flags&&e.flags.count&&e.flags.count(4));if(n||(b=null,x=E()),r){if(a&&B())L(!1);else if(n){if(b===null&&(b=x),b&&t.positions){L(!1);return}(t.positions||t.structure||o)&&(y=!0)}else if(i||t.positions||t.structure||o||y){y=!1;let e=i;i=!1,G(e)}}}),n.key&&e.input.add({name:`fit`,priority:45,key(e){return e.key!==n.key||e.ctrlKey||e.metaKey||e.altKey?!1:(C.fit(),!0)}});let S=()=>{r&&(i=!0,a=null,e.requestFrame())};window.addEventListener(`resize`,S);let C={fit(){P(),v=null,g=!0,i=!0,a=null,L(!0),e.requestFrame()},follow(t){L(!!t),t&&(i=!0,a=null,e.requestFrame())},following:()=>r,zoomTo(e,t={}){return F(e,t)},key:n.key,on(e){return c.add(e),()=>c.delete(e)},dispose(){clearInterval(p),window.removeEventListener(`resize`,S),m&&cancelAnimationFrame(m),_&&cancelAnimationFrame(_),w(null),c.clear()}};return e.provide(`fit`,C),C;function w(e){e!==d&&(d&&d.off&&d.off(`stable`,D),d=e&&e.on?e:null,d&&d.on(`stable`,D),r&&(i=!0,a=null))}function T(){let t=e.layout;if(!n.tilt||!t||s===t)return;s=t;let o=t.simulator&&t.simulator.store,c=R();!c||!o||o.D<3||H().theta>=.05||U(c,n.tilt.theta||0,(n.tilt.phi||0)+H().phi)&&(a&&=z(),r&&(i=!0))}function E(){let t=e.layout;return!!(t&&t.getStability&&t.getStability().stable)}function D(e){e&&r&&n.orient&&O()}function O(){if(A()||e.flags&&e.flags.ids(15).length)return;let t=R(),a=e.layout&&e.layout.simulator&&e.layout.simulator.store;if(!t||!t.allowRotation||!a||a.D!==2||a.n<3||H().theta>.05)return;let o=fu(a);if(!o)return;let s=l.getBoundingClientRect(),c=e.visibleArea&&e.visibleArea(),d=c&&c.largestRect()||{width:s.width,height:s.height};if(Math.abs(d.width/d.height-1)<.15)return;let f=e.toScreen(o.cx,o.cy,0),p=e.toScreen(o.cx+o.ux,o.cy+o.uy,0);if(!f||!p)return;let g=Math.atan2(p.y-f.y,p.x-f.x),_=d.height>d.width?Math.PI/2:0,v=_-g;for(;v>Math.PI/2;)v-=Math.PI;for(;v<-Math.PI/2;)v+=Math.PI;if(Math.abs(v)<.05)return;let y=Math.min(d.width/o.extent(g),d.height/o.extent(g+Math.PI/2)),b=Math.min(d.width/o.extent(_),d.height/o.extent(_+Math.PI/2));if(!(b*b>=n.orient*y*y))return;t.rotateByAngle(.01,0),t.redraw();let x=e.toScreen(o.cx+o.ux,o.cy+o.uy,0),S=e.toScreen(o.cx,o.cy,0);if(t.rotateByAngle(-.01,0),t.redraw(),!x||!S)return;let C=Math.atan2(x.y-S.y,x.x-S.x)-g;C>Math.PI&&(C-=2*Math.PI),C<-Math.PI&&(C+=2*Math.PI);let w=(Math.sign(C)||1)*v,T=0,E=performance.now(),D=u&&u.matches?0:n.orientTime;m&&cancelAnimationFrame(m);let O=()=>{if(m=0,!r)return;let e=D>0?Math.min(1,(performance.now()-E)/D):1,n=e<1?1-(1-e)**3:1,a=w*n;t.rotateByAngle(a-T,0),t.redraw(),h+=a-T,T=a,i=!0,G(!0),e<1&&(m=requestAnimationFrame(O))};O()}function k(){return!!(e.view.hasBoxes&&e.view.hasBoxes())}function A(){return e.view.staysLevel?e.view.staysLevel():k()}function j(){m&&cancelAnimationFrame(m),m=0;let e=R(),t=h;h=0,e&&e.rotateByAngle&&(e.rotateByAngle(-t,0),e.redraw(),r&&(i=!0,a=null))}function M(){if(!r||!f||typeof document<`u`&&document.hidden)return;let t=e.visibleArea&&e.visibleArea(),i=t&&t.largestRect();if(i&&Math.abs(i.x-f.x)+Math.abs(i.y-f.y)+Math.abs(i.width-f.width)+Math.abs(i.height-f.height)>16){if(N(i)){f=i;return}o=!0,e.requestFrame();let t=e.layout;n.orient&&t&&t.getStability&&t.getStability().stable&&setTimeout(()=>{r&&O()},450)}}function N(t){let r=f;if(!(t.x<=r.x+1&&t.y<=r.y+1&&t.x+t.width>=r.x+r.width-1&&t.y+t.height>=r.y+r.height-1)||Math.hypot(t.x+t.width/2-r.x-r.width/2,t.y+t.height/2-r.y-r.height/2)>ru)return!1;let i=e.layout,a=i&&uu(i,n.bulk,n.bulkSlack),o=a&&te(a);if(!o||!(o.width>0)||!(o.height>0))return!1;let s=e=>Math.min(e.width/o.width,e.height/o.height);return s(t)<1.05*s(r)}function P(){let e=R();e&&e.panAnimation&&e.panAnimation.cancel(),e&&e.rotateAnimation&&e.rotateAnimation.cancel()}function F(t,{linkPixels:n=40,nodePixels:r=0,exact:i=!1,enough:o=0,duration:s=450}={}){let c=R(),d=e.layout;if(!c||!d||!t||!d.getBody(t.id))return!1;e.stopReveal&&e.stopReveal();let f=d.getNodePosition(t.id),p=[];e.graph.forEachLinkedNode(t.id,e=>{if(!d.getBody(e.id))return;let t=d.getNodePosition(e.id);p.push(Math.hypot(t.x-f.x,(t.y||0)-(f.y||0),(t.z||0)-(f.z||0)))}),p.sort((e,t)=>e-t);let m=p.length?p[Math.floor(p.length/2)]:0;m>0||(m=d.simulator&&d.simulator.springLength&&d.simulator.springLength()||10);let h=l.getBoundingClientRect(),g=e.scene.getDrawContext().fov,y=e.scene.getDrawContext().view,b={center:Array.from(y.center),r:V()},x=e=>h.height/2/(e*Math.tan(g/2)),S=n/m,C=e.discsOf?e.discsOf([t])[0]:null,w=C&&r>0?(C.width||2*C.radius)/x(b.r):0;w>0&&(S=Math.max(S,r/w));let T=h.height/2/(S*Math.tan(g/2)),E=i?T:Math.min(b.r,T);!i&&x(b.r)>=S&&(E=b.r);let D=e.visibleArea&&e.visibleArea(!0),O=D&&D.largestRect()||{x:0,y:0,width:h.width,height:h.height};if(o>0&&C&&x(b.r)>=o*S){let e=(C.width||2*C.radius)/2,t=(C.height||2*C.radius)/2;if(C.x-e>=O.x&&C.x+e<=O.x+O.width&&C.y-t>=O.y&&C.y+t<=O.y+O.height)return!1}let k=-(O.x+O.width/2-h.width/2)/x(E),j=-(O.y+O.height/2-h.height/2)/x(E),M=Array.from(y.cameraWorld),N=A()&&cu(M)?ee(d):null,F=[O.width/2/x(E),O.height/2/x(E)],H=()=>{let e=d.getNodePosition(t.id),[n,r]=N?lu([e.x,e.y||0],N,F):[e.x,e.y||0],i=e.z||0;return[n+M[0]*k-M[4]*j,r+M[1]*k-M[5]*j,i+M[2]*k-M[6]*j]};L(!1),P(),v=null,_&&cancelAnimationFrame(_);let U=Math.min(O.width,O.height)/x(1),G=()=>{let e=H();return{to:e,flight:nu(Math.hypot(e[0]-b.center[0],e[1]-b.center[1],e[2]-b.center[2]),U*b.r,U*E)}},K=Math.min(au,Math.max(1,G().flight.length/iu)),te=(K-1)/2,ne=performance.now(),q=u&&u.matches?0:s*K,re=!1,ie=()=>{if(_=0,re&&B()){v=null;return}let e=q>0?Math.min(1,(performance.now()-ne)/q):1,{to:t,flight:n}=G(),r=n.at(e<1?I(e,te):1);W(b.center.map((e,n)=>e+(t[n]-e)*r.share),r.width/U),a=z(),re=!0,e<1?_=requestAnimationFrame(ie):v=H};return ie(),!0}function I(e,t){let n=1-(1-e)**3;return n+((e<.5?4*e*e*e:1-(2-2*e)**3/2)-n)*t}function L(e){e!==r&&(r=e,e||(a=null),c.forEach(e=>e(r)))}function R(){return e.view.getCamera&&e.view.getCamera()}function z(){let t=e.scene.getDrawContext().view;return Array.from(t.position).concat(Array.from(t.center))}function B(){let e=z(),t=1e-6*Math.max(1,Math.abs(V()));for(let n=0;n<e.length;++n)if(Math.abs(e[n]-a[n])>t)return!0;return!1}function V(){let t=e.scene.getDrawContext().view,n=t.position,r=t.center;return Math.hypot(n[0]-r[0],n[1]-r[1],n[2]-r[2])}function H(){let t=e.scene.getDrawContext().view,n=t.position,r=t.center,i=n[0]-r[0],a=n[1]-r[1],o=n[2]-r[2];return{theta:Math.acos(Math.max(-1,Math.min(1,o/(Math.hypot(i,a,o)||1)))),phi:Math.atan2(a,i)}}function U(e,t,n){if(!e.allowRotation||!e.rotateByAngle)return!1;let r=H();return e.rotateByAngle(n-r.phi,t-r.theta),e.redraw(),!0}function W(t,n){let r=R(),i=e.scene.getDrawContext().view,a=V();i.center[0]=t[0],i.center[1]=t[1],i.center[2]=t[2],a>0&&Math.abs(n/a-1)>1e-9&&r.zoomCenterByScaleFactor(1-n/a,0,0),r.redraw()}function G(t){let r=R(),i=e.layout;if(!r||!i)return;let s=ee(i);if(!s)return;let c=l.getBoundingClientRect(),d=e.visibleArea&&e.visibleArea(g);g=!1;let p=d&&d.largestRect();if(d&&d.anyHidden&&(!p||p.height<n.minRoom||p.width<n.minRoom))return;let m=p||{x:0,y:0,width:c.width,height:c.height};f=m;let h=e.view.getModule&&e.view.getModule(`labels`)&&n.labelRoom&&!k()?n.labelRoom:{x:0,y:0},_=Math.min(n.padding,Math.max(8,.04*Math.min(m.width,m.height))),v=Math.min(_+Math.min(h.x,.08*m.width),m.width/4),y=Math.min(_+h.y,m.height/4),b={x:m.x+v,y:m.y+y,width:Math.max(1,m.width-2*v),height:Math.max(1,m.height-2*y)},x=e.scene.getDrawContext().view,S={center:Array.from(x.center),r:V()},C=e.scene.getDrawContext().fov,w=e=>c.height/2/(e*Math.tan(C/2)),T=c.height/2/(n.maxScale*Math.tan(C/2)),E=typeof n.leastScale==`function`?n.leastScale():n.leastScale,D=E>0?Math.max(T,c.height/2/(E*Math.tan(C/2))):1/0,O=[(s.minX+s.maxX)/2,(s.minY+s.maxY)/2,(s.minZ+s.maxZ)/2],A=Math.min(Math.max(S.r,T),D);W(O,A);for(let e=0;e<6;++e){let e=te(s);if(!e){A*=2,W(O,A);continue}let t=Math.max(e.width/b.width,e.height/b.height,.001),n=Math.min(Math.max(A*t,T),D),r=w(A),i=w(n),a=c.width/2,o=c.height/2,l=(e.x+e.width/2-a)/r-(b.x+b.width/2-a)/i,u=(e.y+e.height/2-o)/r-(b.y+b.height/2-o)/i,d=x.cameraWorld;O=[O[0]+d[0]*l-d[4]*u,O[1]+d[1]*l-d[5]*u,O[2]+d[2]*l-d[6]*u];let f=Math.abs(n/A-1)<.002&&Math.abs(l*i)<.5&&Math.abs(u*i)<.5;if(A=n,W(O,A),f)break}if(E>0&&A>=D*(1-1e-9)&&(O=K(O,A,s,b,w,x)),o=!1,!t&&A<S.r*.995&&!(u&&u.matches)){let e=n.ease;A=S.r*(A/S.r)**+e,O=O.map((t,n)=>S.center[n]+(t-S.center[n])*e),W(O,A),o=!0}a=z(),e.animate()}function K(t,r,i,a,o,s){let c=typeof n.focus==`function`?n.focus():n.focus;if(c==null)return t;let l=s.cameraWorld;if(!cu(l))return t;let u=Array.isArray(c)?c:null;if(!u){let n=e.layout.getNodePosition&&e.graph.getNode(c)?e.layout.getNodePosition(c):null;if(!n)return t;u=[n.x,n.y]}let d=o(r),f=lu(u,i,[a.width/2/d,a.height/2/d]),p=t.slice();for(let e=0;e<2;++e)p[e]+=f[e]-(e?i.minY+i.maxY:i.minX+i.maxX)/2;return W(p,r),p}function ee(t){let r=uu(t,n.bulk,n.bulkSlack);if(r&&k()){let t=e.view.nodeExtent();r.minX-=t.x,r.maxX+=t.x,r.minY-=t.y,r.maxY+=t.y}return r}function te(t){if(t.D>2)return q(t);let n=t.corners||=ne(t),r=1/0,i=1/0,a=-1/0,o=-1/0;for(let t=0;t<n.length;t+=2){let s=e.toScreen(n[t],n[t+1],0);if(!s)return null;s.x<r&&(r=s.x),s.x>a&&(a=s.x),s.y<i&&(i=s.y),s.y>o&&(o=s.y)}return{x:r,y:i,width:Math.max(a-r,.001),height:Math.max(o-i,.001)}}function ne(t){let n=e.scene.getDrawContext().view.cameraWorld,r=n[0],i=n[1],a=n[4],o=n[5],s=Math.hypot(r,i)||1,c=Math.hypot(a,o)||1;if(r/=s,i/=s,a/=c,o/=c,Math.abs(r-1)<1e-9&&Math.abs(o-1)<1e-9)return[t.minX,t.minY,t.maxX,t.minY,t.minX,t.maxY,t.maxX,t.maxY];let{pos:l,D:u,n:d}=e.layout.simulator.store,f=1/0,p=-1/0,m=1/0,h=-1/0;for(let e=0;e<d;++e){let n=l[e*u],s=l[e*u+1];if(!(n>=t.minX&&n<=t.maxX&&s>=t.minY&&s<=t.maxY))continue;let c=n*r+s*i,d=n*a+s*o;c<f&&(f=c),c>p&&(p=c),d<m&&(m=d),d>h&&(h=d)}if(!(f<=p))return[t.minX,t.minY,t.maxX,t.minY,t.minX,t.maxY,t.maxX,t.maxY];let g=(e,t)=>[e*r+t*a,e*i+t*o];return[].concat(g(f,m),g(p,m),g(f,h),g(p,h))}function q(t){let{pos:n,D:r,n:i}=e.layout.simulator.store,a=Math.max(1,Math.floor(i/3e3)),o=1/0,s=1/0,c=-1/0,l=-1/0;for(let u=0;u<i;u+=a){let i=n[u*r],a=n[u*r+1],d=n[u*r+2];if(!(i>=t.minX&&i<=t.maxX&&a>=t.minY&&a<=t.maxY&&d>=t.minZ&&d<=t.maxZ))continue;let f=e.toScreen(i,a,d);if(!f)return null;f.x<o&&(o=f.x),f.x>c&&(c=f.x),f.y<s&&(s=f.y),f.y>l&&(l=f.y)}return o<=c?{x:o,y:s,width:Math.max(c-o,.001),height:Math.max(l-s,.001)}:null}}};function cu(e){return Math.abs(e[1])<=1e-6&&Math.abs(e[4])<=1e-6&&Math.abs(e[8])<=1e-6&&Math.abs(e[9])<=1e-6}function lu(e,t,n){let r=[t.minX,t.minY],i=[t.maxX,t.maxY];return[0,1].map(t=>i[t]-r[t]<=2*n[t]?(r[t]+i[t])/2:Math.min(Math.max(e[t],r[t]+n[t]),i[t]-n[t]))}function uu(e,t=0,n=1/0){let r=e&&e.simulator&&e.simulator.store;if(!r||!r.pos||!r.n)return null;let{pos:i,D:a,n:o}=r,s=Math.min(a,3),c=[1/0,1/0,1/0],l=[-1/0,-1/0,-1/0];for(let e=0;e<o;++e)for(let t=0;t<s;++t){let n=i[e*a+t];Number.isFinite(n)&&(n<c[t]&&(c[t]=n),n>l[t]&&(l[t]=n))}if(!(c[0]<=l[0]))return null;for(let e=s;e<3;++e)c[e]=l[e]=0;if(t>0&&o>=50){let e=!1,r=c.slice(),u=l.slice();for(let d=0;d<s;++d){let s=du(i,a,o,d,c[d],l[d],t);l[d]-c[d]>n*(s[1]-s[0])&&(r[d]=s[0],u[d]=s[1],e=!0)}if(e)for(let e=0;e<s;++e){let t=(u[e]-r[e])*.04;c[e]=Math.max(c[e],r[e]-t),l[e]=Math.min(l[e],u[e]+t)}}return{minX:c[0],maxX:l[0],minY:c[1],maxY:l[1],minZ:c[2],maxZ:l[2],D:a}}function du(e,t,n,r,i,a,o){if(!(a>i))return[i,a];let s=new Uint32Array(4096),c=4095/(a-i),l=0;for(let a=0;a<n;++a){let n=e[a*t+r];Number.isFinite(n)&&(s[Math.floor((n-i)*c)]+=1,l+=1)}let u=Math.floor(l*o),d=0,f=4095;for(let e=0;d<4095&&(e+=s[d],!(e>u));++d);for(let e=0;f>0&&(e+=s[f],!(e>u));--f);return[i+d/c,i+(f+1)/c]}function fu(e){let{pos:t,D:n,n:r}=e,i=0,a=0,o=0;for(let e=0;e<r;++e){let r=t[e*n],s=t[e*n+1];Number.isFinite(r)&&Number.isFinite(s)&&(i+=r,a+=s,o+=1)}if(o<3)return null;i/=o,a/=o;let s=0,c=0,l=0;for(let e=0;e<r;++e){let r=t[e*n]-i,o=t[e*n+1]-a;Number.isFinite(r)&&Number.isFinite(o)&&(s+=r*r,c+=o*o,l+=r*o)}let u=.5*Math.atan2(2*l,s-c),d=Math.cos(u),f=Math.sin(u),p=[],m=[],h=Math.max(1,Math.floor(r/5e3));for(let e=0;e<r;e+=h){let r=t[e*n]-i,o=t[e*n+1]-a;Number.isFinite(r)&&Number.isFinite(o)&&(p.push(r*d+o*f),m.push(-r*f+o*d))}let g=e=>{e.sort((e,t)=>e-t);let t=Math.floor(e.length*.01);return Math.max(1e-6,e[e.length-1-t]-e[t])},_=g(p),v=g(m);return{cx:i,cy:a,ux:d,uy:f,extent:e=>Math.abs(_*Math.cos(e))+Math.abs(v*Math.sin(e))}}var pu={nodeLabel:e=>{let t=e.data;if(t&&typeof t==`object`){if(t.label!==void 0&&t.label!==null)return String(t.label);if(t.name!==void 0&&t.name!==null)return String(t.name)}return String(e.id)},theme:`dark`,nodeColor:void 0,linkColor:void 0,linkWidth:1,linkArrow:void 0,linkArrowSize:void 0,linkDash:null,linkGap:0,linkEnd:null,linkPath:null,linkCorner:null,nodeSize:e=>e.data&&e.data.size||1,nodeCorner:.25,nodeShape:void 0,nodeMinSize:0,nodeRoom:0,blend:`normal`,fog:1},mu={pointedColor:4294967295,pointedScale:1.5,pointedMinSize:8,selectedColor:4290923519,selectedScale:1.25,selectedMinSize:6,pointedRing:0,selectedRing:0,focusedRing:0,ringHalo:204,ringGap:2,ringWidth:2,litLinkAlpha:.8,litLinkColor:0,dimAlpha:.15},hu={mouse:8,pen:10,touch:16,touchMax:32},gu=4,_u={nodes:1e3,links:1e5};function vu(e,t={}){let n=e.getGL(),{instancing:r,maxTextureSize:a}=rn(n),o=t.graph;if(!o)throw Error(`createView() needs a graph`);let s=e.getDrawContext().canvas;Pr(t,Mr,`createView()`);let l={...pu};Object.keys(pu).forEach(e=>{t[e]!==void 0&&(l[e]=t[e])});let u=Oa(l.theme),d={...t.styles||{}},p={...mu,...u.styles,...d},m={...hu,...t.reach||{}},h={pointedColor:new Float32Array(4),pointedSize:new Float32Array(2),selectedColor:new Float32Array(4),selectedSize:new Float32Array(2),pointedRing:new Float32Array(4),selectedRing:new Float32Array(4),focusedRing:new Float32Array(4),ringHalo:new Float32Array(4),ringSize:new Float32Array(2),litAlpha:1,litColor:new Float32Array(4),dimAlpha:1,minSize:0,corner:.25,fog:new Float32Array([0,1,1]),drawing:new Float32Array([0,0,-1,-1])},g=_r(n,r),_=vr(n,r),v={texture:null,rows:0,data:null,stale:!0},y={texture:null,width:br,rows:0,of:null,uploaded:0},b={texture:null,width:br,rows:0,paths:null},x={texture:null,width:br,rows:0,data:null,hasDepth:!1},S={count:0,rows:n.createBuffer(),shapes:n.createBuffer(),kinds:n.createBuffer(),colors:n.createBuffer(),rooms:null,rowCount:0},C=n.createBuffer(),w={data:new Float32Array,reach:new Float32Array,cache:{},at:-1/0,ms:0,timer:0,stale:!0},T={cx:0,cy:0,cz:0,radius:0,box:[0,0,0,0,0,0],at:-1,found:!1},E=0,D=Ke(),O={nodes:{count:0,rows:n.createBuffer(),shapes:n.createBuffer(),kinds:n.createBuffer(),colors:n.createBuffer()},edges:Ke()},k={nodes:[],sizes:new Float32Array,shapes:new Float32Array,kinds:new Float32Array,corners:new Float32Array,outlines:new Float32Array,colors:new Uint32Array,maxSize:0,smallest:0,boxed:0,cornered:0,extent:{x:0,y:0}},A=0,j={links:[],ends:new Float32Array,colors:new Uint32Array,places:null},M=0,N=!0,P=!0,F=!0,I=!0,L=!0,R=!1,z=!1,B=!1,V=null,H=fi(()=>{L=!0,e.renderFrame()}),U=new Uint8Array,W=[],G=xu(),K=Rr(),ee=new Set,te=new Set,ne=new Map,q=[],re=!1,ie=0,ae=[],oe=s.style?s.style.cursor:``,J=new be;J.type=`GraphView`,J.draw=Ge,J.dispose=mt,e.appendChild(J);let se=t.occlusion===!1?null:ma(s,typeof t.occlusion==`function`?t.occlusion:null),Y=null,X=null;t.input!==!1&&(Y=oa(e,t.camera,{is3D:()=>!!V&&V.simulator.store.D>=3,depthAt:Te,shownAt:Ee,limits:tt}),X=bi(s,{pick:Oe,emit:(e,t)=>G.emit(e,t),hasListeners:e=>G.has(e),scenePoint:ze,onPress:()=>Y.stop(),settings:t.input}),X.add(Y.handler)),e.on(`transform`,Be),o.on(`changed`,Ve),le(t.layout);let ce={setLayout:le,setNodeColor:de,getNodeColor:()=>l.nodeColor,setLinkColor:Z,setNodeMinSize:fe,setDrawing:ue,getDrawing:()=>Object.fromEntries(Nr.map(e=>[e,l[e]])),setStyles:pe,getStyles:()=>({...p}),setTheme:me,getTheme:()=>l.theme,invalidate:he,refresh:ge,use:_e,getModule(e){for(let t=ae.length-1;t>=0;--t)if(ae[t].module.name===e&&ae[t].result)return ae[t].result;return null},on:(e,t)=>(G.on(e,t),ce),off:(e,t)=>(G.off(e,t),ce),pick:Se,flags:H,labelOf:Pe,reveal:Ae,visibleArea:Ne,toScreen:Le,getLayout:()=>V,hasBoxes(){return V&&Xe(),k.boxed>0},staysLevel(){return V&&Xe(),k.boxed>0||k.cornered>0},nodeExtent(){return V&&Xe(),et()},getCamera:()=>Y&&Y.controls,getCameraOptions:()=>Y&&Y.getOptions(),setCameraOptions(e){return Y&&Y.setOptions(e),ce},dispose:ht,getElement:()=>J};return ce;function le(t){if(!t)throw Error(`createView() needs a layout`);V&&Ue(V),V=t,V.on(`step`,he),V.simulator.on(`topology`,He),N=!0,Y&&Y.depthChanged(),e.renderFrame()}function ue(t){Pr(t,Nr,`setDrawing()`),Nr.forEach(e=>{t[e]!==void 0&&(l[e]=t[e])}),(t.nodeSize!==void 0||t.nodeShape!==void 0||t.nodeCorner!==void 0)&&(P=!0),[`linkWidth`,`linkArrow`,`linkArrowSize`,`linkDash`,`linkGap`,`linkEnd`,`linkPath`,`linkCorner`].some(e=>t[e]!==void 0)&&(F=!0),w.stale=!0,v.stale=!0,e.renderFrame()}function de(t){Pr({nodeColor:t},[`nodeColor`],`setNodeColor()`),l.nodeColor=t,P=!0,e.renderFrame()}function Z(t){Pr({linkColor:t},[`linkColor`],`setLinkColor()`),l.linkColor=t,F=!0,e.renderFrame()}function fe(t){l.nodeMinSize=t||0,e.renderFrame()}function pe(t){Object.assign(d,t),Object.assign(p,t),e.renderFrame()}function me(t){u=Oa(t),t!==l.theme&&(l.theme=t,p={...mu,...u.styles,...d},l.nodeColor===void 0&&(P=!0),l.linkColor===void 0&&(F=!0),G.emit(`theme`,{theme:t}),e.renderFrame())}function he(){I=!0,e.renderFrame()}function ge(){P=F=I=!0,e.renderFrame()}function _e(e,t){if(!e||typeof e.attach!=`function`)throw Error(`view.use() needs a module with attach(ctx, options)`);if(!X)throw Error(`The ${e.name||``} module needs input, but this view was created with input: false`);let n={module:e,cleanups:[],cursor:null,disposed:!1};ae.push(n);let r;try{r=e.attach(ye(n),t||{})||{}}catch(e){throw ve(n),e}let i=r.dispose;return r.dispose=()=>{n.disposed||(i&&i.call(r),ve(n))},n.result=r,r}function ve(e){e.disposed=!0;for(let t=e.cleanups.length-1;t>=0;--t)e.cleanups[t]();e.cleanups=[];let t=ae.indexOf(e);t>=0&&ae.splice(t,1),xe()}function ye(t){let i=t.cleanups;return{view:ce,scene:e,graph:o,get layout(){return V},flags:H,FLAGS:li,input:{add(e){let t=X.add(e);return i.push(t),t},cancel:e=>X.cancel(e),dragging:()=>X.dragging(),busy:()=>X.busy(),claimant:e=>X.claimant(e),hoverPoint:()=>X.hoverPoint(),tap(e,t){let n=ke(e.id),r=n>=0?Fe(e):null;return X.tap({node:e,row:n,inside:!0,clear:!0},Object.assign({x:r?r.x:0,y:r?r.y:0,pointerType:`keyboard`,button:0},t))},settings:X.settings},labelOf:Pe,reveal:Ae,stopReveal(){ie&&cancelAnimationFrame(ie),ie=0},visibleArea:Ne,screenPositions:Ie,provide(e,t){ne.set(e,t),i.push(()=>{ne.get(e)===t&&ne.delete(e)})},get:e=>ne.get(e)||null,pick:Se,nodesInRect:(e,t,n,r)=>{let i=we();return i?Gr(i,e,t,n,r).map(e=>k.nodes[e]).filter(Boolean):[]},toScreen:Le,fromScreen:Re,discsOf(e){De();let t={x:0,y:0,w:0};return e.map(e=>{let n=ke(e.id);if(n<0||!V)return null;let r=V.getNodePosition(e.id);if(!r||!K.toScreen(r.x,r.y||0,r.z||0,t))return null;let i=n<k.sizes.length?k.sizes[n]:1,a=K.pixelsPerUnit(t.w),o={x:t.x,y:t.y,radius:i*.5*a,scale:a},s=k.shapes[2*n+1]>0;return s&&(o.width=k.shapes[2*n]*a,o.height=k.shapes[2*n+1]*a),o.shape=c(k.kinds[n],s),o})},nodeShapes(){return V&&Xe(),{nodes:k.nodes,shapes:k.shapes,kinds:k.kinds,corners:k.corners,colors:k.colors,boxed:k.boxed,version:A}},linkShapes(){return{links:j.links,ends:j.ends,colors:j.colors,places:j.places,paths:D.paths?j.paths:null,path:D.path,version:M}},linkEndShapes(e,t){let n=l.linkEnd?l.linkEnd(e,t):null,r=ne.get(`nodeEnd`);if(n==null||!r)return null;let i=o.getNode(t===`to`?e.toId:e.fromId);return i?r(i,n):null},emit(e,t){let n=new xi(e,null,t);return G.emit(e,n),n},on(e,t){G.on(e,t),i.push(()=>G.off(e,t))},onFrame(e){ee.add(e),i.push(()=>ee.delete(e))},onVisibleAreaChange(e){se&&i.push(se.onChange(e))},onCamera(e){te.add(e),i.push(()=>te.delete(e))},gl:n,instancing:r,addLayer(t){t.order===void 0&&(t.order=0),q.push(t),q.sort((e,t)=>e.order-t.order),i.push(()=>{let n=q.indexOf(t);n>=0&&q.splice(n,1),t.dispose&&t.dispose(),e.renderFrame()})},animate(){re=!0,e.renderFrame()},setCursor(e,n=1){t.cursor=e?{value:e,priority:n}:null,xe()},requestFrame:()=>e.renderFrame()}}function xe(){if(!s.style)return;let e=null;ae.forEach(t=>{t.cursor&&(!e||t.cursor.priority>=e.priority)&&(e=t.cursor)}),s.style.cursor=e?e.value:oe}function Se(e,t,n={}){let r=we();if(!r||!r.count)return null;let i=n.reach===void 0?Ce(n.pointerType,n.width):n.reach,a=i/2,o=n.sticky?ke(n.sticky.id):-1,s=Wr(r,e,t,i,o,o>=0?gu:0,a),c=n.labels===!1?null:ne.get(`labelTargets`),l=c?c.at(e,t):null,u=s&&s.inside&&Math.hypot(e-s.x,t-s.y)<=Math.max(1.5,s.radius*.5);if(l&&(l.front||!u)){let e=ke(l.node.id);if(e>=0&&k.nodes[e])return{node:k.nodes[e],row:e,distance:0,inside:!0,covers:1,clear:!1,gap:0,x:l.x,y:l.y,radius:l.radius,label:!0}}let d=s&&s.inside?null:ne.get(`markTargets`),f=d?d.at(e,t):null;if(f){let e=ke(f.node.id);if(e>=0&&k.nodes[e])return{node:k.nodes[e],row:e,distance:0,inside:!0,covers:1,clear:!0,gap:0,x:f.x,y:f.y,radius:f.radius,mark:!0}}return s?(s.node=k.nodes[s.row],s.clear=s.inside&&s.covers===1||s.gap>=a,s.node?s:null):null}function Ce(e,t){return e===`touch`?Math.max(m.touch,Math.min(m.touchMax,(t||0)/2)):e===`pen`?m.pen:m.mouse}function we(){if(!V)return null;Xe();let e=V.simulator.store;return De(),{pos:e.pos,D:e.D,count:Math.min(e.n,S.count),sizes:k.sizes,maxSize:k.maxSize,projector:K,shapes:k.boxed?k.shapes:null,kinds:k.kinds,corners:k.corners,minPixels:l.nodeMinSize||0,baseSize:k.minSize||1,rooms:l.nodeRoom>0&&S.rooms?w.data:null}}function Te(e,t){let n=we();if(!n)return null;let r=s.getBoundingClientRect();return Jr(n,e-r.left,t-r.top,.25*Math.min(r.width,r.height))}function Ee(){let e=we(),t=e&&Yr(e);if(!t)return null;let n=s.getBoundingClientRect();return{clientX:t.x+n.left,clientY:t.y+n.top,depth:t.depth}}function De(){let t=e.getDrawContext(),n=s.getBoundingClientRect();K.set(t.projection,t.view.matrix,J.worldModel,n.width,n.height)}function Oe(e,t,n){if(n.pointerType!==`touch`){let n=ne.get(`litAt`),r=n?n(e,t):null;if(r&&r.node&&ke(r.node.id)>=0)return r}return Se(e,t,{pointerType:n.pointerType,width:n.width})}function ke(e){let t=V&&V.getBody(e);return t&&t.index<S.count?t.index:-1}function Ae(e,t={}){let n=Y&&Y.controls;if(!n||!e)return!1;let r=t.margin===void 0?.15:t.margin,i=Me(e,r)?se.area():null,a=je(e,r,i);if(!a||!a.x&&!a.y)return!1;if(ie&&cancelAnimationFrame(ie),ie=0,typeof matchMedia==`function`&&matchMedia(`(prefers-reduced-motion: reduce)`).matches||t.animate===!1){for(let t=0,o=a;t<6&&o&&(Math.abs(o.x)>.5||Math.abs(o.y)>.5);++t)n.panByAbsoluteOffset(o.x,o.y),n.redraw(),o=je(e,r,i);return!0}let o=0,s=()=>{let t=je(e,r,i);o+=1,!t||Math.abs(t.x)<=.5&&Math.abs(t.y)<=.5||o>40?(t&&(t.x||t.y)&&(n.panByAbsoluteOffset(t.x,t.y),n.redraw()),ie=0):(n.panByAbsoluteOffset(t.x/3,t.y/3),n.redraw(),ie=requestAnimationFrame(s))};return ie=requestAnimationFrame(s),!0}function je(e,t,n){let r=Fe(e);if(!r)return null;let i=s.getBoundingClientRect(),a=Math.min(i.width,i.height)*t,o=n&&n.anyHidden?n.nearest(r.x,r.y,a):null;return o||={x:yu(r.x,a,i.width-a),y:yu(r.y,a,i.height-a)},{x:o.x-r.x,y:o.y-r.y}}function Me(e,t){if(!se)return!1;let n=Fe(e);if(!n)return!1;let r=s.getBoundingClientRect(),i=Math.min(r.width,r.height)*t,a=yu(n.x,i,r.width-i),o=yu(n.y,i,r.height-i),c=Math.max(i,8);return se.coveredIn(Math.max(0,a-c),Math.max(0,o-c),Math.min(r.width,a+c),Math.min(r.height,o+c),c/2)}function Ne(e){return se?se.area(e):null}function Pe(e){let t=l.nodeLabel(e);return String(t==null||t===``?e.id:t)}function Fe(e){let t=V&&V.getBody(e.id)?V.getNodePosition(e.id):null;return t?Le(t.x,t.y||0,t.z||0):null}function Ie(){let e=we();if(!e)return{nodes:[],x:new Float32Array,y:new Float32Array,onScreen:new Uint8Array,width:0,height:0};let t=Kr(e);return t.nodes=k.nodes,t.sizes=k.sizes,t}function Le(e,t,n=0){De();let r={x:0,y:0,w:0,scale:0};return K.toScreen(e,t,n,r)?(r.scale=K.pixelsPerUnit(r.w),r):null}function Re(e,t,n){De();let r=[0,0,0];if(!n)return K.onPlane(e,t,Br,zr,r)?r:null;let i=[0,0,0];return K.forward(i)&&K.onPlane(e,t,n,i,r)?r:null}function ze(e,t){let n=Re(e,t);return n?{x:n[0],y:n[1],z:n[2]}:null}function Be(){z=!0,te.forEach(e=>e())}function Ve(e){B=!0,e&&e.forEach(e=>{e.changeType===`remove`&&e.node&&H.drop(e.node.id)}),He()}function He(){N=!0,e.renderFrame()}function Ue(e){e.off(`step`,he),e.simulator.off(`topology`,He)}function We(e,t,n){q.forEach(r=>{!r.under==!t&&!r.top==!n&&r.draw(e)})}function Ge(t,i){Je(),pt(i),n.depthMask(!0),n.clear(n.DEPTH_BUFFER_BIT);let a=J.modelViewProjection,o=l.blend===`add`;o&&n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE_MINUS_SRC_ALPHA),_.drawLines(D,x,v.texture,a,i,h,0),o&&n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA),k.boxed&&_.drawLines(O.edges,x,v.texture,a,i,h,1);let s=q.length?{gl:n,instancing:r,nodes:S,positions:x,mvp:a,drawContext:i,style:h,links:{outlines:v.texture,endShapes:D.endShapes,through:D.through},time:performance.now()}:null;We(s,!0,!1),g.draw(S,x,a,i,h,0),k.boxed||_.drawLines(O.edges,x,v.texture,a,i,h,1),We(s,!1,!1),_.drawHeads(D,x,v.texture,a,i,h,0),_.drawHeads(O.edges,x,v.texture,a,i,h,1),We(s,!0,!0),g.draw(O.nodes,x,a,i,h,1),We(s,!1,!0),(N||P||F||I||L||z||re)&&(re=!1,Promise.resolve().then(()=>e.renderFrame()))}function Ke(){return{count:0,ends:n.createBuffer(),colors:n.createBuffer(),arrows:null,looks:null,places:null,paths:null,look:new Float32Array([1,0,0,0]),path:new Float32Array(gn),curved:!1,routed:!1,heads:0,gap:0}}function qe(e,t,r){r?(e[t]||(e[t]=n.createBuffer()),cn(n,e[t],r)):(e[t]&&n.deleteBuffer(e[t]),e[t]=null)}function Je(){let e=N,t=A;Xe(),F&&it();let n={positions:I,camera:z,structure:e,nodes:A!==t},r=z;z=!1,ee.size&&ee.forEach(e=>e(n)),L&&dt(),I&&(Sr(V.simulator.store.pos,V.simulator.store.D,Math.min(V.simulator.store.n,S.count),x.data),x.hasDepth=V.simulator.store.D>=3,E+=1,x.hasDepth&&l.fog<1&&$e(),R=!0,I=!1,w.stale=!0),r&&(w.stale=!0),l.nodeRoom>0&&w.stale&&Qe(),R&&ft(),D.count&&v.stale&&Ye()}function Ye(){let e=x.rows;(!v.texture||v.rows!==e)&&(v.texture&&n.deleteTexture(v.texture),v.texture=ln(n,br,e),v.rows=e,v.data=new Float32Array(br*e*4));let t=v.data,r=Math.min(S.count,k.kinds.length),i=l.nodeRoom>0&&S.rooms?w.data:null;for(let e=0;e<r;++e)t[4*e]=k.shapes[2*e],t[4*e+1]=k.shapes[2*e+1],t[4*e+2]=k.outlines[e],t[4*e+3]=i?i[e]:0;let a=xr(r);n.bindTexture(n.TEXTURE_2D,v.texture),n.texSubImage2D(n.TEXTURE_2D,0,0,0,br,a,n.RGBA,n.FLOAT,t.subarray(0,br*a*4)),v.stale=!1}function Xe(){N&&=(B&&(B=!1,V.simulator.applyEdits()),P=F=I=L=!0,!1),P&&Ze()}function Ze(){let e=l.nodeSize,t=typeof e==`function`?e:()=>e,r=l.nodeColor===void 0?u.nodeColor:l.nodeColor,a=typeof r==`function`?r:null,s=a?u.nodeColor:r,c=l.nodeShape,d=Cr(o,V,a,t,s,typeof c==`function`?c:c?()=>c:null,l.nodeCorner),f=d.sizes.length;d.outlines=new Float32Array(f);for(let e=0;e<f;++e)d.outlines[e]=d.kinds[e]+(d.kinds[e]===i.box?d.corners[e]:0);if(f>S.rowCount){let e=new Float32Array(f);for(let t=0;t<f;++t)e[t]=t;cn(n,S.rows,e),S.rowCount=f}cn(n,S.shapes,d.shapes),cn(n,S.kinds,d.outlines),cn(n,S.colors,d.colors),S.count=f,A+=1,l.linkEnd&&(F=!0),S.rooms=null,v.stale=!0;let p=1/0;for(let e=0;e<f;++e)d.sizes[e]>0&&d.sizes[e]<p&&!(d.shapes[2*e+1]>0)&&(p=d.sizes[e]);d.minSize=Number.isFinite(p)?p:1;let m=1/0;for(let e=0;e<f;++e)d.sizes[e]>0&&d.sizes[e]<m&&(m=d.sizes[e]);d.smallest=Number.isFinite(m)?m:0,w.stale=!0,k=d,ut(f),P=!1,L=!0}function Qe(){let t=performance.now(),r=Math.max(400,20*w.ms)-(t-w.at);if(r>0&&S.rooms){w.timer||=setTimeout(()=>{w.timer=0,e.renderFrame()},r);return}w.stale=!1,w.at=t;let i=Math.min(S.count,k.sizes.length);if(!i)return;w.data.length<i&&(w.data=new Float32Array(i),w.reach=new Float32Array(i)),$e(),De();let a={x:0,y:0,w:1},o=K.toScreen(T.cx,T.cy,T.cz,a)?K.pixelsPerUnit(a.w):0,s=o>0?(l.nodeMinSize||0)/o:0,c=l.nodeRoom,u=k.sizes,d=w.reach,f=k.minSize||1;for(let e=0;e<i;++e)d[e]=Math.max(u[e],s*Math.sqrt(Math.max(u[e]/f,1)))/c;wa(x.data,i,u,d,x.hasDepth,w.data,w.cache);for(let e=0;e<i;++e)w.data[e]*=c;cn(n,C,w.data.subarray(0,i)),S.rooms=C,v.stale=!0,w.ms=performance.now()-t}function $e(){let e=x.data,t=Math.min(S.count,V?V.simulator.store.n:0),n=1/0,r=1/0,i=1/0,a=-1/0,o=-1/0,s=-1/0;for(let c=0,l=0;c<t;++c,l+=4){let t=e[l],c=e[l+1],u=e[l+2];t<n&&(n=t),t>a&&(a=t),c<r&&(r=c),c>o&&(o=c),u<i&&(i=u),u>s&&(s=u)}if(T.at=E,T.found=a>=n,!T.found)return;let c=T.box;c[0]=n,c[1]=r,c[2]=i,c[3]=a,c[4]=o,c[5]=s,T.cx=(n+a)/2,T.cy=(r+o)/2,T.cz=(i+s)/2,T.radius=.5*Math.hypot(a-n,o-r,s-i)}function et(){let e=ne.get(`nodeReach`),t=e?e():null;return{x:Math.max(k.extent.x,t?t.x:0),y:Math.max(k.extent.y,t?t.y:0)}}function tt(){if(!V||!S.count||!E||(T.at!==E&&$e(),!T.found))return null;let t=T.box,n=x.hasDepth?k.maxSize/2:0,r=et(),i=Math.max(r.x,n),a=Math.max(r.y,n),o=e.getDrawContext(),s=o.width/o.pixelRatio,c=o.height/o.pixelRatio,l=se&&se.last(),u=l&&l.largestRect();return{box:[t[0]-i,t[1]-a,t[2]-n,t[3]+i,t[4]+a,t[5]+n],round:x.hasDepth,smallest:k.smallest,free:u&&u.width>0&&u.height>0?u:{x:0,y:0,width:s,height:c}}}function nt(){let e=h.drawing,t=D.places&&!x.hasDepth;if(t&&V&&S.count&&E&&T.at!==E&&$e(),!t||!T.found){e[0]=e[1]=0,e[2]=e[3]=-1;return}let n=et(),r=T.box;e[0]=r[0]-n.x,e[1]=r[1]-n.y,e[2]=r[3]+n.x,e[3]=r[4]+n.y}function rt(){let e=h.fog;if(!x.hasDepth||!(l.fog<1)||!(T.radius>0)){e[0]=0,e[1]=1,e[2]=1;return}De();let t={x:0,y:0,w:1};K.toScreen(T.cx,T.cy,T.cz,t)&&(e[0]=t.w-T.radius,e[1]=t.w+T.radius,e[2]=l.fog)}function it(){let e=lt(),t=hn(l);y.of=at(),y.uploaded=0;let r=Sn(l.linkPath,l.linkCorner);b.paths=r;let i=Tr(o,V,e,u.linkColor,Ln(l.linkArrow),t.of,y.of,r.of);cn(n,D.ends,i.ends),cn(n,D.colors,i.colors),qe(D,`arrows`,i.heads?i.arrows:null),qe(D,`looks`,i.looks),qe(D,`places`,i.places);let a=r.of?ct(i.paths):r.curved;qe(D,`paths`,a?i.paths:null),D.path=O.edges.path=r.constant||new Float32Array(gn),D.curved=O.edges.curved=a,D.routed=O.edges.routed=r.of?wn(i.paths):r.routed,ot(),st(r.of&&a&&Cn(i.paths)?r.through:null),j=i,M+=1,D.heads=O.edges.heads=i.heads,t.constant&&(D.look=O.edges.look=t.constant),D.gap=O.edges.gap=En(l.linkGap),D.count=i.count,v.stale=!0,F=!1,L=!0}function at(){let e=l.linkEnd;if(!e)return null;let t=ne.get(`nodeEnd`);if(!t)throw Error(`linkEnd names where a link ends among the marks of a node, and no module gives nodes such ends: markNodes does (shape(kind, {end: name}))`);let n=new Map,r=[],a=(a,s,c)=>{for(let l=0;l<2;++l){let u=e(a,l?`to`:`from`),d=l?a.toId:a.fromId;if(u==null){s[c+2*l]=s[c+2*l+1]=0;continue}if(typeof u!=`string`)throw Error(`linkEnd of link ${a.fromId} → ${a.toId} gave ${String(u)} for its ${l?`to`:`from`} end: it gives the name of an end (shape(kind, {end: name})), or null for the node itself`);let p=d+`\0`+u,m=n.get(p);if(!m){let e=t(o.getNode(d),u);if(e.length>16)throw Error(`Node ${d} has ${e.length} shapes that are the end ${u}: a link chooses among 16 at most`);n.set(p,m=[r.length/8,e.length]),e.forEach(e=>{let t=f(e.kind===`disc`?`pill`:e.kind,!0),n=Math.min(e.width,e.height),a=t+(t===i.box&&n>0?Math.min(e.radius/n,.499):0),o=e.facing||[0,0];r.push(e.x,e.y,e.width,e.height,a,o[0],o[1],0)})}s[c+2*l]=m[0],s[c+2*l+1]=m[1]}};return a.data=r,a}function ot(){let e=y.of?y.of.data:null;if(D.endShapes=O.edges.endShapes=e&&e.length?y:null,!e||!e.length||e.length===y.uploaded)return;let t=xr(e.length/4);(!y.texture||y.rows!==t)&&(y.texture&&n.deleteTexture(y.texture),y.texture=ln(n,br,t),y.rows=t);let r=new Float32Array(br*t*4);r.set(e),n.bindTexture(n.TEXTURE_2D,y.texture),n.texSubImage2D(n.TEXTURE_2D,0,0,0,br,t,n.RGBA,n.FLOAT,r),y.uploaded=e.length}function st(e){if(D.through=O.edges.through=e&&e.length?b:null,!D.through)return;let t=xr(e.length/4);(!b.texture||b.rows!==t)&&(b.texture&&n.deleteTexture(b.texture),b.texture=ln(n,br,t),b.rows=t);let r=new Float32Array(br*t*4);r.set(e),n.bindTexture(n.TEXTURE_2D,b.texture),n.texSubImage2D(n.TEXTURE_2D,0,0,0,br,t,n.RGBA,n.FLOAT,r)}function ct(e){for(let t=0;t<e.length;t+=4)if(!Tn(e,t))return!0;return!1}function lt(){let e=l.linkColor===void 0?u.linkColor:l.linkColor;return typeof e==`function`?e:()=>e}function ut(e){let t=xr(e);if(t>a)throw Error(`The view draws at most ${br*a} nodes here`);U.length<e&&(U=new Uint8Array(Math.max(e,2*U.length)),W=[]),!(x.texture&&t<=x.rows)&&(x.texture&&n.deleteTexture(x.texture),x.texture=ln(n,br,t),x.rows=t,x.data=new Float32Array(br*t*4),U.fill(0),W=[],L=I=!0)}function dt(){let e=x.data;for(let t=0;t<W.length;++t)e[W[t]*4+3]=0;let t=pi(H,o,ke,U,W,_u);for(let n=0;n<t.rows.length;++n)e[t.rows[n]*4+3]=U[t.rows[n]];W=t.rows;let r=t.topNodes,i=new Float32Array(r.length),a=new Float32Array(2*r.length),s=new Uint32Array(r.length),c=new Float32Array(r.length);for(let e=0;e<r.length;++e)i[e]=r[e],c[e]=k.outlines[r[e]],a[2*e]=k.shapes[2*r[e]],a[2*e+1]=k.shapes[2*r[e]+1],s[e]=k.colors[r[e]];cn(n,O.nodes.rows,i),cn(n,O.nodes.shapes,a),cn(n,O.nodes.kinds,c),cn(n,O.nodes.colors,s),O.nodes.count=r.length;let d=lt(),f=D.heads?Ln(l.linkArrow):null,p=D.looks?hn(l).of:null,m=D.places?y.of:null,h=D.paths&&b.paths?b.paths.of:null,g=h?new Float32Array(t.topLinks.length*4):null,_=new Float32Array(t.topLinks.length*2),v=new Uint32Array(t.topLinks.length),S=f?new Float32Array(t.topLinks.length):null,C=p?new Float32Array(t.topLinks.length*4):null,w=m?new Float32Array(t.topLinks.length*4):null,T=0;t.topLinks.forEach(e=>{let t=ke(e.fromId),n=ke(e.toId);t<0||n<0||(_[2*T]=t,_[2*T+1]=n,v[T]=d(e)||u.linkColor,S&&(S[T]=f(e)),C&&p(e,C,4*T),w&&m(e,w,4*T),g&&h(e,g,4*T),T+=1)}),cn(n,O.edges.ends,_.subarray(0,2*T)),cn(n,O.edges.colors,v.subarray(0,T)),qe(O.edges,`arrows`,S&&S.subarray(0,T)),qe(O.edges,`looks`,C&&C.subarray(0,4*T)),qe(O.edges,`places`,w&&w.subarray(0,4*T)),qe(O.edges,`paths`,g&&g.subarray(0,4*T)),ot(),O.edges.count=T,L=!1,R=!0}function ft(){let e=xr(S.count);n.bindTexture(n.TEXTURE_2D,x.texture),n.texSubImage2D(n.TEXTURE_2D,0,0,0,br,e,n.RGBA,n.FLOAT,x.data.subarray(0,br*e*4)),R=!1}function pt(e){let t=e.pixelRatio||1;bu(p.pointedColor,h.pointedColor),bu(p.selectedColor,h.selectedColor),h.pointedSize[0]=p.pointedScale,h.pointedSize[1]=p.pointedMinSize*t,h.selectedSize[0]=p.selectedScale,h.selectedSize[1]=p.selectedMinSize*t,h.minSize=(l.nodeMinSize||0)*t,h.baseSize=k.minSize||1,h.litAlpha=p.litLinkAlpha,bu(p.litLinkColor||0,h.litColor),bu(p.pointedRing||0,h.pointedRing),bu(p.selectedRing||0,h.selectedRing),bu(p.focusedRing||0,h.focusedRing),bu(p.ringHalo||0,h.ringHalo),h.ringSize[0]=(p.ringGap||0)*t,h.ringSize[1]=(p.ringWidth||0)*t,rt(),nt(),h.dimAlpha=H.count(2)?p.dimAlpha:1}function mt(){g.dispose(),_.dispose(),v.texture&&n.deleteTexture(v.texture),y.texture&&n.deleteTexture(y.texture),b.texture&&n.deleteTexture(b.texture),clearTimeout(w.timer),[S.rows,S.shapes,S.kinds,S.colors,C,D.ends,D.colors,D.arrows,D.looks,D.places,D.paths,O.nodes.rows,O.nodes.shapes,O.nodes.kinds,O.nodes.colors,O.edges.ends,O.edges.colors,O.edges.arrows,O.edges.looks,O.edges.places,O.edges.paths].forEach(e=>n.deleteBuffer(e)),x.texture&&n.deleteTexture(x.texture),x.texture=null}function ht(){ie&&cancelAnimationFrame(ie),ae.slice().reverse().forEach(e=>e.result?e.result.dispose():ve(e)),X&&X.dispose(),Y&&Y.dispose(),se&&se.dispose(),s.style&&(s.style.cursor=oe),e.off(`transform`,Be),o.off(`changed`,Ve),V&&Ue(V),e.removeChild(J),mt()}}function yu(e,t,n){return e<t?t:e>n?n:e}function bu(e,t){t[0]=(e>>>24&255)/255,t[1]=(e>>>16&255)/255,t[2]=(e>>>8&255)/255,t[3]=(e&255)/255}function xu(){let e=new Map;return{on(t,n){if(typeof n!=`function`)throw Error(`view.on('${t}') needs a function`);e.has(t)||e.set(t,[]),e.get(t).push(n)},off(t,n){let r=e.get(t);if(!r)return;let i=r.indexOf(n);i>=0&&r.splice(i,1)},has(t){let n=e.get(t);return!!(n&&n.length)},emit(t,n){let r=e.get(t);return r&&r.slice().forEach(e=>e(n)),n}}}var Su=[0];for(let e=1;e<=90;e++)Su.push(e,-e);function Cu(e,t={}){let n=e.simulator,r=e.graph,i=n.store,a=i.D,o=t.size;if(typeof o!=`function`)throw Error(`Sizes need a size(node) function`);let s=t.room;if(s!==void 0&&typeof s!=`function`)throw Error(`room should be a function room(node)`);let c=typeof s==`function`,l=t.margin===void 0?1:t.margin;if(!(l>=0&&l<1/0))throw Error(`The margin between nodes should be a finite number that is not negative`);let u=t.stiffness===void 0?Tu:t.stiffness,d=t.pairs===void 0?`auto`:t.pairs;if(d!==`auto`&&d!==`grid`&&d!==`levels`)throw Error(`pairs should be auto, grid or levels`);i.define(`sizeHalf`,Float64Array,a,0),i.define(`sizeRound`,Float64Array,1,0),i.define(`sizeSide`,Float64Array,1,0),i.define(`sizeCharge`,Float64Array,1,1),c&&(i.define(`roomHalf`,Float64Array,a,0),i.define(`roomShift`,Float64Array,a,0),i.define(`roomRound`,Float64Array,1,0));let f=new Float64Array,p=0,m=new Float64Array,h=!1,g=Bu(a),_=null,v=null,y=[],b=n.settings.repulsionCharge;return t.charge!==!1&&(n.addNodeFormula(`sizeCharge`,{before:`repulsion`,formula:`sizeCharge = ${b} * ((unit + sizeSide) / unit)^1.5`}),n.repulsionCharge(`sizeCharge`),y.push(`sizeCharge`)),t.springs!==!1&&(n.addLinkFormula(`sizeSprings`,{replace:`springs`,formula:Lu(a),params:{tiny:wu}}),y.push(`sizeSprings`)),n.applyEdits(),w(),t.spread!==!1&&O(),n.on(`topology`,w),t.separate!==!1&&e.on(`stable`,j),{refresh:w,separate:M,overlaps:P,spread:O,turn:k,pack:A,pairs:()=>_,dispose(){e.off(`stable`,j),n.off(`topology`,w),y.forEach(e=>n.removeStage(e)),_&&n.removeStage(`sizePush`),t.charge!==!1&&n.repulsionCharge(b),[`sizeHalf`,`sizeRound`,`sizeSide`,`sizeCharge`].forEach(e=>i.remove(e)),c&&[`roomHalf`,`roomShift`,`roomRound`].forEach(e=>i.remove(e))}};function x(){return c?{half:i.roomHalf,round:i.roomRound,shift:h?i.roomShift:null}:{half:i.sizeHalf,round:i.sizeRound,shift:null}}function S(e){let t=i.pos;if(!e)return t;let n=i.n*a;m.length<n&&(m=new Float64Array(Math.max(n,(i.capacity||0)*a)));for(let r=0;r<n;r++)m[r]=t[r]+e[r];return m}function C(e,t){if(e===i.pos)return;let n=i.pos;for(let r=0,o=i.n*a;r<o;r++)n[r]=e[r]-t[r]}function w(){let e=i.sizeHalf,t=i.sizeRound,s=i.sizeSide,m=n.bodies,_=i.n;f.length<_&&(f=new Float64Array(Math.max(_,i.capacity||0)));let v=l*Math.sqrt(a)/2,y=0;for(let n=0;n<_;n++){let i=r.getNode(m[n].id),l=o(i),u=0,d=0;if(Array.isArray(l)){if(l.length!==a)throw Error(`A box in ${a} dimensions has ${a} sides, not ${l.length}`);for(let t=0;t<a;t++){if(!(l[t]>=0&&l[t]<1/0))throw Error(`A side of a node should be a finite number that is not negative`);e[n*a+t]=l[t]/2,u+=l[t],d+=l[t]*l[t]/4}t[n]=0,d=Math.sqrt(d)}else{let r=l??0;if(!(r>=0&&r<1/0))throw Error(`The size of a node should be a finite number, or an array of its sides`);for(let t=0;t<a;t++)e[n*a+t]=r/2;t[n]=1,u=r*a,d=r/2}s[n]=u/a,f[n]=d+v;let p=f[n];c&&(p=T(n,i,v)),p>y&&(y=p)}if(p=2*y,i.changed(`sizeHalf`),i.changed(`sizeRound`),i.changed(`sizeSide`),c){h=!1;let e=i.roomShift;for(let t=0;t<_*a;t++)e[t]!==0&&(h=!0);i.changed(`roomHalf`),i.changed(`roomShift`),i.changed(`roomRound`)}let b=g.assign(f,_,c?i.roomHalf:e,l);u>0&&E(d===`auto`?b>1?`levels`:`grid`:d)}function T(e,t,n){let r=i.roomHalf,o=i.roomShift,c=s(t);if(c==null){for(let t=0;t<a;t++)r[e*a+t]=i.sizeHalf[e*a+t],o[e*a+t]=0;return i.roomRound[e]=i.sizeRound[e],f[e]}if(!Array.isArray(c)||c.length!==2*a)throw Error(`A room in ${a} dimensions is [${a} lowest coordinates, ${a} highest], from the node's position`);let l=0,u=0,d=0;for(let t=0;t<a;t++){let n=c[t],i=c[a+t];if(!(n<=i&&n>-1/0&&i<1/0))throw Error(`A room goes from its lowest to its highest coordinate, both finite`);r[e*a+t]=(i-n)/2,o[e*a+t]=(i+n)/2,l+=r[e*a+t]*r[e*a+t],u+=o[e*a+t]*o[e*a+t],d+=i-n}return i.roomRound[e]=0,i.sizeSide[e]=d/a,f[e]=Math.sqrt(l)+n,f[e]+Math.sqrt(u)}function E(e){_!==e&&(_&&n.removeStage(`sizePush`),_=e,n.addPairFormula(`sizePush`,{radius:()=>p,params:{margin:l,hard:e=>u*e.springCoefficient(),tiny:wu},formula:c?zu(a):Ru(a),run:e===`levels`?D:void 0}))}function D(){let{half:e,round:t,shift:r}=x(),o=S(r),s=i.force,c=u*n.springCoefficient();g.build(o,i.n),g.forEachPair((n,r)=>{let i=n*a,u=r*a,d=t[n]&&t[r],f=0,p=1/0;for(let t=0;t<a;t++){let n=Math.abs(o[u+t]-o[i+t]);if(f+=n*n,d)continue;let r=e[i+t]+e[u+t]+l;if(n>=r)return;let a=r/(n>wu?n:wu);a<p&&(p=a)}if(f=Math.sqrt(f),f===0)return;let m=d?e[i]+e[u]+l:f*p;if(!(m>f))return;let h=c*(m-f)/f;for(let e=0;e<a;e++){let t=h*(o[u+e]-o[i+e]);s[i+e]-=t,s[u+e]+=t}},Eu)}function O(){let e=i.n;if(e<2)return 1;let{half:t,shift:n}=x(),r=S(n),o=i.pinned,s=new Float64Array(a);for(let t=0;t<e*a;t++)s[t%a]+=r[t]/e;let c=new Float64Array(a);for(let t=0;t<e*a;t++)c[t%a]+=(r[t]-s[t%a])*(r[t]-s[t%a])/e;let u=1;for(let e=0;e<a;e++)u*=Math.sqrt(12*c[e]);let d=0;for(let n=0;n<e;n++){let e=1;for(let r=0;r<a;r++)e*=2*t[n*a+r]+l;d+=e}let f=(Du*d/u)**(1/a);if(!(f>1)||!Number.isFinite(f))return 1;for(let t=0;t<e;t++)if(!o[t])for(let e=0;e<a;e++)r[t*a+e]=s[e]+(r[t*a+e]-s[e])*f;return C(r,n),i.changed(`pos`),f}function k(e,{gain:t=1.1}={}){let n=Array.isArray(e)?e[0]/e[1]:e;if(!(n>0&&n<1/0))throw Error(`turn() takes the shape of the frame: width / height, or [width, height]`);let r=i.n;if(a!==2||r<2)return 0;let o=i.pinned;for(let e=0;e<r;e++)if(o[e])return 0;let s=i.pos,{half:c,shift:l}=x(),u=0,d=0;for(let e=0;e<r;e++)u+=s[e*2]/r,d+=s[e*2+1]/r;let f=e=>{let t=Math.cos(e),i=Math.sin(e),a=1/0,o=-1/0,f=1/0,p=-1/0;for(let e=0;e<r;e++){let n=s[e*2]-u,r=s[e*2+1]-d,m=u+n*t-r*i+(l?l[e*2]:0),h=d+n*i+r*t+(l?l[e*2+1]:0);a=Math.min(a,m-c[e*2]),o=Math.max(o,m+c[e*2]),f=Math.min(f,h-c[e*2+1]),p=Math.max(p,h+c[e*2+1])}return Math.min(n/Math.max(o-a,1e-9),1/Math.max(p-f,1e-9))},p=f(0),m=0,h=p;for(let e of Su){let t=f(e*Math.PI/180);t>h*1.01&&(h=t,m=e)}if(h<t*p)return 0;let g=m*Math.PI/180,_=Math.cos(g),v=Math.sin(g);for(let e=0;e<r;e++){let t=s[e*2]-u,n=s[e*2+1]-d;s[e*2]=u+t*_-n*v,s[e*2+1]=d+t*v+n*_}return i.changed(`pos`),M(),g}function A(e=1,{gap:t}={}){let o=Array.isArray(e)?e[0]/e[1]:e;if(!(o>0&&o<1/0))throw Error(`pack() takes the shape of the frame: width / height, or [width, height]`);let s=t===void 0?n.settings.springLength:t;if(!(s>=0&&s<1/0))throw Error(`The gap between the parts should be a finite number that is not negative`);let c=i.n;if(a!==2||c<2)return 0;let l=i.pinned;for(let e=0;e<c;e++)if(l[e])return 0;let u=n.bodies,d=new Map;for(let e=0;e<c;e++)d.set(u[e].id,e);let f=new Int32Array(c);for(let e=0;e<c;e++)f[e]=e;let p=e=>{for(;f[e]!==e;)e=f[e]=f[f[e]];return e};r.forEachLink(e=>{let t=d.get(e.fromId),n=d.get(e.toId);t!==void 0&&n!==void 0&&(f[p(t)]=p(n))});let m=new Map,h=i.pos,{half:g,shift:_}=x();for(let e=0;e<c;e++){let t=p(e),n=m.get(t);n||m.set(t,n={rows:[],left:1/0,right:-1/0,low:1/0,high:-1/0}),n.rows.push(e);let r=h[e*2]+(_?_[e*2]:0),i=h[e*2+1]+(_?_[e*2+1]:0);n.left=Math.min(n.left,r-g[e*2]),n.right=Math.max(n.right,r+g[e*2]),n.low=Math.min(n.low,i-g[e*2+1]),n.high=Math.max(n.high,i+g[e*2+1])}if(m.size<2)return 0;let v=[...m.values()];v.forEach(e=>{e.width=e.right-e.left+s,e.height=e.high-e.low+s}),v.sort((e,t)=>t.height-e.height||t.width-e.width);let y=e=>{let t=[],n=0,r=0,i=0,a=0;for(let o of v)n>0&&n+o.width>e&&(r+=i,n=0,i=0),t.push([n,r]),n+=o.width,a=Math.max(a,n),i=Math.max(i,o.height);return{at:t,width:a-s,height:r+i-s}},b=0,S=0;v.forEach(e=>{b+=e.width,S=Math.max(S,e.width)});let C=null,w=-1/0;for(let e=0;e<=40;e++){let t=y(S*(b/S)**(e/40)*(1+1e-9)),n=Math.min(o/t.width,1/t.height);n>w*(1+1e-9)&&(w=n,C=t)}let T=v[0],E=(T.left+T.right)/2-C.width/2,D=(T.low+T.high)/2+C.height/2;return v.forEach((e,t)=>{let n=E+C.at[t][0]-e.left,r=D-C.at[t][1]-e.high;for(let t of e.rows)h[t*2]+=n,h[t*2+1]+=r}),i.changed(`pos`),v.length}function j(e){e&&M()}function M({maxSweeps:e=1e3}={}){if(i.n<2)return{sweeps:0,overlaps:0};let{half:t,round:n,shift:r}=x(),o=S(r),s=i.pinned,c=1e-9*p,u=0,d=0,f=0,m=0;for(;u<e;u++){let e=0;if(d=0,!f){let e=N(o,t,n);if(!e)break;m++,(e<Au||m===ju)&&(f=Mu,m=0)}else if(f--,g.build(o,i.n),g.forEachPair((r,i)=>{let u=r*a,f=i*a,p=n[r]&&n[i],m=1/0,h=-1,g=1,_=0;for(let e=0;e<a;e++){let n=o[f+e]-o[u+e];if(_+=n*n,p)continue;let r=t[u+e]+t[f+e]+l-Math.abs(n);if(r<=0)return;r<m&&(m=r,h=e,g=n>=0?1:-1)}if(p&&(_=Math.sqrt(_),m=t[u]+t[f]+l-_,m<=0))return;if(s[r]&&s[i]){d++;return}e++;let v=m+c,y=s[r]?0:s[i]?1:.5;if(h>=0)o[u+h]-=g*v*y,o[f+h]+=g*v*(1-y);else if(_>0)for(let e=0;e<a;e++){let t=(o[f+e]-o[u+e])/_*v;o[u+e]-=t*y,o[f+e]+=t*(1-y)}else o[u]-=v*y,o[f]+=v*(1-y)}),!e)break}return u&&(C(o,r),i.changed(`pos`)),{sweeps:u,overlaps:u<e?d:P()}}function N(e,t,n){let r=i.n,o=i.pinned;(!v||v.parent.length<r)&&(v={parent:new Int32Array(r),count:new Int32Array(r),center:new Float64Array(r*a),need:new Float64Array(r*a),pairs:new Int32Array(r*a)});let{parent:s,count:c,center:u,need:d,pairs:f}=v;for(let e=0;e<r;e++)s[e]=e;let p=e=>{for(;s[e]!==e;)s[e]=s[s[e]],e=s[e];return e},m=[],h=new Float64Array(a).fill(1),_=!1;if(g.build(e,r),g.forEachPair((r,i)=>{let c=r*a,u=i*a,d=n[r]&&n[i],f=-1,g=1/0,v=0;for(let n=0;n<a;n++){let r=Math.abs(e[u+n]-e[c+n]);if(v+=r*r,d)continue;let i=t[c+n]+t[u+n]+l;if(r>=i)return;(f<0||i-r<g)&&(g=i-r,f=n)}let y;if(d){v=Math.sqrt(v);let e=t[c]+t[u]+l;if(v>=e)return;y=e/v}else{let n=Math.abs(e[u+f]-e[c+f]);y=(t[c+f]+t[u+f]+l)/n}if(s[p(r)]=p(i),y<=ku?m.push(r,f,y<Ou?y:Ou):_=!0,!(o[r]&&o[i]))for(let e=0;e<a;e++)(f<0||f===e)&&y>h[e]&&(h[e]=y)}),!m.length)return+!!_;if(h.every(e=>e<=Nu)){let t=new Float64Array(a);for(let n=0;n<r*a;n++)t[n%a]+=e[n]/r;for(let n=0;n<r;n++)if(!o[n])for(let r=0;r<a;r++)e[n*a+r]=t[r]+(e[n*a+r]-t[r])*h[r]*(1+1e-9);return 1}c.fill(0,0,r),u.fill(0,0,r*a),d.fill(0,0,r*a),f.fill(0,0,r*a);for(let t=0;t<r;t++){let n=p(t);c[n]++;for(let r=0;r<a;r++)u[n*a+r]+=e[t*a+r]}for(let e=0;e<m.length;e+=3){let t=p(m[e]),n=m[e+1];for(let r=0;r<a;r++)n>=0&&n!==r||(d[t*a+r]+=m[e+2],f[t*a+r]++)}let y=1;for(let t=0;t<r;t++){let n=p(t);if(!(c[n]<3||o[t]))for(let r=0;r<a;r++){if(!f[n*a+r])continue;let i=d[n*a+r]/f[n*a+r],o=u[n*a+r]/c[n];e[t*a+r]=o+(e[t*a+r]-o)*i,i>y&&(y=i)}}return y}function P(){if(i.n<2)return 0;let{half:e,round:t,shift:n}=x(),r=S(n),o=0;return g.build(r,i.n),g.forEachPair((n,i)=>{let s=n*a,c=i*a;if(t[n]&&t[i]){let t=0;for(let e=0;e<a;e++)t+=(r[c+e]-r[s+e])*(r[c+e]-r[s+e]);e[s]+e[c]+l-Math.sqrt(t)>0&&o++}else{for(let t=0;t<a;t++)if(e[s+t]+e[c+t]+l-Math.abs(r[c+t]-r[s+t])<=0)return;o++}}),o}}var wu=1e-12,Tu=1,Eu=48,Du=2,Ou=1.5,ku=8,Au=1.1,ju=8,Mu=3,Nu=1.03,Pu=e=>Array.from({length:e},(e,t)=>t),Fu=(e,t)=>`dot(${e}, axis(${t}))`,Iu=e=>e.reduce((e,t)=>`min(${e}, ${t})`);function Lu(e){let t=Pu(e),n=[`d = pos_j - pos_i`];for(let e of t)n.push(`a${e} = max(abs(${Fu(`d`,e)}), tiny)`);for(let e of[`i`,`j`]){let r=Iu(t.map(t=>`${Fu(`sizeHalf_${e}`,t)} / a${t}`));n.push(`reach${e} = sizeRound_${e} > 0.5 ? ${Fu(`sizeHalf_${e}`,0)} : r * ${r}`)}return n.push(`pull = coefficient * (r - length - reachi - reachj)`),n.join(`; `)}function Ru(e){let t=Pu(e),n=[`d = pos_j - pos_i`];for(let e of t)n.push(`h${e} = ${Fu(`sizeHalf_i`,e)} + ${Fu(`sizeHalf_j`,e)} + margin`),n.push(`a${e} = max(abs(${Fu(`d`,e)}), tiny)`);let r=Iu(t.map(e=>`h${e} / a${e}`));return n.push(`need = (sizeRound_i > 0.5 && sizeRound_j > 0.5) ? h0 : r * ${r}`),n.push(`push = hard * max(0, need - r)`),n.join(`; `)}function zu(e){let t=Pu(e),n=[`c = pos_j + roomShift_j - pos_i - roomShift_i`,`rc = max(length(c), tiny)`];for(let e of t)n.push(`h${e} = ${Fu(`roomHalf_i`,e)} + ${Fu(`roomHalf_j`,e)} + margin`),n.push(`a${e} = max(abs(${Fu(`c`,e)}), tiny)`);let r=Iu(t.map(e=>`h${e} / a${e}`));return n.push(`need = (roomRound_i > 0.5 && roomRound_j > 0.5) ? h0 : rc * ${r}`),n.push(`s = hard * max(0, need - rc) / rc`),n.push(`force_i -= s * c`),n.push(`force_j += s * c`),n.join(`; `)}function Bu(e){let t=3**e,n=new Int32Array(t*e);for(let r=0;r<t;r++)for(let t=0,i=r;t<e;t++,i=i/3|0)n[r*e+t]=i%3-1;let r=(t-1)/2,i=new Int8Array,a=new Float64Array(Vu*e),o=[],s=[],c=0,l=new Int32Array,u=new Int32Array,d=new Int32Array,f=new Int32Array(1),p=new Int32Array,m=0,h=null,g=null,_=0,v=0,y=new Int32Array(e),b=new Int32Array(e),x=new Int32Array(e);return{assign:S,build:C,forEachPair:T};function S(n,r,l,u){i.length<r&&(i=new Int8Array(n.length));let d=0;for(let e=0;e<r;e++)n[e]>d&&(d=n[e]);let f=Vu-1,p=new Int32Array(Vu);a.fill(0),g=l,_=u;for(let t=0;t<r;t++){if(!(n[t]>0)){i[t]=-1;continue}let r=Math.max(0,f-Math.floor(Math.log2(d/n[t])));i[t]=r,p[r]++;for(let n=0;n<e;n++){let i=2*l[t*e+n]+u;i>a[r*e+n]&&(a[r*e+n]=i)}}c=0;for(let t=0;t<Vu;t++){o[t]=[],s[t]=[],p[t]&&c++;for(let n=0;n<e;n++)t>0&&a[(t-1)*e+n]>a[t*e+n]&&(a[t*e+n]=a[(t-1)*e+n]),p[t]&&!(a[t*e+n]>0)&&(a[t*e+n]=2*d)}for(let n=0;n<Vu;n++)if(p[n])for(let r=n+1;r<Vu;r++){if(!p[r])continue;let i=p[r];for(let t=0;t<e;t++)i*=a[r*e+t]/a[n*e+t]+2;let c=p[n]*t;i<=4*c?s[r].push(n):o[n].push(r)}return c}function C(t,n){h=t,v=n,l.length<v*e&&(l=new Int32Array(v*e),u=new Int32Array(v),d=new Int32Array(v));let r=1;for(;r<2*v;)r*=2;f.length===r+1?f.fill(0):(f=new Int32Array(r+1),p=new Int32Array(r)),m=r-1;for(let t=0;t<v;t++){let n=i[t];if(n<0)continue;for(let r=0;r<e;r++)l[t*e+r]=Math.floor(h[t*e+r]/a[n*e+r]);let r=w(l,t*e,n);u[t]=r,f[r+1]+=1}for(let e=0;e<r;e++)f[e+1]+=f[e];p.set(f.subarray(0,r));for(let e=0;e<v;e++)i[e]>=0&&(d[p[u[e]]++]=e)}function w(t,n,r){let i=374761393^Math.imul(r+1,2654435761);for(let r=0;r<e;r++)i=Math.imul(i^t[n+r],668265261),i^=i>>>15;return i&m}function T(c,u=1/0){for(let d=0;d<v;d++){let f=i[d];if(f<0)continue;let p=d*e,m=0;for(let i=r;i<t;i++){for(let t=0;t<e;t++)y[t]=l[p+t]+n[i*e+t];m=E(c,d,f,i===r?d:-1,m,u)}let v=o[f];for(let r=0;r<v.length&&m<=u;r++){let i=v[r];for(let t=0;t<e;t++)b[t]=Math.floor(h[p+t]/a[i*e+t]);for(let r=0;r<t;r++){for(let t=0;t<e;t++)y[t]=b[t]+n[r*e+t];m=E(c,d,i,-1,m,u)}}let S=s[f];for(let t=0;t<S.length&&m<=u;t++){let n=S[t];for(let t=0;t<e;t++){let r=a[n*e+t],i=g[p+t]+(_+r)/2;b[t]=Math.floor((h[p+t]-i)/r),x[t]=Math.floor((h[p+t]+i)/r),y[t]=b[t]}for(;;){m=E(c,d,n,-1,m,u);let t=0;for(;t<e&&!(++y[t]<=x[t]);t++)y[t]=b[t];if(t===e)break}}}}function E(t,n,r,a,o,s){if(o>s)return o;let c=w(y,0,r);for(let u=f[c],p=f[c+1];u<p;u++){let c=d[u];if(i[c]!==r||c<=a)continue;let f=!0;for(let t=0;t<e;t++)l[c*e+t]!==y[t]&&(f=!1);if(f){if(++o>s)return o;t(n,c)}}return o}}var Vu=32;export{Zt as $,wo as A,ja as B,Go as C,ko as D,Oo as E,Da as F,Ln as G,_a as H,Ma as I,En as J,zn as K,Aa as L,Ja as M,Ia as N,So as O,Fa as P,Dn as Q,ka as R,ms as S,Ao as T,ga as U,wa as V,wr as W,hn as X,On as Y,Sn as Z,zs as _,Il as a,b as at,ls as b,sl as c,zc as d,Xt as et,kc as f,lc as g,Nc as h,Ql as i,y as it,mo as j,Co as k,Uc as l,Mc as m,vu as n,vt as nt,Lc as o,S as ot,Rc as p,_n as q,su as r,yt as rt,Kc as s,Cu as t,bt as tt,Fc as u,rs as v,jo as w,ps as x,hs as y,Oa as z};