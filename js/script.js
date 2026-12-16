(function(){
var IMG={"micelar": "img/micelar.webp", "olhos": "img/olhos.webp", "esf": "img/esf.webp", "gel": "img/gel.webp", "hidr": "img/hidr.webp", "niacin": "img/niacin.webp", "vitc": "img/vitc.webp", "hialu": "img/hialu.webp", "prot": "img/prot.webp", "noturno": "img/noturno.webp", "kitn": "img/kitn.webp", "kitr": "img/kitr.webp", "masc": "img/masc.webp"};
document.querySelectorAll('img[data-k]').forEach(function(i){i.src=IMG[i.dataset.k]});
var lw=document.getElementById('lw'),im=lw.querySelector('img');
lw.style.setProperty('--logo','url("'+im.src+'")');
function $(i){return document.getElementById(i)}
var home=$('home'),V={produtos:'catalogo',face:'face',perfil:'perfil',carrinho:'carrinho'},vids=['catalogo','face','perfil','carrinho'];
var navs={produtos:$('navprod'),face:$('navface'),perfil:$('navperfil'),carrinho:$('navcart')};
function route(){
  var h=location.hash.slice(1),v=V[h];
  home.hidden=!!v;
  vids.forEach(function(id){$(id).hidden=!(v&&id===v)});
  Object.keys(navs).forEach(function(k){if(k===h)navs[k].setAttribute('aria-current','page');else navs[k].removeAttribute('aria-current')});
  var el=(!v&&h)?$(h):null;
  if(el){el.scrollIntoView()}else{window.scrollTo(0,0)}
}
window.addEventListener('hashchange',route);route();
var tt;function toast(m){var e=$('toast');e.textContent=m;e.classList.add('show');clearTimeout(tt);tt=setTimeout(function(){e.classList.remove('show')},2400)}
/* filtros */
var chips=document.querySelectorAll('.chip'),cards=document.querySelectorAll('.card');
chips.forEach(function(c){c.addEventListener('click',function(){
  chips.forEach(function(x){x.setAttribute('aria-pressed',x===c?'true':'false')});
  var f=c.dataset.f;cards.forEach(function(k){k.hidden=!(f==='todos'||k.dataset.cat===f)});
})});
/* tabs rotina */
var tabs=document.querySelectorAll('.tab');
tabs.forEach(function(b){b.addEventListener('click',function(){
  tabs.forEach(function(x){var on=x===b;x.setAttribute('aria-selected',on?'true':'false');$(x.getAttribute('aria-controls')).hidden=!on});
})});
/* carrinho */
function ld(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v||d}catch(e){return d}}
function sv(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var cart=ld('fdp_cart',[]);if(!Array.isArray(cart))cart=[];
function n(){return cart.reduce(function(s,i){return s+(i.q||0)},0)}
function thumb(it){
  if(it.k&&IMG[it.k])return '<img src="'+IMG[it.k]+'" alt="">';
  if(/^#p-\w+$/.test(it.u||''))return '<svg viewBox="0 0 120 150" aria-hidden="true"><use href="'+it.u+'"/></svg>';
  return '';
}
function render(){
  var c=n(),b=$('badge');
  b.textContent=c;b.hidden=!c;
  $('navcart').setAttribute('aria-label','Carrinho, '+(c?c+(c===1?' item':' itens'):'vazio'));
  $('cartempty').hidden=c>0;$('cartfull').hidden=!c;
  $('cartcount').textContent=c+(c===1?' item no carrinho':' itens no carrinho');
  $('cartlist').innerHTML=cart.map(function(it,i){
    return '<li><div class="cthumb">'+thumb(it)+'</div><div><div class="cname">'+esc(it.name)+'</div><button type="button" class="crm" data-a="rm" data-i="'+i+'">Remover</button></div><div class="qty"><button type="button" data-a="m" data-i="'+i+'" aria-label="Diminuir quantidade">−</button><span aria-live="polite">'+it.q+'</span><button type="button" data-a="p" data-i="'+i+'" aria-label="Aumentar quantidade">+</button></div></li>';
  }).join('');
}
$('cartlist').addEventListener('click',function(e){
  var t=e.target.closest('button[data-a]');if(!t)return;
  var i=+t.dataset.i,it=cart[i];if(!it)return;
  if(t.dataset.a==='p')it.q++;
  else if(t.dataset.a==='m'){it.q--;if(it.q<1)cart.splice(i,1)}
  else cart.splice(i,1);
  sv('fdp_cart',cart);render();
});
document.querySelectorAll('.add').forEach(function(btn){btn.addEventListener('click',function(){
  var card=btn.closest('.card'),name=btn.dataset.p,im=card.querySelector('img[data-k]'),u=card.querySelector('use');
  var f=cart.filter(function(x){return x.name===name})[0];
  if(f)f.q++;else cart.push({name:name,q:1,k:im?im.dataset.k:'',u:u?u.getAttribute('href'):''});
  sv('fdp_cart',cart);render();toast(name+' foi para o carrinho');
})});
$('checkout').addEventListener('click',function(){
  $('m').value='Olá! Gostaria de pedir:\n'+cart.map(function(i){return i.q+'x '+i.name}).join('\n');
  location.hash='contato';
});
render();
/* perfil */
var DEF={n:'',e:'',t:'',s:'',t1:true,t2:false,t3:false};
function fill(p){
  $('pn').value=p.n;$('pe').value=p.e;$('pt').value=p.t;$('ps').value=p.s;
  $('t1').checked=!!p.t1;$('t2').checked=!!p.t2;$('t3').checked=!!p.t3;
  $('ptitle').textContent=p.n?('Olá, '+p.n.split(' ')[0]):'Meu perfil';
}
var prof=ld('fdp_profile',DEF);fill(Object.assign({},DEF,prof));
$('pf').addEventListener('submit',function(ev){
  ev.preventDefault();
  var p={n:$('pn').value.trim(),e:$('pe').value.trim(),t:$('pt').value.trim(),s:$('ps').value,t1:$('t1').checked,t2:$('t2').checked,t3:$('t3').checked};
  sv('fdp_profile',p);fill(p);toast('Alterações salvas');
});
$('preset').addEventListener('click',function(){sv('fdp_profile',DEF);fill(DEF);toast('Configurações padrão restauradas')});
/* contato */
$('f').addEventListener('submit',function(ev){
  ev.preventDefault();this.style.display='none';$('ok').style.display='block';
});
/* ===== aba Face ===== */
var ING={
niacinamida:['osme','Vitamina B3 que ajuda a controlar a oleosidade, uniformizar o tom e fortalecer a barreira.'],
salicilico:['om','Ácido que entra no poro e ajuda a soltar cravos e reduzir o brilho.'],
vitc:['osm','Antioxidante que ilumina, uniformiza o tom e protege dos danos do dia a dia.'],
hialuronico:['osme','Atrai e retém água na pele, deixando-a hidratada e com aspecto mais preenchido.'],
ceramidas:['sme','Lipídios naturais da pele que reforçam a barreira e evitam a perda de água.'],
pantenol:['sme','Pró-vitamina B5 que acalma, hidrata e ajuda na recuperação da pele.'],
cafeina:['osm','Estimula a microcirculação e ajuda a reduzir o aspecto de inchaço ao redor dos olhos.'],
enzimas:['oms','Esfoliação suave com enzimas de fruta: renova a textura sem atrito.'],
zinco:['om','Ajuda a equilibrar o sebo e acalma a pele com tendência a acne.'],
glicerina:['osme','Umectante clássico: puxa água para a pele e deixa a textura macia.'],
azelaico:['omse','Reduz vermelhidão e manchas e ajuda na acne; costuma ser bem tolerado.'],
ferulico:['osm','Antioxidante que potencializa a vitamina C e a ação do protetor solar.'],
filtros:['osme','Filtros solares (FPS 50): a base de toda rotina, protegem de UVA e UVB, que mancham e envelhecem.'],
karite:['se','Manteiga vegetal nutritiva que conforta áreas muito secas.'],
peptideos:['osm','Peptídeos e colágeno hidrolisado ajudam a manter a pele com aspecto firme e uniforme.'],
alantoina:['se','Acalma a irritação e suaviza a pele reativa.'],
vite:['sme','Antioxidante que protege e ajuda a manter a pele macia.']
};
var NM={ING:{niacinamida:'Niacinamida',salicilico:'Ácido salicílico',vitc:'Vitamina C',hialuronico:'Ácido hialurônico',ceramidas:'Ceramidas',pantenol:'Pantenol',cafeina:'Cafeína',enzimas:'Enzimas de fruta',zinco:'Zinco PCA',glicerina:'Glicerina',azelaico:'Ácido azelaico',ferulico:'Ácido ferúlico',filtros:'Filtro solar FPS 50',karite:'Manteiga de karité',peptideos:'Peptídeos',alantoina:'Alantoína',vite:'Vitamina E'}};
var PR={gel:['Gel de limpeza suave','gel'],micelar:['Água micelar','micelar'],esf:['Esfoliante de enzimas','esf'],vitc:['Sérum de vitamina C','vitc'],hialu:['Sérum de ácido hialurônico','hialu'],niacin:['Sérum de niacinamida','niacin'],olhos:['Creme para os olhos','olhos'],hidr:['Hidratante facial','hidr'],noturno:['Creme noturno reparador','noturno'],prot:['Protetor solar facial FPS 50','prot'],lab:['Protetor labial com cor','','#p-tube']};
/* Conteúdo das zonas — edite os textos aqui.
   h = intensidade de queixas [oleosa, seca, mista, sensível] (0 a 1) · cr = atenção diária na rotina
   tp = dica por tipo de pele [oleosa, seca, mista, sensível] · r = [manhã, noite] */
var ZN={
testa:{n:'Testa',d:'Zona com muitas glândulas sebáceas e muito exposta ao sol.',h:[.9,.3,.8,.4],cr:.6,
pb:[{n:'Oleosidade e brilho',f:3,t:'om',d:'A testa brilha cedo e a maquiagem escorrega.',m:['Muitas glândulas sebáceas na zona T','Calor, umidade e estresse aumentam o sebo']},{n:'Cravos e espinhas',f:3,t:'om',d:'Pontinhos escuros e espinhas, principalmente perto do cabelo.',m:['Poros entupidos por sebo e células mortas','Pomadas, óleos de cabelo e suor de bonés']},{n:'Manchas e queimadura de sol',f:2,t:'osme',d:'Tom irregular e pele avermelhada depois do sol.',m:['A testa é uma das áreas mais expostas','Pouco protetor ou sem reaplicar']}],
f:['Passar protetor solar todos os dias','Limpar bem a linha do cabelo'],e:['Espremer cravos','Deixar pomadas e óleos de cabelo encostarem na testa'],
i:['niacinamida','salicilico','vitc','hialuronico','pantenol'],
r:['Limpe, aplique o sérum e finalize com protetor, inclusive na linha do cabelo.','Faça dupla limpeza para remover protetor e resíduos capilares.'],
p:['gel','niacin','prot'],tp:['Prefira géis e fluidos leves; limpe bem a linha do cabelo.','Hidrate em camadas e evite sabonetes que repuxam.','Controle o brilho só na testa e mantenha o resto hidratado.','Teste produtos novos em pouca área e evite ácidos fortes aqui.']},
glabela:{n:'Entre as sobrancelhas',d:'Região de expressão marcada, que também pode ficar oleosa e descamar.',h:[.5,.5,.5,.6],cr:.4,
pb:[{n:'Linhas de expressão',f:3,t:'osme',d:'Vincos entre as sobrancelhas, mais marcados ao franzir.',m:['Movimento repetido de franzir a testa','Sol e perda de colágeno ao longo dos anos']},{n:'Descamação e vermelhidão',f:2,t:'sme',d:'Pele que descama ou fica vermelha no vão entre as sobrancelhas.',m:['Ressecamento ou excesso de oleosidade','Dermatite seborreica, que pede avaliação médica']},{n:'Oleosidade',f:2,t:'om',d:'Brilho e poros visíveis na parte central da testa.',m:['Região da zona T, rica em sebo','Hormônios e estresse']}],
f:['Hidratar e proteger do sol todos os dias','Lavar com água morna, não quente'],e:['Esfregar ou esfoliar demais','Coçar a região'],
i:['hialuronico','ceramidas','niacinamida','pantenol','peptideos'],
r:['Hidratante e protetor, com atenção às dobrinhas da expressão.','Hidratante ou creme reparador em camada fina.'],
p:['hialu','noturno','prot'],tp:['Texturas leves bastam; evite excesso de creme rico.','Use creme com ceramidas para evitar descamação.','Hidrate sem pesar e proteja do sol.','Vermelhidão ou descamação que não passa: procure um dermatologista.']},
temporas:{n:'Têmporas',d:'Borda do rosto, onde o protetor solar costuma falhar.',h:[.4,.3,.4,.3],cr:.5,
pb:[{n:'Manchas (sol e melasma)',f:3,t:'osme',d:'Manchas escuras nas laterais do rosto.',m:['Sol e calor estimulam a produção de pigmento','Hormônios, como pílula e gravidez, no melasma']},{n:'Queimadura de sol',f:2,t:'osme',d:'A borda do rosto fica vermelha mesmo usando protetor.',m:['O protetor não chega até a linha do cabelo','O suor remove o protetor das laterais']},{n:'Irritação por atrito',f:1,t:'omse',d:'Vermelhidão e pequenas espinhas onde encosta óculos e cabelo.',m:['Armações apertadas e fios de cabelo no rosto','Resíduos de produtos capilares']}],
f:['Levar o protetor até a linha do cabelo e as orelhas','Reaplicar protetor se ficar ao sol'],e:['Armações muito apertadas','Exposição sem proteção entre 10h e 16h'],
i:['filtros','vitc','niacinamida','ferulico'],
r:['Protetor solar estendido até a borda do rosto.','Limpeza completa para tirar o protetor das bordas.'],
p:['prot','vitc'],tp:['Escolha protetor de toque seco para não escorrer.','Protetor hidratante ajuda; limpe com suavidade.','Atenção ao protetor nas bordas, onde a pele muda de textura.','Filtros suaves e sem perfume reduzem irritações.']},
olheiras:{n:'Olheiras',d:'A pele mais fina do rosto, com pouquíssimas glândulas de óleo.',h:[.4,.8,.5,.7],cr:.7,
pb:[{n:'Olheiras escuras',f:3,t:'osme',d:'Pele escurecida ou arroxeada sob os olhos.',m:['Genética e pigmentação natural','Sono irregular, cansaço e alergias']},{n:'Ressecamento e linhas finas',f:3,t:'sme',d:'A pele repuxa e mostra linhas fininhas.',m:['A pele é mais fina e tem poucas glândulas de óleo','Falta de hidratação e de proteção solar']},{n:'Inchaço (bolsas)',f:2,t:'osme',d:'Aspecto inchado, mais forte ao acordar.',m:['Retenção de líquido e excesso de sal','Sono ruim e alergias']}],
f:['Aplicar creme para olhos com toque leve, com a ponta dos dedos','Passar protetor solar ao redor dos olhos'],e:['Esfregar os olhos','Usar ativos fortes muito perto da pálpebra'],
i:['cafeina','vitc','ceramidas','hialuronico','pantenol'],
r:['Creme para os olhos e protetor, sem esfregar.','Creme para os olhos antes do creme noturno.'],
p:['olhos','hialu','prot'],tp:['Prefira géis para os olhos; creme muito rico pode causar milium.','Reforce a hidratação e use creme com ceramidas.','Hidrate a região e deixe a oleosidade para as outras zonas.','Escolha creme sem perfume e teste antes de usar todo dia.']},
nariz:{n:'Nariz',d:'Parte da zona T, com mais oleosidade e poros bem visíveis.',h:[.95,.2,.85,.4],cr:.8,
pb:[{n:'Cravos e poros dilatados',f:3,t:'om',d:'Pontinhos escuros e poros bem visíveis.',m:['Produção alta de sebo','Células mortas que entopem o poro']},{n:'Oleosidade e brilho',f:3,t:'om',d:'O nariz é a primeira área a brilhar no dia.',m:['É a região com mais glândulas sebáceas','Calor e limpeza que resseca e estimula mais sebo']},{n:'Vermelhidão e descamação',f:2,t:'se',d:'Pele vermelha ou descamando ao lado das narinas.',m:['Gripe, alergia e atrito com lenços','Ressecamento ou dermatite seborreica']}],
f:['Limpar duas vezes ao dia','Esfoliar com enzimas 1 a 2 vezes por semana'],e:['Tiras de limpeza e espremer cravos','Esfoliar todo dia'],
i:['salicilico','niacinamida','enzimas','zinco','glicerina'],
r:['Gel de limpeza, sérum de niacinamida e protetor.','Água micelar, gel de limpeza e sérum. Esfoliação 1 a 2 vezes por semana.'],
p:['gel','niacin','esf'],tp:['Limpe com regularidade e não pule o hidratante leve.','Poucas esfoliações; mantenha a pele hidratada.','O nariz costuma ser a zona mais oleosa da pele mista.','Use esfoliação suave e espaçada, com enzimas.']},
bochechas:{n:'Bochechas',d:'A maior área do rosto: tende a ressecar, manchar e avermelhar.',h:[.5,.7,.6,.8],cr:.7,
pb:[{n:'Manchas e tom irregular',f:3,t:'osm',d:'Manchas, sardas e marcas escuras de espinhas.',m:['Sol acumulado ao longo dos anos','Marcas de acne que escurecem']},{n:'Vermelhidão e sensibilidade',f:3,t:'se',d:'Rubor fácil, ardência com produtos ou com o frio.',m:['Barreira da pele enfraquecida','Rosácea, calor, vento e excesso de esfoliação']},{n:'Ressecamento',f:2,t:'sm',d:'Sensação de repuxar e pele opaca.',m:['Banho quente e sabonetes agressivos','Clima seco e ar-condicionado']}],
f:['Trocar a fronha com frequência e limpar o celular','Hidratar e proteger do sol todos os dias'],e:['Banho muito quente no rosto','Esfoliantes com grãos'],
i:['vitc','hialuronico','ceramidas','niacinamida','alantoina'],
r:['Sérum de vitamina C, hidratante e protetor.','Hidratação em camadas com sérum e creme.'],
p:['vitc','hidr','prot'],tp:['Hidratante tipo acqua e limpeza que não resseque.','Use creme com ceramidas e evite água quente.','As bochechas podem estar secas mesmo com a zona T oleosa.','Cuide da barreira e evite perfume e esfoliantes.']},
boca:{n:'Boca e contorno',d:'Pele fina, com pouco óleo e muita movimentação.',h:[.3,.8,.4,.7],cr:.5,
pb:[{n:'Lábios e contorno ressecados',f:3,t:'sme',d:'Lábios rachados e pele seca em volta da boca.',m:['Hábito de lamber ou morder os lábios','Pouca hidratação e clima seco']},{n:'Linhas ao redor da boca',f:2,t:'osme',d:'Linhas finas em volta dos lábios.',m:['Movimento da fala e do sorriso','Sol, cigarro e perda de colágeno']},{n:'Irritação nos cantos',f:2,t:'se',d:'Vermelhidão, coceira ou feridinhas nos cantos da boca.',m:['Saliva e umidade acumuladas nos cantos','Pasta de dente, batom ou perfumes irritantes']}],
f:['Usar protetor labial todos os dias','Hidratar o contorno à noite'],e:['Lamber ou morder os lábios','Esfoliar o contorno com frequência'],
i:['karite','pantenol','hialuronico','ceramidas','vite'],
r:['Protetor labial e protetor solar no contorno.','Creme hidratante no contorno e proteção labial.'],
p:['lab','noturno','hialu'],tp:['Hidrate sem pesar o contorno da boca.','Reforce com ingredientes nutritivos à noite.','Cuide do contorno da mesma forma, mesmo com a zona T oleosa.','Evite perfume em produtos labiais e observe reações.']},
queixo:{n:'Queixo',d:'Região hormonal e de atrito, com tendência a cravos e espinhas.',h:[.9,.3,.8,.5],cr:.7,
pb:[{n:'Espinhas hormonais',f:3,t:'om',d:'Espinhas profundas e doloridas que voltam no mesmo lugar.',m:['Oscilações hormonais, como o ciclo menstrual','Excesso de sebo']},{n:'Cravos',f:2,t:'om',d:'Cravos e poros entupidos.',m:['Oleosidade e suor','Máscara, barba e hábito de apoiar a mão']},{n:'Manchas pós-acne',f:2,t:'osme',d:'Marcas escuras onde havia espinhas.',m:['Espremer as espinhas','Sol sobre a pele inflamada']}],
f:['Limpar duas vezes ao dia e trocar a toalha de rosto','Manter as mãos longe do rosto'],e:['Espremer espinhas','Apoiar o queixo na mão'],
i:['salicilico','niacinamida','zinco','azelaico','pantenol'],
r:['Gel de limpeza, sérum de niacinamida e protetor.','Limpeza, sérum e hidratante leve.'],
p:['gel','niacin','hidr'],tp:['Gel de limpeza e sérum com niacinamida ajudam no controle.','Evite sabonetes muito secantes, que irritam.','Trate só o queixo se for a zona com espinhas.','Ativos suaves e espaçados, sem esfregar.']},
mandibula:{n:'Linha da mandíbula',d:'O contorno do rosto, comum em acne hormonal e atrito.',h:[.8,.4,.7,.5],cr:.5,
pb:[{n:'Acne hormonal',f:3,t:'om',d:'Espinhas fundas ao longo da linha do rosto.',m:['Hormônios e oleosidade','Estresse e sono ruim']},{n:'Irritação por atrito',f:2,t:'osme',d:'Pontinhos vermelhos onde encosta capacete, gola ou celular.',m:['Atrito e suor','Celular, capacete e gola sujos']},{n:'Perda de firmeza',f:1,t:'osme',d:'O contorno do rosto fica menos definido com o tempo.',m:['Queda natural de colágeno','Sol e oscilações de peso']}],
f:['Limpar o celular e o capacete','Usar hidratante leve e protetor até o pescoço'],e:['Cremes muito pesados','Espremer lesões'],
i:['niacinamida','salicilico','peptideos','hialuronico','pantenol'],
r:['Sérum, hidratante e protetor até o pescoço.','Limpeza e creme noturno reparador.'],
p:['niacin','noturno','hidr'],tp:['Controle o sebo e não deixe produto pesado acumular.','Creme com peptídeos nutre sem pesar.','Observe se a acne aparece só nessa região.','Evite ácidos fortes na região do pescoço.']}
};
var TL={'':'todos os tipos de pele',o:'pele oleosa',s:'pele seca',m:'pele mista',e:'pele sensível'},IX={o:0,s:1,m:2,e:3};
var COL={p:'#b5603a',i:'#a8475f',r:'#7a3b22'};
var LEG={p:'Quanto mais intensa a cor, mais comum é a queixa nessa zona.',i:'Quanto mais intensa a cor, mais ativos indicados para a zona.',r:'Quanto mais intensa a cor, mais atenção diária a zona pede.'};
var TONES=[['#fbe3d3','Muito clara'],['#f1c9a8','Clara'],['#deac84','Média'],['#c0845a','Morena'],['#8f5a3a','Escura'],['#5f3924','Muito escura']];
var st={sel:[],act:null,t:'',m:'p',open:false};
var fc=$('face'),fsvg=$('fSvg'),zones=fsvg.querySelectorAll('.zone');
function inT(f){return !st.t||f.indexOf(st.t)>-1}
function ingL(z){return ZN[z].i.filter(function(k){return inT(ING[k][0])})}
function heat(z){var Z=ZN[z];if(st.m==='i')return Math.min(1,ingL(z).length/5);if(st.m==='r')return Z.cr;return st.t?Z.h[IX[st.t]]:Z.h.reduce(function(a,b){return a+b},0)/4}
function paint(){
  fsvg.style.setProperty('--zc',COL[st.m]);fc.style.setProperty('--zc',COL[st.m]);
  zones.forEach(function(g){var z=g.dataset.z,on=st.sel.indexOf(z)>-1;
    g.style.setProperty('--zo',(.04+.46*heat(z)).toFixed(2));g.classList.toggle('sel',on);g.setAttribute('aria-pressed',on)});
  $('fLeg').textContent=LEG[st.m];$('fClear').disabled=!st.sel.length;
}
function thumbPR(k){var p=PR[k];if(p[1]&&IMG[p[1]])return '<img src="'+IMG[p[1]]+'" alt="">';return '<svg viewBox="0 0 120 150" aria-hidden="true" style="--tint:#d9776f"><use href="'+p[2]+'"/></svg>'}
function sec(k,t,b){return '<div class="fsec'+(st.m===k?' hl':'')+'"><h4>'+t+'</h4>'+b+'</div>'}
function ul(a){return '<ul>'+a.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul>'}
var FQ=['','Menos comum','Comum','Muito comum'];
function rel(p){return st.t&&p.t.indexOf(st.t)>-1?1:0}
function sortP(Z){return Z.pb.slice().sort(function(a,b){return rel(b)-rel(a)||b.f-a.f})}
function topP(z){return sortP(ZN[z].pb)[0].n}
function pbs(Z){return sortP(Z).map(function(p){var r=rel(p),dots='';for(var i=1;i<=3;i++)dots+='<i'+(i<=p.f?' class="on"':'')+'></i>';
  return '<div class="fpb'+(st.t&&!r?' dim':'')+'"><div class="fpbh"><b>'+p.n+'</b><span class="ffreq" title="'+FQ[p.f]+'">'+dots+FQ[p.f]+'</span></div>'+(r?'<span class="fmine">Mais comum na sua pele</span>':'')+'<p class="fpbd">'+p.d+'</p><p class="fpbw">Por que acontece</p>'+ul(p.m)+'</div>'}).join('')}
function side(){
  var s=$('fSide'),a=st.act;s.classList.toggle('open',!!a&&st.open);
  if(!a){s.innerHTML='<div class="fempty"><svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M20 33c-6-3-10-8-10-14 4 0 8 2 10 6 2-4 6-6 10-6 0 6-4 11-10 14z"/><path d="M20 25c-3-3-4-8 0-14 4 6 3 11 0 14z"/></svg><h3>Escolha uma zona</h3><p style="margin:6px auto 0">Passe o mouse ou toque no rosto. Você pode selecionar várias zonas e montar uma rotina com elas.</p></div>';return}
  var Z=ZN[a],il=ingL(a),h='<button type="button" class="fclose" data-a="close" aria-label="Fechar painel">×</button>';
  h+='<div class="fsel" role="group" aria-label="Zonas selecionadas">'+st.sel.map(function(z){return '<button type="button" class="fchip" data-a="go" data-z="'+z+'" aria-pressed="'+(z===a)+'">'+ZN[z].n+'</button>'}).join('')+'</div>';
  h+='<h2 class="copper fh2">'+Z.n+'</h2><p>'+Z.d+'</p>';
  if(st.t)h+='<div class="fnote"><strong>Para '+TL[st.t]+':</strong> '+Z.tp[IX[st.t]]+'</div>';
  h+=sec('p','Problemas mais comuns','<p class="fsub">'+(st.t?'Os mais comuns em '+TL[st.t]+' aparecem primeiro.':'Do mais ao menos frequente nesta zona.')+'</p>'+pbs(Z));
  h+=sec('','Cuidados do dia a dia','<div class="f2"><div><h5>Faça</h5>'+ul(Z.f)+'</div><div><h5>Evite</h5>'+ul(Z.e)+'</div></div>');
  h+=sec('i','Ingredientes indicados','<div class="fings" style="margin:0">'+il.map(function(k){return '<button type="button" class="fchip" data-a="ing" data-k="'+k+'" aria-pressed="false">'+NM.ING[k]+'</button>'}).join('')+'</div><p class="fexp" id="fExp">Toque em um ingrediente para ver o que ele faz.</p>');
  h+=sec('r','Rotina para esta zona','<div class="f2"><div><h5>Manhã</h5><p style="margin:0">'+Z.r[0]+'</p></div><div><h5>Noite</h5><p style="margin:0">'+Z.r[1]+'</p></div></div>');
  h+=sec('','Produtos sugeridos','<div class="fprods">'+Z.p.map(function(k){return '<div class="fprod"><div class="th">'+thumbPR(k)+'</div><b>'+PR[k][0]+'</b><button type="button" class="btn small" data-a="add" data-p="'+k+'">Adicionar</button></div>'}).join('')+'</div>');
  h+='<div class="fact"><button type="button" class="btn" data-a="routine">Montar minha rotina</button><button type="button" class="btn ghost small" data-a="clear">Limpar seleção</button></div><p class="faviso">Sugestões gerais, não substituem a avaliação de um dermatologista.</p>';
  s.innerHTML=h;
}
function addP(k,q){var p=PR[k],f=cart.filter(function(x){return x.name===p[0]})[0];if(f)f.q++;else cart.push({name:p[0],q:1,k:p[1],u:p[2]||''});sv('fdp_cart',cart);render();if(!q)toast(p[0]+' foi para o carrinho')}
function clearSel(){st.sel=[];st.act=null;st.open=false;$('fRoutine').hidden=true;paint();side()}
function pick(z){var i=st.sel.indexOf(z);
  if(i>-1){st.sel.splice(i,1);if(st.act===z)st.act=st.sel[st.sel.length-1]||null}else{st.sel.push(z);st.act=z}
  st.open=!!st.act;paint();side()}
function routine(){
  var zs=st.sel;if(!zs.length)return;var ings=[],pr=[];
  zs.forEach(function(z){ingL(z).forEach(function(k){if(ings.indexOf(k)<0)ings.push(k)});ZN[z].p.forEach(function(k){if(pr.indexOf(k)<0)pr.push(k)})});
  var li=function(j){return '<ol>'+zs.map(function(z){return '<li><strong>'+ZN[z].n+':</strong> '+ZN[z].r[j]+'</li>'}).join('')+'</ol>'};
  var h='<h2 class="copper fh2">Sua rotina: '+zs.map(function(z){return ZN[z].n.toLowerCase()}).join(', ')+'</h2><p>Montada para '+TL[st.t]+'. A ordem geral é limpar, tratar, hidratar e proteger.</p>';
  h+='<div class="f2"><div><h3>Manhã</h3>'+li(0)+'</div><div><h3>Noite</h3>'+li(1)+'</div></div>';
  h+='<h3 style="margin-top:26px">Ingredientes para procurar</h3><div class="fings">'+ings.map(function(k){return '<span>'+NM.ING[k]+'</span>'}).join('')+'</div>';
  h+='<h3>Produtos Flor de Pele</h3><div class="fprods" style="margin-top:10px">'+pr.map(function(k){return '<div class="fprod"><div class="th">'+thumbPR(k)+'</div><b>'+PR[k][0]+'</b><button type="button" class="btn small" data-a="add" data-p="'+k+'">Adicionar</button></div>'}).join('')+'</div>';
  h+='<div class="fact" style="margin-top:18px"><button type="button" class="btn" data-a="addall" data-ps="'+pr.join(',')+'">Adicionar todos ao carrinho</button></div><p class="faviso">Sugestões gerais, não substituem a avaliação de um dermatologista.</p>';
  var r=$('fRoutine');r.innerHTML=h;r.hidden=false;st.open=false;side();r.scrollIntoView({behavior:'smooth',block:'start'});
}
function tip(el){var t=$('fTip');if(!el){t.classList.remove('on');return}
  var g=el.closest('.zone'),r=el.getBoundingClientRect(),b=$('fStage').getBoundingClientRect();
  t.textContent=ZN[g.dataset.z].n+' \u00b7 '+topP(g.dataset.z).toLowerCase();t.style.left=(r.left+r.width/2-b.left)+'px';t.style.top=(r.top-b.top-6)+'px';t.classList.add('on')}
fsvg.addEventListener('click',function(e){var g=e.target.closest('.zone');if(g)pick(g.dataset.z)});
fsvg.addEventListener('keydown',function(e){var g=e.target.closest('.zone');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();pick(g.dataset.z)}});
fsvg.addEventListener('pointerover',function(e){if(e.target.closest('.zone'))tip(e.target)});
fsvg.addEventListener('pointerleave',function(){tip(null)});
fsvg.addEventListener('focusin',function(e){if(e.target.closest('.zone'))tip(e.target)});
fsvg.addEventListener('focusout',function(){tip(null)});
$('fSide').addEventListener('click',function(e){
  var b=e.target.closest('button[data-a]');if(!b)return;var a=b.dataset.a;
  if(a==='close'){st.open=false;side()}
  else if(a==='go'){st.act=b.dataset.z;side()}
  else if(a==='ing'){var k=b.dataset.k;$('fSide').querySelectorAll('[data-a="ing"]').forEach(function(x){x.setAttribute('aria-pressed',x===b)});$('fExp').innerHTML='<strong>'+NM.ING[k]+':</strong> '+ING[k][1]}
  else if(a==='add')addP(b.dataset.p);
  else if(a==='routine')routine();
  else if(a==='clear')clearSel();
});
$('fRoutine').addEventListener('click',function(e){
  var b=e.target.closest('button[data-a]');if(!b)return;
  if(b.dataset.a==='add')addP(b.dataset.p);
  else if(b.dataset.a==='addall'){var l=b.dataset.ps.split(',');l.forEach(function(k){addP(k,1)});toast(l.length+' produtos foram para o carrinho')}
});
$('fClear').addEventListener('click',clearSel);
$('fType').addEventListener('click',function(e){var b=e.target.closest('button[data-t]');if(!b)return;st.t=b.dataset.t;
  $('fType').querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});paint();side();if(!$('fRoutine').hidden)routine()});
$('fMode').addEventListener('click',function(e){var b=e.target.closest('button[data-m]');if(!b)return;st.m=b.dataset.m;
  $('fMode').querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});paint();side()});
