export const name = 'run: style queries';
export const target = new URL(
  '../../src/run/declarationWalk.js',
  import.meta.url
).href;
// node --test expands this glob, so the test of each stage runs.
export const test = new URL(
  '../../test/{run/styleQueries,postcss-minify-gradients/linearGradients,postcss-colormin/targetsAndCustomProps,postcss-calc/value,postcss-normalize-string/quotes,postcss-normalize-url/urlsKeptVerbatim,ir/propertyName}.test.js',
  import.meta.url
).href;

export const mutations = [
  {
    name: 'rewrite a style query in a value',
    find: 'entry.plan === null || run.tokenLists.holdsStyleQuery(escaped)',
    replace: 'entry.plan === null',
  },
  {
    name: 'read every function as a style query',
    target: new URL('../../src/ir/tokenLists.js', import.meta.url).href,
    find: "if (name === 'style') styleQuery = true;",
    replace: 'styleQuery = true;',
  },
  {
    name: 'rewrite the strings of a container query',
    target: new URL(
      '../../src/plugins/postcss-normalize-string/index.js',
      import.meta.url
    ).href,
    find: "name === 'container' ? null : atRulePart",
    replace: 'atRulePart',
  },
  {
    name: 'rewrite the gradient of a custom property',
    target: new URL(
      '../../src/plugins/postcss-minify-gradients/index.js',
      import.meta.url
    ).href,
    find: 'setsCustomProperty(property) ? null : reduce',
    replace: 'reduce',
  },
  {
    name: 'rewrite the math of a custom property',
    target: new URL('../../src/plugins/postcss-calc/index.js', import.meta.url)
      .href,
    find: 'setsCustomProperty(property) ? null : value',
    replace: 'value',
  },
  {
    name: 'rewrite the strings of a custom property',
    target: new URL(
      '../../src/plugins/postcss-normalize-string/index.js',
      import.meta.url
    ).href,
    find: 'setsCustomProperty(property) ? null : reduceStrings',
    replace: 'reduceStrings',
  },
  {
    name: 'rewrite the urls of a custom property',
    target: new URL(
      '../../src/plugins/postcss-normalize-url/index.js',
      import.meta.url
    ).href,
    find: 'setsCustomProperty(property) ? null : reduceValue',
    replace: 'reduceValue',
  },
  {
    name: 'rewrite the colors of a custom property',
    target: new URL(
      '../../src/plugins/postcss-colormin/index.js',
      import.meta.url
    ).href,
    find: 'config.transformCustomProperties === true',
    replace: 'config.transformCustomProperties !== false',
  },
  {
    name: 'rewrite the initial value of a custom property',
    target: new URL('../../src/ir/propertyName.js', import.meta.url).href,
    find: "name.startsWith('--') || name === 'initial-value'",
    replace: "name.startsWith('--')",
  },
];
