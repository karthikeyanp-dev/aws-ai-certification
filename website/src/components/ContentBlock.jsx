import { CodeBlock } from './CodeBlock';

function parseInlineMarkdown(text) {
  const parts = [];
  let remaining = text;
  let key = 0;

  while (remaining.length > 0) {
    // Bold
    const boldMatch = remaining.match(/\*\*(.+?)\*\*/);
    // Inline code
    const codeMatch = remaining.match(/`([^`]+)`/);
    // Link
    const linkMatch = remaining.match(/\[([^\]]+)\]\(([^)]+)\)/);

    const matches = [
      boldMatch && { type: 'bold', match: boldMatch, index: boldMatch.index },
      codeMatch && { type: 'code', match: codeMatch, index: codeMatch.index },
      linkMatch && { type: 'link', match: linkMatch, index: linkMatch.index },
    ].filter(Boolean).sort((a, b) => a.index - b.index);

    if (matches.length === 0) {
      parts.push(remaining);
      break;
    }

    const first = matches[0];
    if (first.index > 0) {
      parts.push(remaining.slice(0, first.index));
    }

    if (first.type === 'bold') {
      parts.push(<strong key={key++} className="text-white font-semibold">{first.match[1]}</strong>);
      remaining = remaining.slice(first.index + first.match[0].length);
    } else if (first.type === 'code') {
      parts.push(<code key={key++}>{first.match[1]}</code>);
      remaining = remaining.slice(first.index + first.match[0].length);
    } else if (first.type === 'link') {
      parts.push(
        <a key={key++} href={first.match[2]} target="_blank" rel="noopener noreferrer" className="text-aws-orange hover:underline">
          {first.match[1]}
        </a>
      );
      remaining = remaining.slice(first.index + first.match[0].length);
    }
  }

  return parts;
}

function MarkdownTable({ rows }) {
  if (rows.length < 2) return null;
  const headers = rows[0];
  const body = rows.slice(2); // Skip separator row

  return (
    <div className="overflow-x-auto my-4 rounded-lg border border-gray-700">
      <table className="w-full">
        <thead>
          <tr>
            {headers.map((h, i) => (
              <th key={i} className="px-4 py-2.5 text-left text-sm font-semibold text-aws-orange bg-aws-dark/60">
                {parseInlineMarkdown(h.trim())}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {body.map((row, ri) => (
            <tr key={ri} className="border-t border-gray-700/50 hover:bg-aws-dark/30">
              {row.map((cell, ci) => (
                <td key={ci} className="px-4 py-2 text-sm text-gray-300">
                  {parseInlineMarkdown(cell.trim())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function parseTable(lines) {
  return lines
    .filter((line) => line.trim().startsWith('|'))
    .map((line) =>
      line
        .split('|')
        .slice(1, -1)
    );
}

export function ContentBlock({ content }) {
  if (!content) return null;

  const lines = content.split('\n');
  const elements = [];
  let i = 0;
  let key = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Code block
    if (line.trim().startsWith('```')) {
      const lang = line.trim().slice(3);
      const codeLines = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i++;
      }
      i++; // skip closing ```
      elements.push(<CodeBlock key={key++} code={codeLines.join('\n')} language={lang} />);
      continue;
    }

    // Table
    if (line.trim().startsWith('|') && i + 1 < lines.length && lines[i + 1]?.trim().startsWith('|')) {
      const tableLines = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        tableLines.push(lines[i]);
        i++;
      }
      const rows = parseTable(tableLines);
      elements.push(<MarkdownTable key={key++} rows={rows} />);
      continue;
    }

    // Heading
    if (line.startsWith('#### ')) {
      elements.push(<h4 key={key++} className="text-lg font-semibold text-gray-200 mt-6 mb-2">{parseInlineMarkdown(line.slice(5))}</h4>);
      i++;
      continue;
    }
    if (line.startsWith('### ')) {
      elements.push(<h3 key={key++} className="text-xl font-semibold text-white mt-6 mb-3">{parseInlineMarkdown(line.slice(4))}</h3>);
      i++;
      continue;
    }
    if (line.startsWith('## ')) {
      elements.push(<h2 key={key++} className="text-2xl font-bold text-white mt-8 mb-4">{parseInlineMarkdown(line.slice(3))}</h2>);
      i++;
      continue;
    }

    // Unordered list
    if (line.trim().startsWith('- ') || line.trim().startsWith('* ')) {
      const items = [];
      while (i < lines.length && (lines[i].trim().startsWith('- ') || lines[i].trim().startsWith('* '))) {
        const indent = lines[i].search(/\S/);
        items.push({ text: lines[i].trim().slice(2), indent });
        i++;
      }
      elements.push(
        <ul key={key++} className="space-y-1.5 my-3">
          {items.map((item, idx) => (
            <li key={idx} className={`flex gap-2 text-gray-300 text-sm ${item.indent >= 2 ? 'ml-6' : ''}`}>
              <span className="text-aws-orange mt-1 flex-shrink-0">•</span>
              <span>{parseInlineMarkdown(item.text)}</span>
            </li>
          ))}
        </ul>
      );
      continue;
    }

    // Numbered list
    if (/^\d+\.\s/.test(line.trim())) {
      const items = [];
      while (i < lines.length && /^\d+\.\s/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s/, ''));
        i++;
      }
      elements.push(
        <ol key={key++} className="space-y-1.5 my-3 list-none">
          {items.map((item, idx) => (
            <li key={idx} className="flex gap-3 text-gray-300 text-sm">
              <span className="text-aws-orange font-semibold flex-shrink-0 min-w-[20px]">{idx + 1}.</span>
              <span>{parseInlineMarkdown(item)}</span>
            </li>
          ))}
        </ol>
      );
      continue;
    }

    // Empty line
    if (line.trim() === '') {
      i++;
      continue;
    }

    // Regular paragraph - collect consecutive non-special lines
    const paraLines = [];
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !lines[i].trim().startsWith('|') &&
      !lines[i].trim().startsWith('```') &&
      !lines[i].trim().startsWith('#') &&
      !lines[i].trim().startsWith('- ') &&
      !lines[i].trim().startsWith('* ') &&
      !/^\d+\.\s/.test(lines[i].trim())
    ) {
      paraLines.push(lines[i]);
      i++;
    }
    if (paraLines.length > 0) {
      elements.push(
        <p key={key++} className="text-gray-300 text-sm leading-relaxed my-2">
          {parseInlineMarkdown(paraLines.join(' '))}
        </p>
      );
    }
  }

  return <div className="content-block">{elements}</div>;
}
