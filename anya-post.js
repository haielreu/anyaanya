/* Format komentar:
   ["username","isi komentar","waktu","jumlah suka",[balasan],disukaiPemilik,"fotoAvatar"]
   Yang boleh dikosongkan di belakang: balasan, disukaiPemilik, fotoAvatar. Balasan memakai format yang sama. */
var POSTS=[ // urutan: yang paling baru di atas
  {img:"",e:"🌆",c:"linear-gradient(135deg,#667eea,#764ba2)",cap:"Evening in this city.",likes:"1,208",time:"2 days ago",
   cm:[["bestie","So good!","1d","3",[["0_3any4w","Thanks 😆","1d","1"]],true],["college_friend","When are we going there again?","1d","1"]]},
  {img:"",e:"☕",c:"linear-gradient(135deg,#c79081,#dfa579)",cap:"Coffee first, sanity later.",likes:"864",time:"4 days ago",
   cm:[["bestie","Coffee again 😂","3d","2"]]},
  {img:"",e:"🌙",c:"linear-gradient(135deg,#0f2027,#2c5364)",cap:"Can't sleep.",likes:"2,031",time:"1 week ago",cm:[]},
  {img:"",e:"🎧",c:"linear-gradient(135deg,#ff9a9e,#fad0c4)",cap:"This song again.",likes:"540",time:"1 week ago",
   cm:[["college_friend","Send me the playlist","6d","1"]]},
  {img:"",e:"🌿",c:"linear-gradient(135deg,#11998e,#38ef7d)",cap:"Morning walk.",likes:"976",time:"2 weeks ago",cm:[]},
  {img:"",e:"📚",c:"linear-gradient(135deg,#f6d365,#fda085)",cap:"So much homework.",likes:"423",time:"2 weeks ago",cm:[]},
  {img:"",e:"🌧️",c:"linear-gradient(135deg,#4b6cb7,#182848)",cap:"Rain again.",likes:"1,502",time:"3 weeks ago",cm:[]},
  {img:"",e:"🍜",c:"linear-gradient(135deg,#fc4a1a,#f7b733)",cap:"Dinner.",likes:"715",time:"3 weeks ago",cm:[]},
  {img:"",imgs:["foto1.jpg","foto2.jpg","foto3.jpg"],e:"🌆",c:"linear-gradient(135deg,#667eea,#764ba2)",cap:"Evening in this city.",likes:"3,320",time:"1 month ago",cm:[]}
];

/* ===== SOROTAN DI PROFIL ANYA (tempel tepat di atas baris draw(); paling bawah, setelah kode sebelumnya) =====
   Datanya (var HIGH=[...]) taruh di bagian atas index.html, di atas tulisan SELESAI EDIT, atau di file data.
   JANGAN di style.css, karena CSS tidak menjalankan JavaScript. */
function HL(){return (SV&&SV.m)?(typeof HIGH!=="undefined"?HIGH:[]):YHIGH}
function openStory(h,m){closeStory();SV={h:h,i:0,t:0,m:m};drawStory()}
function storyGo(d){var i=SV.i+d;if(i>=HL()[SV.h].items.length)return closeStory();SV.i=Math.max(0,i);drawStory()}
function drawStory(){
  clearTimeout(SV.t);
  var H=HL()[SV.h],it=H.items[SV.i],el=document.getElementById("sv");
  if(!el){
    el=document.createElement("div");el.id="sv";document.body.appendChild(el);
    el.addEventListener("click",function(ev){
      var t=ev.target;
      if(t.closest(".sx"))return closeStory();
      var hb=t.closest(".shr");if(hb)return hb.querySelector(".ico").classList.toggle("red");
      if(t.closest(".sf")||t.closest(".sh2"))return;
      var r=el.querySelector(".sm").getBoundingClientRect();
      storyGo(ev.clientX<r.left+r.width*0.33?-1:1);
    });
  }
  var bars='';H.items.forEach(function(_,k){bars+='<i><b class="'+(k<SV.i?'f':k===SV.i?'a':'')+'"></b></i>'});
  var m=it.video?'<video src="'+esc(it.video)+'" '+(it.img?'poster="'+esc(it.img)+'" ':'')+'autoplay playsinline></video>':(it.img?'<div class="si" style="'+bgi(it.img)+'"></div>':'<div class="si" style="background:'+(it.c||hue(H.t))+'">'+(it.e||'')+'</div>');
  el.innerHTML='<div class="svw"><div class="sm">'+m+'<div class="bars">'+bars+'</div><div class="sh2">'+av({n:H.t,img:H.img},"xs")+'<b>'+esc(H.t)+'</b><span>'+esc(it.time||"")+'</span><span class="sp"></span>'+ic("dots")+'<button class="sx" aria-label="Close">'+ic("x")+'</button></div></div>'
   +'<div class="sf"><div class="sg">Send message</div><button class="shr" aria-label="Like">'+ic("heart")+'</button>'+ic("send")+'</div></div>';
  var v=el.querySelector("video"),b=el.querySelector(".bars .a");
  if(v){v.onended=function(){storyGo(1)};v.onloadedmetadata=function(){b.style.animationDuration=v.duration+"s"};var pr=v.play();if(pr&&pr.catch)pr.catch(function(){})}
  else SV.t=setTimeout(function(){storyGo(1)},5000);
}
function me(){
  var th=U.threads,HG=(typeof HIGH!=="undefined")?HIGH:[];
  var h=bar(ic("gear")+'<span class="ctr ttl2">'+esc(U.user)+(U.verified?VER:'')+ic("chev")+'</span><span class="ico"><svg viewBox="0 0 24 24">'+P.at+'</svg>'+(th?'<span class="badge">'+esc(th)+'</span>':'')+'</span>');
  h+='<div class="ph2"><div class="avw'+(U.note?' n':'')+'">'+(U.note?'<div class="notebub">'+esc(U.note)+'</div>':'')+av(U,"xl")+'</div>'
   +'<div class="rt"><div class="uname">'+esc(U.user)+'</div><div class="stats2"><div><b>'+POSTS.length+'</b><span>posts</span></div><div><b>'+esc(U.followers)+'</b><span>followers</span></div><div><b>'+esc(U.following)+'</b><span>following</span></div></div></div></div>';
  h+='<div class="info"><p class="nm">'+esc(U.name)+(U.pronouns?'<span class="pr">'+esc(U.pronouns)+'</span>':'')+'</p><p>'+esc(U.bio)+'</p></div>';
  h+='<div class="btns"><div>Edit profile</div><div>View archive</div></div>';
  if(U.insight)h+='<div class="info"><p>'+esc(U.insight)+'</p></div>';
  if(HG.length){h+='<div class="hl2">';HG.forEach(function(x,j){h+='<button class="hlm" data-h="'+j+'"><div class="hc2"><div style="'+(x.img?bgi(x.img):'')+'">'+(x.img?'':(x.e||''))+'</div></div><span>'+esc(x.t)+'</span></button>'});h+='</div>'}
  h+='<div class="tabs"><span class="on">'+ic("grid")+'</span><span>'+ic("save")+'</span><span>'+ic("repost")+'</span><span>'+ic("tag")+'</span></div><div class="grid">';
  POSTS.forEach(function(p,i){h+='<button class="cell" data-i="'+i+'" aria-label="Open post '+(i+1)+'">'+pic(p,"photo")+'</button>'});
  return h+'</div>';
}
if(!app._d5){
  app._d5=1;
  app.addEventListener("click",function(ev){var e=ev.target.closest(".hlm");if(e)openStory(+e.dataset.h,true)});
}
