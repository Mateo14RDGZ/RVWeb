# RV Automóviles — sitio público

Sitio institucional y catálogo inicial, separado del sistema privado de gestión.

## Ejecutar

```bash
npm install
npm run dev
```

## Antes de publicar

1. Completar `business` al inicio de `script.js` con WhatsApp, teléfono, email y dirección reales.
2. El array `vehicles` contiene las 20 unidades disponibles consultadas el 31/07/2026. Actualizarlo cuando cambie el inventario o conectarlo a una API pública segura.
3. Confirmar textos de financiación y horarios con el local.

## Publicación

El proyecto es compatible con Vercel. El comando de build es `npm run build` y la carpeta de salida es `dist`.
