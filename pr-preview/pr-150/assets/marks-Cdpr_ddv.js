import{A as e,M as t,N as n,a as r,d as i,f as a,k as o,l as s,m as c,n as l,o as u,p as d,r as f,t as p,u as m}from"./sizes-CCei-Byr.js";import{n as h,r as g,t as _}from"./navigate-CPASex-k.js";import{n as v,r as y,t as b}from"./board-ocg4tq5p.js";var x={rain:`<path d="M7 15a4 4 0 0 1 .4-8A5.5 5.5 0 0 1 18 8.5 3.3 3.3 0 0 1 17.5 15z"/><path d="M8 18l-1 3M12 18l-1 3M16 18l-1 3"/>`,snow:`<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9"/><path d="M9.5 4.5 12 6l2.5-1.5M9.5 19.5 12 18l2.5 1.5"/>`,surge:`<path d="M2 8c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/><path d="M2 13c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/><path d="M2 18c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/>`,paving:`<rect x="3" y="5" width="18" height="14" rx="1"/><path d="M3 12h18M9 5v7M15 12v7"/>`,trees:`<path d="M12 3 5 14h14z"/><path d="M12 14v7"/><path d="M4 21h16"/>`,soil:`<path d="M12 3c3 4.5 6 7.5 6 11a6 6 0 0 1-12 0c0-3.5 3-6.5 6-11z"/><path d="M9 15a3 3 0 0 0 3 3"/>`,runoff:`<path d="M7 3c1.7 2.5 3 4 3 5.5a3 3 0 0 1-6 0C4 7 5.3 5.5 7 3z"/><path d="M4 17h14"/><path d="M15 14l3 3-3 3"/>`,drains:`<circle cx="12" cy="12" r="9"/><path d="M8 7.5v9M12 6v12M16 7.5v9"/>`,sewer:`<path d="M3 6h11a4 4 0 0 1 4 4v3"/><path d="M3 11h9a2 2 0 0 1 2 2"/><path d="M16 17v1M16 21v.01"/>`,river:`<path d="M12 3v9M8 7l4-4 4 4"/><path d="M2 17c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/>`,streets:`<path d="M5 12l1.5-4.5A2 2 0 0 1 8.4 6h7.2a2 2 0 0 1 1.9 1.5L19 12"/><rect x="3" y="12" width="18" height="5" rx="1"/><path d="M2 21c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/>`,homes:`<path d="M3 11l9-7 9 7"/><path d="M5 9.5V20h14V9.5"/><path d="M10 20v-5h4v5"/>`,power:`<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>`,roads:`<path d="M12 3l6 17H6z"/><path d="M8.6 12h6.8M7.3 16h9.4"/><path d="M4 20h16"/>`,water:`<path d="M6 3h12l-1.5 18h-9z"/><path d="M9.5 9.5l5 5M14.5 9.5l-5 5"/>`,mold:`<circle cx="8" cy="9" r="3"/><circle cx="16" cy="7" r="2"/><circle cx="15" cy="16" r="4"/><circle cx="6" cy="17" r="1.5"/>`,illness:`<path d="M10 14V5a2 2 0 0 1 4 0v9a4 4 0 1 1-4 0z"/><path d="M12 9v8"/>`,schools:`<path d="M4 5a2 2 0 0 1 2-2h13v15H6a2 2 0 0 0-2 2z"/><path d="M4 20a2 2 0 0 0 2 2h13v-4"/>`,costs:`<circle cx="12" cy="12" r="9"/><path d="M15 9h-4a2 2 0 0 0 0 4h2a2 2 0 0 1 0 4H9M12 6v2M12 16v2"/>`,crops:`<path d="M12 21v-9"/><path d="M12 12C12 8 9 6 5 6c0 4 3 6 7 6z"/><path d="M12 15c0-3 2.5-5 6-5 0 3-2.5 5-6 5z"/>`},S=e=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="96" height="96" fill="none" stroke="#000" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${e}</svg>`,C={weather:{name:`Weather`,color:2092236799},land:{name:`Land`,color:3652742399},water:{name:`Water ways`,color:1607516415},harm:{name:`Harm`,color:4086472703}},w=[[`rain`,`Heavy rain`,`weather`],[`snow`,`Snowmelt`,`weather`],[`surge`,`Storm surge`,`weather`],[`paving`,`Paved ground`,`land`],[`trees`,`Fewer trees`,`land`],[`soil`,`Soaked soil`,`land`],[`runoff`,`Runoff`,`water`],[`drains`,`Blocked drains`,`water`],[`sewer`,`Sewers overflow`,`water`],[`river`,`River rises`,`water`],[`streets`,`Streets flood`,`harm`],[`homes`,`Homes flood`,`harm`],[`power`,`Power cut`,`harm`],[`roads`,`Roads close`,`harm`],[`water`,`Unsafe water`,`harm`],[`mold`,`Mold`,`harm`],[`illness`,`Illness`,`harm`],[`schools`,`Schools close`,`harm`],[`costs`,`Repair costs`,`harm`],[`crops`,`Crops lost`,`harm`]],T=[[`rain`,`runoff`],[`rain`,`soil`],[`rain`,`river`],[`snow`,`river`],[`snow`,`soil`],[`surge`,`river`],[`surge`,`homes`],[`paving`,`runoff`],[`trees`,`runoff`],[`trees`,`soil`],[`soil`,`river`],[`soil`,`crops`],[`runoff`,`drains`],[`runoff`,`sewer`],[`runoff`,`streets`],[`drains`,`streets`],[`sewer`,`streets`],[`sewer`,`water`],[`river`,`homes`],[`river`,`streets`],[`river`,`crops`],[`streets`,`roads`],[`streets`,`homes`],[`homes`,`power`],[`homes`,`mold`],[`homes`,`costs`],[`mold`,`illness`],[`water`,`illness`],[`power`,`schools`],[`roads`,`schools`],[`illness`,`costs`],[`crops`,`costs`]];function E(e){for(let[t,n,r]of w)e.addNode(t,{label:n,kind:r,icon:S(x[t])});for(let[t,n]of T)e.addLink(t,n)}var D=[[`Starting position`,``],[`King's Pawn`,`1. e4`],[`Queen's Pawn`,`1. d4`],[`English Opening`,`1. c4`],[`Open Game`,`1. e4 e5`],[`Sicilian Defense`,`1. e4 c5`],[`French Defense`,`1. e4 e6`],[`Caro-Kann Defense`,`1. e4 c6`],[`Ruy Lopez`,`1. e4 e5 2. Nf3 Nc6 3. Bb5`],[`Italian Game`,`1. e4 e5 2. Nf3 Nc6 3. Bc4`],[`King's Gambit`,`1. e4 e5 2. f4`],[`Najdorf Variation`,`1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 a6`],[`Dragon Variation`,`1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 g6`],[`Queen's Gambit`,`1. d4 d5 2. c4`],[`Slav Defense`,`1. d4 d5 2. c4 c6`],[`Queen's Gambit Declined`,`1. d4 d5 2. c4 e6`],[`King's Indian Defense`,`1. d4 Nf6 2. c4 g6`],[`Nimzo-Indian Defense`,`1. d4 Nf6 2. c4 e6 3. Nc3 Bb4`]],O=e=>e.split(/\s+/).filter(e=>e&&!/^\d+\.$/.test(e)),k={start:{name:`Start`,color:3116618495},e4:{name:`1. e4`,color:2092236799},d4:{name:`1. d4`,color:3652742399},c4:{name:`1. c4`,color:1607516415}};function A(e){let t=D.map(([e,t])=>({id:`opening:`+(t||`start`),label:e,moves:t,plies:O(t)}));for(let n of t)e.addNode(n.id,{label:n.label,moves:n.moves,family:n.plies[0]||`start`});for(let n of t){let r=null;for(let e of t)e===n||e.plies.length>=n.plies.length||e.plies.every((e,t)=>n.plies[t]===e)&&(!r||e.plies.length>r.plies.length)&&(r=e);r&&e.addLink(r.id,n.id)}}function j(e){let{icon:t,label:n}=e.data,r=m(t,{size:5,tint:`auto`}),o=u(a(`disc`),r,1.6),s=c(n,{size:2.2});return i(s,o,`bottom`,{gap:.7}),o}function M(e){let{icon:t,label:n}=e.data,r=m(t,{size:3,tint:`auto`}),i=c(n,{size:2.2}),o=d(`right`,[r,i],{gap:.8});return u(a(`pill`),o,[1.6,.7])}var N=e=>t=>{let{label:n}=t.data,r=c(n,{size:2.2,weight:600}),i=c(e(t),{size:1.6}),o=d(`down`,[r,i],{gap:.2,align:`start`});return u(a(`box`),o,[1.4,.9])},P=(e,t)=>n=>{let r=e(n),o=t(n);if(o>0){let e=c(o,{size:1.5,weight:700}),t=a(`disc`,{color:3846721023}),n=u(t,e,.3);i(n,r,`top-right`)}return r},F=e=>t=>{let n=m(e(t),{size:14}),r=c(t.data.label,{size:1.8}),i=d(`down`,[n,r],{gap:.6});return u(a(`rect`),i,.7)},I=`// The looks of the marks page. Each is a function of a node that makes the node's marks and
// returns its port, the shape its links end at. The page shows the code of each look from this
// file, between its region comments (so its lines are short).
import {shape, text, picture, around, stack, pin} from 'ngraph.forcelayout.view';

