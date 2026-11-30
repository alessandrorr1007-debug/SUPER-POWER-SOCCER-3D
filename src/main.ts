import * as THREE from 'three';
import './style.css';

const $ = <T extends HTMLElement>(id:string) => document.getElementById(id) as T;
const app = $('app');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x071426);
scene.fog = new THREE.Fog(0x071426, 25, 58);
const camera = new THREE.PerspectiveCamera(43, innerWidth/innerHeight, .1, 100);
camera.position.set(0,11,25); camera.lookAt(0,1,0);
const renderer = new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.6)); renderer.setSize(innerWidth,innerHeight);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace; app.prepend(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xb9e3ff,0x15233b,2));
const sun = new THREE.DirectionalLight(0xffffff,2.1); sun.position.set(-7,15,9); sun.castShadow=true; scene.add(sun);
const material=(color:number,roughness=.7,metalness=0)=>new THREE.MeshStandardMaterial({color,roughness,metalness});
const dark=material(0x101c30), turf=material(0x187c55), stripe1=material(0x209564), stripe2=material(0x16764f), chalk=material(0xe8fff5);
function cube(w:number,h:number,d:number,m:THREE.Material,x:number,y:number,z:number){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;scene.add(o);return o;}
cube(24,.5,15,dark,0,-.55,0);
const grass=new THREE.Mesh(new THREE.PlaneGeometry(20,11),turf);grass.rotation.x=-Math.PI/2;grass.position.y=-.27;grass.receiveShadow=true;scene.add(grass);
for(let i=0;i<10;i++){const s=new THREE.Mesh(new THREE.PlaneGeometry(2,11),i%2?stripe1:stripe2);s.rotation.x=-Math.PI/2;s.position.set(-9+i*2,-.255,0);scene.add(s);}
cube(.06,.025,11,chalk,0,-.22,0);
const ring=new THREE.Mesh(new THREE.TorusGeometry(1.3,.035,8,64),chalk);ring.rotation.x=Math.PI/2;ring.position.y=-.21;scene.add(ring);
for(const x of [-10.05,10.05]){cube(.16,2.1,.16,chalk,x,.8,0);cube(.16,2.1,.16,chalk,x,.8,-2.1);cube(.16,.16,2.1,chalk,x,1.85,-1.05);}
for(let i=0;i<14;i++){const light=new THREE.PointLight(i%2?0x3a9cff:0xffad54,1,9);light.position.set(-12+i*1.85,5,-7);scene.add(light);}
type Actor={group:THREE.Group,cooldown:number};
function actor(color:number,x:number,z:number):Actor{const g=new THREE.Group();const jersey=material(color,.42,.1),skin=material(0xffd0a3),pants=material(0x17243a);
const torso=new THREE.Mesh(new THREE.CapsuleGeometry(.43,.65,5,10),jersey);torso.position.y=.85;torso.castShadow=true;g.add(torso);
const head=new THREE.Mesh(new THREE.SphereGeometry(.34,16,12),skin);head.position.y=1.62;head.castShadow=true;g.add(head);
const hair=new THREE.Mesh(new THREE.SphereGeometry(.36,12,8,0,Math.PI*2,0,Math.PI*.55),dark);hair.position.y=1.76;g.add(hair);
for(const side of [-1,1]){const leg=new THREE.Mesh(new THREE.CapsuleGeometry(.13,.42,4,8),pants);leg.position.set(side*.19,.24,0);g.add(leg);}
g.position.set(x,0,z);scene.add(g);return {group:g,cooldown:0};}
const player=actor(0x159bff,-5,1), rival=actor(0xff4d5d,5,-1);
const ball=new THREE.Mesh(new THREE.SphereGeometry(.34,24,18),material(0xffffff,.3));ball.castShadow=true;scene.add(ball);
const glow=new THREE.PointLight(0xffd45c,0,6);scene.add(glow);
const velocity=new THREE.Vector3();const keys=new Set<string>(),pressed=new Set<string>();
let started=false,seconds=180,blue=0,red=0,orb=false,orbClock=8,toastTime=0;
const toast=$<HTMLDivElement>('toast');
function announce(t:string,d=1.8){toast.textContent=t;toastTime=d;}
function resetBall(){ball.position.set(0,.36,0);velocity.set(0,0,0);orb=false;}
function score(isBlue:boolean){if(isBlue){blue++;$('blueScore').textContent=String(blue);}else{red++;$('redScore').textContent=String(red);}announce(isBlue?'¡GOL AZUL!':'¡GOL ROJO!',2.2);resetBall();}
function closeEnough(a:Actor,r=1.9){return Math.hypot(ball.position.x-a.group.position.x,ball.position.z-a.group.position.z)<r;}
function shoot(){if(!started||player.cooldown>0||!closeEnough(player))return;velocity.set(blue<=red?12.5:13.5,5,ball.position.z<0?1:-1);player.cooldown=.5;announce('¡DISPARO!',.7);}
function power(){if(!started||!orb||player.cooldown>0||!closeEnough(player,2.4))return;velocity.set(16,7,0);player.cooldown=1.2;orb=false;glow.intensity=4;announce('¡HYPER SHOT!',2);}
$('play').addEventListener('click',()=>{started=true;$('start').style.display='none';announce('¡QUE COMIENCE EL PARTIDO!',2);resetBall();if(document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(()=>{});try{(screen.orientation as any)?.lock?.('landscape')?.catch?.(()=>{});}catch{}});
window.addEventListener('keydown',e=>{keys.add(e.key.toLowerCase());if(e.key===' '){e.preventDefault();shoot();}if(e.key.toLowerCase()==='e')power();});
window.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));
document.querySelectorAll<HTMLButtonElement>('[data-key]').forEach(b=>{const k=b.dataset.key!;b.addEventListener('pointerdown',e=>{e.preventDefault();pressed.add(k);if(k==='shoot')shoot();if(k==='power')power();});const up=(e:Event)=>{e.preventDefault();pressed.delete(k);};b.addEventListener('pointerup',up);b.addEventListener('pointercancel',up);b.addEventListener('contextmenu',e=>e.preventDefault());});
function has(...k:string[]){return k.some(v=>keys.has(v)||pressed.has(v));}
function move(a:Actor,x:number,z:number,dt:number,speed:number){a.group.position.x=THREE.MathUtils.clamp(a.group.position.x+x*speed*dt,-9.2,9.2);a.group.position.z=THREE.MathUtils.clamp(a.group.position.z+z*speed*dt,-4.6,4.6);if(x||z)a.group.rotation.y=Math.atan2(x,z);}
const clock=new THREE.Clock();
function update(dt:number){if(!started)return;seconds=Math.max(0,seconds-dt);const n=Math.ceil(seconds);$('timer').textContent=`${String(Math.floor(n/60)).padStart(2,'0')}:${String(n%60).padStart(2,'0')}`;
if(seconds===0){started=false;announce(blue===red?'¡EMPATE!':blue>red?'¡VICTORIA AZUL!':'¡VICTORIA ROJA!',20);$('start').style.display='grid';return;}
const x=(has('d','arrowright','right')?1:0)-(has('a','arrowleft','left')?1:0),z=(has('s','arrowdown','down')?1:0)-(has('w','arrowup','up')?1:0);move(player,x,z,dt,has('shift','dash')?7.5:5.2);
const tx=THREE.MathUtils.clamp(ball.position.x+1,-8.8,8.8),tz=THREE.MathUtils.clamp(ball.position.z,-4,4),dx=tx-rival.group.position.x,dz=tz-rival.group.position.z,dist=Math.hypot(dx,dz);if(dist>.1)move(rival,dx/dist,dz/dist,dt,4.2);
player.cooldown=Math.max(0,player.cooldown-dt);rival.cooldown=Math.max(0,rival.cooldown-dt);
velocity.y-=15*dt;ball.position.addScaledVector(velocity,dt);velocity.multiplyScalar(Math.pow(.992,dt*60));
if(ball.position.y<.35){ball.position.y=.35;if(velocity.y<0)velocity.y*=-.58;velocity.x*=.96;velocity.z*=.93;}
if(Math.abs(ball.position.z)>5.05){ball.position.z=Math.sign(ball.position.z)*5.05;velocity.z*=-.7;}
if(ball.position.x>10.2){if(Math.abs(ball.position.z)<1.5&&ball.position.y<2.2)score(true);else{ball.position.x=10.2;velocity.x*=-.75;}}
if(ball.position.x< -10.2){if(Math.abs(ball.position.z)<1.5&&ball.position.y<2.2)score(false);else{ball.position.x=-10.2;velocity.x*=-.75;}}
for(const [a,isBlue] of [[player,true],[rival,false]] as [Actor,boolean][]){const dx=ball.position.x-a.group.position.x,dz=ball.position.z-a.group.position.z,d=Math.hypot(dx,dz);if(d<.9&&ball.position.y<1.7){const inv=1/Math.max(d,.01);ball.position.x=a.group.position.x+dx*inv*.92;ball.position.z=a.group.position.z+dz*inv*.92;if(velocity.length()<3)velocity.add(new THREE.Vector3(dx*inv*2,1.3,dz*inv*2));if(!isBlue&&a.cooldown<=0){velocity.set(-11,4,0);a.cooldown=1.1;}}}
if(dist<1.05&&rival.cooldown<=0&&ball.position.x>0){velocity.set(-12,4.5,0);rival.cooldown=1.1;}
orbClock+=dt;if(!orb&&orbClock>13){orb=true;orbClock=0;announce('¡APARECIÓ EL ORBE DE PODER!',2.1);}
if(orb&&Math.hypot(player.group.position.x,player.group.position.z)<1){orb=false;announce('¡ORBE CONSEGUIDO! ACÉRCATE AL BALÓN Y USA PODER',3);}
glow.position.copy(ball.position);glow.intensity=orb?2.2:Math.max(0,glow.intensity-dt*3);ball.rotation.x+=dt*4;ball.rotation.z+=dt*5;
if(toastTime>0){toastTime-=dt;if(toastTime<=0)toast.textContent='';}}
function frame(){requestAnimationFrame(frame);const dt=Math.min(clock.getDelta(),.033);update(dt);camera.position.x+=(ball.position.x*.1-camera.position.x)*dt*1.5;camera.lookAt(camera.position.x*.35,1.2,0);renderer.render(scene,camera);}frame();
window.addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));});