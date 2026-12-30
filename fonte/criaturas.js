/* ===== EXPANSÃO 1: 200 Ponlons orgânicos (20 famílias x 10) ===== */
// [plano do corpo, tipos (10), golpe básico, onde vive, nomes (10)]
const FAM=[
['raposa','fogo,fogo,fogo,sombrio,sombrio,fantasma,luz,luz,gelo,gelo','Mordida Ligeira','entre raízes mornas','Cinzelo,Brasurra,Vulpira,Umbrelo,Noitiz,Espreitora,Solzim,Auralis,Nevisco,Geadora'],
['serpente','veneno,veneno,veneno,agua,agua,dragao,terra,terra,planta,planta','Bote','enrolado em galhos úmidos','Silvim,Peçonhaz,Viperosa,Riacinho,Meandro,Leviarco,Arenzo,Dunvora,Cipozim,Lianaja'],
['passaro','voador,voador,voador,fogo,fogo,luz,raio,raio,gelo,gelo','Bicada','em ninhos no alto','Penugo,Alvoreco,Ventarau,Faisquim,Pirorum,Fenilume,Piustro,Trovoar,Friopio,Albatrino'],
['tartaruga','metal,metal,metal,agua,agua,terra,planta,planta,gelo,gelo','Cascada','devagar pelas margens','Parafim,Blindaco,Fortaleço,Concholo,Marescudo,Penhascudo,Musguim,Jardineço,Glacito,Iceberto'],
['peixe','agua,agua,agua,raio,raio,metal,veneno,veneno,luz,luz','Rabanada','nadando no ar e na água','Barbelo,Correnteza,Maremau,Choquim,Enguiaz,Sardaço,Baiacuo,Espinhudo,Lumbari,Faroleço'],
['cervo','planta,planta,fada,luz,luz,luz,gelo,gelo,terra,terra','Galhada','nas clareiras silenciosas','Corcim,Galhardo,Floracervo,Raiozim,Galhaluz,Aurorço,Flocorno,Cristalce,Saltarro,Montaraz'],
['besouro','inseto,inseto,metal,metal,metal,lutador,fogo,fogo,raio,raio','Chifrada','debaixo de folhas caídas','Besouco,Carapaz,Ferrobico,Limalho,Aceiro,Titanela,Brasouro,Forjinho,Zunelo,Voltaro'],
['mariposa','inseto,fada,fada,psiquico,psiquico,luz,gelo,gelo,veneno,sombrio','Asa Cortante','perto de qualquer lampião','Casulim,Veluda,Sedalina,Sonhosa,Mentasa,Luzidia,Brumela,Nevasca,Toxiela,Breuma'],
['sapo','agua,veneno,veneno,planta,planta,lutador,raio,agua,terra,terra','Linguada','nos charcos','Girinho,Coaxaz,Brejudo,Vitorim,Regaliz,Kungapo,Pulsapo,Aguaceiro,Lodito,Lamaçal'],
['felino','raio,raio,veloz,veloz,veloz,sombrio,fogo,lutador,luz,psiquico','Arranhada','caçando sombras no capim','Miustro,Eletrigre,Velocino,Disparelo,Relampuma,Penumbrix,Bragato,Panterruda,Clarigato,Misteriaz'],
['dragao','dragao,dragao,dragao,metal,metal,fogo,gelo,gelo,luz,sombrio','Garrada','em cavernas antigas','Dragonilho,Escamaur,Wyrmal,Ferrodraco,Açodrax,Magmiro,Boreazul,Invernax,Celestrax,Abissal'],
['medusa','agua,agua,psiquico,psiquico,fantasma,fantasma,raio,veneno,luz,fada','Chicotada','flutuando onde há neblina','Gelatim,Ondulume,Mentafloat,Cismar,Vaporim,Espectrela,Teslinha,Urtigaz,Lamparina,Bailara'],
['urso','normal,normal,lutador,lutador,gelo,gelo,terra,metal,planta,fogo','Patada','em tocas quentinhas','Ursito,Bonachão,Pugnurso,Muralho,Polarim,Nevurso,Tocaço,Bigorno,Melgueiro,Brasurso'],
['coruja','psiquico,sombrio,fantasma,luz,luz,metal,voador,voador,gelo,normal','Rasante','vigiando a noite','Curioto,Sapiensa,Assombruja,Vigilume,Oraculuz,Relojuja,Plumante,Altivolo,Nivuja,Pacorno'],
['escorpiao','veneno,veneno,terra,terra,metal,metal,fogo,sombrio,raio,dragao','Ferroada','sob a areia','Pinçudo,Aguilhaz,Areiano,Desertor,Cromalho,Serrilha,Lavrão,Tocaiano,Faiscorpo,Draguilhão'],
['morcego','sombrio,sombrio,sombrio,veneno,veneno,fantasma,psiquico,dragao,voador,raio','Guincho','de cabeça para baixo em grutas','Orelhito,Noctis,Vampirumo,Muriço,Pestasa,Ecoalma,Sonarim,Quiroraco,Planeio,Ultrassom'],
['caranguejo','agua,agua,agua,metal,metal,terra,lutador,fogo,gelo,luz','Tesourada','nas pedras da costa','Siriguito,Pinçamar,Rochaguejo,Latão,Cromaranha,Pedreguejo,Boxiri,Fervilha,Gelaguejo,Perolume'],
['cavalo','fogo,fogo,veloz,veloz,luz,luz,gelo,fada,planta,sombrio','Coice','galopando pelos planaltos','Potrilho,Crinardente,Galopim,Ventoupa,Alvacorne,Unilume,Cristrote,Encantrote,Capinhoto,Pesadelão'],
['broto','planta,planta,planta,fada,fada,veneno,luz,terra,inseto,gelo','Raizada','fingindo ser um arbusto','Mudinha,Arbustão,Bosqueiro,Petalim,Floresia,Cogutóxi,Girassolar,Tronquilho,Folhaneta,Azevinho'],
['espirito','fantasma,fantasma,sombrio,luz,luz,psiquico,fogo,gelo,metal,raio','Sopro','em ruínas esquecidas','Vultelho,Assustalma,Breuvor,Faulho,Serafino,Visionel,Fogofátuo,Friagem,Sinoalma,Estalim']];
const habitos=['coleciona sementes brilhantes','só dorme depois de ouvir a chuva','imita os sons que escuta','divide comida com quem está triste','desenha círculos no chão quando pensa','desafia o próprio reflexo','guarda uma pedrinha da sorte','acorda antes de todo mundo','se esconde para pregar sustos','acompanha viajantes perdidos'];
const temperos=['Valente','Sereno','Arisco','Carinhoso','Orgulhoso','Curioso','Teimoso','Sapeca','Sábio','Sonhador'];
FAM.forEach((f,k)=>{const tipos=f[1].split(','),nomes=f[4].split(',');for(let i=0;i<10;i++){const id=`q_${k}_${i}`;novos[id]=S[id]=[nomes[i],tipos[i]]}});
const infoQ=id=>{const[,k,i]=id.split('_').map(Number);return{k,i,f:FAM[k]}};
const ESTAGIO=[1,2,3,1,2,3,1,2,1,2];
// linhas: 0>1>2 (nível), 3>4 (nível) >5 (joia), 6>7 (amizade), 8>9 (ambiente)
const EVO={0:[1,'nivel',14],1:[2,'nivel',28],3:[4,'nivel',12],4:[5,'joia'],6:[7,'amizade',6],8:[9,'ambiente']};
const comoEvolui=id=>{if(!id.startsWith('q_'))return'';const{i}=infoQ(id),e=EVO[i];if(!e)return'Forma final da linha.';return`Evolui ${{nivel:`no nível ${e[2]}`,joia:`com uma joia de ${T[S[id][1]][0]}`,amizade:`após ${e[2]} vitórias juntos (amizade)`,ambiente:'ao vencer uma batalha no território da família'}[e[1]]}.`};
const evoBase=evolui;
evolui=function(m,joia){
 if(!m.id.startsWith('q_'))return evoBase(m,joia);
 const{k,i}=infoQ(m.id),e=EVO[i];if(!e)return'';
 const pode=e[1]==='nivel'?m.nv>=e[2]:e[1]==='joia'?joia:e[1]==='amizade'?(m.am||0)>=e[2]:B&&regiao()&&regiao().fam.includes(k);
 if(!pode)return'';const antes=S[m.id][0];m.id=`q_${k}_${e[0]}`;m.hp=maxhp(m);J.vistos[m.id]=1;return` ${antes} evoluiu para ${S[m.id][0]}!`;
};
const forteBase=forte;forte=id=>id.startsWith('q_')?ESTAGIO[infoQ(id).i]>1:forteBase(id);
const fichaBase=ficha;
ficha=id=>{const b=fichaBase(id);if(!id.startsWith('q_'))return{...b,hab:`${b.hab} · ${golpeDe(id).nome}`};const{k,i,f}=infoQ(id);
 return{...b,jeito:temperos[(i+k)%10].toLowerCase(),historia:`${S[id][0]} vive ${f[3]} e ${habitos[(i+k*3)%10]}. ${comoEvolui(id)}`,hab:`${f[2]} · ${hab[S[id][1]]} · ${golpeDe(id).nome}`}};