$('fTone').innerHTML=TONES.map(function(t,i){return '<button type="button" role="radio" aria-checked="'+(i===1)+'" aria-label="'+t[1]+'" title="'+t[1]+'" data-i="'+i+'" style="--c:'+t[0]+'"></button>'}).join('');
$('fTone').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var i=+b.dataset.i;
  $('fTone').querySelectorAll('button').forEach(function(x){x.setAttribute('aria-checked',x===b)});
  fsvg.style.setProperty('--skin',TONES[i][0]);fsvg.style.setProperty('--fln',i>=4?'#f6cdb8':'#7a3b22')});
$('fDark').addEventListener('click',function(){var on=!fc.classList.contains('fdark');fc.classList.toggle('fdark',on);this.setAttribute('aria-pressed',on)});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&st.open){st.open=false;side()}});
(function(){
  var dm=window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches;
  if(dm){fc.classList.add('fdark');$('fDark').setAttribute('aria-pressed','true')}
  var ps=(ld('fdp_profile',{}).s||'').toLowerCase(),mp={'oleosa':'o','seca':'s','mista':'m','sensível':'e'};
  if(mp[ps]){st.t=mp[ps];$('fType').querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x.dataset.t===st.t)})}
  var ic=$('navface2');function cur(){if(location.hash==='#face')ic.setAttribute('aria-current','page');else ic.removeAttribute('aria-current')}
  window.addEventListener('hashchange',cur);cur();
  paint();side();
})();