//#region iconAndName
// The icon in a disc, the name under it
export function iconAndName(node) {
  let {icon, label} = node.data;
  let pictogram = picture(icon, {size: 5, tint: 'auto'});
  let disc = around(shape('disc'), pictogram, 1.6);
  let name = text(label, {size: 2.2});
  pin(name, disc, 'bottom', {gap: 0.7});
  return disc;
}
//#endregion

//#region iconBesideName
// The icon beside the name, both in a pill
export function iconBesideName(node) {
  let {icon, label} = node.data;
  let pictogram = picture(icon, {size: 3, tint: 'auto'});
  let name = text(label, {size: 2.2});
  let row = stack('right', [pictogram, name], {gap: 0.8});
  return around(shape('pill'), row, [1.6, 0.7]);
}
//#endregion

//#region twoLines
// Two lines in a box: the name, and a word about it
export const twoLines = about => node => {
  let {label} = node.data;
  let name = text(label, {size: 2.2, weight: 600});
  let more = text(about(node), {size: 1.6});
  let lines = stack('down', [name, more],
    {gap: 0.2, align: 'start'});
  return around(shape('box'), lines, [1.4, 0.9]);
};
//#endregion

//#region withBadge
// Any look, and a badge on the corner of its port
export const withBadge = (look, count) => node => {
  let port = look(node);
  let n = count(node);
  if (n > 0) {
    let number = text(n, {size: 1.5, weight: 700});
    let red = shape('disc', {color: 0xe5484dff});
    let badge = around(red, number, 0.3);
    pin(badge, port, 'top-right');
  }
  return port;
};
//#endregion

