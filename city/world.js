/* The city page. Only blocks that are out show here. A visitor's lights are remembered on their own device. The only thing it asks for is how many people have lit each building. */
{
const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
try{
const T=THREE,C=x=>new T.Color(x);

/* ---------- Scene ---------- */
const ren=new T.WebGLRenderer({antialias:false,powerPreference:'high-performance'});
ren.setPixelRatio(Math.min(devicePixelRatio,2)); /* full detail; frame() steps down only if a device can't keep up */
ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;ren.shadowMap.autoUpdate=false;
$('view').prepend(ren.domElement);
const sc=new T.Scene(),cam=new T.PerspectiveCamera(38,1,.3,9000);
sc.background=C(0x050d1c);
sc.add(new T.HemisphereLight(0x8fc4ee,0x33406a,.72));
const sun=new T.DirectionalLight(0xffc090,1.0);sun.position.set(100,80,78);sun.castShadow=true;
Object.assign(sun.shadow.camera,{left:-80,right:80,top:80,bottom:-80,far:300});sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0008;sc.add(sun);
const comp=new T.EffectComposer(ren,ren.capabilities.isWebGL2?new T.WebGLMultisampleRenderTarget(256,256,{minFilter:T.LinearFilter,magFilter:T.LinearFilter,format:T.RGBAFormat}):undefined); /* smooth edges */
comp.addPass(new T.RenderPass(sc,cam));
const bloom=new T.UnrealBloomPass(new T.Vector2(256,256),.45,.5,.88);comp.addPass(bloom);

const std=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.75,...o}),flat=(c,o={})=>new T.MeshBasicMaterial({color:c,...o});
const box=(p,w,h,d,m,x=0,y=0,z=0)=>{const e=new T.Mesh(new T.BoxGeometry(w,h,d),m);e.position.set(x,y+h/2,z);e.castShadow=e.receiveShadow=true;p.add(e);return e};
const cyl=(p,r,R,h,m,x=0,y=0,z=0,n=40)=>{const e=new T.Mesh(new T.CylinderGeometry(r,R,h,n),m);e.position.set(x,y+h/2,z);e.castShadow=e.receiveShadow=true;p.add(e);return e};
const canvasTex=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.anisotropy=Math.min(16,ren.capabilities.getMaxAnisotropy());return t};

/* sky dome, stars, planet */
const sky=new T.Mesh(new T.SphereGeometry(4500,32,20),new T.ShaderMaterial({side:T.BackSide,transparent:true,depthWrite:false,uniforms:{a:{value:0}},
 vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'varying vec3 p;uniform float a;void main(){float h=p.y+.22;vec3 c=mix(vec3(1.,.55,.32),vec3(.52,.4,.55),smoothstep(.02,.12,h));c=mix(c,vec3(.13,.27,.46),smoothstep(.08,.2,h));c=mix(c,vec3(.03,.08,.17),smoothstep(.18,.6,h));gl_FragColor=vec4(c,a);}'}));
sky.renderOrder=-2;sc.add(sky);
const pts=(n,f,size,op)=>{const a=[],c=[];for(let i=0;i<n;i++){const [v,k]=f();a.push(v.x,v.y,v.z);c.push(k.r,k.g,k.b)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(a,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));const m=new T.Points(g,new T.PointsMaterial({size,vertexColors:true,sizeAttenuation:false,transparent:true,opacity:op,depthWrite:false}));sc.add(m);return m};
const dir=()=>new T.Vector3(rnd()*2-1,rnd()*2-1,rnd()*2-1).normalize();
const stars=pts(1600,()=>[dir().multiplyScalar(4200),C(rnd()<.2?0xffd9b0:0xcfe3ff).multiplyScalar(.3+rnd()*.7)],1.7,1);
const R=900,world=new T.Group();world.position.y=-R-3;sc.add(world);
world.add(new T.Mesh(new T.SphereGeometry(R,96,64),new T.ShaderMaterial({
 vertexShader:'varying vec3 n,v,o;void main(){o=normalize(position);n=normalize(normalMatrix*normal);vec4 m=modelViewMatrix*vec4(position,1.);v=normalize(-m.xyz);gl_Position=projectionMatrix*m;}',
 fragmentShader:`varying vec3 n,v,o;float h(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}float ns(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
 void main(){float l=ns(o*3.2)*.6+ns(o*8.)*.28+ns(o*22.)*.12;vec3 c=mix(vec3(.025,.075,.16),vec3(.075,.15,.22),smoothstep(.49,.54,l));float d=max(dot(o,normalize(vec3(.75,.3,.15))),0.);c+=c*d*2.2;float r=pow(1.-max(dot(n,v),0.),3.);c+=vec3(.25,.6,.95)*r*.8;gl_FragColor=vec4(c,1.);}`})));
const air=new T.Mesh(new T.SphereGeometry(R*1.045,64,48),new T.ShaderMaterial({side:T.BackSide,transparent:true,blending:T.AdditiveBlending,depthWrite:false,uniforms:{a:{value:1}},
 vertexShader:'varying vec3 n,v;void main(){n=normalize(normalMatrix*normal);vec4 m=modelViewMatrix*vec4(position,1.);v=normalize(-m.xyz);gl_Position=projectionMatrix*m;}',
 fragmentShader:'varying vec3 n,v;uniform float a;void main(){float r=pow(clamp(-dot(n,v)*2.6,0.,1.),2.2);gl_FragColor=vec4(vec3(.3,.65,1.)*r*.9*a,1.);}'}));world.add(air);
/* other lights on the planet, revealed by growth */
const hubs=[...Array(26)].map(()=>{const v=dir();v.y=Math.abs(v.y)*.9+.12;return v.normalize()}).filter(v=>v.y<.985);
const lights=pts(5200,()=>{const h=hubs[rnd()*hubs.length|0],s=.02+rnd()*rnd()*.16;return[h.clone().add(dir().multiplyScalar(s)).normalize().multiplyScalar(R+2),C(rnd()<.75?0xffb066:0x9fd2f2).multiplyScalar(.35+rnd()*.65)]},1.6,0);lights.position.copy(world.position);
const arcs=new T.Group();arcs.position.copy(world.position);sc.add(arcs);
const arcM=flat(0xff9b52,{transparent:true,opacity:0});
hubs.slice(0,15).forEach(h=>{const a=new T.Vector3(0,R+6,0),b=h.clone().multiplyScalar(R+2),m=a.clone().add(b).normalize().multiplyScalar(R+a.distanceTo(b)*.36);arcs.add(new T.Mesh(new T.TubeGeometry(new T.QuadraticBezierCurve3(a,m,b),40,1.5,5),arcM))});

