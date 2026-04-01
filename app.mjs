import { vdom1, vdom2, createElement } from './creator.js';
import { updateElement, changed, render } from './updateDiff.js';
import { observer } from './observer.js';

console.log(typeof vdom1);
console.log(vdom1);
console.log(Object.keys(vdom1.props));

let refreshCount = Number(sessionStorage.getItem('refreshCount')) || 0;
refreshCount += 1;
sessionStorage.setItem('refreshCount', refreshCount);
console.log(refreshCount);
const root = document.createElement('div');
root.id = 'root';
document.body.appendChild(root);

observer.observe(document.getElementById('root'), {
    childList: true,
    subtree: true,
    attributes: true
});

const app = render(vdom1);
root.appendChild(app);

let lastVdom = null;
let vDomCount = 0;
function makeNewVdom() {
    vDomCount++;
    let newVdom = render(createElement(
        'p',
        {},
        `i'm vdom ${vDomCount}`
    )
    )
    // let newNode = document.createTextNode(`I'm node ${sessionStorage.getItem('refreshCount')}`);
    lastVdom ? root.replaceChild(newVdom, lastVdom) : root.appendChild(newVdom);
    
    lastVdom = newVdom;
    console.log(sessionStorage.getItem('refreshCount'));
}
updateElement(root, vdom2, vdom1);
// updateElement(root, vdom1, vdom2);

const button = render(
    createElement('button', {}, 'add node')
)
button.addEventListener('click', () => { makeNewVdom() });
app.appendChild(button);


