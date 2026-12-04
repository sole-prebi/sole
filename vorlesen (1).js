(function(){
var btn=document.getElementById("vorlesen-btn");if(!btn)return;
if(!("speechSynthesis" in window)||typeof SpeechSynthesisUtterance==="undefined"){btn.hidden=true;return}
var en=document.documentElement.lang==="en",ls=document.body.classList.contains("ls");
var LANG=en?"en-GB":"de-DE",TXT=en?{pause:"Pause",resume:"Resume",stop:"Stop",slow:"Slow",normal:"Normal",fast:"Fast",pace:"Speed",region:"Reading controls"}:{pause:"Pause",resume:"Weiter",stop:"Stopp",slow:"Langsam",normal:"Normal",fast:"Schnell",pace:"Tempo",region:"Steuerung Vorlesen"};
var SEL="main h1,main h2,main h3,main .lead,main .intro,main .t p:not(.eyebrow):not(.note),main .t li,main .sdgc,main .glo div,main .lsnote,main .big,main .band p.big,main section p:not(.eyebrow):not(.note):not(.intro)";
var queue=[],pos=0,bar=null,active=false,paused=false,rate=ls?0.8:1,voice=null;
function clean(t){t=t.replace(/\s+/g," ").replace(/[→↗]/g,"");
 t=t.replace(/\*innen/g,"innen").replace(/\*/g,"");
 if(en){t=t.replace(/PReBi/g,"Prebi").replace(/SoLE/g,"Sole")}
 else{t=t.replace(/SDG\s*(\d+)/g,"S D G $1").replace(/\bSDG\b/g,"S D G").replace(/PReBi/g,"Prebi").replace(/SoLE/g,"Sole").replace(/z\. B\./g,"zum Beispiel").replace(/Lehrer innen/g,"Lehrerinnen")}
 return t.trim()}
function chunks(t){var out=[],parts=t.match(/[^.!?:]+[.!?:]?/g)||[t],cur="";parts.forEach(function(p){if((cur+p).length>180&&cur){out.push(cur);cur=p}else cur+=p});if(cur.trim())out.push(cur);return out}
function build(){queue=[];var seen=[];[].slice.call(document.querySelectorAll(SEL)).forEach(function(el){
 if(seen.indexOf(el)>-1)return;if(el.closest("#literatur .lit,.lit,.person,nav,header,footer,.readbar"))return;
 if(seen.some(function(s){return s.contains(el)}))return;
 if(!(el.offsetWidth||el.offsetHeight))return;
 seen.push(el);var t=clean(el.innerText||"");if(!t)return;
 chunks(t).forEach(function(c){queue.push({el:el,text:c})})})}
function pick(){var vs=speechSynthesis.getVoices()||[];var pre=LANG.slice(0,2);var m=vs.filter(function(v){return v.lang&&v.lang.replace("_","-").toLowerCase().indexOf(pre)===0});
 voice=m.filter(function(v){return /natural|online|premium|enhanced/i.test(v.name)})[0]||m.filter(function(v){return v.lang.toLowerCase()===LANG.toLowerCase()})[0]||m[0]||null}
function mark(el){[].slice.call(document.querySelectorAll(".reading")).forEach(function(e){e.classList.remove("reading")});if(el){el.classList.add("reading");try{el.scrollIntoView({block:"center",behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})}catch(e){}}}
function speak(){if(!active)return;if(pos>=queue.length){stop();return}
 var q=queue[pos],u=new SpeechSynthesisUtterance(q.text);u.lang=LANG;u.rate=rate;if(voice)u.voice=voice;
 var cur=pos;mark(q.el);
 u.onend=function(){if(!active||cur!==pos)return;pos++;speak()};
 u.onerror=function(e){if(e&&(e.error==="canceled"||e.error==="interrupted"))return;if(active){pos++;speak()}};
 speechSynthesis.speak(u)}
function mkbar(){bar=document.createElement("div");bar.className="readbar";bar.setAttribute("role","region");bar.setAttribute("aria-label",TXT.region);
 bar.innerHTML='<button type="button" data-a="pause">'+TXT.pause+'</button><button type="button" data-a="stop">'+TXT.stop+'</button><span>'+TXT.pace+'</span><select aria-label="'+TXT.pace+'"><option value="0.8">'+TXT.slow+'</option><option value="1">'+TXT.normal+'</option><option value="1.25">'+TXT.fast+'</option></select>';
 bar.querySelector("select").value=String(rate);
 bar.addEventListener("click",function(e){var a=e.target.getAttribute&&e.target.getAttribute("data-a");if(a==="stop")stop();if(a==="pause"){if(paused){paused=false;e.target.textContent=TXT.pause;speechSynthesis.resume()}else{paused=true;e.target.textContent=TXT.resume;speechSynthesis.pause()}}});
 bar.querySelector("select").addEventListener("change",function(e){rate=parseFloat(e.target.value);if(active){speechSynthesis.cancel();paused=false;var pb=bar.querySelector('[data-a="pause"]');if(pb)pb.textContent=TXT.pause;setTimeout(speak,50)}});
 document.body.appendChild(bar)}
function start(){speechSynthesis.cancel();pick();build();if(!queue.length)return;active=true;paused=false;pos=0;btn.setAttribute("aria-pressed","true");if(!bar)mkbar();speak()}
function stop(){active=false;paused=false;speechSynthesis.cancel();mark(null);btn.setAttribute("aria-pressed","false");if(bar){bar.remove();bar=null}}
btn.addEventListener("click",function(){active?stop():start()});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&active)stop()});
window.addEventListener("pagehide",function(){speechSynthesis.cancel()});
if(speechSynthesis.onvoiceschanged!==undefined)speechSynthesis.onvoiceschanged=pick;
})();