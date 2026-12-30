'use strict';
const core=(()=>{
 const exercises=Object.freeze([[2,3],[1,2],[0,4],[4,2],[3,3],[2,0]].map(Object.freeze));
 function countable(a,b){
  if(!Number.isInteger(a)||!Number.isInteger(b)||a<0||b<0||a+b>9)throw new Error('Use whole numbers between 0 and 9, total at most 9.');
  return [...Array.from({length:a},(_,i)=>'a-'+i),...Array.from({length:b},(_,i)=>'b-'+i)];
 }
 function mark(ids,marked,id){
  if(!ids.includes(id))throw new Error('Unknown object');
  return new Set([...marked,id]); // one object contributes once, including repeated taps
 }
 function check(a,b,marked,guess){
  const ids=countable(a,b); if([...marked].some(x=>!ids.includes(x)))return 'INVALID_COUNT';
  if(marked.size!==ids.length)return 'COUNT_FIRST';
  if(!Number.isInteger(guess)||guess<0||guess>9)return 'INVALID_ANSWER';
  return guess===ids.length?'CORRECT':'TRY_AGAIN';
 }
 return Object.freeze({exercises,countable,mark,check});
})();
if(typeof module!=='undefined')module.exports=core;
