import { TopicContent } from '../../types';

export const tema2: TopicContent = {
  id: 'tema2',
  number: 'Tema 2',
  roman: 'II',
  title: 'Tensores, matrices y vectores',
  subtitle: 'Espacio lineal K^I, tensores indexados, contracción de índices, inversa y Gram-Schmidt',
  accentColor: 'violet',
  pagesRef: 'pp. 55–118 · Texto base UNED',
  overview:
    'Aquí pasamos de un único escalar a los contenedores multidimensionales que alimentan las redes neuronales: vectores, matrices y tensores de orden arbitrario. Estudiamos su estructura lineal (independencia, bases y dimensión), cómo se multiplican contrayendo ejes, cómo invertir matrices y cambiar de base, y cómo introducir geometría (normas, ángulos, proyección ortogonal y Gram-Schmidt).',
  learningGoals: [
    'Determinar independencia lineal, subespacios generados, bases y dimensión en K^I.',
    'Identificar el orden y formato de un tensor en corchetes anidados, operar por bloques y contraer índices.',
    'Calcular matrices inversas por Gauss-Jordan y matrices de cambio de base en K^n.',
    'Calcular normas, productos escalares, proyecciones ortogonales y bases ortonormales mediante Gram-Schmidt.',
  ],
  sections: [
    {
      id: 't2-s1',
      number: '1.1 – 1.4',
      title: 'El espacio lineal K^I, combinaciones lineales y Teorema de la Base',
      intuition:
        'Un subespacio lineal es un «mundo plano que pasa por el origen»: cualquier mezcla ponderada de vectores del subespacio permanece dentro de él, y una base es su juego mínimo de coordenadas.',
      explanation: [
        'Dado un conjunto finito de índices $I$ y un cuerpo $\\mathbb{K}$ ($\\mathbb{R}$ o $\\mathbb{C}$), el conjunto $\\mathbb{K}^I$ con la suma y el producto por escalar componente a componente es un **espacio lineal**. Una combinación lineal de $v_1, \\dots, v_r$ con pesos $\\alpha_k \\in \\mathbb{K}$ es $\\sum_{k=1}^r \\alpha_k v_k$, y el conjunto de todas ellas es el **subespacio generado** $\\langle \\{v_1, \\dots, v_r\\} \\rangle$.',
        'Un subconjunto $U \\subset \\mathbb{K}^I$ es **subespacio lineal** si contiene a $0$ y es cerrado bajo combinaciones lineales. Si trasladamos un subespacio lineal sumándole un punto fijo $p + U$, obtenemos un **subespacio afín** (no pasa por $0$ si $p \\notin U$).',
        'Una familia es **linealmente independiente (LI)** si la única combinación lineal igual a $0$ tiene todos los pesos nulos. Una **base** de $U$ es una familia generadora y LI; por el **Teorema de la Base**, todas las bases de $U$ tienen exactamente el mismo número de elementos, llamado **dimensión** ($\\dim U$). En particular, $\\dim(\\mathbb{K}^I) = |I|$.',
      ],
      keyFormulas: [
        {
          label: 'Independencia lineal y dimensión de la suma (Grassmann)',
          latex: '\\sum_{k=1}^r \\alpha_k v_k = 0 \\implies \\alpha_1 = \\dots = \\alpha_r = 0, \\qquad \\dim(U + V) = \\dim U + \\dim V - \\dim(U \\cap V)',
        },
        {
          label: 'Suma directa de subespacios',
          latex: 'W = U \\oplus V \\iff W = U + V \\;\\text{ y }\\; U \\cap V = \\{0\\}',
        },
      ],
      aiConnection:
        'La hipótesis de la variedad (*manifold*) y de rango bajo en IA explotan que representaciones en $\\mathbb{R}^{4096}$ viven cerca de subespacios de dimensión mucho menor (base de métodos como **LoRA**).',
      unedWarning:
        'No confundas subespacio lineal ($x - 2y + z = 0$, pasa por $0$) con subespacio afín ($x - 2y + z = 1$, no contiene al vector nulo y por tanto NO es subespacio lineal).',
    },
    {
      id: 't2-s2',
      number: '2.1 – 3.6',
      title: 'Tensores, corchetes anidados, transpuesta conjugada y contracción',
      intuition:
        'Un tensor de orden $m$ es una caja de escalares direccionada por $m$ índices; multiplicar matrices no es una regla arbitraria, sino contraer (emparejar y sumar) el eje columna de la primera con el eje fila de la segunda.',
      explanation: [
        'Un **tensor** de orden $m$ y formato $n_1 \\times n_2 \\times \\cdots \\times n_m$ es un elemento de $\\mathbb{K}^{\\mathbb{N}_{n_1} \\times \\cdots \\times \\mathbb{N}_{n_m}}$. En **notación de corchetes anidados**, se lee de fuera hacia dentro: por ejemplo, $[[[1,2],[3,4]],[[5,6],[7,8]]]$ tiene 2 bloques externos, cada uno con 2 listas de 2 escalares $\\implies$ formato $2 \\times 2 \\times 2$.',
        'Para $A \\in \\mathbb{K}^{n \\times m}$, su **transpuesta** es $A^T \\in \\mathbb{K}^{m \\times n}$ y su **transpuesta conjugada (hermítica)** en la notación de la asignatura se escribe $A^\\top = \\overline{A}^T$ (también $A^H$). Si $A$ es real, $A^\\top = A^T$. Una matriz cuadrada es **hermítica** si $A^\\top = A$ y **normal** si $A A^\\top = A^\\top A$.',
        'La **contracción de índices** toma un eje de longitud $p$ en un tensor y otro eje de igual longitud $p$ en otro tensor, multiplica entrada a entrada y suma en $k = 1, \\dots, p$. El producto matricial $(AB)_{ij} = \\sum_{k=1}^p a_{ik} b_{kj}$ contrae el 2.º eje de $A \\in \\mathbb{K}^{n \\times p}$ con el 1.º de $B \\in \\mathbb{K}^{p \\times m}$. También puede calcularse **por bloques** si las particiones son conformables.',
      ],
      keyFormulas: [
        {
          label: 'Producto matricial y transpuesta conjugada del producto',
          latex: '(AB)_{ij} = \\sum_{k=1}^p a_{ik} b_{kj}, \\qquad (AB)^T = B^T A^T, \\qquad (AB)^\\top = B^\\top A^\\top',
        },
        {
          label: 'Matriz normal (igualdad de normas fila-columna)',
          latex: 'A A^\\top = A^\\top A \\implies \\|A e_i\\| = \\|A^\\top e_i\\| \\;\\; (\\forall i)',
        },
      ],
      aiConnection:
        'En PyTorch/NumPy, un minibatch de imágenes RGB tiene formato $B \\times C \\times H \\times W$ (orden 4), y `torch.einsum("bij,bjk->bik", Q, K)` ejecuta directamente una contracción de índices en el mecanismo de atención.',
      unedWarning:
        'Recuerda la notación del libro de Juan Perán: $A^T$ solo transpone, mientras que $A^\\top$ transpone **y conjuga** ($\\overline{A}^T$). En matrices complejas $(1+i)$ pasa a $(1-i)$ en $A^\\top$.',
    },
    {
      id: 't2-s3',
      number: '4.1 – 4.3',
      title: 'Matriz inversa y cambio de base en K^n',
      intuition:
        'Invertir una matriz equivale a deshacer una transformación sin pérdida de información; cambiar de base traduce las coordenadas del mismo vector geométrico a un nuevo sistema de referencia.',
      explanation: [
        'Una matriz cuadrada $A \\in \\mathbb{K}^{n \\times n}$ es **invertible (o regular)** si existe $A^{-1}$ tal que $A A^{-1} = A^{-1} A = I_n$. De lo contrario es **singular**. Si $A$ y $B$ son invertibles, $(AB)^{-1} = B^{-1} A^{-1}$ (¡se invierte el orden!).',
        'Para calcular $A^{-1}$ por **Gauss-Jordan**, construimos la matriz por bloques $[A \\mid I_n]$ y aplicamos operaciones elementales por filas hasta alcanzar la forma escalonada reducida $[I_n \\mid A^{-1}]$. Si aparece una fila nula en el bloque izquierdo, $A$ no es invertible.',
        'Si $B = (b_1, \\dots, b_n)$ es una base de $\\mathbb{K}^n$ y colocamos sus vectores como columnas de la matriz de paso $P = [b_1 \\cdots b_n]$, entonces un vector con coordenadas $x_B$ en la base $B$ tiene coordenadas canónicas $x = P x_B$, y recíprocamente $x_B = P^{-1} x$.',
      ],
      keyFormulas: [
        {
          label: 'Inversa de una 2×2 y Gauss-Jordan',
          latex: '\\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix}^{-1} = \\frac{1}{ad-bc}\\begin{bmatrix} d & -b \\\\ -c & a \\end{bmatrix}, \\qquad [A \\mid I_n] \\sim_{\\text{filas}} [I_n \\mid A^{-1}]',
        },
        {
          label: 'Relación de coordenadas en cambio de base',
          latex: 'x = P x_B \\iff x_B = P^{-1} x, \\qquad P = [b_1 \\; b_2 \\; \\cdots \\; b_n]',
        },
      ],
      aiConnection:
        'Cambiar de base es exactamente lo que hace PCA o una capa lineal invertible en *Normalizing Flows*: reexpresar los datos en ejes donde las variables quedan desacopladas.',
    },
    {
      id: 't2-s4',
      number: '5.1 – 6.4',
      title: 'Geometría euclídea/unitaria, proyección ortogonal y Gram-Schmidt',
      intuition:
        'El producto escalar mide cuánto apuntan dos vectores en la misma dirección; Gram-Schmidt endereza paso a paso cualquier base torcida restando a cada vector su «sombra» sobre los anteriores.',
      explanation: [
        'El **producto escalar** estándar en $\\mathbb{K}^n$ es $u^\\top v = \\sum_{i=1}^n \\bar{u}_i v_i$, que induce la norma euclídea $\\|u\\| = \\sqrt{u^\\top u}$ y la distancia $d(u,v) = \\|u-v\\|$. En $\\mathbb{R}^n$, el ángulo $\\theta$ entre vectores no nulos cumple $\\cos\\theta = \\frac{u^T v}{\\|u\\|\\|v\\|}$. Dos vectores son **ortogonales** ($u \\perp v$) si $u^\\top v = 0$.',
        'Dada una familia LI $(v_1, \\dots, v_r)$, el algoritmo de **Gram-Schmidt** construye una familia ortogonal $(u_1, \\dots, u_r)$ haciendo $u_1 = v_1$ y restando en cada paso las proyecciones sobre los anteriores: $u_k = v_k - \\sum_{j=1}^{k-1} \\frac{u_j^\\top v_k}{\\|u_j\\|^2} u_j$. Dividiendo cada $u_k$ por $\\|u_k\\|$ obtenemos una base **ortonormal** $(q_1, \\dots, q_r)$.',
        'Si las columnas de $Q \\in \\mathbb{K}^{n \\times r}$ forman una base ortonormal del subespacio $U$, la **proyección ortogonal** de cualquier $x \\in \\mathbb{K}^n$ sobre $U$ es $\\operatorname{proy}_U(x) = Q Q^\\top x$, que es el punto de $U$ más cercano a $x$. Una matriz cuadrada $Q$ con columnas ortonormales es **ortogonal** (real, $Q^T Q = I$) o **unitaria** (compleja, $Q^\\top Q = I$), conservando longitudes y ángulos ($\\|Qx\\| = \\|x\\|$).',
      ],
      keyFormulas: [
        {
          label: 'Paso recursivo de Gram-Schmidt',
          latex: 'u_k = v_k - \\sum_{j=1}^{k-1} \\frac{u_j^\\top v_k}{u_j^\\top u_j}\\,u_j, \\qquad q_k = \\frac{u_k}{\\|u_k\\|}',
        },
        {
          label: 'Proyección ortogonal y teorema de Pitágoras',
          latex: '\\operatorname{proy}_U(x) = Q Q^\\top x, \\qquad \\|x\\|^2 = \\|\\operatorname{proy}_U(x)\\|^2 + \\|x - \\operatorname{proy}_U(x)\\|^2',
        },
      ],
      aiConnection:
        'La **similitud del coseno** $\\cos\\theta = \\frac{u^T v}{\\|u\\|\\|v\\|}$ es la métrica reina en búsqueda semántica con *embeddings* (RAG, bases vectoriales), y las matrices ortogonales evitan el desvanecimiento/explosión del gradiente en redes profundas.',
      unedWarning:
        'En $\\mathbb{C}^n$, si calculas $u^\\top v$, recuerda conjugar las componentes de $u$ (el primer vector). Así $u^\\top u = \\sum |u_i|^2 \\ge 0$ siempre es real y positivo si $u \\neq 0$.',
    },
  ],
  summaries: [
    {
      id: 'sum-t2-1',
      title: 'Independencia lineal, base y dimensión',
      badge: 'Bloque 1',
      keyPoints: [
        'Subespacio lineal $\\implies$ contiene al $0$ y cierra sumas y productos por escalar.',
        'Base = generador + linealmente independiente.',
        '$\\dim U$ = número de vectores de cualquier base de $U$ (= número de parámetros libres).',
      ],
      formula: 'U = \\{(x,y,z) \\in \\mathbb{R}^3 : x - 2y + z = 0\\} \\implies \\dim U = 3 - 1 = 2',
      microExample: {
        title: 'Ejemplo sencillo: hallar una base de un plano',
        setup: 'Halla una base y la dimensión de $U = \\{(x,y,z) \\in \\mathbb{R}^3 : x = 2y - z\\}$.',
        steps:
          'Sustituimos $x$: $(2y - z, y, z) = y(2,1,0) + z(-1,0,1)$. Los vectores $(2,1,0)$ y $(-1,0,1)$ generan $U$ y no son proporcionales (son LI). Luego forman base y $\\dim U = 2$.',
        takeaway: 'Despejar las variables dependientes en función de las libres da la base directamente.',
      },
    },
    {
      id: 'sum-t2-2',
      title: 'Formato de tensores y contracción',
      badge: 'Bloque 2–3',
      keyPoints: [
        'Cuenta corchetes de fuera adentro para obtener el formato $n_1 \\times n_2 \\times \\cdots \\times n_m$.',
        '$A \\in \\mathbb{K}^{n \\times p}$ multiplica a $B \\in \\mathbb{K}^{p \\times m}$ solo si coinciden los tamaños interiores ($p = p$).',
        'Transpuesta conjugada: $(AB)^\\top = B^\\top A^\\top$.',
      ],
      formula: 'A \\in \\mathbb{K}^{2 \\times 3}, \\; B \\in \\mathbb{K}^{3 \\times 4} \\implies AB \\in \\mathbb{K}^{2 \\times 4}',
      microExample: {
        title: 'Ejemplo sencillo: leer el formato de un tensor',
        setup: '¿Qué orden y formato tiene $T = [[[1,0,-1],[2,3,4]]]$?',
        steps:
          'Nivel exterior: 1 elemento $\\implies n_1 = 1$ (eje degenerado). Nivel intermedio: 2 listas $\\implies n_2 = 2$. Nivel interior: 3 escalares cada una $\\implies n_3 = 3$. Es un tensor de orden 3 y formato $1 \\times 2 \\times 3$.',
        takeaway: 'Un eje de longitud 1 sigue contando en el orden del tensor (no desaparece solo).',
      },
    },
    {
      id: 'sum-t2-3',
      title: 'Inversa y cambio de base',
      badge: 'Bloque 4',
      keyPoints: [
        'Una matriz $2\\times 2$ es invertible si y solo si $ad - bc \\neq 0$.',
        'La matriz $P = [b_1 \\cdots b_n]$ pasa **de coordenadas en base $B$ a base canónica** ($x = P x_B$).',
        'Para pasar de canónica a base $B$, multiplica por $P^{-1}$: $x_B = P^{-1} x$.',
      ],
      formula: 'P = \\begin{bmatrix} 1 & 1 \\\\ 0 & 1 \\end{bmatrix} \\implies P^{-1} = \\begin{bmatrix} 1 & -1 \\\\ 0 & 1 \\end{bmatrix}',
      microExample: {
        title: 'Ejemplo sencillo: coordenadas en otra base',
        setup: 'Sea $B = ((1,0), (1,1))$ en $\\mathbb{R}^2$. Halla las coordenadas de $x = (3,2)$ en la base $B$.',
        steps:
          'Buscamos $\\alpha(1,0) + \\beta(1,1) = (3,2)$. De la segunda coordenada $\\beta = 2$; de la primera $\\alpha + 2 = 3 \\implies \\alpha = 1$. Luego $x_B = (1, 2)^T$.',
        takeaway: 'Siempre puedes verificar tu resultado comprobando que $P x_B$ recupera $x$.',
      },
    },
    {
      id: 'sum-t2-4',
      title: 'Gram-Schmidt y proyección ortogonal',
      badge: 'Bloque 5–6',
      keyPoints: [
        'Dos vectores son ortogonales si $u^\\top v = 0$.',
        'Proyección sobre un único vector no nulo $u$: $\\operatorname{proy}_u(v) = \\frac{u^\\top v}{u^\\top u} u$.',
        'El residuo $v - \\operatorname{proy}_U(v)$ es siempre perpendicular a todo el subespacio $U$.',
      ],
      formula: 'u_1 = v_1, \\qquad u_2 = v_2 - \\frac{u_1^\\top v_2}{u_1^\\top u_1} u_1',
      microExample: {
        title: 'Ejemplo sencillo: ortogonalizar dos vectores en R^2',
        setup: 'Aplica Gram-Schmidt a $v_1 = (1,1)$ y $v_2 = (2,0)$.',
        steps:
          'Tomamos $u_1 = (1,1)$, con $u_1^T u_1 = 2$. Calculamos $u_1^T v_2 = 2$. Entonces $u_2 = (2,0) - \\frac{2}{2}(1,1) = (1,-1)$. Verificación rápida: $u_1^T u_2 = 1 - 1 = 0$ (¡perpendiculares!).',
        takeaway: 'Comprueba siempre al final que $u_1^\\top u_2 = 0$ antes de normalizar.',
      },
    },
  ],
  visualizerTitle: 'Laboratorio 3D en Three.js: Gram-Schmidt, Subespacios y Proyección Ortogonal',
  visualizerSubtitle:
    'Rota la escena 3D para observar cómo Gram-Schmidt ortonormaliza vectores en $\\mathbb{R}^3$ y cómo cae la sombra ortogonal sobre el plano generado.',
};