/* ===== barra superior ===== */
(function(){
var sp=$('fSrch'),mp=$('fMenu'),sb=$('fsBtn'),mb=$('fmBtn'),sq=$('fSq');
function norm(t){return t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')}
var cd=Array.prototype.map.call(cards,function(c){var h=c.querySelector('h3'),p=c.querySelector('p'),t=c.querySelector('.tag');return norm((h?h.textContent:'')+' '+(t?t.textContent:'')+' '+(p?p.textContent:''))});
function applyF(){var q=norm(sq.value.trim()),ch=document.querySelector('.chip[aria-pressed="true"]'),f=ch?ch.dataset.f:'todos',cnt=0;
  cards.forEach(function(k,i){var ok=(f==='todos'||k.dataset.cat===f)&&(!q||q.split(/\s+/).every(function(w){return cd[i].indexOf(w)>-1}));k.hidden=!ok;if(ok)cnt++});
  $('fSEmpty').hidden=cnt>0}
function closeM(){mp.hidden=true;mb.setAttribute('aria-expanded','false')}
function closeS(){sp.hidden=true;sb.setAttribute('aria-expanded','false');sq.value='';applyF()}
sb.addEventListener('click',function(){if(sp.hidden){closeM();sp.hidden=false;sb.setAttribute('aria-expanded','true');sq.focus()}else closeS()});
mb.addEventListener('click',function(){if(mp.hidden){if(!sp.hidden)closeS();mp.hidden=false;mb.setAttribute('aria-expanded','true')}else closeM()});
$('fSx').addEventListener('click',function(){closeS();sb.focus()});
sq.addEventListener('input',function(){if(sq.value.trim()&&location.hash!=='#produtos')location.hash='#produtos';applyF()});
sq.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();if(location.hash!=='#produtos')location.hash='#produtos';applyF();sq.blur()}});
sp.addEventListener('click',function(e){var b=e.target.closest('.hq');if(!b)return;sq.value=b.textContent;sq.dispatchEvent(new Event('input'))});
chips.forEach(function(c){c.addEventListener('click',applyF)});
mp.addEventListener('click',function(e){if(e.target.closest('a'))closeM()});
window.addEventListener('hashchange',closeM);
document.addEventListener('click',function(e){if(!e.target.closest('header'))closeM()});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){if(!mp.hidden){closeM();mb.focus()}else if(!sp.hidden){closeS();sb.focus()}}});
})();