/* desenho orgânico com curvas (coordenadas de -50 a 50) */
// cada plano: atrás, corpo, frente, [olho x, y, tamanho, separação]
const PLANOS={
raposa:{a:['M14 22C40 34 52 6 40-22C38-6 30 4 14 6Z|c','M40-22C46-12 46 0 40 6C34-2 36-14 40-22Z|l'],b:'M-6-30C-2-40 6-44 16-46C14-34 18-28 16-20C26-10 20 2 10 6C24 14 24 34 16 40L4 40C8 30 0 28-4 40L-18 40C-22 28-18 14-12 6C-30 4-34-10-28-20C-32-30-32-40-30-46C-20-42-16-36-12-30C-10-31-8-31-6-30Z',f:['M-28-14C-20-2-4-2 8-14C6 4-4 10-10 8C-20 8-26-2-28-14Z|l','M-30-46C-24-42-22-37-21-32C-26-32-29-36-30-46Z|d','M16-46C10-42 8-37 7-32C12-32 15-36 16-46Z|d','M-13-7C-10-10-6-10-3-7C-5-3-11-3-13-7Z|e'],o:[-8,-17,5,17]},
serpente:{a:['M10 34C36 44 52 24 40 8C36 22 24 24 14 20Z|d'],b:'M-12-40C8-46 22-30 14-14C8-4-6 0 4 8C24 8 36 24 24 36C10 48-30 46-34 30C-36 18-24 14-14 18C-28 8-22-6-10-12C0-18-4-22-14-20C-32-18-40-36-12-40Z',f:['M-28 30C-14 40 12 40 24 30C16 44-18 46-28 30Z|l','M-8-6C-16 4-12 12 0 14C-10 6-6 0 2-4Z|l','M-30-22L-44-18L-36-23L-45-29L-30-27Z|a'],o:[-18,-31,5,14]},
passaro:{asa:'M10-2C30-30 46-26 50-14C42-14 44-6 36-6C40 2 32 6 26 4C28 12 16 14 8 12Z',a:['M6 26C20 34 34 30 44 42C28 40 30 48 14 40Z|d'],b:'M-4-38C14-40 22-24 16-10C28 4 24 28 6 34C-14 40-28 22-22 6C-24-2-22-8-18-12C-26-24-20-38-4-38Z',f:['M-18 8C-10 26 6 28 14 14C14 32-14 40-18 8Z|l','M-22-20C-30-20-38-16-40-10C-30-12-26-10-20-9Z|a','M-10 34L-14 46M-10 34L-6 46M6 33L4 46M6 33L12 45|t'],o:[-10,-23,5,15]},
tartaruga:{a:['M-30 20C-40 26-40 38-30 40L-18 38L-18 24Z|l','M26 22C40 24 42 38 32 40L20 38Z|l','M32 16C42 14 48 20 48 24C42 24 38 24 32 24Z|l'],b:'M-22 24C-30-8-4-30 16-26C34-22 44 0 38 24C20 36-6 36-22 24Z',f:['M-6-18C6-24 18-18 20-6C14 4 0 4-6-4C-10-8-10-14-6-18Z|l','M18-2C30-4 36 6 34 16C26 20 18 14 18-2Z|l','M-14 6C-4 4 8 10 8 24C-4 28-16 22-14 6Z|l','M-18 8C-22-8-44-12-46 4C-48 20-34 26-20 20Z|c'],o:[-37,3,4.5,13]},
peixe:{a:['M20 0C34-4 40-24 50-22C44-8 44 6 50 24C38 22 32 6 20 8Z|d','M-6-20C0-40 20-40 24-32C14-30 14-22 12-16Z|a','M-4 20C0 34 14 36 20 32C12 28 12 24 10 18Z|a'],b:'M-42 2C-36-20-8-30 12-18C22-12 28-4 30 2C26 14 8 26-12 24C-30 22-40 14-42 2Z',f:['M-40 6C-26 24 6 24 24 8C8 34-32 28-40 6Z|l','M-8 2C4-2 10 8 6 16C0 12-6 10-8 2Z|a','M-41 6C-36 8-32 8-30 6|t'],o:[-27,-6,6,14]},
cervo:{a:['M18 4C30 0 34 6 32 12C26 12 22 10 18 12Z|l'],b:'M-20-22C-24-34-10-40-2-32C4-34 10-34 14-30C8-24 4-22 2-18C4-8 8-4 16-2C32-2 30 14 26 20L28 44L20 44L16 24C8 28 0 28-4 26L-6 44L-14 44L-14 20C-20 12-20 0-16-8C-30-6-36-16-20-22Z',f:['M-12-34C-16-44-26-42-28-50C-20-48-18-50-18-52C-14-46-10-46-8-36Z|a','M-4-34C0-44 10-42 12-50C16-44 12-40 4-32Z|a','M-10 0C-4 8 0 16-4 24C-12 18-14 8-10 0Z|l','M-30-14C-26-18-22-16-22-12C-26-10-30-10-30-14Z|e'],o:[-15,-23,4,12]},
besouro:{a:['M-22 26L-36 40M-4 30L-6 44M16 28L28 42M30 16L44 26|t'],b:'M-20-12C-4-34 34-28 40 2C42 26 18 36-6 32C-24 28-30 6-20-12Z',f:['M6-25C2-6 6 14 14 32|t','M-6-18C4-22 0-10-8-8C-12-10-10-16-6-18Z|l','M-20-12C-36-10-44 6-36 20C-24 28-10 16-20-12Z|d','M-34-6C-44-20-44-34-34-44C-34-32-30-28-24-30C-32-24-32-14-26-8Z|a'],o:[-31,6,4.5,12]},
mariposa:{asa:'M8-6C24-44 52-40 48-14C46-2 34 2 26 2C44 6 44 30 30 34C18 36 10 22 8 10Z',marcaAsa:1,a:[],b:'M0-24C10-24 14-14 10-6C16 6 14 30 0 40C-14 30-16 6-10-6C-14-14-10-24 0-24Z',f:['M-8 12C-2 16 2 16 8 12M-8 22C-2 26 2 26 8 22|t','M-4-22C-8-36-18-42-24-38C-20-38-12-34-8-20Z|a','M4-22C8-36 18-42 24-38C20-38 12-34 8-20Z|a','M-10-6C-6 0 6 0 10-6C8 6-8 6-10-6Z|l'],o:[-5,-13,4,10]},
sapo:{a:['M-22 22C-44 14-48 36-36 40L-12 40Z|d','M22 22C44 14 48 36 36 40L12 40Z|d'],b:'M-32-6C-42-26-18-36-12-20C-4-24 6-24 12-20C18-36 42-26 32-6C42 14 30 36 0 36C-30 36-42 14-32-6Z',f:['M-24 12C-14 38 14 38 24 12C10 20-10 20-24 12Z|l','M-22 4C-8 14 8 14 22 4|t','M-18 26L-24 42L-14 40L-12 42L-10 30M18 26L24 42L14 40L12 42L10 30|t'],o:[-21,-18,7,42]},
felino:{a:['M18 26C40 34 46 14 38 2C34-6 40-16 48-12C44-28 24-18 30 0C34 12 28 18 16 14Z|c'],b:'M-24-20C-28-32-26-42-24-44C-18-40-14-36-12-32C-4-34 2-34 8-32C12-38 18-42 22-44C24-36 22-28 20-20C28-8 20 2 10 4C22 12 24 32 18 40L6 40L2 26L-4 40L-18 40C-22 28-18 12-10 4C-24 2-32-8-24-20Z',f:['M-10 8C-4 14 4 14 8 8C8 22-8 24-10 8Z|l','M-4-12C-2-14 2-14 4-12L0-8Z|d','M-6-6C-4-3-1-3 0-7C1-3 4-3 6-6|t','M-14-10L-34-13M-14-6L-32-2M14-10L34-13M14-6L32-2|t','M36 2C32-6 36-12 44-11C42-6 44-2 36 2Z|a'],o:[-10,-19,5,19]},
dragao:{asa:'M8-4C18-36 40-44 50-34C40-32 46-22 38-20C44-12 36-8 30-10C32 0 20 2 12 8Z',a:['M16 24C30 40 48 30 44 14L50 8L38 6L36 16C36 28 26 24 18 14Z|c'],b:'M-30-28C-24-40-8-40-2-30C6-24 4-16 0-12C16-8 24 8 20 22C22 30 20 36 24 40L8 40L4 30L-6 40L-20 40C-14 30-16 24-18 16C-20 4-16-6-12-12C-24-10-40-14-38-22C-38-26-34-28-30-28Z',f:['M-10-6C-18 6-16 24-6 30C4 24 2 6-10-6Z|l','M-12 6L-1 8M-13 16L0 17|t','M-14-37C-12-50-2-50 4-46C-4-44-4-40-4-34Z|a','M16-4L24-10L22 4L30 2L24 14|t','M-34-20C-32-22-30-20-32-18Z|d'],o:[-19,-28,4.5,13]},
medusa:{a:['M-22 4C-32 20-14 26-26 44M-8 8C-16 24 2 30-8 46M8 8C0 24 20 30 10 46M22 4C14 20 34 26 26 42|k'],b:'M-34 4C-40-24-18-40 0-40C18-40 40-24 34 4C28 12 22 2 16 10C10 16 4 4 0 8C-6 14-12 14-16 8C-22 2-28 14-34 4Z',f:['M-24-22C-18-34-4-36 2-34C-8-30-18-26-20-16C-24-14-26-18-24-22Z|l','M-6 0C-2 5 4 5 8 0|t'],o:[-11,-12,6,22]},
urso:{a:[],b:'M-28-24C-40-32-30-46-18-38C-6-46 8-46 18-38C30-46 40-32 28-24C32-14 28-4 22 0C36 6 38 28 28 34C32 40 28 44 16 42L8 34L-8 34L-16 42C-28 44-32 40-28 34C-38 28-36 6-22 0C-28-4-32-14-28-24Z',f:['M-12-14C-8-22 8-22 12-14C14-4-14-4-12-14Z|l','M-4-15C-2-18 2-18 4-15L0-11Z|d','M0-11L0-8M-5-7C-2-4 2-4 5-7|t','M-16 10C-8 2 8 2 16 10C18 28-18 28-16 10Z|l','M-28 6C-34 14-32 24-24 26M28 6C34 14 32 24 24 26|t'],o:[-11,-25,4.5,22]},
coruja:{asa:'M20-6C40-4 46 18 38 34C34 26 30 30 28 24C24 28 20 22 20 16Z',a:[],b:'M-30-44C-18-38-10-36 0-36C10-36 18-38 30-44C28-32 30-24 28-18C36 0 32 36 0 40C-32 36-36 0-28-18C-30-24-28-32-30-44Z',f:['M0-30C-10-34-28-30-26-14C-24 0-4 0 0-10C4 0 24 0 26-14C28-30 10-34 0-30Z|l','M-5-10C-2-12 2-12 5-10L0 0Z|a','M-14 12Q-10 18-6 12Q-2 18 2 12Q6 18 10 12M-10 22Q-6 28-2 22Q2 28 6 22|t','M-12 40L-14 47L-8 42L-4 47L-4 40M12 40L14 47L8 42L4 47L4 40|t'],o:[-12,-16,7,24]},
escorpiao:{a:['M14 8C44 4 48-28 28-40C18-46 8-38 12-28L20-32C20-36 26-36 30-32C40-20 32-6 12-4Z|c','M12-30L4-18L18-24Z|a','M-10 30L-22 44M2 32L0 46M14 30L22 44M24 24L38 36|t'],b:'M-20 8C-12-6 18-6 28 10C32 26 14 36-6 32C-22 30-28 18-20 8Z',f:['M-2-2C4 8 4 22-2 32M12-1C18 10 18 20 12 30|t','M-18 10C-30 8-34-2-30-10C-40-8-48-18-42-30C-40-20-34-20-32-22C-30-30-22-32-18-28C-26-24-22-16-20-14C-16-6-16 2-10 6Z|c','M-22 24C-34 26-40 34-36 44C-32 36-28 36-24 40C-18 36-18 30-14 26Z|c'],o:[-13,13,4.5,13]},
morcego:{asa:'M10-10C22-34 42-34 50-22C44-18 46-10 46-4C40-10 34-8 34 2C28-6 22-2 22 8C18 0 12 4 10 8Z',a:[],b:'M-14-20C-24-30-24-46-20-50C-12-44-8-34-6-28C-2-29 2-29 6-28C8-34 12-44 20-50C24-46 24-30 14-20C22-8 18 20 0 30C-18 20-22-8-14-20Z',f:['M-17-42C-13-38-11-34-10-29C-14-30-17-35-17-42ZM17-42C13-38 11-34 10-29C14-30 17-35 17-42Z|l','M-8 2C-4 8 4 8 8 2C8 18-8 18-8 2Z|l','M-6-4C-2 0 2 0 6-4M-3-2L-2 3L-1-1M3-2L2 3L1-1|t','M-6 28L-9 40M6 28L9 40|t'],o:[-7,-14,4.5,14]},
caranguejo:{a:['M-22 22L-40 30L-44 42M-16 28L-26 40L-26 46M22 22L40 30L44 42M16 28L26 40L26 46|t'],b:'M-30 8C-26-16 26-16 30 8C34 26 14 34 0 34C-14 34-34 26-30 8Z',f:['M-26 2C-34-4-40-10-38-18C-52-20-52-42-36-46C-40-34-34-30-30-34C-26-40-18-38-20-28C-22-20-28-18-30-16C-28-10-22-6-18-4Z|c','M26 2C34-4 40-10 38-18C52-20 52-42 36-46C40-34 34-30 30-34C26-40 18-38 20-28C22-20 28-18 30-16C28-10 22-6 18-4Z|c','M-18 18C-6 30 6 30 18 18C10 36-10 36-18 18Z|l','M-8 14C-3 19 3 19 8 14|t'],o:[-10,0,5.5,20]},
cavalo:{a:['M24 6C44 0 48 20 42 36C40 24 36 30 32 22C32 30 24 28 22 18Z|a'],b:'M-30-24C-22-36-12-36-6-32L-4-44L4-32C14-24 16-12 14-4C30-4 32 12 28 20L32 44L24 44L18 26C10 30 2 30-4 28L-8 44L-16 44L-14 20C-20 10-18 2-12-6C-16-8-20-10-22-8C-32-2-42-14-30-24Z',f:['M2-36C16-38 18-28 14-24C24-22 22-12 16-10C24-6 22 4 12 2C12-12 8-26 2-36Z|a','M-34-16C-31-18-28-16-30-13Z|d','M-16 44L-8 44M24 44L32 44|t'],o:[-17,-23,4,12]},
broto:{a:['M-20 8C-44 10-50-10-44-20C-40-8-30-10-18-2Z|p','M20 8C44 10 50-10 44-20C40-8 30-10 18-2Z|p','M0-22C-6-40-24-46-34-38C-22-38-18-22-4-18Z|p','M0-22C4-44 24-48 34-42C22-38 20-22 4-18Z|p'],b:'M-22-6C-18-24 18-24 22-6C28 10 22 26 26 36C20 34 18 44 10 38C6 46-6 46-10 38C-18 44-20 34-26 36C-22 26-28 10-22-6Z',f:['M-12 14C-6 6 6 6 12 14C14 30-14 30-12 14Z|l','M-6 8C-2 13 2 13 6 8|t','M0-30C-8-40 0-48 0-50C8-44 10-38 0-30Z|a'],o:[-9,-4,5,18]},
espirito:{a:['M-28 6C-48 4-48 22-40 26C-40 18-32 18-24 18ZM28 6C48 4 48 22 40 26C40 18 32 18 24 18Z|l'],b:'M0-46C6-34 28-30 28-4C28 14 20 22 24 34C14 30 16 46 4 44C8 38-4 36-6 44C-16 46-10 30-24 36C-18 24-28 14-28-4C-28-28-6-30 0-46Z',f:['M-18-14C-14-26-4-28 0-34C2-26 14-24 18-14C8-18-8-18-18-14Z|l','M-6 6C-3 14 3 14 6 6Z|d'],o:[-10,-6,5.5,20]}};
const misturaCor=(h,k)=>'#'+[1,3,5].map(i=>{const v=parseInt(h.slice(i,i+2),16);return Math.round(k>0?v+(255-v)*k:v*(1+k)).toString(16).padStart(2,'0')}).join('');
const cacheP={},pt=d=>cacheP[d]??=new Path2D(d);
function bichoQ(c,id,px,py,r,f,branco,alt){
 let k,i,P,est;if(alt)({k,i,P,est}=alt);else{const q=infoQ(id);k=q.k;i=q.i;P=PLANOS[q.f[0]];est=ESTAGIO[i]}const tp=S[id][1];
 const base=branco?'#ffffff':alt?.cor||misturaCor(T[tp][1],[0,-.12,-.22,.14,0,-.16,.08,-.1,.2,-.05][i]);
 const cor={c:base,d:misturaCor(base,-.38),l:misturaCor(base,.55),a:['#ffd45c','#ff7b9c','#7ae0ff','#b6f26b','#ffffff','#c79bff','#ff9a3d','#5eead4','#fca5a5','#fde047'][(i*3+k)%10],p:'#63c25a',e:'#ffffff'};
 const s=r/38*(.9+est*.1),anda=Math.sin(t/16+px*.05);
 c.save();c.translate(px,py+anda*r*.07);c.scale(f*s,s);
 c.fillStyle='rgba(0,0,0,.22)';c.fill(pt('M-34 46C-34 40 34 40 34 46C34 52-34 52-34 46Z'));
 c.lineJoin='round';c.lineCap='round';c.lineWidth=2.4;c.strokeStyle='#1b1a2e';
 const traco=(d,cl)=>{if(cl==='t'){c.stroke(pt(d));return}if(cl==='k'){c.lineWidth=7;c.stroke(pt(d));c.lineWidth=3.6;c.strokeStyle=cor.l;c.stroke(pt(d));c.strokeStyle='#1b1a2e';c.lineWidth=2.4;return}c.fillStyle=cor[cl];c.fill(pt(d));c.stroke(pt(d))};
 if(P.asa||(est===3&&!alt))for(const lado of[-1,1]){const d=P.asa||'M10-4C26-32 44-30 50-18C38-18 40-6 28-4C32 6 18 8 10 6Z';c.save();c.scale(lado,1);if(est>1||P.asaGrande)c.scale(1.12,1.12);c.rotate(Math.sin(t/(P.asa?7:14))*.14);const g=c.createLinearGradient(10,-20,50,20);g.addColorStop(0,cor.d);g.addColorStop(1,cor.a);c.fillStyle=g;c.fill(pt(d));c.stroke(pt(d));if(P.marcaAsa){c.fillStyle=cor.l;c.fill(pt('M30-22C36-28 44-22 38-14C32-10 26-16 30-22Z'));c.fill(pt('M28 16C34 12 36 24 28 26C22 24 22 18 28 16Z'))}c.restore()}
 c.save();c.rotate(Math.sin(t/22+k)*.04);for(const a of P.a)traco(...a.split('|'));c.restore();
 const g=c.createRadialGradient(-14,-20,2,0,0,58);g.addColorStop(0,cor.l);g.addColorStop(.45,base);g.addColorStop(1,cor.d);c.fillStyle=g;c.fill(pt(P.b));
 /* marcas presas dentro do corpo */
 c.save();c.clip(pt(P.b));c.globalAlpha=.75;const m=P.escamas||P.pelo?-1:(i+k)%5;c.strokeStyle=c.fillStyle=m%2?cor.d:cor.a;c.lineWidth=4;
 if(m===0)for(let n=0;n<4;n++)c.stroke(pt(`M-50 ${-14+n*15}C-20 ${-30+n*15} 14 ${2+n*15} 50 ${-16+n*15}`));
 if(m===1)for(const[a,b]of[[-12,18],[16,4],[10,26],[-20,-2],[22,-18]])c.fill(pt(`M${a} ${b}c6-5 12 0 8 6c-3 6-11 3-8-6z`));
 if(m===2)c.fill(pt('M-50 20C-28 6-16 32 0 16C16 2 28 30 50 12L50 60L-50 60Z'));
 if(m===3){c.stroke(pt('M14-40C2-16 28-4 8 12C-6 24 14 34 2 50'));c.stroke(pt('M30-20C20-8 34 4 24 16'))}
 if(m===4)for(let n=0;n<6;n++)c.stroke(pt(`M${-34+n*13} 40q3-14 12-16`));
 if(P.escamas){c.strokeStyle=cor.d;c.lineWidth=1.3;for(let b=-18;b<34;b+=9)for(let a=-12+(b%2?5:0);a<34;a+=10){c.beginPath();c.arc(a,b,5,-.9,.9);c.stroke()}}
 if(P.pelo==='pintas'){c.strokeStyle=cor.d;c.lineWidth=2.6;for(const[a,b]of[[-4,6],[10,-2],[20,10],[8,18],[-14,14],[22,24],[0,-20]]){c.beginPath();c.arc(a,b,3.2,.6,5.6);c.stroke()}}
 if(P.pelo==='listras'){c.fillStyle=cor.d;for(const d of['M-50 0L-18 6L-50 12Z','M-50 18L-20 24L-50 30Z','M50-2L16 4L50 12Z','M50 18L18 24L50 30Z','M-6-44L0-24L6-44Z'])c.fill(pt(d))}
 c.restore();c.lineWidth=2.4;c.strokeStyle='#1b1a2e';c.stroke(pt(P.b));
 for(const a of P.f)traco(...a.split('|'));
 const[ox,oy,or,sep]=P.o,pisca=(t+i*23+k*7)%180<7;
 for(const ex of[ox,ox+sep]){if(pisca){c.stroke(pt(`M${ex-or} ${oy}Q${ex} ${oy+or*.7} ${ex+or} ${oy}`));continue}
  c.fillStyle='#fff';c.beginPath();c.ellipse(ex,oy,or*.95,or*1.15,0,0,7);c.fill();c.stroke();c.fillStyle=misturaCor(cor.a,-.55);c.beginPath();c.ellipse(ex,oy+1,or*.62,or*.82,0,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(ex-or*.2,oy-or*.35,or*.28,0,7);c.fill();
  if([0,4].includes(i%5)&&est>1)c.stroke(pt(`M${ex-or*1.3} ${oy-or*(ex===ox?1.8:1.2)}L${ex+or*1.3} ${oy-or*(ex===ox?1.2:1.8)}`))}
 /* adereços de evolução */
 const topo=oy-or-9,cx=ox+sep/2;
 if(est>=2){c.fillStyle=cor.a;const d=[`M${cx-9} ${topo}C${cx-14} ${topo-14} ${cx-2} ${topo-10} ${cx} ${topo-18}C${cx+2} ${topo-8} ${cx+15} ${topo-14} ${cx+8} ${topo}Z`,`M${cx} ${topo}C${cx-16} ${topo-4} ${cx-12} ${topo-18} ${cx} ${topo-10}C${cx+12} ${topo-18} ${cx+16} ${topo-4} ${cx} ${topo}Z`,`M${cx-10} ${topo}Q${cx-2} ${topo-24} ${cx+12} ${topo-16}Q${cx} ${topo-14} ${cx+6} ${topo}Z`][i%3];c.fill(pt(d));c.stroke(pt(d))}
 if(est===3){c.strokeStyle=cor.a;c.lineWidth=2;for(let n=0;n<4;n++){const a=t/30+n*1.57;c.beginPath();c.arc(Math.cos(a)*46,Math.sin(a)*30,2.5,0,7);c.stroke()}}
 c.restore();
}
const bichoBase=bicho;
bicho=function(c,id,px,py,r,f=1,branco){id.startsWith('q_')?bichoQ(c,id,px,py,r,f,branco):bichoBase(c,id,px,py,r,f,branco)};
