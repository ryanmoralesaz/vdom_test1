export function render(vdom) {
  if (typeof vdom === 'string') {
    return document.createTextNode(vdom);
  }

  const element = document.createElement(vdom.type);

  Object.keys(vdom.props).forEach(prop => {
    element.setAttribute(prop, vdom.props[prop]);
  });

  vdom.children.forEach(child => {
    element.appendChild(render(child));
  });

  return element;
}

export function updateElement(parent, newNode, oldNode, index = 0) {
  if (!oldNode) {
    parent.appendChild(render(newNode));
  } else if (!newNode) {
    parent.removeChild(parent.childNodes[index]);
  } else if (changed(newNode, oldNode)) {
    parent.replaceChild(render(newNode), parent.childNodes[index]);
  } else if (newNode.type) {
    const newLength = newNode.children.length;
    const oldLength = oldNode.children.length;

    for (let i = 0; i < newLength || i < oldLength; i++) {
      updateElement(
        parent.childNodes[index],
        newNode.children[i],
        oldNode.children[i],
        i
      );
    }
  }
}

export function changed(node1, node2) {
  return (
    typeof node1 !== typeof node2 ||
    (typeof node1 === 'string' && node1 !== node2) ||
    node1.type !== node2.type
  );
}

// After some time, update the DOM
// setTimeout(() => {
//   updateElement(root, vdom2, vdom1);
// }, 2000);