/* the chip: package, pins, roads that are traces */
const city=new T.Group();sc.add(city);
box(city,124,6,124,std(0x0f1d33,{roughness:.5,metalness:.25}),0,-6.6,0);
box(city,104,.6,104,std(0x1b3152,{roughness:.9}),0,-.6,0);
const dot=cyl(city,2,2,.2,flat(0x9fd2f2),-57,-.6,57);dot.castShadow=false;
const gold=std(0xe0a35a,{metalness:.75,roughness:.32,emissive:0x5a2c0c}),pinG=new T.InstancedMesh(new T.BoxGeometry(2.4,1.2,9),gold,72),m4=new T.Matrix4(),q=new T.Quaternion(),Y=new T.Vector3(0,1,0),one=new T.Vector3(1,1,1);
for(let s=0,n=0;s<4;s++)for(let i=0;i<18;i++){q.setFromAxisAngle(Y,s*Math.PI/2);m4.compose(new T.Vector3((i-8.5)*6.2,-4,65).applyQuaternion(q),q,one);pinG.setMatrixAt(n++,m4)}city.add(pinG);
const S=14,trM=flat(0xf0843a),trB=flat(0x6fb3e0),tr=[];
const seg=(x,z,X,Z,w,b)=>tr.push([(x+X)/2,(z+Z)/2,Math.hypot(X-x,Z-z)+w,w,-Math.atan2(Z-z,X-x),b]);
const roads=[];for(let i=0;i<8;i++){const c=(i-3.5)*S;roads.push(c);
 const edge=Math.abs(c)>48?52:61;
 for(const o of[-1.15,1.15]){seg(-edge,c+o,edge,c+o,.24,i%3==1);seg(c+o,-edge,c+o,edge,.24,i%3==2)}
}
/* fan-out traces near the rim, like a real package */
for(let s=0;s<4;s++)for(let i=0;i<7;i++){const a=(i-3)*S,rot=(x,z)=>[[x,z],[z,-x],[-x,-z],[-z,x]][s];for(const o of[-3,0,3]){const p=rot(a+o,50),r=rot(a+o,54),t=rot(a+o*1.6,57),e=rot(a+o*1.6,61.5);seg(...p,...r,.3,1);seg(...r,...t,.3,1);seg(...t,...e,.3,1)}}
/* Power in the wires: a soft wide glow over every trace, only seen in the opening. */
const glowO=flat(0xff7a22,{transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false}),glowB=flat(0x3fa4f0,{transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false}),wireGlow=[];
for(const b of[0,1]){const l=tr.filter(t=>!!t[5]==!!b),im=new T.InstancedMesh(new T.BoxGeometry(1,.12,1),b?trB:trM,l.length);l.forEach((t,i)=>{q.setFromAxisAngle(Y,t[4]);m4.compose(new T.Vector3(t[0],.08,t[1]),q,new T.Vector3(t[2],1,t[3]));im.setMatrixAt(i,m4)});city.add(im);
 const gm=new T.InstancedMesh(new T.BoxGeometry(1,.02,1),b?glowB:glowO,l.length);l.forEach((t,i)=>{q.setFromAxisAngle(Y,t[4]);m4.compose(new T.Vector3(t[0],.2,t[1]),q,new T.Vector3(t[2]+1,1,t[3]*3+.55));gm.setMatrixAt(i,m4)});gm.frustumCulled=false;wireGlow.push(gm);city.add(gm)}
/* asphalt between trace pairs */
const road=std(0x122440,{roughness:1});for(const c of roads.slice(1,7)){box(city,104,.05,1.9,road,0,0,c);box(city,1.9,.05,104,road,c,.005,0)}

/* window-grid towers */
const grid=canvasTex(256,256,(g,w)=>{g.fillStyle='#fff';g.fillRect(0,0,w,w);g.fillStyle='#50617c';for(let i=0;i<8;i++)for(let j=0;j<8;j++)g.fillRect(i*32+8,j*32+7,17,20)});
const glow=canvasTex(256,256,(g,w)=>{g.fillStyle='#000';g.fillRect(0,0,w,w);for(let i=0;i<8;i++)for(let j=0;j<8;j++)if(rnd()<.52){g.fillStyle=['#ffc27a','#ffb060','#ffe0b0','#a8d8f5'][rnd()*4|0];g.globalAlpha=.55+rnd()*.45;g.fillRect(i*32+8,j*32+7,17,20);g.globalAlpha=1}});
for(const t of[grid,glow])t.wrapS=t.wrapT=T.RepeatWrapping;
const pal=[0xf0843a,0xd9cdb8,0x6fb3e0,0x2c4a78,0xd9603c,0x9cc3dc,0xe09a5c].map(c=>std(c,{map:grid,emissiveMap:glow,emissive:0xffffff,emissiveIntensity:.8}));
const tower=(p,w,h,d,mi,x=0,y=0,z=0)=>{const e=box(p,w,h,d,pal[mi%7],x,y,z),u=e.geometry.attributes.uv;for(let f=0;f<6;f++){const W=f<2?d:w,o=(rnd()*8|0)/8,v=(rnd()*8|0)/8;for(let k=0;k<4;k++){const n=f*4+k;if(f==2||f==3)u.setXY(n,.004,.004);else u.setXY(n,o+u.getX(n)*Math.max(2,Math.round(W/1.25))/8,v+u.getY(n)*Math.max(1,Math.round(h/1.5))/8)}}return e};
const cream=std(0xe2dac9),navy=std(0x20365c),ink=std(0x14233a),orange=std(0xf0843a),orange2=std(0xf7a763),blue=std(0x8cc6ea),leaf=std(0x3f8f7c);
const warm=flat(0xffc27a),ice=flat(0xa8d8f5),hot=flat(0xff8a3c);
/* A sign. Drawn again once the site's font has loaded. */
const word=(t,w,h,fg)=>{const L=t.split('\n');let c;const draw=g=>{g.clearRect(0,0,w,h);g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';let z=h/L.length*.92;do g.font=`700 ${z}px Outfit,Arial,sans-serif`;while(Math.max(...L.map(l=>g.measureText(l).width))>w*.98&&(z*=.96));L.forEach((l,i)=>g.fillText(l,w/2,h*(i+.53)/L.length))};
 const x=canvasTex(w,h,g=>{c=g;draw(g)});if(document.fonts)document.fonts.load('700 60px Outfit').then(()=>{draw(c);x.needsUpdate=true}).catch(()=>{});return x};
const sign=(p,t,w,h,x,y,z,ry,fg='#fff',bg)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),flat(0xffffff,{map:word(t,1024,1024*h/w|0,fg),transparent:!bg}));m.position.set(x,y,z);m.rotation.y=ry;p.add(m);return m};

