/*
  Mostra o histórico de um agente crescendo, mensagem a mensagem, em duas colunas (código e modelo).

  <div class="ctx"><script type="application/json">
  {
    "start": [ { "kind": "Instruções", "text": "..." } ],
    "scenarios": [ {
        "label": "Nome do cenário",
        "lesson": "Conclusão mostrada no fim",
        "events": [ { "by": "model" | "code", "kind": "Pedido", "why": "opcional", "text": "..." } ]
    } ]
  }
  </script></div>

  Cada evento "model" conta como uma volta, em que o modelo relê todo o histórico anterior.
*/
document.querySelectorAll(".ctx").forEach((root) => {
  const { start, scenarios } = JSON.parse(root.querySelector("script").textContent);
  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const button = (text, className, onClick) => {
    const node = el("button", className, text);
    node.type = "button";
    node.addEventListener("click", onClick);
    return node;
  };

  let current = scenarios[0];
  let shown = 0;
  let reread = 0;

  const tabs = el("div", "trace-cases");
  scenarios.forEach((item) => tabs.append(button(item.label, "", () => select(item))));
  const controls = el("div", "trace-controls");
  const next = button("Avançar", "primary", () => advance());
  controls.append(next, button("Recomeçar", "", () => select(current)));
  const status = el("p", "ctx-status");
  status.setAttribute("aria-live", "polite");
  const counts = el("p", "trace-count");
  const heads = el("div", "ctx-heads");
  heads.append(el("span", "by-code", "Código"), el("span", "by-model", "Modelo"));
  const list = el("ol", "ctx-list");
  const lesson = el("p", "trace-lesson");
  lesson.setAttribute("aria-live", "polite");
  root.append(tabs, controls, status, counts, heads, list, lesson);

  function addItem(event, by) {
    const item = el("li", by);
    item.append(el("span", "trace-who", event.kind));
    if (event.why) item.append(el("span", "ctx-why", event.why));
    item.append(el("span", event.code ? "ctx-code" : "", event.text));
    list.append(item);
  }

  function updateCounts() {
    const turns = current.events.slice(0, shown).filter((event) => event.by === "model").length;
    counts.textContent = `Voltas: ${turns} · Itens no histórico: ${start.length + shown} · Itens lidos pelo modelo, somando as voltas: ${reread}`;
  }

  function select(item) {
    current = item;
    shown = 0;
    reread = 0;
    [...tabs.children].forEach((tab, i) => tab.setAttribute("aria-pressed", String(scenarios[i] === item)));
    list.replaceChildren();
    start.forEach((event) => addItem(event, "code"));
    lesson.textContent = "";
    status.textContent = `O código montou o histórico inicial, com ${start.length} itens.`;
    next.disabled = false;
    updateCounts();
  }

  function advance() {
    const event = current.events[shown];
    if (event.by === "model") {
      const size = start.length + shown;
      reread += size;
      status.textContent = `O modelo leu os ${size} itens do histórico e respondeu.`;
    } else {
      status.textContent = "O código executou o pedido e anotou o resultado no histórico.";
    }
    addItem(event, event.by);
    shown += 1;
    updateCounts();
    if (shown === current.events.length) {
      next.disabled = true;
      lesson.textContent = current.lesson;
    }
  }

  select(current);
});
