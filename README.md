# Algebrag · Fundamentos Algebraicos para la IA (UNED)

Aplicación web interactiva de estudio para la asignatura **Fundamentos Algebraicos para la Inteligencia Artificial** del Grado de la UNED, inspirada en el estilo visual de *3Blue1Brown* (con selector de modo oscuro/claro), renderizado matemático con **KaTeX** y laboratorios interactivos 2D/3D en **Three.js**.

## Qué incluye

1. **Explicación completa de los 5 temas** siguiendo la notación del texto base de la asignatura (*Escalares*, *Tensores, matrices y vectores*, *Matrices y tensores como aplicaciones*, *Procesos de triangulación* y *Procesos de diagonalización*), con intuición geométrica, conexión con IA y avisos de trampas frecuentes de examen.
2. **Resúmenes con micro-ejemplos sencillos**: cada bloque de resumen incorpora su propio ejemplo corto resuelto paso a paso.
3. **Laboratorios interactivos 2D y 3D (Three.js)**:
   - **Tema I**: Hélice 3D de Euler $e^{it}$, polígono de raíces $n$-ésimas en el plano de Argand e inspector IEEE 754 (FP32) + redondeo al par más cercano.
   - **Tema II**: Ortogonalización de Gram-Schmidt 3D, proyección ortogonal sobre subespacios e inspector de tensores de orden 3.
   - **Tema III**: Deformación lineal del cubo unidad ($|\det A|$, orientación y autovectores) y relieve 3D de formas cuadráticas $u^T A u$.
   - **Tema IV**: Geometría 3D del ajuste por mínimos cuadrados ($QR$) sincronizada con la recta de regresión 2D.
   - **Tema V**: Descomposición geométrica paso a paso de la SVD ($V^T \to \Sigma \to U$) sobre la esfera unidad y compresor de rango bajo (Eckart-Young).
4. **90 ejercicios graduados** (18 por tema: **6 fáciles + 6 medios + 6 tipo examen**), con autocorrección, pistas y resolución paso a paso.
5. **Generador de Exámenes UNED**: modo mixto, solo test (con penalización $-1/3$) o solo desarrollo, cronómetro, variantes numéricas dinámicas y calculadora oficial de nota final UNED ($N_p$, $N_{\text{pec}}$, $N_{\text{pra}}$).

## Desarrollo local

```bash
npm install
npm run dev
```

## Compilación estática y despliegue en Cloudflare

Consulta [CLOUDFLARE.md](./CLOUDFLARE.md) para publicar en **Cloudflare Pages** o **Cloudflare Workers Static Assets** directamente desde GitHub (`scavro/Algebrag`).
