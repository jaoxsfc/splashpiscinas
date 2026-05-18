const DB_KEY='splashPiscinasV3';
const seed={clients:[],products:[],budgets:[],costs:[],cash:[]};
function db(){return JSON.parse(localStorage.getItem(DB_KEY)||JSON.stringify(seed))}
function saveDb(data){localStorage.setItem(DB_KEY,JSON.stringify(data));renderAll()}
function uid(){return crypto.randomUUID?crypto.randomUUID():String(Date.now()+Math.random())}
function money(v){return Number(v||0).toLocaleString('pt-BR',{style:'currency',currency:'BRL'})}
function today(){return new Date().toISOString().slice(0,10)}
function addDays(date,days){const d=new Date(date+'T00:00:00');d.setDate(d.getDate()+days);return d.toISOString().slice(0,10)}
function daysDiff(date){const a=new Date(date+'T00:00:00');const b=new Date(today()+'T00:00:00');return Math.floor((a-b)/86400000)}