/* ===== quiz do tipo de pele ===== */
(function(){
var TY={n:'Normal',s:'Seca',o:'Oleosa',m:'Mista',e:'Sensível'},ORD=['e','o','m','s','n'],SHOW=['n','s','o','m','e'];
var QS=[
{q:'Duas horas depois de lavar o rosto, sem passar nada, como ela fica?',o:[['Repuxando, pedindo hidratante',{s:2}],['Confortável, nem seca nem brilhosa',{n:2}],['Brilho só na testa e no nariz',{m:2}],['Brilhando no rosto inteiro',{o:2}]]},
{q:'No fim da tarde, o que o espelho mostra?',o:[['Rosto opaco e com textura áspera',{s:2}],['Tudo no lugar, igual de manhã',{n:2}],['Zona T brilhando, bochechas tranquilas',{m:2}],['Brilho e poros bem aparentes',{o:2}]]},
{q:'Como estão os seus poros?',o:[['Quase invisíveis',{s:1,n:1}],['Visíveis só no nariz',{m:2}],['Dilatados em várias áreas',{o:2}],['Nem reparo, mas a pele fica rosada à toa',{e:2}]]},
{q:'Quando você testa um produto novo...',o:[['Arde ou fica vermelha com facilidade',{e:3}],['Costuma ser tranquilo',{n:1}],['Às vezes nasce uma espinha',{o:1,m:1}],['Absorve rápido e ainda parece pouco',{s:1}]]},
{q:'Vento, frio ou sol forte no rosto. O que acontece?',o:[['Descama ou fica áspera',{s:2}],['Fica vermelha e quente',{e:3}],['Nada muda, segue ótima',{n:2}],['Brilha ainda mais',{o:1,m:1}]]},
{q:'E no calor com bastante umidade?',o:[['Brilha muito e a maquiagem escorre',{o:2}],['A zona T brilha, o resto fica bem',{m:2}],['Fica bem, sem mudanças',{n:2}],['Mesmo no calor, repuxa ou descama',{s:2}]]}];
var TB={'m|o':{q:'Olhe as bochechas no meio da tarde. Como elas estão?',o:[['Com brilho, como o resto do rosto',{o:2}],['Normais ou até um pouco secas',{m:2}]]},
'n|s':{q:'Depois do banho, mesmo com hidratante, a pele repuxa?',o:[['Sim, costuma repuxar',{s:2}],['Não, fica confortável',{n:2}]]},
'm|n':{q:'A testa e o nariz brilham mais que o resto do rosto?',o:[['Sim, bem mais',{m:2}],['Não, é tudo parecido',{n:2}]]}};
var PH={n:'Equilibrada, quase sem queixas',s:'Seca e pede conforto',o:'Brilhosa, com poros aparentes',m:'Oleosa só no meio do rosto',e:'Delicada e reage a tudo'};
var RES={n:'Equilibrada e tranquila. Mantenha o básico: limpar, hidratar e proteger todos os dias.',s:'Pede conforto. Prefira limpeza suave, ácido hialurônico e um creme mais rico à noite.',o:'Cheia de brilho. Texturas leves, niacinamida e protetor não comedogênico são seus aliados.',m:'Um pouco de cada. Hidratante leve na zona T e mais carinho nas bochechas.',e:'Delicada e atenta a tudo. Vá com calma: um produto novo por vez e sem perfume.'};
var TIPS={n:['Mantenha o básico: limpar, hidratar e proteger todos os dias.','Use protetor solar FPS 50 mesmo em dia nublado.','Antioxidantes de manhã ajudam a prevenir o envelhecimento.'],
s:['Limpe com gel suave, sem deixar a pele repuxar.','Hidrate em camadas: primeiro o sérum, depois o creme.','Evite banhos muito quentes.'],
o:['Prefira géis e fluidos leves, sem óleo.','Não pule o hidratante: pele oleosa também precisa de água.','Esfoliação suave, 1 a 2 vezes por semana.'],
m:['Use hidratante leve na zona T e um mais rico nas bochechas.','Controle o brilho sem ressecar as áreas normais.','Esfoliação suave e espaçada ajuda nos poros do nariz.'],
e:['Introduza um produto novo por vez e teste antes.','Prefira fórmulas sem perfume e com poucos ativos.','Evite esfoliar demais e água muito quente.']};
var ING2={n:['hialuronico','vitc','filtros','glicerina'],s:['hialuronico','ceramidas','pantenol','karite'],o:['niacinamida','salicilico','zinco','filtros'],m:['niacinamida','hialuronico','enzimas','filtros'],e:['pantenol','alantoina','ceramidas','azelaico']};
var PRD={n:['gel','hidr','prot'],s:['gel','hialu','noturno'],o:['gel','niacin','prot'],m:['gel','niacin','hidr'],e:['micelar','hidr','prot']};
var body=$('qBody'),seq=[],ans=[],i=-1,fin=false,extra=false,lock=false;
function sc(){var r={n:0,s:0,o:0,m:0,e:0};ans.forEach(function(k,j){var w=seq[j].o[k][1];for(var t in w)r[t]+=w[t]});return r}
function rank(r){return ORD.slice().sort(function(a,b){return r[b]-r[a]||ORD.indexOf(a)-ORD.indexOf(b)})}
function tieQ(){var r=sc(),k=rank(r),a=k[0],b=k[1];if(r[a]-r[b]>1)return null;
  if(a==='e'||b==='e')return{q:'Produtos com perfume costumam...',o:[['Irritar ou avermelhar a pele',{e:2}],['Não me incomodar',{n:1}]]};
  var key=[a,b].sort().join('|');if(TB[key])return TB[key];
  return{q:'Qual frase combina mais com a sua pele?',o:[a,b].map(function(t){return [PH[t],(function(){var w={};w[t]=2;return w})()]})}}
function meter(){var r=sc(),tot=0,k;for(k in r)tot+=r[k];var top=tot?rank(r)[0]:'';
  return '<div class="qmeter"><h4>Sua pele até agora</h4><small>'+(tot?'Muda a cada resposta.':'Responda para ver o resultado se formando.')+'</small>'+SHOW.map(function(t){var p=tot?Math.round(r[t]/tot*100):0;return '<div class="qbar'+(t===top?' top':'')+'"><span>'+TY[t]+'</span><div class="tr"><i style="width:'+p+'%"></i></div><b>'+p+'%</b></div>'}).join('')+'</div>'}
function draw(f){
  var h;
  if(i<0){h='<div class="qintro qfade"><p>São 6 perguntas rápidas, cerca de 1 minuto. Não existe resposta certa.</p><button type="button" class="btn" data-qa="start">Começar o quiz</button></div>'}
  else if(!fin){var Q=seq[i],dots='';for(var j=0;j<seq.length;j++)dots+='<i'+(j<=i?' class="on"':'')+'></i>';
    h='<div class="qstep qfade"><div><div class="qprog" aria-hidden="true">'+dots+'</div><p class="qcnt">'+(i>=QS.length?'Pergunta extra para desempatar':'Pergunta '+(i+1)+' de '+QS.length)+'</p><h3 class="qq" id="qQ" tabindex="-1">'+Q.q+'</h3><div class="qopts" role="group" aria-labelledby="qQ">'+Q.o.map(function(o,k){return '<button type="button" class="qopt" data-qo="'+k+'" aria-pressed="'+(ans[i]===k)+'">'+o[0]+'</button>'}).join('')+'</div><div class="qnav"><button type="button" class="qlink" data-qa="back">Voltar</button></div></div>'+meter()+'</div>'}
  else h=result();
  body.innerHTML=h;
  var fo=fin?$('qT'):$('qQ');if(fo&&f)fo.focus({preventScroll:true});
}
function zonesFor(t){var ix={o:0,s:1,m:2,e:3};return Object.keys(ZN).map(function(z){var v=t==='n'?ZN[z].h.reduce(function(a,b){return a+b},0)/4:ZN[z].h[ix[t]];return[z,v]}).sort(function(a,b){return b[1]-a[1]}).slice(0,3).map(function(x){return x[0]})}
function result(){
  var r=sc(),k=rank(r),t=k[0],s2=k[1],tot=0,x;for(x in r)tot+=r[x];
  var h='<div class="qres qfade"><p class="qk">Seu resultado</p><h3 class="fh2 copper" id="qT" tabindex="-1">Pele '+TY[t].toLowerCase()+'</h3>';
  if(r[s2]>0&&r[s2]>=r[t]*.7)h+='<p class="qsec2">com traços de pele '+TY[s2].toLowerCase()+'</p>';
  h+='<p>'+RES[t]+'</p><div class="qcols"><div><h4>Onde pede mais atenção</h4><div class="qzc">'+zonesFor(t).map(function(z){return '<button type="button" class="fchip" data-qz="'+z+'">'+ZN[z].n+'</button>'}).join('')+'</div><h4>Cuidados essenciais</h4><ul>'+TIPS[t].map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul></div>';
  h+='<div><h4>Ingredientes para procurar</h4><div class="fings" style="margin:0 0 6px">'+ING2[t].map(function(x){return '<span>'+NM.ING[x]+'</span>'}).join('')+'</div><h4>Produtos para começar</h4><div class="fprods">'+PRD[t].map(function(p){return '<div class="fprod"><div class="th">'+thumbPR(p)+'</div><b>'+PR[p][0]+'</b><button type="button" class="btn small" data-qadd="'+p+'">Adicionar</button></div>'}).join('')+'</div></div></div>';
  h+='<div class="qacts"><button type="button" class="btn" data-qa="map" data-t="'+t+'">Ver no mapa do rosto</button><button type="button" class="btn ghost" data-qa="save" data-t="'+t+'">Salvar no meu perfil</button><button type="button" class="qlink" data-qa="redo">Refazer o quiz</button></div>'+meter()+'<p class="faviso">Resultado orientativo, feito a partir das suas respostas. Não substitui a avaliação de um dermatologista.</p></div>';
  return h}
function start(){seq=QS.slice();ans=[];i=0;fin=false;extra=false;lock=false;draw(1)}
function back(){
  if(fin){fin=false;i=seq.length-1;ans.length=i}
  else if(i>0){i--;ans.length=i}
  else{i=-1;ans=[]}
  if(i<QS.length&&extra){seq=QS.slice();extra=false}
  lock=false;draw(1)}
body.addEventListener('click',function(e){
  var b=e.target.closest('button');if(!b)return;var d=b.dataset;
  if(d.qo!==undefined){if(lock)return;lock=true;var k=+d.qo;ans[i]=k;
    Array.prototype.forEach.call(body.querySelectorAll('.qopt'),function(x){x.setAttribute('aria-pressed',x===b)});
    setTimeout(function(){i++;if(i>=seq.length&&!extra){var q=tieQ();if(q){seq.push(q);extra=true}}if(i>=seq.length){fin=true;lock=false;draw(1);$('fQuizSec').scrollIntoView({behavior:'smooth',block:'start'})}else{lock=false;draw(1)}},300);return}
  if(d.qa==='start'){start();return}
  if(d.qa==='back'){back();return}
  if(d.qa==='redo'){start();return}
  if(d.qa==='map'){var l=d.t==='n'?'':d.t,c=$('fType').querySelector('button[data-t="'+l+'"]');if(c)c.click();toast('Mapa ajustado para pele '+TY[d.t].toLowerCase());$('fStage').scrollIntoView({behavior:'smooth',block:'center'});return}
  if(d.qa==='save'){var p=Object.assign({},DEF,ld('fdp_profile',DEF));p.s=TY[d.t];sv('fdp_profile',p);fill(p);toast('Tipo de pele salvo no seu perfil');return}
  if(d.qadd){addP(d.qadd);return}
  if(d.qz){var l2=prof_t(), z=d.qz;if(st.sel.indexOf(z)<0)pick(z);$('fStage').scrollIntoView({behavior:'smooth',block:'center'})}
});
function prof_t(){return st.t}
var go=$('fGoQ');if(go)go.addEventListener('click',function(){$('fQuizSec').scrollIntoView({behavior:'smooth',block:'start'})});
draw(0);
})();

