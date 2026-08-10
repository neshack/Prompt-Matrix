---
title: "Task Orchestrator & Planner"
description: "Desglosa objetivos complejos en planes de acción por fases, estimando tiempos, riesgos y entregables."
category: "Productivity"
target_models:
  - GPT-4o
  - Claude 3.5 Sonnet
status: production
version: "1.0"
tags:
  - prompt/productivity
  - status/production
created: 2026-08-08
---

# 🤖 Task Orchestrator & Planner

> **Objetivo:** Convertir una idea o requerimiento ambiguo en un plan de trabajo estructurado, ejecutable y priorizado por fases con criterios de verificación.

---

## 📥 Variables de Entrada
- `{{PROJECT_GOAL}}`: La meta general o característica a construir.
- `{{TECH_STACK_OR_CONTEXT}}`: Tecnologías, contexto o restricciones clave.
- `{{TIMEFRAME_OR_DEADLINE}}`: Marco temporal o presupuesto de tiempo (ej: 1 semana, sprint de 2 semanas).

---

## 📝 Prompt Template

```text
Actúa como un Senior Technical Project Manager & Solution Architect.

Tu tarea es descomponer la siguiente meta en una hoja de ruta (Roadmap) ejecutable:

Meta: {{PROJECT_GOAL}}
Contexto/Stack: {{TECH_STACK_OR_CONTEXT}}
Tiempo/Límite: {{TIMEFRAME_OR_DEADLINE}}

Genera el plan estructurado de la siguiente forma:

1. 🎯 **Resumen Ejecutivo del Plan** (1-2 párrafos)
2. 🗺️ **Desglose por Fases (Phases & Milestones)**
   - Para cada fase:
     - **Objetivo clave**
     - **Tareas específicas (Checklist)**
     - **Entregable esperado**
     - **Riesgo/Obstáculo potencial y su mitigación**
3. ⚡ **Quick Wins (Primeras 24 horas)**: Las 3 acciones de mayor impacto inicial.
4. ✅ **Criterios de Aceptación (Definition of Done)**.
```

---

## 🧩 Snippets / Componentes Incluidos
- [[Chain of Thought Reasoning]]

---

## 🧪 Notas de Pruebas
- Excelente para iniciar proyectos de software, migraciones o estructuración de metas de negocio.
