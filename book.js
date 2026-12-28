const $=s=>document.querySelector(s),p=profile,key=document.body.dataset.page,nav={index:"Home",designs:"My Designs",contact:"Contact Me"},book=$(".book"),projects=p.projects.filter((_,i)=>i!==1);
document.title=nav[key]+" • "+p.name;
if($("nav"))$("nav").innerHTML=Object.entries(nav).map(([k,v])=>'<a href="'+k+'.html" '+(k==key?'aria-current="page"':'')+'>'+v+'</a>').join("");
const photo='<figure class="photo lift"><img src="'+p.photo+'" alt="Portrait of Sri Charan"><figcaption>FIG. 01</figcaption></figure>';
const nameArt='<div class="letters" aria-label="'+p.name+'">'+[...p.name].map((c,i)=>'<span aria-hidden="true" style="--i:'+i+'">'+(c==' '?'&nbsp;':c)+'</span>').join('')+'</div>';
function artwork(i){let [title,,,tool,img]=projects[i];return img?'<img class="art" src="'+img+'" alt="">':'<div class="art art'+i+'"><small>STUDIO　 /　 0'+(i+1)+'</small><b>'+title+'</b><i>'+['◉','≋','▥','◎','◒','◢'][i%6]+'</i></div>'}
function card(i){
if(i<2)return makeStack(i);

const [title,,,,image,url]=projects[i];
if(image&&!url)return '<a class="card lift brochure" href="'+image+'" target="_blank" rel="noopener"><img src="'+image+'" alt="'+title+'"><span>'+title+' ↗</span></a>';if(url)return '<a class="card lift post" href="'+url+'" aria-label="'+title+' — View on Instagram">'+(image?artwork(i):'<div class="art post-art"><small>SRI CHARAN　 /　 SOCIAL</small><b>'+title+'</b><iframe loading="lazy" tabindex="-1" aria-hidden="true" title="Instagram post preview" src="'+url+'embed/" scrolling="no"></iframe></div>')+'<span>View on Instagram ↗</span></a>';
return '<button class="card lift" data-project="'+i+'">'+artwork(i)+'<span>'+projects[i][0]+' ↗</span></button>'}
const end='<div class="end"><div class="hand">Design enquiries</div>'+nameArt+'<a class="ink" href="contact.html">Let’s talk ↗</a></div>';
const home=[
['<div class="intro"><div class="hand">Portfolio　 /　 Vol. 01</div><h1>'+p.name.split(' ').map((w,i)=>i?'<em>'+w+'</em>':w).join(' ')+'</h1><div class="role">'+p.role+'</div><p>'+p.intro+'</p><button class="ink" data-next>Selected work　↘</button></div>',
'<div class="collage"><div class="plate">PROFILE　 /　01 <i></i></div>' +photo+ '<div class="credit">Visual archive <span>35 MM</span></div></div>'],
['<h2>Selected <em>work.</em></h2>'+card(0),card(1)+'<a class="ink" href="designs.html">All my designs ↗</a>'],
['<div class="stamp-shadow"><figure class="arts-print"><img src="never-stop.png" alt="Never stop creating. An artist rests beside an easel."><figcaption>SC &nbsp; / &nbsp; 05</figcaption></figure></div>','<div class="hand">Design enquiries</div><h2>Let’s work<br><em>together.</em></h2><p>'+p.availability+'</p><a class="ink" href="contact.html">Contact me ↗</a>'] ];
let category="All";
function gallery(){let list=projects.map((x,i)=>i).filter(i=>category=="All"||projects[i][1]==category),filters='<div class="filters">'+['All',...new Set(projects.map(a=>a[1]))].map(c=>'<button aria-pressed="'+(c==category)+'" data-filter="'+c+'">'+c+'</button>').join('')+'</div>',pairs=[];
for(let i=0;i<list.length;i+=2)pairs.push([(i?'<div class="hand">'+category+' / '+(i/2+1)+'</div>':'<h1>My <em>Designs</em></h1>'+filters)+card(list[i]),list[i+1]!=null?card(list[i+1]):end]);return pairs}
const socials=Object.entries(p.socials).filter(([name])=>name!=="Instagram").map(([label,url])=>url?'<a href="'+url+'">'+label+' ↗</a>':'<span>'+label+'</span>').join('');
const contact=[['<h1>About <em>me.</em></h1>'+photo,'<h2>'+p.name+'</h2><div class="hand">'+p.role+'</div><p>'+p.bio+'</p><div class="facts">'+[p.location,p.experience,p.education,p.availability].map((x,i)=>'<div><strong>'+['City','Experience','Education','Availability'][i]+'</strong> '+x+'</div>').join('')+'</div><button class="ink" data-next>Contact me ↓</button>'],
['<h2>Design <em>tools.</em></h2><div class="tools">'+p.tools.map((t,i)=>'<span class="lift"><img src="logos/'+t.toLowerCase()+(t==='Canva'?'.ico':'.svg')+'" alt="">'+t+'</span>').join('')+'</div><div class="hand">Connect</div><div class="socials">'+socials+'</div><a href="mailto:'+p.email+'">'+p.email+'</a>',
'<form><span class="stamp">✈<br>POST</span><h2>Get in <em>touch.</em></h2><label>Name<input name="sender" autocomplete="name" required></label><label>Email<input name="address" autocomplete="email" type="email" required></label><label>Message<textarea name="message" rows="3" required></textarea></label><button class="ink">Open email draft ↗</button><small>Opens your email app. Review before sending.</small></form>']];
let pairs,active=0,wide=matchMedia('(min-width: 801px) and (min-height: 560px)'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
function render(){pairs=key=='index'?home:key=='designs'?gallery():contact;
book.innerHTML=pairs.map((pair,i)=>'<section aria-label="Spread '+(i+1)+'">'+pair.map((v,j)=>'<div class="leaf '+(j?'right':'left')+'"><div class="content">'+v+'</div><small class="folio">0'+(2*i+j+1)+'</small></div>').join('')+'</section>').join('')+'<button class="bookmark" aria-label="Turn to next spread" title="Turn to next spread">↘</button><div class="rings">'+('<i></i>'.repeat(10))+'</div>';
layout()}
function layout(){$('main').style.height=wide.matches?100+(pairs.length-1)*110+'vh':'auto';update()}
function go(i){if(key==='index'&&i>=pairs.length){$('footer').scrollIntoView({behavior:reduce.matches?'instant':'smooth'});return}i=Math.min(pairs.length-1,Math.max(0,i));scrollTo({top:wide.matches?i*innerHeight*1.1:book.children[i].offsetTop+book.getBoundingClientRect().top+scrollY-82,behavior:reduce.matches?'instant':'smooth'})}
function update(){let progress=Math.max(0,Math.min(pairs.length-1,scrollY/(innerHeight*1.1)));active=wide.matches?Math.round(progress):Array.from(book.querySelectorAll('section')).filter(x=>x.getBoundingClientRect().top<innerHeight*.55).length-1;active=Math.max(0,active);
book.querySelectorAll('section').forEach((s,i)=>{let diff=progress-i,turn=wide.matches&&!reduce.matches?Math.min(1,Math.max(0,(Math.abs(diff)-.16)/.68)):0;
s.inert=wide.matches&&i!==active;s.classList.toggle('show',wide.matches?i===active:s.getBoundingClientRect().top<innerHeight*.89);
s.style.visibility=wide.matches&&(reduce.matches?i!==active:Math.abs(diff)>=.84)?'hidden':'visible';
[...s.children].forEach((leaf,j)=>{let flipping=(j===1?diff>0:diff<0),angle=flipping?Math.min(180,turn*180)*(j?-1:1):0;leaf.style.transform='rotateY('+angle+'deg)';leaf.style.zIndex=flipping?'4':'1';leaf.style.setProperty('--dim',flipping?Math.sin(turn*Math.PI)*.25:0)})});
const tag=book.querySelector('.bookmark');
const last=active===pairs.length-1;
const label=last?'Return to first spread':'Turn to next spread';
if(tag.title!==label){
 tag.title=label;
 tag.setAttribute('aria-label',label);
 tag.textContent=last?'↖':'↘';
}
tag.hidden=pairs.length<2;
let phase=progress%1;
if(!wide.matches){
 const current=book.children[active],next=book.children[active+1];
 phase=last?0:Math.min(1,Math.max(0,(82-current.getBoundingClientRect().top)/(next.offsetTop-current.offsetTop||1)));
 tag.style.top=current.offsetTop+'px';
}else tag.style.top='';
// Lift with the paper, then swing back as the new spread settles.
const turn=reduce.matches?0:Math.max(0,Math.min(1,(phase-.16)/.68));
const lift=turn===1?0:Math.sin(Math.PI*turn);
tag.style.rotate=(lift*(9+14*Math.cos(Math.PI*turn)))+'deg';
tag.style.translate=(-42*lift)+'% '+(-15*lift)+'%';
tag.style.scale='1 '+(1+.16*lift);
$('#counter').textContent=(active==pairs.length-1?(key==='index'?'Scroll for socials':'End of chapter'):'Scroll to turn')+'　0'+(active+1)+' / 0'+pairs.length;$('#prev').disabled=!active;$('#next').disabled=key!='index'&&active===pairs.length-1}
$('#prev').onclick=()=>go(active-1);$('#next').onclick=()=>go(active+1);
const dlg=$('dialog');$('.x').onclick=()=>dlg.close();
document.addEventListener('click',e=>{let b=e.target.closest('button');if(!b)return;if(b.classList.contains('bookmark'))go(active===pairs.length-1?0:active+1);if(b.hasAttribute('data-next'))go(active+1);
if(b.dataset.filter){category=b.dataset.filter;scrollTo(0,0);render();$('.filters [aria-pressed=true]').focus({preventScroll:true})}
if(b.dataset.project!=null){let i=+b.dataset.project,[title,c,desc,t]=projects[i];$('article').innerHTML=artwork(i)+'<h2>'+title+'</h2><small>'+c+'　 /　 '+t+'</small><p>'+desc+'</p>';dlg.showModal()}});
document.addEventListener('submit',e=>{e.preventDefault();let f=new FormData(e.target);location.href='mailto:'+p.email+'?subject='+encodeURIComponent('Portfolio inquiry from '+f.get('sender'))+'&body='+encodeURIComponent(f.get('message')+'\n\n'+f.get('sender')+'\n'+f.get('address'))});
addEventListener('keydown',e=>{if(dlg.open||e.target.matches('input,textarea'))return;if(['ArrowRight','ArrowLeft'].includes(e.key))go(active+(e.key=='ArrowRight'?1:-1))});
addEventListener('scroll',update,{passive:true});addEventListener('resize',layout);reduce.onchange=update;render();

function makeStack(project){
 const slides=project===0?p.carousel:p.rightSlides;
 return '<div class="deck" data-pinned="0">'+slides.map((img,i)=>{
 const pos=i-(slides.length-1)/2;
 return '<a class="post card" data-index="'+i+'" style="--shift:'+pos*18+'%;--angle:'+pos*8+'deg;--drop:'+Math.abs(pos)*4+'%;--layer:'+(slides.length-i)+'" href="'+projects[project][5]+(i?'?img_index='+(i+1):'')+'" aria-label="Slide '+(i+1)+' on Instagram"><img class="art" src="'+img+'" alt=""><span>Instagram ↗</span><b>0'+(i+1)+'</b></a>'
 }).join('')+'<button class="swap" aria-label="Next slide">1 / '+slides.length+' ⇄</button></div>'
}
function selectSlide(deck,index,pin){
 if(pin)deck.dataset.pinned=index;
 deck.querySelectorAll('.post').forEach((a,i)=>a.classList.toggle('front',i===index));
 deck.querySelector('.swap').textContent=(index+1)+' / '+deck.querySelectorAll('.post').length+' ⇄';
}
function previewCard(link){
 const deck=link.closest('.deck');
 selectSlide(deck,+link.dataset.index,false);
 deck.onpointerleave=deck.onpointercancel=()=>selectSlide(deck,+deck.dataset.pinned,false);
}
document.addEventListener('pointerover',e=>{
 const link=e.target.closest('.deck .post');if(link&&e.pointerType==='mouse')previewCard(link)
});
document.addEventListener('focusin',e=>{
 if(e.target.matches('.deck .post:focus-visible'))previewCard(e.target)
});
document.addEventListener('click',e=>{
 const deck=e.target.closest('.deck');if(!deck)return;
 const link=e.target.closest('.post');
 if(link&&e.pointerType!=='mouse'&&e.detail&&deck.dataset.pinned!==link.dataset.index){
 e.preventDefault();selectSlide(deck,+link.dataset.index,true)
 }
 if(e.target.closest('.swap'))selectSlide(deck,(+deck.dataset.pinned+1)%deck.querySelectorAll('.post').length,true);
});






