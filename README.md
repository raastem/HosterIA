# HosterIA — MVP para Inversores
Stack: **React (CDN) + Tailwind + Chart.js**. Deploy estático (sirve para GitHub Pages / Vercel).

## Estructura
- `index.html` — Contenedor y enlaces.
- `styles.css` — Tokens de color/estilo según la paleta.
- `app.js` — Componentes React (Hero, Problema con gráfico, Servicios, Demo/Simulador, Alianzas, Inversores).
- `assets/hosteria-logo.jpg` — Logo (placeholder).

## Puntos de integración (comentados en código)
- **Firebase Auth** para la sección de Inversores.
- **Firestore** para guardar leads del simulador (`simulatorLeads`).
- **API HosterIA Brain** para pricing dinámico.

## Correr local
Solo abre `index.html` en tu navegador o sirve con un static server.

## Deploy
- Vercel o GitHub Pages (sube la carpeta tal cual).

## Colores
- Primario: #0A2463
- Secundario: #2E8E89
- Acento: #FF6B35
- Neutros: #FFFFFF, #F5F7FA
