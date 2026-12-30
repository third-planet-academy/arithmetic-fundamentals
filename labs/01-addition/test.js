const assert=require('node:assert/strict');const c=require('./logic.js');
let checks=0;function test(name,fn){fn();console.log('PASS',name);checks++}
test('all six prompts total <=9 and unique object identities',()=>{for(const [a,b] of c.exercises){const ids=c.countable(a,b);assert.equal(ids.length,a+b);assert.equal(ids.length,new Set(ids).size);assert.ok(a+b<=9)}});
test('every integer combination 0–9 sums correctly',()=>{for(let a=0;a<=9;a++)for(let b=0;b<=9-a;b++){const ids=c.countable(a,b);assert.equal(c.check(a,b,new Set(ids),a+b),'CORRECT')}});
test('wrong answer retries',()=>assert.equal(c.check(2,3,new Set(c.countable(2,3)),4),'TRY_AGAIN'));
test('repeated count only counts once',()=>{const ids=c.countable(2,3);let s=c.mark(ids,new Set(),'a-0');s=c.mark(ids,s,'a-0');assert.equal(s.size,1);assert.equal(c.check(2,3,s,5),'COUNT_FIRST')});
test('unknown object rejected',()=>assert.throws(()=>c.mark(c.countable(1,2),new Set(),'z-0')));
test('foreign marked object rejected',()=>assert.equal(c.check(1,2,new Set(['z-0']),3),'INVALID_COUNT'));
test('noninteger/out-of-bounds numbers rejected',()=>{for(const [a,b] of [[-1,2],[5,5],[0.5,1],[1,NaN]])assert.throws(()=>c.countable(a,b))});
test('invalid guesses rejected',()=>{for(const v of [NaN,1.5,-1,10])assert.equal(c.check(2,3,new Set(c.countable(2,3)),v),'INVALID_ANSWER')});
console.log(checks+' tests passed');
