<div align="center">

# ⚡ Prompt Matrix PRO

**Gestor Multiplataforma Anti-Slop de Prompts de IA con Base de Datos Personalizable, Explorador Nativo de Directorios, Encriptación AES-256 y 10 Temas de VS Code**

[![License: MIT](https://img.shields.io/badge/License-MIT-emerald.svg)](https://opensource.org/licenses/MIT)
[![Version: v1.0.0 PRO](https://img.shields.io/badge/Version-v1.0.0%20PRO-indigo.svg)](#-versión-y-pie-de-página)
[![Multiplatform](https://img.shields.io/badge/Platform-macOS%20%7C%20Windows-amber.svg)](#-descarga-e-instalación)
[![Open Source](https://img.shields.io/badge/Open%20Source-100%25-blue.svg)](#-licencia)

<p align="center">
  <img src="public/icon.png" width="160" alt="Prompt Matrix PRO Logo" style="border-radius: 28px; box-shadow: 0 10px 30px rgba(16, 124, 16, 0.4);" />
</p>

</div>

---

## 📖 Descripción General

**Prompt Matrix PRO** es una aplicación multiplataforma (macOS y Windows) diseñada para ingenieros de software y creadores que utilizan IA. Permite gestionar, versionar y ejecutar prompts de Inteligencia Artificial (ChatGPT, Codex, OpenCode, Gemini 1.5 Pro y Claude 3.5 Sonnet) con sustitución dinámica de variables `{{var}}`, encriptación de datos, contraseña maestra con **5 códigos de seguridad de emergencia** (`PMX-XXXX-XXXX`), explorador nativo de carpetas de la base de datos y 10 temas inspirados en los IDEs más populares de VS Code.

---

## 🎨 Identidad de Marca & Galería de 10 Temas VS Code

La interfaz cuenta con el color distintivo **Verde Xbox** (`#107C10` / `#00D757`) con detalles en negro en el logotipo, insignias y botones de acción principal, integrado con 10 temas dinámicos de VS Code:

### 🌙 5 Temas Oscuros:
1. **Atom One Dark (Predeterminado)** — Fondo `#282c34` con vivos en Verde Xbox.
2. **Dracula Official** — Fondo `#282a36` con acento Púrpura `#bd93f9`.
3. **Monokai Pro** — Fondo `#2d2a2e` con acento Amarillo `#ffd866`.
4. **GitHub Dark Default** — Fondo `#0d1117` con acento Verde `#238636`.
5. **Tokyo Night** — Fondo `#1a1b26` con acento Azul `#7aa2f7`.

### ☀️ 5 Temas Luminosos:
6. **GitHub Light Default (Predeterminado)** — Fondo `#ffffff` con vivos en Verde Xbox.
7. **Atom One Light** — Fondo `#fafafa` con acento Azul `#4078f2`.
8. **Solarized Light** — Fondo `#fdf6e3` con acento Cyan `#268bd2`.
9. **Nord Light (Snow Storm)** — Fondo `#eceff4` with acento Nord `#5e81ac`.
10. **Catppuccin Latte** — Fondo `#eff1f5` con acento Mauve `#8839ef`.

---

## 📁 Explorador Nativo de Ubicación de Base de Datos

En la pantalla de Configuración (pestaña *Directorio Base Datos*), puedes hacer clic en el botón **`Examinar...`** para abrir el explorador de archivos nativo del sistema operativo (macOS Finder / Windows Explorer) y seleccionar cualquier carpeta en tu disco o servicio en la nube (iCloud, Google Drive, OneDrive).

```text
 ┌────────────────────────────────────────────────────────────────────────┐
 │ 📁 Ruta de la Base de Datos Local                                      │
 │ [Prompt Matrix/db                         ] [Examinar...] [Guardar]│
 └────────────────────────────────────────────────────────────────────────┘
```

---

## 📊 Diagrama Didáctico del Flujo de Trabajo

```text
 ┌────────────────┐       ┌────────────────┐       ┌────────────────┐       ┌────────────────┐
 │ 1. Crear Prompt│ ────► │ 2. Playground  │ ────► │3. Copiar (1-clic)│ ────► │ 4. Persistencia│
 │   Con {{var}}  │       │ Llenar {{var}} │       │ Listo para IA  │       │ DB Local/JSON  │
 └────────────────┘       └────────────────┘       └────────────────┘       └────────────────┘
                                  │
                                  ▼
                        ┌──────────────────┐
                        │ Seguridad & Lock │
                        │  AES-256 + PMX   │
                        └──────────────────┘
```

---

## 📥 Descarga e Instalación

Descarga los instaladores oficiales desde la sección **Releases** de este repositorio:

### 🍎 macOS
- **Instalador DMG**: `Prompt Matrix-1.0.0.dmg`
- **Portable ZIP**: `Prompt Matrix-1.0.0-mac.zip`

### 🪟 Windows
- **Instalador ejecutable**: `Prompt Matrix-1.0.0-Setup.exe`
- **Versión Portable**: `Prompt Matrix-1.0.0-Portable.exe`

---

## 🛠️ Desarrollo Local

```bash
# 1. Clonar el repositorio
git clone URL_DEL_REPOSITORIO
cd prompt-matrix

# 2. Instalar dependencias
npm install

# 3. Modo desarrollo Web
npm run dev

# 4. Compilar distribuibles nativos macOS / Windows
npm run dist:mac
npm run dist:win
```

---

## 📄 Licencia

Este proyecto está distribuido gratuitamente bajo la Licencia MIT. Consulta el archivo [LICENSE](LICENSE) para más información.
