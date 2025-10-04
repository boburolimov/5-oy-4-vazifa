import { elToastContainer } from "./html-selection.js";

export function toast(text) {
  const li = document.createElement("li");
  li.classList = "mini"
  const button = document.createElement("button");
  button.classList = "mini2"
  const p = document.createElement("p");
  const span = document.createElement("span");
  span.classList = "mini3"

  span.style.cssText = `
    height: 2px;
    transition: width 0.1ms ease;
    width: 100%;
    display: block;
    background-color: black;
    position: absolute;
    bottom: 0;
    
`;

  li.style.position = "relative";

  li.append(p, button, span);

  p.innerText = text;
  button.innerText = "yopish";

  button.addEventListener("click", (e) => {
    e.target.parentElement.remove();
  });

  const id = setInterval(() => {
    const array = span.style.width.split("");
    array.pop();
    const num = Number(array.join(""));

    if (num === 0) {
      clearInterval(id);
      li.remove()
    } else {
      span.style.width = `${num - 1}%`;
    }
  },30);
    setTimeout(() => {
      li.remove();
    },3000 );
  elToastContainer.appendChild(li);


}
