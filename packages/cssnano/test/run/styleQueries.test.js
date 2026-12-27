import { test } from 'node:test';
import preset from '../../src/presets/default.js';
import { processCSSFactory } from '../../../../util/testHelpers.js';

const { processCSS, passthroughCSS } = processCSSFactory(preset());

// A style query compares an unregistered custom property token by token, and
// the property may be set in another stylesheet, in HTML or by a script.
test(
  'a style() query in @container keeps its strings as written, since quotes count in the comparison',
  passthroughCSS("@container style(--theme:'x'){a{top:0}}")
);

test(
  'a style() query in if() stays as written, since a shorter color would not match the same value',
  passthroughCSS('a{color:if(style(--theme:black):red;else:blue)}')
);

test(
  'a value without a style() query in its if() is minified',
  processCSS(
    'a{color:if(media(print):black;else:blue)}',
    'a{color:if(media(print):#000;else:blue)}'
  )
);

test(
  'the initial-value of an @property keeps its quotes, as a style() query that tests the property does',
  passthroughCSS(
    `@property --theme{syntax:"*";inherits:true;initial-value:'x'}@container style(--theme:'x'){a{top:0}}`
  )
);
