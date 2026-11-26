import { TopicContent } from '../../types';

export const tema5: TopicContent = {
  id: 'tema5',
  number: 'Tema 5',
  roman: 'V',
  title: 'Procesos de diagonalización',
  subtitle: 'Equivalencia, LDU, Teorema Espectral, Ley de Inercia de Sylvester, Jordan y Descomposición SVD',
  accentColor: 'rose',
  pagesRef: 'pp. 181–206 · Texto base UNED',
  overview:
    'El broche de oro de la asignatura unifica todo lo aprendido: reducir una matriz a su esqueleto diagonal. Distinguimos cuidadosamente las tres relaciones matriciales (equivalencia, congruencia y similitud), estudiamos la factorización LDU, la diagonalización ortogonal de matrices simétricas/hermíticas (Teorema Espectral), la clasificación de formas cuadráticas (Sylvester y definitud), la diagonalización por similitud y forma de Jordan, y culminamos en la herramienta suprema del Álgebra para la IA: la Descomposición en Valores Singulares (SVD).',
  learningGoals: [
    'Distinguir equivalencia (W Λ V), congruencia (P^⊤ D P) y similitud (P D P^{-1}), y calcular LDU / Cholesky.',
    'Diagonalizar ortogonalmente matrices simétricas/hermíticas mediante el Teorema Espectral.',
    'Clasificar formas cuadráticas y matrices definidas/semidefinidas usando autovalores, Sylvester y menores principales líderes.',
    'Analizar diagonalizabilidad por similitud, bloques de Jordan y calcular la descomposición SVD (A = U Σ V^⊤).',
  ],
  sections: [
    {
      id: 't5-s1',
      number: '1 – 2',
      title: 'Las tres relaciones matriciales y las factorizaciones LDU / LDL^⊤ / Cholesky',
      intuition:
        'Para «diagonalizar» una matriz hay que saber primero qué permiso tenemos para cambiar bases a izquierda y derecha: libre ($W\\Lambda V$), simétrico por congruencia ($P^\\top D P$) o inverso por similitud ($P D P^{-1}$).',
      explanation: [
        'En el Tema V se unifican las descomposiciones de la forma $A = W \\Lambda V$ con $\\Lambda$ diagonal: (1) **Equivalencia** ($W, V$ invertibles cualesquiera, conserva únicamente el rango); (2) **Congruencia** ($W = V^\\top$, conserva el rango y la signatura de formas cuadráticas); (3) **Similitud o semejanza** ($W = V^{-1}$, conserva rango, determinante, traza y autovalores).',
        'A partir de $A = LU$ sin permutaciones, extrayendo los pivotes no nulos a una matriz diagonal $D = \\operatorname{diag}(d_1, \\dots, d_r)$ obtenemos la **factorización $A = LDU$**, donde tanto $L$ (unitriangular inferior) como $U$ (unitriangular/trapezoidal superior) tienen unos en su diagonal.',
        'Si $A = A^\\top$ es hermítica/simétrica, por unicidad resulta $U = L^\\top$, dando $A = L D L^\\top$. Y si además todos los pivotes son positivos ($d_i > 0$, matriz definida positiva), podemos repartir $\\sqrt{D}$ y escribir la **factorización de Cholesky** $A = \\tilde{L}\\tilde{L}^\\top$ con $\\tilde{L} = L D^{1/2}$ triangular inferior.',
      ],
      keyFormulas: [
        {
          label: 'De LU a LDU, LDL^⊤ y Cholesky',
          latex: 'A = L D U \\;\\xrightarrow{A = A^\\top}\\; A = L D L^\\top \\;\\xrightarrow{d_i > 0}\\; A = \\tilde{L}\\tilde{L}^\\top',
        },
      ],
      aiConnection:
        'La factorización de Cholesky muestrea vectores de distribuciones gaussianas multivariantes $\\mathcal{N}(\\mu, \\Sigma)$ en procesos gaussianos y VAEs a mitad de coste que $LU$.',
    },
    {
      id: 't5-s2',
      number: '3.1 – 3.3',
      title: 'Teorema Espectral, Ley de Inercia de Sylvester y matrices definidas',
      intuition:
        'Las matrices simétricas reales (y hermíticas complejas) son las joyas del álgebra: nunca les faltan autovectores, todos sus autovalores son reales y sus ejes propios son mutuamente perpendiculares.',
      explanation: [
        'El **Teorema Espectral** establece: (1) sobre $\\mathbb{C}$, $A$ es unitariamente diagonalizable ($A = Q D Q^\\top$ con $Q$ unitaria) $\\iff A$ es **normal** ($AA^\\top = A^\\top A$); (2) $A$ es **hermítica** ($A = A^\\top$) $\\iff$ además $D$ es real; (3) sobre $\\mathbb{R}$, $A$ es ortogonalmente diagonalizable ($A = Q D Q^T$ con $Q$ ortogonal real) $\\iff A$ es **simétrica** ($A = A^T$). Autovectores de autovalores distintos de una matriz normal son automáticamente ortogonales.',
        'Para formas cuadráticas $f(u) = u^\\top A u$ ($A = A^\\top$), la **Ley de Inercia de Sylvester** garantiza que, en cualquier diagonalización por congruencia $A = P^\\top D P$ ($P$ invertible), el número de entradas positivas ($n_+$) y negativas ($n_-$) de $D$ es invariante: el par $(n_+, n_-)$ es la **signatura** de $A$.',
        'Decimos que $A = A^\\top$ es **definida positiva** ($f(u) > 0$ para todo $u \\neq 0$) si todos sus autovalores son $> 0$; **semidefinida positiva** ($f(u) \\ge 0$) si todos son $\\ge 0$; **definida negativa** si todos son $< 0$; **semidefinida negativa** si todos son $\\le 0$; e **indefinida** si tiene autovalores tanto estrictamente positivos como estrictamente negativos. Por el **Criterio de Sylvester**, $A$ es definida positiva $\\iff$ todos sus menores principales líderes $\\Delta_1, \\Delta_2, \\dots, \\Delta_n$ son estrictamente positivos.',
      ],
      keyFormulas: [
        {
          label: 'Diagonalización ortogonal/unitaria (Teorema Espectral)',
          latex: 'A = A^\\top \\implies A = Q D Q^\\top, \\qquad Q^\\top Q = I_n, \\qquad D = \\operatorname{diag}(\\lambda_1, \\dots, \\lambda_n) \\in \\mathbb{R}^{n\\times n}',
        },
        {
          label: 'Criterio de Sylvester para definida positiva',
          latex: 'A \\succ 0 \\iff \\Delta_k = \\det(A_{1:k,\\,1:k}) > 0 \\quad \\forall k \\in \\{1, \\dots, n\\}',
        },
      ],
      aiConnection:
        'Toda matriz de covarianzas $\\Sigma = \\frac{1}{N} X^T X$ y toda matriz kernel (SVM, Atención Kernelizada) es simétrica semidefinida positiva; la Hessiana definida positiva certifica un mínimo local estricto en optimización.',
      unedWarning:
        '¡Cuidado con el Criterio de Sylvester en el caso **semidefinido**! Que los menores principales líderes cumplan $\\Delta_k \\ge 0$ NO basta para ser semidefinida positiva (ej. $\\operatorname{diag}(0, -1)$ tiene $\\Delta_1 = 0, \\Delta_2 = 0$ y es semidefinida negativa). Para casos semidefinidos usa autovalores o completación de cuadrados / $LDL^\\top$.',
    },
    {
      id: 't5-s3',
      number: '4.1 – 4.2',
      title: 'Diagonalización por similitud y Forma Canónica de Jordan',
      intuition:
        'Una matriz cuadrada es diagonalizable por similitud si y solo si la suma de dimensiones de sus autoespacios cubre todo $\\mathbb{K}^n$; cuando faltan autovectores, la forma de Jordan añade unos justo encima de la diagonal.',
      explanation: [
        '$A \\in \\mathbb{K}^{n \\times n}$ es **diagonalizable por similitud** si existe $P$ invertible tal que $A = P D P^{-1}$ con $D$ diagonal. Esto ocurre si y solo si el polinomio característico se factoriza completamente en $\\mathbb{K}$ y para **todo** autovalor $\\lambda$ coinciden sus multiplicidades: $m_g(\\lambda) = m_a(\\lambda)$. En particular, si $A$ tiene $n$ autovalores distintos en $\\mathbb{K}$, es automáticamente diagonalizable.',
        'Si $A = P D P^{-1}$, calcular potencias o funciones matriciales es inmediato: $A^k = P D^k P^{-1}$, donde $D^k = \\operatorname{diag}(\\lambda_1^k, \\dots, \\lambda_n^k)$.',
        'Cuando $m_g(\\lambda) < m_a(\\lambda)$ en $\\mathbb{C}^{n \\times n}$, recurrimos a los núcleos generalizados $\\ker^\\infty(\\lambda I - A)$ para construir la **Forma Canónica de Jordan** $A = P J P^{-1}$, donde $J$ es diagonal por bloques de Jordan $J_r(\\lambda)$ (con $\\lambda$ en la diagonal y $1$ en la superdiagonal). El número total de bloques asociados a $\\lambda$ es exactamente $m_g(\\lambda)$.',
      ],
      keyFormulas: [
        {
          label: 'Criterio de diagonalizabilidad y potencias',
          latex: 'A = P D P^{-1} \\iff \\sum_{\\lambda} m_g(\\lambda) = n \\iff m_g(\\lambda) = m_a(\\lambda) \\;\\forall \\lambda, \\qquad A^k = P D^k P^{-1}',
        },
        {
          label: 'Bloque de Jordan elemental de tamaño 3',
          latex: 'J_3(\\lambda) = \\begin{bmatrix} \\lambda & 1 & 0 \\\\ 0 & \\lambda & 1 \\\\ 0 & 0 & \\lambda \\end{bmatrix}',
        },
      ],
      aiConnection:
        'Las arquitecturas modernas de espacio de estados (**Mamba / S4**) parametrizan su transición recurrente mediante matrices diagonalizadas en $\\mathbb{C}$ para computar secuencias de miles de tokens en paralelo mediante $P D^k P^{-1}$.',
    },
    {
      id: 't5-s4',
      number: '5',
      title: 'Descomposición en Valores Singulares (SVD) y Pseudoinversa',
      intuition:
        'Mientras los autovalores solo existen para matrices cuadradas, la SVD funciona para **cualquier matriz rectangular** del universo descomponiéndola en: rotación de entrada ($V^\\top$) $\\to$ estiramiento puro en ejes ($\Sigma$) $\\to$ rotación de salida ($U$).',
      explanation: [
        'Dada cualquier matriz $A \\in \\mathbb{K}^{n \\times m}$ de rango $r$, las matrices $A^\\top A \\in \\mathbb{K}^{m \\times m}$ y $A A^\\top \\in \\mathbb{K}^{n \\times n}$ son hermíticas y semidefinidas positivas con los mismos $r$ autovalores estrictamente positivos $\\lambda_1 \\ge \\dots \\ge \\lambda_r > 0$. Sus raíces cuadradas $\\sigma_i = \\sqrt{\\lambda_i} > 0$ se llaman **valores singulares** de $A$.',
        'La **Descomposición en Valores Singulares (SVD)** factoriza $A = U \\Sigma V^\\top$, donde $U \\in \\mathbb{K}^{n \\times n}$ es unitaria/ortogonal (vectores singulares izquierdos, autovectores de $AA^\\top$), $V \\in \\mathbb{K}^{m \\times m}$ es unitaria/ortogonal (vectores singulares derechos, autovectores de $A^\\top A$, cumpliendo $u_i = \\frac{1}{\\sigma_i} A v_i$ para $1 \\le i \\le r$) y $\\Sigma \\in \\mathbb{R}^{n \\times m}$ contiene $\\sigma_1, \\dots, \\sigma_r$ en su diagonal principal y ceros en el resto.',
        'Como suma de matrices de rango 1, $A = \\sum_{i=1}^r \\sigma_i u_i v_i^\\top$; truncar esta suma a los $k < r$ mayores valores singulares da la mejor aproximación de rango $k$ (**Teorema de Eckart-Young**). Invertir los $\\sigma_i > 0$ proporciona la **pseudoinversa de Moore-Penrose** $A^+ = V \\Sigma^+ U^\\top$, tal que $x^+ = A^+ b$ es la solución de mínimos cuadrados de **mínima norma** $\\|x\\|$.',
      ],
      keyFormulas: [
        {
          label: 'SVD completa y expansión en suma de rango 1',
          latex: 'A = U \\Sigma V^\\top = \\sum_{i=1}^r \\sigma_i u_i v_i^\\top, \\qquad \\sigma_1 \\ge \\sigma_2 \\ge \\cdots \\ge \\sigma_r > 0',
        },
        {
          label: 'Pseudoinversa de Moore-Penrose',
          latex: 'A^+ = V \\Sigma^+ U^\\top = \\sum_{i=1}^r \\frac{1}{\\sigma_i} v_i u_i^\\top',
        },
      ],
      aiConnection:
        'La SVD es el corazón matemático de **PCA** (análisis de componentes principales), compresión de imágenes y pesos de modelos, adaptación **LoRA** en LLMs y resolución estable de problemas inversos mal condicionados.',
      unedWarning:
        '¡Atención a las dimensiones y signos consistentes! No calcules $U$ y $V$ por separado eligiendo signos al azar: halla primero los $v_i$ ortonormales de $A^\\top A$ y obtén directamente $u_i = \\frac{1}{\\sigma_i} A v_i$ para los $\\sigma_i > 0$; así garantizas que $A v_i = \\sigma_i u_i$ cuadre con el signo exacto.',
    },
  ],
  summaries: [
    {
      id: 'sum-t5-1',
      title: 'Equivalencia vs. Congruencia vs. Similitud',
      badge: 'Bloque 1–2',
      keyPoints: [
        '**Equivalencia** ($B = W A V$): cambia ambas bases libremente; conserva solo el rango ($LDU$, $SVD$).',
        '**Congruencia** ($B = P^\\top A P$): para formas cuadráticas; conserva rango y signatura $(n_+, n_-)$.',
        '**Similitud** ($B = P^{-1} A P$): para endomorfismos; conserva autovalores, traza, det y rango.',
      ],
      formula: 'A = L D L^\\top \\;(\\text{congruencia}) \\qquad \\text{vs.} \\qquad A = P D P^{-1} \\;(\\text{similitud})',
      microExample: {
        title: 'Ejemplo sencillo: pasar de LU a LDU',
        setup: 'Dada $A = \\begin{bmatrix} 1 & 0 \\\\ 2 & 1 \\end{bmatrix} \\begin{bmatrix} 3 & 6 \\\\ 0 & -5 \\end{bmatrix}$, escribe su factorización $LDU$.',
        steps:
          'Extraemos la diagonal de $U$ en $D = \\operatorname{diag}(3, -5)$ y dividimos cada fila de $U$ por su pivote: $U_{\\text{nuevo}} = \\begin{bmatrix} 1 & 2 \\\\ 0 & 1 \\end{bmatrix}$. Queda $A = \\begin{bmatrix} 1 & 0 \\\\ 2 & 1 \\end{bmatrix} \\begin{bmatrix} 3 & 0 \\\\ 0 & -5 \\end{bmatrix} \\begin{bmatrix} 1 & 2 \\\\ 0 & 1 \\end{bmatrix}$.',
        takeaway: 'En $LDU$, tanto $L$ como $U$ tienen unos en su diagonal y los pivotes viven en $D$.',
      },
    },
    {
      id: 'sum-t5-2',
      title: 'Teorema Espectral y clasificación cuadrática',
      badge: 'Bloque 3',
      keyPoints: [
        'Simétrica real $A = A^T \\implies$ siempre diagonaliza con matriz ortogonal $Q$ ($Q^{-1} = Q^T$).',
        'Autovalores todos $>0$: def. positiva; $\\ge 0$ (con algún $0$): semidef. positiva; signos opuestos: indefinida.',
        'Menores líderes $\\Delta_1 > 0, \\Delta_2 > 0, \\dots, \\Delta_n > 0 \\iff$ definida positiva.',
      ],
      formula: '\\Delta_1 < 0, \\; \\Delta_2 > 0, \\; \\Delta_3 < 0 \\dots \\;((-1)^k \\Delta_k > 0) \\iff \\text{definida negativa}',
      microExample: {
        title: 'Ejemplo sencillo: clasificar una forma cuadrática en 10 segundos',
        setup: 'Clasifica $f(x,y) = 2x^2 + 2xy + 3y^2$.',
        steps:
          'Su matriz simétrica es $A = \\begin{bmatrix} 2 & 1 \\\\ 1 & 3 \\end{bmatrix}$. Menores principales líderes: $\\Delta_1 = 2 > 0$ y $\\Delta_2 = \\det A = 6 - 1 = 5 > 0$. Por Sylvester, $f$ es **definida positiva**.',
        takeaway: 'Si todos los menores líderes son $>0$, no necesitas ni calcular raíces cuadradas de autovalores.',
      },
    },
    {
      id: 'sum-t5-3',
      title: 'Diagonalización por similitud y Jordan',
      badge: 'Bloque 4',
      keyPoints: [
        'Si todos los autovalores son simples ($m_a = 1$), la matriz es seguro diagonalizable.',
        'Solo tienes que comprobar $m_g(\\lambda) = n - \\operatorname{rg}(\\lambda I - A)$ en los autovalores repetidos ($m_a \\ge 2$).',
        'En Jordan, $m_g(\\lambda)$ te dice cuántos bloques tiene $\\lambda$ y $m_a(\\lambda)$ cuánto suman sus tamaños.',
      ],
      formula: 'm_a(\\lambda) = 3,\\; m_g(\\lambda) = 2 \\implies \\text{un bloque } 2\\times 2 \\text{ y un bloque } 1\\times 1',
      microExample: {
        title: 'Ejemplo sencillo: deducir la forma de Jordan por dimensiones',
        setup: 'Una matriz $3\\times 3$ tiene $P(\\lambda) = (\\lambda - 4)^3$ y $\\operatorname{rg}(4I - A) = 2$. ¿Cuál es su forma de Jordan $J$?',
        steps:
          'Aquí $m_a(4) = 3$ y $m_g(4) = 3 - 2 = 1$. Hay un único bloque de Jordan de tamaño $3$: $J = \\begin{bmatrix} 4 & 1 & 0 \\\\ 0 & 4 & 1 \\\\ 0 & 0 & 4 \\end{bmatrix}$.',
        takeaway: 'En dimensión $\\le 3$, conocer $m_a$ y $m_g$ fija por completo la matriz $J$ salvo orden de bloques.',
      },
    },
    {
      id: 'sum-t5-4',
      title: 'Receta infalible para la SVD',
      badge: 'Bloque 5',
      keyPoints: [
        '1.º Calcula $B = A^\\top A$, sus autovalores $\\lambda_1 \\ge \\dots \\ge \\lambda_r > 0$ y valores singulares $\\sigma_i = \\sqrt{\\lambda_i}$.',
        '2.º Ortonormaliza los autovectores de $A^\\top A$ para formar las columnas de $V$.',
        '3.º Define $u_i = \\frac{1}{\\sigma_i} A v_i$ ($i \\le r$) y completa si $r < n$ con una base ortonormal de $\\ker(A^\\top)$ para formar $U$.',
      ],
      formula: 'A \\in \\mathbb{K}^{n \\times m} \\implies U \\in \\mathbb{K}^{n \\times n}, \\quad \\Sigma \\in \\mathbb{R}^{n \\times m}, \\quad V \\in \\mathbb{K}^{m \\times m}',
      microExample: {
        title: 'Ejemplo sencillo: valores singulares vs. autovalores',
        setup: 'Halla los valores singulares de $A = \\begin{bmatrix} 3 & 0 \\\\ 0 & -2 \\\\ 0 & 0 \\end{bmatrix} \\in \\mathbb{R}^{3\\times 2}$.',
        steps:
          'Calculamos $A^T A = \\begin{bmatrix} 9 & 0 \\\\ 0 & 4 \\end{bmatrix}$. Sus autovalores son $9$ y $4$, luego los valores singulares ordenados son $\\sigma_1 = \\sqrt{9} = 3$ y $\\sigma_2 = \\sqrt{4} = 2$ (¡siempre no negativos!).',
        takeaway: 'Los valores singulares nunca son negativos y se ordenan siempre de mayor a menor: $\\sigma_1 \\ge \\sigma_2 \\ge \\dots$',
      },
    },
  ],
  visualizerTitle: 'Laboratorio 3D en Three.js: Esfera a Elipsoide SVD (U Σ V^⊤) y Paisaje de Inercia de Sylvester',
  visualizerSubtitle:
    'Visualiza en 3D las tres etapas geométricas de la SVD sobre la esfera unidad ($V^T \\to \\Sigma \\to U$) y compara superficies definidas positivas, semidefinidas e indefinidas (silla de montar).',
};
