# Mood Pulse – PR1 Capacitor

Aplicación móvil desarrollada con tecnologías web y empaquetada con Capacitor.

## Descripción
Mood Pulse es una app sencilla que permite al usuario seleccionar su estado de ánimo (1–5).  
El valor seleccionado se guarda localmente y modifica una animación generativa en pantalla.

## Funcionalidades
- Canvas con animación generativa (p5.js)
- Interacción mediante botones
- Almacenamiento local con localStorage
- Integración de funcionalidad nativa: vibración

## Stack tecnológico
- Vite + Vanilla JavaScript
- p5.js
- Capacitor
- @capacitor/haptics

## Ejecución del proyecto
```bash
npm install
npm run build
npx cap sync android
npx cap open android

## Licencia
Este proyecto se distribuye bajo la licencia MIT.