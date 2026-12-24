/*
  Comparador de execuções: mostra dois ou mais sistemas resolvendo o mesmo caso, passo a passo.

  <div class="trace"><script type="application/json">
  { "cases": [ {
      "label": "Nome do caso",
      "ticket": "Pedido do usuário",
      "lesson": "O que este caso ensina (aparece no fim)",
      "lanes": [ {
          "name": "Workflow",
          "steps": [ { "by": "code" | "model", "llm": true, "title": "...", "out": "..." } ],
          "result": "Desfecho"
      } ]
  } ] }
  </script></div>

  by  = quem escolheu este passo.
  llm = este passo gastou uma chamada ao modelo.
*/
document.querySelectorAll(".trace").forEach((root) => {
  const { cases } = JSON.parse(root.querySelector("script").textContent);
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

  let current = cases[0];
  let shown = 0;

  const tabs = el("div", "trace-cases");
  cases.forEach((item) => tabs.append(button(item.label, "", () => select(item))));
  const ticket = el("p", "trace-ticket");
  const controls = el("div", "trace-controls");
  const next = button("Próximo passo", "primary", () => advance());
  const reset = button("Recomeçar", "", () => select(current));
  controls.append(next, reset);
  const lanes = el("div", "trace-lanes");
  const lesson = el("p", "trace-lesson");
  lesson.setAttribute("aria-live", "polite");
  root.append(tabs, ticket, controls, lanes, lesson);

  function select(item) {
    current = item;
    shown = 0;
    [...tabs.children].forEach((tab, i) => tab.setAttribute("aria-pressed", String(cases[i] === item)));
    ticket.textContent = `“${item.ticket}”`;
    lesson.textContent = "";
    lanes.replaceChildren(
      ...item.lanes.map((lane) => {
        const box = el("section", "trace-lane");
        const count = el("p", "trace-count");
        const list = el("ol");
        list.setAttribute("aria-live", "polite");
        const result = el("p", "trace-result");
        box.append(el("h3", "", lane.name), count, list, result);
        return box;
      })
    );
    updateCounts();
    next.disabled = false;
  }

  function updateCounts() {
    current.lanes.forEach((lane, i) => {
      const calls = lane.steps.slice(0, shown).filter((step) => step.llm).length;
      lanes.children[i].querySelector(".trace-count").textContent = `Chamadas ao modelo: ${calls}`;
    });
  }

  function advance() {
    shown += 1;
    current.lanes.forEach((lane, i) => {
      const box = lanes.children[i];
      const step = lane.steps[shown - 1];
      if (step) {
        const item = el("li", step.by);
        const who = step.by === "model" ? "O modelo escolheu" : "O código escolheu";
        item.append(el("span", "trace-who", who), document.createTextNode(step.title), el("span", "trace-out", step.out));
        box.querySelector("ol").append(item);
      }
      if (shown === lane.steps.length) box.querySelector(".trace-result").textContent = lane.result;
    });
    updateCounts();
    if (shown >= Math.max(...current.lanes.map((lane) => lane.steps.length))) {
      next.disabled = true;
      lesson.textContent = current.lesson;
    }
  }

  select(current);
});