const coreM=flat(0xd9a46a);
const lots=[],wins=[];
const lot=(i,j,stage,build,info)=>{const g=new T.Group();g.position.set((i-3)*S,0,(j-3)*S);city.add(g);const b=new T.Group();b.scale.y=.001;b.visible=false;g.add(b);build(b);lots.push({i,j,g,b,stage,info,h:0,wait:0,top:info?info.top:0});};
const pad=p=>box(p,10.6,.35,10.6,std(0x35527e));

/* The AnisBuilds building: 24 windows, and everything that is out so far. Add a tool to its list when it comes out. */
lot(4,5,0,p=>{
 box(p,10.8,.5,10.8,cream);box(p,9.4,3,9.4,navy,0,.5);box(p,7.2,14.5,7.2,orange,0,3.5);box(p,7.5,.3,7.5,orange2,0,18);
 for(const[x,w]of[[-2.6,2.6],[1.6,3.8]]){const m=new T.Mesh(new T.PlaneGeometry(w,1.9),ice);m.position.set(x,1.8,4.72);p.add(m)}
 {const m=new T.Mesh(new T.PlaneGeometry(7.4,1.9),warm);m.position.set(4.72,1.8,0);m.rotation.y=Math.PI/2;p.add(m)}
 const chip=new T.Group();chip.position.set(0,18.7,0);chip.rotation.y=Math.PI/4;p.add(chip);
 box(chip,6.2,6.2,.8,ink,0,1);box(chip,5.5,5.5,.9,std(0x274672),0,1.35);box(chip,2.9,2.9,1.05,orange,0,2.65);box(chip,1.9,1.9,1.15,coreM,0,3.15);
 const pinM=std(0xe7b36b,{metalness:.6,roughness:.35,emissive:0x4a270c});for(let k=0;k<6;k++){const o=(k-2.5)*.95;for(const s of[-1,1]){box(chip,.42,1,.4,pinM,o,s>0?7.2:0);box(chip,1,.42,.4,pinM,s*3.55,4.1+o-.21)}}
 for(const s of[-1,1])for(const o of[-.8,0,.8]){box(chip,1.1,.14,.96,flat(0x8fd0f2),s*2,4.03+o);box(chip,.14,1.1,.96,flat(0x8fd0f2),o,s>0?5.6:1.5)}
 sign(p,'AnisBuilds',6.7,1.9,0,15,3.62,0);
 const add=(x,y,z,ry)=>{const f=new T.Mesh(new T.PlaneGeometry(1.5,1.9),flat(0x6b3413));f.position.set(x,y,z);f.rotation.y=ry;p.add(f);const fr=new T.Mesh(new T.PlaneGeometry(1.72,2.12),flat(0xb5571f));fr.position.set(x-(ry?.025:0),y,z-(ry?0:.025));fr.rotation.y=ry;p.add(fr);wins.push({f,fr})};
 for(let r=0;r<3;r++)for(let c=0;c<3;c++)add((c-1)*2.2,10.6-r*2.75,3.63,0);
 for(let r=0;r<5;r++)for(let c=0;c<3;c++)add(3.63,16-r*2.75,(1-c)*2.2,Math.PI/2);
},{top:28,n:'AnisBuilds',t:'Home base.',k:'connect',agent:true,l:[]});

/* Apps. Each one is a building. Every person who uses it lights a window, 6 to a floor. When all are lit it grows a floor.
   TOTAL is everyone's real count, from the AnisBuilds connector. If it can't be reached it stays 0, so nothing here is made up. */
/* A building never runs out of windows. Once all are lit at one person each, they change color one by one, and each new color counts for ten times more people.
   tier(i,n,cap): the color step of window i when n people are in. 0 is dark. */
const TIER=[0,0xffbe6a,0x8fdcff,0xff8fb4,0xc9a2ff,0x8ff0c0],tier=(i,n,cap)=>{let t=0,u=1;while(t<TIER.length-1){const w=Math.min(cap,Math.ceil(n/u-1e-9));if(i>=w||n<=0)break;t++;n-=cap*u;u*=10}return t};
const TOTAL={pay:0,tele:0,connect:0},apps={},FH=2.35,MAXF=14,floorsFor=n=>Math.min(MAXF,Math.max(4,Math.floor(n/6)+1));
function app(k,i,j,c,crown,info){lot(i,j,0,p=>{const a=apps[k]={f:4,floors:[],glow:[],k};
 const body=std(c.body),base=std(c.base);box(p,10.6,.4,10.6,cream);box(p,9,2.6,9,base,0,.4);
 const door=flat(0x2a3d59),strip=flat(c.strip);a.door=door;a.strip=strip;a.stripOn=c.strip;for(const[x,l]of[[-2.4,2.6],[1.6,3.6]]){const m=new T.Mesh(new T.PlaneGeometry(l,1.6),door);m.position.set(x,1.6,4.52);p.add(m)}{const m=new T.Mesh(new T.PlaneGeometry(7,1.6),door);m.position.set(4.52,1.6,0);m.rotation.y=Math.PI/2;p.add(m)}
 box(p,9.15,.3,9.15,strip,0,2.85).castShadow=false;
 for(let q=0;q<MAXF;q++){const g=new T.Group();g.position.y=3.15+q*FH;p.add(g);box(g,7,FH,7,body);const ws=[];for(const s of[0,1])for(let v=0;v<3;v++){const m=flat(c.off),f=new T.Mesh(new T.PlaneGeometry(1.45,1.5),m),o=(v-1)*2.15;f.position.set(s?3.53:o,FH/2,s?-o:3.53);if(s)f.rotation.y=Math.PI/2;g.add(f);ws.push(m)}a.floors.push({g,ws})}
 a.off=c.off;const top=a.top=new T.Group();p.add(top);box(top,7,2.5,7,body);box(top,7.4,.35,7.4,strip,0,2.5);a.sign=sign(top,info.n,6.5,1.75,0,1.3,3.53,0,c.ink);crown(top,a)},info);apps[k].lot=lots[lots.length-1]}
