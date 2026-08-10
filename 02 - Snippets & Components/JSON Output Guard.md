---
title: "JSON Output Guard"
snippet_type: "Output Schema"
tags:
  - snippet/json
  - snippet/guardrail
---

# 🧩 Snippet: JSON Output Guard

> **Propósito:** Garantizar que el LLM devuelva **exclusivamente** un objeto/array JSON válido sin texto introductorio, markdown o comentarios extra.

---

## 📝 Contenido del Snippet

```text
CRITICAL OUTPUT CONSTRAINT:
- Respond EXCLUSIVELY with a valid JSON object matching the JSON schema requested below.
- Do NOT include any introductory or concluding text, explanations, markdown codeblock formatting (do not wrap in ```json), or backticks.
- Ensure all keys and strings are strictly enclosed in double quotes.
- The output must be directly parseable by JSON.parse().
```
