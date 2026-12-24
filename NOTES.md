# Notas de ensino

## Preferências declaradas pelo usuário
- Começar pelos fundamentos, base sólida e agnóstica a tecnologia
- Dores reais de empresas como exemplos
- Muitos recursos visuais e interativos
- Tecnologias e frameworks consolidados nos exemplos
- Explorar equivalências entre tecnologias e conceitos
- Usar analogias
- Todo link abre em nova guia: `target="_blank" rel="noopener"`, inclusive entre aulas e referências

## Convenções do curso
- Idioma: português do Brasil. Termos seguem `reference/glossario.html`
- Azul contínuo = o código escolhe. Laranja tracejado = o modelo escolhe
- Analogia central: trem (workflow) e táxi (agente). Dizer sempre onde a analogia falha
- Analogia da aula 2: especialista ao telefone (modelo), operador (código), caderno (histórico)
- Componentes: `assets/course.css`, `assets/quiz.js`, `assets/trace-compare.js`, `assets/context-stepper.js`, `assets/claim-check.js` (uso descrito no topo de cada arquivo)
- Toda aula acrescenta termos ao glossário e linhas à tabela de equivalências, quando houver

## Trilha provável (revisar conforme o que o usuário demonstrar)
1. Quem decide o próximo passo? (feita, ver LR-0001 e LR-0002)
2. O que acontece em cada volta do agente? (feita, exercício final em LR-0003; resultado dos quizzes não informado)
3. O agente disse que passou. E a prova? (criada, inserida antes do RAG por causa do LR-0003)
4. RAG padrão: por que o modelo não sabe, e como dar a consulta certa
5. Onde o RAG falha: chunking, busca, avaliação
6. Padrões de workflow: encadear, rotear, paralelizar, avaliar
7. RAG agêntico
8. Múltiplos agentes: quando se justificam
9. Produção: permissões, aprovação humana, custo, avaliação

## Caso do usuário
- QA em equipe de 2 pessoas, com 3 produtos (2 desktop, 1 web). Desktop em Windows Forms e WPF. O que mais tem bugs: Promob (projeto 3D e produção de móveis). Tasks no Azure DevOps. Dor: testar bugs e features com pouca gente

## Próxima sessão
- Comentar o exercício da aula 3 (esperado, observado, corretor). Verificar se a prova proposta independe do agente
- Aula 4, RAG: de onde vem o "esperado" quando está em US ou manual do Promob
- Ainda não respondido: experiência com programação e LLMs. Perguntar também se o Promob tem API, plugin ou linha de comando
- Recordação pendente: workflow com agente dentro; objeto `Agent` em ordem fixa; agrupar passos fixos em uma ferramenta
