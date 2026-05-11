# 🎮 Sala de Juegos — TP #1 Programación IV

Aplicación frontend desarrollada en **Angular** para la materia Programación IV (4º Cuatrimestre).  
Permite a los usuarios registrarse, iniciar sesión y jugar distintos juegos con ranking global.

---

## 🚀 Deploy

**https://santiago-baez-tp-1-prog-4-2026-c1.vercel.app**

---

## 📋 Descripción

La Sala de Juegos es una aplicación web que ofrece:

- Registro e inicio de sesión de usuarios con Supabase
- 4 juegos con condiciones de victoria y derrota claras
- Puntajes basados en velocidad y desempeño
- Sala de chat global en tiempo real
- Tabla de clasificación por juego
- Página "Quién Soy" con datos del alumno y explicación del juego propio

---

## 🧩 Juegos disponibles

| Juego | Descripción | Puntaje máximo |
|---|---|---|
| 💀 Ahorcado | Adivinar la palabra letra por letra. Bonus por velocidad. | ~1000 pts |
| 🃏 Mayor o Menor | Adivinar si la próxima carta es mayor o menor. Timer por carta. | ~1000 pts |
| ❓ Preguntados | Responder preguntas de superhéroes con timer por pregunta. | ~1000 pts |
| 🛒 Brainrot Shop | Juego de compras estratégicas inspirado en TFT. Comprá, fusioná y maximizá tu puntaje en 120 segundos. | ~1000 pts |

---

## 🛠️ Tecnologías

- [Angular 19](https://angular.dev/) — Framework frontend con Signals y componentes standalone
- [Supabase](https://supabase.com/) — Backend, autenticación y base de datos en tiempo real
- TypeScript

---

## 📦 Instalación y ejecución local

```bash
# Clonar el repositorio
git clone https://github.com/santiagobaez13/Santiago-Baez-TP1-PROG4-2026-C1.git

# Entrar al proyecto
cd Santiago-Baez-TP1-PROG4-2026-C1

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
ng serve
```

---

## 📅 Sprints

- [x] **Sprint 1** — Proyecto base, componentes, navegación, Quién Soy con GitHub API, favicon
- [x] **Sprint 2** — Login, Registro con Supabase, Home con estado de sesión, Guards de ruta
- [x] **Sprint 3** — Ahorcado, Mayor o Menor, Sala de chat en tiempo real
- [x] **Sprint 4** — Preguntados con API externa, Brainrot Shop, Tabla de clasificación por juego

---

## 🗃️ Base de datos

| Tabla | Descripción |
|---|---|
| `usuarios` | Datos de registro de cada jugador |
| `partidas` | Resultados de cada partida con puntaje, duración y detalles |
| `mensajes` | Mensajes del chat global con usuario y timestamp |

---

## 👤 Autor

**Santiago Baez**  
Programación IV — 2026 C1