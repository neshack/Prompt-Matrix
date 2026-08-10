# ⚡ Prompt Matrix — Multiplatform AI Prompt Manager

**Prompt Matrix** es una aplicación multiplataforma moderna, ultrarrápida y con estética Cyber Neon Glassmorphism diseñada para gestionar, versionar, estructurar y ejecutar prompts de Inteligencia Artificial (ChatGPT, Claude, Gemini, Ollama, DeepSeek, Llama).

---

## ✨ Características Principales

1. **🎨 Diseño Ultra-Premium y Colores Vivos**:
   - Tema oscuro cibernético con degradados violeta/neón, efectos de cristal translúcido (Glassmorphism), microanimaciones e interfaz responsiva.
   - 3 Vistas integradas: Grid de Tarjetas, Tabla Compacta y Dashboard de Métricas/Analíticas.

2. **📁 Ubicación de Base de Datos Personalizable**:
   - Permite al usuario definir libremente cualquier directorio local o carpeta sincronizada (ej: `Prompt Matrix/db` o iCloud/Drive) donde almacenar su base de datos.
   - Muestra estadísticas en tiempo real: número de prompts, tamaño en disco (KB/MB) y fecha de sincronización.

3. **📦 Importación y Exportación JSON Completa**:
   - **Exportar JSON**: Descarga un archivo estandarizado `prompt-matrix-export-YYYY-MM-DD.json` con todos los prompts, categorías, etiquetas y configuraciones.
   - **Importar JSON**: Carga archivos previamente exportados con opción de **fusionar** (mantener existentes) o **sobrescribir**.

4. **⚡ Playground y Llenado de Variables en Tiempo Real**:
   - Inyección dinámica de variables mediante la sintaxis `{{nombre_variable}}`.
   - Detección automática de variables en el editor.
   - Modal interactivo para rellenar variables en vivo con vista previa instantánea y **copiado con 1 solo clic**.
   - Simulación de respuesta de modelo de IA incorporada.

5. **🏷️ Categorías, Etiquetas, Estado y Filtros**:
   - Categorías por defecto: Coding, Analysis, Productivity, Writing, System Prompts.
   - Filtro por estado: Producción, En Pruebas, Borrador.
   - Nube de etiquetas dinámicas, sistema de favoritos y orden por frecuencia de uso.

---

## 🛠️ Guía de Ejecución

### Desarrollo Local (Web & Desktop Shell)
```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo en http://localhost:3000
npm run dev

# 3. Compilar para Producción
npm run build
```

### Ejecutar como Aplicación de Escritorio (Electron)
```bash
npm run electron:dev
```