//#region boardCard
// A chess position on a card, its name under the board
export const boardCard = boardOf => node => {
  let board = picture(boardOf(node), {size: 14});
  let name = text(node.data.label, {size: 1.8});
  let card = stack('down', [board, name], {gap: 0.6});
  return around(shape('rect'), card, 0.7);
};
//#endregion
`,L=`const marks = nodeMarks(look);
const layout = createLayout(graph);
addSizes(layout, {
  size: marks.size,  // the port, where links end
  room: marks.room,  // around all of a node's marks
  margin: 1.5
});
const view = createView(scene, {
  graph, layout, linkArrow: true
});
// (it gives the view the ports' sizes and shapes)
view.use(markNodes, {marks});`;n(document.createElement(`canvas`))?v(`./pieces/cburnett/`).catch(()=>{}).then(R):document.body.classList.add(`no-webgl`);function R(){let n=o(),i=e=>{let t=0;return n.forEachLinkedNode(e.id,()=>{t+=1},!0),t},a=new Map,c=[{id:`icon`,title:`Icon in a disc, name under it`,graph:`floods`,region:`iconAndName`,look:j},{id:`pill`,title:`Icon beside the name`,graph:`floods`,region:`iconBesideName`,look:M},{id:`lines`,title:`Two lines in a box`,graph:`floods`,region:`twoLines`,use:`twoLines(node => kindName(node))`,look:N(e=>C[e.data.kind].name)},{id:`badge`,title:`A badge on another look`,graph:`floods`,region:`withBadge`,use:`// the number of effects, on the first look
withBadge(iconAndName, effectsOf)`,look:P(j,i)},{id:`card`,title:`A chess board on a card`,graph:`openings`,region:`boardCard`,use:`boardCard(node => drawBoardOf(node))`,look:F(e=>{if(!a.has(e.id)){let t=y(e.data.moves);a.set(e.id,(e,n)=>b(e,n,t))}return a.get(e.id)})}],u=new URLSearchParams(location.search).get(`look`),d=c.find(e=>e.id===u)||c[0],m=``,v=0;U(d.graph);let x=s(e=>d.look(e)),S=e(n,{springLength:8}),w=p(S,{size:x.size,room:x.room,margin:1.5,separate:!1}),T=document.getElementById(`cnv`),D=t(T,{wglContextOptions:{antialias:!1}});D.setClearColor(14/255,22/255,36/255,1);let O=l(D,{graph:n,layout:S,linkArrow:!0,nodeColor:e=>(e.data.kind?C[e.data.kind]:k[e.data.family]).color}),I=O.use(r,{marks:x}),R=O.use(f);O.use(g),O.use(h,{box:!1}),O.use(_,{label:`A network of causes and effects; each node is made of marks`}),Object.assign(window,{view:O,layout:S,sizes:w,marks:x,graph:n});let B=document.getElementById(`looks`),V=document.getElementById(`code`);document.getElementById(`wiring`).textContent=L;for(let e of c){let t=document.createElement(`button`);t.type=`button`,t.textContent=e.title,t.setAttribute(`aria-pressed`,`false`),t.addEventListener(`click`,()=>H(e)),e.button=t,B.appendChild(t)}H(d,!0),document.getElementById(`whole`).addEventListener(`click`,()=>R.fit());function H(e,t){d=e,e.graph!==m&&U(e.graph),x.refresh(),w.refresh(),I.refresh();for(let t of c)t.button.setAttribute(`aria-pressed`,String(t===e));V.textContent=z(e.region)+(e.use?`\n\n// This page uses it as\n${e.use}`:``),t||history.replaceState(null,``,`?look=${e.id}`),R.fit(),W()}function U(e){m=e,n.beginUpdate(),n.clear(),e===`floods`?E(n):A(n),n.endUpdate()}function W(){cancelAnimationFrame(v);let e=0,t=()=>{let n=!1;for(let t=0;t<6&&!n;++t,++e)n=S.step();n||e>3e3?(w.separate(),O.invalidate()):v=requestAnimationFrame(t)};v=requestAnimationFrame(t)}}function z(e){let t=I.indexOf(`//#region ${e}\n`),n=I.indexOf(`//#endregion`,t);return I.slice(I.indexOf(`
`,t)+1,n).trim()}