(function(){
var y=document.getElementById("y");if(y)y.textContent=new Date().getFullYear();
if(!document.getElementById("f"))return;
var WA="905301262882"; // WhatsApp numarası, örn: "905XXXXXXXXX" (başında + ve boşluk olmadan). Boşsa düğme görünmez.
document.getElementById("kv").addEventListener("click",function(e){e.preventDefault();var kb=document.getElementById("kbox");kb.hidden=!kb.hidden});
var R=["Saat aralığı seçin","09.00 – 12.00","12.00 – 17.00","17.00 – 21.00","Fark etmez (09.00 – 21.00)"];
["s1","s2","s3"].forEach(function(id){var el=document.getElementById(id);R.forEach(function(t,i){var o=document.createElement("option");o.value=i?t:"";o.textContent=t;el.appendChild(o)})});
var tm=new Date();tm.setDate(tm.getDate()+1);
var mn=tm.getFullYear()+"-"+String(tm.getMonth()+1).padStart(2,"0")+"-"+String(tm.getDate()).padStart(2,"0");
["d1","d2","d3"].forEach(function(id){document.getElementById(id).min=mn});
function fmt(v){var p=v.split("-"),d=new Date(+p[0],+p[1]-1,+p[2]);return d.toLocaleDateString("tr-TR",{day:"numeric",month:"long",year:"numeric",weekday:"long"})}
var msg="";
document.getElementById("f").addEventListener("submit",function(e){
  e.preventDefault();
  var g=function(i){return document.getElementById(i).value.trim()},err=document.getElementById("err");
  if(!g("ad")||!g("mail")){err.textContent="Lütfen adınızı ve e-posta adresinizi girin.";return}
  var sl=[];
  for(var i=1;i<=3;i++){var d=g("d"+i),t=g("s"+i);
    if(d||t){
      if(!d||!t){err.textContent=i+". seçenekte hem tarih hem saat aralığı seçmelisiniz.";return}
      var p=d.split("-");if(new Date(+p[0],+p[1]-1,+p[2]).getDay()===0){err.textContent="Pazar günü görüşme yapılmıyor. Lütfen Pazartesi – Cumartesi arasında bir gün seçin.";return}
      sl.push(i+") "+fmt(d)+", "+t)}}
  if(!sl.length){err.textContent="Lütfen en az bir gün ve saat aralığı seçin.";return}
  if(!document.getElementById("okudum").checked){err.textContent="Devam etmek için aydınlatma metnini okuduğunuzu belirten kutuyu işaretleyin.";return}
  err.textContent="";
  var tur=document.querySelector('input[name="tur"]:checked').value;
  msg="Merhaba, görüşme talebinde bulunmak istiyorum.\n\nAd soyad: "+g("ad")+"\nE-posta: "+g("mail")+"\nTelefon: "+(g("tel")||"-")+"\nGörüşme biçimi: "+tur+"\n\nMüsait olduğum gün ve saatler:\n"+sl.join("\n")+(g("mesaj")?"\n\nNot: "+g("mesaj"):"")+"\n\nAydınlatma metnini okudum ve anladım.";
  document.getElementById("prev").textContent=msg;
  if(WA){var w=document.getElementById("wabtn");w.href="https://wa.me/"+WA+"?text="+encodeURIComponent(msg);w.hidden=false}
  document.getElementById("mailbtn").href="mailto:psikologlaraguzel@gmail.com?subject="+encodeURIComponent("Görüşme talebi")+"&body="+encodeURIComponent(msg);
  document.getElementById("f").hidden=true;
  var dn=document.getElementById("done");dn.hidden=false;dn.focus();
});
document.getElementById("copybtn").addEventListener("click",function(){
  var c=document.getElementById("copied");
  try{navigator.clipboard.writeText(msg).then(function(){c.textContent="Metin kopyalandı. psikologlaraguzel@gmail.com adresine e-posta olarak gönderebilirsiniz."},function(){c.textContent="Kopyalanamadı. Yukarıdaki metni seçip kopyalayabilirsiniz."})}
  catch(x){c.textContent="Kopyalanamadı. Yukarıdaki metni seçip kopyalayabilirsiniz."}
});
})();
