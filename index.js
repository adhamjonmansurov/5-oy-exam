const input = document.querySelector("#input");
const add = document.querySelector("#add");
const form = document.querySelector("form");
let ul = document.querySelector("#ul");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  let text = input.value.trim();
  render(text);
});
function render(val) {
  if (val !== "") {
    let li = document.createElement("li");
    li.innerHTML = `
          <p>${val}</p>
          <div class="buttons">
            <button onclick="edit(event)">Edit</button>
            <button onclick="del(event)">Delete</button>
          </div>
        `;
        li.classList.add("li")
    ul.prepend(li);
    input.value = "";
  }
}

function del(e) {
  let deleted = e.target.parentElement.parentElement
  deleted.remove()
}

function edit(e) {
  let newText = prompt("yangi text kiriting");
  e.target.parentElement.parentElement.children[0].textContent = newText
    
}
