/**
 * Renders fenced ```csv blocks as tables, so a page's data reads as rows and
 * columns instead of lines of comma-separated text. Add it to `rehypePlugins`,
 * where it replaces a code block just as it becomes HTML.
 *
 * A block's first line is the table's header row and the rest are its rows.
 * Fields split on commas, honouring `"quoted fields, with commas"` and `""` for
 * a literal quote. Rows shorter than the header get empty cells at the end and
 * rows longer than it gain their own columns, so a ragged block still shows all
 * of its data. Whitespace inside a field is kept exactly as written, and a line
 * with nothing on it is dropped, while a line of only commas is a row of empty
 * cells.
 *
 * A block with a header line but no rows of data is left as a code block, and so
 * is any block in another language: showing a CSV's raw text stays possible with
 * a `text` block. `.csv-table` in src/css/custom.css styles the result.
 */

import { visit } from 'unist-util-visit';

const LANGUAGE = 'csv';

type Row = string[];

/** Split CSV text into rows of fields, honouring quoted fields. */
function parseRows(text: string): Row[] {
  const rows: Row[] = [];
  let row: Row = [];
  let field = '';
  let quoted = false;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (quoted) {
      if (char !== '"') field += char;
      else if (text[i + 1] === '"') {
        field += '"';
        i++;
      } else quoted = false;
    } else if (char === '"') {
      quoted = true;
    } else if (char === ',') {
      row.push(field);
      field = '';
    } else if (char === '\n') {
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else if (char !== '\r') {
      field += char;
    }
  }
  if (field !== '' || row.length > 0) {
    row.push(field);
    rows.push(row);
  }

  return rows.filter((cells) => !(cells.length === 1 && cells[0].trim() === ''));
}

/** All the text inside a node, whether it is plain or already highlighted. */
function textOf(node: any): string {
  if (node.type === 'text') return node.value ?? '';
  return (node.children ?? []).map(textOf).join('');
}

function element(tagName: string, children: any[], className?: string[]): any {
  return { type: 'element', tagName, properties: className ? { className } : {}, children };
}

/** One `<th>` or `<td>` per column, blank where `row` runs out. */
function row(tag: string, cells: Row, width: number): any {
  const columnTags = Array.from({ length: width }, (_, column) =>
    element(tag, cells[column] ? [{ type: 'text', value: cells[column] }] : []),
  );
  return element('tr', columnTags);
}

function table(header: Row, body: Row[]): any {
  const width = [header, ...body].reduce((widest, cells) => Math.max(widest, cells.length), 0);
  return element('div', [
    element('table', [
      element('thead', [row('th', header, width)]),
      element('tbody', body.map((cells) => row('td', cells, width))),
    ]),
  ], ['csv-table']);
}

/** The `code` element of a `language-csv` code block, or nothing. */
function csvCode(node: any): any | undefined {
  if (node.tagName !== 'pre') return undefined;
  return (node.children ?? []).find(
    (child: any) =>
      child.tagName === 'code' && (child.properties?.className ?? []).includes(`language-${LANGUAGE}`),
  );
}

export function createCsvTablesPlugin() {
  return function csvTablesPlugin() {
    return (tree: any) => {
      visit(tree, 'element', (node: any, index: number | undefined, parent: any) => {
        const code = csvCode(node);
        if (!code || index === undefined || !parent) return;

        const [header, ...body] = parseRows(textOf(code));
        if (!header || body.length === 0) return;

        parent.children[index] = table(header, body);
      });
    };
  };
}
