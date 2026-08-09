const S=JSON.parse(localStorage.getItem('pandaGame')||'null')||{coins:0,energy:1000,power:1,level:1,energyMax:1000,tasks:{}};let state=S;
const $=id=>document.getElementById(id);
function save(){localStorage.setItem('pandaGame',JSON.stringify(state));render()}
function render(){ $('coins').textContent=state.coins.toLocaleString();$('withdrawCoins').textContent=state.coins.toLocaleString()+' coins';$('energy').textContent=state.energy; $('level').textContent=state.level; $('xp').style.width=Math.min(100,(state.coins%1000)/10)+'%';}
function tap(){if(state.energy<1)return;state.coins+=state.power;state.energy--;state.level=1+Math.floor(state.coins/1000);save()}
$('tap').onclick=tap;
setInterval(()=>{if(state.energy<state.energyMax){state.energy=Math.min(state.energyMax,state.energy+1);save()}},1000);
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));document.querySelector('#page-'+b.dataset.page).classList.add('active');document.querySelectorAll('nav button').forEach(x=>x.classList.remove('active'));b.classList.add('active')});
document.querySelectorAll('[data-reward]').forEach((b,i)=>b.onclick=()=>{let k='t'+i;if(state.tasks[k])return alert('Task already claimed.');state.tasks[k]=1;state.coins+=+b.dataset.reward;save();alert('Reward added!')});
$('refLink').value=location.origin+location.pathname+'?ref='+Math.random().toString(36).slice(2,9);
$('copyRef').onclick=async()=>{await navigator.clipboard.writeText($('refLink').value);alert('Referral link copied!')};
$('powerUp').onclick=()=>{let c=state.power*500;if(state.coins<c)return alert('Not enough coins.');state.coins-=c;state.power++;save()};
$('energyUp').onclick=()=>{let c=Math.floor(state.energyMax/2);if(state.coins<c)return alert('Not enough coins.');state.coins-=c;state.energyMax+=250;state.energy=Math.min(state.energy+250,state.energyMax);save()};
$('withdraw').onclick=()=>{if(state.coins<1000)return alert('Minimum withdrawal is 1000 coins.');if(!$('wallet').value.trim())return alert('Enter your TON wallet address.');alert('Withdrawal request recorded locally. A real payout requires a secure backend.');};
document.querySelector('nav button').classList.add('active');render();