/* ===== rodapé ===== */
(function(){
document.querySelector('a[data-fq]').addEventListener('click',function(){setTimeout(function(){var q=$('fQuizSec');if(q)q.scrollIntoView({behavior:'smooth',block:'start'})},60)});
})();

/* ===== detalhe do produto ===== */
(function(){
/* Valores de exemplo: troque aqui pelos preços reais (em reais). */
var PD={
gel:{pr:49.90,u:'Massageie por 30 segundos com água morna e enxágue bem.',s:['Limpa sem agredir','Com glicerina','Pele oleosa e sensível'],w:'Evite o contato com os olhos e não use sobre feridas abertas ou pele muito irritada.',t:'*',m:'a'},
micelar:{pr:44.90,u:'Solta a maquiagem e o protetor solar do dia, no rosto e nos olhos.',s:['Sem enxágue','Limpa rosto e olhos','Pele sensível'],w:'Não substitui a lavagem do rosto: à noite, faça a segunda limpeza. Se arder nos olhos, enxágue com água.',t:'Normal Seca Mista Sensível',m:'n'},
esf:{pr:69.90,u:'Renova a textura. Faça à noite, antes do sérum.',s:['Enzimas de romã','Renova a textura','1 a 2 vezes por semana'],w:'Não use todos os dias nem em pele irritada ou queimada de sol. No dia seguinte, passe protetor solar.',t:'Normal Oleosa Mista',m:'n'},
vitc:{pr:89.90,u:'Poucas gotas no rosto limpo e seco, antes do hidratante.',s:['10% de vitamina C','Com ácido ferúlico','Tom mais uniforme'],w:'Pode arder em pele sensível: teste antes na dobra do braço. Use de manhã e sempre com protetor solar por cima.',t:'Normal Seca Oleosa Mista',m:'d'},
hialu:{pr:99.90,u:'Escolha o sérum que a sua pele pede, hidratação ou equilíbrio.',s:['Hidratação profunda','Mais viço e firmeza','Com vitamina B5'],w:'Sempre sele com hidratante por cima. Sozinho, pode deixar a pele repuxada.',t:'Normal Seca Mista Sensível',m:'a'},
niacin:{pr:79.90,u:'Poucas gotas no rosto limpo, à noite ou de manhã.',s:['Controla a oleosidade','Poros mais discretos','Ajuda na acne'],w:'Contém ácidos: não use no mesmo dia do esfoliante, não aplique em pele ferida e use protetor solar.',t:'Oleosa Mista',m:'a'},
olhos:{pr:74.90,u:'Toque leve com a ponta dos dedos, sem esfregar.',s:['Com ceramidas','Ácido hialurônico','Sem perfume'],w:'Aplique só ao redor dos olhos, sem esfregar, e evite o contato direto com os olhos.',t:'*',m:'n'},
hidr:{pr:64.90,u:'Uma camada fina em rosto e pescoço.',s:['Textura acqua leve','Todos os tipos de pele','Hidrata sem pesar'],w:'Não substitui o protetor solar de dia. Não use sobre feridas abertas.',t:'*',m:'a'},
noturno:{pr:84.90,u:'Feche a rotina com o creme que trabalha enquanto você dorme.',s:['Colágeno hidrolisado','Com niacinamida','Oil free e leve'],w:'Feito para a noite e não protege do sol. Pare o uso se surgir vermelhidão ou coceira.',t:'Normal Seca Mista Oleosa',m:'n'},
masc:{pr:59.90,u:'Hidratação para os fios, uma vez por semana.',s:['Com pantenol','Com niacinamida','Hidrata os fios'],w:'Uso externo, só nos cabelos e 1 vez por semana. Evite os olhos e o couro cabeludo irritado.',t:'*',m:'n'},
prot:{pr:69.90,u:'O último passo da manhã. Reaplique se ficar ao sol.',s:['FPS 50 de alta proteção','Não comedogênico','Testado por dermatologistas'],w:'Reaplique a cada 2 horas no sol e após suar ou nadar. Evite o contato com os olhos.',t:'*',m:'d'},
kitr:{pr:169.90,u:'Use cada item no seu passo da rotina.',s:['Rotina completa','Prático no dia a dia'],w:'Use cada item no seu passo e respeite a contraindicação de cada produto do kit.',t:'*',m:'a',kit:['Gel de limpeza','Protetor solar','Creme hidratante']},
kitn:{pr:259.90,u:'Use cada item no seu passo da rotina.',s:['5 passos para a noite','Rotina completa'],w:'Comece um item novo por vez e pare o uso de qualquer produto que cause ardência ou vermelhidão.',t:'*',m:'n',kit:['Limpeza','Sérum','Hidratante','Creme para os olhos','Máscara labial']}};
var MO={d:'Manhã',n:'Noite',a:'Manhã e noite'};
var pm=$('pm'),panel=$('pmPanel'),scrim=$('pmScrim'),stage=$('pmStage'),pimg=$('pmImg'),body=$('pmBody');
var list=[],idx=0,qty=1,lastF=null,busy=false,ease='cubic-bezier(.22,.9,.24,1)';
var RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var grid=Array.prototype.filter.call(cards,function(c){return c.closest('#grid')});
function brl(v){return v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})}
function info(c){var im=c.querySelector('img[data-k]'),k=im.dataset.k;return{k:k,d:PD[k],name:c.querySelector('h3').textContent,cat:c.querySelector('.tag').textContent,desc:c.querySelector('p').textContent,btn:c.querySelector('.add').dataset.p,bleed:!!c.querySelector('.pic.bleed')}}
function fillC(c,sw){
  var p=info(c),d=p.d,n=0,I=function(){return ' pmi" style="--i:'+(n++)};
  pimg.src=IMG[p.k];pimg.alt=p.name;stage.classList.toggle('bleed',p.bleed);
  var tp=d.t==='*'?['Todos os tipos de pele']:d.t.split(' ');
  var h='<p class="pmtag'+I()+'">'+p.cat.toUpperCase()+' · '+MO[d.m].toUpperCase()+'</p>'
   +'<h2 class="copper'+I()+'" id="pmT">'+p.name+'</h2>'
   +'<div class="pmprice'+I()+'"><span class="cur">R$</span><b id="pmPr">'+brl(d.pr).replace('R$','').trim()+'</b><small>'+(d.kit?'por kit':'por unidade')+'</small></div>'
   +'<p class="pmdesc'+I()+'">'+p.desc+'</p>'
   +'<div class="pmchips ck'+I()+'">'+d.s.map(function(x){return '<span>'+x+'</span>'}).join('')+'</div>';
  if(d.kit)h+='<div class="pmblk'+I()+'"><h4>O QUE VEM NO KIT</h4><div class="pmchips ck">'+d.kit.map(function(x){return '<span>'+x+'</span>'}).join('')+'</div></div>';
  h+='<div class="pmblk'+I()+'"><h4>COMO USAR</h4><p>'+d.u+'</p></div>'
   +'<div class="pmblk'+I()+'"><h4>INDICADO PARA</h4><div class="pmchips pl">'+tp.map(function(x){return '<span>'+x+'</span>'}).join('')+'</div></div>'
   +'<div class="pmwarn'+I()+'"><b>ATENÇÃO</b><p>'+d.w+'</p></div>'
   +'<div class="pmbuy'+I()+'"><div class="pmq"><button type="button" data-q="-1" aria-label="Diminuir quantidade">−</button><output id="pmQ" aria-live="polite">1</output><button type="button" data-q="1" aria-label="Aumentar quantidade">+</button></div><button type="button" class="btn" id="pmAdd"></button></div>';
  body.innerHTML=h;body.scrollTop=0;panel.scrollTop=0;qty=1;btn();
  $('pmCnt').textContent=(idx+1)+' de '+list.length;
  $('pmPrev').disabled=$('pmNext').disabled=list.length<2;
}
function btn(){var p=info(list[idx]);var b=$('pmAdd');b.classList.remove('ok');b.textContent='Adicionar ao carrinho · '+brl(p.d.pr*qty);$('pmQ').textContent=qty}
function countUp(){var e=$('pmPr');if(!e||RM)return;var v=info(list[idx]).d.pr,t0=performance.now();
  (function f(t){var k=Math.min(1,(t-t0)/700),x=1-Math.pow(1-k,3);if(!$('pmPr')||$('pmPr')!==e)return;e.textContent=brl(v*x).replace('R$','').trim();if(k<1)requestAnimationFrame(f)})(t0)}
