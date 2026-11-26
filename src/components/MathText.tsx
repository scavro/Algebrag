import React, { useMemo } from 'react';
import katex from 'katex';

interface MathBlockProps {
  latex: string;
  display?: boolean;
  className?: string;
}

export const MathFormula: React.FC<MathBlockProps> = ({
  latex,
  display = false,
  className = '',
}) => {
  const html = useMemo(() => {
    try {
      return katex.renderToString(latex, {
        displayMode: display,
        throwOnError: false,
        strict: false,
      });
    } catch {
      return latex;
    }
  }, [latex, display]);

  return (
    <span
      className={className}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

interface RichMathTextProps {
  text: string;
  className?: string;
}

/**
 * Renders text containing $$...$$ display math, $...$ inline math, and **bold** spans cleanly.
 */
export const RichText: React.FC<RichMathTextProps> = ({ text, className = '' }) => {
  const rendered = useMemo(() => {
    // Split first by $$...$$ then by $...$
    const tokenRegex = /(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$|\*\*[^*]+?\*\*|`[^`]+?`)/g;
    const parts = text.split(tokenRegex);

    return parts.map((part, idx) => {
      if (!part) return null;
      if (part.startsWith('$$') && part.endsWith('$$')) {
        const math = part.slice(2, -2).trim();
        return <MathFormula key={idx} latex={math} display={true} className="block my-2" />;
      }
      if (part.startsWith('$') && part.endsWith('$')) {
        const math = part.slice(1, -1).trim();
        return <MathFormula key={idx} latex={math} display={false} />;
      }
      if (part.startsWith('**') && part.endsWith('**')) {
        const inner = part.slice(2, -2);
        return (
          <strong key={idx} className="font-semibold text-slate-900 dark:text-white">
            <RichText text={inner} />
          </strong>
        );
      }
      if (part.startsWith('`') && part.endsWith('`')) {
        const code = part.slice(1, -1);
        return (
          <code
            key={idx}
            className="px-1.5 py-0.5 rounded bg-slate-200/80 dark:bg-slate-800/90 text-cyan-700 dark:text-cyan-300 text-[0.9em] font-mono"
          >
            {code}
          </code>
        );
      }
      return <React.Fragment key={idx}>{part}</React.Fragment>;
    });
  }, [text]);

  return <span className={className}>{rendered}</span>;
};
