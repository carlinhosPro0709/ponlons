/* ===== VISUAL 3D: o jogo continua o mesmo; só o desenho muda (o 2D continua no menu) ===== */
(()=>{
const tela3=document.createElement('canvas'),gl=tela3.getContext('webgl',{antialias:true});
if(!gl)return; // aparelho sem 3D: fica no visual 2D
tela3.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%;border-radius:inherit';tela3.width=720;tela3.height=800;
cv.parentNode.insertBefore(tela3,cv);cv.style.position='relative';cv.style.zIndex=1;$('janela').style.zIndex=2;$('pkd').style.zIndex=1;
// o CSS do jogo pinta o fundo dos canvas: com o 3D aparecendo, o de cima precisa ficar transparente
const mostra=v=>{tela3.style.display=v?'block':'none';cv.style.background=v?'transparent':''};
tela3.style.background='transparent';mostra(false);
let ligado=true;try{ligado=localStorage.getItem('ponlons_3d')!=='0'}catch(e){}
/* níveis de gráficos: nitidez, contornos, quadros por segundo (um a cada "passo") e de quanto em quanto se repinta */
const GFX={baixo:{nome:'Baixo',larg:360,alt:400,contorno:false,passo:2,pintura:3},medio:{nome:'Médio',larg:540,alt:600,contorno:true,passo:1,pintura:2},alto:{nome:'Alto',larg:720,alt:800,contorno:true,passo:1,pintura:1}};
let nivel='alto',gfx=GFX.alto,verFPS=false;
function usaGraficos(n){nivel=GFX[n]?n:'alto';gfx=GFX[nivel];tela3.width=gfx.larg;tela3.height=gfx.alt}
try{usaGraficos(localStorage.getItem('ponlons_gfx'));verFPS=localStorage.getItem('ponlons_fps')==='1'}catch(e){}
/* ---------- motor ---------- */
const shader=(tp,src)=>{const s=gl.createShader(tp);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));return s};
function programa(vs,fs,atr_,uni){const p=gl.createProgram();gl.attachShader(p,shader(gl.VERTEX_SHADER,vs));gl.attachShader(p,shader(gl.FRAGMENT_SHADER,fs));gl.linkProgram(p);const l={prog:p};for(const a of atr_)l[a]=gl.getAttribLocation(p,a);for(const u of uni)l[u]=gl.getUniformLocation(p,u);return l}
const P1=programa(`attribute vec3 p,n,c;uniform mat4 PV,M;uniform mat3 N;uniform float borda;varying vec3 vn,vc;varying float d;
void main(){vn=normalize(N*n);vc=c;vec4 w=M*vec4(p,1.);if(borda>0.)w.xyz+=vn*borda;gl_Position=PV*w;d=gl_Position.w;}`,
`precision mediump float;uniform vec3 cor,ceu;uniform float liso,alfa,porVertice;uniform vec2 neblina;varying vec3 vn,vc;varying float d;
void main(){float l=dot(normalize(vn),normalize(vec3(.45,.8,.4)));float s=l>.55?1.08:l>.05?.88:.66;vec3 k=mix(cor,vc,porVertice)*mix(s,1.,liso);gl_FragColor=vec4(mix(k,ceu,clamp((d-neblina.x)/neblina.y,0.,1.)),alfa);}`,['p','n','c'],['PV','M','N','cor','ceu','liso','alfa','borda','porVertice','neblina']);
const P2=programa(`attribute vec3 p;attribute vec2 uv;uniform mat4 PV;varying vec2 v;void main(){v=uv;gl_Position=PV*vec4(p,1.);}`,
`precision mediump float;uniform sampler2D img;uniform float escuro;varying vec2 v;void main(){vec4 k=texture2D(img,v);if(k.a<.4)discard;gl_FragColor=vec4(k.rgb*escuro,1.);}`,['p','uv'],['PV','img','escuro']);
gl.enable(gl.DEPTH_TEST);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
const norm=v=>{const l=Math.hypot(...v)||1;return v.map(a=>a/l)};
function revolucao(perfil,lados){const tris=[],pt_=(k,a)=>{const[r,y,nr,ny]=perfil[k];return[[Math.cos(a)*r,y,Math.sin(a)*r],norm([Math.cos(a)*nr,ny,Math.sin(a)*nr])]};
 for(let k=0;k<perfil.length-1;k++)for(let i=0;i<lados;i++){const a=i/lados*6.2832,b=(i+1)/lados*6.2832,A=pt_(k,a),B_=pt_(k,b),Cc=pt_(k+1,b),D=pt_(k+1,a);tris.push([A,Cc,B_],[A,D,Cc])}return tris}
const perfilBola=n=>[...Array(n+1)].map((_,k)=>{const a=-1.5708+k/n*3.1416;return[Math.cos(a),Math.sin(a),Math.cos(a),Math.sin(a)]});
const CONE=[[0,-.5,0,-1],[1,-.5,0,-1],[1,-.5,1,.6],[0,.5,1,.6]],TUBO=[[0,-.5,0,-1],[1,-.5,0,-1],[1,-.5,1,0],[1,.5,1,0],[1,.5,0,1],[0,.5,0,1]];
const CAIXA=(()=>{const q=[];for(let e=0;e<3;e++)for(const s of[-1,1]){const u=(e+1)%3,w=(e+2)%3,p=(a,b)=>{const v=[0,0,0],n=[0,0,0];v[e]=s*.5;v[u]=a*.5;v[w]=b*.5;n[e]=s;return[v,n]};
 const f=[p(-1,-1),p(1,-1),p(1,1),p(-1,1)];if(s<0)f.reverse();q.push([f[0],f[1],f[2]],[f[0],f[2],f[3]])}return q})();
