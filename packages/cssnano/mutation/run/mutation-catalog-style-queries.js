export const name = 'run: style queries';
export const target = new URL(
  '../../src/run/declarationWalk.js',
  import.meta.url
).href;
export const test = new URL(
  '../../test/run/styleQueries.test.js',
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
];
