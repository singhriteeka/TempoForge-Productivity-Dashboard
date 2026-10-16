(()=>{
 const $=s=>document.querySelector(s);let toastTimer;
 const labels={overview:'Overview',tasks:'My tasks',focus:'Focus room',insights:'Insights',profile:'My profile',admin:'Admin console'};
 function toast(message){$('#toast').textContent=message;$('#toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),2800)}
 function modal(open){$('#backdrop').classList.toggle('open',open);$('#backdrop').setAttribute('aria-hidden',String(!open));if(open)setTimeout(()=>$('#title').focus(),40);else $('#taskform').reset()}
 function view(name,updateHash=true){const user=window.TFAuth?.current();const allowed=Object.hasOwn(labels,name)?name:'overview';const v=allowed==='admin'&&user?.role!=='admin'?'overview':(!user?'overview':allowed);document.querySelectorAll('.view').forEach(section=>{const active=section.id===v;section.classList.toggle('active',active);section.hidden=!active});document.querySelectorAll('.nav[data-view]').forEach(button=>{const active=button.dataset.view===v;button.classList.toggle('active',active);if(active)button.setAttribute('aria-current','page');else button.removeAttribute('aria-current')});$('#crumb').textContent=labels[v];$('#sidebar').classList.remove('open');if(v==='tasks')Tasks.render();if(v==='focus')Timer.populateTasks();if(v==='insights')Analytics.render();if(v==='admin'&&window.AdminConsole)AdminConsole.render();if(v==='profile'&&window.TFAuth){const u=TFAuth.current();if(u){$('#profile-name').textContent=u.name||'Workspace member';$('#profile-email').textContent=u.email;$('#profile-role').textContent=(u.role||'user').toUpperCase();$('#profile-theme-switch').setAttribute('aria-checked',String(document.body.classList.contains('light')))}}if(updateHash){const hash=v==='overview'?'':`#${v}`;if(location.hash!==hash)history.replaceState(null,'',location.pathname+location.search+hash)}}
 function init(){
  $('#today').textContent=new Date().toLocaleDateString(undefined,{weekday:'short',month:'short',day:'numeric'});
  document.body.classList.toggle('light',Store.state.theme==='light');
  document.querySelectorAll('.nav[data-view]').forEach(button=>button.addEventListener('click',()=>view(button.dataset.view)));
  document.querySelectorAll('[data-goview]').forEach(button=>button.addEventListener('click',()=>view(button.dataset.goview)));
  document.querySelectorAll('[data-modal]').forEach(button=>button.addEventListener('click',()=>modal(true)));
  $('#quickadd').addEventListener('click',()=>modal(true));$('#close').addEventListener('click',()=>modal(false));$('#cancel').addEventListener('click',()=>modal(false));
  $('#backdrop').addEventListener('click',e=>{if(e.target===$('#backdrop'))modal(false)});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')modal(false);if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();modal(true)}});
  $('#taskform').addEventListener('submit',e=>{e.preventDefault();if(Tasks.add($('#title').value,$('#priority').value,$('#due').value)){modal(false);Timer.populateTasks();Analytics.render();toast('Task added to your workspace.')}});
  $('#theme').addEventListener('click',()=>{const theme=document.body.classList.contains('light')?'dark':'light';document.body.classList.toggle('light',theme==='light');Store.theme(theme);toast(theme==='light'?'Light appearance enabled.':'Dark appearance enabled.')});
  $('#menu').addEventListener('click',()=>$('#sidebar').classList.toggle('open'));$('#profile-theme').addEventListener('click',()=>$('#theme').click());$('#profile-theme-switch').addEventListener('click',()=>$('#theme').click());
  window.addEventListener('hashchange',()=>view(location.hash.slice(1)||'overview',false));
  Tasks.render();Analytics.render();view(location.hash.slice(1)||'overview',false);
 }
 window.App={toast,view};document.addEventListener('DOMContentLoaded',init);
})();