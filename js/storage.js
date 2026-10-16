(()=>{
 const BASE='tempoforge.workspace.v2.',fresh=()=>({tasks:[],sessions:[],theme:'dark'});let userId='guest',state=fresh();
 const readUser=()=>{try{return JSON.parse(localStorage.getItem('tempoforge.demo.session.v1')||'null')}catch{return null}};
 const load=()=>{try{const d=JSON.parse(localStorage.getItem(BASE+userId)||'null');state=d?{tasks:Array.isArray(d.tasks)?d.tasks:[],sessions:Array.isArray(d.sessions)?d.sessions:[],theme:d.theme==='light'?'light':'dark'}:fresh()}catch(e){state=fresh();console.warn('Could not read saved workspace',e)}};
 const save=()=>{try{localStorage.setItem(BASE+userId,JSON.stringify(state))}catch(e){console.warn('Could not save workspace',e)}};
 const session=readUser();if(session?.id)userId=String(session.id);load();
 window.Store={get state(){return state},get userId(){return userId},save,setUser(id){userId=String(id||'guest');load()},addTask(t){state.tasks.unshift(t);save()},update(id,changes){state.tasks=state.tasks.map(t=>t.id===id?{...t,...changes}:t);save()},remove(id){state.tasks=state.tasks.filter(t=>t.id!==id);save()},session(s){state.sessions.push(s);save()},theme(t){state.theme=t;save()}};
})();
