# 🎯 Prompt Hub — Gestor de Prompts de IA

¡Bienvenido a tu sistema de gestión de Prompts en Obsidian! Este espacio está organizado para almacenar, versionar, estructurar y optimizar todos los prompts que utilices con modelos de IA (ChatGPT, Claude, Gemini, Ollama, etc.).

---

## 📂 Estructura de la Bóveda (Vault)

```text
Prompt Matrix/
├── 00 - Meta/
│   ├── Templates/
│   │   ├── Template - AI Prompt.md
│   │   ├── Template - Prompt Execution Log.md
│   │   └── Template - Reusable Snippet.md
│   └── Guía de Uso.md
├── 01 - Prompts/
│   ├── Coding/
│   ├── Writing & Content/
│   ├── Analysis & Research/
│   ├── Productivity & Agents/
│   └── System Prompts/
├── 02 - Snippets & Components/
└── 03 - Logs & Evals/
```

---

## 📊 Vistas Rápida y Colecciones

### 🚀 Prompts Listos para Producción (`status: production`)
- [[Code Reviewer & Refactorer]] — Revisión y refactorización limpia de código.
- [[Task Orchestrator & Planner]] — Desglose de tareas complejas paso a paso.
- [[Deep Topic Summarizer]] — Análisis profundo y síntesis de documentos/temas.

### ⚙️ System Prompts Destacados
- [[Expert Technical Mentor]] — Asistente técnico que explica arquitectura y conceptos sin rodeos.

### 🧩 Snippets Modulares Reutilizables
- [[JSON Output Guard]] — Regla estricta para forzar salidas en formato JSON válido.
- [[Chain of Thought Reasoning]] — Instrucción para razonamiento paso a paso antes de responder.

---

## 🏷️ Sistema de Etiquetas Sugerido

- `#prompt/coding` — Desarrollo, SQL, refactorización, debugging.
- `#prompt/writing` — Copywriting, redacción, corrección de estilo.
- `#prompt/analysis` — Resumen, extracción de datos, síntesis.
- `#prompt/system` — System Prompts para agentes o configuraciones de modelo.
- `#status/draft` — Prompt en fase de borrador o prueba.
- `#status/production` — Prompt probado y optimizado.
- `#model/gpt4` `#model/claude3-5` `#model/gemini` `#model/local` — Modelos probados.

---

## 🛠️ Plugins Recomendados de Obsidian para Prompts

1. **Templater**: Para insertar plantillas de prompts de forma rápida con alt+E o accesos directos.
2. **Dataview**: Para generar tablas dinámicas automáticas filtrando prompts por etiqueta, modelo o estado.
3. **Copilot / Smart Connections**: Para interactuar directamente con tus notas usando IA dentro de Obsidian.
4. **Tag Wrangler**: Para renombrar y reorganizar tus etiquetas fácilmente.

---

## ➕ ¿Cómo agregar un nuevo Prompt?
1. Ve a la carpeta `01 - Prompts/` (o la subcarpeta que corresponda).
2. Crea una nueva nota.
3. Usa la plantilla [[Template - AI Prompt]] (copiando su contenido o mediante el plugin Templater/Templates de Obsidian).
4. Llena los metadatos YAML (título, modelo objetivo, variables, versión y estado).
