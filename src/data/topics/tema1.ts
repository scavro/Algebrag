import { TopicContent } from '../../types';

export const tema1: TopicContent = {
  id: 'tema1',
  number: 'Tema 1',
  roman: 'I',
  title: 'Escalares',
  subtitle: 'Conjuntos, tuplas, bases de numeración, redondeo IEEE 754 y números complejos',
  accentColor: 'cyan',
  pagesRef: 'pp. 15–54 · Texto base UNED',
  overview:
    'Todo modelo de Inteligencia Artificial opera sobre escalares almacenados con precisión finita. Este tema construye el edificio desde sus cimientos: conjuntos, tuplas y familias indexadas; sistemas posicionales en cualquier base; racionales exactos, reales y redondeo al par más cercano (IEEE 754); hasta culminar en el cuerpo de los números complejos, la exponencial de Euler y el Teorema Fundamental del Álgebra.',
  learningGoals: [
    'Manejar conjuntos, tuplas, producto cartesiano, funciones y familias indexadas sin ambigüedad.',
    'Convertir números naturales y fraccionarios entre base 10, base 2, octal y hexadecimal.',
    'Distinguir racionales exactos en base b y aplicar el redondeo al par más cercano (IEEE 754).',
    'Operar con complejos en forma binómica y exponencial, calcular raíces n-ésimas y factorizar polinomios.',
  ],
  sections: [
    {
      id: 't1-s1',
      number: '1.1 – 1.6',
      title: 'Conjuntos, tuplas, funciones y familias indexadas',
      intuition:
        'Un conjunto agrupa elementos sin orden ni repetición, mientras que una tupla o una familia indexada asigna una etiqueta o posición precisa a cada dato: el germen directo de los vectores y tensores.',
      explanation: [
        'En la teoría ingenua de conjuntos escribimos $x \\in A$ para pertenencia y $A \\subset B$ cuando todo elemento de $A$ pertenece a $B$. Dos conjuntos son iguales si y solo si tienen exactamente los mismos elementos ($\\{1,2,2\\} = \\{2,1\\}$). Ojo: la diferencia conjuntista se escribe $A \\setminus B = \\{x \\in A : x \\notin B\\}$ y no debe confundirse con la resta aritmética.',
        'Para capturar el **orden** definimos el par ordenado $(a,b)$ (construcción de Kuratowski $\\{\\{a\\}, \\{a,b\\}\\}$) y por inducción las $n$-tuplas $(a_1, \\dots, a_n)$. El producto cartesiano $A \\times B = \\{(a,b) : a \\in A, b \\in B\\}$ cumple $|A \\times B| = |A| \\cdot |B|$.',
        'Una **función** $f : X \\to Y$ asigna a cada $x \\in X$ un único $f(x) \\in Y$ (su conjunto de funciones se denota $Y^X$). Una **familia indexada** $(x_i)_{i \\in I}$ no es más que una función $I \\to X$ donde escribimos el argumento como subíndice: así una tupla en $X^n$ es simplemente una familia indexada por $\\mathbb{N}_n = \\{1, 2, \\dots, n\\}$.',
      ],
      keyFormulas: [
        {
          label: 'Producto cartesiano e iteración',
          latex: 'A^n = \\underbrace{A \\times A \\times \\cdots \\times A}_{n\\text{ veces}}, \\qquad |A \\times B| = |A|\\cdot |B|',
        },
        {
          label: 'Conjunto de aplicaciones / familias indexadas',
          latex: 'X^I = \\{f : I \\to X\\}, \\qquad \\text{con } x = (x_i)_{i \\in I}',
        },
      ],
      aiConnection:
        'En aprendizaje automático, un dataset etiquetado es una familia indexada de pares $(x^{(i)}, y^{(i)})_{i=1}^N \\in (\\mathbb{R}^d \\times \\mathcal{Y})^N$, y los pesos de un modelo forman una gran familia indexada por nombres de capa e índices.',
      unedWarning:
        'En este texto de la UNED se considera que $0 \\in \\mathbb{N} = \\{0, 1, 2, \\dots\\}$. En cambio, para indexar tensores se usa explícitamente $\\mathbb{N}_n = \\{1, 2, \\dots, n\\}$ (empezando en $1$).',
    },
    {
      id: 't1-s2',
      number: '2.1 – 3.2',
      title: 'Sistemas de numeración posicionales y números racionales',
      intuition:
        'Un número es una entidad abstracta; su escritura en base $b$ es solo el código posicional de pesos $b^k$ que elegimos para representarlo en papel o en silicio.',
      explanation: [
        'Fijada una base entera $b \\ge 2$, todo natural se expresa de forma única mediante divisiones sucesivas como $\\sum_{k=0}^m c_k b^k$ con cifras $c_k \\in \\{0, 1, \\dots, b-1\\}$. En computación destacan el **binario** ($b=2$), **octal** ($b=8$) y **hexadecimal** ($b=16$, cifras `0–9` y `A–F`, donde cada dígito hex agrupa exactamente 4 bits).',
        'En el cuerpo $\\mathbb{Q}$ de los racionales, una fracción irreducible $p/q$ tiene **desarrollo finito (exacto) en base $b$** (pertenece a $\\mathbb{Z}_b$) si y solo si todos los factores primos de $q$ dividen a $b$. En caso contrario, su desarrollo en base $b$ es infinito periódico.',
        'Por eso $0.1_{10} = 1/10 = 1/(2 \\cdot 5)$ es exacto en base 10, pero en base 2 (cuyo único factor primo es $2$) el factor $5$ provoca un desarrollo binario infinito periódico: $0.1_{10} = 0.000110011\\overline{0011}_2$.',
      ],
      keyFormulas: [
        {
          label: 'Valor de un desarrollo posicional en base b',
          latex: '(c_m \\dots c_0 . c_{-1} \\dots c_{-r})_b = \\sum_{k=-r}^{m} c_k \\, b^k',
        },
        {
          label: 'Criterio de racional exacto en base b',
          latex: '\\frac{p}{q} \\in \\mathbb{Z}_b \\;(\\text{con } \\gcd(p,q)=1) \\iff \\text{todo primo } d \\mid q \\text{ cumple } d \\mid b',
        },
      ],
      aiConnection:
        'Explica fenómenos reales en Python/PyTorch como que `0.1 + 0.2 != 0.3` en coma flotante binaria: `0.1` y `0.2` no pertenecen a $\\mathbb{Z}_2$.',
      unedWarning:
        'Pregunta clásica de examen: decidir si una fracción como $7/40$ o $3/12$ es exacta en base $2$ o en base $6$. ¡Simplifica siempre la fracción antes de factorizar el denominador! ($3/12 = 1/4 = 1/2^2 \\in \\mathbb{Z}_2$).',
    },
    {
      id: 't1-s3',
      number: '4.1 – 4.2',
      title: 'Números reales, coma flotante y redondeo IEEE 754',
      intuition:
        'Como $\\mathbb{R}$ es no numerable (argumento diagonal de Cantor), el hardware aproxima los reales mediante un subconjunto finito de racionales en coma flotante usando redondeo no sesgado.',
      explanation: [
        'En notación científica normalizada en base $b$, un número no nulo se escribe $\\pm m \\cdot b^e$ con significando (mantisa) $1 \\le m < b$ y exponente entero $e$. Denotamos por $\\mathbb{Q}_{b,n}$ los racionales exactos con a lo sumo $n$ cifras significativas en base $b$.',
        'Fijado el conjunto de números representables, **redondear** un real $x$ consiste en elegir el representable más cercano. Si $x$ cae exactamente a mitad de camino entre dos candidatos equidistantes, el estándar **IEEE 754** aplica el **redondeo al par más cercano** (*round half to even*): se escoge aquel cuya última cifra conservada sea par.',
        'Este criterio evita el sesgo estadístico que aparecería al sumar millones de gradientes si siempre redondeásemos el $.5$ hacia arriba.',
      ],
      keyFormulas: [
        {
          label: 'Representación IEEE 754 normalizada (base 2)',
          latex: 'x = (-1)^s \\cdot (1 + M) \\cdot 2^{E - \\text{sesgo}}',
          note: 'FP32: 1 bit signo, 8 exp (sesgo 127), 23 mantisa · BF16: 1 signo, 8 exp, 7 mantisa',
        },
        {
          label: 'Error absoluto y error relativo',
          latex: 'E_{\\text{abs}} = |x - \\tilde{x}|, \\qquad E_{\\text{rel}} = \\frac{|x - \\tilde{x}|}{|x|}',
        },
      ],
      aiConnection:
        'El entrenamiento moderno de LLMs combina `BF16` / `FP16` para multiplicar tensores rápido en Tensor Cores con acumuladores en `FP32` para evitar que el redondeo anule actualizaciones pequeñas de pesos.',
      unedWarning:
        'Al redondear a $n$ cifras significativas, los ceros a la izquierda NO cuentan como cifras significativas ($0.00345$ tiene 3 cifras significativas: $3, 4, 5$). En caso de empate exacto ($2.35$ a 2 cifras), gana la cifra par ($2.4$); en $2.25$, gana $2.2$.',
    },
    {
      id: 't1-s4',
      number: '5.1 – 5.5',
      title: 'El cuerpo de los complejos, fórmula de Euler y TFA',
      intuition:
        'Multiplicar números complejos en el plano de Argand no es un truco algebraico oscuro: significa multiplicar sus longitudes (módulos) y sumar sus ángulos de giro (argumentos).',
      explanation: [
        'Definimos $\\mathbb{C} = \\{\\alpha + i\\beta : \\alpha, \\beta \\in \\mathbb{R}\\}$ con $i^2 = -1$. Para $z = \\alpha + i\\beta$, su **conjugado** es $\\bar{z} = \\alpha - i\\beta$ y su **módulo** es $|z| = \\sqrt{\\alpha^2 + \\beta^2} = \\sqrt{z\\bar{z}}$. Para dividir, multiplicamos numerador y denominador por el conjugado del denominador: $w/z = (w\\bar{z})/|z|^2$.',
        'Todo $z \\neq 0$ se escribe en **forma polar/exponencial** como $z = |z|e^{i\\theta} = |z|(\\cos\\theta + i\\sin\\theta)$, donde $\\theta = \\operatorname{Arg}(z) \\in (-\\pi, \\pi]$ es su argumento principal. Con la fórmula de De Moivre, $z^n = |z|^n e^{in\\theta}$, y las $n$ raíces $n$-ésimas de $z = r e^{i\\theta}$ forman un polígono regular de $n$ vértices.',
        'El **Teorema Fundamental del Álgebra (TFA)** garantiza que todo polinomio de grado $n \\ge 1$ con coeficientes en $\\mathbb{C}$ tiene exactamente $n$ raíces complejas contando multiplicidades. Si los coeficientes son reales, las raíces no reales aparecen siempre en parejas conjugadas $\\lambda, \\bar{\\lambda}$.',
      ],
      keyFormulas: [
        {
          label: 'Fórmula de Euler y conjugación',
          latex: 'e^{i\\theta} = \\cos\\theta + i\\sin\\theta, \\qquad z\\bar{z} = |z|^2, \\qquad z^{-1} = \\frac{\\bar{z}}{|z|^2}',
        },
        {
          label: 'Raíces n-ésimas de un complejo no nulo',
          latex: 'w_k = r^{1/n} \\exp\\!\\left(i\\,\\frac{\\theta + 2\\pi k}{n}\\right), \\qquad k = 0, 1, \\dots, n-1',
        },
      ],
      aiConnection:
        'Las incrustaciones posicionales rotatorias (**RoPE**) de los Transformers modernos (Llama, Gemini, Qwen) codifican la posición de cada token multiplicando pares de coordenadas por $e^{im\\theta}$ en el plano complejo; además, el TFA garantiza que toda matriz cuadrada tenga autovalores en $\\mathbb{C}$.',
      unedWarning:
        'Cuidado con el cuadrante al calcular $\\operatorname{Arg}(\\alpha + i\\beta)$: si $\\alpha < 0$, $\\arctan(\\beta/\\alpha)$ da el ángulo del semiplano derecho; debes sumar $\\pi$ (si $\\beta \\ge 0$) o restar $\\pi$ (si $\\beta < 0$) para quedar en $(-\\pi, \\pi]$.',
    },
  ],
  summaries: [
    {
      id: 'sum-t1-1',
      title: 'Conjuntos, tuplas y familias',
      badge: 'Bloque 1',
      keyPoints: [
        'En la UNED: $0 \\in \\mathbb{N}$, mientras que $\\mathbb{N}_n = \\{1, \\dots, n\\}$.',
        'En un conjunto no importan orden ni repetición; en una $n$-tupla sí importan ambos.',
        'Una familia indexada $x \\in X^I$ asigna un valor $x_i \\in X$ a cada índice $i \\in I$.',
      ],
      formula: '|A \\times B| = |A|\\cdot |B|, \\qquad A \\setminus B = \\{x \\in A : x \\notin B\\}',
      microExample: {
        title: 'Ejemplo sencillo: conjunto vs. tupla y producto cartesiano',
        setup: 'Sean $A = \\{1, 2\\}$ y $B = \\{a\\}$. Compara $\\{1, 2, 1\\}$ con $(1, 2, 1)$ y halla $A \\times B$.',
        steps:
          'Como conjunto, $\\{1,2,1\\} = \\{1,2\\}$ (2 elementos). Como 3-tupla, $(1,2,1) \\neq (1,2)$ y tiene longitud 3. El producto cartesiano es $A \\times B = \\{(1,a), (2,a)\\}$, que tiene $2 \\times 1 = 2$ pares ordenados.',
        takeaway: 'Llaves $\\{\\cdot\\}$ ignoran duplicados y orden; paréntesis $(\\cdot)$ fijan posición.',
      },
    },
    {
      id: 'sum-t1-2',
      title: 'Bases de numeración y racionales exactos',
      badge: 'Bloque 2–3',
      keyPoints: [
        'De base $b$ a base 10: suma potencias $\\sum c_k b^k$.',
        'De base 10 a base $b$: parte entera por divisiones sucesivas entre $b$; parte fraccionaria multiplicando por $b$.',
        'Fracción irreducible $p/q$ es exacta en base $b \\iff$ los primos de $q$ dividen a $b$.',
      ],
      formula: '(101.11)_2 = 1\\cdot 2^2 + 0\\cdot 2^1 + 1\\cdot 2^0 + 1\\cdot 2^{-1} + 1\\cdot 2^{-2} = 5.75_{10}',
      microExample: {
        title: 'Ejemplo sencillo: ¿es exacta en binario?',
        setup: 'Decide si $3/24$ y $1/6$ tienen desarrollo binario finito.',
        steps:
          'Primero simplificamos: $3/24 = 1/8 = 1/2^3$; el único primo del denominador es $2$, luego es exacta: $0.001_2$. En cambio, $1/6 = 1/(2\\cdot 3)$ ya es irreducible y tiene el primo $3 \\nmid 2$, luego en binario es periódica infinita.',
        takeaway: 'En binario ($b=2$), solo son exactas las fracciones irreducibles con denominador $2^k$.',
      },
    },
    {
      id: 'sum-t1-3',
      title: 'Redondeo al par más cercano (IEEE 754)',
      badge: 'Bloque 4',
      keyPoints: [
        'Cuenta cifras significativas desde la primera cifra no nula por la izquierda.',
        'Si la parte descartada está más cerca de arriba o de abajo, redondea al más próximo.',
        'Solo si hay **empate exacto** (mitad exacta), deja par la última cifra conservada.',
      ],
      formula: '\\operatorname{rd}_2(1.25) = 1.2, \\qquad \\operatorname{rd}_2(1.35) = 1.4, \\qquad \\operatorname{rd}_2(1.351) = 1.4',
      microExample: {
        title: 'Ejemplo sencillo: empate vs. casi empate',
        setup: 'Redondea a 2 cifras significativas en base 10 los números $0.0465$ y $0.046501$.',
        steps:
          'En $0.0465$, las dos primeras cifras significativas son $4$ y $6$; está exactamente entre $0.046$ y $0.047$. Como $6$ es par, queda $0.046$. En $0.046501$ ya no hay empate (supera la mitad), así que sube a $0.047$.',
        takeaway: 'La regla del par actúa únicamente cuando la distancia a ambos extremos es idéntica.',
      },
    },
    {
      id: 'sum-t1-4',
      title: 'Complejos, forma exponencial y raíces',
      badge: 'Bloque 5',
      keyPoints: [
        'Para dividir por $c+id$, multiplica arriba y abajo por $c-id$.',
        'Pasa a $r e^{i\\theta}$ antes de hacer potencias altas o extraer raíces.',
        'Las $n$ raíces $n$-ésimas tienen módulo $r^{1/n}$ y argumentos separados $2\\pi/n$ radianes.',
      ],
      formula: 'z = r e^{i\\theta} \\implies z^n = r^n e^{in\\theta}',
      microExample: {
        title: 'Ejemplo sencillo: cociente y potencia rápida',
        setup: 'Calcula $\\frac{2}{1+i}$ y $(1+i)^4$.',
        steps:
          'Cociente: $\\frac{2(1-i)}{(1+i)(1-i)} = \\frac{2(1-i)}{1^2+1^2} = 1-i$. Para la potencia, $1+i = \\sqrt{2}\\,e^{i\\pi/4}$, luego $(1+i)^4 = (\\sqrt{2})^4 e^{i\\pi} = 4(-1) = -4$.',
        takeaway: 'Binómica para sumar/restar; exponencial de Euler para potencias y raíces.',
      },
    },
  ],
  visualizerTitle: 'Laboratorio 2D/3D de Escalares: Plano de Argand, Raíces Complejas y Hélices de Euler',
  visualizerSubtitle:
    'Explora en 3D la hélice compleja $e^{it} = \\cos t + i\\sin t$, las raíces $n$-ésimas sobre la circunferencia y el conversor interactivo IEEE 754.',
};
