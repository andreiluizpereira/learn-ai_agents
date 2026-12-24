# Agentes autônomos: recursos

Todos os links foram abertos em 23/12/2026.

## Knowledge

### Conceitos e arquiteturas
- [Artigo: Building effective agents (Anthropic)](https://www.anthropic.com/engineering/building-effective-agents)
  Distinção entre workflow e agente e os padrões de composição. Usar para: vocabulário base e escolha de padrão. O próprio texto avisa que as ferramentas citadas mudaram desde dez/2024.
- [Guia: AI agent orchestration patterns (Azure Architecture Center)](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/ai-agent-design-patterns)
  Níveis de complexidade e padrões multiagente, com quando usar e quando evitar. Usar para: aulas de arquitetura e múltiplos agentes.
- [Guia: How tool use works (Anthropic)](https://platform.claude.com/docs/en/agents-and-tools/tool-use/how-tool-use-works)
  Quem pede, quem executa e como o ciclo termina. Usar para: ciclo do agente e desenho de ferramentas.
- [Guia: Function calling (OpenAI)](https://developers.openai.com/api/docs/guides/function-calling)
  O mesmo ciclo em outro fornecedor, com recomendação de prazo e limite de chamadas. Usar para: equivalências.
- [Paper: ReAct (Yao et al., 2022)](https://arxiv.org/html/2210.03629v3)
  Intercalar raciocínio e ação. Usar para: origem do ciclo do agente. Lidos o resumo e a introdução.
- [Curso: AI Agents Course (Hugging Face)](https://huggingface.co/learn/agents-course/unit1/what-are-agents)
  Gratuito, com o espectro de autonomia e prática em smolagents, LlamaIndex e LangGraph. Usar para: prática complementar.

### RAG
- [Guia: Design and develop a RAG solution (Azure Architecture Center)](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/rag/rag-solution-design-and-evaluation-guide)
  Define o fluxo padrão de RAG como uma sequência fixa e cobre chunking, embeddings, busca e avaliação. Usar para: distinguir RAG de agente e apoiar todo o módulo de RAG.
- [Paper: Retrieval-Augmented Generation (Lewis et al., 2020)](https://arxiv.org/abs/2005.11401)
  Origem do termo. Usar para: memória paramétrica e não paramétrica. Só o resumo foi lido até agora.

### Frameworks
- [LangGraph: workflows and agents](https://docs.langchain.com/oss/python/langgraph/workflows-agents)
  Cada padrão implementado como grafo. Usar para: exemplos de código e equivalências.
- [OpenAI Agents SDK: running agents](https://openai.github.io/openai-agents-python/running_agents/)
  Descreve o ciclo do agente passo a passo. Usar para: aula sobre o ciclo e limites.
- [Microsoft Agent Framework: overview](https://learn.microsoft.com/en-us/agent-framework/overview/)
  Sucessor de Semantic Kernel e AutoGen, em .NET, Python e Go. Usar para: cenários corporativos com Microsoft.
- [CrewAI: agents](https://docs.crewai.com/en/concepts/agents) e [flows](https://docs.crewai.com/en/concepts/flows)
  Agentes por papel e workflows orientados a eventos. Usar para: comparação de vocabulário.

### Agentes para QA
- [Playwright Test Agents](https://playwright.dev/docs/test-agents)
  Planner, generator e healer para testes web. Usar para: exemplos ligados ao caso do usuário (produto web).
- [FlaUI](https://github.com/FlaUI/FlaUI)
  Automação de Windows Forms e WPF em .NET, com escolha entre UIA2 e UIA3. Usar para: ferramentas do agente nos produtos desktop.
- [Appium Windows Driver (arquivado)](https://github.com/appium/appium-windows-driver)
  Descontinuado. O README indica WinCore (substituto oficial) e NovaWindows. Usar para: justificar o que evitar.
- [UI Automation overview (Microsoft)](https://learn.microsoft.com/en-us/dotnet/framework/ui-automation/ui-automation-overview)
  Base comum das opções acima. Usar para: entender o que é visível para automação e o papel dos provedores.
- [Promob: integração Builder/ERP](https://suporte.promob.com/hc/pt-br/articles/31121910202129-Plugin-Builder-Integra%C3%A7%C3%A3o-ERP-Promob-Treinamento)
  Conteúdo do XML exportado (peças, programas de máquinas, furações). Usar para: evidência verificável por código.

### Avaliação e ferramentas
- [API Pública do DataJud (CNJ)](https://www.cnj.jus.br/sistemas/datajud/api-publica/)
  Explica o acesso público a metadados de processos e movimentações, com restrições para dados sigilosos. Usar para: exemplo brasileiro de consulta estruturada; não presumir que substitua a busca do texto de leis ou decisões.
- [Demystifying evals for AI agents (Anthropic)](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)
  Resultado contra relato, tipos de corretor, repetição e como começar com 20 a 50 casos reais. Usar para: aula 3 e módulo de produção.
- [Writing tools for agents (Anthropic)](https://www.anthropic.com/engineering/writing-tools-for-agents)
  Poucas ferramentas, com passos agrupados e respostas enxutas. Usar para: desenho de ferramentas.
- [Azure DevOps MCP Server (Microsoft)](https://github.com/microsoft/azure-devops-mcp)
  Ferramentas prontas para tasks e US. Usar para: integração do agente com o fluxo do usuário.

### Casos empresariais
- [Klarna: assistente de atendimento (2024)](https://www.klarna.com/international/press/klarna-ai-assistant-handles-two-thirds-of-customer-service-chats-in-its-first-month/)
  Números de atendimento no primeiro mês. Divulgação da própria empresa: usar como indício, sempre com essa ressalva.

## Wisdom (Communities)

- [LangChain Forum](https://forum.langchain.com/)
  A categoria "Talking Shop" discute construção de aplicações agênticas em geral. Usar para: dúvidas de implementação e crítica de desenho.
- [Discord do AI Agents Course (Hugging Face)](https://huggingface.co/learn/agents-course/unit0/introduction)
  O link de entrada está na introdução do curso. Usar para: estudar com outros alunos e comparar agentes.

## Gaps

- Como automatizar a área 3D do Promob: há API, plugin ou linha de comando? (perguntar ao usuário)
- Casos empresariais com resultados auditados por terceiros, e casos de fracasso documentados
- Fonte primária sobre avaliação de RAG
- Fonte primária sobre segurança: prompt injection e permissões
- Comunidade em português
