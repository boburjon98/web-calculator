const display = document.getElementById("display");
let cur = "0";
let prev = null;
let op = null;
let fresh = false;

function show() {
  display.textContent = cur;
}

function inputNum(n) {
  if (fresh) { cur = n; fresh = false; }
  else cur = cur === "0" ? n : cur + n;
  show();
}

function inputDot() {
  if (fresh) { cur = "0."; fresh = false; }
  else if (!cur.includes(".")) cur += ".";
  show();
}

function setOp(next) {
  if (op && !fresh) equals();
  prev = parseFloat(cur);
  op = next;
  fresh = true;
}

function equals() {
  if (op == null || prev == null) return;
  const a = prev;
  const b = parseFloat(cur);
  let r = b;
  if (op === "+") r = a + b;
  if (op === "-") r = a - b;
  if (op === "*") r = a * b;
  if (op === "/") r = b === 0 ? "Error" : a / b;
  cur = typeof r === "number" ? String(Number(r.toPrecision(12))) : r;
  op = null;
  prev = null;
  fresh = true;
  show();
}

document.querySelector(".keys").addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  if (btn.dataset.num != null) return inputNum(btn.dataset.num);
  if (btn.dataset.op) return setOp(btn.dataset.op);
  const act = btn.dataset.act;
  if (act === "dot") return inputDot();
  if (act === "eq") return equals();
  if (act === "clear") { cur = "0"; prev = null; op = null; fresh = false; return show(); }
  if (act === "sign") { cur = String(parseFloat(cur) * -1); return show(); }
  if (act === "pct") { cur = String(parseFloat(cur) / 100); return show(); }
});

show();
