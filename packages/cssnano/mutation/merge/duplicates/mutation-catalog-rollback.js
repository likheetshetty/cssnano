export const name = 'merge-duplicates-rollback';

/**
 * @param {string} path
 * @return {string}
 */
function source(path) {
  return new URL(`../../../src/${path}`, import.meta.url).href;
}

export const target = source('merge/duplicates/discardDuplicates.js');
export const test = new URL(
  '../../../test/merge/duplicates/revertRule.test.js',
  import.meta.url
).href;

export const mutations = [
  {
    name: 'a tied declaration of a block is dropped as a duplicate',
    target: source('merge/duplicates/discardDuplicates.js'),
    find: '      id = tied?.has(entry) ? entry.id : dedupeDeclaration(run, entry, scope);',
    replace: '      id = dedupeDeclaration(run, entry, scope);',
  },
  {
    name: 'a tied declaration of a rule is dropped as a duplicate',
    target: source('merge/duplicates/discardDuplicates.js'),
    find: '      if (!tied?.has(entry)) {',
    replace: '      if (true) {',
  },
  {
    name: 'an emptied rule between two runs is removed',
    target: source('merge/duplicates/discardDuplicates.js'),
    find: '  if (isSubsequent && !apart && !hasContent(run, rule)) {',
    replace: '  if (isSubsequent && !hasContent(run, rule)) {',
  },
  {
    name: 'an emptied block between two runs is removed',
    target: source('merge/duplicates/discardDuplicates.js'),
    find: '    if (hadContent && !apart && !hasContent(run, block)) {',
    replace: '    if (hadContent && !hasContent(run, block)) {',
  },
  {
    name: 'a repeated block between two runs is removed',
    target: source('merge/duplicates/discardDuplicates.js'),
    find: '  if (!apart && seenAtRules.has(id) && !run.layered.has(id)) {\n    remove(run.records, block.index);',
    replace:
      '  if (seenAtRules.has(id) && !run.layered.has(id)) {\n    remove(run.records, block.index);',
  },
  {
    name: 'a repeated statement between two runs is removed',
    target: source('merge/duplicates/discardDuplicates.js'),
    find: '  if (!apart && seenAtRules.has(id) && !run.layered.has(id)) {\n    remove(run.records, entry.index);',
    replace:
      '  if (seenAtRules.has(id) && !run.layered.has(id)) {\n    remove(run.records, entry.index);',
  },
];
