(function(){
var $=function(i){return document.getElementById(i)},K='focus-demo-v1',S=JSON.parse(localStorage.getItem(K)||'null')||{done:{},habits:[{n:'Drink water',d:[]},{n:'Read 10 pages',d:[]}]};
function day(o){var d=new Date();d.setDate(d.getDate()-(o||0));return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
function save(){localStorage.setItem(K,JSON.stringify(S))}
var total=1500,left=total,timer=null,C=2*Math.PI*52;
function fmt(s){return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')}
function draw(){$('time').textContent=fmt(left);$('pg').style.strokeDashoffset=C*(1-left/total);document.title=fmt(left)+' - Focus';$('today').textContent='Focus sessions today: '+(S.done[day()]||0)}
function stop(){clearInterval(timer);timer=null;$('go').textContent='Start'}
$('go').onclick=function(){if(timer){stop();return}$('go').textContent='Pause';timer=setInterval(function(){left--;if(left<=0){left=0;stop();if(total===1500){S.done[day()]=(S.done[day()]||0)+1;save()}try{navigator.vibrate&&navigator.vibrate(300)}catch(e){}}draw()},1000)};
$('rs').onclick=function(){stop();left=total;draw()};
document.querySelectorAll('.modes button').forEach(function(b){b.onclick=function(){stop();document.querySelectorAll('.modes button').forEach(function(o){o.classList.toggle('on',o===b)});total=left=+b.dataset.m*60;draw()}});
function habits(){var ul=$('hl');ul.innerHTML='';S.habits.forEach(function(h,i){var li=document.createElement('li'),s=document.createElement('span');s.textContent=h.n;var dots=document.createElement('div');dots.className='dots';
for(var k=6;k>=0;k--)(function(k){var d=document.createElement('div'),key=day(k);d.className='dot'+(h.d.indexOf(key)>-1?' on':'')+(k===0?' t':'');d.title=key;d.onclick=function(){var j=h.d.indexOf(key);if(j>-1)h.d.splice(j,1);else h.d.push(key);save();habits()};dots.appendChild(d)})(k);
var x=document.createElement('button');x.textContent='\u2715';x.onclick=function(){S.habits.splice(i,1);save();habits()};li.append(s,dots,x);ul.appendChild(li)})}
$('f').onsubmit=function(e){e.preventDefault();S.habits.push({n:$('h').value.trim(),d:[]});$('f').reset();save();habits()};
draw();habits()})();
