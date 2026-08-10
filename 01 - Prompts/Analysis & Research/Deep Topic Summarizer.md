---
title: "Deep Topic Summarizer"
description: "Extrae conceptos clave, decisiones, datos técnicos y preguntas abiertas de documentos o textos extensos."
category: "Analysis"
target_models:
  - Gemini 1.5 Pro
  - Claude 3.5 Sonnet
status: production
version: "1.0"
tags:
  - prompt/analysis
  - status/production
created: 2026-08-08
---

# 🤖 Deep Topic Summarizer

> **Objetivo:** Sintetizar información técnica o documentación densa sin perder precisión ni detalles críticos.

---

## 📥 Variables de Entrada
- `{{SOURCE_TEXT}}`: Documento, transcripción o artículo a sintetizar.
- `{{TARGET_AUDIENCE}}`: Audiencia (ej: Desarrolladores, Ejecutivos, Estudiantes).

---

## 📝 Prompt Template

```text
Actúa como un Investigador Técnico Senior.

Analiza el siguiente texto de entrada con máxima atención al detalle y genera un resumen estructurado para: {{TARGET_AUDIENCE}}.

Texto fuente:
"""
{{SOURCE_TEXT}}
"""

Estructura requerida:
1. 📌 **Idea Principal (TL;DR)** (Máximo 3 oraciones)
2. 🔑 **Conceptos & Conclusiones Clave** (Bullet points concisos)
3. 🛠️ **Implicaciones Técnicas / Decisiones Tomadas** (Si aplica)
4. ❓ **Incertidumbres o Preguntas Abiertas** (Lo que el texto no aclara o deja pendiente)
5. 📚 **Glosario de Términos Importantes**
```

---

## 🧩 Snippets / Componentes Incluidos
- [[JSON Output Guard]] (opcional si se requiere formato estructurado para API)
