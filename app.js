(function(){
var S=window.SCHOOLS||[];
var DL=[
 {d:"2026-12-10T10:15:00-05:00",t:"Dec 10, 2026 · 10:15–11:15 a.m.",w:"Virginia Shuman Young Montessori tour"},
 {d:"2027-01-08T23:59:00-05:00",t:"Jan 8, 2027",w:"Shorashim early-bird registration ($515) ends; $565 from Jan 9"},
 {d:"2027-01-13T18:30:00-05:00",t:"Jan 13, 2027 · 6:30 p.m.",w:"BCPS Welcome to Kindergarten webinar"},
 {d:"2027-01-15T23:59:00-05:00",t:"Jan 15, 2027",w:"BCPS School Choice closes in Focus (Reassignment, Magnet, Nova)",hot:1},
 {d:"2027-02-01T08:00:00-05:00",t:"Feb 1, 2027",w:"Step Up for Students opens – apply that day",hot:1},
 {d:"2027-01-08T08:00:00-05:00",t:"Expected Jan–Mar 2027",w:"Imagine Plantation lottery window (last year Jan 8 – Mar 6; not yet posted)",est:1,fixed:1},
 {d:"2027-01-23T23:59:00-05:00",t:"Expected late Jan 2027",w:"Beth Emet early-registration discount (last year Jan 23; not yet posted)",est:1}
];
function days(a,b){return Math.ceil((a-b)/86400000)}
function renderDL(){
 var now=new Date(),g=document.getElementById("dl-grid"),h="";
 DL.slice().sort(function(x,y){return new Date(x.d)-new Date(y.d)}).forEach(function(x){
  var dt=new Date(x.d);
  if(dt<now && !x.fixed) return;
  var n=days(dt,now),left=n<=0?"Today":(n===1?"Tomorrow":n+" days");
  if(x.fixed && dt<now){left="Watch weekly"}
  var cls="dl"+(x.est?" est":"")+((n<=14&&!x.est)?" soon":"");
  h+='<div class="'+cls+'"><div class="when">'+x.t+'</div><div class="left">'+left+'</div><div class="what">'+x.w+'</div></div>';
 });
 h+='<div class="dl"><div class="when">Open now</div><div class="left">Act now</div><div class="what">Brauser Maimonides kindergarten waitpool form (free); Shorashim applications; rolling applications at the private schools</div></div>';
 g.innerHTML=h;
}
var state={f:"all",q:"",s:"dist"};
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function tags(r){
 var t=[];
 t.push(r.cat.indexOf("public")>-1?'<span class="tag t-public">Public</span>':'');
 if(r.cat.indexOf("charter")>-1)t.push('<span class="tag t-charter">Charter</span>');
 if(r.cat.indexOf("private")>-1)t.push('<span class="tag t-private">Private</span>');
 if(r.cat.indexOf("jewish")>-1)t.push('<span class="tag t-jewish">Jewish</span>');
 if(r.cat.indexOf("montessori")>-1)t.push('<span class="tag t-montessori">Montessori</span>');
 if(r.interest)t.push('<span class="tag t-fam">'+esc(r.interest)+'</span>');
 return '<div class="tags">'+t.join("")+'</div>';
}
function card(r){
 var priv=r.type.indexOf("Private")===0;
 return '<article class="card">'+tags(r)+'<h3>'+esc(r.school)+'</h3><p class="muted small" style="margin:0">'+esc(r.type)+'</p>'+
 '<dl class="kv"><dt>Distance</dt><dd>'+esc(r.dist_text)+' from Plantation area</dd>'+
 '<dt>State grade</dt><dd>'+esc(r.grade)+'</dd>'+
 '<dt>Montessori</dt><dd>'+esc(r.montessori)+'</dd>'+
 '<dt>Jewish</dt><dd>'+esc(r.jewish)+'</dd>'+
 '<dt>Tuition</dt><dd>'+esc(r.tuition)+'</dd>'+
 (priv?'<dt>Net after Step Up</dt><dd>'+esc(r.net)+'</dd>':'')+
 '<dt>Step Up</dt><dd>'+esc(r.stepup)+'</dd>'+
 '<dt>How to apply</dt><dd>'+esc(r.apply)+'</dd>'+
 '<dt>Deadlines</dt><dd>'+esc(r.deadlines)+'</dd></dl>'+
 '<p class="note">'+esc(r.notes)+'</p><a class="go" href="'+esc(r.url)+'" target="_blank" rel="noopener">School website →</a></article>';
}
function render(){
 var q=state.q.toLowerCase();
 var rows=S.filter(function(r){
  if(state.f!=="all" && r.cat.indexOf(state.f)<0) return false;
  if(q && (r.school+" "+r.type+" "+r.notes).toLowerCase().indexOf(q)<0) return false;
  return true;
 });
 rows.sort(function(a,b){
  if(state.s==="name") return a.school.localeCompare(b.school);
  if(state.s==="net"){var x=a.net_num==null?(a.type.indexOf("Private")===0?1e9:-1):a.net_num,y=b.net_num==null?(b.type.indexOf("Private")===0?1e9:-1):b.net_num;return x-y}
  return a.dist-b.dist;
 });
 document.getElementById("cards").innerHTML=rows.map(card).join("")||'<p class="muted">No matches.</p>';
 document.getElementById("count").textContent=rows.length+" of "+S.length+" options";
}
document.querySelectorAll(".chip").forEach(function(b){b.addEventListener("click",function(){
 document.querySelectorAll(".chip").forEach(function(c){c.classList.remove("active")});
 b.classList.add("active");state.f=b.dataset.f;render();});});
document.getElementById("q").addEventListener("input",function(e){state.q=e.target.value;render()});
document.getElementById("sort").addEventListener("change",function(e){state.s=e.target.value;render()});
renderDL();render();
})();
