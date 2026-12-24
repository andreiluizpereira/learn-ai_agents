/*
  Relatório do agente contra evidência medida. O aluno opina antes de ver a prova.

  <div class="claims"><script type="application/json">
  {
    "claims": [ { "text": "Afirmação do relatório", "verdict": "ok" | "bad" | "human", "evidence": "O que foi medido", "note": "Por que o agente errou ou acertou" } ],
    "lesson": "Conclusão mostrada depois da última prova"
  }
  </script></div>
*/
document.querySelectorAll(".claims").forEach((root) => {
  const { claims, lesson } = JSON.parse(root.querySelector("script").textContent);
  const verdicts = { ok: "Confere", bad: "Não confere", human: "Só uma pessoa pode julgar" };
  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };

  const list = el("ol", "claims-list");
  const end = el("p", "trace-lesson");
  end.setAttribute("aria-live", "polite");
  let open = 0;

  claims.forEach((claim) => {
    const item = el("li");
    const said = el("div", "claims-said");
    said.append(el("span", "trace-who", "O agente escreveu"), el("span", "", claim.text));

    const proof = el("div", "claims-proof");
    proof.setAttribute("aria-live", "polite");
    const buttons = el("div", "options");
    ["Confio", "Desconfio"].forEach((label) => {
      const button = el("button", "", label);
      button.type = "button";
      button.addEventListener("click", () => {
        proof.replaceChildren(
          el("span", "trace-who", `Você: ${label.toLowerCase()}. A prova: ${verdicts[claim.verdict].toLowerCase()}`),
          el("span", "claims-evidence", claim.evidence),
          el("span", "trace-out", claim.note)
        );
        proof.classList.add(claim.verdict);
        open += 1;
        if (open === claims.length) end.textContent = lesson;
      });
      buttons.append(button);
    });
    proof.append(buttons);
    item.append(said, proof);
    list.append(item);
  });

  root.append(list, end);
});
