# 📖 Guía de Uso del Gestor de Prompts en Obsidian

Esta guía explica cómo aprovechar al máximo tu bóveda en Obsidian para organizar, versionar y perfeccionar tus prompts de Inteligencia Artificial.

---

## 🚀 Flujo de Trabajo Recomendado

### 1. Crear un Nuevo Prompt
- En Obsidian, haz clic en **Nueva Nota** dentro de `01 - Prompts/` (en la subcarpeta adecuada según su categoría).
- Usa la plantilla `Template - AI Prompt` situada en `00 - Meta/Templates/`.
- Asigna valores a los metadatos YAML:
  - `status`: `draft` (borrador), `testing` (en pruebas) o `production` (aprobado).
  - `target_models`: Lista de modelos con los que funciona mejor.
  - `tags`: Etiquetas para búsquedas rápidas (ej: `#prompt/coding`, `#status/production`).

### 2. Usar Snippets Modulares
- En lugar de repetir bloques de texto (como reglas de formato JSON, razonamiento paso a paso, o guards de seguridad), utiliza enlaces de Obsidian como `[[JSON Output Guard]]` o `[[Chain of Thought Reasoning]]`.
- Esto te permite actualizar un snippet central en `02 - Snippets & Components/` y que se mantenga actualizado conceptualmente en todos tus prompts.

### 3. Registrar Pruebas y Evaluaciones
- Cada vez que un prompt falle o dé un resultado excepcional en un modelo específico (ej. GPT-4o vs Claude 3.5 Sonnet), crea un log en `03 - Logs & Evals/` usando la plantilla `Template - Prompt Execution Log`.
- Vincula la nota del log a tu prompt principal mediante un enlace `[[Nombre del Prompt]]`.

---

## 💡 Consejos de Prompt Engineering

1. **Variables Clarables**: Usa la convención `{{NOMBRE_VARIABLE}}` para que sea evidente qué partes del prompt deben reemplazarse antes de enviarlo.
2. **System vs User Prompts**: Separa las instrucciones de rol/comportamiento (System Prompt) del contenido dinámico (User Prompt).
3. **Control de Versiones en el Nombre/Frontmatter**: Si realizas un cambio radical en un prompt, actualiza la propiedad `version: "1.1"` o clona la nota para conservar la versión anterior.

---

## 🎨 Personalización y Plugins Útiles

Para una experiencia aún mejor en Obsidian, te recomendamos habilitar:
1. **Templates / Templater**: Menú Ajustes -> Plugins de la Comunidad -> Templater. Configura la carpeta de plantillas en `00 - Meta/Templates`.
2. **Dataview**: Te permitirá crear tablas automáticas como:
   ```dataview
   TABLE category, status, target_models
   FROM #prompt
   WHERE status = "production"
   SORT category ASC
   ```