const rgb={};const cor=h=>{if(rgb[h])return rgb[h];let s=h;if(!/^#[0-9a-f]{6}$/i.test(s)){const m=/^#([0-9a-f])([0-9a-f])([0-9a-f])$/i.exec(s);s=m?'#'+m[1]+m[1]+m[2]+m[2]+m[3]+m[3]:'#888888'}return rgb[h]=[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)/255)};
function buffer(d){const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(d),gl.STATIC_DRAW);return{b,n:d.length/9}}
const malha=tris=>{const d=[];for(const t_ of tris)for(const v of t_)d.push(...v[0],...v[1],1,1,1);return buffer(d)};
// formas: a lista de triângulos (para juntar o cenário) e a malha pronta (para o que se mexe)
const forma=tris=>({tris,...malha(tris)});
const bola=forma(revolucao(perfilBola(8),14)),bolinha=forma(revolucao(perfilBola(4),7)),cone=forma(revolucao(CONE,10)),piramide=forma(revolucao(CONE,4)),pino=forma(revolucao(CONE,5)),tubo=forma(revolucao(TUBO,10)),caixa3=forma(CAIXA);
const mul=(a,b)=>{const r=new Array(16);for(let c=0;c<4;c++)for(let l=0;l<4;l++)r[c*4+l]=a[l]*b[c*4]+a[4+l]*b[c*4+1]+a[8+l]*b[c*4+2]+a[12+l]*b[c*4+3];return r};
function trs([px,py,pz],[rx,ry,rz]=[0,0,0],[sx,sy,sz]=[1,1,1]){const a=Math.cos(rx),b=Math.sin(rx),c=Math.cos(ry),d=Math.sin(ry),e=Math.cos(rz),f=Math.sin(rz);
 return[(c*e+d*b*f)*sx,a*f*sx,(-d*e+c*b*f)*sx,0,(-c*f+d*b*e)*sy,a*e*sy,(d*f+c*b*e)*sy,0,d*a*sz,-b*sz,c*a*sz,0,px,py,pz,1]}
function matNormal(M){const[a,b,c,,d,e,f,,g,i,j]=M,A=e*j-f*i,B_=f*g-d*j,Cc=d*i-e*g,det=a*A+b*B_+c*Cc||1;return[A/det,B_/det,Cc/det,(c*i-b*j)/det,(a*j-c*g)/det,(b*g-a*i)/det,(b*f-c*e)/det,(c*d-a*f)/det,(a*e-b*d)/det]}
let PV=null,ceu=cor('#9fd8ff'),neblina=[24,26];
function usa1(){gl.useProgram(P1.prog);for(const a of['p','n','c'])gl.enableVertexAttribArray(P1[a]);gl.uniformMatrix4fv(P1.PV,false,PV);gl.uniform3fv(P1.ceu,ceu);gl.uniform2fv(P1.neblina,neblina)}
function ponteiros(m){gl.bindBuffer(gl.ARRAY_BUFFER,m.b);for(const[k,a]of['p','n','c'].entries())gl.vertexAttribPointer(P1[a],3,gl.FLOAT,false,36,k*12)}
const IDENT=trs([0,0,0]),NID=[1,0,0,0,1,0,0,0,1];
function desenha(m,h,M,contorno=0,liso=0,alfa=1){
 gl.uniformMatrix3fv(P1.N,false,matNormal(M));gl.uniformMatrix4fv(P1.M,false,M);ponteiros(m);gl.uniform1f(P1.porVertice,0);
 if(contorno&&gfx.contorno){gl.enable(gl.CULL_FACE);gl.cullFace(gl.FRONT);gl.uniform1f(P1.borda,contorno);gl.uniform3fv(P1.cor,cor('#1b1a2e'));gl.uniform1f(P1.liso,1);gl.uniform1f(P1.alfa,1);gl.drawArrays(gl.TRIANGLES,0,m.n);gl.disable(gl.CULL_FACE)}
 gl.uniform1f(P1.borda,0);if(alfa<1){gl.enable(gl.BLEND);gl.depthMask(false)}
 gl.uniform3fv(P1.cor,cor(h));gl.uniform1f(P1.liso,liso);gl.uniform1f(P1.alfa,alfa);gl.drawArrays(gl.TRIANGLES,0,m.n);
 if(alfa<1){gl.disable(gl.BLEND);gl.depthMask(true)}
}
function desenhaFixo(m){gl.uniformMatrix3fv(P1.N,false,NID);gl.uniformMatrix4fv(P1.M,false,IDENT);ponteiros(m);gl.uniform1f(P1.porVertice,1);gl.uniform1f(P1.borda,0);gl.uniform1f(P1.liso,0);gl.uniform1f(P1.alfa,1);gl.drawArrays(gl.TRIANGLES,0,m.n)}
// junta peças num bloco só de cenário
function junta(d,f,h,M){const N=matNormal(M),c=cor(h);for(const tri of f.tris)for(const[[a,b,e],[u,v,w]]of tri){
 d.push(M[0]*a+M[4]*b+M[8]*e+M[12],M[1]*a+M[5]*b+M[9]*e+M[13],M[2]*a+M[6]*b+M[10]*e+M[14],N[0]*u+N[3]*v+N[6]*w,N[1]*u+N[4]*v+N[7]*w,N[2]*u+N[5]*v+N[8]*w,c[0],c[1],c[2])}}
/* ---------- peças assadas: o que se repete é montado uma vez e desenhado de um golpe só ---------- */
const assados=new Map();
function assado(chave,monta_){
 let m=assados.get(chave);
 if(m){assados.delete(chave);assados.set(chave,m);return m} // o mais usado vai para o fim da fila
 const d=[];monta_((f,c,q,s,ro)=>junta(d,f,c,trs(q,ro,s)));m=buffer(d);assados.set(chave,m);
 if(assados.size>90){const[k,v]=assados.entries().next().value;gl.deleteBuffer(v.b);assados.delete(k)}
 return m;
}
function desenhaAssado(m,M,contorno=0){
 gl.uniformMatrix3fv(P1.N,false,matNormal(M));gl.uniformMatrix4fv(P1.M,false,M);ponteiros(m);
 if(contorno&&gfx.contorno){gl.enable(gl.CULL_FACE);gl.cullFace(gl.FRONT);gl.uniform1f(P1.porVertice,0);gl.uniform1f(P1.borda,contorno);gl.uniform3fv(P1.cor,cor('#1b1a2e'));gl.uniform1f(P1.liso,1);gl.uniform1f(P1.alfa,1);gl.drawArrays(gl.TRIANGLES,0,m.n);gl.disable(gl.CULL_FACE)}
 gl.uniform1f(P1.porVertice,1);gl.uniform1f(P1.borda,0);gl.uniform1f(P1.liso,0);gl.uniform1f(P1.alfa,1);gl.drawArrays(gl.TRIANGLES,0,m.n);
}
/* ---------- desenhos 2D do jogo em pé no mundo 3D (todas as criaturas) ---------- */
const quad=gl.createBuffer(),texturas=new Map();
function textura(chave,larg,alt,pinta_,cada=3){
 let e=texturas.get(chave);
 if(!e){e={c:document.createElement('canvas'),tex:gl.createTexture(),quando:-99};e.c.width=larg;e.c.height=alt;e.g=e.c.getContext('2d');texturas.set(chave,e);
  gl.bindTexture(gl.TEXTURE_2D,e.tex);for(const[p,v]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,p,v)}
 e.visto=t;
 if(t-e.quando>=cada*gfx.pintura||t<e.quando){e.quando=t;e.g.setTransform(1,0,0,1,0,0);e.g.clearRect(0,0,larg,alt);pinta_(e.g);gl.bindTexture(gl.TEXTURE_2D,e.tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,e.c)}
 if(texturas.size>60)for(const[k,v]of texturas)if(t-v.visto>600){gl.deleteTexture(v.tex);texturas.delete(k)}
 return e.tex;
}
const POS2=gl.getAttribLocation(P2.prog,'p');
function plano(tex,cantos,escuro=1,[u0,v0,u1,v1]=[0,0,1,1]){ // cantos: supEsq, supDir, infDir, infEsq
 gl.useProgram(P2.prog);for(const k of['p','n','c'])gl.disableVertexAttribArray(P1[k]);gl.enableVertexAttribArray(POS2);gl.enableVertexAttribArray(P2.uv);
 const[a,b,c,d]=cantos,v=[...a,u0,v0,...b,u1,v0,...c,u1,v1,...a,u0,v0,...c,u1,v1,...d,u0,v1];
 gl.bindBuffer(gl.ARRAY_BUFFER,quad);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v),gl.DYNAMIC_DRAW);gl.vertexAttribPointer(POS2,3,gl.FLOAT,false,20,0);gl.vertexAttribPointer(P2.uv,2,gl.FLOAT,false,20,12);
 gl.uniformMatrix4fv(P2.PV,false,PV);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex);gl.uniform1i(P2.img,0);gl.uniform1f(P2.escuro,escuro);gl.drawArrays(gl.TRIANGLES,0,6);
 gl.disableVertexAttribArray(POS2);gl.disableVertexAttribArray(P2.uv);usa1();
}
const sombra=(px,pz,r,y=.04)=>desenha(bola,'#1b1a2e',trs([px,y,pz],undefined,[r,.02,r]),0,1,.28);
// recorte com espessura: camadas escuras atrás e a imagem na frente
function emPe(tex,px,py,pz,l,a,base=.12){
 const y0=py-a*base,y1=y0+a,camada=(z,e)=>plano(tex,[[px-l/2,y1,z],[px+l/2,y1,z],[px+l/2,y0,z],[px-l/2,y0,z]],e);
 for(const[d,e]of[[-.16,.45],[-.08,.6],[0,1]])camada(pz+d,e);
}
/* ---------- criaturas ---------- */
const E=(c,p,s,a,r)=>[bola,c,p,s,r,a],Co=(c,p,s,r,a)=>[cone,c,p,s,r,a],Tu=(c,p,s,r,a)=>[tubo,c,p,s,r,a];
const olhos=(px,y,z,r=.11)=>[-1,1].flatMap(s=>[E('#ffffff',[s*px,y,z],[r,r*1.25,r*.6],'pisca'),E('#1b1a2e',[s*px,y,z+r*.55],[r*.55,r*.75,r*.35],'pisca')]);
const MODELOS={
 chudar:{p:[E('#f2602a',[0,.55,0],[.48,.52,.45]),E('#ffd27a',[0,.48,.22],[.32,.38,.28]),E('#f2602a',[0,1.22,.1],[.44,.4,.4]),E('#f2602a',[0,1.1,.44],[.24,.18,.2]),...olhos(.17,1.32,.43),
  Co('#ffd23f',[-.22,1.66,0],[.1,.36,.1],[-.3,0,.35]),Co('#ffd23f',[.22,1.66,0],[.1,.36,.1],[-.3,0,-.35]),Co('#c4302a',[-.55,.85,-.2],[.12,.7,.38],[0,0,1.1],'asaE'),Co('#c4302a',[.55,.85,-.2],[.12,.7,.38],[0,0,-1.1],'asaD'),
  E('#f2602a',[-.26,.12,.12],[.18,.14,.24]),E('#f2602a',[.26,.12,.12],[.18,.14,.24]),E('#f2602a',[0,.34,-.48],[.2,.18,.25]),E('#f2602a',[0,.42,-.78],[.14,.13,.18]),Co('#ffb02e',[0,.72,-.95],[.17,.42,.17],[-.2,0,0],'chama'),Co('#fff07a',[0,.64,-.93],[.09,.24,.09],[-.2,0,0],'chama')]},
 asunfler:{voa:.35,p:[E('#35a8e0',[0,.7,0],[.5,.48,.62]),E('#d6f6ff',[0,.55,.18],[.38,.3,.45]),...olhos(.22,.86,.53,.13),E('#1b6f9f',[0,.62,.6],[.12,.05,.06]),
  Co('#1b6fb8',[0,1.28,-.05],[.08,.55,.32],[-.35,0,0]),Co('#7ff0ff',[-.6,.6,.1],[.07,.55,.3],[0,0,1.9],'asaE'),Co('#7ff0ff',[.6,.6,.1],[.07,.55,.3],[0,0,-1.9],'asaD'),E('#35a8e0',[0,.7,-.68],[.2,.2,.28],'cauda'),Co('#1b6fb8',[0,1,-1],[.07,.55,.28],[-.8,0,0],'cauda'),Co('#1b6fb8',[0,.42,-1],[.07,.55,.28],[3.9,0,0],'cauda')]},
 plomodov:{p:[E('#8fd46c',[0,.45,.05],[.55,.38,.62]),E('#2f8f46',[0,.68,-.1],[.6,.46,.58]),E('#8fd46c',[0,.82,.58],[.36,.34,.34]),...olhos(.15,.92,.86,.09),...[[-.4,.35],[.4,.35],[-.4,-.35],[.4,-.35]].map(([a,b])=>Tu('#6fae52',[a,.15,b],[.16,.32,.16])),
  Co('#4fdc6a',[-.28,1.3,-.12],[.14,.55,.3],[0,0,.7],'folha'),Co('#4fdc6a',[.28,1.3,-.12],[.14,.55,.3],[0,0,-.7],'folha'),E('#ff8ad8',[0,1.22,-.1],[.2,.17,.2]),E('#ffd23f',[0,1.36,-.1],[.09,.09,.09]),Co('#4fdc6a',[0,1.3,.55],[.08,.34,.15],[.5,0,0],'folha')]},
 piero:{voa:.55,p:[E('#8fb4f2',[0,.62,0],[.42,.5,.42]),E('#f4f4fa',[0,.52,.2],[.3,.36,.28]),E('#8fb4f2',[0,1.18,.08],[.34,.32,.32]),Co('#ffb02e',[0,1.12,.48],[.13,.32,.1],[1.5708,0,0]),...olhos(.14,1.26,.35,.09),Co('#5b7fd8',[0,1.62,-.02],[.09,.42,.18],[-.5,0,0]),
  Co('#e8f0ff',[-.82,.82,-.05],[.1,1.05,.34],[0,0,1.45],'asaE'),Co('#e8f0ff',[.82,.82,-.05],[.1,1.05,.34],[0,0,-1.45],'asaD'),Co('#5b7fd8',[0,.45,-.6],[.22,.6,.07],[-1.8,0,0]),Tu('#ffb02e',[-.14,.05,.02],[.05,.25,.05]),Tu('#ffb02e',[.14,.05,.02],[.05,.25,.05])]},
 normi:{p:[E('#e8c9a0',[0,.55,0],[.55,.55,.5]),E('#fff1d6',[0,.45,.25],[.38,.36,.3]),...olhos(.2,.74,.45,.12),E('#c9465f',[0,.54,.53],[.07,.04,.04]),Co('#c99a6a',[-.34,1.18,0],[.16,.52,.14],[0,0,.45]),Co('#c99a6a',[.34,1.18,0],[.16,.52,.14],[0,0,-.45]),E('#c99a6a',[-.26,.08,.15],[.18,.12,.24]),E('#c99a6a',[.26,.08,.15],[.18,.12,.24]),E('#fff1d6',[0,.5,-.55],[.18,.18,.18],'cauda')]}};
function modelo(id,px,py,pz,giro,esc,passo,flash,p_={sx:1,sy:1,rz:0,cab:0}){
 const d=MODELOS[id],alt=(d.voa||0)+(d.voa?Math.sin(t/20)*.1:Math.abs(Math.sin(passo))*.14),base=trs([px,py+alt*esc,pz],[0,giro,p_.rz],[esc*p_.sx,esc*p_.sy,esc*p_.sx]);
 const pescoco=mul(base,mul(trs([0,.95,0],[0,p_.cab*.6,p_.cab]),trs([0,-.95,0]))); // a cabeça se mexe sozinha
 for(const[m,c,p,s,r=[0,0,0],a]of d.p){let[rx,ry,rz]=r,q=p,e=s;const bate=Math.sin(t/(d.voa?7:20))*(d.voa?.4:.15),s_=t/60;
  if(a==='asaE')rz+=bate;if(a==='asaD')rz-=bate;if(a==='folha')rz+=Math.sin(s_*2+p[0]*5)*.12;if(a==='cauda')q=[p[0]+Math.sin(s_*4-p[2]*2)*.1,p[1],p[2]];if(a==='chama')e=[s[0]*(1+Math.sin(s_*17)*.15),s[1]*(1+Math.sin(s_*13)*.22),s[2]];if(a==='pisca'&&t%240<8)e=[s[0],s[1]*.12,s[2]];
  desenha(m,flash?'#ffffff':c,mul(p[1]>.95&&!a?.startsWith('asa')?pescoco:base,trs(q,[rx,ry,rz],e)),a==='chama'?0:.028,a==='chama'?1:0)}
}
const giros=new Map();
/* O desenho de cada Ponlon vira um boneco com volume (frente, costas e laterais arredondadas),
   que respira, mexe a cabeça, se inclina, pula e gira. */
