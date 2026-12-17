import{$ as e,C as t,M as n,N as r,P as i,a,c as o,d as s,et as c,f as l,h as u,l as d,m as f,n as p,nt as m,o as h,p as g,r as _,rt as v,s as y,t as b}from"./sizes-BgmBJkL6.js";import{n as x,t as S}from"./preload-helper-CyxKEOec.js";import{n as C,t as w}from"./search-B5N4olXt.js";import{n as ee}from"./routes-CZCyqNlW.js";var T={'"':`"`,"`":"`","[":`]`};function E(e){let t=[],n=0,r=e.length;for(;n<r;){let i=e[n];if(i===` `||i===`	`||i===`
`||i===`\r`||i===`\f`)n+=1;else if(i===`-`&&e[n+1]===`-`)n=D(e,n);else if(i===`#`&&(n===0||e[n-1]===`
`))n=D(e,n);else if(i===`/`&&e[n+1]===`*`){let t=e.indexOf(`*/`,n+2);n=t<0?r:t+2}else if(i===`'`){let i=n+1;for(;i<r&&(e[i]!==`'`||e[i+1]===`'`);)i+=e[i]===`'`||e[i]===`\\`?2:1;let a=Math.min(i+1,r);t.push({kind:`string`,text:e.slice(n,a),start:n,end:a}),n=a}else if(i===`$`&&/^\$[A-Za-z_]*\$/.test(e.slice(n,n+64))){let i=e.slice(n,e.indexOf(`$`,n+1)+1),a=e.indexOf(i,n+i.length),o=a<0?r:a+i.length;t.push({kind:`string`,text:i,start:n,end:o}),n=o}else if(T[i]&&!(i===`[`&&/[\]\d]/.test(e[n+1]||``))){let a=T[i],o=n+1,s=``;for(;o<r;)if(e[o]===a&&e[o+1]===a)s+=a,o+=2;else{if(e[o]===a)break;s+=e[o],o+=1}let c=Math.min(o+1,r);t.push({kind:`name`,text:s,quoted:!0,start:n,end:c}),n=c}else if(/[A-Za-z_0-9\u0080-￿]/.test(i)){let i=n+1;for(;i<r&&/[A-Za-z_0-9$\u0080-￿]/.test(e[i]);)i+=1;t.push({kind:`name`,text:e.slice(n,i),start:n,end:i}),n=i}else t.push({kind:`mark`,text:i,start:n,end:n+1}),n+=1}return t}function D(e,t){let n=e.indexOf(`
`,t);return n<0?e.length:n+1}var O=(e,t)=>e&&e.kind===`name`&&!e.quoted&&e.text.toUpperCase()===t,k=(e,t)=>e&&e.kind===`mark`&&e.text===t;function A(e){return e?e.kind===`name`?e.text:e.kind===`string`&&e.text[0]===`'`?e.text.slice(1,-1).replace(/''/g,`'`):null:null}var j=(e,t)=>e===t||e.toLowerCase()===t.toLowerCase();function te(e,t){let n=[],r=[],i=0,a=e=>n.push({tokens:r,start:r[0].start,sql:t.slice(r[0].start,e.end)});for(let t of e)k(t,`(`)&&(i+=1),k(t,`)`)&&(i=Math.max(0,i-1)),k(t,`;`)&&i===0?(r.length&&a(t),r=[]):r.push(t);return r.length&&a(r[r.length-1]),n}function ne(e,t){let n=``;for(let r=0;r<e.length;r++){let i=t.slice(e[r].start,e[r].end).replace(/\s+/g,` `),a=r>0&&e[r-1].end<e[r].start?` `:``;if(n.length+a.length+i.length>80)return(n||i.slice(0,80))+` …`;n+=a+i}return n}function M(e){let t=[],n=[],r=0;for(let i of e)k(i,`(`)&&(r+=1),k(i,`)`)&&--r,k(i,`,`)&&r===0?(t.push(n),n=[]):n.push(i);return n.length&&t.push(n),t}function N(e){let t=0,n={peek:(n=0)=>e[t+n],next:()=>e[t++],done:()=>t>=e.length,take(...n){return n.every((n,r)=>O(e[t+r],n))?(t+=n.length,!0):!1},takeMark(n){return k(e[t],n)?(t+=1,!0):!1},rest(){let n=e.slice(t);return t=e.length,n},name(){let n=[];do{let r=A(e[t]);if(r===null)break;n.push(r),t+=1}while(k(e[t],`.`)&&(t+=1));return n.length?{name:n[n.length-1],schema:n.length>1?n[n.length-2]:null}:null},list(){if(!k(e[t],`(`))return null;let n=t,r=0;for(;t<e.length;){let n=e[t++];if(k(n,`(`)&&(r+=1),k(n,`)`)&&--r,r===0)break}return M(e.slice(n+1,r===0?t-1:t))},names(){let e=n.list();return e?e.map(e=>A(e[0])).filter(Boolean):null}};return n}var P=new Set([`NOT`,`NULL`,`DEFAULT`,`PRIMARY`,`REFERENCES`,`UNIQUE`,`CHECK`,`CONSTRAINT`,`COLLATE`,`GENERATED`,`AUTO_INCREMENT`,`AUTOINCREMENT`,`COMMENT`,`ON`,`IDENTITY`,`CHARSET`,`AS`,`ENCODE`,`DISTKEY`,`SORTKEY`,`INVISIBLE`,`VISIBLE`,`STORED`,`VIRTUAL`,`WITHOUT`]),F=new Set([`CONSTRAINT`,`PRIMARY`,`FOREIGN`,`UNIQUE`,`CHECK`,`EXCLUDE`,`LIKE`]),re=new Set([`KEY`,`INDEX`,`FULLTEXT`,`SPATIAL`]),ie={fts3:[`content`,`segments`,`segdir`,`docsize`,`stat`],fts4:[`content`,`segments`,`segdir`,`docsize`,`stat`],fts5:[`data`,`idx`,`content`,`docsize`,`config`],rtree:[`node`,`parent`,`rowid`],rtree_i32:[`node`,`parent`,`rowid`],geopoly:[`node`,`parent`,`rowid`]};function ae(e){let t=e[0];if(!t||t.kind!==`name`||t.quoted)return!1;let n=t.text.toUpperCase();if(F.has(n))return!0;if(n===`PERIOD`)return O(e[1],`FOR`);if(!re.has(n))return!1;let r=1;if((O(e[r],`KEY`)||O(e[r],`INDEX`))&&(r+=1),e[r]&&e[r].kind===`name`&&!O(e[r],`USING`)&&(r+=1),O(e[r],`USING`))return!0;let i=e[r+1];return k(e[r],`(`)&&!!i&&!/^\d/.test(i.text)&&!O(i,`MAX`)}function oe(e){let t=0;for(let n of e)if(k(n,`(`)&&(t+=1),k(n,`)`)&&--t,k(n,`=`)&&t===0)return!0;return!1}function se(e){if(typeof e!=`string`)throw Error(`readSchema() takes the text of SQL statements`);let t=[],n=new Map,r=[],i=[],a=[],o=[],s=[],c=[],l=[],u=(e,t)=>(t?t+`.`:``)+e,d=e=>n.get(u(e.name,e.schema))||(e.schema?n.get(e.name):t.find(t=>t.name===e.name))||t.find(t=>j(t.name,e.name)&&(!e.schema||!t.schema||j(t.schema,e.schema))),f=e=>{let t=u(e.name,e.schema);return l.some(t=>j(t.name,e.name))?`the table ${t} is not drawn`:`there is no table ${t} in the text`};for(let t of te(E(e),e)){let n=N(t.tokens),r=(n,r)=>{c.push({at:t.start,text:ne(t.tokens,e),why:n}),r&&l.push(r)};if(n.take(`CREATE`)){if(n.take(`OR`,`REPLACE`),n.take(`GLOBAL`)||n.take(`LOCAL`)||O(n.peek(),`TEMPORARY`)||O(n.peek(),`TEMP`)){n.take(`TEMPORARY`)||n.take(`TEMP`),n.take(`UNLOGGED`),n.take(`TABLE`)&&r(`a temporary table`,(n.take(`IF`,`NOT`,`EXISTS`),n.name()));continue}if(n.take(`UNLOGGED`)||n.take(`FOREIGN`),n.take(`VIRTUAL`))n.take(`TABLE`)&&p(n,t,r,!0);else if(n.take(`MATERIALIZED`))n.take(`VIEW`)&&i.push(n.name());else if(n.take(`VIEW`))i.push((n.take(`IF`,`NOT`,`EXISTS`),n.name()));else if(n.take(`TABLE`))p(n,t,r,!1);else{let e=n.take(`UNIQUE`);n.take(`CLUSTERED`)||n.take(`NONCLUSTERED`)||n.take(`FULLTEXT`)||n.take(`SPATIAL`),n.take(`INDEX`)&&_(n,t,e)}}else if(n.take(`ALTER`,`TABLE`)){n.take(`ONLY`)||n.take(`IF`,`EXISTS`),n.take(`ONLY`);let e=n.name();if(!e)continue;let i=M(n.rest());i.some(e=>!e.length||!ce.has(e[0].text.toUpperCase()))&&s.push({ref:e,sql:t.sql});let a=!1;for(let t of i){let n=t.findIndex(e=>O(e,`ADD`));if(n<0||O(t[0],`ALTER`))continue;let i=t.slice(n+1);if(ae(i)){g(i,e);continue}let o=+!!O(i[0],`COLUMN`);if(O(i[o],`IF`)&&O(i[o+1],`NOT`)&&O(i[o+2],`EXISTS`)&&(o+=3),i.length<=o)continue;let s=d(e);s?h(s,e,i.slice(o)):a||=(r(f(e)),!0)}}}function p(e,r,i,a){e.take(`IF`,`NOT`,`EXISTS`);let o=e.name();if(!o)return i(`its name could not be read`);if(/^sqlite_/i.test(o.name))return i(`SQLite keeps this table for itself`,o);let s=u(o.name,o.schema);if(n.has(s))return i(`an earlier statement makes a table of this name`);let c={id:s,name:o.name,schema:o.schema,columns:[],partitions:[],shadows:[],virtual:null,parent:null,key:null,create:r.sql,later:[]};if(a){if(!e.take(`USING`)||A(e.peek())===null)return i(`the module that makes it could not be read`,o);c.virtual=A(e.next()).toLowerCase(),m(c,e.list()||[])}else{e.take(`PARTITION`,`OF`)&&(c.parent=e.name());let t=e.list();if(!t&&!c.parent)return i(O(e.peek(),`AS`)?`a table made from a query has no columns to show`:`its columns could not be read`,o);for(let e of t||[])ae(e)?g(e,o):h(c,o,e);for(;!e.done();)if(e.take(`INHERITS`)){let t=e.list();t&&t[0]&&(c.parent=N(t[0]).name())}else e.next()}n.set(s,c),t.push(c)}function m(e,t){for(let n of t){if(oe(n)||O(n[0],`TOKENIZE`))continue;let t=+!!k(n[0],`+`),r=A(n[t]);r!==null&&e.columns.push({name:r,type:ue(n.slice(t+1)),primary:!1,notNull:!1})}}function h(e,t,n){let i=N(n),a=A(i.next());if(a===null)return;let s=[],c=0;for(;!i.done();){let e=i.peek();if(c===0&&e.kind===`name`&&!e.quoted&&P.has(e.text.toUpperCase())||c===0&&O(e,`CHARACTER`)&&O(i.peek(1),`SET`))break;k(e,`(`)&&(c+=1),k(e,`)`)&&--c,s.push(i.next())}let l={name:a,type:ue(s),primary:!1,notNull:!1};for(e.columns.push(l);!i.done();)if(i.take(`PRIMARY`,`KEY`))l.primary=!0,l.notNull=!0;else if(i.take(`NOT`,`NULL`))l.notNull=!0;else if(i.take(`UNIQUE`))o.push({ref:t,columns:[a]});else if(i.take(`REFERENCES`)){let e=i.name();e&&r.push({from:t,to:e,columns:[a],toColumns:i.names(),name:null,at:n[0].start})}else i.next()}function g(e,t){let n=N(e),i=null;if(n.take(`CONSTRAINT`)&&![`PRIMARY`,`FOREIGN`,`UNIQUE`,`CHECK`].some(e=>O(n.peek(),e))&&(i=A(n.next())),n.take(`PRIMARY`,`KEY`))n.take(`CLUSTERED`)||n.take(`NONCLUSTERED`),a.push({ref:t,columns:n.names()||[]});else if(n.take(`FOREIGN`,`KEY`)){n.peek()&&n.peek().kind===`name`&&n.next();let a=n.names()||[];if(!n.take(`REFERENCES`))return;let o=n.name();o&&a.length&&r.push({from:t,to:o,columns:a,toColumns:n.names(),name:i,at:e[0].start})}else n.take(`UNIQUE`)&&(n.take(`KEY`)||n.take(`INDEX`),n.peek()&&n.peek().kind===`name`&&!O(n.peek(),`USING`)&&n.next(),n.take(`USING`)&&n.next(),o.push({ref:t,columns:n.names()||[]}))}function _(e,t,n){if(e.take(`CONCURRENTLY`),e.take(`IF`,`NOT`,`EXISTS`),O(e.peek(),`ON`)||e.name(),!e.take(`ON`))return;e.take(`ONLY`);let r=e.name();if(!r)return;s.push({ref:r,sql:t.sql}),e.take(`USING`)&&e.next();let i=e.names();n&&i&&i.length&&o.push({ref:r,columns:i})}for(let{ref:e,columns:t}of a){let n=d(e);if(!n)continue;let r=t.map(e=>n.columns.find(t=>j(t.name,e))).filter(Boolean);for(let e of r)e.primary=!0,e.notNull=!0;r.length&&(n.key=r.map(e=>e.name))}let v=e=>e.key||e.columns.filter(e=>e.primary).map(e=>e.name),y=(e,t)=>e.length===t.length&&e.every(e=>t.some(t=>j(e,t))),b=new Map;for(let{ref:e,columns:t}of o){let n=d(e);n&&t.length&&(b.has(n)||b.set(n,[]),b.get(n).push(t))}function x(e,t){return[v(e),...b.get(e)||[]].some(e=>e.length>0&&y(e,t))}for(let e of t){if(!e.parent)continue;let t=d(e.parent);t&&t!==e&&(t.partitions.push(e.name),e.partOf=t)}for(let e of t){if(e.virtual||e.partOf)continue;let n=t.find(t=>t.virtual&&t.schema===e.schema&&(ie[t.virtual]||[]).some(n=>j(e.name,t.name+`_`+n)));n&&(n.shadows.push(e.name),e.shadowOf=n)}let S=e=>e&&(e.partOf||e),C=new Set,w=[],ee=({from:e,to:t,columns:n})=>{let r=n.length>1?`(${n.join(`, `)})`:n[0];return`${u(e.name,e.schema)}.${r} → ${u(t.name,t.schema)}`};for(let e of r){let t=d(e.from),n=d(e.to),r=S(t),i=S(n),a=[t,n].find(e=>e&&e.shadowOf);if(!r||!i||a){let t=r?i?`${a.name} keeps the data of the virtual table ${a.shadowOf.name}`:f(e.to):f(e.from);c.push({at:e.at,text:ee(e),why:t});continue}let o=e=>t.columns.find(t=>j(t.name,e))||r.columns.find(t=>j(t.name,e)),s=e.columns.map(e=>(o(e)||{name:e}).name),l=e.toColumns;(!l||!l.length)&&(l=v(i)),l.length||(l=s),l=l.map(e=>(i.columns.find(t=>j(t.name,e))||{name:e}).name);let u=[r.id,s.join(),i.id,l.join()].join(`|`);if(C.has(u))continue;C.add(u);let p=x(t,s)||t!==r&&x(r,s),m=s.some(e=>{let t=o(e);return!!t&&!t.notNull});w.push({from:r.id,to:i.id,columns:s,toColumns:l,name:e.name,one:p,optional:m})}for(let{ref:e,sql:t}of s){let n=d(e);n&&n.later.push(t)}let T=t.filter(e=>!e.partOf&&!e.shadowOf).map(e=>({id:e.id,name:e.name,schema:e.schema,columns:e.columns,partitions:e.partitions,shadows:e.shadows,virtual:e.virtual,sql:[e.create,...e.later].join(`
`)})),D=c.sort((e,t)=>e.at-t.at).map(({text:e,why:t})=>({text:e,why:t}));if(!T.length)throw Error(D.length?`There is no table to draw in this text (${D[0].text}: ${D[0].why})`:`There is no CREATE TABLE statement in this text`);if(new Set(T.map(e=>e.schema||``)).size===1){let e=new Map(T.map(e=>[e.id,e.name]));for(let t of T)t.id=e.get(t.id);for(let t of w)t.from=e.get(t.from),t.to=e.get(t.to)}return{tables:T,references:w,views:i.filter(Boolean).map(e=>e.name),notDrawn:D}}var ce=new Set([`OWNER`,`SET`,`RESET`,`ENABLE`,`DISABLE`,`REPLICA`,`CLUSTER`,`FORCE`,`NO`]),le=[[/^character varying/,`varchar`],[/^character\b/,`char`],[/^timestamp\s*(\(\d+\))?\s+without time zone/,`timestamp$1`],[/^timestamp\s*(\(\d+\))?\s+with time zone/,`timestamptz$1`],[/^time\s*(\(\d+\))?\s+without time zone/,`time$1`],[/^time\s*(\(\d+\))?\s+with time zone/,`timetz$1`],[/^double precision/,`double`],[/^(enum|set)\s*\(.*\)$/,`$1`]];function ue(e){let t=``;for(let n of e){let e=n.kind===`name`&&!n.quoted?n.text.toLowerCase():n.text,r=n.kind===`mark`||/[(.[]$/.test(t)||t===``;t+=(r?``:` `)+e}t=t.replace(/\s*,\s*/g,`,`).replace(/^[a-z_]+\./,``);for(let[e,n]of le)t=t.replace(e,n);return t}var I=`#1f2328`,de=`#59636e`,L=`#ffffff`,R=`system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`,fe=1,pe=1.15,z=.9,B=1.8,me=2,he=12,ge=18,V={size:fe,font:R,weight:400,color:I},H={...V,weight:600},U={size:fe*.9,font:R,weight:400,color:de},W={size:pe,font:R,weight:700,color:I},_e={...W,weight:400,color:de},ve={...U,weight:`italic 400`},ye=(e,t)=>e.length>t?e.slice(0,t-1)+`…`:e;function be(e){let{name:t,schema:n,columns:r,partitions:i,joined:a,qualified:o,virtual:c}=e.data,d=r.map(e=>ye(e.type,ge)),p=[];c&&p.push(`${c} virtual table`),i.length&&p.push(`${i.length} ${i.length===1?`partition`:`partitions`}`);let m=Math.max(he,...p.map(e=>z*2+u(e,ve)[0]),z*2+u(t,W)[0]+(o&&n?u(n+`.`,_e)[0]:0),...r.map((e,t)=>z*2+u(e.name,e.primary?H:V)[0]+me+u(d[t],U)[0])),_=l(`rect`,{size:[m,B*1.25],color:0}),v=o&&n?g(`right`,[f(n+`.`,_e),f(t,W)],{align:`baseline`}):f(t,W);s(v,_,`inside-left`,{gap:z});let y=[_,l(`rect`,{size:[m,.08],color:I}),...r.map((e,t)=>{let n=l(`rect`,{size:[m,B],color:0}),r=f(e.name,e.primary?H:V);if(s(r,n,`inside-left`,{gap:z}),e.primary&&s(l(`rect`,{size:[u(e.name,H)[0],.07],color:I,fadeWith:r}),r,`baseline`,{anchor:`top`,offset:[0,-.18]}),s(f(d[t],U),n,`inside-right`,{gap:z}),a.has(e.name))for(let t of[`left`,`right`])s(l(`rect`,{size:[0,1.2000000000000002],color:0,end:e.name}),n,t,{anchor:`center`});return n})];for(let e of p){let t=l(`rect`,{size:[m,B],color:0});s(f(e,ve),t,`inside-left`,{gap:z}),y.push(t)}let b=l(`box`,{color:L,corner:.3,stroke:{width:.1,color:I}});return h(b,g(`down`,y),[0,.2])}var xe={width:.12,color:I},G=(e,t)=>({mark:l(`rect`,{size:[.12,1.2],color:I}),at:e,offset:[t,0],turn:!0}),Se=(e,t)=>({mark:l(`disc`,{size:.75,color:L,stroke:xe}),at:e,offset:[t,0],turn:!0});function Ce(e){let{one:t,optional:n}=e.data;return[t?G(0,.6):{mark:l(`diamond`,{size:[1.6,1.2],color:0,stroke:xe,sweep:[0,180]}),at:0,turn:!0},G(1,-.6),n?Se(1,-1.35):G(1,-1)]}var we=`--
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

`,Te=3,Ee=3.6,De=11,Oe=600,ke=1e4,K={state:`loading`};window.schemaStatus=K;var q=document.getElementById(`drawing`),Ae=document.getElementById(`title`),je=document.getElementById(`counts`),Me=document.getElementById(`about`),J=document.getElementById(`own`),Ne=document.getElementById(`sql`),Pe=document.getElementById(`problem`),Fe=document.getElementById(`credit`),Ie=document.getElementById(`legend`),Y=document.getElementById(`skipped`),Le=document.getElementById(`skipped-list`),X=document.getElementById(`note`),Z=null,Re=0;matchMedia(`(max-width: 600px)`).matches&&(Ie.open=!1),/Mac|iPhone|iPad/.test(navigator.platform)&&(document.getElementById(`copying`).textContent=`Select a table and press ⌘C to copy its SQL.`);var Q=!1,ze={title:`Sakila`,page:`Sakila schema`,about:`The sample database of a DVD rental store. `,credit:!0},$={mark(){},done(){}};(new URLSearchParams(location.search).has(`profile`)?S(()=>import(`./profile-D1JoDvMk.js`).then(e=>{$=e.profile}),[],import.meta.url):Promise.resolve()).then(()=>Ke(q)).then(()=>{v(document.createElement(`canvas`))?Be(we,ze):document.body.classList.add(`no-webgl`)});function Be(e,t){let n;try{if(n=se(e),n.tables.length>Oe)throw Error(`This schema has ${n.tables.length} tables; the page draws up to ${Oe}`)}catch(e){return K.state=`error`,K.error=e.message,e}return $.mark(`read`),Ve(n,t),null}function Ve(s,l){K.state=`loading`,X.textContent=``;let u=new Set(s.tables.map(e=>e.schema||``)).size>1,f=e({multigraph:!0}),h=new Map(s.tables.map(e=>[e.id,new Set]));for(let e of s.references)h.get(e.from).add(e.columns[0]),h.get(e.to).add(e.toColumns[0]);for(let e of s.tables)f.addNode(e.id,{...e,joined:h.get(e.id),qualified:u,label:e.name});for(let e of s.references)f.addLink(e.from,e.to,{from:e.columns[0],to:e.toColumns[0],name:e.name,one:e.one,optional:e.optional});let g=d(be),v=[];f.forEachNode(e=>{v.push(g.of(e))});let S=o(v)||1,C=c(f,{springLength:Te*S}),T=b(C,{size:g.size,room:g.room,margin:Ee*S,separate:!1,charge:!1}),E=0,D=performance.now();for($.mark(`measured`);E<ke&&!C.step();)E+=1;$.mark(`laid out`),T.separate();let O=qe(),k=[O.clientWidth||innerWidth,O.clientHeight||innerHeight];T.turn(k),T.pack(k);let A=m(O,{wglContextOptions:{antialias:!1}});A.setClearColor(1,1,1,1);let j=p(A,{graph:f,layout:C,theme:`light`,linkColor:522397875,linkWidth:1.25,linkEnd:(e,t)=>e.data[t],nodeLabel:e=>e.data.name,styles:{pointedColor:0,selectedColor:0,pointedScale:1,selectedScale:1,pointedRing:1499688703,selectedRing:157932287,ringHalo:4294967295}});$.mark(`view`);let te=j.use(a,{marks:g,links:y(Ce),background:L});j.use(t,{clear:1,tiers:[{size:12,weight:600}]}),j.use(i),j.use(x);let ne=j.use(ee,{kind:e=>e.data.optional?`optional`:`required`});j.use(r,{box:!1,copy:e=>e.map(e=>e.data.sql).join(`

`)}),j.on(`copy`,e=>{let t=e.nodes.map(e=>e.data.name);Je(t.length===1?`Copied the SQL of ${t[0]}`:`Copied the SQL of ${t.length} tables`)}),j.use(n,{label:`The tables of ${l.title} and the foreign keys between them`});let M=j.use(_,{leastScale:()=>Q?0:Math.max(De/S,te.readableScale()),maxScale:De/S,focus:We(s)}),N=j.use(w,{label:`Find a table`,placeholder:`A table or a column`,text:e=>e.data.columns.map(e=>e.name),detail:Ue,style:`box-shadow:none;border-color:#1f2328;`});j.on(`search`,e=>{e.node&&M.zoomTo(e.node)}),Q=!1,M.fit(),$.mark(`modules`),Z={scene:A,view:j,fit:M,search:N},Object.assign(window,{view:j,layout:C,sizes:T,marks:g,graph:f,fit:M,routes:ne}),Ae.textContent=l.title;let P=s.notDrawn||[];je.textContent=Ge(s)+(P.length?`;`:``),Y.hidden=!P.length,Y.textContent=`${P.length} not drawn`;let F=document.getElementById(`skipped-items`);F.textContent=``;for(let{text:e,why:t}of P){let n=document.createElement(`li`),r=document.createElement(`code`);r.textContent=e,n.append(r,`: ${t}`),F.append(n)}Me.textContent=l.about||``,Fe.hidden=!l.credit,document.title=l.page||l.title,Object.assign(K,{state:`ready`,tables:s.tables.length,references:s.references.length,em:S,steps:E,layoutMs:Math.round(performance.now()-D),overlaps:T.overlaps(),...He(f,C,g,S)}),$.done()}function He(e,t,n,r){let i=(e,t,n)=>{let r=Math.hypot(t,n)||1;return Math.min(e[0]/2/(Math.abs(t)/r||1e-9),e[1]/2/(Math.abs(n)/r||1e-9))},a=[];e.forEachLink(o=>{let s=t.getNodePosition(o.fromId),c=t.getNodePosition(o.toId),l=c.x-s.x,u=c.y-s.y;a.push((Math.hypot(l,u)-i(n.size(e.getNode(o.fromId)),l,u)-i(n.size(e.getNode(o.toId)),l,u))/r)}),a.sort((e,t)=>e-t);let o=t.getGraphRect(),s=0;return e.forEachNode(e=>{let[t,r]=n.size(e);s+=t*r}),{linkGap:Math.round(a[a.length>>1]*10)/10,covered:Math.round(100*s/((o.max_x-o.min_x)*(o.max_y-o.min_y)))+`%`}}function Ue(e,t){let n=C(t);if(!n||C(e.data.name).includes(n))return``;let r=e.data.columns.find(e=>C(e.name).includes(n));return r?r.name:``}function We(e){let t=new Map(e.tables.map(e=>[e.id,0]));for(let{from:n,to:r}of e.references)t.set(n,t.get(n)+1),t.set(r,t.get(r)+1);return[...t].sort((e,t)=>t[1]-e[1])[0][0]}function Ge(e){return`${`${e.tables.length} ${e.tables.length===1?`table`:`tables`}`}, ${`${e.references.length} foreign ${e.references.length===1?`key`:`keys`}`}`}function Ke(e){let t=()=>e.clientWidth>0&&e.clientHeight>0;return t()?Promise.resolve():new Promise(n=>{let r=new ResizeObserver(()=>{t()&&(r.disconnect(),$.mark(`sized`),n())});r.observe(e)})}function qe(){Z&&(Z.view.dispose(),Z.scene.dispose());for(let e of[...q.children])e!==Ie&&e!==X&&e.remove();let e=document.createElement(`canvas`);return e.id=`cnv`,q.prepend(e),e}function Je(e){X.textContent=e,clearTimeout(Re),Re=setTimeout(()=>{X.textContent=``},2500)}document.getElementById(`open-own`).addEventListener(`click`,()=>{Pe.textContent=``,J.showModal(),Ne.focus()}),document.getElementById(`cancel`).addEventListener(`click`,()=>J.close()),Y.addEventListener(`click`,()=>Le.showModal()),document.getElementById(`skipped-close`).addEventListener(`click`,()=>Le.close()),document.getElementById(`find`).addEventListener(`click`,e=>{Z&&Z.search.open(``,e.currentTarget)}),document.getElementById(`whole`).addEventListener(`click`,()=>{Q=!0,Z&&Z.fit.fit()}),document.getElementById(`own-form`).addEventListener(`submit`,e=>{e.preventDefault(),Ye(Ne.value,`Your schema`)}),document.getElementById(`file`).addEventListener(`change`,async e=>{let t=e.target.files[0];t&&Ye(await t.text(),t.name),e.target.value=``}),addEventListener(`dragover`,e=>{e.preventDefault(),document.body.classList.add(`dropping`)}),addEventListener(`dragleave`,e=>{e.relatedTarget||document.body.classList.remove(`dropping`)}),addEventListener(`drop`,async e=>{e.preventDefault(),document.body.classList.remove(`dropping`);let t=e.dataTransfer.files[0];t&&Ye(await t.text(),t.name)});function Ye(e,t){let n=Be(e,{title:t.replace(/\.sql$/i,``),about:``});n?(Pe.textContent=`${n.message}.`,J.open||J.showModal()):J.close()}