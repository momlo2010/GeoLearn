import {makeQuiz} from './questions.js';
const $=id=>document.getElementById(id);
let topic='all', quiz=[], index=0, score=0, best=0;
try{best=Number(localStorage.getItem('geolearn-best')||0)}catch{}
function show(id){for(const s of ['setup','quiz','result']) $(s).hidden=s!==id}
function updateBest(){$('best').textContent='Best score: '+best+' / 8'}
updateBest();
document.querySelectorAll('.topic').forEach(b=>b.addEventListener('click',()=>{topic=b.dataset.topic;document.querySelectorAll('.topic').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b))})}));
$('start').onclick=()=>{quiz=makeQuiz(topic);index=0;score=0;show('quiz');render()};
function render(){const q=quiz[index];$('progress').textContent='Question '+(index+1)+' of '+quiz.length+' · '+score+' correct';$('bar').value=index;$('question').textContent=q.prompt;$('feedback').textContent='';$('next').hidden=true;$('answers').replaceChildren();for(const choice of q.choices){const b=document.createElement('button');b.textContent=choice;b.onclick=()=>answer(b,choice,q);$('answers').append(b)}$('question').focus()}
function answer(b,choice,q){const correct=choice===q.answer;if(correct)score++;for(const btn of $('answers').children){btn.disabled=true;if(btn.textContent===q.answer)btn.classList.add('correct')}if(!correct)b.classList.add('wrong');$('bar').value=index+1;$('progress').textContent='Question '+(index+1)+' of '+quiz.length+' · '+score+' correct';$('feedback').textContent=(correct?'Correct! ':'The correct answer is '+q.answer+'. ')+q.explanation;$('next').textContent=index===quiz.length-1?'See results →':'Next question →';$('next').hidden=false;$('next').focus()}
$('next').onclick=()=>{index++;if(index<quiz.length){render();return}best=Math.max(best,score);try{localStorage.setItem('geolearn-best',String(best))}catch{}updateBest();$('score').textContent=score+' / '+quiz.length+' correct';$('resultText').textContent=score===quiz.length?'Perfect score!':'Keep practicing to build your geography knowledge.';show('result');$('score').focus()};
$('quit').onclick=()=>{show('setup');$('start').focus()};$('again').onclick=$('quit').onclick;
