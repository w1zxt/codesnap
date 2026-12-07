import test from 'node:test';import assert from 'node:assert/strict';import {prepare} from '../layout.mjs';
test('normalize tabs and newlines',()=>assert.deepEqual(prepare('a\r\n\tb',16,true).lines,['a','    b']));
test('limit lines',()=>assert.throws(()=>prepare('\n'.repeat(100),18,true)));
test('no numbers',()=>assert.equal(prepare('a',12,false).gutter,0));