const crownTilt=(top,a,f)=>{const g=new T.Group();g.position.set(0,2.85,0);g.rotation.y=Math.PI/4;top.add(g);f(g,a)};
app('pay',3,6,{body:0xb9c2cd,base:0x1a1d24,strip:0xe5402f,off:0x46505e,ink:'#14192a'},(top,a)=>crownTilt(top,a,g=>{box(g,6.4,4.1,.5,ink,0,.3);box(g,6.42,.8,.52,flat(0xe5402f),0,3);const chip=flat(0x6d5a3a);a.glow.push([chip,0x6d5a3a,0xffd08a]);box(g,1.1,.85,.6,chip,-1.9,1.3);box(g,2.2,.25,.56,cream,1.6,1)}),
 {top:24,k:'pay',n:'HT7 Pay',t:'Learn how to pay with an agent. You set the limit, and nothing happens without your yes. No card needed.',l:[['https://ht7pay.com','Try it'],['https://ht7pay.com/get','On your phone']]});
app('tele',5,4,{body:0x74b8e4,base:0x20365c,strip:0xa4bdd2,off:0x2c5f8c,ink:'#10223a'},(top,a)=>crownTilt(top,a,g=>{cyl(g,.2,.2,1.4,ink,-1.6);cyl(g,.2,.2,1.4,ink,1.6);box(g,7,4.6,.5,ink,0,1.2);const m=flat(0x667788,{map:canvasTex(512,330,(x,W,H)=>{x.fillStyle='#14233a';x.fillRect(0,0,W,H);[330,400,280,370].forEach((v,i)=>{x.fillStyle=i==1?'#ffb060':'#dcebf7';x.globalAlpha=i==1?1:.7;x.fillRect((W-v)/2,48+i*66,v,32)})})}),s=new T.Mesh(new T.PlaneGeometry(6.4,4),m);s.position.set(0,3.5,.27);g.add(s);a.glow.push([m,0x667788,0xffffff])}),
 {top:24,k:'tele',n:'Teleprompter',t:'Film yourself, or record your voice, while you read your script.',l:[['/teleprompter/#get','Get it free']]});
let demo=null;
const used=k=>Math.max(TOTAL[k]+(ON.has(k)&&!REAL.has(k)?1:0),ON.has(k)?1:0),crowd=k=>TOTAL[k]?`${TOTAL[k].toLocaleString('en-US')} ${TOTAL[k]==1?'window is':'windows are'} lit in this building.`:'';
function growApps(dt,t){for(const k in apps){const a=apps[k],show=!film||clockT>=at1(3)+(k=='pay'?.1:.7),want=show?1:0;a.up=a.up==null?want:calm?want:a.up+(want-a.up)*(1-Math.exp(-dt*2.2));a.lot.b.visible=a.up>.01;a.lot.b.scale.y=Math.max(.001,a.up);
  let n=film?crowdAt(k):used(k);if(demo&&demo.k==k){const q=Math.min(1,(t-demo.t)/8);n=Math.round(q*q*60);demo.n=n}
  const F=floorsFor(n);a.f=calm?F:a.f+(F-a.f)*(1-Math.exp(-dt*3));const live=n>0||film&&clockT>at1(k=='pay'?4:5)-.2&&clockT<at1(8)-.3;
  a.floors.forEach((l,i)=>{const s=Math.max(0,Math.min(1,a.f-i));l.g.visible=s>.01;l.g.scale.y=Math.max(.01,s);l.ws.forEach((m,v)=>{const id=i*6+v,s=tier(id,n,MAXF*6),own=!film&&!demo&&ON.has(k)&&id==(n-1)%(MAXF*6);m.color.setHex(own?0xffffff:s?TIER[s]:a.off)})});
  a.top.position.y=3.15+a.f*FH;a.lot.top=a.f*FH+13.5;a.door.color.setHex(live?0xffcf8f:0x2a3d59);a.strip.color.setHex(a.stripOn).multiplyScalar(live?1.1:.55);a.glow.forEach(([m,o,x])=>m.color.setHex(live?x:o))}
 if(demo){$('line').textContent='Example: '+demo.n+(demo.n==1?' person':' people');$('sub').textContent='Every person lights a window. Fill them all and it grows a floor.';if(t-demo.t>11){demo=null;at=-1;words()}}}
/* the next lot, under construction */
const site=new T.Group();site.position.set(2*S,0,2*S);city.add(site);
for(let s=0;s<4;s++)for(let k=0;k<5;k++){const a=(k-2)*2.3,e=5.6,P=[[a,e],[a,-e],[e,a],[-e,a]][s];box(site,s<2?1.3:.3,.14,s<2?.3:1.3,ice,P[0],.05,P[1])}
const cr=new T.Group();cr.position.set(1.5,0,1);site.add(cr);cyl(cr,.24,.24,13,orange,0,0,0,8);const jib=new T.Group();jib.position.y=12.4;cr.add(jib);box(jib,11,.35,.35,orange,2.6);box(jib,1.6,1.1,.9,ink,-2.5,-.4);cyl(jib,.05,.05,5,cream,6.4,-5,0,6);box(jib,2.1,1.5,2.1,blue,6.4,-6.5);

