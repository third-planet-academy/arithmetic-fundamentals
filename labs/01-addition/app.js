'use strict';
let index=0,marked=new Set(),ids=[];
const $=id=>document.getElementById(id);
function updateCount(){ $('count').textContent='Counted '+marked.size+' of '+ids.length+' objects.'; }
function fill(el,groups){
 el.replaceChildren();if(!groups.length){el.textContent='No objects in this group.';return;}
 for(const id of groups){const b=document.createElement('button');b.type='button';b.className='object';b.textContent='●';b.setAttribute('aria-label','Count object '+(Number(id.split('-')[1])+1)+' in '+(id.startsWith('a')?'first':'second')+' group');b.setAttribute('aria-pressed','false');b.onclick=()=>{marked=core.mark(ids,marked,id);b.setAttribute('aria-pressed','true');updateCount();};el.append(b);}
}
function render(){let [a,b]=core.exercises[index]; marked=new Set();ids=core.countable(a,b);$('round').textContent='Example '+(index+1)+' of '+core.exercises.length;$('equation').textContent=a+' + '+b+' = ?';fill($('a'),ids.filter(x=>x.startsWith('a')));fill($('b'),ids.filter(x=>x.startsWith('b')));updateCount();$('answer').value='';$('feedback').textContent='Count both groups first.';}
$('form').addEventListener('submit',e=>{e.preventDefault();let[a,b]=core.exercises[index];let guess=$('answer').value.trim()===''?NaN:Number($('answer').value);let result=core.check(a,b,marked,guess);$('feedback').textContent={CORRECT:'Correct! '+a+' + '+b+' = '+(a+b)+'.',TRY_AGAIN:'Try counting both groups again.',COUNT_FIRST:'Count each object once before answering.',INVALID_ANSWER:'Enter a whole number from 0 to 9.',INVALID_COUNT:'Start this example again.'}[result];});
$('next').onclick=()=>{index=(index+1)%core.exercises.length;render();};$('reset').onclick=()=>{index=0;render();};render();
