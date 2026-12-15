// A small XML reader, enough for GraphML and GEXF: elements, attributes, text, CDATA and the five
// named entities and numeric ones. Comments, processing instructions and a DOCTYPE are skipped.
// It runs the same in a browser and in node (no DOMParser), so the readers can be tested.
//
// An element is {name, local, attributes, children, text}: `local` is the name without its
// prefix (viz:color is 'color'), `text` the text directly inside it.

export function parseXml(source) {
  const documentNode = {name: '#document', local: '#document', attributes: {}, children: [], text: ''};
  const open = [documentNode];
  const top = () => open[open.length - 1];
  const n = source.length;
  let i = 0;
  while (i < n) {
    const lt = source.indexOf('<', i);
    const end = lt < 0 ? n : lt;
    if (end > i) top().text += decode(source.slice(i, end));
    if (lt < 0) break;
    if (source.startsWith('<!--', lt)) {
      i = after(source, '-->', lt + 4);
    } else if (source.startsWith('<![CDATA[', lt)) {
      const close = source.indexOf(']]>', lt + 9);
      if (close < 0) fail(source, lt, 'a CDATA section is not closed');
      top().text += source.slice(lt + 9, close);
      i = close + 3;
    } else if (source.startsWith('<?', lt)) {
      i = after(source, '?>', lt + 2);
    } else if (source.startsWith('<!', lt)) {
      i = afterDeclaration(source, lt);
    } else if (source[lt + 1] === '/') {
      const close = source.indexOf('>', lt);
      if (close < 0) fail(source, lt, 'a closing tag has no >');
      const name = source.slice(lt + 2, close).trim();
      const element = open.pop();
      if (element === documentNode || element.name !== name) fail(source, lt, `</${name}> closes ${element === documentNode ? 'nothing' : `<${element.name}>`}`);
      i = close + 1;
    } else {
      i = startTag(source, lt, top(), open);
    }
  }
  if (open.length > 1) fail(source, n, `<${top().name}> is not closed`);
  const root = documentNode.children[0];
  if (!root) throw new Error('XML: the file has no element');
  return root;
}

// The element's children named `local` (in any namespace)
export function childrenNamed(element, local) {
  return element.children.filter(child => child.local === local);
}

export function childNamed(element, local) {
  return element.children.find(child => child.local === local) || null;
}

// The first element named `local` at any depth under `element`
export function findNamed(element, local) {
  for (const child of element.children) {
    if (child.local === local) return child;
    const found = findNamed(child, local);
    if (found) return found;
  }
  return null;
}

function startTag(source, lt, parent, open) {
  let i = lt + 1;
  const name = source.slice(i).match(/^[^\s/>]+/);
  if (!name) fail(source, lt, 'a tag has no name');
  i += name[0].length;
  const element = {name: name[0], local: localOf(name[0]), attributes: {}, children: [], text: ''};
  parent.children.push(element);
  for (;;) {
    while (/\s/.test(source[i] || '')) i += 1;
    if (i >= source.length) fail(source, lt, `<${element.name}> has no >`);
    if (source.startsWith('/>', i)) return i + 2;
    if (source[i] === '>') {
      open.push(element);
      return i + 1;
    }
    const attribute = source.slice(i).match(/^([^\s=/>]+)\s*=\s*(["'])/);
    if (!attribute) fail(source, i, `<${element.name}> has an attribute without a quoted value`);
    i += attribute[0].length;
    const close = source.indexOf(attribute[2], i);
    if (close < 0) fail(source, i, `the value of ${attribute[1]} is not closed`);
    element.attributes[localOf(attribute[1])] = decode(source.slice(i, close));
    i = close + 1;
  }
}

function localOf(name) {
  const colon = name.indexOf(':');
  return colon < 0 ? name : name.slice(colon + 1);
}

function after(source, closing, from) {
  const close = source.indexOf(closing, from);
  if (close < 0) fail(source, from, `${closing} is missing`);
  return close + closing.length;
}

// <!DOCTYPE ...>, which may hold [ ... ]
function afterDeclaration(source, lt) {
  let depth = 0;
  for (let i = lt + 2; i < source.length; ++i) {
    if (source[i] === '[') depth += 1;
    else if (source[i] === ']') depth -= 1;
    else if (source[i] === '>' && depth <= 0) return i + 1;
  }
  return fail(source, lt, 'a declaration is not closed');
}

const NAMED = {lt: '<', gt: '>', amp: '&', quot: '"', apos: '\''};

function decode(text) {
  if (text.indexOf('&') < 0) return text;
  return text.replace(/&(#x[0-9a-fA-F]+|#[0-9]+|[a-zA-Z]+);/g, (whole, name) => {
    if (name[0] === '#') {
      const code = name[1] === 'x' ? parseInt(name.slice(2), 16) : parseInt(name.slice(1), 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : whole;
    }
    return NAMED[name] !== undefined ? NAMED[name] : whole;
  });
}

function fail(source, at, message) {
  const line = source.slice(0, at).split('\n').length;
  throw new Error(`XML, line ${line}: ${message}`);
}
