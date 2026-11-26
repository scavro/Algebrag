import { Exercise, TopicId } from '../types';

function shuffleWithCorrect(
  correct: string,
  wrongs: [string, string, string],
): { options: [string, string, string, string]; correctIndex: 0 | 1 | 2 | 3 } {
  const tagged = [
    { text: correct, ok: true },
    { text: wrongs[0], ok: false },
    { text: wrongs[1], ok: false },
    { text: wrongs[2], ok: false },
  ];
  for (let i = tagged.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [tagged[i], tagged[j]] = [tagged[j], tagged[i]];
  }
  const idx = tagged.findIndex((t) => t.ok) as 0 | 1 | 2 | 3;
  return {
    options: [tagged[0].text, tagged[1].text, tagged[2].text, tagged[3].text],
    correctIndex: idx,
  };
}

/**
 * Generates fresh parameterized exam questions on the fly so every new exam simulation
 * can combine curated UNED exercises with brand-new numerical variations.
 */
export function generateDynamicQuestions(topics: TopicId[], seedCount = 5): Exercise[] {
  const generated: Exercise[] = [];
  const randInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;

  topics.forEach((topic, idx) => {
    if (generated.length >= seedCount) return;

    if (topic === 'tema1') {
      const k = randInt(2, 6) * 2; // even digit 4,6,8...
      const baseInt = randInt(1, 8);
      const exactStr = `${baseInt}.${k % 10}5`;
      const evenRounded = `${baseInt}.${k % 10}`;
      const oddUp = `${baseInt}.${(k % 10) + 1}`;
      const { options, correctIndex } = shuffleWithCorrect(`$${evenRounded}$`, [
        `$${oddUp}$`,
        `$${baseInt}.${Math.max(0, (k % 10) - 1)}$`,
        `$${baseInt + 1}.0$`,
      ]);
      generated.push({
        id: `dyn-t1-${Date.now()}-${idx}`,
        topicId: 'tema1',
        level: 'examen',
        number: 90 + idx,
        title: 'Variante dinámica · Redondeo IEEE 754 al par más cercano',
        tags: ['Dinámico', 'IEEE 754'],
        statement: `Redondea el número decimal exacto $x = ${exactStr}$ a **2 cifras significativas** aplicando el estándar IEEE 754 (*round half to even*).`,
        options,
        correctIndex,
        hint: 'En empate exacto terminando en $5$, conserva par la segunda cifra significativa.',
        solutionSteps: [
          `El número $${exactStr}$ está exactamente a la misma distancia de $${evenRounded}$ y de $${oddUp}$.`,
          `Como la cifra $${k % 10}$ es par, el redondeo al par más cercano selecciona $${evenRounded}$.`,
        ],
        finalAnswer: `$${evenRounded}$`,
      });
    } else if (topic === 'tema2') {
      const a = randInt(2, 5);
      const b = randInt(1, 4);
      // u = (a, -b, 1), v = (b, a, k) -> a*b - a*b + k = 0? If v = (b, 2a, k): a*b - 2ab + k = 0 => k = ab
      const kAns = a * b;
      const { options, correctIndex } = shuffleWithCorrect(`$k = ${kAns}$`, [
        `$k = ${-kAns}$`,
        `$k = ${2 * kAns}$`,
        `$k = 0$`,
      ]);
      generated.push({
        id: `dyn-t2-${Date.now()}-${idx}`,
        topicId: 'tema2',
        level: 'examen',
        number: 90 + idx,
        title: 'Variante dinámica · Condición de ortogonalidad en R^3',
        tags: ['Dinámico', 'Ortogonalidad'],
        statement: `Determina el escalar $k \\in \\mathbb{R}$ para que $u = (${a}, -${b}, 1)^T$ y $v = (${b}, ${2 * a}, k)^T$ sean ortogonales en $\\mathbb{R}^3$.`,
        options,
        correctIndex,
        hint: 'Impón $u^T v = 0$.',
        solutionSteps: [
          `Calculamos $u^T v = ${a}\\cdot ${b} + (-${b})\\cdot ${2 * a} + 1\\cdot k = ${a * b} - ${2 * a * b} + k = -${a * b} + k$.`,
          `Igualando a cero obtenemos $k = ${kAns}$.`,
        ],
        finalAnswer: `$k = ${kAns}$`,
      });
    } else if (topic === 'tema3') {
      const l1 = randInt(2, 6);
      const l2 = randInt(-4, -1);
      const tr = l1 + l2;
      const det = l1 * l2;
      // Matrix [[l1, 3], [0, l2]]
      const { options, correctIndex } = shuffleWithCorrect(
        `$\\operatorname{tr}(A) = ${tr},\\; \\det(A) = ${det}$`,
        [
          `$\\operatorname{tr}(A) = ${det},\\; \\det(A) = ${tr}$`,
          `$\\operatorname{tr}(A) = ${l1 - l2},\\; \\det(A) = ${-det}$`,
          `$\\operatorname{tr}(A) = ${tr},\\; \\det(A) = ${det - 3}$`,
        ],
      );
      generated.push({
        id: `dyn-t3-${Date.now()}-${idx}`,
        topicId: 'tema3',
        level: 'examen',
        number: 90 + idx,
        title: 'Variante dinámica · Invariantes espectrales',
        tags: ['Dinámico', 'Autovalores'],
        statement: `Si $A \\in \\mathbb{R}^{2 \\times 2}$ es semejante a una matriz con autovalores $\\lambda_1 = ${l1}$ y $\\lambda_2 = ${l2}$, ¿cuáles son su traza y su determinante?`,
        options,
        correctIndex,
        hint: 'La similitud conserva traza ($\\lambda_1 + \\lambda_2$) y determinante ($\\lambda_1 \\cdot \\lambda_2$).',
        solutionSteps: [
          `Por invarianza bajo similitud: $\\operatorname{tr}(A) = ${l1} + (${l2}) = ${tr}$.`,
          `Y el determinante es $\\det(A) = ${l1} \\cdot (${l2}) = ${det}$.`,
        ],
        finalAnswer: `$\\operatorname{tr}(A) = ${tr},\\; \\det(A) = ${det}$.`,
      });
    } else if (topic === 'tema4') {
      const p1 = randInt(2, 4);
      const mult = randInt(2, 5);
      const a12 = randInt(1, 4);
      const u22 = randInt(2, 6);
      const a21 = p1 * mult;
      const a22 = a12 * mult + u22;
      const { options, correctIndex } = shuffleWithCorrect(
        `$\\ell_{21} = ${mult},\\; u_{22} = ${u22}$`,
        [
          `$\\ell_{21} = -${mult},\\; u_{22} = ${u22}$`,
          `$\\ell_{21} = ${mult},\\; u_{22} = ${a22}$`,
          `$\\ell_{21} = ${a21},\\; u_{22} = ${u22}$`,
        ],
      );
      generated.push({
        id: `dyn-t4-${Date.now()}-${idx}`,
        topicId: 'tema4',
        level: 'examen',
        number: 90 + idx,
        title: 'Variante dinámica · Factorización LU directa',
        tags: ['Dinámico', 'LU'],
        statement: `En la factorización $A = LU$ (con $L$ unitriangular inferior) de $A = \\begin{bmatrix} ${p1} & ${a12} \\\\ ${a21} & ${a22} \\end{bmatrix}$, ¿cuánto valen el multiplicador $\\ell_{21}$ y el pivote $u_{22}$?`,
        options,
        correctIndex,
        hint: '$\\ell_{21} = a_{21}/a_{11}$ y $u_{22} = a_{22} - \\ell_{21} a_{12}$.',
        solutionSteps: [
          `Multiplicador: $\\ell_{21} = ${a21} / ${p1} = ${mult}$.`,
          `Al hacer $F_2 \\leftarrow F_2 - ${mult}F_1$: $u_{22} = ${a22} - ${mult}\\cdot ${a12} = ${u22}$.`,
        ],
        finalAnswer: `$\\ell_{21} = ${mult},\\; u_{22} = ${u22}$.`,
      });
    } else if (topic === 'tema5') {
      const s1 = randInt(5, 9);
      const s2 = randInt(1, 4);
      const l1 = s1 * s1;
      const l2 = s2 * s2;
      const { options, correctIndex } = shuffleWithCorrect(
        `$\\sigma_1 = ${s1},\\; \\sigma_2 = ${s2}$`,
        [
          `$\\sigma_1 = ${l1},\\; \\sigma_2 = ${l2}$`,
          `$\\sigma_1 = ${s2},\\; \\sigma_2 = ${s1}$`,
          `$\\sigma_1 = ${s1 + s2},\\; \\sigma_2 = 0$`,
        ],
      );
      generated.push({
        id: `dyn-t5-${Date.now()}-${idx}`,
        topicId: 'tema5',
        level: 'examen',
        number: 90 + idx,
        title: 'Variante dinámica · Valores singulares desde A^T A',
        tags: ['Dinámico', 'SVD'],
        statement: `Si para una matriz $A \\in \\mathbb{R}^{4 \\times 2}$ la matriz $A^T A$ tiene autovalores $\\lambda_1 = ${l2}$ y $\\lambda_2 = ${l1}$, ¿cuáles son los valores singulares ordenados de $A$?`,
        options,
        correctIndex,
        hint: 'Toma las raíces cuadradas positivas y ordénalas de mayor a menor ($\\sigma_1 \\ge \\sigma_2$).',
        solutionSteps: [
          `Los valores singulares son las raíces cuadradas de los autovalores de $A^T A$: $\\sqrt{${l1}} = ${s1}$ y $\\sqrt{${l2}} = ${s2}$.`,
          `Ordenados de forma decreciente según la convención SVD: $\\sigma_1 = ${s1} \\ge \\sigma_2 = ${s2}$.`,
        ],
        finalAnswer: `$\\sigma_1 = ${s1},\\; \\sigma_2 = ${s2}$.`,
      });
    }
  });

  return generated;
}