const P3=programa(`attribute vec3 p,n;attribute vec2 uv;attribute float f;uniform mat4 PV,M;uniform mat3 N;uniform float cab,nec,tempo;varying vec2 v;varying vec3 vn;varying float lado,fundo;
void main(){vec3 q=p;float w=smoothstep(nec-.05,nec+.14,q.y);float a=cab*w;vec2 r=vec2(q.x,q.y-nec);q.x=mix(q.x,r.x*cos(a)-r.y*sin(a),w);q.y=mix(q.y,nec+r.x*sin(a)+r.y*cos(a),w);
 float ponta=smoothstep(.16,.42,abs(p.x))*(1.-w);q.y+=sin(tempo*.13)*.022*ponta;q.z+=sin(tempo*.09+p.y*7.)*.012*(1.-w);
 v=uv;vn=normalize(N*n);lado=f;fundo=abs(p.z);gl_Position=PV*M*vec4(q,1.);}`,
`precision mediump float;uniform sampler2D img;uniform vec3 verso;uniform float branco;varying vec2 v;varying vec3 vn;varying float lado,fundo;
void main(){vec4 k=texture2D(img,v);if(k.a<.45)discard;vec3 c=k.rgb;if(lado<0.)c=mix(c,verso,smoothstep(.0,.045,fundo));
 float l=dot(normalize(vn),normalize(vec3(.35,.55,.75)));c*=l>.55?1.06:l>.15?.94:.76;gl_FragColor=vec4(mix(c,vec3(1.),branco),1.);}`,['p','n','uv','f'],['PV','M','N','cab','nec','tempo','img','verso','branco']);
