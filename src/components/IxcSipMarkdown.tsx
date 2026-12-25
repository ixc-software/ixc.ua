import { Fragment, type ReactNode } from 'react';

const EMAIL_RE = /([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g;
const LINK_RE = /\[([^\]]+)\]\(([^)]+)\)/g;
const BARE_URL_RE = /(https?:\/\/[^\s)]+)/g;

function renderAnchor(label: ReactNode, href: string, key: string): ReactNode {
  const external = href.startsWith('http://') || href.startsWith('https://');
  return (
    <a
      key={key}
      className="blog-rich-link"
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {label}
    </a>
  );
}

function linkifyBare(text: string, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const re = new RegExp(BARE_URL_RE.source, 'g');
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) nodes.push(<Fragment key={`${keyPrefix}-t-${k++}`}>{text.slice(last, m.index)}</Fragment>);
    const href = m[1].replace(/[.,;:]+$/, '');
    nodes.push(renderAnchor(href, href, `${keyPrefix}-u-${k++}`));
    last = m.index + href.length;
  }
  if (last < text.length) nodes.push(<Fragment key={`${keyPrefix}-t-${k++}`}>{text.slice(last)}</Fragment>);
  return nodes.length ? nodes : [<Fragment key={keyPrefix}>{text}</Fragment>];
}

function linkifyEmails(text: string, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const re = new RegExp(EMAIL_RE.source, 'g');
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) {
      nodes.push(<Fragment key={`${keyPrefix}-b-${k++}`}>{linkifyBare(text.slice(last, m.index), `${keyPrefix}-b-${k}`)}</Fragment>);
    }
    const addr = m[1];
    nodes.push(
      <a key={`${keyPrefix}-e-${k++}`} className="blog-rich-link" href={`mailto:${addr}`}>
        {addr}
      </a>
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) {
    nodes.push(<Fragment key={`${keyPrefix}-b-${k++}`}>{linkifyBare(text.slice(last), `${keyPrefix}-end`)}</Fragment>);
  }
  return nodes.length ? nodes : [<Fragment key={keyPrefix}>{linkifyBare(text, keyPrefix)}</Fragment>];
}

