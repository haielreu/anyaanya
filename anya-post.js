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

var HIGH=[
  {t:"random",img:"",e:"🚲",items:[
    {c:"linear-gradient(135deg,#0f2027,#2c5364)",e:"🌌",time:"40w"},
    {c:"linear-gradient(135deg,#434343,#000)",e:"🛣️",time:"40w"},
    {video:"story1.mp4",img:"",c:"linear-gradient(135deg,#f12711,#f5af19)",e:"🎬",time:"40w"}]},
  {t:"Trips",img:"",e:"⛰️",items:[{c:"linear-gradient(135deg,#56ab2f,#a8e063)",e:"⛰️",time:"12w"}]}
];
