(() => {
"use strict";
const projects = Array.isArray(window.JB_PROJECTS) ? window.JB_PROJECTS : [];
const categories = {
 education:{title:"Education",desc:"Learning platforms, educational resources and study projects.",icon:"fa-graduation-cap"},
 "online-tools":{title:"Online Tools",desc:"Useful browser-based tools and web applications.",icon:"fa-globe"},
 software:{title:"Software",desc:"Desktop applications and other software projects.",icon:"fa-laptop-code"}
};
const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const time = p => {const n=Date.parse(p.latestDate||"");return Number.isNaN(n)?0:n;};
const newest = a => [...a].sort((x,y)=>time(y)-time(x)||x.name.localeCompare(y.name));
const tags = a => (a||[]).slice(0,5).map(t=>`<span class="tag">${esc(t)}</span>`).join("");
const link = (url,label,cls,icon) => url
 ? `<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener noreferrer"><i class="${icon}"></i> ${label}</a>`
 : `<span class="${cls} no-link" aria-disabled="true"><i class="${icon}"></i> ${label}</span>`;
function image(p,featured=false){
 const cls=featured?"featured-image":"project-thumb", ico=esc(p.icon||"fa-cube");
 return p.image
 ? `<div class="${cls}"><img src="${esc(p.image)}" alt="${esc(p.name)} preview" loading="lazy" onerror="this.parentElement.innerHTML='<i class=&quot;fas ${ico}&quot;></i>'"></div>`
 : `<div class="${cls}"><i class="fas ${ico}"></i></div>`;
}
function card(p){return `<article class="project-card">${image(p)}<div class="project-body">
<div class="card-meta"><span class="pill">${esc(categories[p.category]?.title||"Project")}</span>${p.status?`<span class="pill status">${esc(p.status)}</span>`:""}</div>
<h3>${esc(p.name)}</h3><p>${esc(p.description)}</p>${p.technologies?.length?`<div class="tags">${tags(p.technologies)}</div>`:""}
<div class="card-actions">${link(p.demo,"Live Demo","primary-link","fas fa-arrow-up-right-from-square")}${link(p.github,"Repository","repo-link","fab fa-github")}</div></div></article>`;}

/* Featured carousel */
let featured=projects.filter(p=>p.featured), index=0;
function renderFeatured(){
 if(!featured.length){$("featured-section").hidden=true;return;}
 $("featured-section").hidden=false;index=(index+featured.length)%featured.length;
 const p=featured[index];
 $("featured-carousel").innerHTML=`<article class="featured-slide">${image(p,true)}<div class="featured-copy">
<span class="label"><i class="fas fa-star"></i> FEATURED PROJECT</span><h3>${esc(p.name)}</h3><p>${esc(p.description)}</p>
<div class="tags">${tags(p.technologies)}</div><div class="featured-actions">${link(p.demo,"Explore Project","primary-link","fas fa-arrow-up-right-from-square")}${link(p.github,"GitHub Repository","repo-link","fab fa-github")}</div></div></article>`;
 $("featured-dots").innerHTML=featured.map((_,i)=>`<button type="button" data-slide="${i}" class="${i===index?"active":""}" aria-label="Show featured slide ${i+1}"></button>`).join("");
 $("featured-controls").hidden=featured.length<2;$("featured-dots").hidden=featured.length<2;
}
$("featured-prev").addEventListener("click",()=>{index--;renderFeatured();});
$("featured-next").addEventListener("click",()=>{index++;renderFeatured();});
$("featured-dots").addEventListener("click",e=>{const b=e.target.closest("[data-slide]");if(b){index=Number(b.dataset.slide);renderFeatured();}});
renderFeatured();

/* Exactly three newest projects */
const latest=newest(projects).slice(0,3);
$("latest-grid").innerHTML=latest.map(card).join("");
if(!latest.length)$("latest-section").hidden=true;

/* Category shelves: three visible initially, expand/collapse whole category */
Object.entries(categories).forEach(([key,meta])=>{
 const items=projects.filter(p=>p.category===key&&p.categoryVisible!==false)
 .sort((a,b)=>(Number(a.categoryOrder)||9999)-(Number(b.categoryOrder)||9999)||a.name.localeCompare(b.name));
 if(!items.length)return;
 const panel=document.createElement("section");panel.className="category-panel";
 panel.innerHTML=`<button type="button" class="category-toggle" aria-expanded="true">
 <span class="category-icon"><i class="fas ${meta.icon}"></i></span><span class="category-name"><strong>${meta.title}</strong><small>${meta.desc}</small></span>
 <span class="category-count">${items.length} ${items.length===1?"project":"projects"}</span><i class="fas fa-chevron-down chevron"></i></button>
 <div class="category-content"><div class="project-grid">${items.slice(0,3).map(card).join("")}</div>
 ${items.length>3?`<div class="category-footer"><button class="show-more" type="button">Show all ${items.length} ${meta.title} projects</button></div>`:""}</div>`;
 const toggle=panel.querySelector(".category-toggle");
 toggle.addEventListener("click",()=>{const closed=panel.classList.toggle("collapsed");toggle.setAttribute("aria-expanded",String(!closed));});
 const more=panel.querySelector(".show-more");
 if(more)more.addEventListener("click",()=>{
 const expanded=more.dataset.expanded==="true";
 panel.querySelector(".project-grid").innerHTML=(expanded?items.slice(0,3):items).map(card).join("");
 more.dataset.expanded=String(!expanded);more.textContent=expanded?`Show all ${items.length} ${meta.title} projects`:"Show fewer projects";
 });
 $("category-sections").appendChild(panel);
});
if(!$("category-sections").children.length)$("project-categories").hidden=true;

/* All projects: every item, A-Z by default, searchable and sortable */
function drawAll(){
 const q=$("project-search").value.trim().toLowerCase();let list=projects.filter(p=>[p.name,p.description,p.category,...(p.technologies||[])].join(" ").toLowerCase().includes(q));
 switch($("project-sort").value){
 case "za":list.sort((a,b)=>b.name.localeCompare(a.name));break;
 case "newest":list=newest(list);break;
 case "oldest":list.sort((a,b)=>time(a)-time(b));break;
 default:list.sort((a,b)=>a.name.localeCompare(b.name));
 }
 $("all-project-grid").innerHTML=list.map(card).join("");
 $("all-project-count").textContent=`${list.length} ${list.length===1?"project":"projects"}`;
 $("empty-state").hidden=list.length>0;$("clear-search").hidden=!$("project-search").value;
}
$("project-search").addEventListener("input",drawAll);
$("project-sort").addEventListener("change",drawAll);
$("clear-search").addEventListener("click",()=>{$("project-search").value="";drawAll();$("project-search").focus();});
drawAll();
})();