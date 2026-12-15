// A value read from text: a number when it is one, true or false, else the text. Empty text is
// no value. (CSV and DOT carry every value as text.)
export function valueOf(text) {
  if (text === undefined || text === null) return undefined;
  if (typeof text !== 'string') return text;
  const trimmed = text.trim();
  if (trimmed === '') return undefined;
  if (/^[-+]?(\d+\.?\d*|\.\d+)([eE][-+]?\d+)?$/.test(trimmed) && !/^[-+]?0\d/.test(trimmed)) return Number(trimmed);
  if (trimmed === 'true') return true;
  if (trimmed === 'false') return false;
  return text;
}

// A typed value, as GraphML and GEXF declare types
export function typedValue(text, type) {
  if (text === undefined || text === null) return undefined;
  switch ((type || 'string').toLowerCase()) {
    case 'int': case 'integer': case 'long': case 'float': case 'double': case 'short': case 'byte': case 'bigdecimal': case 'biginteger': {
      const number = Number(String(text).trim());
      return Number.isFinite(number) ? number : undefined;
    }
    case 'boolean':
      return /^(true|1)$/i.test(String(text).trim());
    default:
      return text;
  }
}