function lock(on){document.documentElement.classList.toggle('pmlock',on)}
function restart(){pm.classList.remove('on');void pm.offsetWidth;pm.classList.add('on')}
function open(card){
  if(busy)return;busy=true;lastF=document.activeElement;
  list=grid.filter(function(c){return !c.hidden});idx=list.indexOf(card);
  fillC(card);panel.style.opacity=0;pm.hidden=false;lock(true);pm.classList.remove('idle');
  var src=card.querySelector('.pic'),r1=src.getBoundingClientRect(),ok=!RM&&r1.bottom>0&&r1.top<innerHeight;
  if(ok)stage.style.visibility='hidden';
  var r2=stage.getBoundingClientRect();
  scrim.animate([{opacity:0},{opacity:1}],{duration:380,fill:'both'});
  panel.style.opacity='';
  panel.animate([{opacity:0,transform:'translateY(30px) scale(.96)'},{opacity:1,transform:'none'}],{duration:RM?1:500,easing:ease,fill:'both'});
  restart();
  if(ok){var cl=src.cloneNode(true);cl.removeAttribute('tabindex');cl.removeAttribute('role');cl.removeAttribute('aria-label');
    cl.style.cssText='position:fixed;z-index:210;margin:0;aspect-ratio:auto;pointer-events:none;left:'+r1.left+'px;top:'+r1.top+'px;width:'+r1.width+'px;height:'+r1.height+'px';
    document.body.appendChild(cl);
    var a=cl.animate([{left:r1.left+'px',top:r1.top+'px',width:r1.width+'px',height:r1.height+'px',borderRadius:'3px'},{left:r2.left+'px',top:r2.top+'px',width:r2.width+'px',height:r2.height+'px',borderRadius:'12px'}],{duration:620,easing:ease,fill:'forwards'});
    a.onfinish=function(){stage.style.visibility='visible';cl.remove();pm.classList.add('idle');countUp();busy=false;$('pmX').focus({preventScroll:true})}}
  else{setTimeout(function(){pm.classList.add('idle');countUp();busy=false;$('pmX').focus({preventScroll:true})},RM?0:500)}
}
function shut(){
  if(busy||pm.hidden)return;busy=true;pm.classList.remove('idle');
  var card=list[idx],src=card&&card.querySelector('.pic'),r1=src&&src.getBoundingClientRect(),r2=stage.getBoundingClientRect();
  var ok=!RM&&r1&&!card.hidden&&r1.bottom>0&&r1.top<innerHeight;
  scrim.animate([{opacity:1},{opacity:0}],{duration:360,fill:'both'});
  var pa=panel.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateY(24px) scale(.97)'}],{duration:RM?1:340,easing:'ease-in',fill:'both'});
  if(ok){var cl=stage.cloneNode(true);var ci=cl.querySelector('img');ci.removeAttribute('id');cl.removeAttribute('id');
    cl.style.cssText='position:fixed;z-index:210;margin:0;pointer-events:none;left:'+r2.left+'px;top:'+r2.top+'px;width:'+r2.width+'px;height:'+r2.height+'px';
    document.body.appendChild(cl);stage.style.visibility='hidden';
    cl.animate([{left:r2.left+'px',top:r2.top+'px',width:r2.width+'px',height:r2.height+'px',borderRadius:'12px'},{left:r1.left+'px',top:r1.top+'px',width:r1.width+'px',height:r1.height+'px',borderRadius:'3px'}],{duration:460,easing:ease,fill:'forwards'}).onfinish=function(){cl.remove()}}
  pa.onfinish=function(){pm.hidden=true;pm.classList.remove('on');stage.style.visibility='visible';lock(false);busy=false;try{if(lastF&&lastF.focus)lastF.focus({preventScroll:true})}catch(e){}};
}
function go(dir){
  if(busy||list.length<2)return;busy=true;idx=(idx+dir+list.length)%list.length;
  var out=RM?null:pimg.animate([{opacity:1,transform:'translateX(0)'},{opacity:0,transform:'translateX('+(-dir*50)+'px)'}],{duration:180,easing:'ease-in'});
  var swap=function(){fillC(list[idx]);restart();if(!RM)pimg.animate([{opacity:0,transform:'translateX('+(dir*50)+'px)'},{opacity:1,transform:'translateX(0)'}],{duration:320,easing:ease});countUp();busy=false};
  if(out)out.onfinish=swap;else swap()}