function parseCode(text: string, keyPrefix: string): ReactNode {
  const parts = text.split(/`([^`]+)`/g);
  if (parts.length === 1) return <>{linkifyEmails(parts[0], keyPrefix)}</>;
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 0 ? (
          <Fragment key={`${keyPrefix}-t-${i}`}>{linkifyEmails(part, `${keyPrefix}-t-${i}`)}</Fragment>
        ) : (
          <code key={`${keyPrefix}-c-${i}`} className="ixcsip-md-code">
            {part}
          </code>
        )
      )}
    </>
  );
}

function parseItalic(text: string, keyPrefix: string): ReactNode {
  const parts = text.split(/\*(.+?)\*/g);
  if (parts.length === 1) return parseCode(parts[0], keyPrefix);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 0 ? (
          <Fragment key={`${keyPrefix}-t-${i}`}>{parseCode(part, `${keyPrefix}-t-${i}`)}</Fragment>
        ) : (
          <em key={`${keyPrefix}-i-${i}`}>{parseCode(part, `${keyPrefix}-i-${i}`)}</em>
        )
      )}
    </>
  );
}

function parseBold(text: string, keyPrefix: string): ReactNode {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  if (parts.length === 1) return parseItalic(parts[0], keyPrefix);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 0 ? (
          <Fragment key={`${keyPrefix}-t-${i}`}>{parseItalic(part, `${keyPrefix}-t-${i}`)}</Fragment>
        ) : (
          <strong key={`${keyPrefix}-s-${i}`}>{parseItalic(part, `${keyPrefix}-s-${i}`)}</strong>
        )
      )}
    </>
  );
}

function parseInline(text: string, keyPrefix: string): ReactNode {
  const out: ReactNode[] = [];
  const re = new RegExp(LINK_RE.source, 'g');
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) {
      out.push(<Fragment key={`${keyPrefix}-p-${k++}`}>{parseBold(text.slice(last, m.index), `${keyPrefix}-b-${k}`)}</Fragment>);
    }
    out.push(renderAnchor(parseBold(m[1], `${keyPrefix}-l-${k}`), m[2], `${keyPrefix}-a-${k++}`));
    last = m.index + m[0].length;
  }
  if (last < text.length) {
    out.push(<Fragment key={`${keyPrefix}-p-${k++}`}>{parseBold(text.slice(last), `${keyPrefix}-b-${k}`)}</Fragment>);
  }
  return <>{out}</>;
}

function isTableRow(line: string): boolean {
  const t = line.trim();
  return t.startsWith('|') && t.endsWith('|') && t.includes('|');
}

function isTableDivider(line: string): boolean {
  return /^\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?$/.test(line.trim());
}

function splitTableRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((cell) => cell.trim());
}

export function IxcSipMarkdown({ content }: { content: string }) {
  const lines = content.replace(/\r\n/g, '\n').split('\n');
  const nodes: ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const raw = lines[i];
    const line = raw.trim();

    if (!line) {
      i++;
      continue;
    }

    if (line === '---') {
      nodes.push(<hr key={`hr-${i}`} className="blog-rich-hr" />);
      i++;
      continue;
    }

    if (line.startsWith('# ')) {
      nodes.push(
        <h2 key={`h1-${i}`} className="ixcsip-md-h1">
          {parseInline(line.slice(2).trim(), `h1-${i}`)}
        </h2>
      );
      i++;
      continue;
    }

    if (line.startsWith('## ')) {
      nodes.push(
        <h3 key={`h2-${i}`} className="blog-rich-h2">
          {parseInline(line.slice(3).trim(), `h2-${i}`)}
        </h3>
      );
      i++;
      continue;
    }

    if (line.startsWith('### ')) {
      nodes.push(
        <h4 key={`h3-${i}`} className="blog-rich-h3">
          {parseInline(line.slice(4).trim(), `h3-${i}`)}
        </h4>
      );
      i++;
      continue;
    }

    if (isTableRow(line) && i + 1 < lines.length && isTableDivider(lines[i + 1])) {
      const header = splitTableRow(line);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && isTableRow(lines[i])) {
        rows.push(splitTableRow(lines[i]));
        i++;
      }
      nodes.push(
        <div key={`tbl-${i}`} className="ixcsip-md-table-wrap">
          <table className="ixcsip-md-table">
            <thead>
              <tr>
                {header.map((cell, j) => (
                  <th key={j}>{parseInline(cell, `th-${i}-${j}`)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, r) => (
                <tr key={r}>
                  {header.map((_, c) => (
                    <td key={c}>{parseInline(row[c] ?? '', `td-${i}-${r}-${c}`)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      continue;
    }

    if (line.startsWith('- ') || line.startsWith('• ')) {
      const items: string[] = [];
      while (i < lines.length) {
        const t = lines[i].trim();
        if (t.startsWith('- ') || t.startsWith('• ')) {
          items.push(t.replace(/^[-•]\s+/, ''));
          i++;
        } else {
          break;
        }
      }
      nodes.push(
        <ul key={`ul-${i}`} className="blog-rich-list">
          {items.map((item, j) => (
            <li key={j}>{parseInline(item, `ul-${i}-${j}`)}</li>
          ))}
        </ul>
      );
      continue;
    }

    const para: string[] = [];
    while (i < lines.length) {
      const t = lines[i].trim();
      if (
        !t ||
        t === '---' ||
        t.startsWith('#') ||
        t.startsWith('- ') ||
        t.startsWith('• ') ||
        (isTableRow(t) && i + 1 < lines.length && isTableDivider(lines[i + 1]))
      ) {
        break;
      }
      para.push(t);
      i++;
    }
    if (para.length) {
      nodes.push(
        <p key={`p-${i}`} className="blog-rich-para">
          {parseInline(para.join(' '), `p-${i}`)}
        </p>
      );
    }
  }

  return <div className="blog-rich-root ixcsip-md">{nodes}</div>;
}
