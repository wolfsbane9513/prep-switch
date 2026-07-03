# System Design Track — classic + ML system design

Starts light (W6 preview), ramps W9–W20, mock-heavy after. Senior loops weight this heavily — at 13 YOE this round often matters more than coding.

## The one framework (both flavors)

1. Requirements: functional + scale numbers + constraints (2–5 min; ask, don't assume)
2. Capacity envelope: QPS, storage, latency budget — rough numbers out loud
3. High-level design: boxes + arrows; APIs; data model
4. Deep dives: pick the 2 components the interviewer cares about
5. Bottlenecks, failure modes, trade-offs — name what you're sacrificing and why
6. (ML flavor) Data → features → model choice → training pipeline → serving → monitoring/drift
7. (GenAI flavor) Retrieval design → context assembly → model routing → evals → guardrails → cost/latency

## Study sequence

- W6: read the 7-step framework; watch one worked example end-to-end
- W9–W12: one ML SD case/week — recommendation feed, search ranking, fraud detection (your home turf), ad ranking
- W13–W18: RAG end-to-end design + portfolio build (see 06-genai-track.md)
- W19–W20: full 45-min self-run cases, recorded; W20 gate = clean end-to-end run
- W21+: weekly SD mocks (interviewing.io / Exponent / peers)

## Core cases to be fluent in (write 1-pagers)

Classic: URL shortener, rate limiter, news feed, chat system, notification system, distributed job scheduler.
ML: fraud/anomaly detection (tell YOUR SARIMA + One-Class-SVM stories), recommendation, search ranking, feature store design.
GenAI: enterprise RAG assistant, LLM gateway with routing + fallbacks, agentic workflow with tool use, eval pipeline design.

## Sources

- "System Design Interview" Vol 1–2 — Alex Xu (bytebytego.com)
- "ML System Design Interview" — Aminian & Xu
- "Generative AI System Design Interview" — Aminian & Sheng
- "Designing Machine Learning Systems" — Chip Huyen
- Eugene Yan's applied-ML essays (eugeneyan.com)

## Leverage note

Your production stories ARE the differentiator: SARIMA on Argo/K8s, fraud screening migration to unsupervised models, 1M+ daily log-entry RAG analysis. Every case you practice, end by mapping it to one real thing you shipped.
