import { TopicContent } from '../../types';

export const tema4: TopicContent = {
  id: 'tema4',
  number: 'Tema 4',
  roman: 'IV',
  title: 'Procesos de triangulación',
  subtitle: 'Sistemas lineales, Gauss, factorización PLU trapezoidal, factorización QR, mínimos cuadrados y Schur',
  accentColor: 'emerald',
  pagesRef: 'pp. 153–180 · Texto base UNED',
  overview:
    'Resolver un sistema $Ax = b$ invirtiendo $A^{-1}$ es computacionalmente prohibitivo e inestable. En su lugar, el álgebra numérica para IA transforma $A$ en estructuras triangulares fáciles de resolver por sustitución: la factorización $PLU$ (basada en eliminación de Gauss), la factorización $QR$ (basada en ortogonalidad y clave para mínimos cuadrados y regresión lineal) y la triangulación unitaria de Schur.',
  learningGoals: [
    'Clasificar sistemas lineales mediante el Teorema de Rouché-Frobenius y resolver sistemas triangulares.',
    'Calcular la factorización A = PLU con P de permutación, L unitriangular inferior y U trapezoidal superior.',
    'Obtener la factorización A = QR y resolver problemas sobredeterminados por mínimos cuadrados (regresión).',
    'Comprender el enunciado, alcance e importancia teórica de la factorización triangular de Schur.',
  ],
  sections: [
    {
      id: 't4-s1',
      number: '1 – 2.3',
      title: 'Método de Gauss, Rouché-Frobenius y factorización PLU',
      intuition:
        'La matriz $L$ guarda el diario exacto de los multiplicadores usados en Gauss y $P$ anota los intercambios de filas, permitiéndote reciclar la triangulación para mil términos independientes $b$ distintos.',
      explanation: [
        'Un sistema $Ax = b$ es **compatible** si y solo si $\\operatorname{rg}(A) = \\operatorname{rg}([A \\mid b])$ (**Teorema de Rouché-Frobenius**): **determinado** (solución única) si ese rango coincide con el número de incógnitas $m$, e **indeterminado** (infinitas soluciones con $m - r$ parámetros libres) si es menor.',
        'En el texto de la UNED se subraya un punto computacional decisivo para IA/GPUs: en la **factorización $A = PLU$**, $P$ es una matriz de permutación ($P^{-1} = P^T$), $L$ es **unitriangular inferior** (unos en la diagonal y debajo los multiplicadores $\\ell_{ij} = a_{ij}/\\text{pivote}$) y $U$ es **trapezoidal superior** ($u_{ij} = 0$ para $i > j$), sin necesidad de forzar el escalonamiento estricto cuando aparece un cero en la diagonal que ya tiene toda su subcolumna nula.',
        'Una vez factorizada $A = PLU$, resolver $Ax = b$ se reduce a dos sustituciones rapidísimas en $O(n^2)$: primero permutar $c = P^T b$, luego sustitución hacia adelante $Ly = c$, y finalmente sustitución hacia atrás $Ux = y$.',
      ],
      keyFormulas: [
        {
          label: 'Teorema de Rouché-Frobenius (A ∈ K^{n×m})',
          latex: 'Ax = b \\text{ compatible } \\iff \\operatorname{rg}(A) = \\operatorname{rg}([A \\mid b]) = r',
        },
        {
          label: 'Factorización PLU y resolución en dos etapas',
          latex: 'A = P L U \\implies \\begin{cases} L y = P^T b & (\\text{sustitución progresiva}) \\\\ U x = y & (\\text{sustitución regresiva}) \\end{cases}',
        },
      ],
      aiConnection:
        'Las librerías como LAPACK, CuSolver y `torch.linalg.lu` usan $PLU$ con pivoteo parcial y acceso fijo a memoria (estructura trapezoidal) para maximizar el paralelismo SIMD/GPU.',
      unedWarning:
        'Ojo con el orden en $A = PLU$: si permutas filas a mitad del método de Gauss, también debes permutar los multiplicadores ya guardados en las columnas previas de $L$. Comprueba siempre al final multiplicando $P \\cdot L \\cdot U = A$.',
    },
    {
      id: 't4-s2',
      number: '3.1 – 3.3',
      title: 'Factorización QR y ajuste por mínimos cuadrados',
      intuition:
        'Cuando un sistema $Ax = b$ tiene más ecuaciones que incógnitas y ningún $x$ encaja exacto (datos reales con ruido), proyectamos $b$ ortogonalmente sobre $\\operatorname{col}(A)$ y usamos $QR$ para hallar el mejor ajuste sin perder precisión.',
      explanation: [
        'Si $A \\in \\mathbb{K}^{n \\times m}$ ($n \\ge m$) tiene columnas linealmente independientes ($\\operatorname{rg}(A) = m$), aplicar Gram-Schmidt a sus columnas $a_1, \\dots, a_m$ produce una base ortonormal que colocamos en $Q \\in \\mathbb{K}^{n \\times m}$ ($Q^\\top Q = I_m$) y una matriz **triangular superior invertible** $R = Q^\\top A \\in \\mathbb{K}^{m \\times m}$ con diagonal estrictamente positiva ($r_{kk} = \\|u_k\\| > 0$), tal que $A = QR$ (QR reducida). Completando $Q$ a una base ortonormal de todo $\\mathbb{K}^n$ se obtiene la QR completa.',
        'Cuando $Ax = b$ es incompatible, buscamos $\\hat{x}$ que minimice el error cuadrático $\\|Ax - b\\|^2$. Geométricamente, $A\\hat{x} = \\operatorname{proy}_{\\operatorname{col}(A)}(b)$, lo que conduce a las **ecuaciones normales** $A^\\top A \\hat{x} = A^\\top b$.',
        'Sustituyendo $A = QR$ con $Q^\\top Q = I_m$, las ecuaciones normales se simplifican de golpe en el sistema triangular superior $R\\hat{x} = Q^\\top b$, evitando formar $A^\\top A$ (que duplica el número de condición y amplifica errores de redondeo).',
      ],
      keyFormulas: [
        {
          label: 'Relación entre A, Q y R (columnas LI)',
          latex: 'A = Q R, \\qquad Q^\\top Q = I_m, \\qquad R = Q^\\top A \\;(\\text{triangular superior con } r_{ii} > 0)',
        },
        {
          label: 'Mínimos cuadrados vía ecuaciones normales vs. vía QR',
          latex: '\\min_{x} \\|Ax - b\\|^2 \\iff A^\\top A \\hat{x} = A^\\top b \\iff R \\hat{x} = Q^\\top b',
        },
      ],
      aiConnection:
        'La **regresión lineal** ordinaria y polinómica (pilar base del aprendizaje supervisado) es literalmente resolver $\\min_w \\|X w - y\\|^2$ mediante factorización $QR$ (Householder/Givens en `numpy.linalg.lstsq`).',
      unedWarning:
        'En $A = QR$, recuerda que las entradas por debajo de la diagonal de $R$ son $0$ porque $q_i \\perp a_j$ para $i > j$, y las de arriba son simplemente los productos escalares $r_{ij} = q_i^\\top a_j$.',
    },
    {
      id: 't4-s3',
      number: '4',
      title: 'Factorización triangular de Schur',
      intuition:
        'No toda matriz cuadrada se puede diagonalizar, pero Schur garantiza que **toda** matriz compleja es unitariamente semejante a una matriz triangular superior cuya diagonal muestra sus autovalores.',
      explanation: [
        'El **Teorema de Schur** afirma que para toda matriz cuadrada $A \\in \\mathbb{C}^{n \\times n}$ existen una matriz **unitaria** $Q \\in \\mathbb{C}^{n \\times n}$ ($Q^\\top Q = I_n$, luego $Q^{-1} = Q^\\top$) y una matriz **triangular superior** $T \\in \\mathbb{C}^{n \\times n}$ tales que $A = Q T Q^\\top$.',
        'Como $A$ y $T$ son semejantes ($T = Q^{-1} A Q$), comparten polinomio característico y autovalores: por tanto, los elementos diagonales de $T$ son exactamente los autovalores de $A$ (repetidos según su multiplicidad algebraica). Si $A \\in \\mathbb{R}^{n \\times n}$ tiene todos sus autovalores reales, $Q$ puede elegirse real ortogonal.',
        'Además, si $A$ es una matriz **normal** ($A A^\\top = A^\\top A$), entonces $T$ también resulta normal; y como toda matriz triangular normal es necesariamente **diagonal**, Schur implica inmediatamente el Teorema Espectral del Tema V.',
      ],
      keyFormulas: [
        {
          label: 'Descomposición unitaria de Schur',
          latex: 'A = Q T Q^\\top, \\qquad Q^\\top Q = I_n, \\qquad T \\text{ triangular superior con } \\operatorname{diag}(T) = (\\lambda_1, \\dots, \\lambda_n)',
        },
      ],
      aiConnection:
        'El algoritmo QR iterativo para calcular autovalores en bibliotecas científicas converge precisamente a la forma de Schur, mucho más estable numéricamente que la forma de Jordan.',
      unedWarning:
        'A diferencia de la diagonalización, la factorización de Schur **siempre existe en $\\mathbb{C}^{n\\times n}$** incluso aunque la matriz sea defectiva (no diagonalizable); sobre $\\mathbb{R}$ requiere que todos los autovalores sean reales (o pasar a Schur real por bloques $2\\times 2$).',
    },
  ],
  summaries: [
    {
      id: 'sum-t4-1',
      title: 'Rouché-Frobenius en 3 líneas',
      badge: 'Bloque 2.1',
      keyPoints: [
        '$\\operatorname{rg}(A) \\neq \\operatorname{rg}([A \\mid b]) \\implies$ **Incompatible** (0 soluciones).',
        '$\\operatorname{rg}(A) = \\operatorname{rg}([A \\mid b]) = m \\implies$ **Compatible Determinado** (1 solución).',
        '$\\operatorname{rg}(A) = \\operatorname{rg}([A \\mid b]) = r < m \\implies$ **Compatible Indeterminado** ($m-r$ parámetros).',
      ],
      formula: 'r = \\operatorname{rg}(A), \\quad r\' = \\operatorname{rg}([A\\mid b]), \\quad m = \\text{n.º incógnitas}',
      microExample: {
        title: 'Ejemplo sencillo: discutir un sistema con parámetro',
        setup: 'Clasifica $\\begin{cases} x + y = 2 \\\\ 2x + 2y = k \\end{cases}$ según $k \\in \\mathbb{R}$.',
        steps:
          'Restando $F_2 - 2F_1$ obtenemos $\\begin{bmatrix} 1 & 1 & | & 2 \\\\ 0 & 0 & | & k-4 \\end{bmatrix}$. Si $k \\neq 4$, $\\operatorname{rg}(A)=1 \\neq \\operatorname{rg}(A|b)=2$ (incompatible). Si $k = 4$, ambos rangos valen $1 < 2$ (compatible indeterminado, 1 parámetro).',
        takeaway: 'Una fila $[0 \\; \\cdots \\; 0 \\mid c]$ con $c \\neq 0$ delata incompatibilidad inmediata.',
      },
    },
    {
      id: 'sum-t4-2',
      title: 'Receta rápida de LU / PLU',
      badge: 'Bloque 2.3',
      keyPoints: [
        'Si para anular la entrada $(i, j)$ haces $F_i \\leftarrow F_i - m_{ij} F_j$, guarda $+m_{ij}$ (con el signo contrario al de la resta) en la posición $(i, j)$ de $L$.',
        'La diagonal de $L$ siempre lleva unos ($1$).',
        'Si intercambias filas para evitar dividir por $0$, regístralo en $P$ tal que $P^T A = LU \\iff A = PLU$.',
      ],
      formula: '\\begin{bmatrix} 2 & 4 \\\\ 6 & 11 \\end{bmatrix} = \\begin{bmatrix} 1 & 0 \\\\ 3 & 1 \\end{bmatrix} \\begin{bmatrix} 2 & 4 \\\\ 0 & -1 \\end{bmatrix}',
      microExample: {
        title: 'Ejemplo sencillo: factorización LU 2×2',
        setup: 'Factoriza $A = \\begin{bmatrix} 2 & 4 \\\\ 6 & 11 \\end{bmatrix}$ en la forma $LU$.',
        steps:
          'El multiplicador es $m_{21} = 6/2 = 3$. Hacemos $F_2 \\leftarrow F_2 - 3F_1$: queda $U = \\begin{bmatrix} 2 & 4 \\\\ 0 & -1 \\end{bmatrix}$ y colocamos $m_{21}=3$ en $L = \\begin{bmatrix} 1 & 0 \\\\ 3 & 1 \\end{bmatrix}$. Producto $LU = \\begin{bmatrix} 2 & 4 \\\\ 6 & 11 \\end{bmatrix}$.',
        takeaway: 'En $L$ se guarda el multiplicador $a_{ij}/p_{jj}$, sin cambiarle el signo.',
      },
    },
    {
      id: 'sum-t4-3',
      title: 'QR y mínimos cuadrados',
      badge: 'Bloque 3',
      keyPoints: [
        '1.º Ortonormaliza las columnas de $A$ por Gram-Schmidt para formar $Q = [q_1 \\cdots q_m]$.',
        '2.º Calcula $R = Q^\\top A$ (solo la mitad superior: $r_{ij} = q_i^\\top a_j$ para $i \\le j$).',
        '3.º Para ajustar $Ax \\approx b$, resuelve por sustitución regresiva $R\\hat{x} = Q^\\top b$.',
      ],
      formula: 'R\\hat{x} = Q^\\top b \\implies \\text{residuo mínimo } r = b - Q Q^\\top b',
      microExample: {
        title: 'Ejemplo sencillo: ajuste por mínimos cuadrados en R^3',
        setup: 'Ajusta $x \\cdot (1, 1, 1)^T \\approx (1, 2, 6)^T$ en el sentido de mínimos cuadrados.',
        steps:
          'Aquí $A = \\begin{bmatrix} 1 & 1 & 1 \\end{bmatrix}^T$. Ecuación normal: $(A^T A)\\hat{x} = A^T b \\implies 3\\hat{x} = 1 + 2 + 6 = 9 \\implies \\hat{x} = 3$ (¡la media aritmética!).',
        takeaway: 'La media de unos datos es literalmente la proyección ortogonal sobre el vector de unos.',
      },
    },
    {
      id: 'sum-t4-4',
      title: 'Triangulación de Schur',
      badge: 'Bloque 4',
      keyPoints: [
        'Expresa $A = Q T Q^\\top$ con $Q$ unitaria ($Q^{-1} = Q^\\top$) y $T$ triangular superior.',
        'Siempre existe sobre $\\mathbb{C}$ para cualquier matriz cuadrada.',
        'Puente directo al Teorema Espectral: si $A$ es normal, $T$ se vuelve diagonal.',
      ],
      formula: 'A = Q T Q^\\top \\implies \\det(A) = \\prod_{i=1}^n t_{ii}, \\quad \\operatorname{tr}(A) = \\sum_{i=1}^n t_{ii}',
      microExample: {
        title: 'Ejemplo sencillo: por qué Schur supera a diagonalizar cuando falta un autovector',
        setup: 'Considera $A = \\begin{bmatrix} 2 & 5 \\\\ 0 & 2 \\end{bmatrix}$. ¿Es diagonalizable? ¿Admite Schur?',
        steps:
          'Su único autovalor es $\\lambda=2$ ($m_a=2$), pero $\\operatorname{rg}(2I-A) = 1 \\implies m_g = 1$, así que NO es diagonalizable. Sin embargo, ya es triangular superior, luego $A = I_2 A I_2^T$ es directamente una descomposición de Schur con $Q = I_2$.',
        takeaway: 'Toda matriz cuadrada tiene forma de Schur en $\\mathbb{C}$, sea o no diagonalizable.',
      },
    },
  ],
  visualizerTitle: 'Laboratorio 2D/3D: Ajuste por Mínimos Cuadrados (QR) y Proyección del Residuo',
  visualizerSubtitle:
    'Observa en 3D cómo el vector $b$ fuera del plano $\\operatorname{col}(A)$ cae perpendicularmente sobre $A\\hat{x}$ minimizando $\\|Ax-b\\|$, junto con la recta de regresión interactiva.',
};
