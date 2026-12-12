import {h} from 'vue';
import {tokens} from '../lib/highlight.js';

// A piece of code in its colours: a span for each token that has a kind (lib/highlight.js, the
// colours are in theme.css). Every line of code in Settings is written with it.
export default function CodeText(props) {
  return tokens(props.text || '').map(token => token.kind ? h('span', {class: token.kind}, token.text) : token.text);
}
CodeText.props = ['text'];
