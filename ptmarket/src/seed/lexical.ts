export interface LexicalTextRun {
  text: string
  bold?: boolean
  italic?: boolean
}

function makeTextNode(text: string, format = 0) {
  return {
    detail: 0,
    format,
    mode: 'normal',
    style: '',
    text,
    type: 'text',
    version: 1,
  }
}

export function p(text: string) {
  return {
    type: 'paragraph',
    version: 1,
    direction: 'ltr' as const,
    format: '' as const,
    indent: 0,
    textFormat: 0,
    children: [makeTextNode(text)],
  }
}

export function pRuns(runs: LexicalTextRun[]) {
  return {
    type: 'paragraph',
    version: 1,
    direction: 'ltr' as const,
    format: '' as const,
    indent: 0,
    textFormat: 0,
    children: runs.map((run) =>
      makeTextNode(run.text, (run.bold ? 1 : 0) | (run.italic ? 2 : 0)),
    ),
  }
}

export function h2(text: string) {
  return {
    type: 'heading',
    version: 1,
    tag: 'h2',
    direction: 'ltr' as const,
    format: '' as const,
    indent: 0,
    children: [makeTextNode(text)],
  }
}

export function h3(text: string) {
  return {
    type: 'heading',
    version: 1,
    tag: 'h3',
    direction: 'ltr' as const,
    format: '' as const,
    indent: 0,
    children: [makeTextNode(text)],
  }
}

export function quote(text: string) {
  return {
    type: 'quote',
    version: 1,
    direction: 'ltr' as const,
    format: '' as const,
    indent: 0,
    children: [makeTextNode(text)],
  }
}

export function bulletList(items: (string | LexicalTextRun[])[]) {
  return {
    type: 'list',
    version: 1,
    listType: 'bullet',
    start: 1,
    tag: 'ul',
    direction: 'ltr' as const,
    format: '' as const,
    indent: 0,
    children: items.map((item, idx) => ({
      type: 'listitem',
      version: 1,
      value: idx + 1,
      direction: 'ltr' as const,
      format: '' as const,
      indent: 0,
      children: Array.isArray(item)
        ? item.map((r) => makeTextNode(r.text, (r.bold ? 1 : 0) | (r.italic ? 2 : 0)))
        : [makeTextNode(item)],
    })),
  }
}

export interface LexicalNode {
  [k: string]: unknown
  type: string
  version: number
}

export function lexicalDoc(children: LexicalNode[]) {
  return {
    root: {
      type: 'root',
      version: 1,
      direction: 'ltr' as const,
      format: '' as const,
      indent: 0,
      children,
    },
  }
}
