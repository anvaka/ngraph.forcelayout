var e={disc:0,pill:0,box:1,rect:2,ellipse:3,diamond:4,hexagon:5,triangle:6},t={circle:`disc`,square:`rect`,rectangle:`rect`,rhombus:`diamond`},n=[`disc`,`pill`,`box`,`rect`,`ellipse`,`diamond`,`hexagon`,`triangle`],r=[`disc`,`box`,`rect`,`ellipse`,`diamond`,`hexagon`,`triangle`];function i(n,r){let i=typeof n==`string`?t[n]||n:``;return Object.prototype.hasOwnProperty.call(e,i)?i===`disc`&&r?e.ellipse:i===`ellipse`&&!r?e.disc:e[i]:r?e.box:e.disc}function a(t,n){return t===e.disc?n?`pill`:`disc`:r[t]||`disc`}function o(t,n,r,i){let a=2*Math.min(n,r);return t===e.disc?.5*a:t===e.box?Math.min(Math.max(+i||0,0),.5)*a:0}function s(t,n,r,i,a,o=0){if(t<=e.rect){let e=Math.abs(n)-i+o,t=Math.abs(r)-a+o;return Math.hypot(Math.max(e,0),Math.max(t,0))+Math.min(Math.max(e,t),0)-o}if(t===e.ellipse){let e=Math.hypot(n/i,r/a),t=Math.hypot(n/(i*i),r/(a*a));return t>0?e*(e-1)/t:-Math.min(i,a)}let s=Math.abs(n),c=Math.abs(r),l,u;return t===e.diamond?(l=f(s,c,i,0,0,a),u=p(s,c,i,0,0,a)>0):t===e.hexagon?(l=Math.min(f(s,c,i,0,.5*i,a),f(s,c,.5*i,a,0,a)),u=c<a&&p(s,c,i,0,.5*i,a)>0):(l=Math.min(f(s,r,i,-a,0,a),f(s,r,0,-a,i,-a)),u=r>-a&&p(s,r,i,-a,0,a)>0),u?-l:l}function c(t,n,r,i,a,o=0){let c=Math.hypot(n,r);if(!(c>0)||!(i>0)||!(a>0))return 0;let d=n/c,f=r/c;if(t<=e.rect)return l(Math.abs(d),Math.abs(f),i,a,Math.min(o,i,a));let p=0,m=Math.hypot(i,a);for(let e=0;e<u;++e){let e=.5*(p+m);s(t,d*e,f*e,i,a,o)<0?p=e:m=e}return .5*(p+m)}function l(e,t,n,r,i){let a=Math.min(e>0?n/e:1/0,t>0?r/t:1/0),o=n-i,s=r-i;if(i>0&&e*a>o&&t*a>s){let n=e*o+t*s;a=n+Math.sqrt(Math.max(n*n-o*o-s*s+i*i,0))}return a}var u=16;function d(t,n,r,i,a,o=0){let s=n?a:i,c=n?i:a;if(!(s>0)||!(c>0)||!(Math.abs(r)<c))return null;let l=Math.abs(r)/c,u;if(t<=e.rect){let e=Math.min(Math.max(o,0),i,a),t=Math.abs(r)-(c-e);u=t>0?s-e+Math.sqrt(Math.max(e*e-t*t,0)):s}else if(t===e.ellipse)u=s*Math.sqrt(Math.max(1-l*l,0));else if(t===e.diamond)u=s*(1-l);else if(t===e.hexagon)u=n?s*Math.min(1,2*(1-l)):s*(1-.5*l);else{if(n)return[-a,a*(1-2*l)];u=.5*i*(1-r/a)}return[-u,u]}function f(e,t,n,r,i,a){let o=i-n,s=a-r,c=e-n,l=t-r,u=Math.min(Math.max((c*o+l*s)/(o*o+s*s),0),1);return Math.hypot(c-o*u,l-s*u)}function p(e,t,n,r,i,a){return(i-n)*(t-r)-(a-r)*(e-n)}function m(t,n,r,i,a){return t===e.diamond?[n+i,r,n,r-a,n-i,r,n,r+a]:t===e.hexagon?[n+i,r,n+.5*i,r-a,n-.5*i,r-a,n-i,r,n-.5*i,r+a,n+.5*i,r+a]:t===e.triangle?[n,r-a,n+i,r+a,n-i,r+a]:null}var h=[[1,1,0],[1,1,0],[1,1,0],[.85,.7,0],[.7,.5,0],[.8,.75,0],[.55,.5,-.2]];function g(e){return h[e]||h[0]}var _=`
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
`,v=`
  float borderAlong(float kind, vec2 toward, vec3 shape) {
    float near = 0.0, far = length(shape.xy);
    if (min(shape.x, shape.y) <= 0.0) return 0.0;
    // A box with round corners (a circle, a pill, a rect): where the ray leaves the box, or the
    // circle of the corner it passes (as roundedBorder() in JS)
    if (kind < 2.5) {
      vec2 a = abs(toward);
      float radius = min(shape.z, min(shape.x, shape.y));
      float t = min(a.x > 0.0 ? shape.x / a.x : 1e20, a.y > 0.0 ? shape.y / a.y : 1e20);
      vec2 c = shape.xy - radius;
      if (radius > 0.0 && a.x * t > c.x && a.y * t > c.y) {
        float b = dot(a, c);
        t = b + sqrt(max(b * b - dot(c, c) + radius * radius, 0.0));
      }
      return t;
    }
    for (int i = 0; i < ${u}; i++) {
      float middle = 0.5 * (near + far);
      if (shapeDistance(kind, toward * middle, shape) < 0.0) near = middle;
      else far = middle;
    }
    return 0.5 * (near + far);
  }
`,y=`
  vec2 borderAcross(float kind, float axis, float u, vec3 shape) {
    float along = axis > 0.5 ? shape.y : shape.x, across = axis > 0.5 ? shape.x : shape.y;
    if (min(along, across) <= 0.0 || abs(u) >= across) return vec2(1.0, -1.0);
    float t = abs(u) / across, reach;
    if (kind < 2.5) {
      float r = clamp(shape.z, 0.0, min(shape.x, shape.y));
      float into = abs(u) - (across - r);
      reach = into > 0.0 ? along - r + sqrt(max(r * r - into * into, 0.0)) : along;
    } else if (kind < 3.5) {
      reach = along * sqrt(max(1.0 - t * t, 0.0));
    } else if (kind < 4.5) {
      reach = along * (1.0 - t);
    } else if (kind < 5.5) {
      reach = axis > 0.5 ? along * min(1.0, 2.0 * (1.0 - t)) : along * (1.0 - 0.5 * t);
    } else {
      if (axis > 0.5) return vec2(-shape.y, shape.y * (1.0 - 2.0 * t));
      reach = 0.5 * shape.x * (1.0 - u / shape.y);
    }
    return vec2(-reach, reach);
  }
`;export{n as a,c,g as d,s as f,e as i,o as l,m,y as n,_ as o,a as p,v as r,d as s,t,i as u};