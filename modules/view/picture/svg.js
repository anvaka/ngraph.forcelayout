// A picture (see index.js) as SVG text. Links are one path each, grouped by color and opacity, so
// crossing links add up as they do on the canvas; their arrow heads are triangles filled with the
// same color. Nodes are circles, or rectangles with round
// corners and their names over them; labels are text with a stroke under the fill for their halo
// (`paint-order`).

/**
 * `options`: `precision` (1: decimals of coordinates), `title` (the document's <title>).
 */
export function pictureToSVG(picture, options = {}) {
  let digits = options.precision !== undefined ? options.precision : 1;
  let f = value => {
    let text = value.toFixed(digits);
    if (text.indexOf('.') >= 0) text = text.replace(/\.?0+$/, '');
    return text === '-0' ? '0' : text;
  };
  let {width, height} = picture;
  let out = [`<svg xmlns="http://www.w3.org/2000/svg" width="${f(width)}" height="${f(height)}" viewBox="0 0 ${f(width)} ${f(height)}">`];
  if (options.title) out.push(`<title>${escapeText(options.title)}</title>`);
  if (picture.background) out.push(`<rect width="100%" height="100%" fill="${picture.background}"/>`);

  if (picture.links.length) {
    // By color, opacity, width and dashes, in the order they first come
    let groups = new Map();
    picture.links.forEach(link => {
      let lineWidth = link.width === undefined ? picture.linkWidth : link.width;
      let key = link.color + '|' + link.opacity + '|' + lineWidth + '|' + (link.dash || '');
      let group = groups.get(key);
      if (!group) groups.set(key, group = {link, width: lineWidth, paths: [], heads: []});
      let to = link.curve ? `C${link.curve.map(f).join(' ')} ` : 'L';
      let rest = link.route ? link.route.map(([command, ...points]) => command + points.map(f).join(' ')).join('') : `${to}${f(link.x2)} ${f(link.y2)}`;
      group.paths.push(`<path d="M${f(link.x1)} ${f(link.y1)}${rest}"/>`);
      (link.heads || []).forEach(head => group.heads.push(`<polygon points="${head.map(f).join(' ')}"/>`));
    });
    out.push('<g fill="none">');
    groups.forEach(group => {
      let dash = group.link.dash ? ` stroke-dasharray="${group.link.dash.map(f).join(' ')}"` : '';
      out.push(`<g stroke="${group.link.color}" stroke-width="${f(group.width)}"${dash}${opacity('stroke-opacity', group.link.opacity)}>`);
      out.push(group.paths.join('\n'));
      out.push('</g>');
      if (group.heads.length) {
        out.push(`<g fill="${group.link.color}" stroke="none"${opacity('fill-opacity', group.link.opacity)}>`);
        out.push(group.heads.join('\n'));
        out.push('</g>');
      }
    });
    out.push('</g>');
  }

  if (picture.nodes.length) {
    // Runs of one color, in drawing order: a node drawn later stays over the ones before it
    out.push('<g>');
    let open = null;
    picture.nodes.forEach(node => {
      let key = node.color + '|' + node.opacity;
      if (key !== open) {
        if (open !== null) out.push('</g>');
        out.push(`<g fill="${node.color}"${opacity('fill-opacity', node.opacity)}>`);
        open = key;
      }
      // Half the sides of the node's room: a dot's is the square around it
      let hx = node.width !== undefined ? node.width / 2 : node.radius;
      let hy = node.height !== undefined ? node.height / 2 : node.radius;
      if (node.points) {
        out.push(`<polygon points="${node.points.map(f).join(' ')}"/>`);
      } else if (node.shape === 'ellipse') {
        out.push(`<ellipse cx="${f(node.x)}" cy="${f(node.y)}" rx="${f(hx)}" ry="${f(hy)}"/>`);
      } else if (node.width !== undefined || (node.shape && node.shape !== 'disc')) {
        out.push(`<rect x="${f(node.x - hx)}" y="${f(node.y - hy)}" width="${f(2 * hx)}" height="${f(2 * hy)}" rx="${f(node.corner || 0)}"/>`);
      } else {
        out.push(`<circle cx="${f(node.x)}" cy="${f(node.y)}" r="${f(Math.max(node.radius, 0.05))}"/>`);
      }
    });
    out.push('</g>');
    out.push('</g>');
  }

  if (picture.names && picture.names.length) {
    let first = picture.names[0];
    out.push(`<g font-family="${escapeAttribute(picture.nameFont || 'sans-serif')}" text-anchor="middle" font-weight="${first.weight}" fill="${first.color}">`);
    picture.names.forEach(name => {
      let own = '';
      if (name.weight !== first.weight) own += ` font-weight="${name.weight}"`;
      if (name.color !== first.color) own += ` fill="${name.color}"`;
      out.push(`<text x="${f(name.x)}" y="${f(name.y)}" font-size="${f(name.size)}"${own}>${escapeText(name.text)}</text>`);
    });
    out.push('</g>');
  }

  if (picture.labels.length) {
    let first = picture.labels[0];
    out.push(`<g font-family="${escapeAttribute(picture.font || 'sans-serif')}" paint-order="stroke" stroke-linejoin="round" ` +
      `stroke="${first.halo}" stroke-width="${f(2 * first.haloWidth)}"${opacity('stroke-opacity', first.haloOpacity)}>`);
    picture.labels.forEach(label => {
      let own = '';
      if (label.halo !== first.halo) own += ` stroke="${label.halo}"`;
      if (label.haloWidth !== first.haloWidth) own += ` stroke-width="${f(2 * label.haloWidth)}"`;
      if (label.anchor !== 'start') own += ` text-anchor="${label.anchor}"`;
      if (label.weight && label.weight !== 400) own += ` font-weight="${label.weight}"`;
      out.push(`<text x="${f(label.x)}" y="${f(label.y)}" font-size="${f(label.size)}"${own} fill="${label.color}">${escapeText(label.text)}</text>`);
    });
    out.push('</g>');
  }
  out.push('</svg>');
  return out.join('\n') + '\n';

  function opacity(name, value) {
    return value < 1 ? ` ${name}="${+value.toFixed(4)}"` : '';
  }
}

// Characters XML 1.0 has no place for
const INVALID = /[^\x09\x0A\x0D\x20-퟿-�\u{10000}-\u{10FFFF}]/gu;

function escapeText(text) {
  return String(text).replace(INVALID, '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function escapeAttribute(text) {
  return escapeText(text).replace(/"/g, '&quot;');
}