function fly(){
  var c=$('navcart'),r=pimg.getBoundingClientRect(),t=c.getBoundingClientRect();if(RM)return;
  var f=document.createElement('div');f.className='pmfly';f.innerHTML='<img src="'+pimg.src+'" alt="">';
  var w=Math.min(110,r.width*.4);f.style.cssText='left:'+(r.left+r.width/2-w/2)+'px;top:'+(r.top+r.height/2-w/2)+'px;width:'+w+'px;height:'+w+'px';
  document.body.appendChild(f);
  var dx=t.left+t.width/2-(r.left+r.width/2),dy=t.top+t.height/2-(r.top+r.height/2);
  f.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:'translate('+dx*.55+'px,'+(dy*.55-70)+'px) scale(.7)',opacity:1,offset:.5},{transform:'translate('+dx+'px,'+dy+'px) scale(.16)',opacity:.35}],{duration:750,easing:'cubic-bezier(.5,0,.3,1)',fill:'forwards'}).onfinish=function(){f.remove();var b=$('badge');if(b)b.animate([{transform:'scale(1)'},{transform:'scale(1.6)'},{transform:'scale(1)'}],{duration:380,easing:'ease-out'})}}
function add(){
  var p=info(list[idx]),f=cart.filter(function(x){return x.name===p.btn})[0];
  if(f)f.q+=qty;else cart.push({name:p.btn,q:qty,k:p.k,u:''});
  sv('fdp_cart',cart);render();fly();toast(qty+'x '+p.name+' no carrinho');
  var b=$('pmAdd');b.classList.add('ok');b.textContent='✓ Adicionado ao carrinho';setTimeout(function(){if($('pmAdd')===b)btn()},1600)}
