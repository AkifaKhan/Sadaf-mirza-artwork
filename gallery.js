const $=s=>document.querySelector(s),modal=$('dialog')
function enquire(a,w){
 let message="Assalamu alaikum Sadaf, I'd like to enquire about "+(w?w[1]+" (SM-"+String(w[0]+1).padStart(2,'0')+"). Is it available, and what are its dimensions and price?":"your artwork.")
 a.href="https://wa.me/923468353484?text="+encodeURIComponent(message)
 a.target="_blank";a.rel="noopener"
 a.innerHTML='<svg width="20" height="20"><use href="#wa"/></svg>Enquire on WhatsApp'
}
document.querySelectorAll('.contact').forEach(a=>enquire(a))
function show(w){
 $('dialog img').src='art/'+w[0]+'.jpg';$('dialog img').alt=w[1]
 $('dialog h3').textContent=w[1]
 enquire($('dialog .contact'),w)
 $('#video').hidden=!w[3];$('#video').href=w[3]
 modal.showModal()
}
$('#close').onclick=()=>modal.close()
let current=0
$('#featured').onclick=()=>show(works[current])
document.querySelectorAll('.controls button').forEach((b,i)=>b.onclick=()=>{
 current=(current+(i?1:2))%3
 const img=$('#featured img'),w=works[current]
 img.src='art/'+w[0]+'.jpg';img.alt=w[1];img.className='slide'+current
 $('#count').textContent='0'+(current+1)+' / 03'
})
for(const category of ['All Works','Sulus','Kufic','Textured Art','Asma ul Husna']){
 const b=document.createElement('button')
 b.textContent=category==='Sulus'?'Sulus · Modern Arabic Calligraphy':category
 $('#filters').append(b)
 b.onclick=()=>{
 document.querySelectorAll('#filters button').forEach(x=>x.setAttribute('aria-pressed',x===b))
 $('#grid').replaceChildren()
 for(const w of works.filter(w=>category==='All Works'||category===w[2])){
 const card=document.createElement('article')
 card.innerHTML='<button><img loading="lazy"><h3></h3></button><div><span></span><a></a></div>'
 card.querySelector('img').src='art/'+w[0]+'.jpg';card.querySelector('img').alt=w[1]
 card.querySelector('h3').textContent=w[1]+' ↗'
 card.querySelector('span').textContent=w[2]
 card.querySelector('button').onclick=()=>show(w)
 enquire(card.querySelector('a'),w)
 $('#grid').append(card)
 }
 }
}
$('#filters button').click()
