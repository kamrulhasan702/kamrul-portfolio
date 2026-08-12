document.addEventListener("DOMContentLoaded",()=>{
 const loader=document.getElementById("pageLoader");if(loader)setTimeout(()=>loader.classList.add("hidden"),200);
 const menu=document.getElementById("mobileMenu"),btn=document.getElementById("menuButton");
 if(menu&&btn){btn.addEventListener("click",()=>menu.classList.toggle("open"));menu.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>menu.classList.remove("open")));}
 const links=[...document.querySelectorAll(".nav-link")],sections=[...document.querySelectorAll("main section[id]")];
 const active=()=>{let id="home";sections.forEach(s=>{if(scrollY>=s.offsetTop-180)id=s.id});links.forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+id));};addEventListener("scroll",active,{passive:true});active();
 document.querySelectorAll("[data-filter]").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll("[data-filter]").forEach(x=>x.classList.remove("active"));b.classList.add("active");const f=b.dataset.filter;document.querySelectorAll(".project-card").forEach(c=>c.style.display=f==="all"||(c.dataset.category||"").includes(f)?"":"none");}));
});