
(function(){var reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
var els=[].slice.call(document.querySelectorAll("[data-rv]"));
els.forEach(function(el){el.classList.add("rv");var sib=[].slice.call(el.parentNode.children).filter(function(s){return s.hasAttribute("data-rv")});var i=sib.indexOf(el);if(i>-1)el.style.setProperty("--d",(i%3)*0.12+"s")});
function show(e){e.classList.add("in")}
if(reduce||!("IntersectionObserver" in window)){els.forEach(show)}else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){show(e.target);io.unobserve(e.target)}})},{threshold:.12,rootMargin:"0px 0px -6% 0px"});els.forEach(function(e){io.observe(e)})}
var bar=document.querySelector(".prog"),hd=document.querySelector("header"),t=false;
function upd(){var y=pageYOffset,m=document.documentElement.scrollHeight-innerHeight;if(bar)bar.style.transform="scaleX("+(m>0?Math.min(1,y/m):0)+")";if(hd)hd.classList.toggle("small",y>40);if(!reduce)document.documentElement.style.setProperty("--py",Math.min(y*.12,90)+"px");t=false}
addEventListener("scroll",function(){if(!t){t=true;requestAnimationFrame(upd)}},{passive:true});upd();
document.querySelectorAll('svg').forEach(function(v){if(reduce&&v.pauseAnimations)v.pauseAnimations()});var mb=document.querySelectorAll("[data-mapbtn]");})();
