/* ===== CLIMA: hora do dia e chuva (mudam só a aparência e o som, não os Ponlons) ===== */
const lePref=(k,p)=>{try{return localStorage.getItem(k)??p}catch(e){return p}};
const gravaPref=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
let modoHora=lePref('ponlons_hora','ciclo'),comChuva=lePref('ponlons_chuva','1')==='1',horaFixa=null,chuvaFixa=null;
const INICIO_CLIMA=Date.now();
function horaJogo(){ // no ciclo, um dia inteiro dura 12 minutos e começa de manhã
 if(horaFixa!==null)return horaFixa;
 if(modoHora==='dia')return 12;
 const d=new Date();if(modoHora==='real')return d.getHours()+d.getMinutes()/60;
 return(9+(Date.now()-INICIO_CLIMA)/30000)%24;
}
function intensidadeChuva(){
 if(chuvaFixa!==null)return chuvaFixa;
 if(!comChuva)return 0;
 const s=((Date.now()-INICIO_CLIMA)/1000)%420; // 80 s de chuva a cada 7 minutos
 return s<300?0:s<312?(s-300)/12:s<368?1:s<380?(380-s)/12:0;
}
const corN=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
// hora, cor do sol, luz do céu, luz do chão, alto do céu, horizonte
const HORAS=[
 [0,'#5a6fb4','#4a5890','#2c3258','#0b1030','#27336a'],[5,'#5a6fb4','#4a5890','#2c3258','#101540','#3a3f78'],
 [6.5,'#ffad6b','#8d86b0','#5a4a50','#4a62a8','#ffb98a'],[9,'#fff0d0','#8fb0e0','#6e6450','#4f97e8','#bfe4ff'],
 [15,'#fff0d0','#8fb0e0','#6e6450','#4f97e8','#bfe4ff'],[17.6,'#ff8c4a','#8c78a8','#5c4244','#3d4f96','#ff9d6e'],
 [19.5,'#6a78bc','#535f98','#30365e','#121846','#3c4480'],[24,'#5a6fb4','#4a5890','#2c3258','#0b1030','#27336a']].map(([h,...c])=>[h,c.map(corN)]);
const mistura=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k);
function ambiente(){
 const h=horaJogo();let n=0;while(h>HORAS[n+1][0])n++;
 const[h0,a]=HORAS[n],[h1,b]=HORAS[n+1],k=(h-h0)/(h1-h0);
 let[sol,ceu_,chao_,zen,hor]=a.map((c,i)=>mistura(c,b[i],k));
 const noite=h<5||h>19.5?1:h<7?(7-h)/2:h>17.5?(h-17.5)/2:0,ch=intensidadeChuva(),cinza=c=>mistura(c,[.42,.46,.55].map(v=>v*(1-noite*.65)),ch*.75);
 // o sol nasce de um lado e se põe do outro; à noite quem ilumina é a lua
 const ang=noite<1?(h-6)/12*3.1416:2.2,d=[Math.cos(ang)*.75,Math.max(.45,Math.sin(ang)),.45],l=Math.hypot(...d);
 return{h,noite,chuva:ch,dir:d.map(v=>v/l),sol:sol.map(v=>v*(1-ch*.65)),ceu:cinza(ceu_),chao:chao_,zenite:cinza(zen),horizonte:cinza(hor)};
}
