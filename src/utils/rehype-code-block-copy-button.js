import { h } from 'hastscript';
import { CONTINUE, visit } from 'unist-util-visit';
import { toString } from 'hast-util-to-string';

/**
 * Rehype plugin to add copy buttons to code blocks
 */
export default function rehypeCodeBlockCopyButton() {
  return (tree) => {
    visit(tree, 'element', (node, index, parent) => {
      // Look for pre > code elements
      if (node.tagName === 'pre' && node.children) {
        const codeElement = node.children.find(child => child.tagName === 'code');

        if (codeElement) {
          // Extract the language from the code element's class
          let language = '';
          if (codeElement.properties && codeElement.properties.className) {
            const classes = Array.isArray(codeElement.properties.className)
              ? codeElement.properties.className
              : [codeElement.properties.className];

            const langClass = classes.find(cls => cls.startsWith('language-') || cls.startsWith('lang-'));
            if (langClass) {
              language = langClass.replace(/^(language|lang)-/, '');
            }
          }

          // Extract the text content from the code element using hast-util-to-string
          const codeText = toString(codeElement);

          // Create the copy button element
          const copyButton = h('button', {
            type: 'button',
            className: 'copy-button',
            'aria-label': 'Скопировать код',
            title: 'Скопировать код',
            onclick: 'copyCode(this)'
          }, [
            h('svg', {
              xmlns: 'http://www.w3.org/2000/svg',
              width: '16',
              height: '16',
              viewBox: '0 0 24 24',
              fill: 'none',
              stroke: 'currentColor',
              'stroke-width': '2',
              'stroke-linecap': 'round',
              'stroke-linejoin': 'round'
            }, [
              h('rect', { x: '9', y: '9', width: '13', height: '13', rx: '2', ry: '2' }),
              h('path', { d: 'M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1' })
            ])
          ]);

          // Create the wrapper container
          const container = h('div', { className: 'code-block-container' }, [
            copyButton,
            node
          ]);

          // Replace the pre element with the container
          parent.children[index] = container;

          return CONTINUE;
        }
      }
    });

    return tree;
  };
}