/* trees, people, traffic */
const N=150,treeA=new T.InstancedMesh(new T.IcosahedronGeometry(.85,1),std(0x4aa58c,{flatShading:true}),N),dummy=new T.Object3D();treeA.castShadow=true;
for(let i=0;i<N;i++){const gx=((rnd()*7|0)-3)*S,gz=((rnd()*7|0)-3)*S,s=rnd()<.5,a=(rnd()<.5?-1:1)*5.75,b=(rnd()*2-1)*5;dummy.position.set(gx+(s?a:b),1.1,gz+(s?b:a));dummy.scale.setScalar(.7+rnd()*.5);dummy.scale.y*=1.3;dummy.updateMatrix();treeA.setMatrixAt(i,dummy.matrix)}city.add(treeA);
const PN=26,body=new T.InstancedMesh(new T.CylinderGeometry(.17,.27,1.05,10),std(0xffffff),PN),head=new T.InstancedMesh(new T.SphereGeometry(.2,12,10),std(0xffffff),PN);
const folk=[...Array(PN)].map((_,i)=>{const r=roads[1+(rnd()*6|0)],near=i<9;body.setColorAt(i,C([0xf0843a,0xf6efe2,0x6fb3e0,0xd9603c,0x2f5a94,0xffc27a][i%6]));head.setColorAt(i,C([0x8a5636,0x5b3522,0xe0ac84,0xb57a4e,0xf0c6a4,0x6e4129][i*7%6]));return near?{h:1,c:35+(i%2?1.5:.2),a:4+i*2.4,v:(i%2?1:-1)*(.35+rnd()*.3)}:{h:rnd()<.5,c:r+(rnd()<.5?-1.5:1.5),a:(rnd()*2-1)*48,v:(rnd()<.5?-1:1)*(.4+rnd()*.5)}});
city.add(body,head);
const CN=46,cars=new T.InstancedMesh(new T.BoxGeometry(1.5,.32,.42),flat(0xffffff),CN);
const flow=[...Array(CN)].map((_,i)=>{const k=rnd()<.6;cars.setColorAt(i,C(k?0xffb366:0xb9e2fb));const v=(rnd()<.5?-1:1)*(6+rnd()*9);return{h:rnd()<.5,c:roads[1+(rnd()*6|0)]+(v>0?.5:-.5),a:(rnd()*2-1)*60,v}});city.add(cars);


/* ---------- The page: look around, leave a light, zoom out ---------- */
const KEY='anisbuilds-light';let mine=-1,film=null,litN=0;try{const v=parseInt(localStorage.getItem(KEY),10);if(v>=0&&v<24)mine=v}catch{}
const front=[4,5,6,7,8];
const PARTS=['pay','tele','connect'],load=n=>{try{return JSON.parse(localStorage.getItem(n)||'[]').filter(p=>PARTS.includes(p))}catch{return[]}},keep=(n,s)=>{try{localStorage.setItem(n,JSON.stringify([...s]))}catch{}},
 ON=new Set(load('anisbuilds-on')),REAL=new Set([...load('anisbuilds-real'),...load('anisbuilds-sent')]);
/* An agent sends people here with #on-connect+pay+tele: the lights it turned on by really using something. */
/* A tool sends people here with #lit-pay or #lit-tele after they used it themselves. */
let sent=false,self=false;function arrive(){const h=/^#(on|lit)-([a-z+]+)$/.exec(location.hash);if(!h)return false;self=h[1]=='lit';const p=h[2].split('+').filter(x=>PARTS.includes(x));if(!p.length)return false;p.forEach(x=>{ON.add(x);REAL.add(x)});keep('anisbuilds-on',ON);keep('anisbuilds-real',REAL);history.replaceState(null,'',location.pathname);return sent=true}arrive();
function paint(){wins.forEach((w,i)=>{const own=i==mine||mine<0&&!film&&i==3&&ON.has('connect'),s=film?0:tier((i*7+3)%24,TOTAL.connect,24),on=film?litN>0&&i==4||(i*7)%24<litN-1:own||s>0;w.f.material.color.set((film?on:own)?0xffe2a6:s>1?TIER[s]:on?0xffc070:0x5b2c12);w.fr.material.color.set(on?0xffb347:0x9a4a1b);w.f.scale.setScalar(on?1.08:1)});$('leave').textContent=mine<0?'Turn on my light':'See my light'}
paint();
/* 0 world, 1 chip, 2 city, 3 the window */
let z=calm?2:1.5,zt=2,az=0,azT=0,el=0;
const lines=[['',''],['Wait. Is that a chip?','You were never just looking at a city.'],['Welcome to AnisBuilds.','The first city. Every app is a building. Use one and light it up.'],['','']];
let at=-1;function words(){const i=Math.round(zt);if(i==at)return;at=i;const n=count(),all=n==PARTS.length,any=n||mine>=0;$('line').textContent=i==2&&sent?(all?'Your whole city is on.':self?'You lit this up.':'Your agent lit this up.'):i?lines[i][0]:all?'Your whole city is on.':any?'That light is yours.':'Every city starts with one light.';$('sub').textContent=i==2&&n?(all?'Zoom out and see it from space.':n+' of '+PARTS.length+' buildings lit. Tap one to light the next.'):i?lines[i][1]:all?'You can see it from space.':any?'It gets brighter with every building you light.':'Turn on yours.';$('out').textContent=i==0?'Go back in':'Zoom out'}
const say=h=>{$('say').innerHTML='<button class="x" type="button" aria-label="Close">×</button>'+h;$('say').hidden=false;$('say').querySelector('.x').onclick=()=>$('say').hidden=true},hush=()=>{$('say').hidden=true};
$('out').onclick=()=>{hush();azT=0;el=0;zt=Math.round(zt)==0?2:Math.max(0,Math.round(zt)-1);words()};
$('leave').onclick=()=>{hush();const first=mine<0;azT=0;el=0;zt=3;words();if(first){const go=()=>{mine=front[Math.random()*front.length|0];try{localStorage.setItem(KEY,mine)}catch{}count1();paint();done(true);done2()};calm?go():setTimeout(go,1700)}else{done(false);done2()}};
const done=f=>say(`<h2>${f?'Your light is on.':'Still on.'}</h2><p>${f?"You're family now. Next, go light up the other buildings, or let me tell you when a new one goes up.":'Good to see you again.'}</p><div style="display:flex;flex-wrap:wrap;gap:8px"><button class="btn" id="inside" type="button">See the buildings</button><a class="btn line" href="/#news">Keep me posted</a></div>`);const done2=()=>{const b=$('inside');if(b)b.onclick=()=>{hush();zt=2;words()}};
const halo=new T.Sprite(new T.SpriteMaterial({map:canvasTex(128,128,g=>{const q=g.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,'rgba(255,214,150,1)');q.addColorStop(.25,'rgba(255,150,60,.55)');q.addColorStop(1,'rgba(255,120,30,0)');g.fillStyle=q;g.fillRect(0,0,128,128)}),blending:T.AdditiveBlending,depthWrite:false,transparent:true,opacity:0}));halo.position.set(0,30,0);sc.add(halo);
const count=()=>ON.size;
/* tags */
lots.filter(l=>l.info).forEach(l=>{const b=document.createElement('button');b.type='button';b.textContent=l.info.n;b.onclick=l.open=()=>{const f=l.info,lit=ON.has(f.k),links=f.l.map(([u,c])=>`<a class="btn${c=='On your phone'?' line':''}" data-on="${f.k}" target="_blank" rel="noopener" href="${u}">${c}</a>`).join('');say(f.agent?`<h2>${lit?'Your agent builds here.':'Build with your agent.'}</h2><p>${lit?'The chip and every street are on.':'Connect AnisBuilds and your agent can light this city up for you, right from your chat.'}</p>${lit?'':`<ol class="steps"><li>Copy this address.<button class="copy" type="button" id="copy"><span>connect.anisbuilds.com/mcp</span><b>Copy</b></button></li><li>In Claude or Grok, add a custom connector and paste it.</li></ol>`}<div class="ask"><span>${lit?'Ask it anytime':'Then say'}</span><b>\u201cShow me my city.\u201d</b></div>${crowd('connect')?`<p class="crowd">${crowd('connect')}</p>`:''}`
  :`<h2>${f.n}</h2><p>${f.t}</p><div class="pair">${links}</div><div class="tool${lit?' lit':''}"><b>${lit?'Your window is lit.':'Use it and light a window.'}</b><span>${crowd(f.k)?crowd(f.k)+' ':''}When every window is lit, the building grows a new floor.</span></div><button class="plain ink" type="button" id="how">See how it grows</button>`);
  const cp=$('copy');if(cp)cp.onclick=()=>{const u='https://connect.anisbuilds.com/mcp',done=y=>{cp.querySelector('b').textContent=y?'Copied':'Hold to copy'};navigator.clipboard?navigator.clipboard.writeText(u).then(()=>done(true),()=>done(false)):done(false)};const h=$('how');if(h)h.onclick=()=>{hush();zt=2;azT=0;el=0;demo={k:f.k,t:tm,n:0}}};$('tags').append(b);l.tag=b;l.b.visible=true;l.b.scale.y=1});
