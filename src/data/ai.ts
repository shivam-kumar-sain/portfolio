export type Concept = {
  id: string;
  name: string;
  description: string;
};

export const aiConcepts: Concept[] = [
  {
    id: "llms",
    name: "Large Language Models",
    description: "Reasoning engines behind modern conversational and generative products.",
  },
  {
    id: "prompt-engineering",
    name: "Prompt Engineering",
    description: "Designing instructions, context, and constraints for reliable outputs.",
  },
  {
    id: "function-calling",
    name: "Function Calling",
    description: "Letting models request structured actions from application code.",
  },
  {
    id: "tool-calling",
    name: "Tool Calling",
    description: "Connecting language models to APIs, databases, and external systems.",
  },
  {
    id: "rag",
    name: "RAG",
    description: "Grounding generation in retrieved, domain-specific knowledge.",
  },
  {
    id: "embeddings",
    name: "Embeddings",
    description: "Dense vector representations of meaning for search and clustering.",
  },
  {
    id: "vector-search",
    name: "Vector Search",
    description: "Approximate nearest-neighbour retrieval across semantic space.",
  },
  {
    id: "semantic-search",
    name: "Semantic Search",
    description: "Finding relevant content by intent rather than exact keywords.",
  },
  {
    id: "nlp",
    name: "NLP",
    description: "Processing, understanding, and structuring human language.",
  },
  {
    id: "langchain",
    name: "LangChain",
    description: "Composable primitives for retrieval, tools, and model workflows.",
  },
  {
    id: "langgraph",
    name: "LangGraph",
    description: "Stateful graph orchestration for multi-step agentic systems.",
  },
  {
    id: "ai-integrations",
    name: "AI Integrations",
    description: "Bringing model capabilities into production application surfaces.",
  },
];

export type WorkflowStep = {
  id: string;
  label: string;
  short: string;
  detail: string;
  tooltip: string;
};

export const ragSteps: WorkflowStep[] = [
  {
    id: "query",
    label: "User Query",
    short: "Intent",
    tooltip: "The user asks a question in natural language.",
    detail:
      "The request enters with intent, language, and optional filters. Query understanding decides whether retrieval, tool calls, or direct generation is appropriate.",
  },
  {
    id: "embedding",
    label: "Embedding Model",
    short: "Represent",
    tooltip: "Converts text into a dense vector that represents meaning.",
    detail:
      "The query is embedded into the same vector space as the indexed documents, so relevance is measured by semantic similarity rather than literal keyword overlap.",
  },
  {
    id: "vector-search",
    label: "Vector Search",
    short: "Retrieve",
    tooltip: "Finds the closest document vectors in the index.",
    detail:
      "The query vector is compared against document embeddings. The index returns the closest matches, usually filtered by tenant, language, and access rules.",
  },
  {
    id: "context",
    label: "Context Retrieval",
    short: "Ground",
    tooltip: "Assembles the most relevant passages for the model.",
    detail:
      "Top candidates are fetched, deduplicated, and ordered. The context window is assembled deliberately so the model receives evidence, not noise.",
  },
  {
    id: "llm",
    label: "LLM",
    short: "Generate",
    tooltip: "Generates an answer constrained by retrieved context.",
    detail:
      "The model receives the query and grounded context with instructions to stay within the evidence. Output shape, citations, and guardrails are enforced here.",
  },
  {
    id: "response",
    label: "Generated Response",
    short: "Answer",
    tooltip: "Returns the answer with references to supporting sources.",
    detail:
      "The response is returned with supporting references and metadata. Logs and evaluation signals close the loop for retrieval quality and answer faithfulness.",
  },
];

export const toolCallSteps: WorkflowStep[] = [
  {
    id: "request",
    label: "User Request",
    short: "Ask",
    tooltip: "A natural-language request that may require live data.",
    detail:
      "The user asks for something the model cannot know from its weights alone — an order status, a booking, or a database lookup.",
  },
  {
    id: "llm",
    label: "LLM",
    short: "Interpret",
    tooltip: "The model decides whether an external action is required.",
    detail:
      "The model interprets intent and decides whether to answer directly or request a tool call with structured arguments.",
  },
  {
    id: "selection",
    label: "Tool Selection",
    short: "Choose",
    tooltip: "Selects a permitted function and builds its arguments.",
    detail:
      "A registered tool schema constrains the model's choice. Arguments are validated before anything touches a production system.",
  },
  {
    id: "api",
    label: "API / Database",
    short: "Act",
    tooltip: "The application executes the tool against real infrastructure.",
    detail:
      "Application code — not the model — executes the call. Authentication, authorization, rate limits, and input validation stay in your control.",
  },
  {
    id: "result",
    label: "Tool Result",
    short: "Observe",
    tooltip: "Structured data is returned to the model as evidence.",
    detail:
      "The result is normalized and returned to the model. Errors are handled explicitly so the model can recover or ask for clarification.",
  },
  {
    id: "final",
    label: "Final Response",
    short: "Respond",
    tooltip: "The model composes a grounded final answer.",
    detail:
      "The model composes the final response from the tool result, with the application still owning output validation and safety checks.",
  },
];

export const aiPrinciples = [
  {
    title: "Ground before generating",
    body: "Retrieval quality decides answer quality. I prefer evidence-backed responses over confident guesses.",
  },
  {
    title: "Evaluate the pipeline",
    body: "Retrieval, ranking, and generation each need their own signals — not a single thumbs-up.",
  },
  {
    title: "Design for latency & cost",
    body: "Streaming, caching, batching, and model choice are architecture decisions, not afterthoughts.",
  },
];
