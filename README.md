# Ejercicios de HTML y CSS

Ejercicios de maquetación resueltos en comunidad: todas las personas reproducen el mismo diseño y después comparan cómo lo hizo cada quien. Solo **HTML y CSS**, sin frameworks ni JavaScript.

**Ver las soluciones:** https://ifee09.github.io/ejercicios-html-y-css/

## Ejercicios

| # | Ejercicio | Se practica | Soluciones |
|---|---|---|---|
| 1 | [Encabezado y portada de un blog](ejercicio-1) | Flexbox, submenús con `<details>`, carrusel con `:has()`, diseño para celular | 2 |

| Diseño pedido | Solución de Farid |
|---|---|
| ![Diseño pedido](ejercicio-1/ejercicio-1.jpg) | ![Solución de Farid](docs/ejercicio-1-farid.png) |

## Participar

1. Haz un **fork** del repositorio y clónalo.
2. Crea tu carpeta dentro del ejercicio: `ejercicio-1/Tu-Nombre/`.
3. Pon ahí tu `index.html` y tus estilos. No cambies las carpetas de otras personas.
4. Agrega tu nombre a la tabla de soluciones del ejercicio y a `index.html`.
5. Abre un **pull request** con una captura de tu resultado.

Antes de enviarlo, revisa:

- [ ] Se ve bien en escritorio y en celular (390 px de ancho), sin barra horizontal.
- [ ] Usa etiquetas con significado: `header`, `nav`, `main`, `article`.
- [ ] Las imágenes tienen `alt` y todo se puede usar con el teclado.
- [ ] El [validador del W3C](https://validator.w3.org/) no marca errores.

## Estructura

```
index.html              Índice de ejercicios y soluciones
ejercicio-1/
  README.md             Enunciado, reglas y pistas
  ejercicio-1.jpg       Diseño a reproducir
  Nombre-Apellido/      Una carpeta por participante
pruebas/                Pruebas de las soluciones (Playwright)
```

## Verlo en local

```bash
git clone https://github.com/IFEE09/ejercicios-html-y-css.git
cd ejercicios-html-y-css
python3 -m http.server 8000
# http://localhost:8000
```

Pruebas (opcionales): `npm install && npx playwright install chromium && npm test`.

## Participantes

[Farid Espadas](https://github.com/IFEE09), [José Avilés](https://github.com/DarozZero) y Diego Burgos.
