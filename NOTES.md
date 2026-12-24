# Notas de ensino

## Preferências declaradas pelo usuário
- Começar pelos fundamentos, base sólida e agnóstica a tecnologia
- Dores reais de empresas como exemplos
- Muitos recursos visuais e interativos
- Usar modo escuro nas aulas e referências existentes e futuras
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
3. O agente disse que passou. E a prova? (concluída pelo usuário; resposta ao exercício não registrada)
4. API ou RAG? Escolher a fonte pelo tipo de pergunta, no SaaS jurídico
5. Preparar fontes jurídicas para busca: divisão, metadados e atualização
6. Onde o RAG falha: busca, evidência e avaliação
7. Padrões de workflow: encadear, rotear, paralelizar, avaliar
8. RAG agêntico e navegação em sites jurídicos
9. Múltiplos agentes: quando se justificam
10. Produção: permissões, isolamento entre escritórios, aprovação humana, custo e avaliação

## Exemplo anterior
- QA em equipe de 2 pessoas, com 3 produtos (2 desktop, 1 web). Desktop em Windows Forms e WPF. O que mais tem bugs: Promob (projeto 3D e produção de móveis). Tasks no Azure DevOps. Dor: testar bugs e features com pouca gente
- Esse exemplo permanece nas aulas 1 a 3; não é mais o caso principal das próximas aulas.

## Próxima sessão
- Fazer a aula 4 sobre API versus RAG no contexto jurídico; o exemplo DataJud é brasileiro e cobre metadados de processos públicos, não toda fonte jurídica
- Confirmar jurisdição e fontes prioritárias antes de aprofundar integrações jurídicas específicas
- Ainda não respondido: experiência com programação e LLMs
- Recordação pendente: workflow com agente dentro; objeto `Agent` em ordem fixa; agrupar passos fixos em uma ferramenta