const nx=document.createElement('button');nx.className='next';nx.type='button';nx.textContent='What should go here?';nx.onclick=()=>say('<h2>This lot is open.</h2><p>Tell me what would help you, and it could be the next thing we build.</p><div style="display:flex;flex-wrap:wrap;gap:8px"><a class="btn" href="https://www.instagram.com/anis.builds/">Tell me on Instagram</a><a class="btn line" href="/#news">Keep me posted</a></div>');$('tags').append(nx);

const aim=new T.Vector3(),aimTo=new T.Vector3();let near=1,nearTo=1;
const V=(x,y,z)=>new T.Vector3(x,y,z),smooth=t=>t*t*(3-2*t),pay=lots[0].g.position;let W=1,H=1;
/* Step back as the buildings get taller, so the tops and their names stay in view. */
const rise=()=>{let f=4;for(const k in apps)f=Math.max(f,apps[k].f||4);return film?0:(f-4)*FH};
const keys=()=>{const R=rise(),a=cam.aspect,k=Math.max(1,1.25/a),tall=a<.8;return[[V(0,-560,0),3300*k**.8,.35,.62],[V(0,0,tall?0:film?20:-13),(film?(tall?186:278)*(clockT>REVEAL?1+(clockT-REVEAL)*.006:1):tall?262:285)*k,0,1.42],[V(pay.x+(tall?1:5),(tall?6:film?6:15)+R*(tall?.3:.62),pay.z+(tall?1:3)),(tall?94:96)*k**.7*(1+R/(tall?70:40)),.785,.46],[V(pay.x,tall?7:7.4,pay.z+3.6),(tall?17:15)*k**.4,.1,.03]]};
function look(dt){const s=film&&reel[Math.max(0,step)],f=s&&s[4],C=keys()[2][0];nearTo=f?f=='both'&&cam.aspect>.8?1.2:s[5]:1;
 if(!f)aimTo.set(0,0,0);else if(f=='both')aimTo.set(cam.aspect<.8?2:0,cam.aspect<.8?9:7,0);else{const g=f=='site'?site.position:apps[f].lot.g.position;aimTo.set(g.x-C.x,(cam.aspect<.8?(f=='site'?-1:s[5]<.4?8:12):(f=='site'?4:s[5]<.4?9:8))-C.y,g.z-C.z)}
 const q=1-Math.exp(-dt*1.9);aim.lerp(aimTo,q);near+=(nearTo-near)*q}
function place(){const K=keys(),c=Math.max(0,Math.min(2.999,z)),i=c|0,t=smooth(c-i),A=K[i],B=K[i+1],L=(a,b)=>a+(b-a)*t,on2=Math.max(0,1-Math.abs(z-2)*2.2),tg=A[0].clone().lerp(B[0],t).addScaledVector(aim,on2),d=Math.exp(L(Math.log(A[1]),Math.log(B[1])))*(1+(near-1)*on2),a=L(A[2],B[2])+az,e=Math.max(.03,Math.min(1.5,L(A[3],B[3])+el));
 cam.position.set(tg.x+Math.sin(a)*Math.cos(e)*d,tg.y+Math.sin(e)*d,tg.z+Math.cos(a)*Math.cos(e)*d);cam.lookAt(tg);cam.near=d>600?40:d>40?6:.6;cam.updateProjectionMatrix();sky.position.copy(cam.position);stars.position.copy(cam.position);const s=Math.max(0,Math.min(1,z-1.05));sky.material.uniforms.a.value=s;stars.material.opacity=1-s*.75;air.material.uniforms.a.value=1-s*.6}
