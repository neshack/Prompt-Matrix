---
title: "{{title}}"
description: "Breve descripción de lo que logra este prompt"
category: "Coding | Writing | Analysis | Productivity | System"
target_models:
  - GPT-4o
  - Claude 3.5 Sonnet
  - Gemini 1.5 Pro
status: draft # draft | testing | production | deprecated
version: "1.0"
tags:
  - prompt/category
  - status/draft
created: {{date}}
---

# 🤖 {{title}}

> **Objetivo:** [Explicación concisa del propósito y resultado esperado]

---

## 📥 Variables de Entrada
- `{{VARIABLE_1}}`: [Descripción de la variable 1, ej: Código fuente a analizar]
- `{{VARIABLE_2}}`: [Descripción de la variable 2, ej: Lenguaje de programación]

---

## 🎭 System Prompt (Opcional)
```text
Actúa como un experto en [área]. Tu misión es [misión principal].
Mantén un tono [profesional/conciso/directo] y sigue estrictamente las reglas definidas.
```

---

## 📝 Prompt Template
```text
[INSERTA AQUÍ EL PROMPT COMPLETO]

Contexto:
{{VARIABLE_1}}

Instrucciones:
1. ...
2. ...

Formato de salida deseado:
- ...
```

---

## 🧩 Snippets / Componentes Incluidos
- [[JSON Output Guard]] (si aplica)
- [[Chain of Thought Reasoning]] (si aplica)

---

## 🧪 Notas de Pruebas y Evaluación
- **Resultado en Claude 3.5 Sonnet:** [Excelente / Requiere ajustar X variable]
- **Resultado en GPT-4o:** [Funciona bien, pero tiende a expandirse demasiado]
- **Mejoras pendientes:** [Optimizar concisión, agregar guardrails]
