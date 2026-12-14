(function(){
"use strict";
var $=function(s,c){return (c||document).querySelector(s)};
var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
function store(k,v){if(v===undefined){try{return JSON.parse(localStorage.getItem("tt_"+k))}catch(e){return null}}localStorage.setItem("tt_"+k,JSON.stringify(v))}
window.TT={store:store,$:$,$$:$$};
TT.money=function(n){return "৳"+Math.round(n).toLocaleString("en-IN")};
TT.fmtDate=function(iso){var d=new Date(iso+"T12:00:00");return d.toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short",year:"numeric"})};
TT.allEvents=function(){var custom=store("customEvents")||[];return custom.concat(window.TT_EVENTS||[])};
TT.eventById=function(id){return TT.allEvents().filter(function(e){return e.id===id})[0]};
TT.toast=function(msg,type){var w=$(".toastwrap");if(!w){w=document.createElement("div");w.className="toastwrap";document.body.appendChild(w)}var t=document.createElement("div");t.className="toast"+(type==="error"?" error":"");t.textContent=msg;w.appendChild(t);setTimeout(function(){t.style.opacity="0";t.style.transition=".4s";setTimeout(function(){t.remove()},420)},3600)};
TT.hash=function(str){var h1=0xdeadbeef,h2=0x41c6ce57;for(var i=0;i<str.length;i++){var ch=str.charCodeAt(i);h1=Math.imul(h1^ch,2654435761);h2=Math.imul(h2^ch,1597334677)}h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909);return (h2>>>0).toString(16).padStart(8,"0")+(h1>>>0).toString(16).padStart(8,"0")};
TT.user=function(){return store("session")};
TT.cart=function(){return store("cart")||[]};
TT.cartCount=function(){return TT.cart().reduce(function(a,i){return a+i.seats.length},0)};
TT.wishlist=function(){return store("wishlist")||[]};
TT.toggleWish=function(id,btn){var w=TT.wishlist();var i=w.indexOf(id);if(i>=0){w.splice(i,1);TT.toast("Removed from your wishlist")}else{w.push(id);TT.toast("Saved to your wishlist ♥")}store("wishlist",w);if(btn)btn.classList.toggle("on",i<0);return i<0};
TT.card=function(e){var d=new Date(e.date+"T12:00:00");var mon=d.toLocaleDateString("en-GB",{month:"short"});var wished=TT.wishlist().indexOf(e.id)>=0;
return '<article class="card evcard"><div class="thumb"><a href="event.html?id='+e.id+'"><img src="'+e.img+'" alt="'+e.title+'"></a>'+
'<div class="datebadge"><b>'+d.getDate()+'</b><small>'+mon+'</small></div><span class="catbadge">'+e.cat+'</span>'+
(e.hot?'<span class="hotbadge">🔥 Selling fast</span>':'')+
'<button class="wish'+(wished?" on":"")+'" data-wish="'+e.id+'" aria-label="Save to wishlist">♥</button></div>'+
'<div class="body"><h3><a href="event.html?id='+e.id+'">'+e.title+'</a></h3><div class="meta"><span>📍 '+e.venue+', '+e.city+'</span><span>🕐 '+TT.fmtDate(e.date)+' · '+e.time+'</span><span class="rating">★ '+e.rating+' <span style="color:var(--muted);font-weight:500">('+e.reviews.toLocaleString()+' reviews)</span></span></div>'+
'<div class="evfoot"><div class="price"><small>From</small><b>'+TT.money(e.price)+'</b></div><a class="btn small" href="event.html?id='+e.id+'">Get tickets</a></div></div></article>'};
function initChrome(){
 var theme=store("theme")||"dark";document.documentElement.setAttribute("data-theme",theme);
 var tb=$("#themeBtn");if(tb){tb.textContent=theme==="dark"?"☀️":"🌙";tb.onclick=function(){theme=theme==="dark"?"light":"dark";store("theme",theme);document.documentElement.setAttribute("data-theme",theme);tb.textContent=theme==="dark"?"☀️":"🌙"}}
 var burger=$("#burger");if(burger)burger.onclick=function(){$("#mainNav").classList.toggle("open")};
 var badge=$("#cartBadge");if(badge){var c=TT.cartCount();badge.textContent=c;badge.style.display=c?"grid":"none"}
 var auth=$("#authArea");var u=TT.user();
 if(auth){if(u){auth.innerHTML='<a class="btn ghost small" href="dashboard.html">👤 '+u.name.split(" ")[0]+'</a>'}else{auth.innerHTML='<a class="btn ghost small" href="login.html">Log in</a> <a class="btn small" href="signup.html">Sign up</a>'}}
 $$("[data-wish]").forEach(function(b){b.onclick=function(ev){ev.preventDefault();TT.toggleWish(b.getAttribute("data-wish"),b)}});
 $$("form.news").forEach(function(f){f.onsubmit=function(ev){ev.preventDefault();var em=f.querySelector("input").value.trim();if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)){TT.toast("Please enter a valid email address","error");return}var list=store("newsletter")||[];if(list.indexOf(em)<0)list.push(em);store("newsletter",list);f.reset();TT.toast("You are on the list — first dibs on presales 🎟️")}});
}
TT.validate=function(form){var ok=true;$$(".field",form).forEach(function(f){var inp=f.querySelector("input,select,textarea");if(!inp)return;var v=(inp.value||"").trim();var bad=false;
 if(inp.hasAttribute("required")&&!v)bad=true;
 if(!bad&&inp.type==="email"&&v&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))bad=true;
 if(!bad&&inp.dataset.min&&v.length<+inp.dataset.min)bad=true;
 if(!bad&&inp.dataset.match){var other=document.getElementById(inp.dataset.match);if(other&&other.value!==v)bad=true}
 f.classList.toggle("invalid",bad);if(bad)ok=false});
 if(!ok)TT.toast("Please fix the highlighted fields","error");return ok};
document.addEventListener("DOMContentLoaded",initChrome);
TT.refreshChrome=initChrome;
})();