function size(){W=$('view').clientWidth;H=$('view').clientHeight;cam.aspect=W/H;ren.setSize(W,H,false);comp.setPixelRatio(ren.getPixelRatio());comp.setSize(W,H);place()}
addEventListener('resize',size);
$('say').addEventListener('click',e=>{const a=e.target.closest('[data-on]');if(!a)return;ON.add(a.dataset.on);try{keep('anisbuilds-on',ON)}catch{}const q=$('say').querySelector('.tool');if(q){q.classList.add('lit');if(a.dataset.on!='connect')q.querySelector('b').textContent='Your window is lit.'};paint();at=-1;words()});
addEventListener('storage',()=>{load('anisbuilds-on').forEach(p=>ON.add(p));[...load('anisbuilds-real'),...load('anisbuilds-sent')].forEach(p=>REAL.add(p));paint();at=-1;words()});
addEventListener('hashchange',()=>{if(arrive()){finish();$('door').hidden=true;hush();zt=2;paint();at=-1;words()}else direct()});
const direct=()=>{if(location.hash!='#connect')return;finish();$('door').hidden=true;zt=2;words();lots[0].open()};
/* Everyone's real count, now and once a minute while the page is open. */
const ask=()=>{if(document.hidden)return;fetch('https://connect.anisbuilds.com/api/city').then(r=>r.ok?r.json():0).then(t=>{if(!t)return;for(const k in TOTAL)TOTAL[k]=Math.max(0,Math.floor(+t[k])||0);paint();ren.shadowMap.needsUpdate=true}).catch(()=>{})};/* Their own light joins everyone's count. Someone whose agent already built here is counted once, by the agent. */
const count1=()=>{if(mine>=0&&!REAL.has('connect')&&window.cityLight)cityLight('connect',f=>{if(f){TOTAL.connect++;paint();ren.shadowMap.needsUpdate=true}})};count1();
ask();setTimeout(ask,5000);setInterval(ask,60000);
const ptr=new Map(),box0=ren.domElement;let pinch=0;const zoom=v=>{zt=Math.max(0,Math.min(3,v));words()};
let down=[0,0];const ray=new T.Raycaster();
box0.onclick=e=>{if(film||Math.hypot(e.clientX-down[0],e.clientY-down[1])>8)return;const q=box0.getBoundingClientRect();ray.setFromCamera(new T.Vector2((e.clientX-q.left)/q.width*2-1,1-(e.clientY-q.top)/q.height*2),cam);let best=null;for(const l of lots){const q=l.b.visible&&ray.intersectObject(l.b,true)[0];if(q&&(!best||q.distance<best[0]))best=[q.distance,l]}if(best)best[1].open()};
box0.onpointerdown=e=>{hush();down=[e.clientX,e.clientY];ptr.set(e.pointerId,[e.clientX,e.clientY]);box0.setPointerCapture(e.pointerId)};
box0.onpointermove=e=>{const p=ptr.get(e.pointerId);if(!p||film)return;if(ptr.size==1){azT-=(e.clientX-p[0])*.005;el=Math.max(-.35,Math.min(.6,el+(e.clientY-p[1])*.003))}p[0]=e.clientX;p[1]=e.clientY;if(ptr.size==2){const[a,b]=[...ptr.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch)zoom(zt+Math.log(d/pinch)*1.3);pinch=d}};
box0.onpointerup=box0.onpointercancel=e=>{ptr.delete(e.pointerId);pinch=0};
box0.addEventListener('wheel',e=>{e.preventDefault();if(film)return;zoom(zt-e.deltaY*.0016)},{passive:false});
/* The opening. opening.mp3 is the clock. SAY holds when each line starts. SHOT gives each line its picture: [zoom, camera speed, what to look at, how close]. */
const SAY=[[2.0,"Every city starts with a single light."],[5.1,"I turned this one on."],[8.1,"Look around. Every building here is an app we made."],[11.85,"One lets you practice paying with an agent."],[14.55,"One helps you tell your story on camera."],[17.3,"And that empty lot? That's the next one. You tell us what to build."],[22.6,"Here's how you play."],[23.95,"Use an app, and you light a window."],[26.85,"Light every window, and the building grows."],[30.2,"There's no controller. You play by using something real."],[34.5,"Now pull back."],[36.2,"See those streets? Every one of them is a wire."],[39.95,"This whole city is a computer chip."],[47.72,"But a chip can't do anything without power."],[51.02,"That's where you come in."],[53.02,"One light started this city."],[55.27,"Now it's your turn."],[56.87,"Take your spot on the block."],[58.78,"And turn your light on."],[62.53,"Welcome to AnisBuilds."]];
const START=7.50,REVEAL=42.17,FULL=60.83,OVER=68.73;
const SHOT=[[3,.3],[3,.3],[2,.3],[2,.2,'pay',.5],[2,.2,'tele',.5],[2,.2,'site',.6],[2,.2],[2,.2,'pay',.34],[2,.2,'both',.98],[2,.2,'both',.98],[1.72,.2],[1.5,.16],[1,.42],[1,.3],[1.3,.1],[3,1.1],[3,1.1],[3,1.1],[3,1.1],[2,.5,'both',.98]];
const at1=n=>SAY[n-1][0],reel=[[0,3,'',.3]];SAY.forEach(([s,w],i)=>{const k=SHOT[i];if(i==2)reel.push([START,2,'',.34]);if(i==13)reel.push([REVEAL,1,'',.42]);if(i==19)reel.push([FULL,2,'',.5,'both',.98]);reel.push([s,k[0],w,k[1],k[2],k[3]])});reel.push([at1(20)+4,2,'',.5,'both',.98]);
/* How many windows are lit in an app while he explains the game: one, then all of them, then new floors. */
const crowdAt=k=>{const s=clockT,a=at1(8)+1.3,b=at1(9)+.35;return s<a?0:s<b?(k=='pay'?1:0):Math.round(1+Math.pow(Math.min(1,(s-b)/4.2),1.5)*(k=='pay'?65:47))};
const song=new Audio('opening.mp3?v=3');song.preload='auto';let clockT=0,step=-1,t0=0,quiet=false;
const seen=()=>{try{localStorage.setItem('anisbuilds-seen','1')}catch{}};
function play(){hush();demo=null;$('door').hidden=true;film={};step=-1;litN=0;quiet=false;document.body.classList.add('film');z=zt=3;az=azT=0;el=0;paint();t0=performance.now();song.currentTime=0;song.volume=1;const p=song.play();if(p)p.catch(()=>{quiet=true;t0=performance.now()});seen()}
function finish(){if(!film)return;film=null;document.body.classList.remove('film');$('cap').classList.remove('on');zt=2;at=-1;words();paint();const v=setInterval(()=>{song.volume=Math.max(0,song.volume-.08);if(!song.volume){song.pause();clearInterval(v)}},50)}
function roll(){const t=quiet?(performance.now()-t0)/1000:song.currentTime;clockT=t;let i=0;while(i+1<reel.length&&reel[i+1][0]<=t)i++;if(i!=step){step=i;zt=reel[i][1];const w=reel[i][2],c=$('cap');c.classList.remove('on');if(w)setTimeout(()=>{if(film){c.textContent=w;c.classList.add('on')}},step?160:0)}{const n=t<at1(1)+1.5?0:t<at1(19)+.5?1:Math.min(25,2+Math.floor((t-at1(19)-.5)*11));if(n!=litN){litN=n;paint()}}if(t>OVER||song.ended)finish()}
$('enter').onclick=play;$('again').onclick=play;$('skip').onclick=finish;$('straight').onclick=()=>{$('door').hidden=true;seen()};
let back=mine>=0;try{back=back||localStorage.getItem('anisbuilds-seen')=='1'}catch{}if(back||sent||location.hash=='#connect')$('door').hidden=true;
document.addEventListener('visibilitychange',()=>{if(document.hidden&&film)finish()});
const v3=V(0,0,0);
function tags(){const on=z>1.7&&z<2.4&&$('say').hidden&&!film&&!demo&&$('door').hidden,used=[];const put=(b,x,y,zz)=>{v3.set(x,y,zz).project(cam);const w=b.offsetWidth||90,X0=(v3.x+1)/2*W-w/2,X=Math.abs(v3.x)<1?Math.min(W-w-8,Math.max(8,X0)):X0,Y0=(1-v3.y)/2*H-44;let Y=Y0,r,ok=false;for(const up of b===nx?[0]:[0,-10,-20,-30,60,80]){Y=Y0-up;r=[X,Y,X+w,Y+44];ok=on&&X>6&&r[2]<W-6&&Y>(W>760?86:100)&&r[3]<H-100&&!used.some(u=>r[0]<u[2]+6&&r[2]>u[0]-6&&r[1]<u[3]+5&&r[3]>u[1]-5);if(ok)break}b.style.visibility=ok?'visible':'hidden';if(ok){used.push(r);b.style.transform=`translate(${X}px,${Y}px)`}};
 for(const l of lots)if(l.tag)put(l.tag,l.g.position.x,l.top+1,l.g.position.z);put(nx,site.position.x+6,0,site.position.z+6)}
