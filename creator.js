export function createElement(type, props, ...children) {
  return { type, props: props || {}, children };
}

export const vdom1 = createElement(
  'div',
  { id: 'app' },
  createElement('h1', null, 'Hello, World!'),
  createElement('p', null, 'This is a paragraph.')
);

export const vdom2 = createElement(
  'div',
  { id: 'app' },
  createElement('h1', null, 'Hello, Virtual DOM!'),
  createElement('p', null, 'This is an updated paragraph.')
);

// console.log(vdom1);
// console.log(vdom2);
