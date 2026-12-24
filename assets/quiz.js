/*
  Quiz com correção imediata. Uso:

  <div class="quiz-group">
    <div class="quiz" data-answer="b">
      <p class="q">Pergunta?</p>
      <div class="options">
        <button data-value="a" data-hint="Por que não é esta.">Opção A</button>
        <button data-value="b">Opção B</button>
      </div>
      <p class="why" hidden>Explicação mostrada após o acerto.</p>
    </div>
    <p class="quiz-score"></p>
  </div>

  Quem erra recebe a dica da opção e tenta de novo. O placar conta só acertos de primeira.
*/
document.querySelectorAll(".quiz-group").forEach((group) => {
  const quizzes = [...group.querySelectorAll(".quiz")];
  const score = group.querySelector(".quiz-score");
  let solved = 0;
  let firstTry = 0;

  if (score) score.setAttribute("aria-live", "polite");

  quizzes.forEach((quiz) => {
    const buttons = [...quiz.querySelectorAll("button[data-value]")];
    const why = quiz.querySelector(".why");
    const feedback = document.createElement("p");
    feedback.className = "feedback";
    feedback.setAttribute("aria-live", "polite");
    quiz.append(feedback);
    let missed = false;

    buttons.forEach((button) => {
      button.type = "button";
      button.addEventListener("click", () => {
        if (button.dataset.value !== quiz.dataset.answer) {
          missed = true;
          button.classList.add("wrong");
          button.disabled = true;
          feedback.textContent = "Ainda não. " + (button.dataset.hint || "Tente outra opção.");
          return;
        }

        button.classList.add("right");
        buttons.forEach((b) => (b.disabled = true));
        feedback.textContent = "Certo. " + (why ? why.textContent.trim() : "");
        solved += 1;
        if (!missed) firstTry += 1;
        if (score && solved === quizzes.length) {
          score.textContent = `${firstTry} de ${quizzes.length} de primeira.`;
        }
      });
    });
  });
});
