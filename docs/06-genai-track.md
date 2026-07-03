# GenAI / LLM Track + Portfolio Project

You teach this material — the track's job is converting teaching fluency into interview depth and one hiring-grade artifact.

## Depth topics (W13–W23, weekend slots)

- RAG beyond basics: chunking strategy trade-offs, hybrid search (BM25 + dense), reranking, contextual retrieval, query rewriting, multi-hop
- Evals (the differentiator in 2026 loops): RAGAS metrics, LLM-as-judge design + its failure modes, golden sets, regression evals in CI
- Fine-tuning vs RAG vs prompting: LoRA/QLoRA mechanics, when FT actually wins, data requirements, catastrophic forgetting
- Inference engineering: KV-cache, quantization (GPTQ/AWQ concepts), batching, speculative decoding, latency/cost budgets
- Agents: tool use, MCP (you know it — be able to design it on a whiteboard), planning loops, failure containment, human-in-the-loop
- Guardrails & safety: prompt injection defenses, PII handling, output validation, tracing/observability (LangSmith)

## Portfolio project (starts W13, ships W20)

One project, hiring-grade, on GitHub — quality over quantity:

**"Production RAG with evals"** — an end-to-end system over a real document corpus (pick a fintech-flavored one: regulatory filings / clearing docs — your domain):
- Hybrid retrieval + reranking; contextual chunking
- Eval harness: golden Q&A set, RAGAS + LLM-as-judge, regression run in CI (GitHub Actions)
- Tracing (LangSmith or OpenTelemetry), cost + latency dashboard
- Honest README: architecture diagram, trade-offs made, eval results table, what you'd do at 10x scale
- Optional stretch: MCP server exposing it as a tool + a voice front-end (Retell/ElevenLabs — your teaching stack)

Why this one: it overlaps your Clear Street work, your teaching, and exactly what Applied AI loops probe. Every interview answer gets to end with "…and I can show you: it's on my GitHub."

## Interview mapping

- "Design an enterprise assistant" → your portfolio architecture, narrated
- "How do you evaluate LLM output?" → your eval harness, with numbers
- "RAG vs fine-tuning?" → the W16 study + a concrete cost/latency table
- "Tell me about a production AI system" → SARIMA/fraud stories + this project
