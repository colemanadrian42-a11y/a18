(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}
function seg(id,f,cb){[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(b){b.addEventListener('click',function(){f(b.dataset.v);[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(x){x.classList.toggle('on',x===b);});cb();});});}
var N={a:8,c:2},AP=1,K={st:1,mn:1,sd:1,br:1,ds:1},IT={st:['Starters and nibbles',80,'#E9A23B'],mn:['Main (meat, fish or veg)',200,'#C8553D'],sd:['Sides (two or three kinds)',300,'#2A6650'],br:['Bread',70,'#D9B98A'],ds:['Dessert',110,'#8E5A9A']};
function kg(g){return g>=1000?(g/1000).toFixed(1)+' kg':Math.round(g/10)*10+' g';}
function pp(){$('pp-a').textContent=N.a;$('pp-c').textContent=N.c;var eq=N.a+N.c*0.5,tot=0,parts=[];var li=Object.keys(IT).filter(function(k){return K[k];}).map(function(k){var g=IT[k][1]*eq*AP;if(k==='mn'&&!K.st)g*=1.1;tot+=g;parts.push([g,IT[k][2]]);return '<li><i style="background:'+IT[k][2]+'"></i><span>'+IT[k][0]+'</span><b>'+kg(g)+'</b></li>';});
 $('pp-l').innerHTML=li.join('')||'<li><span>Pick at least one course.</span></li>';var a=0,st=[];parts.forEach(function(p){var d=p[0]/tot*360;st.push(p[1]+' '+a+'deg '+(a+d)+'deg');a+=d;});$('pp-pie').style.background=st.length?'conic-gradient('+st.join(',')+')':'#2A6650';
 $('pp-x').textContent='About '+kg(tot)+' of food in total for '+(N.a+N.c)+' guests. Make a little extra of the dish you expect to be most popular.';}
if($('pp-l')){[].slice.call(document.querySelectorAll('.fz-cnt button')).forEach(function(b){b.addEventListener('click',function(){var k=b.dataset.k;N[k]=Math.max(k==='a'?1:0,Math.min(60,N[k]+(+b.dataset.d)));pp();});});seg('pp-h',function(v){AP=+v;},pp);
 [].slice.call(document.querySelectorAll('#pp-k button')).forEach(function(b){b.addEventListener('click',function(){b.classList.toggle('on');K[b.dataset.v]=b.classList.contains('on')?1:0;pp();});});pp();}
var E=19,DS={roast:[[-3.25,'Take the roast out of the fridge'],[-2.5,'Roast goes in the oven'],[-0.4,'Rest the roast; turn up the oven']],stew:[[-4,'Start the stew and bring to a simmer'],[-0.25,'Taste and season the stew']],rice:[[-0.6,'Rinse and cook the rice or grains']],veg:[[-1,'Vegetables into the oven']],salad:[[-0.3,'Toss the salad and dress it']],bread:[[-0.25,'Warm the bread in the oven']],dessert:[[-5,'Bake the dessert and let it cool'],[0.75,'Serve dessert']]};
function clk(t){t=(t%24+24)%24;var h=Math.floor(t),m=Math.round((t-h)*60);if(m===60){h++;m=0;}return ('0'+h).slice(-2)+':'+('0'+m).slice(-2);}
function tl(){$('tl-ev').textContent=clk(E);var ev=[[-1.5,'Lay the table and set out serving dishes'],[0,'Serve the feast!']];[].slice.call(document.querySelectorAll('#tl-d button.on')).forEach(function(b){ev=ev.concat(DS[b.dataset.v]);});ev.sort(function(a,b){return a[0]-b[0];});
 $('tl-l').innerHTML=ev.map(function(e,i){return '<li class="'+(e[0]===0?'last':'')+'" style="animation-delay:'+(i*40)+'ms"><b>'+clk(E+e[0])+'</b><span>'+e[1]+'</span></li>';}).join('');}
if($('tl-l')){$('tl-e').addEventListener('input',function(){E=+this.value;tl();});[].slice.call(document.querySelectorAll('#tl-d button')).forEach(function(b){b.addEventListener('click',function(){b.classList.toggle('on');tl();});});tl();}
})();
