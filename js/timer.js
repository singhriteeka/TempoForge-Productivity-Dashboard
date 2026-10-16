(()=>{
 const $=s=>document.querySelector(s);
 const state={mode:'focus',duration:1500,remaining:1500,running:false,segmentStartedAt:null,segmentStartRemaining:1500,interval:null,taskId:''};
 const fmt=s=>`${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`;
 const localDateKey=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
 function render(){
  $('#timer').textContent=fmt(state.remaining);
  $('#timerbar').style.width=`${Math.max(0,Math.min(100,(state.duration-state.remaining)/state.duration*100))}%`;
  $('#modetitle').textContent=state.mode==='focus'?'●　FOCUS SESSION':'●　BREAK TIME';
  $('#start').textContent=state.running?'Ⅱ Pause timer':state.remaining<state.duration?'▶ Resume timer':state.mode==='focus'?'▶ Start focus':'▶ Start break';
  $('#timerstatus').textContent=state.running?(state.mode==='focus'?'Stay with the task in front of you.':'Step away and let your mind reset.'):state.remaining<state.duration?'Paused. Resume whenever you are ready.':state.mode==='focus'?'Your next meaningful step starts here.':'A little rest is part of the work.';
  document.title=`${fmt(state.remaining)} · TempoForge`;
 }
 function stopInterval(){if(state.interval!==null){clearInterval(state.interval);state.interval=null}}
 function finish(){stopInterval();state.running=false;state.segmentStartedAt=null;state.remaining=0;
  if(state.mode==='focus'){
   const task=Store.state.tasks.find(t=>t.id===state.taskId);
   Store.session({date:localDateKey(new Date()),minutes:Math.round(state.duration/60),completedAt:Date.now(),taskId:state.taskId||null,taskTitle:task?.title||null});
   App.toast(task?`Focus session complete: ${task.title}`:'Focus session complete. Take a breath.');
  }else App.toast('Break complete. Welcome back.');
  Analytics.render();render();
  if('Notification' in window && Notification.permission==='granted') new Notification(state.mode==='focus'?'Focus session complete':'Break complete',{body:state.mode==='focus'?'You showed up for your work. Take a breath.':'Your break is over whenever you are ready.'});
 }
 function tick(){if(!state.running)return;const elapsed=Math.floor((Date.now()-state.segmentStartedAt)/1000);state.remaining=Math.max(0,state.segmentStartRemaining-elapsed);if(state.remaining===0){finish();return}render()}
 function start(){
  if(state.running){tick();if(!state.running)return;state.running=false;state.segmentStartedAt=null;stopInterval();render();return}
  if(state.remaining<=0)state.remaining=state.duration;
  state.segmentStartRemaining=state.remaining;state.segmentStartedAt=Date.now();state.running=true;stopInterval();state.interval=setInterval(tick,250);render();
 }
 function reset(){stopInterval();state.running=false;state.segmentStartedAt=null;state.remaining=state.duration;render()}
 function preset(minutes,mode){stopInterval();state.running=false;state.segmentStartedAt=null;state.mode=mode;state.duration=minutes*60;state.remaining=state.duration;document.querySelectorAll('.preset').forEach(b=>b.classList.toggle('selected',Number(b.dataset.min)===minutes&&b.dataset.mode===mode));render()}
 function populateTasks(){const select=$('#focus-task'),previous=state.taskId;select.innerHTML='<option value="">Choose a task (optional)</option>'+Store.state.tasks.filter(t=>!t.completed).map(t=>`<option value="${String(t.id).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;')}">${String(t.title).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}</option>`).join('');if([...select.options].some(o=>o.value===previous))select.value=previous;else state.taskId=''}
 $('#start').addEventListener('click',start);$('#reset').addEventListener('click',reset);
 document.querySelectorAll('.preset').forEach(b=>b.addEventListener('click',()=>preset(Number(b.dataset.min),b.dataset.mode)));
 $('#focus-task').addEventListener('change',e=>{state.taskId=e.target.value;const task=Store.state.tasks.find(t=>t.id===state.taskId);if(task)App.toast(`Session intention set: ${task.title}`)});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&state.running)tick()});
 window.addEventListener('beforeunload',()=>stopInterval());
 window.Timer={start,preset,reset,populateTasks,get running(){return state.running}};
 populateTasks();render();
})();