function startApp() {
  document.getElementById("startPage").style.display = "none";
  document.getElementById("app").classList.remove("hidden");
}

let arr = [];
let prev = null, curr = null, next = null;
let history = [];
let step = 0;

const listDiv = document.getElementById("list");
const revDiv = document.getElementById("revList");
const info = document.getElementById("info");

const prevBox = document.getElementById("prevBox");
const currBox = document.getElementById("currBox");
const nextBox = document.getElementById("nextBox");

function loadList() {
  arr = document.getElementById("listInput").value.split(",").map(x => x.trim()).filter(x => x);
  if (!arr.length) return alert("Enter values");

  prev = null; curr = 0; next = null; step = 0; history = [];

  updatePointers();
  render();
  info.innerText = "Click Next to start reversal";
}

function resetAll() {
  arr = []; listDiv.innerHTML = ""; revDiv.innerHTML = "";
  prevBox.innerHTML = '<i class="fas fa-arrow-left prev-icon"></i> NULL';
  currBox.innerHTML = '<i class="fas fa-circle curr-icon"></i> NULL';
  nextBox.innerHTML = 'NULL <i class="fas fa-arrow-right next-icon"></i>';
  info.innerText = "Load a list to start";
}

function nextStep() {
  if (curr === null) { info.innerText = "Reversal completed"; return; }

  history.push({ prev, curr, next, step });

  if (step === 0) { next = curr + 1 < arr.length ? curr + 1 : null; info.innerText = "Step 1: next = current.next"; step++; }
  else if (step === 1) { info.innerText = "Step 2: reverse link"; step++; }
  else if (step === 2) { prev = curr; info.innerText = "Step 3: previous = current"; step++; }
  else { curr = next; step = 0; info.innerText = "Step 4: current = next"; }

  updatePointers(); render();
}

function prevStep() {
  if (!history.length) return;
  const s = history.pop(); prev = s.prev; curr = s.curr; next = s.next; step = s.step;
  updatePointers(); render(); info.innerText = "Moved back one step";
}

function updatePointers() {
  prevBox.innerHTML = `<i class="fas fa-arrow-left prev-icon"></i> ${prev !== null ? arr[prev] : "NULL"}`;
  currBox.innerHTML = `<i class="fas fa-circle curr-icon"></i> ${curr !== null ? arr[curr] : "NULL"}`;
  nextBox.innerHTML = `${next !== null ? arr[next] : "NULL"} <i class="fas fa-arrow-right next-icon"></i>`;

  // Highlight the node in original list
  document.querySelectorAll("#list .node").forEach((node, i) => {
    node.classList.remove("highlight");
    if (i === prev || i === curr || i === next) node.classList.add("highlight");
  });

  // Highlight pointer boxes
  [prevBox, currBox, nextBox].forEach(b => b.classList.remove("highlight"));
  if(prev !== null) prevBox.classList.add("highlight");
  if(curr !== null) currBox.classList.add("highlight");
  if(next !== null) nextBox.classList.add("highlight");
}

function render() {
  renderList(listDiv, arr);
  const reversed = prev !== null ? arr.slice(0, prev + 1).reverse() : [];
  renderList(revDiv, reversed);
}

function renderList(div, array) {
  div.innerHTML = "";
  array.forEach(v => {
    const node = document.createElement("div");
    node.className = "node"; node.innerText = v;
    div.appendChild(node);
  });
}