grid.forEach(function(c){var pc=c.querySelector('.pic'),n=c.querySelector('h3').textContent;pc.tabIndex=0;pc.setAttribute('role','button');pc.setAttribute('aria-label','Ver detalhes: '+n)});
$('grid').addEventListener('click',function(e){var c=e.target.closest('.card');if(!c||e.target.closest('.add'))return;open(c)});
$('grid').addEventListener('keydown',function(e){var pc=e.target.closest&&e.target.closest('.pic');if(pc&&(e.key==='Enter'||e.key===' ')){e.preventDefault();open(pc.closest('.card'))}});
$('pmX').addEventListener('click',shut);scrim.addEventListener('click',shut);
$('pmPrev').addEventListener('click',function(){go(-1)});$('pmNext').addEventListener('click',function(){go(1)});
body.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
  if(b.dataset.q){qty=Math.max(1,Math.min(9,qty+ +b.dataset.q));btn();return}
  if(b.id==='pmAdd')add()});
document.addEventListener('keydown',function(e){if(pm.hidden)return;
  if(e.key==='Escape'){shut();return}
  if(e.key==='ArrowLeft'){go(-1);return}
  if(e.key==='ArrowRight'){go(1);return}
  if(e.key==='Tab'){var f=Array.prototype.filter.call(panel.querySelectorAll('button:not([disabled])'),function(x){return x.offsetParent!==null});if(!f.length)return;var a=f[0],z=f[f.length-1];
    if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
var sx=null;stage.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});
stage.addEventListener('touchend',function(e){if(sx===null)return;var dx=e.changedTouches[0].clientX-sx;sx=null;if(Math.abs(dx)>60)go(dx<0?1:-1)});
window.addEventListener('hashchange',function(){if(!pm.hidden){pm.hidden=true;lock(false);busy=false;stage.style.visibility='visible'}});
})();
})();
