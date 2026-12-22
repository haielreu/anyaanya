/* ----- AKUN YUDIS (tampil di beranda dan di profilnya) ----- */
var Y={user:"yudis.wav",name:"yudis",verified:false,bio:"Bio yudis di sini\nBaris kedua bio",followers:"1,024",following:"312",img:"yudis pfp.jpg"};
/* Postingan yudis (komentar otomatis nonaktif).
   Tambahan: video:"nama.mp4" (img = gambar sampul video), pin:true (disematkan), imgs:["a.jpg","b.jpg"] (slide).
   Postingan anya (POSTS) juga boleh pakai video:"clip.mp4". */
var YPOSTS=[
  {pin:true,img:"",e:"🚲",c:"linear-gradient(135deg,#232526,#414345)",cap:"Pinned: our first long ride.",likes:"2,480",time:"3 weeks ago"},
  {video:"video1.mp4",img:"",e:"🎬",c:"linear-gradient(135deg,#f12711,#f5af19)",cap:"Sunset ride.",likes:"1,320",time:"5 days ago"},
  {img:"",e:"🌉",c:"linear-gradient(135deg,#2c3e50,#4ca1af)",cap:"Night road.",likes:"980",time:"1 week ago"},
  {img:"",imgs:["","",""],e:"⛰️",c:"linear-gradient(135deg,#56ab2f,#a8e063)",cap:"Weekend trip.",likes:"1,764",time:"2 weeks ago"},
  {img:"",e:"🌅",c:"linear-gradient(135deg,#ff9966,#ff5e62)",cap:"Early start.",likes:"655",time:"1 month ago"}
];
/* Sorotan yudis. t=judul, img=sampul (boleh kosong), e=emoji sampul jika img kosong.
   items = isi cerita: {img:"foto.jpg",time:"40w"} atau {video:"cerita.mp4",img:"sampul.jpg",time:"40w"} */
var YHIGH=[
  {t:"Aory and I",img:"",e:"🚲",items:[
    {c:"linear-gradient(135deg,#0f2027,#2c5364)",e:"🌌",time:"40w"},
    {c:"linear-gradient(135deg,#434343,#000)",e:"🛣️",time:"40w"},
    {video:"story1.mp4",img:"",c:"linear-gradient(135deg,#f12711,#f5af19)",e:"🎬",time:"40w"}]},
  {t:"Trips",img:"",e:"⛰️",items:[{c:"linear-gradient(135deg,#56ab2f,#a8e063)",e:"⛰️",time:"12w"}]}
];

var YSTORY=[
  {img:"story-baru.jpg",time:"2h"},
  {video:"cerita.mp4",time:"1h"}
];
