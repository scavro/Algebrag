import { TopicContent } from '../../types';

export const tema3: TopicContent = {
  id: 'tema3',
  number: 'Tema 3',
  roman: 'III',
  title: 'Matrices y tensores como aplicaciones',
  subtitle: 'Aplicaciones lineales y multilineales, determinante geométrico, núcleo, autovalores y formas cuadráticas',
  accentColor: 'amber',
  pagesRef: 'pp. 119–151 · Texto base UNED',
  overview:
    'Una matriz no es solo una tabla estática de números: es una máquina geométrica que estira, gira, proyecta o aplasta el espacio. En este tema estudiamos los tensores como funciones multilineales, el determinante como factor de cambio de volumen orientado, los subespacios fundamentales (núcleo, imagen, núcleo generalizado), las direcciones invariantes (autovalores y autovectores) y las superficies de energía llamadas formas cuadráticas.',
  learningGoals: [
    'Interpretar matrices y tensores como aplicaciones lineales y multilineales y verificar linealidad.',
    'Calcular determinantes mediante propiedades y relacionar |det A| con el área o volumen transformado.',
    'Obtener bases de núcleo, espacio columna, núcleo generalizado, autovalores y autoespacios.',
    'Construir la matriz simétrica/hermítica asociada a una forma cuadrática.',
  ],
  sections: [
    {
      id: 't3-s1',
      number: '1 – 2.3',
      title: 'Aplicaciones lineales/multilineales y el determinante geométrico',
      intuition:
        'Toda aplicación lineal queda completamente fijada por adónde envía los vectores de la base canónica (¡esas imágenes son las columnas de $A$!), y $|\\det A|$ mide por cuánto multiplica los volúmenes.',
      explanation: [
        'Una matriz $A \\in \\mathbb{K}^{n \\times m}$ define la **aplicación lineal** $f(x) = Ax : \\mathbb{K}^m \\to \\mathbb{K}^n$, que cumple $f(\\alpha u + \\beta v) = \\alpha f(u) + \\beta f(v)$. Más generalmente, un tensor de orden $r$ define una **aplicación multilineal** (lineal en cada uno de sus argumentos al fijar los demás).',
        'El **determinante** $\\det : \\mathbb{K}^{n \\times n} \\to \\mathbb{K}$ es la única función multilineal por columnas (o filas), **alternada** (cambia de signo al permutar dos columnas y vale $0$ si dos coinciden) y normalizada ($\\det I_n = 1$). Cumple $\\det(AB) = (\\det A)(\\det B)$, $\\det(A^T) = \\det A$, $\\det(A^\\top) = \\overline{\\det A}$ y $A$ es invertible $\\iff \\det A \\neq 0$.',
        'En $\\mathbb{R}^n$, $|\\det A|$ es el **factor de escala de área/volumen** del paralelepípedo generado por las columnas de $A$ (y para $A \\in \\mathbb{R}^{n \\times k}$ con $k \\le n$, el volumen $k$-dimensional es $\\sqrt{\\det(A^T A)}$). El signo de $\\det A$ indica si se conserva ($+$) o invierte ($-$) la orientación.',
      ],
      keyFormulas: [
        {
          label: 'Propiedades clave del determinante (A ∈ K^{n×n})',
          latex: '\\det(\\alpha A) = \\alpha^n \\det A, \\qquad \\det(AB) = \\det A \\cdot \\det B, \\qquad \\det(A^{-1}) = (\\det A)^{-1}',
        },
        {
          label: 'Volumen k-dimensional (Gram)',
          latex: '\\operatorname{Vol}_k(a_1, \\dots, a_k) = \\sqrt{\\det(A^\\top A)}',
        },
      ],
      aiConnection:
        'En modelos generativos (*Normalizing Flows*), el cambio de densidad de probabilidad exige sumar $\\log|\\det J_f(x)|$ en cada capa para compensar cuánto estira o encoge el volumen la red.',
      unedWarning:
        '¡Error típico de examen! Si $A$ es $n \\times n$, entonces $\\det(\\alpha A) = \\alpha^n \\det A$ (sale $\\alpha$ por CADA una de las $n$ filas), no $\\alpha \\det A$. Por ejemplo, para $A \\in \\mathbb{R}^{3\\times 3}$, $\\det(2A) = 8\\det A$.',
    },
    {
      id: 't3-s2',
      number: '3.1 – 3.2',
      title: 'Núcleo, espacio columna, rango y núcleo generalizado',
      intuition:
        'El núcleo recoge todo lo que la matriz aplasta contra el cero; el espacio columna es todo el territorio que la matriz logra alcanzar.',
      explanation: [
        'Para $A \\in \\mathbb{K}^{n \\times m}$, su **núcleo** (espacio nulo) es $\\ker A = \\{x \\in \\mathbb{K}^m : Ax = 0\\} \\subset \\mathbb{K}^m$, y su **imagen** o **espacio columna** es $\\operatorname{col}(A) = \\{Ax : x \\in \\mathbb{K}^m\\} \\subset \\mathbb{K}^n$ (generado por las columnas de $A$). La dimensión de $\\operatorname{col}(A)$ es el **rango** $\\operatorname{rg}(A)$.',
        'El **Teorema Rango-Nulidad** establece que $\\dim(\\ker A) + \\operatorname{rg}(A) = m$ (número de columnas = dimensión del espacio de partida). Además, en todo espacio real/complejo se cumple la descomposición ortogonal fundamental $(\\operatorname{col}(A^\\top))^\\perp = \\ker A$.',
        'Si $B \\in \\mathbb{K}^{n \\times n}$ es cuadrada y singular, al iterar $B$ los núcleos crecen y se estabilizan: $\\ker B \\subset \\ker B^2 \\subset \\cdots \\subset \\ker B^p = \\ker B^{p+1}$. Ese subespacio estabilizado $\\ker^\\infty B = \\ker B^p$ se llama **núcleo generalizado** de $B$, pieza clave para la forma de Jordan.',
      ],
      keyFormulas: [
        {
          label: 'Fórmula de las dimensiones (Rango-Nulidad)',
          latex: '\\dim(\\ker A) + \\operatorname{rg}(A) = m \\quad (\\text{para } A \\in \\mathbb{K}^{n \\times m})',
        },
        {
          label: 'Cadena ascendente del núcleo generalizado',
          latex: '\\{0\\} \\subset \\ker B \\subset \\ker B^2 \\subset \\cdots \\subset \\ker B^p = \\ker^\\infty B',
        },
      ],
      aiConnection:
        'Un *autoencoder* con cuello de botella comprime la entrada eliminando direcciones ruidosas cercanas al núcleo y conservando las direcciones activas del espacio columna.',
    },
    {
      id: 't3-s3',
      number: '3.3',
      title: 'Autovalores, autovectores y polinomio característico',
      intuition:
        'Mientras casi todos los vectores cambian de dirección al aplicarles $A$, los autovectores mantienen su recta intacta y solo se estiran o encogen un factor $\\lambda$.',
      explanation: [
        'Dada $A \\in \\mathbb{K}^{n \\times n}$, un escalar $\\lambda \\in \\mathbb{K}$ es **autovalor** (valor propio) si existe algún vector **no nulo** $v \\neq 0$ tal que $Av = \\lambda v$, es decir, $(\\lambda I - A)v = 0$. Dicho $v$ es un **autovector** asociado a $\\lambda$, y el subespacio $E_\\lambda = \\ker(\\lambda I - A)$ es su **autoespacio**.',
        'Los autovalores son las raíces del **polinomio característico** $P(\\lambda) = \\det(\\lambda I - A)$, mónico de grado $n$. La suma de todos los autovalores (con multiplicidad) coincide con la **traza** $\\operatorname{tr}(A) = \\sum a_{ii}$, y su producto con $\\det A$.',
        'Llamamos **multiplicidad algebraica** $m_a(\\lambda)$ al orden de $\\lambda$ como raíz de $P(\\lambda)$, y **multiplicidad geométrica** a $m_g(\\lambda) = \\dim \\ker(\\lambda I - A) = n - \\operatorname{rg}(\\lambda I - A)$. Siempre se cumple $1 \\le m_g(\\lambda) \\le m_a(\\lambda)$, y el subespacio propio generalizado tiene dimensión exactamente $m_a(\\lambda) = \\dim \\ker^\\infty(\\lambda I - A)$.',
      ],
      keyFormulas: [
        {
          label: 'Ecuación característica e invariantes espectrales',
          latex: 'P(\\lambda) = \\det(\\lambda I - A) = 0, \\qquad \\sum_{i=1}^n \\lambda_i = \\operatorname{tr}(A), \\qquad \\prod_{i=1}^n \\lambda_i = \\det A',
        },
        {
          label: 'Desigualdad entre multiplicidades',
          latex: '1 \\le m_g(\\lambda) = \\dim \\ker(\\lambda I - A) \\le m_a(\\lambda)',
        },
      ],
      aiConnection:
        'El algoritmo PageRank de Google, las cadenas de Markov, el análisis de estabilidad de redes recurrentes (RNNs/SSMs) y la curvatura del paisaje de pérdida mediante la Hessiana dependen directamente de los autovalores.',
      unedWarning:
        'El vector nulo $0$ **nunca** es un autovector, aunque sí pertenece al autoespacio $E_\\lambda = \\ker(\\lambda I - A)$ para que este sea un subespacio vectorial.',
    },
    {
      id: 't3-s4',
      number: '4.1 – 4.3',
      title: 'Formas bilineales, sesquilineales y formas cuadráticas',
      intuition:
        'Una forma cuadrática convierte una matriz simétrica en un paisaje parabólico (cuenco, cúpula o silla de montar) cuya altura en cada punto $u$ es $f(u) = u^\\top A u$.',
      explanation: [
        'En $\\mathbb{R}^n$, una aplicación $b(u, v) = u^T B v$ es una **forma bilineal**; en $\\mathbb{C}^n$, $s(u, v) = u^\\top B v$ es **sesquilineal** (conjugado-lineal en $u$ y lineal en $v$). Toda matriz cuadrada se descompone de modo único en parte hermítica y antihermítica: $B = \\frac{B + B^\\top}{2} + \\frac{B - B^\\top}{2}$.',
        'Al evaluar con el mismo vector a ambos lados de una matriz hermítica $A = A^\\top \\in \\mathbb{K}^{n \\times n}$ obtenemos una **forma cuadrática** $f(u) = u^\\top A u \\in \\mathbb{R}$ (¡siempre toma valores reales aunque $\\mathbb{K} = \\mathbb{C}$!).',
        'En $\\mathbb{R}^n$, dada cualquier expresión homogénea de grado 2, su única matriz **simétrica** asociada $A$ pone los coeficientes de $x_i^2$ en la diagonal $a_{ii}$ y reparte **la mitad** del coeficiente cruzado de $x_i x_j$ en $a_{ij} = a_{ji}$.',
      ],
      keyFormulas: [
        {
          label: 'Forma cuadrática en R^2 y su matriz simétrica',
          latex: 'f(x,y) = a x^2 + 2b xy + c y^2 = \\begin{bmatrix} x & y \\end{bmatrix} \\begin{bmatrix} a & b \\\\ b & c \\end{bmatrix} \\begin{bmatrix} x \\\\ y \\end{bmatrix}',
        },
        {
          label: 'Simetrización de cualquier matriz real B',
          latex: 'u^T B u = u^T \\!\\left(\\frac{B + B^T}{2}\\right) u',
        },
      ],
      aiConnection:
        'La función de coste de error cuadrático medio (MSE), la distancia de Mahalanobis $(x-\\mu)^T \\Sigma^{-1}(x-\\mu)$ en gaussianas multivariantes y la aproximación de Taylor de 2.º orden de cualquier *loss* son formas cuadráticas.',
      unedWarning:
        '¡No olvides dividir entre $2$ los términos cruzados! En $f(x,y) = 3x^2 - 6xy + y^2$, la entrada fuera de la diagonal es $-6/2 = -3$, no $-6$.',
    },
  ],
  summaries: [
    {
      id: 'sum-t3-1',
      title: 'Determinante e interpretación geométrica',
      badge: 'Bloque 1–2',
      keyPoints: [
        '$\\det A \\neq 0 \\iff A$ es invertible $\\iff \\ker A = \\{0\\}$.',
        'En matrices triangulares o diagonales, $\\det A$ es simplemente el producto de su diagonal.',
        '$|\\det A|$ multiplica áreas (en $\\mathbb{R}^2$) y volúmenes (en $\\mathbb{R}^3$).',
      ],
      formula: 'A = \\begin{bmatrix} 3 & 1 \\\\ 0 & 2 \\end{bmatrix} \\implies \\det A = 6',
      microExample: {
        title: 'Ejemplo sencillo: área de un cuadrado transformado',
        setup: 'El cuadrado unidad $[0,1]^2$ (área $1$) se transforma mediante $f(x) = Ax$ con $A = \\begin{bmatrix} 2 & 1 \\\\ 1 & 3 \\end{bmatrix}$. ¿Cuál es el área del paralelogramo imagen?',
        steps:
          'Calculamos $\\det A = 2\\cdot 3 - 1\\cdot 1 = 5$. El área imagen es $|\\det A| \\cdot 1 = 5$, y como $\\det A > 0$, conserva la orientación.',
        takeaway: 'No hace falta dibujar vértices ni usar trigonometría: $|\\det A|$ da el área al instante.',
      },
    },
    {
      id: 'sum-t3-2',
      title: 'Núcleo, imagen y Rango-Nulidad',
      badge: 'Bloque 3.1',
      keyPoints: [
        'Para $\\ker A$: resuelve el sistema homogéneo $Ax = 0$.',
        'Para $\\operatorname{col}(A)$: quédate con las columnas de $A$ que contienen pivotes al escalonar.',
        'Comprueba siempre: $\\dim(\\ker A) + \\operatorname{rg}(A) = \\text{n.º de columnas de } A$.',
      ],
      formula: 'A \\in \\mathbb{R}^{3 \\times 5}, \\; \\operatorname{rg}(A) = 2 \\implies \\dim(\\ker A) = 5 - 2 = 3',
      microExample: {
        title: 'Ejemplo sencillo: dimensiones inmediatas',
        setup: 'Sea $A = \\begin{bmatrix} 1 & 2 & -1 \\\\ 2 & 4 & -2 \\end{bmatrix} \\in \\mathbb{R}^{2\\times 3}$. Halla $\\operatorname{rg}(A)$ y $\\dim(\\ker A)$.',
        steps:
          'La fila 2 es el doble de la fila 1 (y no es nula), luego $\\operatorname{rg}(A) = 1$. Como hay $m=3$ columnas, $\\dim(\\ker A) = 3 - 1 = 2$.',
        takeaway: 'El rango cuenta ecuaciones independientes; las columnas sobrantes son grados de libertad del núcleo.',
      },
    },
    {
      id: 'sum-t3-3',
      title: 'Autovalores y autoespacios',
      badge: 'Bloque 3.3',
      keyPoints: [
        '1.º Halla raíces de $P(\\lambda) = \\det(\\lambda I - A) = 0$.',
        '2.º Para cada $\\lambda_i$, resuelve $(\\lambda_i I - A)v = 0$ para obtener una base de $E_{\\lambda_i}$.',
        'Atajo de control: $\\lambda_1 + \\dots + \\lambda_n = \\operatorname{tr}(A)$ y $\\lambda_1 \\cdots \\lambda_n = \\det A$.',
      ],
      formula: 'P(\\lambda) = \\lambda^2 - \\operatorname{tr}(A)\\lambda + \\det A \\quad (\\text{para } 2\\times 2)',
      microExample: {
        title: 'Ejemplo sencillo: autovalores usando traza y determinante',
        setup: 'Halla los autovalores de $A = \\begin{bmatrix} 4 & 1 \\\\ 2 & 3 \\end{bmatrix}$.',
        steps:
          'Traza $= 4+3 = 7$ y $\\det A = 12 - 2 = 10$. Buscamos dos números que sumen $7$ y multipliquen $10$: son $\\lambda_1 = 5$ y $\\lambda_2 = 2$. En efecto, $P(\\lambda) = \\lambda^2 - 7\\lambda + 10 = (\\lambda-5)(\\lambda-2)$.',
        takeaway: 'En matrices $2\\times 2$, traza y determinante permiten sacar autovalores enteros de cabeza.',
      },
    },
    {
      id: 'sum-t3-4',
      title: 'Matriz simétrica de una forma cuadrática',
      badge: 'Bloque 4',
      keyPoints: [
        'Términos cuadrados $c_i x_i^2$ van directos a la posición diagonal $a_{ii} = c_i$.',
        'Términos mixtos $c_{ij} x_i x_j$ ($i \\neq j$) se dividen por 2: $a_{ij} = a_{ji} = c_{ij}/2$.',
        'Si te dan $u^T B u$ con $B$ no simétrica, simetrízala con $A = \\frac{1}{2}(B + B^T)$.',
      ],
      formula: 'f(x,y,z) = x^2 + 4xy - 2yz + 5z^2 \\iff A = \\begin{bmatrix} 1 & 2 & 0 \\\\ 2 & 0 & -1 \\\\ 0 & -1 & 5 \\end{bmatrix}',
      microExample: {
        title: 'Ejemplo sencillo: de matriz asimétrica a forma cuadrática',
        setup: 'Escribe el polinomio $f(x,y) = \\begin{bmatrix} x & y \\end{bmatrix} \\begin{bmatrix} 2 & 5 \\\\ 1 & -3 \\end{bmatrix} \\begin{bmatrix} x \\\\ y \\end{bmatrix}$ y su matriz simétrica.',
        steps:
          'Simetrizamos $A = \\frac{1}{2}\\left(\\begin{bmatrix} 2 & 5 \\\\ 1 & -3 \\end{bmatrix} + \\begin{bmatrix} 2 & 1 \\\\ 5 & -3 \\end{bmatrix}\\right) = \\begin{bmatrix} 2 & 3 \\\\ 3 & -3 \\end{bmatrix}$. Por tanto $f(x,y) = 2x^2 + 6xy - 3y^2$.',
        takeaway: 'Solo la parte simétrica $(B+B^T)/2$ contribuye al valor de $u^T B u$.',
      },
    },
  ],
  visualizerTitle: 'Laboratorio 3D en Three.js: Transformación de Volumen, Autovectores y Superficies Cuadráticas',
  visualizerSubtitle:
    'Manipula matrices en tiempo real para ver cómo deforman un cubo 3D ($|\\det A|$), sus direcciones propias invariantes y el relieve 3D de $f(x,y) = u^T A u$.',
};