const relevos=new Map(),hexa=c=>'#'+c.map(a=>Math.round(a).toString(16).padStart(2,'0')).join('');
function relevo(chave,fonte,recorte){ // fonte: canvas já pintado; recorte: fração [largura, altura] só da cabeça
 let r=relevos.get(chave);if(r)return r;
 const W_=fonte.width,H_=fonte.height,d=fonte.getContext('2d').getImageData(0,0,W_,H_).data,al=(a,b)=>a<0||b<0||a>=W_||b>=H_?0:d[(b*W_+a)*4+3];
 let x0=W_,x1=0,y0=H_,y1=0;const cores=new Map();
 for(let b=0;b<H_;b+=2)for(let a=0;a<W_;a+=2)if(al(a,b)>120){x0=Math.min(x0,a);x1=Math.max(x1,a);y0=Math.min(y0,b);y1=Math.max(y1,b);
  const i=(b*W_+a)*4;if(d[i]+d[i+1]+d[i+2]>190&&d[i]+d[i+1]+d[i+2]<720){const q=(d[i]>>6)*16+(d[i+1]>>6)*4+(d[i+2]>>6),o=cores.get(q)||[0,0,0,0];o[0]+=d[i];o[1]+=d[i+1];o[2]+=d[i+2];o[3]++;cores.set(q,o)}}
 if(x1<=x0){x0=0;x1=W_;y0=0;y1=H_}
 // cor do corpo: a que mais aparece no meio do desenho; a segunda, a que mais aparece no resto
 const media=o=>[o[0]/o[3],o[1]/o[3],o[2]/o[3]],meio=new Map();
 for(let b=Math.round(y0+(y1-y0)*.42);b<y0+(y1-y0)*.82;b+=2)for(let a=Math.round(x0+(x1-x0)*.33);a<x0+(x1-x0)*.67;a+=2){const i=(b*W_+a)*4,soma_=d[i]+d[i+1]+d[i+2];
  if(d[i+3]>120&&soma_>190&&soma_<690){const q=(d[i]>>6)*16+(d[i+1]>>6)*4+(d[i+2]>>6),o=meio.get(q)||[0,0,0,0];o[0]+=d[i];o[1]+=d[i+1];o[2]+=d[i+2];o[3]++;meio.set(q,o)}}
 const top=[...cores.values()].sort((a,b)=>b[3]-a[3]).map(media),corpo=[...meio.values()].sort((a,b)=>b[3]-a[3])[0];
 const cor1=corpo?media(corpo):top[0]||[150,150,170],cor2=top.find(c=>Math.hypot(c[0]-cor1[0],c[1]-cor1[1],c[2]-cor1[2])>60)||cor1.map(c=>Math.min(255,c*1.3));
 if(recorte){const m=(x0+x1)/2,l=(x1-x0)*recorte[0]/2;x0=m-l;x1=m+l;y1=y0+(y1-y0)*recorte[1]}
 const passoG=4,nx=Math.ceil((x1-x0)/passoG)+2,ny=Math.ceil((y1-y0)/passoG)+2,ox=x0-passoG,oy=y0-passoG,W1=nx+1;
 const dist=new Float32Array(W1*(ny+1)),perto=new Uint8Array(W1*(ny+1));
 for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const a=Math.round(ox+i*passoG),b=Math.round(oy+j*passoG),dentro_=al(a,b)>120&&i>0&&j>0&&i<nx&&j<ny;
  dist[j*W1+i]=dentro_?99:0;perto[j*W1+i]=al(a,b)>40||al(a-3,b)>40||al(a+3,b)>40||al(a,b-3)>40||al(a,b+3)>40?1:0}
 const D=(i,j)=>i<0||j<0||i>nx||j>ny?0:dist[j*W1+i];
 for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++)if(dist[j*W1+i])dist[j*W1+i]=Math.min(D(i-1,j)+1,D(i,j-1)+1,D(i-1,j-1)+1.4,D(i+1,j-1)+1.4);
 for(let j=ny;j>=0;j--)for(let i=nx;i>=0;i--)if(dist[j*W1+i])dist[j*W1+i]=Math.min(dist[j*W1+i],D(i+1,j)+1,D(i,j+1)+1,D(i+1,j+1)+1.4,D(i-1,j+1)+1.4);
 const R=6.5,prof=(i,j)=>{const u=Math.min(D(i,j),R);return Math.sqrt(u*(2*R-u))*passoG*.8/W_};
 const v=[],ponto=(i,j,s)=>{const a=ox+i*passoG,b=oy+j*passoG,gx=(prof(i+1,j)-prof(i-1,j))*W_/(2*passoG),gy=(prof(i,j+1)-prof(i,j-1))*W_/(2*passoG),n=norm([-gx,gy,1*s]);
  v.push((a-(x0+x1)/2)/W_,(y1-b)/W_,prof(i,j)*s,n[0],n[1],n[2]*1,a/W_,b/H_,s)};
 for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){if(!(perto[j*W1+i]||perto[j*W1+i+1]||perto[(j+1)*W1+i]||perto[(j+1)*W1+i+1]))continue;
  for(const s of[1,-1])for(const[a,b]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]])ponto(i+a,j+b,s)}
 const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v),gl.STATIC_DRAW);
 r={b:buf,n:v.length/9,alt:(y1-y0)/W_,verso:cor1.map(c=>c*.9/255),cor1:hexa(cor1),cor2:hexa(cor2)};relevos.set(chave,r);
 if(relevos.size>80){const[k,o]=relevos.entries().next().value;gl.deleteBuffer(o.b);relevos.delete(k)}
 return r;
}
function desenhaRelevo(r,tex,M,cab=0,flash=false){
 gl.useProgram(P3.prog);for(const k of['p','n','c'])gl.disableVertexAttribArray(P1[k]);
 const A=[[P3.p,3,0],[P3.n,3,12],[P3.uv,2,24],[P3.f,1,32]];gl.bindBuffer(gl.ARRAY_BUFFER,r.b);
 for(const[l,n,o]of A){gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,n,gl.FLOAT,false,36,o)}
 gl.uniformMatrix4fv(P3.PV,false,PV);gl.uniformMatrix4fv(P3.M,false,M);gl.uniformMatrix3fv(P3.N,false,matNormal(M));
 gl.uniform1f(P3.cab,cab);gl.uniform1f(P3.nec,r.alt*.52);gl.uniform1f(P3.tempo,t);gl.uniform3fv(P3.verso,r.verso);gl.uniform1f(P3.branco,flash?.75:0);
 gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex);gl.uniform1i(P3.img,0);gl.drawArrays(gl.TRIANGLES,0,r.n);
 for(const[l]of A)gl.disableVertexAttribArray(l);usa1();
}
const faseDe=id=>{let n=0;for(const c of id)n=(n*31+c.charCodeAt(0))%97;return n/15};
function folha(id,frente,mega){ // o desenho do Ponlon, repintado enquanto ele pisca e se mexe
 const k=`b:${id}:${frente}:${mega?1:0}`;const tex=textura(k,160,160,g=>{mega?desenhaMega(g,id,80,92,34,frente):bicho(g,id,80,94,46,frente)});
 return{k,tex,c:texturas.get(k).c};
}
function criatura(id,px,py,pz,giro,esc,{passo=0,flash=false,frente=1,mega=false,pose:pp,dir=1,volta}={}){
 if(!S[id])return; // sobra de um quadro antigo, ao trocar de geração
 const p=pp||ocio(faseDe(id)),anda_=passo?Math.abs(Math.sin(passo))*.12:0,pulo=p.dy/40+anda_;
 const x_=px+dir*p.dx/40,y_=py+pulo*Math.min(1.3,esc),rz=-dir*p.rot+(passo?Math.sin(passo)*.07:0);
 sombra(x_,pz,.55*esc*Math.max(.55,1-pulo*.35),.04);
 if(MODELOS[id]&&!mega&&!S[id])return modelo(id,x_,y_,pz,giro+p.giro,esc,passo,flash,{...p,rz});
 const f=folha(id,frente,mega),r=relevo(f.k,f.c),e=2.5*esc,vira=(volta??Math.sin(t/53+faseDe(id))*.22)+p.giro;
 desenhaRelevo(r,f.tex,trs([x_,y_,pz],[0,vira,rz],[e*p.sx,e*p.sy,e*p.sx]),p.cab,flash);
}
/* ---------- pessoas (com a roupa escolhida) ---------- */
function gente(px,py,pz,giro,passo,camisa='#ff6b5c',r,{montado=false,sobre,pedala}={}){
 const sentado=pedala!==undefined,base=sobre||trs([px,sentado?py+.14:py+Math.abs(Math.sin(passo))*.06,pz],[0,giro,0]),h=r?.h||'';
 // os movimentos viram poucas posições fixas, para cada uma ser montada só uma vez
 const quadros=(v,n)=>(Math.round(v/6.2832*n)%n+n)%n,pp=passo?quadros(passo,12):-1,qa=sentado?quadros(pedala,16):-1,pano=r?.b==='capa'||r?.n==='cachecol';
 const vento=pano?Math.round((montado?.55+Math.sin(t/4)*.18:passo?.34+Math.sin(t/5)*.16:.16+Math.sin(t/13)*.05)*10)/10:0,asa=r?.b==='asas'?Math.round(Math.sin(t/7)*3)/3:0,balanco=r?.n==='cachecol'?Math.round(Math.sin(t/8)*3)/3:0;
 const chave=['g',camisa,h,r?.k,r?.e,r?.n,r?.f,r?.b,pp,montado?1:0,qa,vento,asa,balanco].join('|');
 desenhaAssado(assado(chave,p=>{
 const o=pp<0?0:Math.sin(pp*6.2832/12)*.6;
 const calca=CALCAS[r?.k]||'#2b3060';
 for(const s of[-1,1]){
  if(sentado){ // na bicicleta: coxa e canela seguem o pedal, mãos no guidão
   const a=qa*6.2832/16+(s>0?0:Math.PI),pe=[s*.17,.22+Math.sin(a)*.15,.12+Math.cos(a)*.15],q=[s*.13,.57,-.14],j=[s*.16,(q[1]+pe[1])/2+.1,(q[2]+pe[2])/2+.22];
   const seg=(u,v,r,cor_)=>{const d=[v[0]-u[0],v[1]-u[1],v[2]-u[2]],L=Math.hypot(...d)||1;p(tubo,cor_,[(u[0]+v[0])/2,(u[1]+v[1])/2,(u[2]+v[2])/2],[r,L,r],[Math.acos(d[1]/L),Math.atan2(d[0],d[2]),0])};
   seg(q,j,.11,calca);seg(j,pe,.09,calca);p(bola,'#3b2a20',pe,[.1,.07,.16]);seg([s*.3,1.04,.02],[s*.25,.82,.46],.08,camisa);p(bolinha,'#f0c29a',[s*.25,.8,.48],[.08,.08,.08]);
  }else if(montado){ // sentado: coxas abertas sobre as costas, canelas descendo pelos lados, mãos na frente
   p(tubo,calca,[s*.45,.52,.14],[.12,.62,.12],[-.35,0,s*1.32]);p(tubo,calca,[s*.76,.29,.26],[.1,.48,.1],[.12,0,-s*.08]);p(bola,'#3b2a20',[s*.78,.04,.31],[.11,.09,.17]);
   p(tubo,camisa,[s*.29,.86,.24],[.08,.56,.08],[-1.15,-s*.12,0]);p(bolinha,'#f0c29a',[s*.24,.74,.5],[.08,.08,.08]);
  }else{p(tubo,calca,[s*.14,.27,Math.sin(s*o)*.14],[.11,.55,.11],[-s*o,0,0]);p(bola,'#3b2a20',[s*.14,.04,Math.sin(s*o)*.3+.05],[.12,.08,.17]);
   p(tubo,camisa,[s*.36,.8,-Math.sin(s*o)*.1],[.08,.48,.08],[s*o,0,s*.18]);p(bolinha,'#f0c29a',[s*.41,.56,-Math.sin(s*o)*.24],[.08,.08,.08])}
 }
 p(tubo,camisa,[0,.82,0],[.27,.6,.22]);p(bola,'#f0c29a',[0,1.38,0],[.3,.3,.3]);p(bola,'#5a3a24',[0,1.46,-.06],[.31,.24,.3]);
 for(const s of[-1,1])p(bola,'#1b1a2e',[s*.11,1.38,.28],[.035,.055,.03]);
 if(h===''){p(bola,'#ffcf3f',[0,1.56,0],[.32,.17,.32]);p(caixa3,'#ffcf3f',[0,1.52,.33],[.36,.06,.28])}
 if(h==='gorro'){p(cone,'#d9334a',[0,1.84,-.05],[.33,.6,.33],[-.3,0,0]);p(tubo,'#ffffff',[0,1.57,0],[.34,.1,.34]);p(bola,'#ffffff',[0,2.1,-.14],[.09,.09,.09])}
 if(h==='cartola'){p(tubo,'#1b1a2e',[0,1.88,0],[.24,.45,.24]);p(tubo,'#1b1a2e',[0,1.63,0],[.4,.05,.4]);p(tubo,'#d9334a',[0,1.72,0],[.25,.1,.25])}
 if(h==='orelhas')for(const s of[-1,1])p(cone,'#ff9a4d',[s*.2,1.82,0],[.12,.4,.1],[0,0,-s*.3]);
 if(h==='coroa')for(let k=0;k<6;k++)p(piramide,'#7ff0ff',[Math.cos(k*1.047)*.2,1.76,Math.sin(k*1.047)*.2],[.09,.3,.09]);
 if(h==='aureola')for(let k=0;k<12;k++)p(bolinha,'#ffe66d',[Math.cos(k*.524)*.3,1.92,Math.sin(k*.524)*.3],[.05,.04,.05]);
  if(r?.h==='palha'){p(tubo,'#d9a84a',[0,1.62,0],[.52,.05,.52]);p(bola,'#f0c46a',[0,1.66,0],[.3,.24,.3]);p(tubo,'#d9334a',[0,1.68,0],[.31,.07,.31])}
 if(h==='gato'){p(bola,'#6b4a9a',[0,1.54,-.02],[.33,.2,.33]);for(const s of[-1,1]){p(cone,'#6b4a9a',[s*.2,1.76,0],[.12,.28,.09],[0,0,-s*.35]);p(bolinha,'#ff9ac8',[s*.2,1.73,.07],[.05,.08,.03])}}
 if(h==='mago'){p(tubo,'#2b357f',[0,1.62,0],[.45,.05,.45]);p(cone,'#3d4ab8',[0,2.02,-.05],[.3,.82,.3],[-.14,0,0]);p(bolinha,'#ffe66d',[0,1.86,.21],[.08,.08,.04])}
 if(h==='fones'){for(let k=0;k<9;k++){const a=k*.3927;p(bolinha,'#22203a',[Math.cos(a)*.33,1.4+Math.sin(a)*.34,0],[.06,.06,.06])}for(const s of[-1,1])p(bola,'#5fe0c0',[s*.33,1.37,0],[.09,.14,.13])}
 if(r?.b==='asas'){const bate_=asa*.3;for(const s of[-1,1]){p(bola,'#ff8ad8',[s*.52,1.18,-.3],[.42,.34,.04],[0,s*(.35+bate_),s*.45]);p(bola,'#ffd36a',[s*.4,.68,-.3],[.26,.22,.04],[0,s*(.35+bate_),-s*.3])}}
 if(r?.e==='listras')for(const y of[.72,.9])p(tubo,'#ffffff',[0,y,0],[.28,.05,.23]);
 if(r?.e==='coracao'){for(const s of[-1,1])p(bolinha,'#ff3d6e',[s*.05,.9,.22],[.07,.07,.04]);p(bolinha,'#ff3d6e',[0,.83,.22],[.06,.07,.04])}
 if(r?.e==='estrela'){p(bolinha,'#ffe66d',[0,.88,.23],[.06,.13,.03]);p(bolinha,'#ffe66d',[0,.88,.23],[.13,.06,.03])}
 if(r?.e==='lavanda'){for(const[a,b]of[[0,.97],[-.06,.89],[.06,.89],[0,.82]])p(bolinha,'#c9a6ff',[a,b,.22],[.055,.055,.035]);p(caixa3,'#3a9a48',[0,.72,.22],[.02,.14,.02])}
 if(r?.n==='gravata'){for(const s of[-1,1])p(bola,'#d9334a',[s*.08,1.08,.24],[.09,.06,.04]);p(bolinha,'#8f1f22',[0,1.08,.27],[.04,.04,.03])}
 if(r?.f==='bigode')for(const s of[-1,1])p(bola,'#3b2414',[s*.08,1.27,.29],[.1,.035,.035],[0,0,-s*.25]);
 if(r?.f==='oculos')for(const s of[-1,1])p(caixa3,'#1b1a2e',[s*.11,1.38,.31],[.16,.11,.03]);
 if(r?.f==='estrela')p(piramide,'#ff5a9a',[.17,1.29,.27],[.07,.1,.03]);
 if(r?.n==='cachecol'){p(tubo,'#2fbf8f',[0,1.13,0],[.3,.14,.27]);p(caixa3,'#2fbf8f',[.12,.9,.25+vento*.12],[.14,.42,.06],[-vento*.6,0,balanco*.08])}
 if(r?.n==='medalha'){for(const s of[-1,1])p(caixa3,'#4a5cd0',[s*.06,1,.22],[.045,.26,.025],[0,0,s*.42]);p(bolinha,'#ffcf3f',[0,.86,.25],[.1,.1,.045])}
 if(r?.b==='capa'){p(caixa3,'#c4202f',[0,1.07-Math.cos(vento)*.48,-.24-Math.sin(vento)*.48],[.62,.96,.05],[vento,0,0]);p(bolinha,'#ffe66d',[0,1.08,-.23],[.07,.07,.07])}
 if(r?.b==='mochila')p(caixa3,'#8a5a36',[0,.85,-.32],[.42,.46,.22]);
 }),base,.025);
}
/* ---------- bicicleta: rodas que giram, quadro, selim, guidão e pedais ---------- */
function bike3(px,pz,giro,k,roda){
 const cor_=BIKES[k][3],qa=(Math.round(roda/6.2832*20)%20+20)%20,pedal_=qa*6.2832/20,raios=qa*1.0472*4/20;
 desenhaAssado(assado('b|'+cor_+'|'+qa,p=>{
  const seg=(u,v,r,c)=>{const d=[v[0]-u[0],v[1]-u[1],v[2]-u[2]],L=Math.hypot(...d)||1;p(tubo,c,[(u[0]+v[0])/2,(u[1]+v[1])/2,(u[2]+v[2])/2],[r,L,r],[Math.acos(d[1]/L),Math.atan2(d[0],d[2]),0])};
  for(const z of[-.62,.66]){const ponto=(a,r)=>[0,.36+Math.sin(a)*r,z+Math.cos(a)*r];
   for(let n=0;n<12;n++)seg(ponto(n*.5236,.34),ponto((n+1)*.5236,.34),.055,'#1b1a2e');
   for(let n=0;n<3;n++){const a=raios+n*1.047;seg(ponto(a,.31),ponto(a+Math.PI,.31),.018,'#c8ced8')}}
  const tras=[0,.36,-.62],eixo=[0,.36,.12],selim=[0,.68,-.18],frente=[0,.36,.66],gui=[0,.8,.48];
  for(const[u,v]of[[tras,eixo],[eixo,selim],[selim,tras],[selim,gui],[eixo,gui],[gui,frente]])seg(u,v,.05,cor_);
  p(bola,'#1b1a2e',[0,.71,-.2],[.11,.055,.2]);seg([-.3,.84,.48],[.3,.84,.48],.035,'#1b1a2e');seg(gui,[0,.84,.48],.035,'#1b1a2e');
  for(const s of[-1,1]){const a=pedal_+(s>0?0:Math.PI),pe=[s*.17,.36+Math.sin(a)*.15,.12+Math.cos(a)*.15];seg(eixo,pe,.03,'#8a90a8');p(caixa3,'#1b1a2e',pe,[.16,.045,.09])}
 }),trs([px,0,pz],[0,giro,0]),.02);
}
/* ---------- ave de montaria: corpo, asas em duas partes e cauda nas cores do Ponlon, com o rosto dele ---------- */
function ave(id,px,py,pz,giro,esc,inclina=0,roupa,camisa){
 const f=folha(id,1,emMegaVoo(id)),r=relevo(f.k,f.c),rosto=relevo('cab:'+f.k,f.c,[.62,.56]),bate=Math.sin(t/5),a=bate*.55,c1=r.cor1,c2=r.cor2;
 const base=trs([px,py-bate*.09*esc,pz],[Math.sin(t/5+1)*.05,giro,inclina],[esc,esc,esc]),p=(m,c,q,s,ro,pai=base,o=.03)=>desenha(m,c,mul(pai,trs(q,ro,s)),o);
 p(bola,c1,[0,0,0],[.7,.52,1.12]);p(bola,c2,[0,-.17,.18],[.52,.4,.86]);
 p(bola,c1,[0,.2,.92],[.38,.36,.42]);p(bola,c1,[0,.48,1.28],[.45,.43,.4]);
 for(const s of[-1,1]){
  const asa=mul(base,trs([s*.55,.14,.08],[0,0,s*a]));p(bola,c1,[s*.55,0,0],[.66,.085,.52],undefined,asa);
  const ponta=mul(asa,trs([s*1.08,0,-.04],[0,0,s*Math.sin(t/5-.9)*.6]));p(bola,c2,[s*.55,0,-.06],[.68,.06,.38],undefined,ponta);
  for(let n=0;n<3;n++)p(cone,c2,[s*(.45+n*.3),0,-.44],[.11,.5,.045],[-1.5708,0,0],ponta,.015);
  p(tubo,'#ffb02e',[s*.24,-.5,-.25],[.06,.3,.06],[-1.1,0,0]);
 }
 for(const s of[-1,0,1])p(cone,s?c1:c2,[s*.25,.06+Math.sin(t/9)*.04,-1.34],[.2,.85,.07],[-1.5708,s*.3,0]);
 const alt=rosto.alt,e=1.05/Math.max(alt,.34);
 desenhaRelevo(rosto,f.tex,mul(base,trs([0,.68-alt*e/2,1.82],[-.32,0,Math.sin(t/23)*.06],[e,e,e])),Math.sin(t/29)*.12);
 gente(0,0,0,0,0,camisa,roupa,{montado:true,sobre:mul(base,trs([0,-.05+Math.sin(t/5-.5)*.025,-.12],[.1,0,0]))});
}
const emMegaVoo=()=>false; // no passeio o Ponlon voa na forma normal
/* ---------- cenário em blocos ---------- */
const U=1.4,BL=13,blocos=new Map();
let marca='';
const chao3=(g,i,j,base)=>g?g.chao[(i+j)%2]:base;
function monta(bi,bj){
 const d=[],p=(f,h,pos,esc,rot)=>junta(d,f,h,trs(pos,rot,esc));
 for(let j=bj*BL;j<Math.min(H,(bj+1)*BL);j++)for(let i=bi*BL;i<Math.min(W,(bi+1)*BL);i++){
  const k=mapa[j][i],g=regiaoEm(i,j),px=(i+.5)*U,pz=(j+.5)*U,s=((i*7+j*13)%10)/10;
  let c=chao3(g,i,j,(i+j)%2?'#77c95f':'#70c259');
  if(k==='P'||k==='D')c=(i+j)%2?'#e3c98f':'#dcc08a';if(k==='s')c=(i+j)%2?'#edd28a':'#e8ca7e';if(k==='n')c=(i+j)%2?'#eef6ff':'#e2eefb';
  if(k==='W'){p(caixa3,(i+j)%2?'#3d9be9':'#3a94e0',[px,-.42,pz],[U,.6,U]);if((i*3+j)%5===0)p(caixa3,'#bfe9ff',[px+(s-.5)*.5,-.1,pz],[.6,.02,.09]);continue}
  p(caixa3,c,[px,-.5,pz],[U,1,U]);
  if(ehPonte(i,j)){const vert=mapa[j-1]?.[i]==='P'||mapa[j+1]?.[i]==='P';p(caixa3,'#b98a4e',[px,.02,pz],[U,.08,U]);for(let n=-2;n<=2;n++)p(caixa3,'#7a5228',[px+(vert?0:n*.3),.07,pz+(vert?n*.3:0)],[vert?U:.04,.02,vert?.04:U]);
   for(const s_ of[-1,1])if(mapa[j+(vert?0:s_)]?.[i+(vert?s_:0)]==='W'){p(caixa3,'#8a5a2a',[px+(vert?s_*.66:0),.42,pz+(vert?0:s_*.66)],[vert?.08:U,.09,vert?U:.08]);p(tubo,'#7a4a2a',[px+(vert?s_*.66:0),.22,pz+(vert?0:s_*.66)],[.07,.45,.07])}}
  if(k==='g'){const cg=g?g.mato:'#2f9a4a';for(const[a,b,h_]of[[-.45,-.35,.45],[-.1,-.45,.55],[.35,-.3,.4],[-.3,.05,.6],[.12,.02,.45],[.45,.15,.55],[-.42,.42,.5],[0,.36,.62],[.36,.45,.42]])p(pino,cg,[px+a,h_/2,pz+b],[.085,h_,.085],[0,0,(a+b)*.3]);
   if(g?.camara!==undefined)p(bolinha,'#c9c0b0',[px+s-.5,.1,pz],[.2,.14,.2])}
  if(k==='T'||k==='F'){
   const c1=g?g.arv[0]:'#2f8f46',c2=g?g.arv[1]:'#45a85a',e=.85+s*.35;
   if(g?.camara!==undefined){p(pino,c1,[px,.8*e,pz],[.75,1.6*e,.75],[0,s*6,0]);p(pino,c2,[px+.3,.45,pz+.2],[.4,.9,.4])}
   else if(g?.n==='Santuário dos Cristais'){const cr=['#7ff0ff','#c98aff','#ff8ad8'][(i+j*2)%3];p(piramide,c1,[px,.8*e,pz],[.6,1.6*e,.6]);if((i+j)%3===0)p(piramide,cr,[px+.3,.55,pz+.3],[.3,1.1,.3],[0,0,-.25])}
   else{p(tubo,'#7a4a2a',[px,.45*e,pz],[.16,.9*e,.16]);p(bolinha,c1,[px,1.3*e,pz],[.72*e,.68*e,.72*e],[0,s*6,0]);p(bolinha,g?c2:'#45a85a',[px+.08,1.85*e,pz+.05],[.44*e,.42*e,.44*e])}}
  else if(k==='.'&&!g&&(i*31+j*17)%23===0)p(bolinha,['#ff8ad8','#ffffff','#ffd23f'][(i+j)%3],[px+s-.5,.07,pz-s+.5],[.11,.07,.11]);
 }
 for(const c of casas){
  if(Math.floor(c.i/BL)!==bi||Math.floor(c.j/BL)!==bj)continue;
  const w=c.w*U,prof=c.h*U,px=(c.i+c.w/2)*U,pz=(c.j+c.h/2)*U,[teto,,parede]=TC[c.t],porta=(c.di+.5)*U,fz=pz+prof/2;
  if(c.t==='sino'){for(const[a,b,r,a_]of[[-1.2,0,2,2.6],[1,-.3,1.8,2.1],[0,.2,1.5,3]])p(bolinha,a_>2.5?'#737886':'#6b6f7c',[px+a,.7,pz+b],[r,a_*.75,prof*.5]);p(caixa3,'#15111f',[porta,.65,fz-.05],[.9,1.3,.2]);continue}
  if(c.t==='estadio'){ // oval branco como um grande estádio, com cadeiras azuis e amarelas e gramado
   const rx=w/2+.7,rz=prof/2+.3,N=34,fr=Math.PI/2;
   for(let n=0;n<N;n++){const a=n/N*6.2832,ex=Math.cos(a),ez=Math.sin(a),ang=-Math.atan2(ez*rx,ex*rz),larg=Math.hypot(rx*ez,rz*ex)*6.2832/N+.12;
    const naPorta=ez>.9&&Math.abs(ex*rx+px-porta)<1.3;
    if(!naPorta){p(caixa3,n%2?'#e8ecf6':'#cdd4e4',[px+ex*rx,1.15,pz+ez*rz],[.35,2.3,larg],[0,ang,0]);p(bolinha,n%3?'#8a6ac0':'#b48ae8',[px+ex*(rx+.2),.5,pz+ez*(rz+.2)],[.18,.4,.18])}
    p(caixa3,'#ffffff',[px+ex*(rx-.1),2.65,pz+ez*(rz-.1)],[.85,.16,larg],[0,ang,0]);
    p(caixa3,'#3d7be9',[px+ex*(rx-.8),.9,pz+ez*(rz-.8)],[.7,.3,larg*.85],[0,ang,0]);p(caixa3,'#ffd23f',[px+ex*(rx-1.4),.45,pz+ez*(rz-1.4)],[.6,.25,larg*.7],[0,ang,0])}
   p(tubo,'#4aaa58',[px,.06,pz],[rx-1.7,.1,rz-1.7]);p(tubo,'#ffffff',[px,.12,pz],[.7,.04,.7]);p(tubo,'#4aaa58',[px,.14,pz],[.6,.04,.6]);
   for(const a of[-1,1]){p(tubo,'#e8e0d0',[porta+a*.9,1,pz+rz],[.14,2,.14]);p(bolinha,teto,[porta+a*.9,2.2,pz+rz],[.3,.3,.3])}
   continue}
  p(caixa3,parede,[px,1.15,pz-.05],[w-.25,2.3,prof-.25]);p(piramide,teto,[px,3.1,pz-.05],[w*.72,1.7,prof*.78],[0,.7854,0]);p(caixa3,teto,[px,2.3,pz-.05],[w,.18,prof]);
  p(caixa3,'#7a4a21',[porta,.72,fz-.1],[.85,1.44,.1]);p(bolinha,'#ffd23f',[porta+.25,.72,fz],[.07,.07,.07]);
  for(const a of[-1,1]){const jx=porta+a*(w*.3);p(caixa3,'#8fd3ff',[jx,1.3,fz-.12],[.65,.65,.08]);p(caixa3,'#1b1a2e',[jx,1.3,fz-.08],[.06,.65,.04])}
  if(c.t==='cura'){p(caixa3,'#e0364f',[porta,1.95,fz-.04],[.6,.18,.08]);p(caixa3,'#e0364f',[porta,1.95,fz-.04],[.18,.6,.08])}
  if(c.t==='amarela'){for(let n=0;n<8;n++)p(caixa3,n%2?'#ffffff':'#ffc800',[px-w/2+(n+.5)*w/8,1.85,pz+prof/2+.18],[w/8,.1,.6],[.3,0,0]);
   p(tubo,'#ffc800',[px,4.55,pz],[.62,.16,.62],[1.5708,0,0]);p(piramide,'#ffffff',[px,4.55,pz+.12],[.3,.55,.1]);p(tubo,'#8a6a00',[px,3.95,pz],[.1,.7,.1])}
  if(c.t!=='casa'&&c.t!=='cura'&&c.t!=='loja'&&c.t!=='amarela')for(const a of[-1,1]){p(tubo,'#e8e0d0',[porta+a*.75,.85,fz],[.14,1.7,.14]);p(bolinha,teto,[porta+a*.75,1.85,fz],[.22,.22,.22])}
 }
 return buffer(d);
}
function cenario(px,pz){
 const m=[GER,H,J?.sino?1:0,casas.length,mapa[10].join('')].join('|');
 if(m!==marca){marca=m;for(const b of blocos.values())gl.deleteBuffer(b.b);blocos.clear()}
 const ci=Math.floor(px/U/BL),cj=Math.floor(pz/U/BL);
 for(let bj=cj-2;bj<=cj+1;bj++)for(let bi=ci-1;bi<=ci+1;bi++){const a=bi,b=bj;if(a<0||b<0||a*BL>=W||b*BL>=H)continue;
  const k=a+','+b;let bloco=blocos.get(k);if(!bloco){bloco=monta(a,b);blocos.set(k,bloco)}bloco.visto=t;desenhaFixo(bloco)}
 if(blocos.size>24)for(const[k,b]of blocos)if(t-b.visto>300){gl.deleteBuffer(b.b);blocos.delete(k)}
}
/* ---------- câmera ---------- */
function persp(fov,asp,n=.5,f=90){const k=1/Math.tan(fov/2);return[k/asp,0,0,0,0,k,0,0,0,0,(f+n)/(n-f),-1,0,0,2*f*n/(n-f),0]}
function olha(o,a){const z=norm([o[0]-a[0],o[1]-a[1],o[2]-a[2]]),px=norm([z[2],0,-z[0]]),y=[z[1]*px[2]-z[2]*px[1],z[2]*px[0]-z[0]*px[2],z[0]*px[1]-z[1]*px[0]],p=v=>-(v[0]*o[0]+v[1]*o[1]+v[2]*o[2]);
 return[px[0],y[0],z[0],0,px[1],y[1],z[1],0,px[2],y[2],z[2],0,p(px),p(y),p(z),1]}
