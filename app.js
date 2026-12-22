const cards=[...document.querySelectorAll('.subject-card')];
const filters=[...document.querySelectorAll('.filter')];
const search=document.getElementById('searchInput');
const empty=document.getElementById('emptyState');
let activeFilter='all';
function updateCards(){
  const q=search.value.trim().toLowerCase();let shown=0;
  cards.forEach(card=>{
    const matchesFilter=activeFilter==='all'||card.dataset.category===activeFilter;
    const matchesSearch=card.innerText.toLowerCase().includes(q);
    const visible=matchesFilter&&matchesSearch;card.hidden=!visible;if(visible)shown++;
  });
  empty.hidden=shown!==0;
}
filters.forEach(btn=>btn.addEventListener('click',()=>{
  filters.forEach(b=>b.classList.remove('active'));btn.classList.add('active');
  activeFilter=btn.dataset.filter;updateCards();
}));
search.addEventListener('input',updateCards);
document.getElementById('themeToggle').addEventListener('click',()=>document.body.classList.toggle('light'));

const completed=new Set(JSON.parse(localStorage.getItem('mwCompleted')||'[]'));
function renderProgress(){
  const count=completed.size;document.getElementById('progressBar').style.width=(count/cards.length*100)+'%';
  document.getElementById('progressText').textContent=`${count} من ${cards.length} أقسام مكتملة`;
}
const dialog=document.getElementById('subjectDialog');
let currentSubject='';
document.querySelectorAll('.open-subject').forEach(btn=>btn.addEventListener('click',()=>{
  currentSubject=btn.dataset.subject;document.getElementById('dialogTitle').textContent=currentSubject;
  document.getElementById('markDone').textContent=completed.has(currentSubject)?'✓ القسم مكتمل — اضغط لإلغاء الإكمال':'✓ علّم القسم كمكتمل';
  dialog.showModal();
}));
document.getElementById('dialogClose').addEventListener('click',()=>dialog.close());
document.getElementById('markDone').addEventListener('click',()=>{
  if(completed.has(currentSubject))completed.delete(currentSubject);else completed.add(currentSubject);
  localStorage.setItem('mwCompleted',JSON.stringify([...completed]));renderProgress();
  document.getElementById('markDone').textContent=completed.has(currentSubject)?'✓ القسم مكتمل — اضغط لإلغاء الإكمال':'✓ علّم القسم كمكتمل';
});
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
renderProgress();
