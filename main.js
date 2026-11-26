(function(){
var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function step(el,dir){if(!el)return;var c=el.querySelector('[data-c]');var w=c?c.offsetWidth+20:340;
if(dir>0&&el.scrollLeft+el.clientWidth>=el.scrollWidth-8){el.scrollTo({left:0,behavior:rm?'auto':'smooth'});return;}
el.scrollBy({left:w*dir,behavior:rm?'auto':'smooth'});}
document.querySelectorAll('.car').forEach(function(el){
el.addEventListener('mouseenter',function(){el._h=1});el.addEventListener('mouseleave',function(){el._h=0});
el.addEventListener('touchstart',function(){el._h=1},{passive:true});
el.addEventListener('focusin',function(){el._h=1});el.addEventListener('focusout',function(){el._h=0});
if(!rm)setInterval(function(){if(!el._h&&!document.hidden)step(el,1)},el.classList.contains('tcar')?5200:3800);});
document.addEventListener('click',function(e){var b=e.target.closest('[data-act]');if(!b)return;var a=b.dataset.act;
if(a==='menu'){var n=b.closest('.nav');var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');return;}
var s=b.closest('section');var car=s&&s.querySelector('.car');
if(/Prev$/.test(a))step(car,-1);if(/Next$/.test(a))step(car,1);});
var PT=['17,49 €','32,99 €','53,99 €','69,99 €','89,99 €','119,99 €','179,99 €'],GY=['79 €','99 €','149 €','239 €','Na upit'];
function bind(r,k,v){r.querySelectorAll('[data-b="'+k+'"]').forEach(function(x){x.textContent=v})}
function wire(id,arr,p){var i=document.getElementById(id);if(!i)return;var card=i.closest('.pcard');
i.addEventListener('input',function(){var n=+i.value;bind(card,p+'Price',arr[n]);bind(card,p+'Lvl',n+1);bind(card,p+'From',n===0?'od':'');
if(p==='g')bind(card,'gPer',n===4?'':'mesečno');card.querySelectorAll('tbody tr').forEach(function(tr,j){tr.className=j===n?'on':''});});}
wire('pt-range',PT,'pt');wire('g-range',GY,'g');
})();