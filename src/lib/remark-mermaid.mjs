import { visit } from 'unist-util-visit';

/**
 * Remark plugin that turns fenced ```mermaid code blocks into theme-aware
 * `.mermaid` wrapper divs before Shiki syntax highlighting runs.
 */
export function remarkMermaid() {
  return (tree) => {
    visit(tree, 'code', (node) => {
      if (node.lang !== 'mermaid') return;
      const source = typeof node.value === 'string' ? node.value.trim() : '';
      node.type = 'mermaidBlock';
      node.data = {
        hName: 'div',
        hProperties: { className: ['mermaid-wrapper'] },
        hChildren: [
          {
            type: 'element',
            tagName: 'div',
            properties: {
              className: ['mermaid'],
              'data-mermaid-source': source,
            },
            children: [{ type: 'text', value: source }],
          },
        ],
      };
    });
  };
}