function camera(olho,alvo,fov){PV=mul(persp(fov,360/400),olha(olho,alvo))}
function projeta(px,py,pz){const w=PV[3]*px+PV[7]*py+PV[11]*pz+PV[15];if(w<=0)return null;
 return{x:((PV[0]*px+PV[4]*py+PV[8]*pz+PV[12])/w+1)*180,y:(1-(PV[1]*px+PV[5]*py+PV[9]*pz+PV[13])/w)*200,w}}
function texto(px,py,pz,txt,cor_='#fff',fonte='bold 11px system-ui'){const p=projeta(px,py,pz);if(!p||p.x<-30||p.x>390||p.y<0||p.y>400)return;
 x.font=fonte;x.textAlign='center';x.lineWidth=3;x.strokeStyle='#1b1a2e';x.strokeText(txt,p.x,p.y);x.fillStyle=cor_;x.fillText(txt,p.x,p.y);x.textAlign='left'}
/* ---------- capturar o que o jogo quis desenhar ---------- */
let lista=null; // enquanto o jogo roda, anota quem seria desenhado e onde
lista3=()=>!!lista;
const rascunho=document.createElement('canvas');rascunho.width=360;rascunho.height=400;const g2=rascunho.getContext('2d');
function anota(o,px,py){const m=g2.getTransform();o.x=m.a*px+m.c*py+m.e;o.y=m.b*px+m.d*py+m.f;lista.push(o)}
const bicho0=bicho;bicho=function(c,id,px,py,r,f=1,branco){if(lista&&c===g2)return anota({t:'b',id,r,f},px,py);return bicho0(c,id,px,py,r,f,branco)};
const pessoa0=pessoa;pessoa=function(px,py,andando,camisa,r){if(lista)return anota({t:'p',andando,camisa,r},px,py);return pessoa0(px,py,andando,camisa,r)};
const eu0=eu;eu=function(px,py,andando){if(lista)return anota({t:'eu',andando},px,py);return eu0(px,py,andando)};
const caixa0=caixa;caixa=function(){if(!lista)caixa0()}; // o balão de fala não vai parar no chão da sala
const mapa0=desenhaMapa;desenhaMapa=function(cx,cy){if(!lista)mapa0(cx,cy)};
const em3d=()=>ligado&&!!J&&(modo==='mundo'||modo==='batalha'||modo==='menu');
/* ---------- estado do que é animado ---------- */
let vista=[],giroAntes=0,inclinaVoo=0,provando=0,ultimoModo='mundo',giroEu=0,giroSeg=0,passo=0,camAtual=null,alvoAtual=null,antes={x:0,z:0},seg={x:0,z:0};
const quadro0=quadro;
quadro=function(){
 if(!em3d())return quadro0();
 const real=x;x=g2;g2.setTransform(1,0,0,1,0,0);g2.clearRect(0,0,360,400);lista=[];
 try{quadro0()}finally{x=real;vista=lista;lista=null;if(modo!=='menu')ultimoModo=B?'batalha':'mundo'}
};
const suave=(a,b,k)=>a+(b-a)*k;
function move(olho,alvo,k){if(!camAtual||Math.hypot(camAtual[0]-olho[0],camAtual[2]-olho[2])>12){camAtual=olho;alvoAtual=alvo}else{camAtual=camAtual.map((v,i)=>suave(v,olho[i],k));alvoAtual=alvoAtual.map((v,i)=>suave(v,alvo[i],k))}}
const anguloPara=(a,b,k)=>a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*k;
/* ---------- mundo ---------- */
function mundo3(){
 const cx=lim(wp.x-180,0,W*C-360),cy=lim(wp.y-200,0,H*C-400),px=wp.x/C*U,pz=(wp.y+8)/C*U,ar=voando?3.2:0;
 ceu=cor('#9fd8ff');neblina=voando?[30,28]:[23,20];
 const dx=px-antes.x,dz=pz-antes.z,anda_=Math.hypot(dx,dz);antes={x:px,z:pz};
 if(anda_>.005){giroEu=anguloPara(giroEu,Math.atan2(dx,dz),.35);passo+=Math.min(anda_,.2)*5}else passo=0;
 move([px,(voando?16:10.5),pz+(voando?14:10.5)],[px,.6+ar*.6,pz-.6],.18);camera(camAtual,alvoAtual,.76);
 limpa();usa1();cenario(px,pz);
 for(const b of baus)if(!J.baus.includes(b.id)){const a=(b.i+.5)*U,c=(b.j+.5)*U;if(Math.abs(a-px)<16&&Math.abs(c-pz)<16){desenha(caixa3,'#b9812f',trs([a,.3,c],undefined,[.8,.6,.55]),.03);desenha(caixa3,'#e0a63f',trs([a,.66,c],undefined,[.86,.2,.6]),.03);desenha(caixa3,'#ffcf3f',trs([a,.5,c+.29],undefined,[.16,.2,.05]),0,1)}}
 const meu=J.time[J.at].id;
 // quem o jogo desenhou neste quadro (moradores, treinadores, amigos, seguidor, chefes)
 for(const o of vista){
  const wx=(o.x+cx)/C*U,wz=(o.y+cy)/C*U;if(Math.abs(wx-px)>18||Math.abs(wz-pz)>18)continue;
  if(o.t==='p'){sombra(wx,wz+.2,.42);if(BIKES[o.r?.m]){bike3(wx,wz+4/C*U,o.r.ang,o.r.m,o.r.roda);gente(wx,0,wz+4/C*U,o.r.ang,0,CORES[o.r.c]||'#8b5cf6',o.r,{pedala:o.r.roda})}else gente(wx,0,wz+4/C*U,0,0,CORES[o.r?.c]||o.camisa||'#ff6b5c',o.r)}
  else if(o.t==='b'&&!voando&&!nadando){
   if(o.id===meu&&o.r===10){const sx=wx-seg.x,sz=wz-seg.z,sd=Math.hypot(sx,sz);if(sd>6)seg={x:wx,z:wz};else{seg.x+=sx*.2;seg.z+=sz*.2;if(sd>.08)giroSeg=anguloPara(giroSeg,Math.atan2(sx,sz),.25)}criatura(o.id,seg.x,0,seg.z,giroSeg,.75,{passo:sd>.08?t/5:0,frente:Math.sin(giroSeg)<0?-1:1})}
   else criatura(o.id,wx,0,wz,0,lim(o.r/18,.7,1.8),{frente:o.f||1})}
 }
 const r=J.roupa,camisa=CORES[r?.c]||'#ff6b5c',voz=voando?voador():nadando?(nadador()||J.time.find(m=>nada_(m.id))):null;
 if(voando&&voz){const y=ar+Math.sin(t/11)*.2,curva=Math.atan2(Math.sin(giroEu-giroAntes),Math.cos(giroEu-giroAntes));inclinaVoo=suave(inclinaVoo,lim(-curva*5,-.45,.45),.1);giroAntes=giroEu;sombra(px,pz,.9);ave(voz.id,px,y+.5,pz,giroEu,1.2,inclinaVoo,r,camisa)}
 else if(nadando){const id=voz?.id||meu,y=-.05+Math.sin(t/12)*.08;criatura(id,px,y,pz,giroEu,1.3,{frente:olha_(),passo:t/8});gente(px,y+.75,pz-.3,giroEu,0,camisa,r);desenha(tubo,'#8fd3ff',trs([px,-.06,pz],undefined,[1.1+(t%40)/60,.02,1.1+(t%40)/60]),0,1,.35)}
 else if(pedal){sombra(px,pz,.6);bike3(px,pz,giroEu,J.bike,giroRoda);gente(px,0,pz,giroEu,0,camisa,r,{pedala:giroRoda})}
 else{sombra(px,pz,.42);gente(px,0,pz,giroEu,passo,camisa,r)}
 if(pesca)vara3(px,pz);
 // altares das lendas, festa e Guardião
 const marcos=[];
 for(const[id,a]of Object.entries(ALTARES)){if(LENDAS[id].ger!==GER||temLenda(id))continue;const e=estadoAlt(id);
  for(const{m,k}of[{m:a.alvo,k:-1},...a.marcas.map((m,k)=>({m,k}))]){if(k>=0&&((a.tipo==='colete'&&e.frag.includes(k))||(a.tipo==='corrida'&&(!corrida||corrida.ok.includes(k)))||(a.tipo==='ordem'&&e.aceso)))continue;
   const[i,j]=pertoDe(m);marcos.push({i,j,s:k<0?'🗿':a.tipo==='colete'?'⭐':a.tipo==='corrida'?'🔥':id==='rairuzen'?'🗼':'🪨',c:'#ffe678'})}}
 if(EV&&!nadando){const p=progresso();enfeites.forEach((o,n)=>{if(!p.col.includes(n)&&!p.fase)marcos.push({i:o.i,j:o.j,s:EV.e.simbolo,c:'#ffffff'})})}
 for(const m of marcos){const a=(m.i+.5)*U,c=(m.j+.5)*U;if(Math.abs(a-px)<14&&Math.abs(c-pz)<14){desenha(tubo,m.c,trs([a,.06,c],undefined,[.55,.05,.55]),0,1,.55);m.p=1}}
 const gx=(ALTAR_G.i+.5)*U,gz=(ALTAR_G.j+.5)*U,temG=Math.abs(gx-px)<18&&Math.abs(gz-pz)<18;
 if(temG){desenha(tubo,'#8a7bd0',trs([gx,.1,gz],undefined,[1.6,.2,1.6]),.04);sombra(gx,gz,1.2,.22);const tex=textura('guardiao',200,220,g=>desenhaGuardiao(g,100,124,52)),o=ocio(1);desenhaRelevo(relevo('guardiao',texturas.get('guardiao').c),tex,trs([gx,.2,gz],[0,Math.sin(t/70)*.3,0],[3.6*o.sx,3.6*o.sy,3.6]),o.cab*.6)}
 /* avisos por cima */
 x.clearRect(0,0,360,400);
 for(const n of npcs){const m=J.missoes[n.id];if(!m||!m.ok)texto((n.i+.5)*U,2.5,(n.j+.5)*U,m?'?':'!','#ffcf3f','bold 18px system-ui')}
 for(const n of trein)texto((n.i+.5)*U,2.3,(n.j+.5)*U,J.vencidos[n.id]?'✓':'VS',J.vencidos[n.id]?'#5bd66f':'#ff4f6d','bold 14px system-ui');
 for(const p of Object.values(outros))if(!p.d||p.d===1000||p.d===2000)texto(p.x/C*U,2.3,(p.y+4)/C*U,p.nome);
 for(const c of casas)if(c.t!=='casa'&&c.t!=='sino'&&Math.hypot(c.di-wp.x/C,c.dj-wp.y/C)<7)texto((c.di+.5)*U,2.55,(c.dj+1)*U,TC[c.t][4]);
 for(const m of marcos)if(m.p)texto((m.i+.5)*U,.9+Math.sin(t/10)*.12,(m.j+.5)*U,m.s,'#fff','22px system-ui');
 if(temG)texto(gx,4.3,gz,J.pulseira?'Guardião (revanche)':'Guardião dos Cristais');
 if(pesca?.fase==='puxa'&&boia3)texto(boia3[0],1.1+Math.abs(Math.sin(t/6))*.25,boia3[2],'❗','#ffcf3f','bold 26px system-ui');
 hudMundo();
}
const olha_=()=>olha<0?-1:1;
function hudMundo(){
 if(EV&&!nadando)decora();
 x.fillStyle='rgba(29,33,64,.85)';x.fillRect(6,6,348,22);x.fillStyle='#fff';x.font='bold 12px system-ui';
 x.fillText(voando?'✈ '+rotulo():nadando?'≈ Nadando'+(wp.y>62*C?' · '+NOME_TRECHO[trecho(Math.floor(wp.x/C))]:''):rotulo(),12,21);
 if(corrida){x.fillStyle='rgba(29,33,64,.85)';x.fillRect(6,32,190,20);x.fillStyle='#ffc02e';x.fillText(`Corrida: ${Math.ceil((corrida.fim-Date.now())/1000)}s · chamas ${corrida.ok.length}/5`,12,46)}
 if(!voando&&!nadando){if(!dialogo){desenhaMini();desenhaBarra()}}
 if(dialogo)caixa();
}
// vara, linha e boia da pescaria
function cano(a,b,esp,c){const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],L=Math.hypot(...d)||1;desenha(tubo,c,trs([a[0]+d[0]/2,a[1]+d[1]/2,a[2]+d[2]/2],[Math.acos(d[1]/L),Math.atan2(d[0],d[2]),0],[esp,L,esp]),0,1)}
function vara3(px,pz){
 const bx=(pesca.i+.5)*U,bz=(pesca.j+.5)*U,d=Math.hypot(bx-px,bz-pz)||1,ux=(bx-px)/d,uz=(bz-pz)/d,puxa=pesca.fase==='puxa',k=Math.min(1,(t-pesca.ini)/22);
 giroEu=Math.atan2(ux,uz);
 const mao=[px+ux*.4,.85,pz+uz*.4],ponta=[px+ux*1.5,puxa?1.55+Math.sin(t/2)*.12:2.05,pz+uz*1.5];
 const boia=[ponta[0]+(bx-ponta[0])*k,puxa?-.12+Math.sin(t/2)*.08:k<1?ponta[1]*(1-k)+Math.sin(k*3.14)*1.2:.03+Math.sin(t/12)*.04,ponta[2]+(bz-ponta[2])*k];
 cano(mao,ponta,.045,'#8a5a2a');cano(ponta,boia,.012,'#f4f4fa');
 desenha(bola,'#e0364f',trs([boia[0],boia[1]+.09,boia[2]],undefined,[.16,.13,.16]),.025);desenha(bola,'#ffffff',trs([boia[0],boia[1]-.02,boia[2]],undefined,[.16,.1,.16]),.025);
 if(k>=1){const r=.3+(t%40)/(puxa?30:70);desenha(tubo,'#dff4ff',trs([boia[0],-.08,boia[2]],undefined,[r,.02,r]),0,1,.3)}
 boia3=boia;
}
let boia3=null;
/* ---------- dentro das casas: o chão é o próprio desenho da sala ---------- */
function sala3(){
 const c=dentro,q=(sx,sy)=>[(sx-180)/40,(sy-250)/40],[,,piso,parede]=TC[c.t];
 ceu=cor('#1d2140');neblina=[60,20];
 const[jx,jz]=q(wp.x,wp.y),dx=jx-antes.x,dz=jz-antes.z,anda_=Math.hypot(dx,dz);antes={x:jx,z:jz};
 if(anda_>.004){giroEu=anguloPara(giroEu,Math.atan2(dx,dz),.35);passo+=Math.min(anda_,.2)*5}else passo=0;
 move([jx*.25,9.6,10.4],[jx*.25,.2,-.1],.2);camera(camAtual,alvoAtual,.74);limpa();usa1();
 const escuro=c.t==='sino';
 desenha(caixa3,escuro?'#171322':parede,trs([0,1.3,-3.6],undefined,[7.9,2.6,.25]),.03);
 for(const s of[-1,1])desenha(caixa3,escuro?'#171322':parede,trs([s*3.85,.6,.1],undefined,[.25,1.2,7.3]),.03);
 const tex=textura('sala:'+c.n,360,400,g=>g.drawImage(rascunho,0,0),1),y=.01,[x0,z0]=q(30,110),[x1,z1]=q(330,400);
 plano(tex,[[x0,y,z0],[x1,y,z0],[x1,y,z1],[x0,y,z1]],1,[30/360,110/400,330/360,1]); // só o piso, sem a moldura
 for(const o of vista){const[a,b]=q(o.x,o.y);
  if(o.t==='p'){sombra(a,b+.2,.42);gente(a,0,b+.1,0,0,CORES[o.r?.c]||o.camisa||'#ff6b5c',o.r)}
  else if(o.t==='eu'){sombra(a,b,.42);gente(a,0,b,giroEu,passo,CORES[J.roupa?.c]||'#ff6b5c',J.roupa)}
  else criatura(o.id,a,0,Math.max(-3.2,b),0,lim(o.r/22,.6,1.3),{frente:o.f||1})}
 if(c.t==='cura'){const[a,b]=q(70,167);desenha(caixa3,'#3a3f6a',trs([a,.55,b],undefined,[1,1.1,.5]),.03);desenha(caixa3,'#7ff0ff',trs([a,.75,b+.27],undefined,[.75,.5,.03]),0,1)}
 if(c.t==='casa'){const[a,b]=q(300,140),aberto=J.baus.includes('h'+c.n);desenha(caixa3,'#b9812f',trs([a,.3,b],undefined,[.75,.6,.55]),.03);desenha(caixa3,aberto?'#3b2714':'#e0a63f',trs([a,.66,b],undefined,[.8,.18,.6]),.03)}
 if(c.t==='cura'){const[a,b]=q(296,158),flut=Math.sin(t/14)*.06;desenha(tubo,'#8a90b8',trs([a,.1,b],undefined,[.6,.2,.4]),.03);
  for(let n=0;n<4;n++){desenha(bolinha,['#5bd66f','#ffcf3f','#5bd66f','#ff7b9c'][n],trs([a-.45,1.65-n*.33+flut,b+.04],undefined,[.08,.08,.04]),0,1);desenha(caixa3,'#ffffff',trs([a+.12,1.65-n*.33+flut,b+.04],undefined,[.7,.05,.02]),0,1,.9)}
  desenha(caixa3,'#8ff6ff',trs([a,1.15+flut,b],undefined,[1.3,1.55,.05]),.02,1,.35)}
 if(c.t==='estadio')for(const s_ of[-1,1])for(let f=0;f<3;f++){desenha(caixa3,f%2?'#ffd23f':'#3d7be9',trs([s_*(3.3+f*.2),1.1+f*.35,.1],undefined,[.3,.25,6.8]));for(let n=0;n<8;n++)desenha(bolinha,['#ffffff','#ff8ad8','#c9a6ff','#5fe0c0'][(n+f)%4],trs([s_*(3.3+f*.2),1.35+f*.35+Math.abs(Math.sin(t/7+n+f))*.1,-2.7+n*.8],undefined,[.13,.16,.13]))}
 if(c.t!=='casa'&&c.t!=='estadio'&&!escuro)desenha(caixa3,'#7a4a21',trs([0,.35,-2.5],undefined,[3,.7,.55]),.03);
 x.clearRect(0,0,360,400);
 x.fillStyle='rgba(29,33,64,.85)';x.fillRect(6,6,348,22);x.fillStyle='#fff';x.font='bold 13px system-ui';x.textAlign='center';x.fillText(c.t==='sino'?(J.sino?'Câmara dos Sinos':'Caverna dos Sinos'):TC[c.t][4],180,22);x.textAlign='left';
 for(const p of Object.values(outros))if(p.d===c.n+1){const[a,b]=q(p.x,p.y);texto(a,2.3,b,p.nome)}
 if(dialogo)caixa();
}
/* ---------- batalha ---------- */
function batalha3(){
 const m=B.pvp?B.eu:J.time[J.at],ini=B.ini,X=a=>(a-180)/40,Y=a=>(CHAO-a)/40,g=regiao(),gin=!B.fila?null:TC[B.lider],escura=(g?.camara!==undefined&&!B.fila)||B.lider==='guardiao'||dentro?.t==='sino';
 const chaoC=gin?gin[3]:B.lider==='guardiao'?'#3a3560':nadando?'#3d9be9':escura?(g?.chao[0]||'#3a3050'):g?g.chao[0]:'#73c65a';
 ceu=cor(gin?gin[2]:escura?'#1a1430':'#9fd8ff');neblina=[20,22];
 if(B.liga){ceu=cor('#1b2350')}
 const treme=B.shake>0?(Math.random()-.5)*.15:0,Z=py=>(py-LAM)/21;
 camAtual=[.6+Math.sin(t/160)*.4+treme,6.6,12.6];alvoAtual=[0,1,.1];camera(camAtual,alvoAtual,.72);limpa();usa1();
 desenha(caixa3,B.liga?'#4aaa58':chaoC,trs([0,-.5,-6],undefined,[40,1,28]));
 if(B.liga){for(let n=-5;n<=5;n+=2)desenha(caixa3,'#3f9a4c',trs([n*2,-.01,-4],undefined,[2,.02,20]));desenha(tubo,'#ffffff',trs([0,.01,0],undefined,[2.2,.02,2.2]),0,1,.6);desenha(tubo,'#4aaa58',trs([0,.02,0],undefined,[2.05,.02,2.05]));desenha(caixa3,'#ffffff',trs([0,.03,-2],undefined,[.1,.02,12]),0,1)
  const onda=((t>>2)%6+6)%6; // a torcida pula em 6 posições
  desenhaAssado(assado('torcida|'+onda,p=>{for(let f=0;f<5;f++){const z=-8-f*1.3,y=.5+f*.8;p(caixa3,f%2?'#ffd23f':'#3d7be9',[0,y,z],[30,.45,1.2]);for(let n=-11;n<=11;n++)p(bolinha,['#ffffff','#ff8ad8','#c9a6ff','#5fe0c0'][(n+f+40)%4],[n*1.15+(f%2)*.5,y+.55+Math.abs(Math.sin(onda*.5236+n*2+f))*.18,z],[.3,.36,.3])}
   p(caixa3,'#f4f4fa',[0,5.3,-14.5],[32,.5,2])}),IDENT)}
 desenha(caixa3,gin?gin[0]:'#e3c98f',trs([0,-.02,0],undefined,[9.6,.06,4.6]),0,0,.32);
 if(!B.liga&&(gin||escura||!nadando))desenhaAssado(assado(['fundo',gin?gin[0]+gin[2]:'',escura?1:0,g?.arv[0]].join('|'),p=>{
  for(let k=0;k<16;k++){const a=-12+k*1.6+((k*7)%5)*.2,z=-6-((k*11)%7)*.8,e=1+((k*13)%5)*.15;
   if(gin){p(tubo,gin[2],[a,1.4,z-1],[.25,2.8,.25]);p(bola,gin[0],[a,3,z-1],[.4,.4,.4])}
   else if(escura){p(piramide,['#7ff0ff','#c98aff','#ff8ad8','#4a4258'][k%4],[a,e,z],[.6,2*e,.6],[0,k,0])}
   else{p(tubo,'#7a4a2a',[a,.5*e,z],[.2,e,.2]);p(bola,g?g.arv[0]:'#2f8f46',[a,1.6*e,z],[.9*e,.8*e,.9*e])}}}),IDENT,.035);
 const zm=Z(B.py),zi=Z(B.ep),passoM=Math.abs(B.vy)>.4?t/4:0,passoI=Math.abs(B.ve)>.4?t/4:0;
 sombra(X(B.px)-.35,zm,.4);gente(X(B.px)-.35,0,zm,1.35,passoM,CORES[J.roupa?.c]||'#ff6b5c',J.roupa);
 if(B.liga){sombra(X(B.ex)+.9,zi,.4);gente(X(B.ex)+.9,0,zi,-1.35,0,B.liga.cor,{h:'cartola'})}
 if(B.pvp){sombra(X(B.ex)+.9,zi,.4);gente(X(B.ex)+.9,0,zi,-1.35,Math.abs(B.ve)>.4?t/4:0,CORES[roupaDele()?.c]||'#8b5cf6',roupaDele())}
 const mega=!B.pvp&&emMega(m)&&!(B.trans>30);
 if(m.hp>0)criatura(m.id,X(B.ax),0,zm,.95,mega?1.3:1.15,{passo:passoM,flash:B.flashA>0&&(t>>2)%2,frente:1,mega,pose:pose('m'),dir:1,volta:.3});
 const capt=B.cap&&B.cap.f>=50;
 if(ini.hp>0&&!B.capturado&&!capt){const boss=ini.id==='guardiao';criatura(ini.id,X(B.ex),0,zi,-.95,boss?1.75:1.3,{passo:passoI,flash:B.flashE>0&&(t>>2)%2,frente:-1,pose:pose('i'),dir:-1,volta:-.3})}
 for(const s of B.tiros){
  const c=T[s.tp][1],carregando=s.prep>0,px=carregando?X(s.meu?B.ax:B.ex)+(s.meu?.7:-.7):X(s.x),pz=Z(carregando?(s.meu?B.py:B.ep):s.y+30),py=1.15,r=s.r/34*(carregando?1-s.prep/PREPARO*.75:1);
  if(!carregando){desenha(bola,'#1b1a2e',trs([px,.05,pz],undefined,[r*1.3,.02,r*1.3]),0,1,.3)} // sombra: mostra em que faixa o golpe vem
  desenha(s.exato?piramide:bola,s.exato?['#ff8ad8','#7ff0ff','#ffd76a'][(t>>2)%3]:c,trs([px,py,pz],[t/9,t/7,0],[r*(s.exato?1.6:1),r*(s.exato?2:1),r]),.04,1);
  if(!carregando)for(let n=1;n<6;n++)desenha(bolinha,n%2?'#ffffff':c,trs([px-s.vx*n*.05+Math.sin(n*9+t/3)*r*.5,py+Math.cos(n*7+t/4)*r*.5,pz-s.vy*n*.047],undefined,[r*.3,r*.3,r*.3]),0,1,.8)}
 if(B.cap){const c=B.cap,k=Math.min(1,c.f/30),sx=c.sx+(B.ex-c.sx)*k,sy=c.sy+(B.ey-c.sy)*k-Math.sin(k*3.14)*80,lado=c.f<30?.6:c.f<50?2.6-(c.f-30)*.08:1.05,tr=c.f>55?Math.sin(c.f/3)*.25*((c.f%35)<18):0;
  const M=trs([X(sx),c.f<30?1+Math.sin(k*3.14)*2:1.15,Z(sy+30*k+0*(1-k))],[0,c.f<50?t/8:0,tr]);for(const s of[-1,1]){desenha(caixa3,'#ffe66d',mul(M,trs([0,s*lado/2,0],undefined,[lado,.1,.1])),.02,1);desenha(caixa3,'#ffe66d',mul(M,trs([s*lado/2,0,0],undefined,[.1,lado,.1])),.02,1)}
  if(c.f>30)desenha(caixa3,'#b388ff',mul(M,trs([0,0,0],undefined,[lado*.8,lado*.8,lado*.8])),0,1,.35)}
 if(B.escudo>0)desenha(bola,'#7ae0ff',trs([X(B.ax),1,zm],undefined,[1.2,1.3,1.2]),0,1,.22);
 if(B.trans>0){const f=80-B.trans,cm=MEGAS[B.megaId].cor;for(let n=0;n<3;n++){const r=2.2-((f*.07+n*.7)%2.2);desenha(tubo,cm,trs([X(B.ax),.2+n*.6,zm],undefined,[r,.06,r]),0,1,.45)}}
 /* avisos por cima */
 x.clearRect(0,0,360,400);
 for(const p of parts){const q=projeta(X(p.x),1.15,Z(p.y+30));if(q){x.fillStyle=p.k;x.fillRect(q.x,q.y,4,4)}}
 if(B.trans>0){const f=80-B.trans;if(f>44&&f<62){x.fillStyle=`rgba(255,255,255,${1-Math.abs(f-52)/9})`;x.fillRect(0,0,360,400)}}
 barra(202,8,ini);barra(8,8,m);
 if(B.pvp){rotuloDuelo();return}
 x.fillStyle='rgba(29,33,64,.85)';x.fillRect(212,58,140,18);x.fillStyle='#fff';x.font='bold 13px system-ui';x.fillText(`${QD[B.q][0]}: ${qtd(B.q)}`,218,71);
 x.font='bold 11px system-ui';const est=[B.dot>0&&'🔥 dano contínuo',B.stun>0&&'❄ sem agir'].filter(Boolean).join('  ');if(est)x.fillText(est,210,90);
 if(B.mega&&mega){x.fillStyle=MEGAS[B.megaId].cor;x.font='bold 12px system-ui';x.fillText('✦ '+MEGAS[B.megaId].nome,10,66)}
}
function limpa(){gl.viewport(0,0,tela3.width,tela3.height);gl.depthMask(true);gl.clearColor(ceu[0],ceu[1],ceu[2],1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)}
/* ---------- um desenho por quadro da tela ---------- */
let falhas3=0,feito=-1,quadrosFeitos=0;
const fps=document.createElement('div');fps.style.cssText='position:absolute;right:6px;bottom:6px;z-index:3;font:700 12px system-ui;color:#fff;background:#1d2140d9;border-radius:8px;padding:3px 8px;pointer-events:none';fps.hidden=true;cv.parentNode.append(fps);
setInterval(()=>{fps.hidden=!(verFPS&&ligado);fps.textContent=`${quadrosFeitos} FPS · ${gfx.nome}`;quadrosFeitos=0},1000);
function telaGraficos(){
 abre(`<button id="v">Voltar</button><h2>Gráficos 3D</h2><p>Se o jogo estiver travando, escolha um nível mais baixo.</p><div class="g">${Object.entries(GFX).map(([k,v])=>`<button data-gfx="${k}">${k===nivel?'✓ ':''}${v.nome}</button>`).join('')}<button id="ver">${verFPS?'✓ ':''}Mostrar FPS</button></div><p><small><b>Alto:</b> imagem mais nítida. <b>Médio:</b> um pouco menos nítida e mais leve. <b>Baixo:</b> sem contornos e metade dos quadros, para celulares fracos.</small></p>`);
 $('v').onclick=menu;$('ver').onclick=()=>{verFPS=!verFPS;try{localStorage.setItem('ponlons_fps',verFPS?'1':'0')}catch(e){}telaGraficos()};
 $('janela').querySelectorAll('[data-gfx]').forEach(b=>b.onclick=()=>{usaGraficos(b.dataset.gfx);try{localStorage.setItem('ponlons_gfx',nivel)}catch(e){}telaGraficos()});
}
function render(){
 if(!em3d()){mostra(false);return}
 mostra(true);if(t===feito)return;
 const passo_=$('janela').hidden?gfx.passo:6; // com um menu por cima, o mundo se mexe devagar
 if(t>feito&&t-feito<passo_)return;feito=t;if(t<provando)return;
 quadrosFeitos++;
 if(B&&(modo==='batalha'||(modo==='menu'&&ultimoModo==='batalha')))batalha3();else if(dentro)sala3();else mundo3();
}
function laco(){requestAnimationFrame(laco);
 if(!ligado){mostra(false);return}
 try{render();falhas3=0}catch(e){console.error(e);if(++falhas3>20){ligado=false;mostra(false);msg('O visual 3D falhou neste aparelho. Voltei para o 2D.')}}
}
requestAnimationFrame(laco);
tela3.addEventListener('webglcontextlost',e=>{e.preventDefault();ligado=false;mostra(false);msg('O 3D parou neste aparelho. Voltei para o 2D.')});
const menu0=menu;
menu=function(){menu0();if(!J)return;const g=$('janela').querySelector('.g'),b=document.createElement('button');b.textContent=`Visual: ${ligado?'3D':'2D'}`;
 b.onclick=()=>{ligado=!ligado;try{localStorage.setItem('ponlons_3d',ligado?'1':'0')}catch(e){}if(!ligado)mostra(false);menu()};g.insertBefore(b,g.children[1]);const c=document.createElement('button');c.textContent='Gráficos';c.onclick=telaGraficos;g.insertBefore(c,g.children[2])};
// o boneco do menu ROUPA é o mesmo do jogo
function provador(destino,roupa,camisa){
 mostra(true);ceu=cor('#2b2a4a');neblina=[60,20];camera([0,2.3,5.6],[0,1.12,0],.56);limpa();usa1();
 desenha(tubo,'#4a4a82',trs([0,-.08,0],undefined,[1,.16,1]),.03);
 const anda_=Math.floor(t/170)%2===1;gente(0,0,0,t/55,anda_?t/6:0,camisa,roupa);
 destino.setTransform(1,0,0,1,0,0);destino.drawImage(tela3,0,0,destino.canvas.width,destino.canvas.height);
}
window.tres={provador,ligado:()=>ligado,render:()=>{feito=-1;render()}};
})();
