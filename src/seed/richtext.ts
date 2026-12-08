// Minimal helpers to build Lexical rich-text JSON for seed content.
type Block = { p: string } | { h2: string } | { ul: string[] }

const text = (t: string) => ({
  type: 'text',
  text: t,
  format: 0,
  detail: 0,
  mode: 'normal',
  style: '',
  version: 1,
})

const common = { format: '' as const, indent: 0, version: 1, direction: 'ltr' as const }

export function rt(...blocks: Block[]) {
  return {
    root: {
      type: 'root',
      ...common,
      children: blocks.map((b) => {
        if ('p' in b) return { type: 'paragraph', ...common, textFormat: 0, textStyle: '', children: [text(b.p)] }
        if ('h2' in b) return { type: 'heading', tag: 'h2', ...common, children: [text(b.h2)] }
        return {
          type: 'list',
          listType: 'bullet',
          tag: 'ul',
          start: 1,
          ...common,
          children: b.ul.map((item, i) => ({ type: 'listitem', value: i + 1, ...common, children: [text(item)] })),
        }
      }),
    },
  }
}
