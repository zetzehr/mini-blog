---
title: Rutas dinámicas
date: 2026-11-22 
description: Cómo capturar parámetros de la URL con carpetas [slug] en el App Router.
---

Las carpetas con `[corchetes]` capturan parámetros de la URL.

```tsx
const { slug } = await params;
```

Con `generateStaticParams` le dices a Next qué valores existen.