let last=performance.now(),tm=0,dim=1,lag=0,seenF=0;direct();
function frame(now){const raw=now-last,dt=Math.min(.05,raw/1000);last=now;if(raw<250){lag+=(raw-lag)*.05;if(++seenF>90&&lag>40&&ren.getPixelRatio()>1){ren.setPixelRatio(Math.max(1,ren.getPixelRatio()*.8));size();seenF=0;lag=0}}tm+=dt;const mv=calm?0:dt;
 if(film)roll();const top=film?reel[Math.max(0,step)][3]:1.1;z+=calm?zt-z:Math.max(-top*dt,Math.min(top*dt,(zt-z)*(1-Math.exp(-dt*(film?1.3:2.6)))));az+=(azT-az)*(1-Math.exp(-dt*5));if(!calm&&!ptr.size&&zt<2.5)azT+=dt*(film?clockT<at1(11)?.009:clockT<FULL?-azT*.5:.02:.012);
 const wired=ON.has('connect')||film;coreM.color.setHex(wired?0xfff0cc:0xc98f55).multiplyScalar(.25+.75*dim);
 const pul=.62+(ON.has('connect')&&!film?.62+.12*Math.sin(tm*3):0)+(z<1.6?.4:0)+.06*Math.sin(tm*2)+(film&&(clockT>at1(12)+1.3&&clockT<at1(14)||clockT>FULL)?.9+.3*Math.sin(tm*5)-.25:0);{const t=clockT,hit=s=>t>s?Math.exp(-(t-s)*.5):0,w=!film?0:t<at1(12)+1.2?0:t<REVEAL?.28+.3*Math.min(1,(t-at1(12)-1.2)/(REVEAL-at1(12)-1.2)):t<FULL?.5+.5*hit(REVEAL):.3+.6*hit(FULL);glowO.opacity=w*dim*(.88+.12*Math.sin(tm*4));glowB.opacity=w*dim*(.88+.12*Math.sin(tm*4+2));wireGlow.forEach(g=>g.visible=w>0)}
 dim+=((film&&clockT>at1(14)+.6&&clockT<FULL-.3?.16:1)-dim)*(1-Math.exp(-dt*(film&&clockT>FULL-.3?9:1.6)));trM.color.setHex(0xf0843a).multiplyScalar(pul*dim);trB.color.setHex(0x6fb3e0).multiplyScalar(pul*.85*dim);
 lights.material.opacity+=((film&&clockT>REVEAL&&dim>.6?1:.4*dim)-lights.material.opacity)*(1-Math.exp(-dt*2));arcs.visible=false;jib.rotation.y=Math.sin(tm*.25)*.8-.6;
 for(let i=0;i<PN;i++){const f=folk[i];f.a+=f.v*mv;if(Math.abs(f.a)>50)f.v*=-1;const x=f.h?f.a:f.c,y=f.h?f.c:f.a,b=Math.abs(Math.sin(tm*5+i))*.05;dummy.rotation.set(0,0,0);dummy.scale.setScalar(1);dummy.position.set(x,.6+b,y);dummy.updateMatrix();body.setMatrixAt(i,dummy.matrix);dummy.position.y=1.32+b;dummy.updateMatrix();head.setMatrixAt(i,dummy.matrix)}
 body.instanceMatrix.needsUpdate=head.instanceMatrix.needsUpdate=true;
 for(let i=0;i<CN;i++){const f=flow[i];f.a+=f.v*mv*(ON.has('connect')?1.9:1);if(f.a>61)f.a=-61;if(f.a<-61)f.a=61;dummy.position.set(f.h?f.a:f.c,.3,f.h?f.c:f.a);dummy.rotation.set(0,f.h?0:Math.PI/2,0);dummy.scale.setScalar(1);dummy.updateMatrix();cars.setMatrixAt(i,dummy.matrix)}cars.instanceMatrix.needsUpdate=true;
 growApps(dt,tm);if(film&&clockT>at1(3)&&clockT<at1(12)||demo||tm<3)ren.shadowMap.needsUpdate=true;
 if(mine>=0)wins[mine].f.material.color.set(0xffe2a6).multiplyScalar(1+.12*Math.sin(tm*2.4));
 halo.material.opacity=Math.max(0,1-z)*(film?.9:count()?.35+.16*count():0)*(1+.08*Math.sin(tm*2));halo.scale.setScalar(260+(film?4:count())*130);
 bloom.strength=(z>2.5?.5:.45)*(.4+.6*dim)+(film&&clockT>REVEAL&&clockT<at1(16)?.5*dim*Math.exp(-(clockT-REVEAL)*.25):0);look(dt);place();comp.render();tags();requestAnimationFrame(frame)}
ren.shadowMap.needsUpdate=true;words();size();requestAnimationFrame(frame);
}catch(e){console.error(e);$('view').innerHTML='<div class="none"><h1>The city needs a newer browser.</h1><a class="btn hot" href="/#map">See the map instead</a></div>'}
}
