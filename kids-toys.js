/* Kids World's toys and exhibits. Made from the app's Java by scripts/kids_web.py: do not edit. */
const KidsCore = (() => {
"use strict";
// The small part of the Java library that the translated Kids World code needs.
const $f = Math.fround;
const $int = x => x !== x ? 0 : x >= 2147483647 ? 2147483647 : x <= -2147483648 ? -2147483648 : x | 0;
const $s = x => x === null || x === undefined ? "null" : String(x);
const $real = x => Number.isInteger(x) ? x + ".0" : String($f(x) === x ? +x.toPrecision(8) : x);
const $signum = x => x > 0 ? 1 : x < 0 ? -1 : x;
const $rint = x => { const r = Math.round(x); return Math.abs(x % 1) === .5 && r % 2 !== 0 ? r - 1 : r; };
const $IEEEremainder = (x, y) => x - y * $rint(x / y);
const $floorMod = (a, b) => ((a % b) + b) % b;
const $floorDiv = (a, b) => Math.floor(a / b);
const $compare = (a, b) => a < b ? -1 : a > b ? 1 : 0;
const $same = (a, b) => b !== null && b !== undefined && a.toLowerCase() === b.toLowerCase();
const $get = (map, key) => map.has(key) ? map.get(key) : null;
const $parse = s => { if (!/^[+-]?\d+$/.test(s)) throw new Error("Not a number: " + s); return parseInt(s, 10); };
const $digit = (c, radix) => { const v = parseInt(String.fromCharCode(c), radix); return v !== v ? -1 : v; };
const $chars = s => Uint16Array.from(s, c => c.charCodeAt(0));
const $hash = s => { let h = 0; for (let i = 0; i < s.length; i++) h = Math.imul(31, h) + s.charCodeAt(i) | 0; return h; };
const $split = (s, by) => { const parts = s.split(new RegExp(by)); while (parts.length > 1 && parts[parts.length - 1] === "") parts.pop(); return parts; };
function $copy(from, at, to, start, n) {
    if (from.subarray) to.set(from.subarray(at, at + n), start);
    else { const part = from.slice(at, at + n); for (let i = 0; i < n; i++) to[start + i] = part[i]; }
}
function $fill(a, ...v) { if (v.length === 1) a.fill(v[0]); else a.fill(v[2], v[0], v[1]); }
function $copyOf(a, n) { return $copyRange(a, 0, n); }
function $copyRange(a, from, to) {
    if (!a.subarray) { const r = a.slice(from, to); while (r.length < to - from) r.push(null); return r; }
    const r = new a.constructor(to - from); r.set(a.subarray(from, Math.min(to, a.length))); return r;
}
function $sort(a) { if (a.subarray) a.sort(); else a.sort($compare); }
function $format(pattern, ...values) {
    let i = 0;
    return pattern.replace(/%(?:(0?)(\d*)(?:\.(\d+))?([dfsx])|(%))/g, (all, zero, width, digits, kind, percent) => {
        if (percent) return "%";
        const v = values[i++];
        const s = kind === "f" ? v.toFixed(digits === undefined ? 6 : +digits) : kind === "x" ? (v >>> 0).toString(16) : $s(v);
        return width ? s.padStart(+width, zero ? "0" : " ") : s;
    });
}
class $List extends Array {
    static get [Symbol.species]() { return Array; }
    add(x) { this.push(x); return true; }
    addLast(x) { this.push(x); }
    poll() { return this.length ? this.shift() : null; }
    pollFirst() { return this.poll(); }
    get(i) { return this[i]; }
    set(i, x) { const old = this[i]; this[i] = x; return old; }
    size() { return this.length; }
    isEmpty() { return this.length === 0; }
    clear() { this.length = 0; }
    contains(x) { return this.includes(x); }
}
class $Text {
    constructor(s = "") { this.s = typeof s === "string" ? s : ""; }
    append(x) { this.s += x; return this; }
    length() { return this.s.length; }
    toString() { return this.s; }
}
// java.util.Random in two 24-bit halves, so both versions plant the same flowers.
class $Random {
    constructor(seed = 1) { this.hi = Math.floor(Number(seed) / 16777216) % 16777216 ^ 0x5DE; this.lo = Number(seed) % 16777216 ^ 0xECE66D; }
    next(bits) {
        // seed * 0x5DEECE66D + 0xB, modulo 2^48
        const a = this.lo, b = this.hi;
        const low = a * 0xECE66D + 11, carry = Math.floor(low / 16777216);
        this.lo = low % 16777216;
        this.hi = (a * 0x5DE + b * 0xECE66D + carry) % 16777216;
        return Math.floor((this.hi * 16777216 + this.lo) / 2 ** (48 - bits)) | 0;
    }
    nextFloat() { return (this.next(24) & 0xffffff) / 16777216; }
    nextDouble() { return ((this.next(26) >>> 0 & 0x3ffffff) * 134217728 + (this.next(27) & 0x7ffffff)) / 9007199254740992; }
    nextBoolean() { return this.next(1) !== 0; }
    nextInt(n) {
        if (n === undefined) return this.next(32);
        if ((n & -n) === n) return Number(BigInt(n) * BigInt(this.next(31)) >> 31n);
        let bits, v;
        do { bits = this.next(31); v = bits % n; } while (bits - v + (n - 1) > 2147483647);
        return v;
    }
}
// Java fills in a class's static fields when something first uses the class.
function $lazy(type, names, start) {
    let begun = false;
    const run = () => {
        if (begun) return;
        begun = true;
        for (const n of names) Object.defineProperty(type, n, {value: undefined, writable: true, configurable: true, enumerable: true});
        start();
    };
    for (const n of names) Object.defineProperty(type, n, {
        configurable: true, get() { run(); return type[n]; }, set(v) { run(); type[n] = v; }});
}
class KidsToys {
constructor(){}
$fields$KidsToys(){}
$init$KidsToys(){this.$fields$KidsToys();
return this;}
static park(){
return new PlayPark().$init$PlayPark();
}
static yard(){
return new BuildYard().$init$BuildYard();
}
static wonder(){
return new WonderPark().$init$WonderPark();
}
static wall(){
return PlayWorld.roundWall();
}
static floor(){
return PlayWorld.lawnFloor();
}
static lid(){
return PlayWorld.lid();
}
static surroundings(world){
return world.surroundings();
}
static lawn(world){
return world.lawn();
}
static model(id){
return PlayModels.get(id);
}
static models(){
return 112;
}
static frame(world,dt,pointing,press,dx,dy,dz){
world.frame_F_Bo_Bo_Bo_F_F_F_F_F_F(dt,pointing,false,press,0,0,0,dx,dy,dz);
}
static press(world,name,x,z){
return world.remote_String_F_F(name,x,z);
}
static clip(world){
return world._voice;
}
static text(world){
return world._heading;
}
}
$lazy(KidsToys,[],()=>{});
class PlayWorld {
constructor(){this._scenery=null;this._far=null;this._planting=null;this._shape=null;this._tint=null;this._glow=null;this._pose=null;this._count=0;this._solid=0;this._night=0;this._calm=false;this._heading=null;this._voice=null;this._messages=0;this._sounds=null;this._toyX=null;this._toyY=null;this._toyZ=null;this._toyR=null;this._toyCount=0;this._target=0;this._aimX=0;this._aimY=0;this._aimZ=0;this._aimed=false;this._nightTarget=0;this._clock=0;this._rng=null;this._held$PlayWorld=0;this._spent$PlayWorld=false;this._lastTarget$PlayWorld=0;this._bit$PlayWorld=null;this._bitTint$PlayWorld=null;this._bitShape$PlayWorld=null;this._bitGlow$PlayWorld=null;this._nextBit$PlayWorld=0;this._scratch$PlayWorld=null;}
$fields$PlayWorld(){this._scenery=new Mesh().$init$Mesh();
this._far=new Mesh().$init$Mesh();
this._planting=this._scenery;
this._shape=new Int32Array(420);
this._tint=new Int32Array(420);
this._glow=new Array(420).fill(false);
this._pose=Array.from({length:420},()=>new Float32Array(16));
this._heading="";
this._sounds=new $List();
this._toyX=new Float32Array(64);
this._toyY=new Float32Array(64);
this._toyZ=new Float32Array(64);
this._toyR=new Float32Array(64);
this._target=-1;
this._rng=new $Random(20261222);
this._lastTarget$PlayWorld=-1;
this._bit$PlayWorld=Array.from({length:72},()=>new Float32Array(10));
this._bitTint$PlayWorld=new Int32Array(72);
this._bitShape$PlayWorld=new Int32Array(72);
this._bitGlow$PlayWorld=new Array(72).fill(false);
this._scratch$PlayWorld=new Float32Array(16);
}
$init$PlayWorld(){this.$fields$PlayWorld();
return this;}
dwell(toy){
return 0.6000000238418579;
}
groundReacts(){
return false;
}
frame_F_Bo_Bo_Bo_F_F_F_F_F_F(dt,pointing,gaze,press,ox,oy,oz,dx,dy,dz){
(dt=Math.max(0,Math.min(dt,0.10000000149011612)));
(this._clock=$f(this._clock+dt));
(this._night=$f(this._night+$f(($f(this._nightTarget-this._night))*Math.min(1,$f(dt*1.600000023841858)))));
(this._toyCount=0);
this.step(dt);
this.moveBits$PlayWorld(dt);
(this._aimed=pointing);
(this._target=(pointing?this.pick$PlayWorld(ox,oy,oz,dx,dy,dz):-1));
if((this._target!==this._lastTarget$PlayWorld)){
(this._held$PlayWorld=0);
(this._spent$PlayWorld=false);
(this._lastTarget$PlayWorld=this._target);
}
if(((this._target>=0)&&press)){
(this._spent$PlayWorld=true);
(this._held$PlayWorld=0);
this.touch(this._target);
}
else if((((this._target>=0)&&gaze)&&!this._spent$PlayWorld)){
let need=this.dwell(this._target);
(this._held$PlayWorld=$f(this._held$PlayWorld+dt));
if(((need>0)&&(this._held$PlayWorld>=need))){
(this._spent$PlayWorld=true);
(this._held$PlayWorld=0);
this.touch(this._target);
}
}
(this._count=0);
this.draw();
this.drawBits$PlayWorld();
(this._solid=this._count);
if(pointing)this.drawCursor$PlayWorld(ox,oy,oz,(((gaze&&(this._target>=0))&&!this._spent$PlayWorld)?$f(this._held$PlayWorld/Math.max(0.009999999776482582,this.dwell(this._target))):0));
}
tap_F_F_F(dx,dy,dz){
let hit=this.pick$PlayWorld(0,0,0,dx,dy,dz);
if((hit>=0))this.touch(hit);
}
pick$PlayWorld(ox,oy,oz,dx,dy,dz){
let best=40;
let found=-1;
for(let i=0;(i<this._toyCount);i++){
let x=$f(ox-this._toyX[i]);
let y=$f(oy-this._toyY[i]);
let z=$f(oz-this._toyZ[i]);
let b=$f($f($f(x*dx)+$f(y*dy))+$f(z*dz));
let c=$f($f($f($f(x*x)+$f(y*y))+$f(z*z))-$f(this._toyR[i]*this._toyR[i]));
let d=$f($f(b*b)-c);
if((d<0))continue;
let t=$f((-b)-$f(Math.sqrt(d)));
if(((t>0.30000001192092896)&&(t<best))){
(best=t);
(found=i);
}
}
if((dy<(-0.019999999552965164))){
let t=$f(($f((-1.5)-oy))/dy);
if(((t>0)&&(t<best))){
(best=t);
(found=(this.groundReacts()?1000:-1));
}
}
let at=((best<40)?best:9);
(this._aimX=$f(ox+$f(dx*at)));
(this._aimY=$f(oy+$f(dy*at)));
(this._aimZ=$f(oz+$f(dz*at)));
return found;
}
toy(x,y,z,r){
(this._toyX[this._toyCount]=x);
(this._toyY[this._toyCount]=y);
(this._toyZ[this._toyCount]=z);
(this._toyR[this._toyCount]=r);
return this._toyCount++;
}
lawn(){
return "ground_meadow";
}
static roundWall(){
let sides=72;
let out=new Float32Array(Math.imul(Math.imul(sides,6),5));
let p=0;
for(let i=0;(i<sides);i++)for(let k=0;(k<6);k++){
let across=((((k===1)||(k===2))||(k===4))?1:0);
let up=((((k===2)||(k===4))||(k===5))?1:0);
let a=((2*3.141592653589793)*(((((i+across|0))/sides)-0.5)));
(out[p++]=$f(30*PlayWorld.sin(a)));
(out[p++]=((up===1)?35.34000015258789:(-11.779999732971191)));
(out[p++]=$f((-30)*PlayWorld.cos(a)));
(out[p++]=$f(((i+across|0))/sides));
(out[p++]=up);
}
return out;
}
static lid(){
let m=new Mesh().$init$Mesh();
for(let i=0;(i<48);i++){
let q=((3.141592653589793*i)/24);
let r=((3.141592653589793*((i+1|0)))/24);
m.point_F_F_F_I($f(($f(30+0.30000001192092896))*PlayWorld.cos(q)),$f(35.34000015258789-0.4000000059604645),$f(($f(30+0.30000001192092896))*PlayWorld.sin(q)),4887516);
m.point_F_F_F_I(0,$f(35.34000015258789+9),0,4887516);
m.point_F_F_F_I($f(($f(30+0.30000001192092896))*PlayWorld.cos(r)),$f(35.34000015258789-0.4000000059604645),$f(($f(30+0.30000001192092896))*PlayWorld.sin(r)),4887516);
}
return m;
}
static lawnFloor(){
let sides=48;
let out=new Float32Array(Math.imul(Math.imul(sides,3),5));
let p=0;
for(let i=0;(i<sides);i++)for(let k=0;(k<3);k++){
let a=(((2*3.141592653589793)*((i+(((k===2)?1:0))|0)))/sides);
let x=((k===0)?0:$f(29.5*PlayWorld.cos(a)));
let z=((k===0)?0:$f(29.5*PlayWorld.sin(a)));
(out[p++]=x);
(out[p++]=(-1.5));
(out[p++]=z);
(out[p++]=$f(x/3.200000047683716));
(out[p++]=$f(z/3.200000047683716));
}
return out;
}
item(id,color,lit){
if((this._count===420))return this._scratch$PlayWorld;
(this._shape[this._count]=id);
(this._tint[this._count]=color);
(this._glow[this._count]=lit);
return this._pose[this._count++];
}
put_I_I_Bo_F_F_F_F_F_F_F(id,color,lit,x,y,z,yaw,pitch,roll,scale){
let out=this.item(id,color,lit);
StoryStage.pose_AF_F_F_F_F_F_F_F(out,x,y,z,yaw,pitch,roll,scale);
return out;
}
put_I_AF_F_F_F_F_F_F_F(id,parent,x,y,z,yaw,pitch,roll,scale){
let out=this.item(id,16777215,false);
StoryStage.compose(out,parent,x,y,z,yaw,pitch,roll,scale);
return out;
}
static stretch(m,x,y,z){
for(let i=0;(i<3);i++){
(m[i]*=x);
(m[(4+i|0)]*=y);
(m[(8+i|0)]*=z);
}
}
drawCursor$PlayWorld(ox,oy,oz,progress){
let d=$f(Math.sqrt($f($f($f(($f(this._aimX-ox))*($f(this._aimX-ox)))+$f(($f(this._aimY-oy))*($f(this._aimY-oy))))+$f(($f(this._aimZ-oz))*($f(this._aimZ-oz))))));
let s=$f(Math.max(0.4000000059604645,d)*0.006500000134110451);
let hot=(this._target>=0);
this.put_I_I_Bo_F_F_F_F_F_F_F(0,(hot?16770155:16777215),true,this._aimX,this._aimY,this._aimZ,0,0,0,(hot?$f(s*1.350000023841858):s));
if(!hot)return;
let yaw=$f(Math.atan2($f(ox-this._aimX),$f(oz-this._aimZ)));
let pitch=$f(Math.asin(Math.max(-1,Math.min(1,$f(($f(this._aimY-oy))/Math.max(0.009999999776482582,d))))));
let ring=this.put_I_I_Bo_F_F_F_F_F_F_F(5,8257494,true,this._aimX,this._aimY,this._aimZ,yaw,$f(pitch+$f($f(3.141592653589793)/2)),0,$f(s*4.199999809265137));
let beads=Math.min(12,$int(($f(progress*12.989999771118164))));
for(let i=0;(i<beads);i++){
let a=((3.141592653589793*i)/6);
let u=$f(Math.sin(a));
let v=(-$f(Math.cos(a)));
this.put_I_I_Bo_F_F_F_F_F_F_F(0,16765503,true,$f($f($f(ring[0]*u)+$f(ring[8]*v))+this._aimX),$f($f($f(ring[1]*u)+$f(ring[9]*v))+this._aimY),$f($f($f(ring[2]*u)+$f(ring[10]*v))+this._aimZ),0,0,0,$f(s*0.949999988079071));
}
}
spark(id,color,lit,x,y,z,vx,vy,vz,life,size,gravity){
let b=this._bit$PlayWorld[this._nextBit$PlayWorld];
(this._bitTint$PlayWorld[this._nextBit$PlayWorld]=color);
(this._bitShape$PlayWorld[this._nextBit$PlayWorld]=id);
(this._bitGlow$PlayWorld[this._nextBit$PlayWorld]=lit);
(this._nextBit$PlayWorld=(((this._nextBit$PlayWorld+1|0))%72));
(b[0]=x);
(b[1]=y);
(b[2]=z);
(b[3]=vx);
(b[4]=vy);
(b[5]=vz);
(b[6]=0);
(b[7]=life);
(b[8]=size);
(b[9]=gravity);
}
between(a,b){
return $f(a+$f(($f(b-a))*this._rng.nextFloat()));
}
burst(id,color,lit,x,y,z,n,speed,size,gravity){
if(this._calm)(n=Math.max(3,(n/3|0)));
for(let i=0;(i<n);i++){
let a=((this._rng.nextFloat()*3.141592653589793)*2);
let b=Math.asin(this.between((-0.6000000238418579),1));
let v=$f(speed*this.between(0.6000000238418579,1));
this.spark(id,((color<0)?PlayModels._RAINBOW_COLORS[this._rng.nextInt(8)]:color),lit,x,y,z,$f(v*$f(((Math.cos(a)*Math.cos(b))))),$f(v*$f(Math.sin(b))),$f(v*$f(((Math.sin(a)*Math.cos(b))))),this.between(0.800000011920929,1.5),$f(size*this.between(0.699999988079071,1.2000000476837158)),gravity);
}
}
moveBits$PlayWorld(dt){
for(const b of this._bit$PlayWorld){
if((b[6]>=b[7]))continue;
(b[6]+=dt);
(b[4]-=$f(b[9]*dt));
for(let i=0;(i<3);i++)(b[i]+=$f(b[(3+i|0)]*dt));
if((b[1]<$f((-1.5)+0.019999999552965164))){
(b[1]=$f((-1.5)+0.019999999552965164));
(b[4]=$f(Math.abs(b[4])*0.25));
(b[3]*=0.6000000238418579);
(b[5]*=0.6000000238418579);
}
}
}
drawBits$PlayWorld(){
for(let i=0;(i<72);i++){
let b=this._bit$PlayWorld[i];
if((b[6]>=b[7]))continue;
let left=$f(1-$f(b[6]/b[7]));
let s=$f($f(b[8]*(((this._bitShape$PlayWorld[i]===4)?$f(0.5+$f(1.100000023841858*($f(1-left)))):1)))*Math.min(1,$f(left*3)));
let spin=(((this._bitShape$PlayWorld[i]===1)||(this._bitShape$PlayWorld[i]===2))?$f($f(b[6]*7)+i):0);
this.put_I_I_Bo_F_F_F_F_F_F_F(this._bitShape$PlayWorld[i],this._bitTint$PlayWorld[i],this._bitGlow$PlayWorld[i],b[0],b[1],b[2],spin,$f(spin*0.699999988079071),0,s);
}
}
sound(s){
if((this._sounds.size()<24))this._sounds.add(s);
}
note(hz,delay){
this.sound(Float32Array.of(hz,hz,0.8999999761581421,0,0.5,0,delay,0.10000000149011612));
}
pop(){
this.sound(Float32Array.of(700,140,0.10999999940395355,0.75,0.6000000238418579,0,0,0));
}
thud(delay){
this.sound(Float32Array.of(130,45,0.2199999988079071,0.25,0.8999999761581421,0,delay,0));
}
boing(){
this.sound(Float32Array.of(170,520,0.3400000035762787,0,0.5,18,0,0.15000000596046448));
}
whoosh(seconds){
this.sound(Float32Array.of(90,340,seconds,0.8500000238418579,0.6000000238418579,0,0,0));
}
roar(){
this.sound(Float32Array.of(150,62,1.100000023841858,0.3499999940395355,0.800000011920929,27,0.05000000074505806,0.800000011920929));
}
trumpet(){
this.sound(Float32Array.of(290,640,0.75,0.07999999821186066,0.550000011920929,16,0,0.75));
}
quack(){
this.sound(Float32Array.of(520,330,0.1599999964237213,0.10000000149011612,0.550000011920929,44,0,0.8999999761581421));
}
meow(){
this.sound(Float32Array.of(520,760,0.2199999988079071,0,0.4000000059604645,6,0,0.5));
this.sound(Float32Array.of(760,420,0.3799999952316284,0,0.4000000059604645,6,0.20000000298023224,0.5));
}
whistle(){
this.sound(Float32Array.of(622,622,0.5,0.05999999865889549,0.3199999928474426,0,0,0.20000000298023224));
this.sound(Float32Array.of(784,784,0.5,0.05999999865889549,0.3199999928474426,0,0,0.20000000298023224));
this.sound(Float32Array.of(622,650,0.800000011920929,0.05999999865889549,0.3199999928474426,0,0.6200000047683716,0.20000000298023224));
this.sound(Float32Array.of(784,820,0.800000011920929,0.05999999865889549,0.3199999928474426,0,0.6200000047683716,0.20000000298023224));
}
sparkle(){
for(let i=0;(i<4);i++)this.note(Float32Array.of(784,988,1175,1568)[i],$f(i*0.07999999821186066));
}
fanfare(){
for(let i=0;(i<6);i++)this.note(Float32Array.of(523,659,784,1047,784,1047)[i],$f(i*0.15000000596046448));
}
say(text,clip){
(this._heading=text);
(this._voice=clip);
this._messages++;
}
static ease(t){
(t=Math.max(0,Math.min(1,t)));
return $f($f(t*t)*($f(3-$f(2*t))));
}
static sin(a){
return $f(Math.sin(a));
}
static cos(a){
return $f(Math.cos(a));
}
sky_I_I_I(low,middle,top){
this.band_F_F_F_F_I_I$PlayWorld(40,-3,39,6,low,middle);
this.band_F_F_F_F_I_I$PlayWorld(39,6,30,24,middle,top);
this.band_F_F_F_F_I_I$PlayWorld(30,24,0,38,top,Mesh.mix_I_I_F(top,1916815,0.25));
}
ground_I_I(near,far){
for(let r=0;(r<40);(r=$int(r+2)))this.band_F_F_F_F_I_I$PlayWorld(r,(-1.5),(r+2|0),(-1.5),Mesh.mix_I_I_F(near,far,$f(r/40)),Mesh.mix_I_I_F(near,far,$f(((r+2|0))/40)));
}
band_F_F_F_F_I_I$PlayWorld(a,b,c,d,lower,upper){
for(let i=0;(i<48);i++){
let q=((3.141592653589793*i)/24);
let r=((3.141592653589793*((i+1|0)))/24);
this._far.point_F_F_F_I($f(a*PlayWorld.cos(q)),b,$f(a*PlayWorld.sin(q)),lower);
this._far.point_F_F_F_I($f(c*PlayWorld.cos(q)),d,$f(c*PlayWorld.sin(q)),upper);
this._far.point_F_F_F_I($f(a*PlayWorld.cos(r)),b,$f(a*PlayWorld.sin(r)),lower);
this._far.point_F_F_F_I($f(c*PlayWorld.cos(q)),d,$f(c*PlayWorld.sin(q)),upper);
this._far.point_F_F_F_I($f(a*PlayWorld.cos(r)),b,$f(a*PlayWorld.sin(r)),lower);
this._far.point_F_F_F_I($f(c*PlayWorld.cos(r)),d,$f(c*PlayWorld.sin(r)),upper);
}
}
disc(x,z,rx,rz,lift,inner,outer){
for(let i=0;(i<36);i++){
let a=((3.141592653589793*i)/18);
let b=((3.141592653589793*((i+1|0)))/18);
this._scenery.point_F_F_F_I(x,$f((-1.5)+lift),z,inner);
this._scenery.point_F_F_F_I($f(x+$f(rx*PlayWorld.cos(a))),$f((-1.5)+lift),$f(z+$f(rz*PlayWorld.sin(a))),outer);
this._scenery.point_F_F_F_I($f(x+$f(rx*PlayWorld.cos(b))),$f((-1.5)+lift),$f(z+$f(rz*PlayWorld.sin(b))),outer);
}
}
hills(a,b){
for(let i=0;(i<18);i++){
let q=(((3.141592653589793*i)/9)+0.12);
let r=$f(25+$f(4*PlayWorld.sin((i*2.3))));
let h=$f(3.200000047683716+$f(1.600000023841858*PlayWorld.sin((i*1.7))));
this._far.orb($f(r*PlayWorld.sin(q)),$f((-1.5)-0.6000000238418579),$f((-r)*PlayWorld.cos(q)),$f(6.5+$f(PlayWorld.sin(i)*1.2000000476837158)),h,4.199999809265137,18,8,(((i%2)===0)?a:b));
}
}
stand(model,x,z,yaw,scale){
let p=new Float32Array(16);
StoryStage.pose_AF_F_F_F_F_F_F_F(p,x,(-1.5),z,yaw,0,0,scale);
this._planting.add(PlayModels.get(model),p);
}
lawnFlowers(n,from,to){
for(let i=0;(i<n);i++){
let a=this.between(0,6.2829999923706055);
let r=this.between(from,to);
PlayModels.bloom(this._planting,$f(r*PlayWorld.sin(a)),(-1.5),$f((-r)*PlayWorld.cos(a)),this.between(0.14000000059604645,0.2800000011920929),PlayModels._RAINBOW_COLORS[this._rng.nextInt(8)]);
}
for(let i=0;(i<Math.imul(n,4));i++){
let a=this.between(0,6.2829999923706055);
let r=this.between(from,$f(to+4));
let x=$f(r*PlayWorld.sin(a));
let z=$f((-r)*PlayWorld.cos(a));
let h=this.between(0.07999999821186066,0.2199999988079071);
for(let j=-1;(j<=1);j++)this._planting.tri_F_F_F_F_F_F_F_F_F_I($f(x-0.029999999329447746),(-1.5),z,$f(x+0.029999999329447746),(-1.5),$f(z+0.009999999776482582),$f(x+$f(j*0.05999999865889549)),$f((-1.5)+h),z,5550159);
}
}
drawSkyLife(balloons){
for(let i=0;(i<5);i++){
let a=((i*1.27)+(this._clock*0.006));
this.put_I_I_Bo_F_F_F_F_F_F_F(34,Mesh.mix_I_I_F(16777215,9280713,this._night),true,$f(27*PlayWorld.sin(a)),$f(9.5+$f(2*PlayWorld.sin((i*2.1)))),$f(-27*PlayWorld.cos(a)),$f((-a)),0,0,$f(1.5+$f(0.30000001192092896*PlayWorld.sin(Math.imul(i,3)))));
}
for(let i=0;(i<balloons);i++){
let a=((0.95+(i*2.5))+(this._clock*0.012));
this.put_I_I_Bo_F_F_F_F_F_F_F(32,16777215,false,$f(18*PlayWorld.sin(a)),$f($f(6.599999904632568+i)+$f(0.4000000059604645*PlayWorld.sin(((this._clock*0.5)+i)))),$f(-18*PlayWorld.cos(a)),$f((-a)),0,0,1.5);
}
if((this._night>0.3499999940395355))this.put_I_I_Bo_F_F_F_F_F_F_F(29,Mesh.mix_I_I_F(2766182,16777215,Math.min(1,$f(($f(this._night-0.3499999940395355))*1.7000000476837158))),true,0,(-1.5),0,$f(this._clock*0.004000000189989805),0,0,1);
else for(let i=0;(i<3);i++){
let a=((this._clock*0.12)+(i*0.16));
let x=$f(14*PlayWorld.sin(a));
let y=$f($f(5.599999904632568+$f(i*0.3499999940395355))+$f(0.30000001192092896*PlayWorld.sin($f(this._clock+i))));
let z=$f(-14*PlayWorld.cos(a));
let flap=$f(0.550000011920929*PlayWorld.sin($f($f(this._clock*8)+Math.imul(i,2))));
this.put_I_I_Bo_F_F_F_F_F_F_F(0,16777215,false,x,y,z,$f((-a)),0,0,1);
PlayWorld.stretch(this._pose[(this._count-1|0)],0.20000000298023224,0.07000000029802322,0.07000000029802322);
this.put_I_I_Bo_F_F_F_F_F_F_F(33,15988731,false,x,y,z,$f($f((-a))+1.5700000524520874),0,flap,1);
this.put_I_I_Bo_F_F_F_F_F_F_F(33,15134196,false,x,y,z,$f($f((-a))-1.5700000524520874),0,flap,1);
}
}
}
$lazy(PlayWorld,[],()=>{});
class PlayModels {
constructor(){}
$fields$PlayModels(){}
$init$PlayModels(){this.$fields$PlayModels();
return this;}
static get(id){
if((PlayModels._CACHE[id]===null)){
let m=new Mesh().$init$Mesh();
PlayModels.build_Mesh_I(m,id);
if(((((id===27)||(id===3))||(id===2))||(id===7)))PlayModels.shine(m,1.399999976158142);
if((((id===28)||(id===34))||(id===32)))PlayModels.shine(m,1.149999976158142);
(PlayModels._CACHE[id]=m);
}
return PlayModels._CACHE[id];
}
static shine(m,gain){
for(let i=3;(i<m._size);(i=$int(i+6)))for(let k=0;(k<3);k++)(m._data[(i+k|0)]=Math.min(1,$f($f(m._data[(i+k|0)]*gain)+0.03999999910593033)));
}
static build_Mesh_I(m,id){
switch(id){
case 0:m.orb(0,0,0,1,1,1,12,8,16777215);
break;
case 1:m.box_F_F_F_F_F_F_I(0,0,0,1,0.11999999731779099,0.6200000047683716,16777215);
break;
case 2:PlayModels.star(m);
break;
case 3:PlayModels.marker(m);
break;
case 4:PlayModels.puff(m);
break;
case 5:m.torus(0,0,0,1,0.07000000029802322,28,6,true,16777215);
break;
case 6:PlayModels.rocket(m);
break;
case 7:PlayModels.flame_Mesh(m);
break;
case 8:PlayModels.chute(m);
break;
case 9:PlayModels.dinoBody(m);
break;
case 10:PlayModels.dinoHead(m);
break;
case 11:PlayModels.dinoJaw(m);
break;
case 12:PlayModels.dinoTail(m);
break;
case 13:PlayModels.elephantBody(m);
break;
case 14:PlayModels.elephantTrunk(m);
break;
case 15:m.orb(0.27000001072883606,0,0,0.3400000035762787,0.4000000059604645,0.054999999701976776,14,8,9413560);
m.orb(0.2800000011920929,(-0.019999999552965164),0.03500000014901161,0.25,0.30000001192092896,0.04500000178813934,12,6,15315901);
break;
case 16:PlayModels.key_Mesh(m);
break;
case 17:PlayModels.balloon_Mesh(m);
break;
case 18:PlayModels.block_Mesh(m);
break;
case 19:PlayModels.engine(m);
break;
case 20:PlayModels.wagon(m);
break;
case 21:PlayModels.canopy(m);
break;
case 22:m.orb(0,0,0,0.10000000149011612,0.0949999988079071,0.10000000149011612,10,6,15087942);
m.rod_F_F_F_F_F_F_F_F_I(0,0.07999999821186066,0,0.019999999552965164,0.15000000596046448,0,0.012000000104308128,0.008999999612569809,7031343);
m.orb(0.04500000178813934,0.14000000059604645,0,0.04500000178813934,0.012000000104308128,0.024000000208616257,8,4,7061337);
break;
case 23:PlayModels.botBody(m);
break;
case 24:PlayModels.botHead(m);
break;
case 25:PlayModels.botArm(m);
break;
case 26:PlayModels.duck_Mesh(m);
break;
case 27:PlayModels.sun(m);
break;
case 28:PlayModels.moon_Mesh(m);
break;
case 29:PlayModels.nightSky(m);
break;
case 30:PlayModels.carousel(m);
break;
case 31:PlayModels.pony(m);
break;
case 32:PlayModels.airBalloon(m);
break;
case 33:m.tri_F_F_F_F_F_F_F_F_F_I(0,0,0.09000000357627869,0,0,(-0.09000000357627869),0.41999998688697815,0.019999999552965164,(-0.05000000074505806),16777215);
break;
case 34:PlayModels.cloud(m);
break;
case 35:PlayModels.rainbow(m);
break;
case 36:PlayModels.house_Mesh(m);
break;
case 37:PlayModels.windows(m);
break;
case 38:PlayModels.tree_Mesh(m);
break;
case 39:PlayModels.flowers(m);
break;
case 40:PlayModels.car_Mesh(m);
break;
case 41:PlayModels.castle(m);
break;
case 42:PlayModels.mill(m);
break;
case 43:PlayModels.sails(m);
break;
case 44:m.lathe(0,0,0,12,4020851,Float32Array.of(0.17000000178813934,0,0.17000000178813934,0.05000000074505806,0.05999999865889549,0.10999999940395355,0.04500000178813934,1.149999976158142,0.11999999731779099,1.2000000476837158,0,1.2000000476837158));
m.lathe(0,1.4199999570846558,0,12,4020851,Float32Array.of(0.1899999976158142,0,0,0.12999999523162842));
break;
case 45:m.orb(0,1.309999942779541,0,0.125,0.12999999523162842,0.125,12,8,16771496);
break;
case 46:PlayModels.cat(m);
break;
case 47:PlayModels.snowman(m);
break;
case 48:m.box_F_F_F_F_F_F_I(0,0,0,2.619999885559082,0.029999999329447746,0.23999999463558197,15980971);
m.box_F_F_F_F_F_F_I(0,(-0.02800000086426735),0.10000000149011612,2.619999885559082,0.05000000074505806,0.029999999329447746,13605469);
break;
case 50:m.rod_F_F_F_F_F_F_F_F_I(0,0,0,0,0.8500000238418579,0,0.14000000059604645,0.07999999821186066,9067066);
m.orb(0,1.1799999475479126,0,0.5400000214576721,0.47999998927116394,0.5199999809265137,10,6,5813096);
m.orb(0.30000001192092896,1,0.10000000149011612,0.3400000035762787,0.28999999165534973,0.3199999928474426,8,5,7326324);
m.orb((-0.30000001192092896),1.4500000476837158,0.03999999910593033,0.3199999928474426,0.2800000011920929,0.30000001192092896,8,5,8181375);
break;
case 49:m.orb(0,0,0,0.1599999964237213,0.09000000357627869,0.05000000074505806,12,6,16777215);
m.tri_F_F_F_F_F_F_F_F_F_I((-0.11999999731779099),0,0,(-0.25999999046325684),0.10000000149011612,0,(-0.25999999046325684),(-0.10000000149011612),0,16777215);
m.orb(0.09000000357627869,0.019999999552965164,0.04500000178813934,0.017000000923871994,0.017000000923871994,0.012000000104308128,6,4,1845816);
break;
default:WonderModels.build_Mesh_I(m,id);
}
}
static eye_Mesh_F_F_F_F(m,x,y,z,r){
m.orb(x,y,z,r,$f(r*1.1200000047683716),$f(r*0.6200000047683716),12,8,16776694);
m.orb(x,y,$f(z+$f(r*0.41999998688697815)),$f(r*0.5799999833106995),$f(r*0.6600000262260437),$f(r*0.3400000035762787),10,6,1845816);
m.orb($f(x-$f(r*0.20000000298023224)),$f(y+$f(r*0.2800000011920929)),$f(z+$f(r*0.7200000286102295)),$f(r*0.1899999976158142),$f(r*0.1899999976158142),$f(r*0.10000000149011612),6,4,16777215);
}
static smile(m,x,y,z,w,r,c){
m.tube(6,c,Float32Array.of($f(x-w),$f(y+$f(w*0.3499999940395355)),z,r,$f(x-$f(w*0.550000011920929)),$f(y-$f(w*0.019999999552965164)),$f(z+0.012000000104308128),r,x,$f(y-$f(w*0.1599999964237213)),$f(z+0.017999999225139618),r,$f(x+$f(w*0.550000011920929)),$f(y-$f(w*0.019999999552965164)),$f(z+0.012000000104308128),r,$f(x+w),$f(y+$f(w*0.3499999940395355)),z,r));
}
static star(m){
for(let i=0;(i<10);i++){
let a=((3.141592653589793*i)/5);
let b=((3.141592653589793*((i+1|0)))/5);
let r=(((i%2)===0)?1:0.46000000834465027);
let q=(((i%2)===0)?0.46000000834465027:1);
let x=$f($f(Math.sin(a))*r);
let y=$f($f(Math.cos(a))*r);
let u=$f($f(Math.sin(b))*q);
let v=$f($f(Math.cos(b))*q);
m.tri_F_F_F_F_F_F_F_F_F_I(0,0,0.30000001192092896,u,v,0,x,y,0,16777215);
m.tri_F_F_F_F_F_F_F_F_F_I(0,0,(-0.30000001192092896),x,y,0,u,v,0,16777215);
}
}
static marker(m){
m.lathe(0,0,0,12,16765503,Float32Array.of(0,0,0.15000000596046448,0.2199999988079071,0.05999999865889549,0.25,0.05999999865889549,0.4399999976158142,0,0.4399999976158142));
m.lathe(0,(-0.004000000189989805),0,12,16754219,Float32Array.of(0,(-0.029999999329447746),0.17000000178813934,0.20000000298023224,0.15000000596046448,0.23000000417232513));
}
static puff(m){
m.orb(0,0,0,0.699999988079071,0.6000000238418579,0.699999988079071,10,6,16777215);
m.orb(0.44999998807907104,0.10000000149011612,0.10000000149011612,0.44999998807907104,0.41999998688697815,0.44999998807907104,8,5,16777215);
m.orb((-0.41999998688697815),0.05999999865889549,0.15000000596046448,0.47999998927116394,0.4399999976158142,0.44999998807907104,8,5,16777215);
}
static rocket(m){
m.lathe(0,0.41999998688697815,0,20,16250090,Float32Array.of(0.30000001192092896,0,0.46000000834465027,0.3499999940395355,0.5400000214576721,0.8500000238418579,0.5299999713897705,1.350000023841858,0.4300000071525574,1.899999976158142));
m.lathe(0,2.319999933242798,0,20,15681391,Float32Array.of(0.4300000071525574,0,0.30000001192092896,0.3799999952316284,0.12999999523162842,0.699999988079071,0,0.8600000143051147));
m.lathe(0,0.41999998688697815,0,20,4165372,Float32Array.of(0.4650000035762787,0.3199999928474426,0.5450000166893005,0.6200000047683716,0.550000011920929,0.7200000286102295));
m.lathe(0,0.20000000298023224,0,16,5991292,Float32Array.of(0.36000001430511475,0,0.2199999988079071,0.23999999463558197));
m.orb(0,3.200000047683716,0,0.05999999865889549,0.05999999865889549,0.05999999865889549,10,6,16765503);
m.torus(0,1.5499999523162842,0.5,0.20999999344348907,0.04500000178813934,20,8,false,16765503);
m.orb(0,1.5499999523162842,0.4699999988079071,0.1899999976158142,0.1899999976158142,0.07000000029802322,14,8,9364469);
m.torus(0,1,0.5249999761581421,0.11999999731779099,0.029999999329447746,16,6,false,16765503);
m.orb(0,1,0.5,0.10999999940395355,0.10999999940395355,0.05000000074505806,12,6,9364469);
for(let i=0;(i<4);i++){
let a=(((3.141592653589793*i)/2)+(3.141592653589793/4));
let c=$f(Math.cos(a));
let s=$f(Math.sin(a));
let p=[Float32Array.of(0.4000000059604645,1.0499999523162842),Float32Array.of(0.9200000166893005,0.41999998688697815),Float32Array.of(0.9200000166893005,0.019999999552965164),Float32Array.of(0.36000001430511475,0.41999998688697815)];
for(let t=(-0.04500000178813934);(t<0.10000000149011612);(t=$f(t+0.09000000357627869))){
let ox=$f((-s)*t);
let oz=$f(c*t);
m.tri_F_F_F_F_F_F_F_F_F_I($f($f(c*p[0][0])+ox),p[0][1],$f($f(s*p[0][0])+oz),$f($f(c*p[1][0])+ox),p[1][1],$f($f(s*p[1][0])+oz),$f($f(c*p[2][0])+ox),p[2][1],$f($f(s*p[2][0])+oz),15681391);
m.tri_F_F_F_F_F_F_F_F_F_I($f($f(c*p[0][0])+ox),p[0][1],$f($f(s*p[0][0])+oz),$f($f(c*p[2][0])+ox),p[2][1],$f($f(s*p[2][0])+oz),$f($f(c*p[3][0])+ox),p[3][1],$f($f(s*p[3][0])+oz),15681391);
}
m.tube(6,13185103,Float32Array.of($f(c*0.41999998688697815),1.0299999713897705,$f(s*0.41999998688697815),0.05000000074505806,$f(c*0.9200000166893005),0.41999998688697815,$f(s*0.9200000166893005),0.05000000074505806,$f(c*0.9200000166893005),0.029999999329447746,$f(s*0.9200000166893005),0.05000000074505806));
}
}
static flame_Mesh(m){
m.lathe(0,0,0,14,16743214,Float32Array.of(0.23999999463558197,0,0.3100000023841858,(-0.25),0.20000000298023224,(-0.800000011920929),0,(-1.5)));
m.lathe(0,(-0.009999999776482582),0.009999999776482582,12,16765503,Float32Array.of(0.1599999964237213,0,0.20999999344348907,(-0.20000000298023224),0.10999999940395355,(-0.6000000238418579),0,(-1.0199999809265137)));
m.lathe(0,0.009999999776482582,0.019999999552965164,10,16776160,Float32Array.of(0.11999999731779099,0,0.10999999940395355,(-0.20000000298023224),0,(-0.550000011920929)));
}
static chute(m){
for(let i=0;(i<8);i++){
let c=(((i%2)===0)?16747586:16774102);
let a=((3.141592653589793*i)/4);
let b=((3.141592653589793*((i+1|0)))/4);
let rings=[Float32Array.of(1.25,1.5),Float32Array.of(1.149999976158142,1.9500000476837158),Float32Array.of(0.800000011920929,2.299999952316284),Float32Array.of(0.009999999776482582,2.4800000190734863)];
for(let k=0;(k<3);k++){
let ax=$f(Math.cos(a));
let az=$f(Math.sin(a));
let bx=$f(Math.cos(b));
let bz=$f(Math.sin(b));
let r=rings[k][0];
let y=rings[k][1];
let q=rings[(k+1|0)][0];
let v=rings[(k+1|0)][1];
m.tri_F_F_F_F_F_F_F_F_F_I($f(ax*r),y,$f(az*r),$f(ax*q),v,$f(az*q),$f(bx*q),v,$f(bz*q),c);
m.tri_F_F_F_F_F_F_F_F_F_I($f(ax*r),y,$f(az*r),$f(bx*q),v,$f(bz*q),$f(bx*r),y,$f(bz*r),c);
}
m.rod_F_F_F_F_F_F_F_F_I(0,0,0,$f($f(Math.cos(a))*1.2400000095367432),1.5,$f($f(Math.sin(a))*1.2400000095367432),0.012000000104308128,0.012000000104308128,16250090);
}
}
static dinoBody(m){
m.orb(0,1.1200000047683716,(-0.05000000074505806),0.5199999809265137,0.6200000047683716,0.6600000262260437,18,12,7128401);
m.orb(0,1.3200000524520874,0.2199999988079071,0.41999998688697815,0.5199999809265137,0.46000000834465027,16,10,7128401);
m.orb(0,1.1200000047683716,0.2199999988079071,0.3799999952316284,0.550000011920929,0.5,16,10,16050340);
for(let s=-1;(s<=1);(s=$int(s+2))){
m.orb($f(s*0.4000000059604645),0.8199999928474426,(-0.10000000149011612),0.25999999046325684,0.41999998688697815,0.36000001430511475,14,8,7128401);
m.tube(10,7128401,Float32Array.of($f(s*0.41999998688697815),0.6000000238418579,(-0.019999999552965164),0.20000000298023224,$f(s*0.4300000071525574),0.36000001430511475,(-0.14000000059604645),0.14000000059604645,$f(s*0.4300000071525574),0.14000000059604645,(-0.03999999910593033),0.12999999523162842));
m.orb($f(s*0.4300000071525574),0.09000000357627869,0.12999999523162842,0.17000000178813934,0.10000000149011612,0.27000001072883606,12,6,7128401);
for(let k=-1;(k<=1);k++)m.orb($f($f(s*0.4300000071525574)+$f(k*0.09000000357627869)),0.05999999865889549,0.3700000047683716,0.04500000178813934,0.04500000178813934,0.07000000029802322,8,5,16774877);
m.tube(8,7128401,Float32Array.of($f(s*0.36000001430511475),1.4199999570846558,0.46000000834465027,0.10000000149011612,$f(s*0.41999998688697815),1.2599999904632568,0.6600000262260437,0.07000000029802322,$f(s*0.36000001430511475),1.2699999809265137,0.800000011920929,0.054999999701976776));
m.orb($f(s*0.36000001430511475),1.2599999904632568,0.8399999737739563,0.05000000074505806,0.03999999910593033,0.05000000074505806,8,5,16774877);
}
for(let i=0;(i<4);i++)m.lathe(0,$f($f(1.6200000047683716-$f(i*0.04500000178813934))-(((i>2)?0.05999999865889549:0))),$f((-0.019999999552965164)-$f(i*0.17000000178813934)),8,16747586,Float32Array.of(0.10000000149011612,0,0.05999999865889549,0.11999999731779099,0,0.20000000298023224));
for(let i=0;(i<6);i++){
let s=(((i%2)===0)?-1:1);
m.orb($f(s*0.4300000071525574),$f(1.2799999713897705-$f(((i/2|0))*0.17000000178813934)),$f((-0.18000000715255737)-$f(((i/2|0))*0.10000000149011612)),0.07000000029802322,0.09000000357627869,0.09000000357627869,8,5,4165954);
}
}
static dinoHead(m){
m.tube(14,7128401,Float32Array.of(0,(-0.30000001192092896),(-0.18000000715255737),0.30000001192092896,0,0.019999999552965164,(-0.03999999910593033),0.25,0,0.25999999046325684,0.05999999865889549,0.23999999463558197));
m.orb(0,0.41999998688697815,0.14000000059604645,0.36000001430511475,0.3199999928474426,0.3799999952316284,18,12,7128401);
m.orb(0,0.36000001430511475,0.47999998927116394,0.27000001072883606,0.1899999976158142,0.3199999928474426,16,10,7128401);
for(let s=-1;(s<=1);(s=$int(s+2))){
m.orb($f(s*0.20000000298023224),0.6200000047683716,0.23999999463558197,0.14000000059604645,0.14000000059604645,0.12999999523162842,12,8,7128401);
PlayModels.eye_Mesh_F_F_F_F(m,$f(s*0.20999999344348907),0.6399999856948853,0.33000001311302185,0.10499999672174454);
m.orb($f(s*0.09000000357627869),0.46000000834465027,0.7699999809265137,0.029999999329447746,0.02500000037252903,0.019999999552965164,8,5,4165954);
m.orb($f(s*0.27000001072883606),0.3799999952316284,0.4000000059604645,0.07000000029802322,0.04500000178813934,0.05000000074505806,8,5,16228776);
}
for(let i=-2;(i<=2);i++)m.lathe($f(i*0.08500000089406967),0.24500000476837158,$f(0.7200000286102295-$f(Math.abs(i)*0.054999999701976776)),6,16776688,Float32Array.of(0.03200000151991844,0,0,(-0.07500000298023224)));
for(let i=0;(i<2);i++)m.lathe(0,$f(0.699999988079071-$f(i*0.11999999731779099)),$f(0.03999999910593033-$f(i*0.17000000178813934)),8,16747586,Float32Array.of(0.09000000357627869,0,0.054999999701976776,0.10999999940395355,0,0.18000000715255737));
}
static dinoJaw(m){
m.orb(0,(-0.029999999329447746),0.30000001192092896,0.23000000417232513,0.09000000357627869,0.33000001311302185,14,8,7128401);
m.orb(0,0.014999999664723873,0.28999999165534973,0.1850000023841858,0.054999999701976776,0.2800000011920929,12,6,14174815);
m.orb(0,0.05000000074505806,0.33000001311302185,0.10999999940395355,0.03500000014901161,0.20000000298023224,10,6,16091803);
for(let i=-1;(i<=1);i++)m.lathe($f(i*0.10000000149011612),0.009999999776482582,$f(0.550000011920929-$f(Math.abs(i)*0.05000000074505806)),6,16776688,Float32Array.of(0.02800000086426735,0,0,0.05999999865889549));
}
static dinoTail(m){
m.tube(14,7128401,Float32Array.of(0,0.05999999865889549,0.14000000059604645,0.41999998688697815,0,(-0.019999999552965164),(-0.2199999988079071),0.3400000035762787,0,(-0.1599999964237213),(-0.550000011920929),0.23999999463558197,0,(-0.23999999463558197),(-0.8999999761581421),0.15000000596046448,0,(-0.18000000715255737),(-1.25),0.07999999821186066,0,(-0.05999999865889549),(-1.5),0.029999999329447746));
for(let i=0;(i<4);i++)m.lathe(0,$f($f(0.28999999165534973-$f(i*0.125))+(((i===3)?0.05000000074505806:0))),$f((-0.20000000298023224)-$f(i*0.27000001072883606)),8,16747586,Float32Array.of($f(0.08500000089406967-$f(i*0.012000000104308128)),0,$f(0.05000000074505806-$f(i*0.00800000037997961)),0.10000000149011612,0,$f(0.17000000178813934-$f(i*0.019999999552965164))));
}
static elephantBody(m){
m.orb(0,1.0199999809265137,(-0.2800000011920929),0.6600000262260437,0.6200000047683716,0.8199999928474426,20,12,10466504);
m.orb(0,1.4199999570846558,0.5,0.46000000834465027,0.46000000834465027,0.41999998688697815,18,12,10466504);
for(let x=-1;(x<=1);(x=$int(x+2))){
for(let z=-1;(z<=1);(z=$int(z+2))){
let zz=$f((-0.2800000011920929)+$f(z*0.46000000834465027));
m.tube(12,10466504,Float32Array.of($f(x*0.36000001430511475),0.800000011920929,zz,0.23000000417232513,$f(x*0.3799999952316284),0.4000000059604645,zz,0.1899999976158142,$f(x*0.3799999952316284),0.11999999731779099,zz,0.20000000298023224));
for(let k=-1;(k<=1);k++)m.orb($f($f(x*0.3799999952316284)+$f(k*0.10000000149011612)),0.05999999865889549,$f(zz+0.17000000178813934),0.05000000074505806,0.05000000074505806,0.03999999910593033,8,5,16774110);
}
PlayModels.eye_Mesh_F_F_F_F(m,$f(x*0.20999999344348907),1.5499999523162842,0.8399999737739563,0.07500000298023224);
m.tube(8,16776174,Float32Array.of($f(x*0.23000000417232513),1.2000000476837158,0.800000011920929,0.05999999865889549,$f(x*0.2800000011920929),1.0499999523162842,0.9800000190734863,0.05000000074505806,$f(x*0.27000001072883606),1.0499999523162842,1.1399999856948853,0.019999999552965164));
m.orb($f(x*0.28999999165534973),1.3799999952316284,0.8199999928474426,0.06499999761581421,0.04500000178813934,0.03999999910593033,8,5,15967925);
}
m.tube(6,10466504,Float32Array.of(0,1.159999966621399,(-1.0499999523162842),0.05000000074505806,0.05000000074505806,0.8999999761581421,(-1.2000000476837158),0.03500000014901161,0.10000000149011612,0.6800000071525574,(-1.1799999475479126),0.029999999329447746));
m.orb(0.10000000149011612,0.6299999952316284,(-1.1799999475479126),0.05000000074505806,0.07999999821186066,0.05000000074505806,8,5,6255752);
m.lathe(0,1.840000033378601,0.46000000834465027,12,16765503,Float32Array.of(0.17000000178813934,0,0.20000000298023224,0.09000000357627869));
for(let i=0;(i<6);i++){
let a=((3.141592653589793*i)/3);
let cx=$f($f(Math.cos(a))*0.18000000715255737);
let cz=$f(0.46000000834465027+$f($f(Math.sin(a))*0.18000000715255737));
m.lathe(cx,1.9199999570846558,cz,6,16765503,Float32Array.of(0.05000000074505806,0,0,0.12999999523162842));
m.orb(cx,2.049999952316284,cz,0.026000000536441803,0.026000000536441803,0.026000000536441803,6,4,PlayModels._RAINBOW_COLORS[i]);
}
}
static elephantTrunk(m){
m.tube(12,10466504,Float32Array.of(0,0.05999999865889549,(-0.05999999865889549),0.1899999976158142,0,(-0.10000000149011612),0.11999999731779099,0.16500000655651093,0,(-0.3799999952316284),0.20000000298023224,0.12999999523162842,0,(-0.6600000262260437),0.2199999988079071,0.10499999672174454,0,(-0.8399999737739563),0.3199999928474426,0.09000000357627869,0,(-0.8600000143051147),0.47999998927116394,0.08500000089406967));
m.orb(0,(-0.8600000143051147),0.5450000166893005,0.054999999701976776,0.054999999701976776,0.019999999552965164,10,5,6255752);
}
static key_Mesh(m){
m.box_F_F_F_F_F_F_I(0,0,0,0.22499999403953552,0.04500000178813934,0.5,16777215);
m.tube(8,16777215,Float32Array.of((-0.10000000149011612),0.017999999225139618,0.24500000476837158,0.02199999988079071,0.10000000149011612,0.017999999225139618,0.24500000476837158,0.02199999988079071));
m.orb(0,0.02500000037252903,(-0.1899999976158142),0.02199999988079071,0.014000000432133675,0.02199999988079071,8,4,12109007);
m.orb(0,0.02500000037252903,0.18000000715255737,0.02199999988079071,0.014000000432133675,0.02199999988079071,8,4,12109007);
}
static balloon_Mesh(m){
m.lathe(0,0,0,18,16777215,Float32Array.of(0,(-0.3400000035762787),0.10000000149011612,(-0.27000001072883606),0.20000000298023224,(-0.14000000059604645),0.25999999046325684,0.019999999552965164,0.26499998569488525,0.11999999731779099,0.2199999988079071,0.23999999463558197,0.11999999731779099,0.33000001311302185,0,0.35499998927116394));
m.lathe(0,(-0.3400000035762787),0,8,16777215,Float32Array.of(0.05000000074505806,(-0.05000000074505806),0.012000000104308128,0.009999999776482582));
m.orb((-0.10000000149011612),0.17000000178813934,0.1899999976158142,0.04500000178813934,0.07000000029802322,0.019999999552965164,8,5,16777215);
m.tube(4,16117990,Float32Array.of(0,(-0.3799999952316284),0,0.006000000052154064,0.029999999329447746,(-0.6200000047683716),0.009999999776482582,0.006000000052154064,(-0.019999999552965164),(-0.8600000143051147),0,0.006000000052154064,0,(-1.100000023841858),0,0.006000000052154064));
}
static block_Mesh(m){
m.box_F_F_F_F_F_F_I(0,0,0,0.5,0.36000001430511475,0.5,16777215);
for(let s=-1;(s<=1);(s=$int(s+2))){
m.torus(0,0,$f(s*0.25),0.10999999940395355,0.02199999988079071,16,6,false,16777215);
m.box_F_F_F_F_F_F_I($f(s*0.25200000405311584),0,0,0.009999999776482582,0.2199999988079071,0.3199999928474426,16777215);
}
for(let x=-1;(x<=1);(x=$int(x+2)))for(let z=-1;(z<=1);(z=$int(z+2)))m.lathe($f(x*0.12999999523162842),0.18000000715255737,$f(z*0.12999999523162842),12,16777215,Float32Array.of(0.07500000298023224,0,0.07500000298023224,0.05000000074505806,0,0.05000000074505806));
}
static wheel_Mesh_F_F_F_F_I(m,x,y,z,r,c){
m.rod_F_F_F_F_F_F_F_F_I($f(x-0.03999999910593033),y,z,$f(x+0.03999999910593033),y,z,r,r,1845816);
m.rod_F_F_F_F_F_F_F_F_I($f(x-0.04600000008940697),y,z,$f(x+0.04600000008940697),y,z,$f(r*0.6200000047683716),$f(r*0.6200000047683716),c);
m.orb(((x<0)?$f(x-0.04500000178813934):$f(x+0.04500000178813934)),y,z,0.019999999552965164,$f(r*0.20000000298023224),$f(r*0.20000000298023224),6,4,16765503);
}
static engine(m){
m.box_F_F_F_F_F_F_I(0,0.30000001192092896,0,0.5199999809265137,0.11999999731779099,1.2400000095367432,3360603);
m.rod_F_F_F_F_F_F_F_F_I(0,0.6000000238418579,(-0.07999999821186066),0,0.6000000238418579,0.5600000023841858,0.25,0.25,15087942);
m.rod_F_F_F_F_F_F_F_F_I(0,0.6000000238418579,0.5400000214576721,0,0.6000000238418579,0.6000000238418579,0.26499998569488525,0.26499998569488525,16765503);
m.orb(0,0.6000000238418579,0.6000000238418579,0.20000000298023224,0.20000000298023224,0.05000000074505806,14,8,3360603);
m.box_F_F_F_F_F_F_I(0,0.699999988079071,(-0.36000001430511475),0.5400000214576721,0.699999988079071,0.47999998927116394,15087942);
m.box_F_F_F_F_F_F_I(0,0.8600000143051147,(-0.36000001430511475),0.5600000023841858,0.25999999046325684,0.30000001192092896,11462645);
m.box_F_F_F_F_F_F_I(0,1.090000033378601,(-0.36000001430511475),0.6600000262260437,0.07000000029802322,0.6200000047683716,3065014);
m.lathe(0,0.800000011920929,0.3799999952316284,14,3360603,Float32Array.of(0.07500000298023224,0,0.07500000298023224,0.2199999988079071,0.12999999523162842,0.3400000035762787,0.10000000149011612,0.36000001430511475));
m.orb(0,0.8600000143051147,0.10000000149011612,0.10000000149011612,0.10000000149011612,0.10000000149011612,12,8,16765503);
m.lathe(0,0.23999999463558197,0.6200000047683716,10,16765503,Float32Array.of(0.27000001072883606,(-0.11999999731779099),0.10000000149011612,0.10000000149011612));
m.orb(0,0.8799999952316284,0.6000000238418579,0.06499999761581421,0.06499999761581421,0.05000000074505806,10,6,16775113);
for(let s=-1;(s<=1);(s=$int(s+2))){
PlayModels.wheel_Mesh_F_F_F_F_I(m,$f(s*0.28999999165534973),0.18000000715255737,0.36000001430511475,0.17000000178813934,15087942);
PlayModels.wheel_Mesh_F_F_F_F_I(m,$f(s*0.28999999165534973),0.18000000715255737,0,0.17000000178813934,15087942);
PlayModels.wheel_Mesh_F_F_F_F_I(m,$f(s*0.28999999165534973),0.2199999988079071,(-0.4000000059604645),0.20999999344348907,15087942);
m.rod_F_F_F_F_F_F_F_F_I($f(s*0.3499999940395355),0.18000000715255737,0.36000001430511475,$f(s*0.3499999940395355),0.20000000298023224,(-0.4000000059604645),0.019999999552965164,0.019999999552965164,14212836);
}
PlayModels.eye_Mesh_F_F_F_F(m,(-0.10000000149011612),0.6600000262260437,0.6299999952316284,0.054999999701976776);
PlayModels.eye_Mesh_F_F_F_F(m,0.10000000149011612,0.6600000262260437,0.6299999952316284,0.054999999701976776);
PlayModels.smile(m,0,0.5299999713897705,0.6449999809265137,0.10000000149011612,0.012000000104308128,16765503);
}
static wagon(m){
m.box_F_F_F_F_F_F_I(0,0.30000001192092896,0,0.47999998927116394,0.07999999821186066,0.9200000166893005,12963544);
m.box_F_F_F_F_F_F_I(0,0.4399999976158142,0.4399999976158142,0.5199999809265137,0.25999999046325684,0.05000000074505806,16777215);
m.box_F_F_F_F_F_F_I(0,0.4399999976158142,(-0.4399999976158142),0.5199999809265137,0.25999999046325684,0.05000000074505806,16777215);
m.box_F_F_F_F_F_F_I(0.25,0.4399999976158142,0,0.05000000074505806,0.25999999046325684,0.9200000166893005,16777215);
m.box_F_F_F_F_F_F_I((-0.25),0.4399999976158142,0,0.05000000074505806,0.25999999046325684,0.9200000166893005,16777215);
m.box_F_F_F_F_F_F_I(0,0.30000001192092896,0.5400000214576721,0.05999999865889549,0.05000000074505806,0.20000000298023224,10135476);
for(let s=-1;(s<=1);(s=$int(s+2))){
PlayModels.wheel_Mesh_F_F_F_F_I(m,$f(s*0.27000001072883606),0.1599999964237213,0.2800000011920929,0.15000000596046448,16250090);
PlayModels.wheel_Mesh_F_F_F_F_I(m,$f(s*0.27000001072883606),0.1599999964237213,(-0.2800000011920929),0.15000000596046448,16250090);
}
}
static canopy(m){
m.orb(0,0,0,1,0.8199999928474426,0.949999988079071,16,10,16777215);
m.orb(0.75,(-0.18000000715255737),0.15000000596046448,0.6600000262260437,0.550000011920929,0.6200000047683716,14,8,16777215);
m.orb((-0.7799999713897705),(-0.11999999731779099),0.10000000149011612,0.6800000071525574,0.5799999833106995,0.6200000047683716,14,8,16777215);
m.orb(0.10000000149011612,(-0.10000000149011612),0.7200000286102295,0.6200000047683716,0.5199999809265137,0.5,14,8,16777215);
m.orb((-0.11999999731779099),0.5199999809265137,0.05000000074505806,0.699999988079071,0.550000011920929,0.6499999761581421,14,8,16777215);
}
static botBody(m){
m.box_F_F_F_F_F_F_I(0,0.9200000166893005,0,0.6200000047683716,0.6800000071525574,0.41999998688697815,5620198);
m.tube(8,3906500,Float32Array.of((-0.3100000023841858),1.2599999904632568,0.20999999344348907,0.029999999329447746,0.3100000023841858,1.2599999904632568,0.20999999344348907,0.029999999329447746));
m.box_F_F_F_F_F_F_I(0,0.9599999785423279,0.2150000035762787,0.41999998688697815,0.36000001430511475,0.019999999552965164,2377050);
for(let i=0;(i<3);i++)m.orb($f((-0.11999999731779099)+$f(i*0.11999999731779099)),1.0399999618530273,0.23000000417232513,0.03799999877810478,0.03799999877810478,0.019999999552965164,10,6,PlayModels._RAINBOW_COLORS[Math.imul(i,2)]);
m.box_F_F_F_F_F_F_I(0,0.8899999856948853,0.23000000417232513,0.30000001192092896,0.05000000074505806,0.012000000104308128,8319170);
m.rod_F_F_F_F_F_F_F_F_I(0,1.2599999904632568,0,0,1.3799999952316284,0,0.07999999821186066,0.07999999821186066,11188164);
for(let s=-1;(s<=1);(s=$int(s+2))){
m.rod_F_F_F_F_F_F_F_F_I($f(s*0.17000000178813934),0.6000000238418579,0,$f(s*0.17000000178813934),0.1599999964237213,0,0.08500000089406967,0.08500000089406967,11188164);
m.torus($f(s*0.17000000178813934),0.4000000059604645,0,0.09000000357627869,0.02500000037252903,14,6,true,16747586);
m.orb($f(s*0.17000000178813934),0.10000000149011612,0.05000000074505806,0.15000000596046448,0.10000000149011612,0.20999999344348907,12,6,16747586);
}
}
static botHead(m){
m.box_F_F_F_F_F_F_I(0,0.23999999463558197,0,0.5799999833106995,0.41999998688697815,0.4399999976158142,16250090);
m.box_F_F_F_F_F_F_I(0,0.25,0.22499999403953552,0.46000000834465027,0.2800000011920929,0.019999999552965164,2377050);
for(let s=-1;(s<=1);(s=$int(s+2))){
m.orb($f(s*0.11999999731779099),0.28999999165534973,0.23999999463558197,0.05999999865889549,0.07000000029802322,0.019999999552965164,12,6,8319170);
m.rod_F_F_F_F_F_F_F_F_I($f(s*0.28999999165534973),0.23999999463558197,0,$f(s*0.36000001430511475),0.23999999463558197,0,0.09000000357627869,0.09000000357627869,16747586);
}
PlayModels.smile(m,0,0.18000000715255737,0.23999999463558197,0.09000000357627869,0.013000000268220901,8319170);
m.rod_F_F_F_F_F_F_F_F_I(0,0.44999998807907104,0,0,0.6200000047683716,0,0.017999999225139618,0.017999999225139618,11188164);
m.orb(0,0.6600000262260437,0,0.054999999701976776,0.054999999701976776,0.054999999701976776,10,6,15681391);
}
static botArm(m){
m.orb(0,0,0,0.10000000149011612,0.10000000149011612,0.10000000149011612,12,8,16747586);
m.tube(8,11188164,Float32Array.of(0,0,0,0.054999999701976776,0.10000000149011612,(-0.2199999988079071),0.019999999552965164,0.05000000074505806,0.11999999731779099,(-0.4399999976158142),0.05999999865889549,0.05000000074505806));
m.torus(0.11999999731779099,(-0.550000011920929),0.07000000029802322,0.08500000089406967,0.03200000151991844,14,6,false,16747586);
}
static duck_Mesh(m){
m.orb(0,0.1599999964237213,0,0.20000000298023224,0.15000000596046448,0.27000001072883606,14,8,16777215);
m.orb(0,0.2199999988079071,(-0.25),0.07999999821186066,0.07999999821186066,0.11999999731779099,8,5,16777215);
m.orb(0,0.4000000059604645,0.17000000178813934,0.12999999523162842,0.12999999523162842,0.12999999523162842,14,8,16777215);
m.orb(0,0.3700000047683716,0.3199999928474426,0.07000000029802322,0.02800000086426735,0.09000000357627869,10,6,16747586);
for(let s=-1;(s<=1);(s=$int(s+2))){
m.orb($f(s*0.1899999976158142),0.1899999976158142,(-0.029999999329447746),0.03999999910593033,0.07999999821186066,0.17000000178813934,10,6,16777215);
m.orb($f(s*0.05999999865889549),0.4399999976158142,0.27000001072883606,0.02199999988079071,0.02800000086426735,0.014999999664723873,8,5,1845816);
}
}
static sun(m){
m.orb(0,0,0,1,1,1,22,14,16767306);
for(let i=0;(i<12);i++){
let a=((3.141592653589793*i)/6);
let c=$f(Math.cos(a));
let s=$f(Math.sin(a));
m.rod_F_F_F_F_F_F_F_F_I($f(c*1.1200000047683716),$f(s*1.1200000047683716),0,$f(c*((((i%2)===0)?1.6200000047683716:1.4199999570846558))),$f(s*((((i%2)===0)?1.6200000047683716:1.4199999570846558))),0,0.17000000178813934,0.009999999776482582,16758062);
}
for(let s=-1;(s<=1);(s=$int(s+2))){
m.orb($f(s*0.3199999928474426),0.18000000715255737,0.9300000071525574,0.09000000357627869,0.14000000059604645,0.05999999865889549,10,6,5913366);
m.orb($f(s*0.550000011920929),(-0.11999999731779099),0.8199999928474426,0.14000000059604645,0.09000000357627869,0.05000000074505806,10,6,16752506);
}
PlayModels.smile(m,0,(-0.20000000298023224),0.9850000143051147,0.25999999046325684,0.03500000014901161,5913366);
}
static moon_Mesh(m){
m.orb(0,0,0,1,1,1,22,14,15986908);
let c=Float32Array.of((-0.4000000059604645),0.5,0.20000000298023224,0.44999998807907104,0.550000011920929,0.12999999523162842,(-0.6200000047683716),(-0.10000000149011612),0.11999999731779099,0.30000001192092896,(-0.6200000047683716),0.17000000178813934,0.6800000071525574,(-0.05000000074505806),0.10000000149011612);
for(let i=0;(i<c.length);(i=$int(i+3))){
let z=$f(Math.sqrt($f($f(1-$f(c[i]*c[i]))-$f(c[(i+1|0)]*c[(i+1|0)]))));
m.orb($f(c[i]*0.9700000286102295),$f(c[(i+1|0)]*0.9700000286102295),$f(z*0.9700000286102295),c[(i+2|0)],c[(i+2|0)],0.05999999865889549,10,6,13617842);
}
for(let s=-1;(s<=1);(s=$int(s+2)))m.tube(6,5591147,Float32Array.of($f($f(s*0.3199999928474426)-0.10999999940395355),0.10000000149011612,0.949999988079071,0.024000000208616257,$f(s*0.3199999928474426),0.05000000074505806,0.9700000286102295,0.024000000208616257,$f($f(s*0.3199999928474426)+0.10999999940395355),0.10000000149011612,0.949999988079071,0.024000000208616257));
PlayModels.smile(m,0,(-0.2199999988079071),0.9800000190734863,0.18000000715255737,0.026000000536441803,5591147);
}
static nightSky(m){
let rng=new $Random(77);
for(let i=0;(i<420);i++){
let a=((rng.nextFloat()*3.141592653589793)*2);
let b=Math.asin($f(0.029999999329447746+$f(rng.nextFloat()*0.9700000286102295)));
let r=34;
let x=$f(r*$f(((Math.cos(b)*Math.sin(a)))));
let y=$f(r*$f(Math.sin(b)));
let z=$f(r*$f(((Math.cos(b)*Math.cos(a)))));
let s=$f(0.03999999910593033+$f(rng.nextFloat()*0.10000000149011612));
let ux=$f($f(Math.cos(a))*s);
let uz=$f((-$f(Math.sin(a)))*s);
let c=(((i%5)===0)?16769696:(((i%7)===0)?16761565:15135999));
m.point_F_F_F_I($f(x-ux),$f(y-$f(s*0.6000000238418579)),$f(z-uz),c);
m.point_F_F_F_I($f(x+ux),$f(y-$f(s*0.6000000238418579)),$f(z+uz),c);
m.point_F_F_F_I(x,$f(y+s),z,c);
m.point_F_F_F_I($f(x-ux),$f(y+$f(s*0.44999998807907104)),$f(z-uz),c);
m.point_F_F_F_I(x,$f(y-$f(s*1.100000023841858)),z,c);
m.point_F_F_F_I($f(x+ux),$f(y+$f(s*0.44999998807907104)),$f(z+uz),c);
}
}
static carousel(m){
m.lathe(0,0,0,28,16250090,Float32Array.of(1.7200000286102295,0,1.7200000286102295,0.1599999964237213,0,0.1599999964237213));
m.lathe(0,0.15000000596046448,0,28,15681391,Float32Array.of(1.75,(-0.05000000074505806),1.75,0.019999999552965164,1.7000000476837158,0.019999999552965164));
m.lathe(0,0.1599999964237213,0,16,5620198,Float32Array.of(0.36000001430511475,0,0.30000001192092896,0.30000001192092896,0.30000001192092896,1.899999976158142,0.4000000059604645,2.200000047683716));
for(let i=0;(i<12);i++){
let a=((3.141592653589793*i)/6);
let b=((3.141592653589793*((i+1|0)))/6);
let ax=$f(Math.cos(a));
let az=$f(Math.sin(a));
let bx=$f(Math.cos(b));
let bz=$f(Math.sin(b));
let c=(((i%2)===0)?15681391:16774102);
m.tri_F_F_F_F_F_F_F_F_F_I($f(ax*1.899999976158142),2.200000047683716,$f(az*1.899999976158142),0,3.049999952316284,0,$f(bx*1.899999976158142),2.200000047683716,$f(bz*1.899999976158142),c);
m.tri_F_F_F_F_F_F_F_F_F_I($f(ax*1.899999976158142),2.200000047683716,$f(az*1.899999976158142),$f(bx*1.899999976158142),2.200000047683716,$f(bz*1.899999976158142),$f(($f(ax+bx))*0.9599999785423279),1.9800000190734863,$f(($f(az+bz))*0.9599999785423279),c);
m.orb($f(ax*1.899999976158142),2.200000047683716,$f(az*1.899999976158142),0.054999999701976776,0.054999999701976776,0.054999999701976776,8,5,16765503);
}
m.orb(0,3.119999885559082,0,0.12999999523162842,0.12999999523162842,0.12999999523162842,12,8,16765503);
}
static pony(m){
m.rod_F_F_F_F_F_F_F_F_I(0,(-0.75),0,0,1.25,0,0.02800000086426735,0.02800000086426735,16765503);
m.orb(0,0,0,0.15000000596046448,0.17000000178813934,0.3199999928474426,14,8,16777215);
m.tube(10,16777215,Float32Array.of(0,0.05000000074505806,0.2199999988079071,0.11999999731779099,0,0.2800000011920929,0.33000001311302185,0.09000000357627869,0,0.3799999952316284,0.3799999952316284,0.08500000089406967));
m.orb(0,0.4000000059604645,0.47999998927116394,0.07500000298023224,0.08500000089406967,0.15000000596046448,12,8,16777215);
for(let s=-1;(s<=1);(s=$int(s+2))){
m.tube(6,16777215,Float32Array.of($f(s*0.09000000357627869),(-0.10000000149011612),0.20000000298023224,0.05000000074505806,$f(s*0.09000000357627869),(-0.2800000011920929),0.30000001192092896,0.035999998450279236,$f(s*0.09000000357627869),(-0.3799999952316284),0.2199999988079071,0.035999998450279236));
m.tube(6,16777215,Float32Array.of($f(s*0.09000000357627869),(-0.10000000149011612),(-0.20000000298023224),0.05000000074505806,$f(s*0.09000000357627869),(-0.2800000011920929),(-0.25999999046325684),0.035999998450279236,$f(s*0.09000000357627869),(-0.4000000059604645),(-0.3400000035762787),0.035999998450279236));
m.lathe($f(s*0.04500000178813934),0.4699999988079071,0.3799999952316284,6,16777215,Float32Array.of(0.029999999329447746,0,0,0.10000000149011612));
m.orb($f(s*0.06800000369548798),0.4300000071525574,0.5,0.017999999225139618,0.02199999988079071,0.017999999225139618,6,4,1845816);
}
for(let i=0;(i<5);i++)m.orb(0,$f(0.4699999988079071-$f(i*0.08500000089406967)),$f(0.3100000023841858-$f(i*0.04500000178813934)),0.03500000014901161,0.07000000029802322,0.05999999865889549,8,5,8080170);
m.tube(6,8080170,Float32Array.of(0,0.05999999865889549,(-0.30000001192092896),0.05000000074505806,0,(-0.05000000074505806),(-0.41999998688697815),0.05000000074505806,0,(-0.23999999463558197),(-0.4399999976158142),0.019999999552965164));
m.orb(0,0.15000000596046448,(-0.019999999552965164),0.12999999523162842,0.05000000074505806,0.14000000059604645,10,6,15681391);
}
static airBalloon(m){
let sides=16;
let p=Float32Array.of(0.2199999988079071,(-1),0.6200000047683716,(-0.550000011920929),0.949999988079071,0,0.9800000190734863,0.4000000059604645,0.7799999713897705,0.800000011920929,0.4000000059604645,1.059999942779541,0.009999999776482582,1.1399999856948853);
for(let i=0;(i<sides);i++){
let slice=new Mesh().$init$Mesh();
let c=PlayModels._RAINBOW_COLORS[(((i/2|0))%8)];
slice.lathe(0,0,0,sides,c,p);
let quad=(slice._size/(Math.imul((((p.length/2|0)-1|0)),sides))|0);
for(let k=0;((k+1|0)<(p.length/2|0));k++){
let from=Math.imul(((Math.imul(k,sides)+i|0)),quad);
for(let v=from;(v<(from+quad|0));(v=$int(v+6)))m.point_F_F_F_I(slice._data[v],slice._data[(v+1|0)],slice._data[(v+2|0)],((((Math.floor($f(slice._data[(v+3|0)]*255)+.5)<<16))|((Math.floor($f(slice._data[(v+4|0)]*255)+.5)<<8)))|Math.floor($f(slice._data[(v+5|0)]*255)+.5)));
}
}
for(let x=-1;(x<=1);(x=$int(x+2)))for(let z=-1;(z<=1);(z=$int(z+2)))m.rod_F_F_F_F_F_F_F_F_I($f(x*0.12999999523162842),(-1.4199999570846558),$f(z*0.12999999523162842),$f(x*0.18000000715255737),(-0.9800000190734863),$f(z*0.18000000715255737),0.009999999776482582,0.009999999776482582,9069113);
m.box_F_F_F_F_F_F_I(0,(-1.559999942779541),0,0.3199999928474426,0.2800000011920929,0.3199999928474426,12880463);
m.box_F_F_F_F_F_F_I(0,(-1.4199999570846558),0,0.36000001430511475,0.05000000074505806,0.36000001430511475,9069113);
}
static cloud(m){
m.orb(0,0,0,1.5,0.550000011920929,0.800000011920929,14,8,16777215);
m.orb(0.699999988079071,0.3199999928474426,0,0.8500000238418579,0.6200000047683716,0.699999988079071,14,8,16777215);
m.orb((-0.44999998807907104),0.3799999952316284,0.05000000074505806,0.949999988079071,0.699999988079071,0.699999988079071,14,8,16777215);
m.orb(1.5,0.019999999552965164,0,0.800000011920929,0.4000000059604645,0.6000000238418579,12,6,16777215);
m.orb((-1.4500000476837158),0.019999999552965164,0,0.800000011920929,0.41999998688697815,0.6000000238418579,12,6,16777215);
}
static rainbow(m){
for(let band=0;(band<7);band++){
let r=$f(9.199999809265137-$f(band*0.41999998688697815));
let c=PlayModels._RAINBOW_COLORS[band];
for(let i=0;(i<40);i++){
let a=((3.141592653589793*i)/40);
let b=((3.141592653589793*((i+1|0)))/40);
let ax=$f(Math.cos(a));
let ay=$f(Math.sin(a));
let bx=$f(Math.cos(b));
let by=$f(Math.sin(b));
let q=$f(r-0.41999998688697815);
m.point_F_F_F_I($f(ax*r),$f(ay*r),0,c);
m.point_F_F_F_I($f(bx*r),$f(by*r),0,c);
m.point_F_F_F_I($f(bx*q),$f(by*q),0,c);
m.point_F_F_F_I($f(ax*r),$f(ay*r),0,c);
m.point_F_F_F_I($f(bx*q),$f(by*q),0,c);
m.point_F_F_F_I($f(ax*q),$f(ay*q),0,c);
}
}
}
static house_Mesh(m){
m.box_F_F_F_F_F_F_I(0,0.47999998927116394,0,1.100000023841858,0.9599999785423279,0.949999988079071,16769968);
m.box_F_F_F_F_F_F_I(0,0.03999999910593033,0,1.1799999475479126,0.07999999821186066,1.0299999713897705,12159842);
let y=0.9399999976158142;
let top=1.5499999523162842;
let w=0.6800000071525574;
let d=0.6000000238418579;
for(let s=-1;(s<=1);(s=$int(s+2))){
m.tri_F_F_F_F_F_F_F_F_F_I((-w),y,$f(s*d),w,y,$f(s*d),$f(w*0.7200000286102295),top,0,14964526);
m.tri_F_F_F_F_F_F_F_F_F_I((-w),y,$f(s*d),$f(w*0.7200000286102295),top,0,$f((-w)*0.7200000286102295),top,0,14964526);
m.tri_F_F_F_F_F_F_F_F_F_I($f(s*w),y,(-d),$f(s*w),y,d,$f($f(s*w)*0.7200000286102295),top,0,13124895);
}
m.tube(6,11024151,Float32Array.of($f((-w)*0.7200000286102295),top,0,0.03500000014901161,$f(w*0.7200000286102295),top,0,0.03500000014901161));
m.box_F_F_F_F_F_F_I(0.3199999928474426,1.4500000476837158,(-0.11999999731779099),0.1599999964237213,0.41999998688697815,0.1599999964237213,11887930);
m.box_F_F_F_F_F_F_I(0,0.3100000023841858,0.48500001430511475,0.27000001072883606,0.5199999809265137,0.029999999329447746,3065014);
m.orb(0.07999999821186066,0.3100000023841858,0.5099999904632568,0.02199999988079071,0.02199999988079071,0.014999999664723873,6,4,16765503);
m.box_F_F_F_F_F_F_I(0,0.05999999865889549,0.6000000238418579,0.36000001430511475,0.05000000074505806,0.18000000715255737,13617082);
for(let s=-1;(s<=1);(s=$int(s+2))){
m.box_F_F_F_F_F_F_I($f(s*0.3499999940395355),0.5600000023841858,0.4830000102519989,0.30000001192092896,0.3199999928474426,0.019999999552965164,16775920);
m.box_F_F_F_F_F_F_I($f(s*0.3499999940395355),0.3799999952316284,0.5099999904632568,0.3199999928474426,0.05999999865889549,0.07000000029802322,15681391);
}
}
static windows(m){
for(let s=-1;(s<=1);(s=$int(s+2))){
m.box_F_F_F_F_F_F_I($f(s*0.3499999940395355),0.5600000023841858,0.4970000088214874,0.23000000417232513,0.25,0.012000000104308128,16777215);
m.box_F_F_F_F_F_F_I($f(s*0.5569999814033508),0.5600000023841858,0,0.012000000104308128,0.25,0.30000001192092896,16777215);
}
}
static tree_Mesh(m){
m.tube(10,9067066,Float32Array.of(0,0,0,0.15000000596046448,0.019999999552965164,0.3499999940395355,0,0.10000000149011612,0,0.800000011920929,0.019999999552965164,0.07999999821186066));
m.orb(0,1.1799999475479126,0,0.5199999809265137,0.46000000834465027,0.5,16,10,5813096);
m.orb(0.3199999928474426,1,0.10000000149011612,0.3199999928474426,0.2800000011920929,0.30000001192092896,12,8,7326324);
m.orb((-0.3199999928474426),1.0199999809265137,0.05999999865889549,0.3400000035762787,0.30000001192092896,0.30000001192092896,12,8,4891484);
m.orb((-0.03999999910593033),1.5,0.019999999552965164,0.3400000035762787,0.2800000011920929,0.3199999928474426,12,8,8181375);
let a=Float32Array.of(0.20000000298023224,1.2000000476837158,0.46000000834465027,(-0.2199999988079071),1.3200000524520874,0.41999998688697815,0.44999998807907104,1,0.33000001311302185,(-0.41999998688697815),0.9800000190734863,0.3199999928474426,0.03999999910593033,0.9200000166893005,0.47999998927116394);
for(let i=0;(i<a.length);(i=$int(i+3)))m.orb(a[i],a[(i+1|0)],a[(i+2|0)],0.05999999865889549,0.05999999865889549,0.05999999865889549,8,5,15087942);
}
static flowers(m){
m.orb(0,0,0,0.46000000834465027,0.07000000029802322,0.4000000059604645,14,6,6272864);
for(let i=0;(i<6);i++){
let a=((i*1.047)+0.3);
let x=$f($f(Math.cos(a))*((((i%2)===0)?0.30000001192092896:0.15000000596046448)));
let z=$f($f(Math.sin(a))*((((i%2)===0)?0.25999999046325684:0.12999999523162842)));
let h=$f(0.3400000035762787+$f(((i%3))*0.10000000149011612));
PlayModels.flower_Mesh_F_F_F_F_I(m,x,0,z,h,PlayModels._RAINBOW_COLORS[((Math.imul(i,3))%8)]);
}
}
static flower_Mesh_F_F_F_F_I(m,x,y,z,h,c){
m.tube(5,4165954,Float32Array.of(x,y,z,0.014000000432133675,$f(x+0.019999999552965164),$f(y+$f(h*0.5)),z,0.013000000268220901,x,$f(y+h),z,0.012000000104308128));
for(let k=0;(k<6);k++){
let b=((k*3.141592653589793)/3);
m.orb($f(x+$f($f(Math.cos(b))*0.06199999898672104)),$f($f(y+h)+$f($f(Math.sin(b))*0.06199999898672104)),$f(z+0.012000000104308128),0.041999999433755875,0.041999999433755875,0.017999999225139618,8,4,c);
}
m.orb(x,$f(y+h),$f(z+0.02800000086426735),0.03400000184774399,0.03400000184774399,0.02199999988079071,8,5,16765503);
m.orb($f(x+0.05000000074505806),$f(y+$f(h*0.41999998688697815)),z,0.054999999701976776,0.01600000075995922,0.026000000536441803,6,4,5746776);
}
static bloom(m,x,y,z,h,c){
m.rod_F_F_F_F_F_F_F_F_I(x,y,z,x,$f(y+h),z,0.012000000104308128,0.009999999776482582,4165954);
for(let k=0;(k<5);k++){
let a=(k*1.2566);
let b=(a+0.95);
m.tri_F_F_F_F_F_F_F_F_F_I(x,$f(y+h),$f(z+0.019999999552965164),$f(x+$f($f(Math.cos(a))*0.10000000149011612)),$f($f(y+h)+$f($f(Math.sin(a))*0.10000000149011612)),z,$f(x+$f($f(Math.cos(b))*0.10000000149011612)),$f($f(y+h)+$f($f(Math.sin(b))*0.10000000149011612)),z,c);
}
m.ball_F_F_F_F_F_F_I(x,$f(y+h),$f(z+0.019999999552965164),0.03200000151991844,0.03200000151991844,0.019999999552965164,16765503);
}
static car_Mesh(m){
m.box_F_F_F_F_F_F_I(0,0.27000001072883606,0,0.5600000023841858,0.2199999988079071,1.1200000047683716,16777215);
m.orb(0,0.33000001311302185,0.5,0.27000001072883606,0.12999999523162842,0.11999999731779099,14,8,16777215);
m.orb(0,0.33000001311302185,(-0.5),0.27000001072883606,0.12999999523162842,0.11999999731779099,14,8,16777215);
m.box_F_F_F_F_F_F_I(0,0.5,(-0.05999999865889549),0.46000000834465027,0.25999999046325684,0.5400000214576721,12577525);
m.box_F_F_F_F_F_F_I(0,0.6449999809265137,(-0.05999999865889549),0.5,0.05000000074505806,0.5799999833106995,16777215);
for(let s=-1;(s<=1);(s=$int(s+2))){
PlayModels.wheel_Mesh_F_F_F_F_I(m,$f(s*0.2800000011920929),0.15000000596046448,0.3400000035762787,0.15000000596046448,16250090);
PlayModels.wheel_Mesh_F_F_F_F_I(m,$f(s*0.2800000011920929),0.15000000596046448,(-0.3400000035762787),0.15000000596046448,16250090);
m.orb($f(s*0.17000000178813934),0.3400000035762787,0.6000000238418579,0.054999999701976776,0.054999999701976776,0.029999999329447746,10,6,16775113);
m.orb($f(s*0.18000000715255737),0.3400000035762787,(-0.6000000238418579),0.04500000178813934,0.04500000178813934,0.029999999329447746,8,5,15087942);
}
m.box_F_F_F_F_F_F_I(0,0.20000000298023224,0.6000000238418579,0.4399999976158142,0.05000000074505806,0.05000000074505806,14212836);
}
static castle(m){
let wall=14273512;
let trim=12166097;
m.box_F_F_F_F_F_F_I(0,0.41999998688697815,0,1.100000023841858,0.8399999737739563,0.7200000286102295,wall);
for(let i=-2;(i<=2);i++)m.box_F_F_F_F_F_F_I($f(i*0.23999999463558197),0.8999999761581421,0.3400000035762787,0.11999999731779099,0.11999999731779099,0.05999999865889549,trim);
for(let x=-1;(x<=1);(x=$int(x+2)))for(let z=-1;(z<=1);(z=$int(z+2))){
m.lathe($f(x*0.550000011920929),0,$f(z*0.36000001430511475),14,wall,Float32Array.of(0.20999999344348907,0,0.1899999976158142,1.100000023841858,0.23999999463558197,1.159999966621399,0.23999999463558197,1.2599999904632568));
m.lathe($f(x*0.550000011920929),1.2599999904632568,$f(z*0.36000001430511475),14,8084694,Float32Array.of(0.27000001072883606,0,0,0.5));
}
m.lathe(0,0.800000011920929,(-0.05000000074505806),16,wall,Float32Array.of(0.27000001072883606,0,0.25,0.8500000238418579,0.3100000023841858,0.9200000166893005,0.3100000023841858,1.0199999809265137));
m.lathe(0,1.8200000524520874,(-0.05000000074505806),16,15681391,Float32Array.of(0.3400000035762787,0,0,0.6600000262260437));
m.rod_F_F_F_F_F_F_F_F_I(0,2.4600000381469727,(-0.05000000074505806),0,2.7799999713897705,(-0.05000000074505806),0.012000000104308128,0.012000000104308128,9069113);
m.tri_F_F_F_F_F_F_F_F_F_I(0,2.7699999809265137,(-0.05000000074505806),0.25999999046325684,2.680000066757202,(-0.05000000074505806),0,2.5999999046325684,(-0.05000000074505806),16765503);
m.box_F_F_F_F_F_F_I(0,0.23999999463558197,0.36500000953674316,0.3199999928474426,0.47999998927116394,0.029999999329447746,9067066);
m.orb(0,0.47999998927116394,0.36500000953674316,0.1599999964237213,0.1599999964237213,0.01600000075995922,14,6,9067066);
for(let s=-1;(s<=1);(s=$int(s+2)))m.orb($f(s*0.3199999928474426),0.5199999809265137,0.36000001430511475,0.05999999865889549,0.10000000149011612,0.019999999552965164,10,6,5587311);
m.orb(0,1.350000023841858,0.20000000298023224,0.05999999865889549,0.10000000149011612,0.019999999552965164,10,6,5587311);
}
static mill(m){
m.lathe(0,0,0,16,16774102,Float32Array.of(0.41999998688697815,0,0.2800000011920929,1.350000023841858));
m.lathe(0,1.350000023841858,0,16,14964526,Float32Array.of(0.36000001430511475,0,0.20000000298023224,0.23999999463558197,0,0.36000001430511475));
m.torus(0,0.5,0,0.38499999046325684,0.029999999329447746,20,6,true,4165372);
m.box_F_F_F_F_F_F_I(0,0.23999999463558197,0.38499999046325684,0.20000000298023224,0.41999998688697815,0.05999999865889549,4165372);
m.orb(0,0.8799999952316284,0.33000001311302185,0.07500000298023224,0.07500000298023224,0.019999999552965164,10,6,9364469);
m.rod_F_F_F_F_F_F_F_F_I(0,1.3600000143051147,0.20000000298023224,0,1.3600000143051147,0.4399999976158142,0.05000000074505806,0.03999999910593033,9069113);
}
static sails(m){
m.orb(0,0,0,0.07500000298023224,0.07500000298023224,0.05000000074505806,10,6,16765503);
for(let i=0;(i<4);i++){
let a=((3.141592653589793*i)/2);
let c=$f(Math.cos(a));
let s=$f(Math.sin(a));
m.rod_F_F_F_F_F_F_F_F_I(0,0,0,$f(c*0.8500000238418579),$f(s*0.8500000238418579),0,0.024000000208616257,0.017999999225139618,9069113);
let p=[Float32Array.of(0.20000000298023224,0.019999999552965164),Float32Array.of(0.8399999737739563,0.019999999552965164),Float32Array.of(0.8399999737739563,0.23999999463558197),Float32Array.of(0.20000000298023224,0.20000000298023224)];
let q=new Float32Array(8);
for(let k=0;(k<4);k++){
(q[Math.imul(k,2)]=$f($f(c*p[k][0])-$f(s*p[k][1])));
(q[(Math.imul(k,2)+1|0)]=$f($f(s*p[k][0])+$f(c*p[k][1])));
}
m.tri_F_F_F_F_F_F_F_F_F_I(q[0],q[1],0.012000000104308128,q[2],q[3],0.012000000104308128,q[4],q[5],0.012000000104308128,PlayModels._RAINBOW_COLORS[Math.imul(i,2)]);
m.tri_F_F_F_F_F_F_F_F_F_I(q[0],q[1],0.012000000104308128,q[4],q[5],0.012000000104308128,q[6],q[7],0.012000000104308128,PlayModels._RAINBOW_COLORS[Math.imul(i,2)]);
}
}
static cat(m){
let fur=16097356;
let cream=16773337;
m.orb(0,0.3400000035762787,(-0.03999999910593033),0.25,0.30000001192092896,0.25999999046325684,16,10,fur);
m.orb(0,0.30000001192092896,0.11999999731779099,0.1599999964237213,0.2199999988079071,0.12999999523162842,12,8,cream);
m.orb(0,0.7599999904632568,0.05999999865889549,0.27000001072883606,0.23000000417232513,0.2199999988079071,16,10,fur);
for(let s=-1;(s<=1);(s=$int(s+2))){
m.lathe($f(s*0.17000000178813934),0.9100000262260437,0.05000000074505806,8,fur,Float32Array.of(0.09000000357627869,0,0,0.17000000178813934));
m.lathe($f(s*0.17000000178813934),0.9150000214576721,0.07500000298023224,6,16228776,Float32Array.of(0.05000000074505806,0,0,0.10999999940395355));
PlayModels.eye_Mesh_F_F_F_F(m,$f(s*0.10000000149011612),0.7900000214576721,0.2549999952316284,0.052000001072883606);
m.orb($f(s*0.11999999731779099),0.05999999865889549,0.17000000178813934,0.07999999821186066,0.05999999865889549,0.10999999940395355,10,6,cream);
m.orb($f(s*0.054999999701976776),0.699999988079071,0.26499998569488525,0.05999999865889549,0.04500000178813934,0.03500000014901161,10,6,cream);
for(let k=-1;(k<=1);k++)m.rod_F_F_F_F_F_F_F_F_I($f(s*0.09000000357627869),$f(0.699999988079071+$f(k*0.012000000104308128)),0.2800000011920929,$f(s*0.2800000011920929),$f(0.7099999785423279+$f(k*0.04500000178813934)),0.25,0.004999999888241291,0.003000000026077032,1845816);
}
m.orb(0,0.7350000143051147,0.29499998688697815,0.02500000037252903,0.017999999225139618,0.014999999664723873,8,5,14969215);
m.tube(8,fur,Float32Array.of(0,0.14000000059604645,(-0.25999999046325684),0.05000000074505806,0.18000000715255737,0.11999999731779099,(-0.36000001430511475),0.05000000074505806,0.3199999928474426,0.2800000011920929,(-0.3400000035762787),0.04500000178813934,0.30000001192092896,0.46000000834465027,(-0.2800000011920929),0.03999999910593033));
for(let i=0;(i<3);i++)m.orb(0,$f(0.5-$f(i*0.10999999940395355)),$f((-0.25999999046325684)+$f(i*0.004999999888241291)),0.14000000059604645,0.02199999988079071,0.05000000074505806,8,4,13662762);
}
static snowman(m){
m.orb(0,0.3400000035762787,0,0.4000000059604645,0.36000001430511475,0.4000000059604645,18,10,16251903);
m.orb(0,0.8600000143051147,0,0.28999999165534973,0.27000001072883606,0.28999999165534973,16,10,16251903);
m.orb(0,1.25,0,0.20999999344348907,0.20000000298023224,0.20999999344348907,16,10,16251903);
m.torus(0,1.0700000524520874,0,0.20000000298023224,0.054999999701976776,18,8,true,15087942);
m.box_F_F_F_F_F_F_I(0.14000000059604645,0.9399999976158142,0.23999999463558197,0.10000000149011612,0.25999999046325684,0.05000000074505806,15087942);
m.lathe(0,1.3799999952316284,0,14,1845816,Float32Array.of(0.27000001072883606,0,0.27000001072883606,0.029999999329447746,0.17000000178813934,0.029999999329447746,0.17000000178813934,0.27000001072883606,0,0.27000001072883606));
m.lathe(0,1.409999966621399,0,14,15087942,Float32Array.of(0.17499999701976776,0,0.17499999701976776,0.05999999865889549));
m.rod_F_F_F_F_F_F_F_F_I(0,1.25,0.1899999976158142,0,1.2400000095367432,0.41999998688697815,0.03500000014901161,0.004999999888241291,16747586);
for(let s=-1;(s<=1);(s=$int(s+2))){
m.orb($f(s*0.07000000029802322),1.309999942779541,0.1850000023841858,0.02500000037252903,0.029999999329447746,0.017999999225139618,8,5,1845816);
m.tube(5,8016438,Float32Array.of($f(s*0.25999999046325684),0.8999999761581421,0,0.019999999552965164,$f(s*0.46000000834465027),1.0399999618530273,0.03999999910593033,0.017000000923871994,$f(s*0.6000000238418579),1.159999966621399,0.029999999329447746,0.012000000104308128));
m.tube(5,8016438,Float32Array.of($f(s*0.46000000834465027),1.0399999618530273,0.03999999910593033,0.014000000432133675,$f(s*0.5799999833106995),1.0199999809265137,0.07999999821186066,0.009999999776482582));
}
PlayModels.smile(m,0,1.1699999570846558,0.1850000023841858,0.07000000029802322,0.008999999612569809,1845816);
for(let i=0;(i<3);i++)m.orb(0,$f(0.9800000190734863-$f(i*0.12999999523162842)),$f(0.27000001072883606+(((i===2)?(-0.019999999552965164):0))),0.026000000536441803,0.026000000536441803,0.01600000075995922,8,5,1845816);
}
static studioIcon(m,index){
let p=new Float32Array(16);
switch(index){
case 0:for(let i=0;(i<5);i++)m.box_F_F_F_F_F_F_I($f((-0.6000000238418579)+$f(i*0.30000001192092896)),0.5,0,0.23999999463558197,$f(1.100000023841858-$f(i*0.14000000059604645)),0.10000000149011612,PlayModels._RAINBOW_COLORS[i]);
m.rod_F_F_F_F_F_F_F_F_I((-0.20000000298023224),0.20000000298023224,0.3499999940395355,0.6200000047683716,0.8500000238418579,0.41999998688697815,0.029999999329447746,0.029999999329447746,9069113);
m.orb((-0.23999999463558197),0.17000000178813934,0.3499999940395355,0.11999999731779099,0.11999999731779099,0.11999999731779099,12,8,15681391);
break;
case 1:m.tri_F_F_F_F_F_F_F_F_F_I((-0.41999998688697815),0,0.11999999731779099,0.41999998688697815,0,0.11999999731779099,0,0.7799999713897705,0.11999999731779099,12447743);
m.tri_F_F_F_F_F_F_F_F_F_I((-0.41999998688697815),0,(-0.11999999731779099),0,0.7799999713897705,(-0.11999999731779099),0.41999998688697815,0,(-0.11999999731779099),10476786);
m.rod_F_F_F_F_F_F_F_F_I((-1),0.2199999988079071,0.12999999523162842,(-0.20000000298023224),0.41999998688697815,0.12999999523162842,0.02500000037252903,0.02500000037252903,16777215);
for(let i=0;(i<6);i++)m.rod_F_F_F_F_F_F_F_F_I(0.20000000298023224,0.41999998688697815,0.14000000059604645,1,$f(0.5199999809265137-$f(i*0.09000000357627869)),0.14000000059604645,0.019999999552965164,0.029999999329447746,PlayModels._RAINBOW_COLORS[i]);
break;
case 2:m.lathe(0,0,0,18,4165372,Float32Array.of(0.23999999463558197,0,0.41999998688697815,0.30000001192092896,0.4000000059604645,0.6000000238418579,0.17000000178813934,0.8999999761581421,0.23999999463558197,1.100000023841858));
m.torus(0,0.44999998807907104,0,0.42500001192092896,0.029999999329447746,20,6,true,16765503);
PlayModels.flower_Mesh_F_F_F_F_I(m,(-0.05999999865889549),1,0,0.36000001430511475,15681391);
PlayModels.flower_Mesh_F_F_F_F_I(m,0.09000000357627869,1,0,0.23999999463558197,16765503);
break;
case 3:m.lathe(0,0,0,16,14250830,Float32Array.of(0.25999999046325684,0,0.36000001430511475,0.41999998688697815,0.4099999964237213,0.41999998688697815,0.4099999964237213,0.5199999809265137,0,0.5));
PlayModels.flower_Mesh_F_F_F_F_I(m,0,0.5,0,0.6200000047683716,15888309);
m.orb((-0.17000000178813934),0.7400000095367432,0,0.17000000178813934,0.04500000178813934,0.09000000357627869,10,5,5746776);
m.orb(0.18000000715255737,0.8399999737739563,0,0.1599999964237213,0.04500000178813934,0.09000000357627869,10,5,7326324);
break;
case 4:m.box_F_F_F_F_F_F_I(0,0.550000011920929,(-0.05999999865889549),1.2999999523162842,0.949999988079071,0.03999999910593033,16771496);
m.box_F_F_F_F_F_F_I(0,1.0800000429153442,0,1.5,0.11999999731779099,0.1599999964237213,13119567);
m.box_F_F_F_F_F_F_I(0,0.029999999329447746,0,1.5,0.10000000149011612,0.20000000298023224,9067066);
for(let s=-1;(s<=1);(s=$int(s+2))){
m.box_F_F_F_F_F_F_I($f(s*0.699999988079071),0.550000011920929,0.019999999552965164,0.18000000715255737,1,0.10000000149011612,15087942);
m.orb($f(s*0.07000000029802322),0.8600000143051147,0,0.04500000178813934,0.18000000715255737,0.019999999552965164,10,6,3812165);
}
m.orb(0,0.6000000238418579,0,0.15000000596046448,0.14000000059604645,0.019999999552965164,12,6,3812165);
m.orb(0,0.33000001311302185,0,0.20000000298023224,0.20000000298023224,0.019999999552965164,12,6,3812165);
break;
case 5:for(let r=0;(r<4);r++)for(let c=0;(c<6);c++)m.orb($f((-0.5)+$f(c*0.20000000298023224)),$f(0.20000000298023224+$f(r*0.20000000298023224)),0,0.09200000017881393,0.09200000017881393,0.07000000029802322,10,6,PlayModels._RAINBOW_COLORS[(((r+c|0))%8)]);
m.box_F_F_F_F_F_F_I((-0.6800000071525574),0.5,0,0.07000000029802322,1.100000023841858,0.07999999821186066,9067066);
m.box_F_F_F_F_F_F_I(0.6800000071525574,0.5,0,0.07000000029802322,1.100000023841858,0.07999999821186066,9067066);
m.box_F_F_F_F_F_F_I(0,1.0399999618530273,0,1.440000057220459,0.07000000029802322,0.07999999821186066,9067066);
m.box_F_F_F_F_F_F_I(0,0,0,1.440000057220459,0.07000000029802322,0.07999999821186066,9067066);
break;
case 6:m.orb(0,0,0,0.8500000238418579,0.1599999964237213,0.44999998807907104,16,6,14264422);
StoryStage.pose_AF_F_F_F_F_F_F_F(p,(-0.07999999821186066),0.019999999552965164,(-0.10000000149011612),0.3499999940395355,(-0.10000000149011612),0,0.8999999761581421);
let head=new Mesh().$init$Mesh();
head.orb(0,0.41999998688697815,0.10000000149011612,0.3400000035762787,0.30000001192092896,0.3400000035762787,16,10,16116946);
head.orb(0,0.3400000035762787,0.46000000834465027,0.23999999463558197,0.17000000178813934,0.30000001192092896,14,8,16116946);
for(let s=-1;(s<=1);(s=$int(s+2))){
head.orb($f(s*0.20000000298023224),0.47999998927116394,0.3400000035762787,0.09000000357627869,0.10000000149011612,0.07000000029802322,10,6,6113847);
head.orb($f(s*0.07999999821186066),0.41999998688697815,0.7300000190734863,0.029999999329447746,0.029999999329447746,0.029999999329447746,6,4,6113847);
}
for(let i=-2;(i<=2);i++)head.lathe($f(i*0.07999999821186066),0.20999999344348907,$f(0.6200000047683716-$f(Math.abs(i)*0.05000000074505806)),6,16776688,Float32Array.of(0.03200000151991844,0,0,(-0.09000000357627869)));
m.add(head,p);
break;
case 7:m.box_F_F_F_F_F_F_I(0,0.05000000074505806,0,0.699999988079071,0.10000000149011612,0.550000011920929,3360603);
m.tube(10,16250090,Float32Array.of(0.10000000149011612,0.10000000149011612,(-0.18000000715255737),0.07000000029802322,0.23999999463558197,0.5,(-0.2199999988079071),0.07000000029802322,0.07999999821186066,0.9200000166893005,(-0.10000000149011612),0.07000000029802322));
m.rod_F_F_F_F_F_F_F_F_I((-0.029999999329447746),0.41999998688697815,0.11999999731779099,0.05999999865889549,1.1399999856948853,(-0.05000000074505806),0.10000000149011612,0.11999999731779099,4165372);
m.rod_F_F_F_F_F_F_F_F_I((-0.04500000178813934),0.30000001192092896,0.15000000596046448,(-0.029999999329447746),0.41999998688697815,0.11999999731779099,0.05000000074505806,0.05999999865889549,14212836);
m.box_F_F_F_F_F_F_I(0,0.23999999463558197,0.14000000059604645,0.41999998688697815,0.03999999910593033,0.3400000035762787,5991292);
m.orb(0,0.27000001072883606,0.14000000059604645,0.07000000029802322,0.014999999664723873,0.07000000029802322,10,4,7128401);
break;
case 8:AtlasGlobe.draw_Mesh_String(m,"earth");
break;
default:throw new Error("Unknown studio");
}
}
}
$lazy(PlayModels,['_RAINBOW_COLORS','_CACHE'],()=>{PlayModels._RAINBOW_COLORS=Int32Array.of(15881307,16747586,16765503,6013542,3065014,4165372,8084694,15888309);
PlayModels._CACHE=new Array(112).fill(null);
});
class Mesh {
constructor(){this._data=null;this._size=0;}
$fields$Mesh(){this._data=new Float32Array(Math.imul(6,1024));
}
$init$Mesh(){this.$fields$Mesh();
return this;}
count(){
return (this._size/6|0);
}
point_F_F_F_I(x,y,z,color){
if(((this._size+6|0)>this._data.length))(this._data=$copyOf(this._data,Math.imul(this._data.length,2)));
(this._data[this._size++]=x);
(this._data[this._size++]=y);
(this._data[this._size++]=z);
(this._data[this._size++]=$f(((((color>>16))&255))*0.003921568859368563));
(this._data[this._size++]=$f(((((color>>8))&255))*0.003921568859368563));
(this._data[this._size++]=$f(((color&255))*0.003921568859368563));
}
static mix_I_I_F(a,b,t){
return ((((Math.floor($f($f(((((a>>16))&255))*($f(1-t)))+$f(((((b>>16))&255))*t))+.5)<<16))|((Math.floor($f($f(((((a>>8))&255))*($f(1-t)))+$f(((((b>>8))&255))*t))+.5)<<8)))|Math.floor($f($f(((a&255))*($f(1-t)))+$f(((b&255))*t))+.5));
}
static shadeUnit(base,nx,ny,nz){
let light=$f($f($f((-0.46000000834465027)*nx)+$f(0.7699999809265137*ny))+$f(0.4399999976158142*nz));
if(Mesh._fine){
let bright=$f(0.8700000047683716+$f(0.23999999463558197*light));
return ((bright>1)?Mesh.mix_I_I_F(base,16774362,$f(bright-1)):Mesh.mix_I_I_F(base,3091043,$f(1-bright)));
}
let value=$f(0.7900000214576721+$f(0.27000001072883606*light));
return ((value>1)?Mesh.mix_I_I_F(base,16774362,$f(value-1)):Mesh.mix_I_I_F(base,1583177,$f(1-value)));
}
static shade(base,nx,ny,nz){
let length=$f(Math.sqrt($f($f($f(nx*nx)+$f(ny*ny))+$f(nz*nz))));
if((length<1.0000000116860974E-7))return base;
let inv=$f(1/length);
return Mesh.shadeUnit(base,$f(nx*inv),$f(ny*inv),$f(nz*inv));
}
static shadeGloss(base,nx,ny,nz){
let length=$f(Math.sqrt($f($f($f(nx*nx)+$f(ny*ny))+$f(nz*nz))));
if((length<1.0000000116860974E-7))return base;
let inv=$f(1/length);
(nx=$f(nx*inv));
(ny=$f(ny*inv));
(nz=$f(nz*inv));
let color=Mesh.shadeUnit(base,nx,ny,nz);
let half=$f($f($f(nx*(-0.25600001215934753))+$f(ny*0.5669999718666077))+$f(nz*0.7829999923706055));
if((half>0)){
let h2=$f(half*half);
let h4=$f(h2*h2);
let h8=$f(h4*h4);
let gloss=$f(($f($f(h8*h8)*h2))*0.3400000035762787);
if((gloss>0.012000000104308128))(color=Mesh.mix_I_I_F(color,16775398,Math.min(0.550000011920929,gloss)));
}
return color;
}
smoothPoint$Mesh(x,y,z,base,nx,ny,nz){
if(((this._size+6|0)>this._data.length))(this._data=$copyOf(this._data,Math.imul(this._data.length,2)));
let color=Mesh.shadeGloss(base,nx,ny,nz);
(this._data[this._size++]=x);
(this._data[this._size++]=y);
(this._data[this._size++]=z);
(this._data[this._size++]=$f(((((color>>16))&255))*0.003921568859368563));
(this._data[this._size++]=$f(((((color>>8))&255))*0.003921568859368563));
(this._data[this._size++]=$f(((color&255))*0.003921568859368563));
}
tri_F_F_F_F_F_F_F_F_F_I(ax,ay,az,bx,by,bz,cx,cy,cz,color){
let ux=$f(bx-ax);
let uy=$f(by-ay);
let uz=$f(bz-az);
let vx=$f(cx-ax);
let vy=$f(cy-ay);
let vz=$f(cz-az);
let c=Mesh.shade(color,$f($f(uy*vz)-$f(uz*vy)),$f($f(uz*vx)-$f(ux*vz)),$f($f(ux*vy)-$f(uy*vx)));
this.point_F_F_F_I(ax,ay,az,c);
this.point_F_F_F_I(bx,by,bz,c);
this.point_F_F_F_I(cx,cy,cz,c);
}
quad_F_F_F_F_F_F_F_F_F_F_F_F_I$Mesh(ax,ay,az,bx,by,bz,cx,cy,cz,dx,dy,dz,rgb){
this.tri_F_F_F_F_F_F_F_F_F_I(ax,ay,az,bx,by,bz,cx,cy,cz,rgb);
this.tri_F_F_F_F_F_F_F_F_F_I(ax,ay,az,cx,cy,cz,dx,dy,dz,rgb);
}
box_F_F_F_F_F_F_I(x,y,z,w,h,d,color){
if(Mesh._fine){
let thin=Math.min(Math.abs(w),Math.min(Math.abs(h),Math.abs(d)));
if(((((h<=0.25999999046325684)&&(w>=0.699999988079071))&&(d>=0.30000001192092896))&&Mesh.dark(color)))(color=14923895);
if((thin>0.012000000104308128)){
this.softBox$Mesh(x,y,z,$f(w/2),$f(h/2),$f(d/2),Math.min(0.029999999329447746,$f(thin*0.20000000298023224)),color);
return;
}
}
let l=$f(x-$f(w/2));
let r=$f(x+$f(w/2));
let b=$f(y-$f(h/2));
let t=$f(y+$f(h/2));
let f=$f(z+$f(d/2));
let k=$f(z-$f(d/2));
this.quad_F_F_F_F_F_F_F_F_F_F_F_F_I$Mesh(l,b,f,r,b,f,r,t,f,l,t,f,color);
this.quad_F_F_F_F_F_F_F_F_F_F_F_F_I$Mesh(r,b,k,l,b,k,l,t,k,r,t,k,color);
this.quad_F_F_F_F_F_F_F_F_F_F_F_F_I$Mesh(l,t,f,r,t,f,r,t,k,l,t,k,color);
this.quad_F_F_F_F_F_F_F_F_F_F_F_F_I$Mesh(l,b,k,r,b,k,r,b,f,l,b,f,color);
this.quad_F_F_F_F_F_F_F_F_F_F_F_F_I$Mesh(r,b,f,r,b,k,r,t,k,r,t,f,color);
this.quad_F_F_F_F_F_F_F_F_F_F_F_F_I$Mesh(l,b,k,l,b,f,l,t,f,l,t,k,color);
}
static dark(c){
let r=(((c>>16))&255);
let g=(((c>>8))&255);
let b=(c&255);
return (((r<80)&&(((r+g|0)+b|0)<304))&&(b>=r));
}
softBox$Mesh(x,y,z,w,h,d,e,color){
let half=Float32Array.of(w,h,d);
let at=Float32Array.of(x,y,z);
for(let axis=0;(axis<3);axis++){
let u=(((axis+1|0))%3);
let v=(((axis+2|0))%3);
for(let side=-1;(side<=1);(side=$int(side+2))){
for(let i=0;(i<3);i++)for(let j=0;(j<3);j++){
let di=Int32Array.of(0,1,1,0,1,0);
let dj=Int32Array.of(0,0,1,0,1,1);
for(let n=0;(n<6);n++){
let a=(i+di[n]|0);
let b=(j+dj[n]|0);
let ua=(((a===0)||(a===3))?1:0);
let vb=(((b===0)||(b===3))?1:0);
let us=((a<2)?(-1):1);
let vs=((b<2)?(-1):1);
let rim=Math.max(ua,vb);
let q=new Float32Array(3);
let m=new Float32Array(3);
let lean=(($f(ua+vb)>1.5)?0.5799999833106995:0.7099999785423279);
(q[axis]=$f(side*($f(half[axis]-(((rim>0)?$f(e*($f(1-lean))):0))))));
(q[u]=$f(us*($f(half[u]-(((ua>0)?$f(e*($f(1-lean))):e))))));
(q[v]=$f(vs*($f(half[v]-(((vb>0)?$f(e*($f(1-lean))):e))))));
(m[axis]=side);
(m[u]=$f(us*ua));
(m[v]=$f(vs*vb));
this.smoothPoint$Mesh($f(at[0]+q[0]),$f(at[1]+q[1]),$f(at[2]+q[2]),color,m[0],m[1],m[2]);
}
}
}
}
}
ballPoint$Mesh(x,y,z,rx,ry,rz,ux,uy,uz,color){
this.smoothPoint$Mesh($f(x+$f(rx*ux)),$f(y+$f(ry*uy)),$f(z+$f(rz*uz)),color,((rx===0)?0:$f(ux/rx)),((ry===0)?0:$f(uy/ry)),((rz===0)?0:$f(uz/rz)));
}
ball_F_F_F_F_F_F_I(x,y,z,rx,ry,rz,color){
let rmax=Math.max(Math.abs(rx),Math.max(Math.abs(ry),Math.abs(rz)));
let sides;
let rings;
if((rmax>=0.3499999940395355)){
(sides=12);
(rings=6);
}
else if((rmax>=0.1599999964237213)){
(sides=10);
(rings=5);
}
else if((rmax>=0.05999999865889549)){
(sides=8);
(rings=4);
}
else {
(sides=6);
(rings=3);
}
if(Mesh._fine){
(sides=((rmax>=0.3499999940395355)?24:((rmax>=0.1599999964237213)?18:((rmax>=0.05999999865889549)?14:8))));
(rings=((rmax>=0.3499999940395355)?14:((rmax>=0.1599999964237213)?10:((rmax>=0.05999999865889549)?8:5))));
}
for(let j=0;(j<rings);j++){
let a0=(3.141592653589793*(((j/rings)-0.5)));
let a1=(3.141592653589793*(((((j+1|0))/rings)-0.5)));
let s0=((j===0)?(-1):$f(Math.sin(a0)));
let c0=((j===0)?0:$f(Math.cos(a0)));
let s1=(((j+1|0)===rings)?1:$f(Math.sin(a1)));
let c1=(((j+1|0)===rings)?0:$f(Math.cos(a1)));
for(let i=0;(i<sides);i++){
let co=Mesh._COS[sides][i];
let si=Mesh._SIN[sides][i];
let cn=Mesh._COS[sides][(i+1|0)];
let sn=Mesh._SIN[sides][(i+1|0)];
if((c1>0)){
this.ballPoint$Mesh(x,y,z,rx,ry,rz,$f(c0*co),s0,$f(c0*si),color);
this.ballPoint$Mesh(x,y,z,rx,ry,rz,$f(c1*co),s1,$f(c1*si),color);
this.ballPoint$Mesh(x,y,z,rx,ry,rz,$f(c1*cn),s1,$f(c1*sn),color);
}
if((c0>0)){
this.ballPoint$Mesh(x,y,z,rx,ry,rz,$f(c0*co),s0,$f(c0*si),color);
this.ballPoint$Mesh(x,y,z,rx,ry,rz,$f(c1*cn),s1,$f(c1*sn),color);
this.ballPoint$Mesh(x,y,z,rx,ry,rz,$f(c0*cn),s0,$f(c0*sn),color);
}
}
}
}
rod_F_F_F_F_F_F_F_F_I(x,y,z,bx,by,bz,ra,rb,color){
let dx=$f(bx-x);
let dy=$f(by-y);
let dz=$f(bz-z);
let len=$f(Math.sqrt($f($f($f(dx*dx)+$f(dy*dy))+$f(dz*dz))));
if((len<9.999999974752427E-7))return;
(dx=$f(dx/len));
(dy=$f(dy/len));
(dz=$f(dz/len));
let ux=((Math.abs(dy)>0.8999999761581421)?dy:(-dz));
let uy=((Math.abs(dy)>0.8999999761581421)?(-dx):0);
let uz=((Math.abs(dy)>0.8999999761581421)?0:dx);
let ul=$f(Math.sqrt($f($f($f(ux*ux)+$f(uy*uy))+$f(uz*uz))));
(ux=$f(ux/ul));
(uy=$f(uy/ul));
(uz=$f(uz/ul));
let vx=$f($f(dy*uz)-$f(dz*uy));
let vy=$f($f(dz*ux)-$f(dx*uz));
let vz=$f($f(dx*uy)-$f(dy*ux));
let rmax=Math.max(ra,rb);
let sides=((rmax>=0.1599999964237213)?10:((rmax>=0.05999999865889549)?8:((rmax>=0.019999999552965164)?6:4)));
if(Mesh._fine)(sides=((rmax>=0.1599999964237213)?20:((rmax>=0.05999999865889549)?16:((rmax>=0.019999999552965164)?10:6))));
let startCap=Mesh.shade(color,(-dx),(-dy),(-dz));
let endCap=Mesh.shade(color,dx,dy,dz);
for(let i=0;(i<sides);i++){
let c0=Mesh._COS[sides][i];
let s0=Mesh._SIN[sides][i];
let c1=Mesh._COS[sides][(i+1|0)];
let s1=Mesh._SIN[sides][(i+1|0)];
let p0x=$f($f(ux*c0)+$f(vx*s0));
let p0y=$f($f(uy*c0)+$f(vy*s0));
let p0z=$f($f(uz*c0)+$f(vz*s0));
let p1x=$f($f(ux*c1)+$f(vx*s1));
let p1y=$f($f(uy*c1)+$f(vy*s1));
let p1z=$f($f(uz*c1)+$f(vz*s1));
let ax=$f(x+$f(p0x*ra));
let ay=$f(y+$f(p0y*ra));
let az=$f(z+$f(p0z*ra));
let cx=$f(x+$f(p1x*ra));
let cy=$f(y+$f(p1y*ra));
let cz=$f(z+$f(p1z*ra));
let ex=$f(bx+$f(p1x*rb));
let ey=$f(by+$f(p1y*rb));
let ez=$f(bz+$f(p1z*rb));
let fx=$f(bx+$f(p0x*rb));
let fy=$f(by+$f(p0y*rb));
let fz=$f(bz+$f(p0z*rb));
if((ra>0)){
this.smoothPoint$Mesh(ax,ay,az,color,p0x,p0y,p0z);
this.smoothPoint$Mesh(cx,cy,cz,color,p1x,p1y,p1z);
this.smoothPoint$Mesh(ex,ey,ez,color,p1x,p1y,p1z);
this.point_F_F_F_I(x,y,z,startCap);
this.point_F_F_F_I(cx,cy,cz,startCap);
this.point_F_F_F_I(ax,ay,az,startCap);
}
if((rb>0)){
this.smoothPoint$Mesh(ax,ay,az,color,p0x,p0y,p0z);
this.smoothPoint$Mesh(ex,ey,ez,color,p1x,p1y,p1z);
this.smoothPoint$Mesh(fx,fy,fz,color,p0x,p0y,p0z);
this.point_F_F_F_I(bx,by,bz,endCap);
this.point_F_F_F_I(fx,fy,fz,endCap);
this.point_F_F_F_I(ex,ey,ez,endCap);
}
}
}
orb(x,y,z,rx,ry,rz,sides,rings,color){
if(Mesh._fine){
(sides=Math.max(sides,Math.min(20,Math.imul(sides,2))));
(rings=Math.max(rings,Math.min(12,Math.imul(rings,2))));
}
for(let j=0;(j<rings);j++){
let a0=(3.141592653589793*(((j/rings)-0.5)));
let a1=(3.141592653589793*(((((j+1|0))/rings)-0.5)));
let s0=$f(Math.sin(a0));
let s1=$f(Math.sin(a1));
let c0=((j===0)?0:$f(Math.cos(a0)));
let c1=(((j+1|0)===rings)?0:$f(Math.cos(a1)));
for(let i=0;(i<sides);i++){
let p=(((2*3.141592653589793)*i)/sides);
let q=(((2*3.141592653589793)*((i+1|0)))/sides);
let co=$f(Math.cos(p));
let si=$f(Math.sin(p));
let cn=$f(Math.cos(q));
let sn=$f(Math.sin(q));
if((c1>0)){
this.ballPoint$Mesh(x,y,z,rx,ry,rz,$f(c0*co),s0,$f(c0*si),color);
this.ballPoint$Mesh(x,y,z,rx,ry,rz,$f(c1*co),s1,$f(c1*si),color);
this.ballPoint$Mesh(x,y,z,rx,ry,rz,$f(c1*cn),s1,$f(c1*sn),color);
}
if((c0>0)){
this.ballPoint$Mesh(x,y,z,rx,ry,rz,$f(c0*co),s0,$f(c0*si),color);
this.ballPoint$Mesh(x,y,z,rx,ry,rz,$f(c1*cn),s1,$f(c1*sn),color);
this.ballPoint$Mesh(x,y,z,rx,ry,rz,$f(c0*cn),s0,$f(c0*sn),color);
}
}
}
}
lathe(x,y,z,sides,color,profile){
if(Mesh._fine)(sides=Math.max(sides,Math.min(28,Math.imul(sides,2))));
for(let k=0;((k+3|0)<profile.length);(k=$int(k+2))){
let r0=profile[k];
let y0=profile[(k+1|0)];
let r1=profile[(k+2|0)];
let y1=profile[(k+3|0)];
let nr=$f(y1-y0);
let ny=$f(r0-r1);
let nl=$f(Math.sqrt($f($f(nr*nr)+$f(ny*ny))));
if((nl<9.999999974752427E-7))continue;
(nr=$f(nr/nl));
(ny=$f(ny/nl));
let ar=nr;
let ay=ny;
let br=nr;
let by=ny;
for(let side=-2;(side<=2);(side=$int(side+4))){
let q=(k+side|0);
if(((q<0)||((q+3|0)>=profile.length)))continue;
let or=$f(profile[(q+3|0)]-profile[(q+1|0)]);
let oy=$f(profile[q]-profile[(q+2|0)]);
let ol=$f(Math.sqrt($f($f(or*or)+$f(oy*oy))));
if(((ol<9.999999974752427E-7)||($f(($f($f(or*nr)+$f(oy*ny)))/ol)<0.6200000047683716)))continue;
if((side<0)){
(ar=$f(ar+$f(or/ol)));
(ay=$f(ay+$f(oy/ol)));
}
else {
(br=$f(br+$f(or/ol)));
(by=$f(by+$f(oy/ol)));
}
}
for(let i=0;(i<sides);i++){
let p=(((2*3.141592653589793)*i)/sides);
let q=(((2*3.141592653589793)*((i+1|0)))/sides);
let co=$f(Math.cos(p));
let si=$f(Math.sin(p));
let cn=$f(Math.cos(q));
let sn=$f(Math.sin(q));
if((r1>0)){
this.smoothPoint$Mesh($f(x+$f(r0*co)),$f(y+y0),$f(z+$f(r0*si)),color,$f(ar*co),ay,$f(ar*si));
this.smoothPoint$Mesh($f(x+$f(r1*co)),$f(y+y1),$f(z+$f(r1*si)),color,$f(br*co),by,$f(br*si));
this.smoothPoint$Mesh($f(x+$f(r1*cn)),$f(y+y1),$f(z+$f(r1*sn)),color,$f(br*cn),by,$f(br*sn));
}
if((r0>0)){
this.smoothPoint$Mesh($f(x+$f(r0*co)),$f(y+y0),$f(z+$f(r0*si)),color,$f(ar*co),ay,$f(ar*si));
this.smoothPoint$Mesh($f(x+$f(r1*cn)),$f(y+y1),$f(z+$f(r1*sn)),color,$f(br*cn),by,$f(br*sn));
this.smoothPoint$Mesh($f(x+$f(r0*cn)),$f(y+y0),$f(z+$f(r0*sn)),color,$f(ar*cn),ay,$f(ar*sn));
}
}
}
}
tube(sides,color,p){
if(Mesh._fine)(sides=Math.max(sides,Math.min(16,Math.imul(sides,2))));
let n=(p.length/4|0);
if((n<2))return;
let ring=new Float32Array(Math.imul(Math.imul(n,sides),6));
let ux=0;
let uy=0;
let uz=0;
for(let k=0;(k<n);k++){
let a=Math.imul(Math.max(0,(k-1|0)),4);
let b=Math.imul(Math.min((n-1|0),(k+1|0)),4);
let tx=$f(p[b]-p[a]);
let ty=$f(p[(b+1|0)]-p[(a+1|0)]);
let tz=$f(p[(b+2|0)]-p[(a+2|0)]);
let tl=Math.max(9.999999974752427E-7,$f(Math.sqrt($f($f($f(tx*tx)+$f(ty*ty))+$f(tz*tz)))));
(tx=$f(tx/tl));
(ty=$f(ty/tl));
(tz=$f(tz/tl));
if((k===0)){
if((Math.abs(ty)<0.8999999761581421)){
(ux=(-tz));
(uz=tx);
}
else {
(ux=ty);
(uy=(-tx));
}
}
let d=$f($f($f(ux*tx)+$f(uy*ty))+$f(uz*tz));
(ux=$f(ux-$f(d*tx)));
(uy=$f(uy-$f(d*ty)));
(uz=$f(uz-$f(d*tz)));
let ul=Math.max(9.999999974752427E-7,$f(Math.sqrt($f($f($f(ux*ux)+$f(uy*uy))+$f(uz*uz)))));
(ux=$f(ux/ul));
(uy=$f(uy/ul));
(uz=$f(uz/ul));
let vx=$f($f(ty*uz)-$f(tz*uy));
let vy=$f($f(tz*ux)-$f(tx*uz));
let vz=$f($f(tx*uy)-$f(ty*ux));
for(let i=0;(i<sides);i++){
let q=(((2*3.141592653589793)*i)/sides);
let c=$f(Math.cos(q));
let s=$f(Math.sin(q));
let nx=$f($f(ux*c)+$f(vx*s));
let ny=$f($f(uy*c)+$f(vy*s));
let nz=$f($f(uz*c)+$f(vz*s));
let at=Math.imul(((Math.imul(k,sides)+i|0)),6);
let r=p[(Math.imul(k,4)+3|0)];
(ring[at]=$f(p[Math.imul(k,4)]+$f(nx*r)));
(ring[(at+1|0)]=$f(p[(Math.imul(k,4)+1|0)]+$f(ny*r)));
(ring[(at+2|0)]=$f(p[(Math.imul(k,4)+2|0)]+$f(nz*r)));
(ring[(at+3|0)]=nx);
(ring[(at+4|0)]=ny);
(ring[(at+5|0)]=nz);
}
}
for(let k=0;((k+1|0)<n);k++){
for(let i=0;(i<sides);i++){
let i1=(((i+1|0))%sides);
let a=Math.imul(((Math.imul(k,sides)+i|0)),6);
let b=Math.imul(((Math.imul(k,sides)+i1|0)),6);
let c=Math.imul(((Math.imul(((k+1|0)),sides)+i1|0)),6);
let d=Math.imul(((Math.imul(((k+1|0)),sides)+i|0)),6);
for(const v of Int32Array.of(a,b,c,a,c,d))this.smoothPoint$Mesh(ring[v],ring[(v+1|0)],ring[(v+2|0)],color,ring[(v+3|0)],ring[(v+4|0)],ring[(v+5|0)]);
}
}
for(let k=0;(k<n);(k=$int(k+(n-1|0)))){
let r=p[(Math.imul(k,4)+3|0)];
if((r>0.004000000189989805))this.orb(p[Math.imul(k,4)],p[(Math.imul(k,4)+1|0)],p[(Math.imul(k,4)+2|0)],r,r,r,sides,Math.max(3,(sides/2|0)),color);
}
}
torus(x,y,z,major,minor,around,sides,flat,color){
for(let i=0;(i<around);i++)for(let j=0;(j<sides);j++){
let di=Int32Array.of(0,1,1,0,1,0);
let dj=Int32Array.of(0,0,1,0,1,1);
for(let k=0;(k<6);k++){
let a=(((2*3.141592653589793)*((i+di[k]|0)))/around);
let b=(((2*3.141592653589793)*((j+dj[k]|0)))/sides);
let ca=$f(Math.cos(a));
let sa=$f(Math.sin(a));
let cb=$f(Math.cos(b));
let sb=$f(Math.sin(b));
let r=$f(major+$f(minor*cb));
if(flat)this.smoothPoint$Mesh($f(x+$f(r*ca)),$f(y+$f(minor*sb)),$f(z+$f(r*sa)),color,$f(cb*ca),sb,$f(cb*sa));
else this.smoothPoint$Mesh($f(x+$f(r*ca)),$f(y+$f(r*sa)),$f(z+$f(minor*sb)),color,$f(cb*ca),$f(cb*sa),sb);
}
}
}
add(other,m){
if(((this._size+other._size|0)>this._data.length))(this._data=$copyOf(this._data,Math.max(Math.imul(this._data.length,2),(this._size+other._size|0))));
for(let i=0;(i<other._size);(i=$int(i+6))){
let x=other._data[i];
let y=other._data[(i+1|0)];
let z=other._data[(i+2|0)];
(this._data[this._size++]=$f($f($f($f(m[0]*x)+$f(m[4]*y))+$f(m[8]*z))+m[12]));
(this._data[this._size++]=$f($f($f($f(m[1]*x)+$f(m[5]*y))+$f(m[9]*z))+m[13]));
(this._data[this._size++]=$f($f($f($f(m[2]*x)+$f(m[6]*y))+$f(m[10]*z))+m[14]));
(this._data[this._size++]=other._data[(i+3|0)]);
(this._data[this._size++]=other._data[(i+4|0)]);
(this._data[this._size++]=other._data[(i+5|0)]);
}
}
}
$lazy(Mesh,['_fine','_SIN','_COS'],()=>{Mesh._fine=false;Mesh._SIN=Array.from({length:(24+1|0)},()=>new Float32Array((24+1|0)));
Mesh._COS=Array.from({length:(24+1|0)},()=>new Float32Array((24+1|0)));
{
for(let sides=1;(sides<=24);sides++){
for(let i=0;(i<=sides);i++){
let a=(((2*3.141592653589793)*i)/sides);
(Mesh._COS[sides][i]=$f(Math.cos(a)));
(Mesh._SIN[sides][i]=$f(Math.sin(a)));
}
}
}
});
class StoryStage {
constructor(){this._base=null;this._parts=null;}
$fields$StoryStage(){this._base=new Mesh().$init$Mesh();
}
$init$StoryStage_I(count){this.$fields$StoryStage();
if(((count<1)||(count>16)))throw new Error("Invalid story part count");
(this._parts=new Array(count).fill(null));
for(let i=0;(i<count);i++)(this._parts[i]=new Mesh().$init$Mesh());
return this;}
$init$StoryStage_StoryStage_StoryStage(a,b){this.$fields$StoryStage();
let count=(a._parts.length+b._parts.length|0);
if((count>16))throw new Error("Too many comparison parts");
(this._parts=new Array(count).fill(null));
$copy(a._parts,0,this._parts,0,a._parts.length);
$copy(b._parts,0,this._parts,a._parts.length,b._parts.length);
return this;}
static hidden(m){
return (((((((((m[0]===0)&&(m[1]===0))&&(m[2]===0))&&(m[4]===0))&&(m[5]===0))&&(m[6]===0))&&(m[8]===0))&&(m[9]===0))&&(m[10]===0));
}
static create_I(index){
switch(index){
case 0:return new ReefStory().$init$ReefStory();
case 1:return new BeeStory().$init$BeeStory();
case 2:return new DayStory().$init$DayStory();
case 3:case 4:case 5:case 6:case 7:return new MakeStory().$init$MakeStory_I((index-3|0));
default:throw new Error("Invalid story");
}
}
static pose_AF_F_F_F_F_F_F_F(out,x,y,z,yaw,pitch,roll,scale){
let a=$f(Math.cos(yaw));
let b=$f(Math.sin(yaw));
let c=$f(Math.cos(pitch));
let d=$f(Math.sin(pitch));
let e=$f(Math.cos(roll));
let f=$f(Math.sin(roll));
(out[0]=$f(($f($f(a*e)+$f($f(b*d)*f)))*scale));
(out[1]=$f($f(c*f)*scale));
(out[2]=$f(($f($f($f(a*d)*f)-$f(b*e)))*scale));
(out[3]=0);
(out[4]=$f(($f($f($f(b*d)*e)-$f(a*f)))*scale));
(out[5]=$f($f(c*e)*scale));
(out[6]=$f(($f($f($f(a*d)*e)+$f(b*f)))*scale));
(out[7]=0);
(out[8]=$f($f(b*c)*scale));
(out[9]=$f((-d)*scale));
(out[10]=$f($f(a*c)*scale));
(out[11]=0);
(out[12]=x);
(out[13]=y);
(out[14]=z);
(out[15]=1);
}
static compose(out,parent,x,y,z,yaw,pitch,roll,scale){
StoryStage.pose_AF_F_F_F_F_F_F_F(out,x,y,z,yaw,pitch,roll,scale);
for(let i=0;(i<16);(i=$int(i+4))){
let u=out[i];
let v=out[(i+1|0)];
let w=out[(i+2|0)];
for(let k=0;(k<3);k++){
(out[(i+k|0)]=$f($f($f($f(parent[k]*u)+$f(parent[(4+k|0)]*v))+$f(parent[(8+k|0)]*w))+(((i===12)?parent[(12+k|0)]:0))));
}
}
}
}
$lazy(StoryStage,[],()=>{});
class LivingExhibits {
constructor(){this._w$LivingExhibits=null;this._body$LivingExhibits=null;}
$fields$LivingExhibits(){this._body$LivingExhibits=new Float32Array(16);
}
$init$LivingExhibits_WonderPark(w){this.$fields$LivingExhibits();
(this._w$LivingExhibits=w);
return this;}
draw_I_I_F_F_F_F(which,step,since,a,b,t){
let begun=(step>=0);
switch(which){
case 0:this.heart$LivingExhibits(begun,a,b,t);
break;
case 1:this.lungs$LivingExhibits(step,since,b,t);
break;
case 2:this.food$LivingExhibits(begun,a,b,t);
break;
case 3:this.teeth$LivingExhibits(begun,a,b,t);
break;
case 4:this.arm$LivingExhibits(begun,a,b,t);
break;
case 5:this.ear$LivingExhibits(begun,a,b,t);
break;
case 6:this.bird_Bo_F_F_F$LivingExhibits(begun,a,b,t);
break;
case 7:this.fish_Bo_F_F_F$LivingExhibits(begun,a,b,t);
break;
case 8:this.bat$LivingExhibits(begun,a,b,t);
break;
case 9:this.octopus$LivingExhibits(begun,a,b,t);
break;
case 10:this.spider$LivingExhibits(begun,since,a,b,t);
break;
default:this.frog_Bo_F_F_F_F$LivingExhibits(begun,since,a,b,t);
break;
}
}
heart$LivingExhibits(begun,a,b,t){
let q=$f(($f(t*1.149999976158142))%1);
let squeeze=(begun?(((q<0.2199999988079071)?LivingExhibits.sin(((q/0.22)*3.141592653589793)):0)):0.15000000596046448);
let r=$f(1.4500000476837158*($f(1-$f(0.10000000149011612*squeeze))));
this._w$LivingExhibits.part(92,16777215,false,0,0.9200000166893005,0.05999999865889549,0,0,0,r,$f(r*($f(1-$f(0.029999999329447746*squeeze)))),r);
let drawn=(Math.floor($f(9*a)+.5)+Math.floor($f(9*b)+.5)|0);
for(let i=0;(i<drawn);i++){
let u=((i*3.141592653589793)/9);
let v=((((i+1|0))*3.141592653589793)/9);
this._w$LivingExhibits.bar_I_Bo_F_F_F_F_F_F_F(((i<9)?15229279:11680341),false,LivingExhibits.loopX(u),LivingExhibits.loopY(u),(-0.10000000149011612),LivingExhibits.loopX(v),LivingExhibits.loopY(v),(-0.10000000149011612),0.029999999329447746);
}
let far=$f(a+b);
let push=$f($f(Math.floor($f(t*1.149999976158142)))+PlayWorld.ease($f(q*2.200000047683716)));
if((a>0.05000000074505806))for(let i=0;(i<12);i++){
let at=$f(($f($f(push*0.1599999964237213)+$f(i/12)))%1);
if(($f(at*2)>far))continue;
let u=($f(at*2)*3.141592653589793);
this._w$LivingExhibits.ball_I_Bo_F_F_F_F(14699087,true,LivingExhibits.loopX(u),LivingExhibits.loopY(u),(-0.054999999701976776),0.035999998450279236);
if(((b>0.10000000149011612)&&(at<0.5)))this._w$LivingExhibits.ball_I_Bo_F_F_F_F(16765503,true,$f(LivingExhibits.loopX(u)+0.02199999988079071),$f(LivingExhibits.loopY(u)+0.02199999988079071),(-0.019999999552965164),0.01600000075995922);
}
}
static loopX(u){
return $f(0.6399999856948853*LivingExhibits.sin(u));
}
static loopY(u){
return $f(0.8199999928474426+$f(0.6200000047683716*LivingExhibits.cos(u)));
}
lungs$LivingExhibits(step,since,b,t){
let go=PlayWorld.ease($f(since*0.550000011920929));
let full=((step<0)?$f(0.30000001192092896+$f(0.05999999865889549*LivingExhibits.sin((t*1.5)))):((step===0)?$f(0.30000001192092896+$f(0.30000001192092896*go)):((step===1)?$f(0.6000000238418579+$f(0.4000000059604645*go)):$f(1-$f(0.8500000238418579*go)))));
let dome=$f(0.30000001192092896-$f(0.2199999988079071*full));
this._w$LivingExhibits.part(0,((step===0)?14964526:13199957),(step===0),0,0.20000000298023224,0,0,0,0,0.6200000047683716,dome,0.30000001192092896);
this._w$LivingExhibits.bar_I_Bo_F_F_F_F_F_F_F(15775118,false,0,1.4600000381469727,0,0,1.0199999809265137,0,0.05000000074505806);
let base=$f(0.2199999988079071+$f(dome*0.8199999928474426));
let tall=$f($f(($f(1.100000023841858-base))*($f(0.800000011920929+$f(0.20000000298023224*full))))/0.6000000238418579);
let wide=$f(0.7799999713897705+$f(0.6200000047683716*full));
for(let s=-1;(s<=1);(s=$int(s+2))){
this._w$LivingExhibits.bar_I_Bo_F_F_F_F_F_F_F(15775118,false,0,1.0399999618530273,0,$f(s*0.1599999964237213),0.8999999761581421,0,0.035999998450279236);
this._w$LivingExhibits.part(93,15900840,false,$f(s*0.05000000074505806),base,0,((s<0)?3.1415998935699463:0),0,0,wide,tall,$f(wide*0.949999988079071));
this._w$LivingExhibits.bar_I_Bo_F_F_F_F_F_F_F(14699087,false,$f(s*0.07999999821186066),0.4399999976158142,0.23999999463558197,$f(s*0.5),0.41999998688697815,0.17000000178813934,0.026000000536441803);
}
if((step<0))return;
let out=(step===2);
for(let i=0;(i<7);i++){
let q=$f(($f($f(t*0.550000011920929)+$f(i*0.14300000667572021)))%1);
let y=(out?$f(1+$f(0.5799999833106995*q)):$f(1.5800000429153442-$f(0.5799999833106995*q)));
this._w$LivingExhibits.ball_I_Bo_F_F_F_F(12577275,true,$f(0.05000000074505806*LivingExhibits.sin(((i*2.1)+t))),y,0.05999999865889549,$f(0.026000000536441803*LivingExhibits.sin($f(q*3.140000104904175))));
}
if((step===1))for(let i=0;(i<8);i++){
let q=$f(($f($f(t*0.44999998807907104)+$f(i*0.125)))%1);
let s=(((i%2)===0)?1:-1);
this._w$LivingExhibits.ball_I_Bo_F_F_F_F(16765503,true,$f(s*($f(0.2199999988079071+$f(0.10000000149011612*q)))),$f(0.7400000095367432-$f(0.33000001311302185*q)),$f(0.23999999463558197+$f(0.05000000074505806*q)),$f(0.024000000208616257*go));
}
if((step===1))for(let i=0;(i<4);i++){
let q=$f(($f($f(t*0.5)+$f(i*0.25)))%1);
let s=(((i%2)===0)?1:-1);
this._w$LivingExhibits.ball_I_Bo_F_F_F_F(16765503,true,$f(s*($f(0.14000000059604645+$f(0.41999998688697815*q)))),0.41499999165534973,$f(0.3050000071525574-$f(0.05000000074505806*q)),$f(0.017999999225139618*go));
}
}
food$LivingExhibits(begun,a,b,t){
let chew=(begun?$f($f(0.03500000014901161*Math.max(0,LivingExhibits.sin($f(t*6))))*($f(1-$f(0.699999988079071*a)))):0.029999999329447746);
this._w$LivingExhibits.part(0,12075855,false,0,1.3600000143051147,(-0.05000000074505806),0,0,0,0.27000001072883606,$f(0.15000000596046448+chew),0.11999999731779099);
for(let row=0;(row<2);row++)for(let i=0;(i<6);i++)this._w$LivingExhibits.part(95,16777215,false,$f((-0.17499999701976776)+$f(i*0.07000000029802322)),$f(1.3600000143051147+(((row===0)?$f(0.10999999940395355+chew):$f((-0.10999999940395355)-chew)))),0.05000000074505806,0,0,((row===0)?3.1415998935699463:0),0.800000011920929,0.6200000047683716,0.800000011920929);
this._w$LivingExhibits.bar_I_Bo_F_F_F_F_F_F_F(15241342,false,0,1.2200000286102295,(-0.05000000074505806),0,0.9800000190734863,(-0.019999999552965164),0.04500000178813934);
let mash=(((a>0.10000000149011612)&&(b<0.8999999761581421))?$f(0.10000000149011612*LivingExhibits.sin($f(t*4))):0);
this._w$LivingExhibits.part(0,15501944,false,0.05999999865889549,0.8399999737739563,0,0,0,0.3499999940395355,$f(0.23000000417232513*($f(1+mash))),$f(0.17000000178813934*($f(1-mash))),0.15000000596046448);
this._w$LivingExhibits.part(94,16777215,false,0,0.36000001430511475,0,0,0,0,1.1200000047683716,1.0499999523162842,1);
let bite=(begun?$f(1-a):1);
if((bite>0.029999999329447746))this._w$LivingExhibits.part(22,16777215,false,0,1.3300000429153442,0.12999999523162842,$f(0.30000001192092896*t),0,0,$f(1.0499999523162842*bite),$f(1.0499999523162842*bite),$f(1.0499999523162842*bite));
if(begun)for(let i=0;(i<6);i++){
let q=$f(($f($f(t*0.3499999940395355)+$f(i*0.16699999570846558)))%1);
if((a<0.30000001192092896))this._w$LivingExhibits.ball_I_Bo_F_F_F_F(15087942,false,$f((-0.10000000149011612)+$f(0.03999999910593033*i)),$f(1.3600000143051147+$f(0.05000000074505806*LivingExhibits.sin($f($f(t*7)+i)))),0.1599999964237213,0.017000000923871994);
else if((q<0.4000000059604645))this._w$LivingExhibits.ball_I_Bo_F_F_F_F(13208138,false,0,$f(1.2400000095367432-$f(0.75*q)),0.05999999865889549,$f(0.02800000086426735*($f(1-b))));
else this._w$LivingExhibits.ball_I_Bo_F_F_F_F(13208138,false,$f(0.05999999865889549+$f(0.12999999523162842*LivingExhibits.cos($f($f(q*20)+i)))),$f(0.8399999737739563+$f(0.07000000029802322*LivingExhibits.sin($f($f(q*20)+i)))),0.15000000596046448,$f(0.026000000536441803*($f(1-b))));
}
if((b>0)){
for(let s=-1;(s<=1);(s=$int(s+2)))this._w$LivingExhibits.bar_I_Bo_F_F_F_F_F_F_F(14699087,false,$f(s*0.4399999976158142),0.18000000715255737,0.05000000074505806,$f(s*0.4399999976158142),0.6600000262260437,0.05000000074505806,$f(0.026000000536441803*b));
for(let i=0;(i<8);i++){
let q=$f(($f($f(t*0.4000000059604645)+$f(i*0.125)))%1);
let s=(((i%2)===0)?1:-1);
this._w$LivingExhibits.ball_I_Bo_F_F_F_F(16765503,true,$f(s*($f(0.10000000149011612+$f(0.3400000035762787*q)))),$f(0.30000001192092896+$f(0.10000000149011612*((i%4)))),$f(0.09000000357627869-$f(0.029999999329447746*q)),$f($f($f(0.02199999988079071*b)*LivingExhibits.sin($f(q*3.140000104904175)))+0.004000000189989805));
}
for(let i=0;(i<3);i++)this._w$LivingExhibits.part(0,8016438,false,$f(0.019999999552965164*LivingExhibits.sin(Math.imul(i,2))),$f(0.04500000178813934+$f(i*0.05000000074505806)),0.30000001192092896,0,0,0,$f(($f(0.0949999988079071-$f(0.026000000536441803*i)))*b),$f(0.03400000184774399*b),$f(($f(0.0949999988079071-$f(0.026000000536441803*i)))*b));
}
}
teeth$LivingExhibits(begun,a,b,t){
let bite=(begun?$f(0.5+$f($f(0.5*LivingExhibits.sin($f(t*4)))*($f(1-a)))):0.8999999761581421);
let gap=$f(0.10000000149011612+$f(0.1599999964237213*(((a>0.5)?1:bite))));
this._w$LivingExhibits.part(0,15764114,false,0,0.4000000059604645,(-0.1599999964237213),0,0,0,0.6200000047683716,0.11999999731779099,0.4399999976158142);
this._w$LivingExhibits.part(0,15764114,false,0,$f(0.9800000190734863+gap),(-0.1599999964237213),0,0,0,0.6200000047683716,0.11999999731779099,0.4399999976158142);
for(let row=0;(row<2);row++)for(let i=0;(i<10);i++){
let q=(((i-4.5))*0.3);
let back=((i<3)||(i>6));
let x=$f(0.5600000023841858*LivingExhibits.sin(q));
let z=$f((-0.20000000298023224)+$f(0.46000000834465027*LivingExhibits.cos(q)));
let y=((row===0)?0.4399999976158142:$f(0.9399999976158142+gap));
let dull=((row===0)&&(((i===5)||(i===7))));
let c=(dull?Mesh.mix_I_I_F(16777215,14206090,$f(a*($f(1-b)))):16777215);
let s=(back?1.0499999523162842:1.350000023841858);
this._w$LivingExhibits.part((back?96:95),c,false,x,y,z,$f(q),0,((row===0)?0:3.1415998935699463),s,s,s);
}
if((a<0.8999999761581421)){
let s=$f(1-a);
this._w$LivingExhibits.part(53,16747566,false,0.30000001192092896,$f(0.7599999904632568+$f(0.019999999552965164*LivingExhibits.sin($f(t*4)))),0.4399999976158142,0,0,1.5700000524520874,$f(0.08500000089406967*s),$f(0.6200000047683716*s),$f(0.08500000089406967*s));
for(let i=0;(i<3);i++)this._w$LivingExhibits.part(55,6272864,false,0.30000001192092896,0.7599999904632568,0.4399999976158142,$f(0.20000000298023224*((i-1|0))),0,$f(0.5*((i-1|0))),$f(0.25999999046325684*s),$f(0.30000001192092896*s),$f(0.25999999046325684*s));
}
let germs=$f(a*($f(1-b)));
if((germs>0.019999999552965164)){
for(let i=0;(i<9);i++)this._w$LivingExhibits.ball_I_Bo_F_F_F_F(7327567,false,$f($f(0.03999999910593033+$f(0.05000000074505806*((i%5))))+$f(0.012000000104308128*LivingExhibits.sin($f($f(t*3)+i)))),$f($f(0.5600000023841858+$f(0.03500000014901161*((i/5|0))))+$f(0.009999999776482582*LivingExhibits.sin($f($f(t*4)+Math.imul(i,2))))),$f(0.30000001192092896-$f(0.017999999225139618*((i%5)))),$f(0.020999999716877937*germs));
for(let i=0;(i<3);i++)this._w$LivingExhibits.part(52,16777215,false,$f((-0.3400000035762787)+$f(i*0.12999999523162842)),$f(0.6600000262260437+$f(0.029999999329447746*LivingExhibits.sin($f($f(t*2)+i)))),0.36000001430511475,$f(0.5*i),0.30000001192092896,0,$f(0.07500000298023224*germs),$f(0.07500000298023224*germs),$f(0.07500000298023224*germs));
}
if((b>0.019999999552965164)){
let x=$f(0.18000000715255737*LivingExhibits.sin($f(t*5)));
this._w$LivingExhibits.part(109,16777215,false,$f(x+0.07999999821186066),0.7099999785423279,0.33000001311302185,0,0,0.05999999865889549,$f(1.0499999523162842*b),$f(1.0499999523162842*b),$f(1.0499999523162842*b));
for(let i=0;(i<7);i++)this._w$LivingExhibits.ball_I_Bo_F_F_F_F(16055551,true,$f($f((-0.20000000298023224)+$f(0.07000000029802322*i))+$f(x*0.5)),$f(0.6000000238418579+$f(0.029999999329447746*LivingExhibits.sin($f($f(t*4)+i)))),0.3400000035762787,$f($f(0.029999999329447746*b)*($f(0.6000000238418579+$f(0.4000000059604645*LivingExhibits.sin(($f(t*3)+(i*1.7))))))));
}
}
arm$LivingExhibits(begun,a,b,t){
let bend=(begun?$f(a*($f(1-b))):$f(0.03999999910593033*LivingExhibits.sin(t)));
let sx=(-0.5799999833106995);
let sy=0.8199999928474426;
let ex=0.019999999552965164;
let ey=0.6600000262260437;
let fore=(0.05+(1.95*bend));
let hx=$f(ex+$f(0.5600000023841858*LivingExhibits.cos(fore)));
let hy=$f(ey+$f(0.5600000023841858*LivingExhibits.sin(fore)));
this._w$LivingExhibits.part(0,16177592,false,$f(sx-0.05999999865889549),$f(sy+0.019999999552965164),(-0.05999999865889549),0,0,0,0.18000000715255737,0.23999999463558197,0.11999999731779099);
this.bone$LivingExhibits(sx,sy,ex,ey,0.6200000047683716,1.25);
this.bone$LivingExhibits(ex,ey,hx,hy,0.5600000023841858,0.949999988079071);
let dx=LivingExhibits.cos(fore);
let dy=LivingExhibits.sin(fore);
this._w$LivingExhibits.part(110,16777215,false,hx,hy,0,0,0,$f(((fore-(3.141592653589793/2)))),1.350000023841858,1.350000023841858,1.350000023841858);
this._w$LivingExhibits.ball_I_Bo_F_F_F_F(16765503,true,ex,ey,0.09000000357627869,(((a<0.5)&&begun)?$f(0.03999999910593033+$f(0.012000000104308128*LivingExhibits.sin($f(t*5)))):0.02199999988079071));
this.muscle$LivingExhibits($f(sx+0.05999999865889549),$f(sy+0.12999999523162842),$f($f(ex+$f(0.12999999523162842*dx))-$f(0.05000000074505806*dy)),$f($f(ey+$f(0.12999999523162842*dy))+$f(0.05000000074505806*dx)),bend,$f($f(0.5*($f(1-b)))*a));
this.muscle$LivingExhibits($f(sx+0.03999999910593033),$f(sy-0.11999999731779099),$f($f(ex-$f(0.07000000029802322*dx))+$f(0.05999999865889549*dy)),$f($f(ey-$f(0.07000000029802322*dy))-$f(0.05999999865889549*dx)),$f(1-bend),b);
if((begun&&(a>0.30000001192092896))){
let q=$f(($f(t*0.8999999761581421))%1);
let up=(b<0.5);
let mx=(up?(-0.23999999463558197):(-0.25999999046325684));
let my=(up?1.100000023841858:0.46000000834465027);
for(let s=-1;(s<=1);(s=$int(s+2)))this._w$LivingExhibits.ball_I_Bo_F_F_F_F(16770155,true,$f(mx+$f(s*($f(0.2199999988079071-$f(0.14000000059604645*q))))),my,0.11999999731779099,$f(0.02800000086426735*LivingExhibits.sin($f(q*3.140000104904175))));
}
}
bone$LivingExhibits(x,y,u,v,length,thick){
this._w$LivingExhibits.part(97,16777215,false,x,y,0,0,0,$f(Math.atan2((-($f(u-x))),$f(v-y))),thick,length,thick);
}
muscle$LivingExhibits(x,y,u,v,tight,shine){
let cx=$f(($f(x+u))/2);
let cy=$f(($f(y+v))/2);
let turn=$f(Math.atan2($f(v-y),$f(u-x)));
this._w$LivingExhibits.bar_I_Bo_F_F_F_F_F_F_F(16049360,false,x,y,0.05000000074505806,u,v,0.05000000074505806,0.017999999225139618);
this._w$LivingExhibits.part(0,Mesh.mix_I_I_F(12730699,16738910,Math.min(1,$f(shine*2))),false,cx,cy,0.05000000074505806,0,0,turn,$f(0.25-$f(0.07000000029802322*tight)),$f(0.054999999701976776+$f(0.054999999701976776*tight)),$f(0.05999999865889549+$f(0.04500000178813934*tight)));
}
ear$LivingExhibits(begun,a,b,t){
this._w$LivingExhibits.part(98,16777215,false,(-0.6200000047683716),0.8600000143051147,0,(-1.0499999523162842),0,0,1.149999976158142,1.149999976158142,1.149999976158142);
for(let s=-1;(s<=1);(s=$int(s+2)))this._w$LivingExhibits.bar_I_Bo_F_F_F_F_F_F_F(15114876,false,(-0.5),$f(0.8600000143051147+$f(s*0.09000000357627869)),0,(-0.05999999865889549),$f(0.8600000143051147+$f(s*0.11999999731779099)),0,0.02199999988079071);
let shake=(begun?$f(0.02199999988079071*LivingExhibits.sin($f(t*34))):0);
this._w$LivingExhibits.part(0,16767426,false,$f((-0.05000000074505806)+shake),0.8600000143051147,0,0,0,0.11999999731779099,0.014000000432133675,0.12999999523162842,0.12999999523162842);
if(begun)for(let i=0;(i<4);i++){
let q=$f(($f($f(t*0.800000011920929)+$f(i*0.25)))%1);
this._w$LivingExhibits.part(5,9428223,true,$f((-1.0499999523162842)+$f(0.9200000166893005*q)),0.8600000143051147,0,0,0,1.5707999467849731,$f(0.23999999463558197-$f(0.15000000596046448*q)),0.10000000149011612,$f(0.23999999463558197-$f(0.15000000596046448*q)));
}
let rock=((a>0.20000000298023224)?$f(0.019999999552965164*LivingExhibits.sin($f($f(t*34)-1))):0);
this._w$LivingExhibits.bar_I_Bo_F_F_F_F_F_F_F(16511965,false,$f((-0.019999999552965164)+shake),0.8600000143051147,0,$f(0.05000000074505806+rock),1.0199999809265137,0,0.02199999988079071);
this._w$LivingExhibits.ball_I_Bo_F_F_F_F(16511965,false,$f(0.05000000074505806+rock),1.0199999809265137,0,0.03799999877810478);
this._w$LivingExhibits.bar_I_Bo_F_F_F_F_F_F_F(16511965,false,$f(0.05000000074505806+rock),1.0199999809265137,0,0.12999999523162842,$f(0.9200000166893005+rock),0,0.019999999552965164);
this._w$LivingExhibits.ball_I_Bo_F_F_F_F(16511965,false,0.12999999523162842,$f(0.9200000166893005+rock),0,0.029999999329447746);
this._w$LivingExhibits.bar_I_Bo_F_F_F_F_F_F_F(16511965,false,0.12999999523162842,$f(0.9200000166893005+rock),0,$f(0.20999999344348907+rock),0.8799999952316284,0,0.014999999664723873);
this._w$LivingExhibits.part(0,16511965,false,$f(0.2199999988079071+rock),0.8799999952316284,0,0,0,0,0.014000000432133675,0.04500000178813934,0.04500000178813934);
this._w$LivingExhibits.part(99,((a>0.5)?16754898:14257077),false,0.4399999976158142,0.800000011920929,0,0,0,$f($f(0.05000000074505806*rock)*20),1,1,1);
if((a>0.30000001192092896))for(let i=0;(i<3);i++){
let q=$f(($f($f(t*1.2000000476837158)+$f(i*0.33000001311302185)))%1);
this._w$LivingExhibits.part(5,16770155,true,0.4399999976158142,0.800000011920929,0.10000000149011612,0,1.5707999467849731,0,$f(($f(0.05999999865889549+$f(0.17000000178813934*q)))*a),0.03999999910593033,$f(($f(0.05999999865889549+$f(0.17000000178813934*q)))*a));
}
this._w$LivingExhibits.bar_I_Bo_F_F_F_F_F_F_F(16763228,false,0.5600000023841858,0.9200000166893005,(-0.019999999552965164),0.5,1.2400000095367432,(-0.03999999910593033),0.026000000536441803);
let think=((b>0.6000000238418579)?$f(0.5+$f(0.5*LivingExhibits.sin($f(t*6)))):0);
this._w$LivingExhibits.part(100,Mesh.mix_I_I_F(15772084,16767456,think),(b>0.6000000238418579),0.3400000035762787,1.4199999570846558,(-0.05000000074505806),0,0,0,0.949999988079071,0.949999988079071,0.949999988079071);
if((b>0.05000000074505806))for(let i=0;(i<3);i++){
let q=$f(($f($f(t*1.100000023841858)+$f(i*0.33000001311302185)))%1);
this._w$LivingExhibits.ball_I_Bo_F_F_F_F(16777114,true,$f(0.5600000023841858-$f(0.07000000029802322*q)),$f(0.9200000166893005+$f(0.3400000035762787*q)),0.029999999329447746,$f($f(0.029999999329447746*b)*LivingExhibits.sin($f(q*3.140000104904175))));
}
if((b>0.6000000238418579))for(let i=0;(i<6);i++){
let q=((i*1.047)+(t*0.6));
this._w$LivingExhibits.ball_I_Bo_F_F_F_F(16770155,true,$f(0.3400000035762787+$f(0.36000001430511475*LivingExhibits.cos(q))),$f(1.4199999570846558+$f(0.25999999046325684*LivingExhibits.sin(q))),0.05000000074505806,0.017999999225139618);
}
}
bird_Bo_F_F_F$LivingExhibits(begun,a,b,t){
let beat=(t*((begun?4.2:1.6)));
let down=LivingExhibits.cos(beat);
let rising=(LivingExhibits.sin(beat)<0);
let angle=$f(0.15000000596046448+$f(0.75*down));
let fold=(rising?$f(1-$f($f(0.41999998688697815*b)*Math.abs(LivingExhibits.sin(beat)))):1);
let y=$f(0.8600000143051147+$f($f(0.05000000074505806*a)*LivingExhibits.sin(beat)));
StoryStage.compose(this._body$LivingExhibits,this._w$LivingExhibits.space(),0,y,0,$f((-0.75)+$f(0.05000000074505806*LivingExhibits.sin((t*0.6)))),0.05000000074505806,0,1.350000023841858);
this._w$LivingExhibits.put_I_AF_F_F_F_F_F_F_F(101,this._body$LivingExhibits,0,0,0,0,0,0,1);
for(let s=-1;(s<=1);(s=$int(s+2))){
let m=this._w$LivingExhibits.put_I_AF_F_F_F_F_F_F_F(102,this._body$LivingExhibits,$f(s*0.07000000029802322),0.05999999865889549,0.05999999865889549,((s<0)?$f(3.141592653589793):0),0,$f(angle+((rising?$f(0.25*b):0))),1);
PlayWorld.stretch(m,fold,1,((s<0)?-1:1));
}
if(begun)for(let s=-1;(s<=1);(s=$int(s+2))){
let pull=(rising?0:Math.abs(LivingExhibits.sin(beat)));
let m=this._w$LivingExhibits.put_I_AF_F_F_F_F_F_F_F(0,this._body$LivingExhibits,$f(s*0.052000001072883606),(-0.04500000178813934),0.15000000596046448,0,0,0,1);
PlayWorld.stretch(m,$f(0.05000000074505806+$f(0.012000000104308128*pull)),0.06199999898672104,$f(0.0949999988079071-$f(0.019999999552965164*pull)));
this._w$LivingExhibits.paint(Mesh.mix_I_I_F(15241342,16730682,$f(pull*($f(1-$f(0.6000000238418579*a))))),false);
}
if(((a>0.05000000074505806)&&!rising))for(let i=0;(i<6);i++){
let q=$f(($f($f(t*1.600000023841858)+$f(i*0.16699999570846558)))%1);
let x=$f(((((i%2)===0)?1:-1))*($f(0.3400000035762787+$f(0.09000000357627869*((i/2|0))))));
this._w$LivingExhibits.bar_I_Bo_F_F_F_F_F_F_F(9428223,true,$f(x+$f(0.14000000059604645*q)),$f(0.7200000286102295-$f(0.41999998688697815*q)),$f(0.2199999988079071-$f(0.10000000149011612*q)),$f(x+$f(0.17000000178813934*q)),$f(0.6200000047683716-$f(0.41999998688697815*q)),$f(0.2199999988079071-$f(0.11999999731779099*q)),$f($f(0.014000000432133675*a)*LivingExhibits.sin($f(q*3.140000104904175))));
}
if((a>0.30000001192092896)){
let s=$f(a*($f(0.8999999761581421+$f(0.10000000149011612*LivingExhibits.sin($f(t*4))))));
this._w$LivingExhibits.bar_I_Bo_F_F_F_F_F_F_F(16765503,true,(-0.30000001192092896),1.1799999475479126,0.10000000149011612,(-0.4399999976158142),$f($f(1.399999976158142*s)+0.019999999552965164),0.14000000059604645,0.02199999988079071);
this._w$LivingExhibits.part(53,16765503,true,(-0.4399999976158142),$f(1.399999976158142*s),0.14000000059604645,0,0,0.5,$f(0.054999999701976776*s),$f(0.11999999731779099*s),$f(0.054999999701976776*s));
}
}
fish_Bo_F_F_F$LivingExhibits(begun,a,b,t){
let y=$f(0.800000011920929+$f(0.019999999552965164*LivingExhibits.sin((t*1.3))));
let gulp=(begun?$f(0.5+$f(0.5*LivingExhibits.sin((t*2.4)))):0.15000000596046448);
this._w$LivingExhibits.part(0,16751932,false,0.10000000149011612,y,0,0,0,0,0.5199999809265137,0.28999999165534973,0.17000000178813934);
this._w$LivingExhibits.part(0,16760938,false,0.07999999821186066,$f(y-0.07999999821186066),0.029999999329447746,0,0,0,0.4399999976158142,0.20000000298023224,0.1550000011920929);
let wag=$f(0.3499999940395355*LivingExhibits.sin((t*2.6)));
for(let s=-1;(s<=1);(s=$int(s+2)))this._w$LivingExhibits.part(55,16742958,false,0.5799999833106995,y,0,wag,1.5707999467849731,$f(s*0.550000011920929),0.3400000035762787,0.5,0.3400000035762787);
this._w$LivingExhibits.part(55,16742958,false,(-0.11999999731779099),$f(y+0.23999999463558197),0,0,1.5707999467849731,0.3499999940395355,0.46000000834465027,0.6000000238418579,0.4000000059604645);
this._w$LivingExhibits.part(0,16776694,false,(-0.27000001072883606),$f(y+0.09000000357627869),0.125,0,0,0,0.054999999701976776,0.05999999865889549,0.029999999329447746);
this._w$LivingExhibits.part(0,1845816,false,(-0.2849999964237213),$f(y+0.09000000357627869),0.14800000190734863,0,0,0,0.02800000086426735,0.03400000184774399,0.017999999225139618);
this._w$LivingExhibits.part(0,7023146,false,(-0.4050000011920929),$f(y-0.05000000074505806),0.019999999552965164,0,0,0,0.03500000014901161,$f(0.02199999988079071+$f(0.04500000178813934*gulp)),0.05999999865889549);
this._w$LivingExhibits.part(0,8007477,false,(-0.11999999731779099),$f(y-0.019999999552965164),0.11500000208616257,0,0,0,0.10499999672174454,0.15000000596046448,0.05000000074505806);
for(let i=0;(i<4);i++)this._w$LivingExhibits.part(0,15222607,((i===($int(($f(t*4)))%4))&&(a>0.30000001192092896)),$f((-0.1850000023841858)+$f(i*0.041999999433755875)),$f(y-0.019999999552965164),0.15800000727176666,0,0,0.10000000149011612,0.013000000268220901,$f(0.11500000208616257-$f(0.012000000104308128*Math.abs($f(i-1.5)))),0.017999999225139618);
let flap=$f($f(0.75*b)*($f(0.5+$f(0.5*LivingExhibits.sin(((t*2.4)+2))))));
this._w$LivingExhibits.part(0,16747056,false,$f(0.019999999552965164+$f(0.029999999329447746*flap)),$f(y-0.019999999552965164),$f(0.14000000059604645+$f(0.05999999865889549*flap)),$f(0.5*flap),0,0,0.04500000178813934,0.1550000011920929,0.02199999988079071);
let far=(!begun?0:$f($f(0.36000001430511475+$f(0.30000001192092896*a))+$f(0.3400000035762787*b)));
for(let i=0;(i<16);i++){
let q=$f(($f($f(t*0.2199999988079071)+$f(i/16)))%1);
if((q>far))continue;
let x=$f((-1.0199999809265137)+$f(1.5499999523162842*q));
let z=((q<0.36000001430511475)?0.05000000074505806:((q<0.6200000047683716)?0.20000000298023224:$f(0.20000000298023224+$f(0.3199999928474426*($f(q-0.6200000047683716))))));
let lift=((q<0.36000001430511475)?(-0.05000000074505806):$f((-0.029999999329447746)+$f(0.029999999329447746*LivingExhibits.sin(Math.imul(i,2)))));
this._w$LivingExhibits.ball_I_Bo_F_F_F_F(5748718,true,x,$f($f(y+lift)+$f($f($f(0.029999999329447746*LivingExhibits.sin((i*1.9)))*Math.abs($f(q-0.36000001430511475)))*3)),z,0.024000000208616257);
if(((((a>0.20000000298023224)&&((i%2)===0))&&(q>0.4000000059604645))&&(q<0.6200000047683716)))this._w$LivingExhibits.ball_I_Bo_F_F_F_F(16765503,true,$f(x+0.05000000074505806),$f($f(y+0.019999999552965164)-$f(0.25*($f(q-0.4000000059604645)))),$f(z+0.029999999329447746),$f(0.017999999225139618*a));
}
if((a>0.20000000298023224)){
this._w$LivingExhibits.bar_I_Bo_F_F_F_F_F_F_F(14699087,false,(-0.05999999865889549),$f(y+0.05000000074505806),0.16500000655651093,0.4000000059604645,$f(y+0.05000000074505806),0.10000000149011612,$f(0.01600000075995922*a));
for(let i=0;(i<4);i++){
let q=$f(($f($f(t*0.5)+$f(i*0.25)))%1);
this._w$LivingExhibits.ball_I_Bo_F_F_F_F(16765503,true,$f((-0.05999999865889549)+$f(0.4399999976158142*q)),$f(y+0.05000000074505806),$f(0.1850000023841858-$f(0.05999999865889549*q)),$f(0.01600000075995922*a));
}
}
}
bat$LivingExhibits(begun,a,b,t){
this._w$LivingExhibits.block_I_F_F_F_F_F_F(2305112,0,0.8399999737739563,(-0.30000001192092896),1.6200000047683716,1.340000033378601,0.03999999910593033);
for(let i=0;(i<14);i++)this._w$LivingExhibits.ball_I_Bo_F_F_F_F(16773800,true,$f((-0.7400000095367432)+$f(((Math.imul(i,37)%100))*0.014800000004470348)),$f(0.30000001192092896+$f(((Math.imul(i,53)%100))*0.011500000022351742)),(-0.2750000059604645),$f(0.009999999776482582+$f(0.004000000189989805*LivingExhibits.sin($f($f(t*2)+i)))));
this._w$LivingExhibits.part(0,16052178,true,0.550000011920929,1.3200000524520874,(-0.27000001072883606),0,0,0,0.10000000149011612,0.10000000149011612,0.019999999552965164);
let bx=$f((-0.46000000834465027)+$f(0.800000011920929*b));
let by=$f($f($f(1.0399999618530273-$f(0.30000001192092896*LivingExhibits.sin($f(b*3.140000104904175))))-$f(0.05999999865889549*b))+$f(0.029999999329447746*LivingExhibits.sin($f(t*3))));
let mx=$f(0.46000000834465027+$f(0.029999999329447746*LivingExhibits.sin((t*2.3))));
let my=$f(0.9800000190734863+$f(0.05000000074505806*LivingExhibits.sin((t*3.1))));
StoryStage.compose(this._body$LivingExhibits,this._w$LivingExhibits.space(),bx,by,0.10000000149011612,0.20000000298023224,0.8500000238418579,$f((-0.3499999940395355)*LivingExhibits.sin($f(b*6.28000020980835))),1.0499999523162842);
this._w$LivingExhibits.put_I_AF_F_F_F_F_F_F_F(103,this._body$LivingExhibits,0,0,0,0,0,0,1);
let flap=$f(0.550000011920929*LivingExhibits.sin($f(t*($f(9+$f(5*b))))));
this._w$LivingExhibits.put_I_AF_F_F_F_F_F_F_F(104,this._body$LivingExhibits,0,0.029999999329447746,0.05000000074505806,0,flap,0,1);
let m=this._w$LivingExhibits.put_I_AF_F_F_F_F_F_F_F(104,this._body$LivingExhibits,0,0.029999999329447746,(-0.05000000074505806),0,(-flap),0,1);
PlayWorld.stretch(m,1,1,-1);
let moth=$f(1-PlayWorld.ease($f(($f(b-0.8199999928474426))*8)));
if((moth>0.019999999552965164)){
this._w$LivingExhibits.part(0,15325368,false,mx,my,0.03999999910593033,0,0,0,$f(0.05000000074505806*moth),$f(0.02800000086426735*moth),$f(0.02800000086426735*moth));
for(let s=-1;(s<=1);(s=$int(s+2)))this._w$LivingExhibits.part(55,16181968,false,mx,$f(my+0.009999999776482582),0.03999999910593033,$f(s*1.5700000524520874),0,$f(0.5+$f(0.6000000238418579*LivingExhibits.sin($f(t*22)))),$f(0.17000000178813934*moth),0.20000000298023224,$f(0.25999999046325684*moth));
}
if((!begun||(b>0.699999988079071)))return;
for(let i=0;(i<4);i++){
let q=$f(($f($f(t*0.699999988079071)+$f(i*0.25)))%1);
let r=$f(0.05000000074505806+$f(0.12999999523162842*q));
this._w$LivingExhibits.part(5,8381439,true,$f($f(bx+0.30000001192092896)+$f(0.47999998927116394*q)),$f(by-$f(0.029999999329447746*q)),0.05999999865889549,0,0,1.5707999467849731,r,0.10000000149011612,r);
}
if((a>0.10000000149011612))for(let i=0;(i<3);i++){
let q=$f(($f($f(t*0.699999988079071)+$f(i*0.33000001311302185)))%1);
let r=$f(($f(0.029999999329447746+$f(0.09000000357627869*q)))*a);
this._w$LivingExhibits.part(5,16755021,true,$f($f(mx-0.10000000149011612)-$f(0.47999998927116394*q)),$f(my+0.1599999964237213),0.11999999731779099,0,0,1.5707999467849731,r,0.10000000149011612,r);
}
}
octopus$LivingExhibits(begun,a,b,t){
let rock=9404521;
this._w$LivingExhibits.part(0,15126426,false,0,0.019999999552965164,0,0,0,0,0.8399999737739563,0.05999999865889549,0.5199999809265137);
for(let i=0;(i<6);i++)this._w$LivingExhibits.part(0,Mesh.mix_I_I_F(rock,7299666,$f(((i%3))*0.4000000059604645)),false,$f((-0.6200000047683716)+$f(i*0.25)),$f(0.10000000149011612+$f(0.05000000074505806*((i%2)))),$f((-0.25999999046325684)+$f(0.05000000074505806*((i%3)))),i,0,0,0.1899999976158142,$f(0.1599999964237213+$f(0.05000000074505806*((i%2)))),0.1599999964237213);
for(let i=0;(i<5);i++)this._w$LivingExhibits.bar_I_Bo_F_F_F_F_F_F_F(5212762,false,$f((-0.699999988079071)+$f(i*0.3400000035762787)),0.05999999865889549,(-0.30000001192092896),$f($f((-0.699999988079071)+$f(i*0.3400000035762787))+$f(0.05999999865889549*LivingExhibits.sin(((t*1.2)+i)))),$f(0.46000000834465027+$f(0.07999999821186066*((i%2)))),(-0.2800000011920929),0.014000000432133675);
let skin=Mesh.mix_I_I_F(16095864,rock,$f(b*0.949999988079071));
let spot=Mesh.mix_I_I_F(11027503,6181698,b);
let puff=$f(1+$f(0.029999999329447746*LivingExhibits.sin((t*1.8))));
this._w$LivingExhibits.part(105,skin,false,0,0.07999999821186066,0.05999999865889549,0,0,0,1.2999999523162842,$f(1.2999999523162842*puff),1.2999999523162842);
this._w$LivingExhibits.part(106,16777215,false,0,0.07999999821186066,0.05999999865889549,0,0,0,1.2999999523162842,$f(1.2999999523162842*puff),1.2999999523162842);
let wide=(begun?$f(0.014999999664723873+$f(0.029999999329447746*a)):0.00800000037997961);
for(let i=0;(i<26);i++){
let u=(((-1.25)+(((i%7))*0.42))+((((i/7|0)%2))*0.2));
let v=(0.02+(((i/7|0))*0.34));
let r=$f(wide*($f(1+$f(0.18000000715255737*LivingExhibits.sin(((t*2.6)+i))))));
let cx=$f($f(0.24699999392032623*LivingExhibits.sin(u))*LivingExhibits.cos(v));
let cy=$f(0.30000001192092896*LivingExhibits.sin(v));
let cz=$f($f(0.23499999940395355*LivingExhibits.cos(u))*LivingExhibits.cos(v));
this._w$LivingExhibits.part(0,spot,false,cx,$f(0.6000000238418579+$f(cy*puff)),$f(0.03500000014901161+cz),$f(u),$f((-v)),0,r,r,0.009999999776482582);
}
if(((a>0.10000000149011612)&&(b<0.5)))for(let i=0;(i<4);i++){
let q=((i*1.5708)+0.785);
let r=$f(0.10000000149011612+$f(0.05000000074505806*a));
this._w$LivingExhibits.bar_I_Bo_F_F_F_F_F_F_F(16767426,true,$f(0.46000000834465027+$f(0.04500000178813934*LivingExhibits.cos(q))),$f(1.100000023841858+$f(0.04500000178813934*LivingExhibits.sin(q))),0.20000000298023224,$f(0.46000000834465027+$f(r*LivingExhibits.cos(q))),$f(1.100000023841858+$f(r*LivingExhibits.sin(q))),0.20000000298023224,$f(0.009999999776482582*a));
}
if(((a>0.10000000149011612)&&(b<0.5)))this._w$LivingExhibits.part(0,spot,false,0.46000000834465027,1.100000023841858,0.20000000298023224,0,0,0,$f(($f(0.04500000178813934+$f(0.054999999701976776*a)))*($f(1-b))),$f(($f(0.04500000178813934+$f(0.054999999701976776*a)))*($f(1-b))),0.019999999552965164);
}
spider$LivingExhibits(begun,since,a,b,t){
for(let s=-1;(s<=1);(s=$int(s+2))){
this._w$LivingExhibits.bar_I_Bo_F_F_F_F_F_F_F(9067066,false,$f(s*0.699999988079071),0,(-0.019999999552965164),$f(s*0.6200000047683716),1.4600000381469727,0,0.03999999910593033);
this._w$LivingExhibits.bar_I_Bo_F_F_F_F_F_F_F(9067066,false,$f(s*0.6499999761581421),1.0199999809265137,0,$f(s*0.8600000143051147),1.2999999523162842,0,0.024000000208616257);
this._w$LivingExhibits.part(55,6865498,false,$f(s*0.8600000143051147),1.2999999523162842,0,((s<0)?3.140000104904175:0),0.30000001192092896,0.30000001192092896,0.23999999463558197,0.30000001192092896,0.23999999463558197);
this._w$LivingExhibits.part(55,5746776,false,$f(s*0.6600000262260437),0.5,0,((s<0)?3.140000104904175:0),0.30000001192092896,0.20000000298023224,0.2199999988079071,0.30000001192092896,0.2199999988079071);
}
let reach=(begun?Math.max(a,PlayWorld.ease($f(since*0.44999998807907104))):0);
let x=0;
let y=0.8199999928474426;
let sx=(-0.6299999952316284);
let sy=1.2999999523162842;
if(begun){
let u=$f((-0.6299999952316284)+$f(1.2599999904632568*reach));
let v=$f(1.2999999523162842+$f($f(0.10000000149011612*($f(1-reach)))*LivingExhibits.sin($f(t*3))));
this._w$LivingExhibits.bar_I_Bo_F_F_F_F_F_F_F(16054527,true,(-0.6299999952316284),1.2999999523162842,0,u,v,0,0.006000000052154064);
(sx=u);
(sy=v);
if((reach<1))for(let i=0;(i<4);i++){
let q=$f(($f($f(t*0.6000000238418579)+$f(i*0.25)))%1);
this._w$LivingExhibits.bar_I_Bo_F_F_F_F_F_F_F(13889531,true,$f((-0.6000000238418579)+$f(1.100000023841858*q)),$f(1.1200000047683716-$f(0.12999999523162842*i)),0.10000000149011612,$f((-0.46000000834465027)+$f(1.100000023841858*q)),$f(1.1200000047683716-$f(0.12999999523162842*i)),0.10000000149011612,$f(0.007000000216066837*LivingExhibits.sin($f(q*3.140000104904175))));
}
}
let spokes=$f(a*10);
for(let i=0;((i<10)&&(a>0));i++){
let g=Math.max(0,Math.min(1,$f(spokes-i)));
let q=(((Math.imul(i,2)*3.141592653589793)/10)+0.31);
if((g>0)){
this._w$LivingExhibits.bar_I_Bo_F_F_F_F_F_F_F(16054527,true,x,y,0,$f(x+$f($f(0.5199999809265137*g)*LivingExhibits.cos(q))),$f(y+$f($f(0.46000000834465027*g)*LivingExhibits.sin(q))),0,0.005499999970197678);
if(((b<=0)&&(g<1))){
(sx=$f(x+$f($f(0.5199999809265137*g)*LivingExhibits.cos(q))));
(sy=$f(y+$f($f(0.46000000834465027*g)*LivingExhibits.sin(q))));
}
}
if((spokes>(i+1|0))){
let n=(q+((2*3.141592653589793)/10));
this._w$LivingExhibits.bar_I_Bo_F_F_F_F_F_F_F(16054527,true,$f(x+$f(0.5*LivingExhibits.cos(q))),$f(y+$f(0.4399999976158142*LivingExhibits.sin(q))),0,$f(x+$f(0.5*LivingExhibits.cos(n))),$f(y+$f(0.4399999976158142*LivingExhibits.sin(n))),0,0.005499999970197678);
}
}
if(((a>=1)&&(b<=0))){
(sx=x);
(sy=y);
}
let laid=Math.floor($f($f(b*10)*5)+.5);
for(let i=0;(i<laid);i++){
let q=(((Math.imul(i,2)*3.141592653589793)/10)+0.31);
let n=(q+((2*3.141592653589793)/10));
let r=$f(0.8999999761581421-$f($f(0.7599999904632568*i)/(Math.imul(10,5))));
let o=$f(0.8999999761581421-$f($f(0.7599999904632568*((i+1|0)))/(Math.imul(10,5))));
this._w$LivingExhibits.bar_I_Bo_F_F_F_F_F_F_F(16774084,true,$f(x+$f($f(0.5*r)*LivingExhibits.cos(q))),$f(y+$f($f(0.4399999976158142*r)*LivingExhibits.sin(q))),0.004000000189989805,$f(x+$f($f(0.5*o)*LivingExhibits.cos(n))),$f(y+$f($f(0.4399999976158142*o)*LivingExhibits.sin(n))),0.004000000189989805,0.006000000052154064);
(sx=$f(x+$f($f(0.5*o)*LivingExhibits.cos(n))));
(sy=$f(y+$f($f(0.4399999976158142*o)*LivingExhibits.sin(n))));
}
this._w$LivingExhibits.part(107,16777215,false,sx,sy,0.029999999329447746,0,0,$f(0.25*LivingExhibits.sin($f(t*2))),1.350000023841858,1.350000023841858,1.350000023841858);
if((b>0.8999999761581421)){
let s=$f(($f(b-0.8999999761581421))*10);
let shake=$f(0.012000000104308128*LivingExhibits.sin($f(t*38)));
this._w$LivingExhibits.part(0,3885658,false,$f(0.25999999046325684+shake),0.9800000190734863,0.029999999329447746,0,0,0.5,$f(0.03999999910593033*s),$f(0.026000000536441803*s),$f(0.026000000536441803*s));
for(let k=-1;(k<=1);(k=$int(k+2)))this._w$LivingExhibits.part(0,15004923,true,$f(0.25+shake),$f(0.9950000047683716+$f(k*0.029999999329447746)),0.04500000178813934,0,0,$f(k*($f(0.699999988079071+$f(0.4000000059604645*LivingExhibits.sin($f(t*50)))))),$f(0.035999998450279236*s),$f(0.013000000268220901*s),0.006000000052154064);
}
}
frog_Bo_F_F_F_F$LivingExhibits(begun,since,a,b,t){
this._w$LivingExhibits.part(88,16777215,false,0,0.029999999329447746,0,0,0,0,1.0199999809265137,1.2999999523162842,0.8999999761581421);
this._w$LivingExhibits.part(0,9146264,false,0.4000000059604645,0.12999999523162842,0.10000000149011612,0.30000001192092896,0,0,0.25,0.12999999523162842,0.20000000298023224);
let hatch=(begun?$f(1-$f(PlayWorld.ease($f(since*0.699999988079071))*(((a>0)?1:0.550000011920929)))):1);
if((a<0.8999999761581421))for(let i=0;(i<7);i++){
let ex=$f((-0.46000000834465027)+$f(0.10000000149011612*((i%4))));
let ey=$f(0.12999999523162842+$f(0.07000000029802322*((i/4|0))));
let ez=$f(0.2199999988079071-$f(0.07000000029802322*((i%3))));
let s=((i===0)?hatch:1);
this._w$LivingExhibits.part(0,14283758,true,ex,ey,ez,0,0,0,$f($f(0.054999999701976776*s)*($f(1-a))),$f($f(0.052000001072883606*s)*($f(1-a))),$f($f(0.05000000074505806*s)*($f(1-a))));
this._w$LivingExhibits.ball_I_Bo_F_F_F_F(3815980,false,ex,ey,$f(ez+0.04500000178813934),$f($f(0.020999999716877937*s)*($f(1-a))));
}
let grow=(begun?$f(0.6200000047683716+$f(0.3799999952316284*a)):0.0010000000474974513);
let land=PlayWorld.ease($f($f(b*1.399999976158142)-0.4000000059604645));
let round=((t*0.7)*($f(1-land)));
let px=$f($f(($f(1-land))*($f((-0.019999999552965164)+$f(0.30000001192092896*LivingExhibits.cos(round)))))+$f(land*0.4000000059604645));
let pz=$f($f(($f(1-land))*($f(0.14000000059604645+$f(0.1599999964237213*LivingExhibits.sin(round)))))+$f(land*0.11999999731779099));
let py=$f($f(0.20000000298023224+$f(0.05999999865889549*land))+$f($f(0.30000001192092896*LivingExhibits.sin($f(land*3.140000104904175)))*(((land<1)?1:0))));
let turn=$f((((($f(1-land))*((-round)))+$f(land*(-0.25)))));
if(!begun)return;
StoryStage.compose(this._body$LivingExhibits,this._w$LivingExhibits.space(),px,$f(py+0.05000000074505806),pz,turn,$f((-0.25)*land),0,$f(1.5499999523162842*grow));
let skin=Mesh.mix_I_I_F(6117946,6469707,Math.min(1,$f($f(a*0.5)+$f(b*0.6000000238418579))));
this._w$LivingExhibits.on(this._body$LivingExhibits,0,skin,0,0,0,0,0,0,$f(0.11500000208616257+$f(0.02500000037252903*b)),$f(0.08500000089406967+$f(0.019999999552965164*b)),$f(0.15000000596046448+$f(0.009999999776482582*b)));
this._w$LivingExhibits.on(this._body$LivingExhibits,0,Mesh.mix_I_I_F(11051898,15398600,b),0,(-0.029999999329447746),0.03500000014901161,0,0,0,$f(0.10000000149011612+$f(0.019999999552965164*b)),$f(0.05999999865889549+$f(0.019999999552965164*b)),0.11999999731779099);
this._w$LivingExhibits.on(this._body$LivingExhibits,108,16777215,0,$f(0.054999999701976776+$f(0.029999999329447746*b)),0.07500000298023224,0,0,0,$f(0.7200000286102295+$f(0.2800000011920929*b)),$f(0.7200000286102295+$f(0.2800000011920929*b)),$f(0.7200000286102295+$f(0.2800000011920929*b)));
let tail=$f(1-PlayWorld.ease($f(b*1.149999976158142)));
if((tail>0.019999999552965164))this._w$LivingExhibits.on(this._body$LivingExhibits,111,skin,0,0,(-0.10000000149011612),$f(0.550000011920929*LivingExhibits.sin($f(t*8))),0,0,1,tail,$f(1.25*tail));
if((a<0.5))for(let s=-1;(s<=1);(s=$int(s+2)))for(let i=0;(i<3);i++)this._w$LivingExhibits.limb(this._body$LivingExhibits,15233387,$f(s*0.09000000357627869),0.009999999776482582,$f(0.05999999865889549-$f(i*0.019999999552965164)),$f(s*($f(0.17000000178813934-$f(0.009999999776482582*i)))),$f(0.02500000037252903+$f(0.019999999552965164*LivingExhibits.sin($f($f(t*4)+i)))),$f(0.05000000074505806-$f(i*0.03500000014901161)),$f(0.00800000037997961*($f(1-$f(2*a)))));
let back=Math.min(1,$f(a*2));
let front=Math.max(0,$f($f(a*2)-1));
for(let s=-1;(s<=1);(s=$int(s+2))){
if((back>0.019999999552965164)){
let kx=$f(s*($f(0.10000000149011612+$f(0.10000000149011612*back))));
let kz=$f((-0.10000000149011612)+$f(0.11999999731779099*b));
let fx=$f(s*($f(0.12999999523162842+$f(0.10000000149011612*back))));
let fz=$f($f((-0.10000000149011612)-$f($f(0.1599999964237213*back)*($f(1-b))))+$f(0.10000000149011612*b));
this._w$LivingExhibits.limb(this._body$LivingExhibits,skin,$f(s*0.07000000029802322),(-0.009999999776482582),(-0.07999999821186066),kx,$f(0.019999999552965164+$f(0.029999999329447746*b)),kz,$f(0.03400000184774399*back));
this._w$LivingExhibits.limb(this._body$LivingExhibits,skin,kx,$f(0.019999999552965164+$f(0.029999999329447746*b)),kz,fx,(-0.07000000029802322),fz,$f(0.024000000208616257*back));
this._w$LivingExhibits.on(this._body$LivingExhibits,0,skin,$f(fx+$f(s*0.019999999552965164)),(-0.07500000298023224),$f(fz+0.029999999329447746),$f(s*0.4000000059604645),0,0,$f(0.05000000074505806*back),$f(0.012000000104308128*back),$f($f(0.029999999329447746*back)+$f(0.019999999552965164*b)));
}
if((front>0.019999999552965164)){
this._w$LivingExhibits.limb(this._body$LivingExhibits,skin,$f(s*0.09000000357627869),(-0.009999999776482582),0.09000000357627869,$f(s*($f(0.09000000357627869+$f(0.05999999865889549*front)))),(-0.07000000029802322),0.14000000059604645,$f(0.02199999988079071*front));
this._w$LivingExhibits.on(this._body$LivingExhibits,0,skin,$f(s*($f(0.10000000149011612+$f(0.05999999865889549*front)))),(-0.07500000298023224),0.1599999964237213,0,0,0,$f(0.03200000151991844*front),$f(0.010999999940395355*front),$f(0.026000000536441803*front));
}
}
if((land>=1)){
let q=$f(0.5+$f(0.5*LivingExhibits.sin($f(t*3))));
this._w$LivingExhibits.on(this._body$LivingExhibits,0,15989720,0,(-0.04500000178813934),0.125,0,0,0,$f(0.054999999701976776+$f(0.02500000037252903*q)),$f(0.03500000014901161+$f(0.019999999552965164*q)),$f(0.03500000014901161+$f(0.029999999329447746*q)));
}
}
static sin(a){
return $f(Math.sin(a));
}
static cos(a){
return $f(Math.cos(a));
}
}
$lazy(LivingExhibits,[],()=>{});
class WonderModels {
constructor(){}
$fields$WonderModels(){}
$init$WonderModels(){this.$fields$WonderModels();
return this;}
static build_Mesh_I(m,id){
let white=16777215;
let ink=1845816;
switch((id-51|0)){
case 0:m.lathe(0,0,0,14,white,Float32Array.of(0,0,1,0,1,1,0,1));
break;
case 1:m.box_F_F_F_F_F_F_I(0,0,0,1,1,1,white);
break;
case 2:m.lathe(0,0,0,14,white,Float32Array.of(0,0,1,0,0,1));
break;
case 3:m.lathe(0,0,0,26,15326400,Float32Array.of(1,0,0.9300000071525574,0.05999999865889549,0.8600000143051147,0.10000000149011612,0.8399999737739563,0.4399999976158142,0.9200000166893005,0.5,0.9200000166893005,0.550000011920929,0,0.550000011920929));
m.lathe(0,0,0,26,7324340,Float32Array.of(0.9350000023841858,0.4699999988079071,0.9350000023841858,0.5199999809265137));
break;
case 4:m.orb(0.5,0,0,0.5,0.04500000178813934,0.23000000417232513,12,6,white);
m.rod_F_F_F_F_F_F_F_F_I(0,0.019999999552965164,0,0.949999988079071,0.05000000074505806,0,0.017999999225139618,0.006000000052154064,15267272);
break;
case 5:WonderModels.wing_Mesh(m);
break;
case 6:WonderModels.hen(m);
break;
case 7:for(let i=0;(i<12);i++){
let a=((3.141592653589793*i)/6);
let b=((3.141592653589793*((i+1|0)))/6);
let c=(((a+b))/2);
let r=Float32Array.of(0.019999999552965164,0.6200000047683716,0.8999999761581421);
let y=Float32Array.of((-1.149999976158142),(-0.8500000238418579),(-0.41999998688697815));
for(let k=0;(k<2);k++){
m.tri_F_F_F_F_F_F_F_F_F_I($f(WonderModels.cos(a)*r[k]),y[k],$f(WonderModels.sin(a)*r[k]),$f(WonderModels.cos(a)*r[(k+1|0)]),y[(k+1|0)],$f(WonderModels.sin(a)*r[(k+1|0)]),$f(WonderModels.cos(b)*r[(k+1|0)]),y[(k+1|0)],$f(WonderModels.sin(b)*r[(k+1|0)]),white);
m.tri_F_F_F_F_F_F_F_F_F_I($f(WonderModels.cos(a)*r[k]),y[k],$f(WonderModels.sin(a)*r[k]),$f(WonderModels.cos(b)*r[(k+1|0)]),y[(k+1|0)],$f(WonderModels.sin(b)*r[(k+1|0)]),$f(WonderModels.cos(b)*r[k]),y[k],$f(WonderModels.sin(b)*r[k]),white);
}
m.tri_F_F_F_F_F_F_F_F_F_I($f(WonderModels.cos(a)*0.8999999761581421),(-0.41999998688697815),$f(WonderModels.sin(a)*0.8999999761581421),$f(WonderModels.cos(c)*0.9800000190734863),0.10000000149011612,$f(WonderModels.sin(c)*0.9800000190734863),$f(WonderModels.cos(b)*0.8999999761581421),(-0.41999998688697815),$f(WonderModels.sin(b)*0.8999999761581421),white);
}
break;
case 8:for(let i=0;(i<3);i++)m.torus(0,$f(0.05000000074505806+$f(i*0.054999999701976776)),0,$f(0.30000001192092896+$f(i*0.03500000014901161)),0.054999999701976776,22,7,true,(((i%2)===0)?12159570:13804902));
for(let i=0;(i<14);i++){
let a=(i*0.449);
m.rod_F_F_F_F_F_F_F_F_I($f(WonderModels.cos(a)*0.30000001192092896),0.05999999865889549,$f(WonderModels.sin(a)*0.30000001192092896),$f(WonderModels.cos((a+0.5))*0.41999998688697815),0.20000000298023224,$f(WonderModels.sin((a+0.5))*0.41999998688697815),0.014000000432133675,0.00800000037997961,14925953);
}
m.orb(0,0.05000000074505806,0,0.2800000011920929,0.05000000074505806,0.2800000011920929,14,5,11041349);
break;
case 9:m.tube(7,5020229,Float32Array.of(0,0,0,0.02800000086426735,0.029999999329447746,0.30000001192092896,0,0.02500000037252903,0,0.6200000047683716,0,0.02199999988079071));
m.orb(0.12999999523162842,0.25999999046325684,0,0.12999999523162842,0.029999999329447746,0.05999999865889549,10,5,6534490);
m.orb((-0.11999999731779099),0.3799999952316284,0,0.11999999731779099,0.029999999329447746,0.05999999865889549,10,5,6534490);
m.orb(0,0.6600000262260437,0.05000000074505806,0.10000000149011612,0.10000000149011612,0.054999999701976776,14,7,16763450);
break;
case 10:WonderModels.bee_Mesh(m);
break;
case 11:WonderModels.rabbit(m);
break;
case 12:{
let fox=new Mesh().$init$Mesh();
FieldModels.draw_Mesh_String(fox,"red_fox");
let p=new Float32Array(16);
StoryStage.pose_AF_F_F_F_F_F_F_F(p,0,0,0,0,0,0,0.41999998688697815);
m.add(fox,p);
break;
}
case 13:WonderModels.volcano(m);
break;
case 14:{
let earth=new Mesh().$init$Mesh();
AtlasGlobe.draw_Mesh_String(earth,"spinning");
let lo=9;
let hi=-9;
let wide=0;
for(let i=0;(i<earth._size);(i=$int(i+6))){
(lo=Math.min(lo,earth._data[(i+1|0)]));
(hi=Math.max(hi,earth._data[(i+1|0)]));
(wide=Math.max(wide,Math.abs(earth._data[i])));
}
let r=wide;
let cy=$f(hi-r);
let p=new Float32Array(16);
StoryStage.pose_AF_F_F_F_F_F_F_F(p,0,$f((-cy)/r),0,0,0,0,$f(1/r));
m.add(earth,p);
break;
}
case 15:{
let ball=new Mesh().$init$Mesh();
ball.orb(0,0,0,1.0180000066757202,1.0180000066757202,1.0180000066757202,28,18,1318207);
WonderModels.half(m,ball,false);
let r=new $Random(5);
for(let i=0;(i<26);i++){
let a=(((r.nextDouble()-0.5))*2.4);
let b=(((r.nextDouble()-0.5))*2);
m.ball_F_F_F_F_F_F_I($f($f(WonderModels.cos(a)*WonderModels.cos(b))*1.0199999809265137),$f(WonderModels.sin(b)*1.0199999809265137),$f($f(WonderModels.sin(a)*WonderModels.cos(b))*1.0199999809265137),0.017999999225139618,0.017999999225139618,0.017999999225139618,16769162);
}
break;
}
case 16:{
let light=new Mesh().$init$Mesh();
light.orb(0,0,0,1,1,1,28,18,16446940);
WonderModels.half(m,light,true);
let dark=new Mesh().$init$Mesh();
dark.orb(0,0,0,1,1,1,28,18,3422805);
WonderModels.half(m,dark,false);
break;
}
case 17:WonderModels.gear(m,16,0.41999998688697815,white);
break;
case 18:WonderModels.gear(m,8,0.20999999344348907,white);
break;
case 19:m.tube(12,15087942,Float32Array.of((-0.23999999463558197),(-0.1599999964237213),0,0.08500000089406967,(-0.23999999463558197),0.07999999821186066,0,0.08500000089406967,(-0.17000000178813934),0.25,0,0.08500000089406967,0,0.3199999928474426,0,0.08500000089406967,0.17000000178813934,0.25,0,0.08500000089406967,0.23999999463558197,0.07999999821186066,0,0.08500000089406967,0.23999999463558197,(-0.1599999964237213),0,0.08500000089406967));
for(let s=-1;(s<=1);(s=$int(s+2)))m.rod_F_F_F_F_F_F_F_F_I($f(s*0.23999999463558197),(-0.30000001192092896),0,$f(s*0.23999999463558197),(-0.14000000059604645),0,0.09200000017881393,0.09200000017881393,15265266);
break;
case 20:m.rod_F_F_F_F_F_F_F_F_I(0,0,0,0,0.25999999046325684,0,0.006000000052154064,0.01600000075995922,11450820);
m.rod_F_F_F_F_F_F_F_F_I(0,0.2549999952316284,0,0,0.2750000059604645,0,0.041999999433755875,0.041999999433755875,12963800);
break;
case 21:m.rod_F_F_F_F_F_F_F_F_I((-0.23999999463558197),0,0,0.14000000059604645,0,0,0.12999999523162842,0.12999999523162842,2832970);
m.rod_F_F_F_F_F_F_F_F_I(0.11999999731779099,0,0,0.23999999463558197,0,0,0.13199999928474426,0.13199999928474426,15901500);
m.rod_F_F_F_F_F_F_F_F_I(0.23000000417232513,0,0,0.28999999165534973,0,0,0.04500000178813934,0.04500000178813934,14212836);
m.box_F_F_F_F_F_F_I((-0.05999999865889549),0,0.12800000607967377,0.14000000059604645,0.029999999329447746,0.012000000104308128,white);
m.box_F_F_F_F_F_F_I(0.1850000023841858,0,0.12999999523162842,0.07000000029802322,0.019999999552965164,0.012000000104308128,white);
m.box_F_F_F_F_F_F_I(0.1850000023841858,0,0.12999999523162842,0.019999999552965164,0.07000000029802322,0.012000000104308128,white);
break;
case 22:m.lathe(0,0,0,16,white,Float32Array.of(0.07500000298023224,0.10000000149011612,0.10000000149011612,0.1599999964237213,0.1899999976158142,0.30000001192092896,0.20000000298023224,0.41999998688697815,0.14000000059604645,0.5400000214576721,0,0.5849999785423279));
m.lathe(0,0,0,12,10135476,Float32Array.of(0,0,0.05000000074505806,0,0.07999999821186066,0.029999999329447746,0.07999999821186066,0.12999999523162842));
break;
case 23:m.orb(0,0,0.029999999329447746,0.054999999701976776,0.054999999701976776,0.07000000029802322,12,7,15087942);
for(let i=0;(i<3);i++){
let a=(i*2.0944);
let c=WonderModels.cos(a);
let s=WonderModels.sin(a);
m.tri_F_F_F_F_F_F_F_F_F_I($f($f(c*0.03999999910593033)-$f(s*0.03500000014901161)),$f($f(s*0.03999999910593033)+$f(c*0.03500000014901161)),0.019999999552965164,$f($f(c*0.03999999910593033)+$f(s*0.03500000014901161)),$f($f(s*0.03999999910593033)-$f(c*0.03500000014901161)),0.019999999552965164,$f($f(c*0.25999999046325684)-$f(s*0.07500000298023224)),$f($f(s*0.25999999046325684)+$f(c*0.07500000298023224)),0,white);
m.tri_F_F_F_F_F_F_F_F_F_I($f($f(c*0.03999999910593033)+$f(s*0.03500000014901161)),$f($f(s*0.03999999910593033)-$f(c*0.03500000014901161)),0.019999999552965164,$f(c*0.7799999713897705),$f(s*0.7799999713897705),0.009999999776482582,$f($f(c*0.25999999046325684)-$f(s*0.07500000298023224)),$f($f(s*0.25999999046325684)+$f(c*0.07500000298023224)),0,white);
}
break;
case 24:m.tube(5,14200908,Float32Array.of(0,0,0,0.013000000268220901,0.009999999776482582,0.30000001192092896,0,0.010999999940395355,0.05000000074505806,0.5799999833106995,0,0.008999999612569809));
for(let i=0;(i<5);i++)for(let s=-1;(s<=1);(s=$int(s+2)))m.orb($f($f(0.03500000014901161+$f(i*0.007000000216066837))+$f(s*0.02800000086426735)),$f(0.4399999976158142+$f(i*0.04500000178813934)),0,0.02199999988079071,0.03799999877810478,0.019999999552965164,7,5,(((i%2)===0)?15779678:14856266));
m.orb((-0.05000000074505806),0.2199999988079071,0,0.09000000357627869,0.012000000104308128,0.02199999988079071,7,4,13021258);
break;
case 25:m.orb(0,0.11999999731779099,0,0.30000001192092896,0.14000000059604645,0.17000000178813934,18,10,13601349);
for(let i=-1;(i<=1);i++)m.tube(6,15780234,Float32Array.of($f($f(i*0.14000000059604645)-0.05000000074505806),0.22499999403953552,(-0.07999999821186066),0.01600000075995922,$f(i*0.14000000059604645),0.2619999945163727,0,0.017999999225139618,$f($f(i*0.14000000059604645)+0.05000000074505806),0.22499999403953552,0.07999999821186066,0.01600000075995922));
break;
case 26:WonderModels.cow(m);
break;
case 27:m.lathe(0,0,0,16,white,Float32Array.of(0,0,0.12999999523162842,0,0.14000000059604645,0.03999999910593033,0.14000000059604645,0.30000001192092896,0.054999999701976776,0.41999998688697815,0.05000000074505806,0.5199999809265137,0.06199999898672104,0.5299999713897705,0.06199999898672104,0.5600000023841858,0,0.5600000023841858));
break;
case 28:m.tri_F_F_F_F_F_F_F_F_F_I((-0.25999999046325684),0,(-0.11999999731779099),0.25999999046325684,0,0,(-0.25999999046325684),0,0.1599999964237213,16172101);
m.tri_F_F_F_F_F_F_F_F_F_I((-0.25999999046325684),0.23999999463558197,(-0.11999999731779099),(-0.25999999046325684),0.23999999463558197,0.1599999964237213,0.25999999046325684,0.23999999463558197,0,16766822);
m.tri_F_F_F_F_F_F_F_F_F_I((-0.25999999046325684),0,0.1599999964237213,0.25999999046325684,0,0,0.25999999046325684,0.23999999463558197,0,16764757);
m.tri_F_F_F_F_F_F_F_F_F_I((-0.25999999046325684),0,0.1599999964237213,0.25999999046325684,0.23999999463558197,0,(-0.25999999046325684),0.23999999463558197,0.1599999964237213,16764757);
m.tri_F_F_F_F_F_F_F_F_F_I((-0.25999999046325684),0,(-0.11999999731779099),(-0.25999999046325684),0,0.1599999964237213,(-0.25999999046325684),0.23999999463558197,0.1599999964237213,15776058);
m.tri_F_F_F_F_F_F_F_F_F_I((-0.25999999046325684),0,(-0.11999999731779099),(-0.25999999046325684),0.23999999463558197,0.1599999964237213,(-0.25999999046325684),0.23999999463558197,(-0.11999999731779099),15776058);
m.orb((-0.10000000149011612),0.14000000059604645,0.12800000607967377,0.04500000178813934,0.04500000178813934,0.012000000104308128,10,5,14722348);
m.orb(0.029999999329447746,0.07999999821186066,0.10000000149011612,0.029999999329447746,0.029999999329447746,0.012000000104308128,10,5,14722348);
m.orb((-0.18000000715255737),0.05999999865889549,0.14499999582767487,0.02800000086426735,0.02800000086426735,0.012000000104308128,10,5,14722348);
break;
case 29:m.tube(10,11188164,Float32Array.of((-0.41999998688697815),0,0,0.054999999701976776,(-0.10000000149011612),0,0,0.054999999701976776,0.03999999910593033,(-0.009999999776482582),0,0.054999999701976776,0.11999999731779099,(-0.07999999821186066),0,0.054999999701976776,0.11999999731779099,(-0.18000000715255737),0,0.052000001072883606));
m.rod_F_F_F_F_F_F_F_F_I((-0.10000000149011612),0.03999999910593033,0,(-0.10000000149011612),0.18000000715255737,0,0.02500000037252903,0.02500000037252903,11188164);
m.rod_F_F_F_F_F_F_F_F_I((-0.2199999988079071),0.1899999976158142,0,0.019999999552965164,0.1899999976158142,0,0.029999999329447746,0.029999999329447746,4165372);
break;
case 30:m.rod_F_F_F_F_F_F_F_F_I(0,0,0,0,0.6200000047683716,0,0.04500000178813934,0.03999999910593033,5991292);
m.box_F_F_F_F_F_F_I(0,0.9200000166893005,0,0.25999999046325684,0.6600000262260437,0.18000000715255737,2832970);
for(let i=0;(i<3);i++){
m.orb(0,$f(1.1299999952316284-$f(i*0.20999999344348907)),0.08500000089406967,0.0820000022649765,0.0820000022649765,0.019999999552965164,14,6,1318184);
m.lathe(0,$f(1.2000000476837158-$f(i*0.20999999344348907)),0.10999999940395355,10,2832970,Float32Array.of(0.10000000149011612,0,0.09000000357627869,0.019999999552965164));
}
break;
case 31:m.lathe(0,0,0,18,3843671,Float32Array.of(0.20999999344348907,0,0.27000001072883606,0.47999998927116394));
m.torus(0,0.47999998927116394,0,0.27000001072883606,0.029999999329447746,22,6,true,2918983);
for(let i=0;(i<3);i++){
let a=((i*2.0944)+0.5);
m.rod_F_F_F_F_F_F_F_F_I($f(WonderModels.cos(a)*0.10999999940395355),$f(0.23999999463558197+$f(WonderModels.sin(a)*0.10000000149011612)),0.24500000476837158,$f(WonderModels.cos((a+1.6))*0.10999999940395355),$f(0.23999999463558197+$f(WonderModels.sin((a+1.6))*0.10000000149011612)),0.24500000476837158,0.01600000075995922,0.029999999329447746,white);
}
break;
case 32:m.lathe(0,0,0,20,8228769,Float32Array.of(0,0,0.30000001192092896,0,0.3400000035762787,0.05000000074505806,0.3400000035762787,0.25999999046325684));
m.torus(0,0.25999999046325684,0,0.3400000035762787,0.02500000037252903,24,6,true,11122886);
m.lathe(0,0.03500000014901161,0,20,5991292,Float32Array.of(0,0,0.3100000023841858,0));
m.rod_F_F_F_F_F_F_F_F_I(0.3400000035762787,0.20999999344348907,0,0.6200000047683716,0.23999999463558197,0,0.029999999329447746,0.02500000037252903,ink);
break;
case 33:m.orb(0,0,0,0.14000000059604645,0.10000000149011612,0.11999999731779099,9,6,9146264);
m.orb(0.05000000074505806,0.029999999329447746,0.029999999329447746,0.09000000357627869,0.07999999821186066,0.07999999821186066,8,5,10330795);
break;
case 34:for(let s=-1;(s<=1);(s=$int(s+2))){
m.tri_F_F_F_F_F_F_F_F_F_I($f(s*0.6200000047683716),0,0.550000011920929,$f(s*0.6200000047683716),0,(-0.550000011920929),0,0.9200000166893005,(-0.550000011920929),((s<0)?16747586:16756838));
m.tri_F_F_F_F_F_F_F_F_F_I($f(s*0.6200000047683716),0,0.550000011920929,0,0.9200000166893005,(-0.550000011920929),0,0.9200000166893005,0.550000011920929,((s<0)?16747586:16756838));
m.tri_F_F_F_F_F_F_F_F_F_I($f(s*0.6200000047683716),0,0.550000011920929,$f(s*0.1599999964237213),0,0.5600000023841858,0,0.9200000166893005,0.550000011920929,16773330);
}
m.tri_F_F_F_F_F_F_F_F_F_I((-0.6200000047683716),0,(-0.550000011920929),0.6200000047683716,0,(-0.550000011920929),0,0.9200000166893005,(-0.550000011920929),15039024);
m.tri_F_F_F_F_F_F_F_F_F_I((-0.1599999964237213),0,0.5400000214576721,0.1599999964237213,0,0.5400000214576721,0,0.9200000166893005,0.5400000214576721,5913386);
m.rod_F_F_F_F_F_F_F_F_I(0,0.9200000166893005,(-0.5799999833106995),0,0.9200000166893005,0.5799999833106995,0.019999999552965164,0.019999999552965164,9067066);
m.tri_F_F_F_F_F_F_F_F_F_I(0,0.9300000071525574,0.5600000023841858,0.2199999988079071,1.059999942779541,0.5600000023841858,0,1.1799999475479126,0.5600000023841858,3065014);
m.rod_F_F_F_F_F_F_F_F_I(0,0.9200000166893005,0.5600000023841858,0,1.190000057220459,0.5600000023841858,0.012000000104308128,0.012000000104308128,9067066);
break;
case 35:m.lathe(0,0,0,24,14147043,Float32Array.of(0.7200000286102295,0,0.7400000095367432,0.2199999988079071,0.6600000262260437,0.23999999463558197,0.6399999856948853,0.14000000059604645,0,0.14000000059604645));
m.lathe(0,0.15000000596046448,0,22,5030886,Float32Array.of(0,0.019999999552965164,0.6399999856948853,0.019999999552965164));
m.lathe(0,0.14000000059604645,0,16,14147043,Float32Array.of(0.11999999731779099,0,0.07999999821186066,0.4000000059604645,0.10000000149011612,0.5,0.3400000035762787,0.5600000023841858,0.36000001430511475,0.6200000047683716,0,0.6000000238418579));
m.lathe(0,0.7599999904632568,0,16,8838896,Float32Array.of(0,0.012000000104308128,0.3100000023841858,0.012000000104308128));
m.lathe(0,0.7400000095367432,0,12,14147043,Float32Array.of(0.05999999865889549,0,0.05000000074505806,0.2199999988079071,0.10000000149011612,0.27000001072883606,0,0.2800000011920929));
break;
case 36:m.rod_F_F_F_F_F_F_F_F_I(0,0,0,0,0.4000000059604645,0,0.09000000357627869,0.07999999821186066,8016438);
for(let i=0;(i<4);i++){
let r=$f(0.5199999809265137-$f(i*0.10499999672174454));
let y=$f(0.25999999046325684+$f(i*0.30000001192092896));
m.lathe(0,y,0,14,3116899,Float32Array.of(r,0,0,0.47999998927116394));
m.lathe(0,$f(y+0.1899999976158142),0,14,16055039,Float32Array.of($f(r*0.6200000047683716),0,0,0.3100000023841858));
}
break;
case 37:m.orb(0,0,0,0.7799999713897705,0.05000000074505806,0.6200000047683716,24,6,15520410);
m.orb(0,0.02199999988079071,0,0.6800000071525574,0.04500000178813934,0.5199999809265137,24,6,5030886);
m.orb(0.30000001192092896,0.06199999898672104,0.11999999731779099,0.10999999940395355,0.012000000104308128,0.09000000357627869,10,4,6274914);
m.orb((-0.3400000035762787),0.06199999898672104,0.18000000715255737,0.09000000357627869,0.012000000104308128,0.07999999821186066,10,4,6274914);
m.orb((-0.3400000035762787),0.08500000089406967,0.18000000715255737,0.03500000014901161,0.029999999329447746,0.03500000014901161,8,5,15888309);
break;
case 38:m.box_F_F_F_F_F_F_I(0,0.36000001430511475,0,0.800000011920929,0.7200000286102295,0.5600000023841858,13226714);
m.box_F_F_F_F_F_F_I(0,0.30000001192092896,0.2849999964237213,0.5799999833106995,0.36000001430511475,0.019999999552965164,3811874);
m.rod_F_F_F_F_F_F_F_F_I((-0.23999999463558197),0.5400000214576721,0.3100000023841858,0.23999999463558197,0.5400000214576721,0.3100000023841858,0.019999999552965164,0.019999999552965164,5991292);
for(let i=0;(i<4);i++)m.orb($f((-0.23999999463558197)+$f(i*0.1599999964237213)),0.6399999856948853,0.2849999964237213,0.02800000086426735,0.02800000086426735,0.019999999552965164,8,5,15087942);
break;
case 39:m.box_F_F_F_F_F_F_I(0,0.17000000178813934,0,0.3400000035762787,0.3400000035762787,0.3400000035762787,12880463);
for(let s=-1;(s<=1);(s=$int(s+2))){
m.box_F_F_F_F_F_F_I($f(s*0.15000000596046448),0.17000000178813934,0.17599999904632568,0.04500000178813934,0.3400000035762787,0.019999999552965164,10052911);
m.box_F_F_F_F_F_F_I(0,$f(0.17000000178813934+$f(s*0.15000000596046448)),0.17599999904632568,0.3400000035762787,0.04500000178813934,0.019999999552965164,10052911);
m.box_F_F_F_F_F_F_I($f(s*0.17599999904632568),0.17000000178813934,0,0.019999999552965164,0.3400000035762787,0.05000000074505806,10052911);
}
break;
case 40:for(let k=0;(k<9);k++){
let a=(k*0.698);
m.orb($f(WonderModels.cos(a)*0.17000000178813934),$f(0.6600000262260437+$f(WonderModels.sin(a)*0.17000000178813934)),0.019999999552965164,0.0949999988079071,0.0949999988079071,0.029999999329447746,10,5,white);
}
break;
default:LivingModels.build_Mesh_I(m,id);
}
}
static cos(a){
return $f(Math.cos(a));
}
static sin(a){
return $f(Math.sin(a));
}
static half(out,ball,left){
for(let t=0;(t<ball._size);(t=$int(t+Math.imul(6,3)))){
let mid=$f(($f($f(ball._data[t]+ball._data[(t+6|0)])+ball._data[(t+Math.imul(2,6)|0)]))/3);
if((((mid<0))!==left))continue;
for(let k=0;(k<3);k++){
let i=(t+Math.imul(k,6)|0);
let c=((((Math.floor($f(ball._data[(i+3|0)]*255)+.5)<<16))|((Math.floor($f(ball._data[(i+4|0)]*255)+.5)<<8)))|Math.floor($f(ball._data[(i+5|0)]*255)+.5));
out.point_F_F_F_I(ball._data[i],ball._data[(i+1|0)],ball._data[(i+2|0)],c);
}
}
}
static wing_Mesh(m){
m.orb(0.17000000178813934,0.12999999523162842,0,0.18000000715255737,0.1599999964237213,0.012000000104308128,14,6,16747586);
m.orb(0.12999999523162842,(-0.10999999940395355),0,0.12999999523162842,0.11999999731779099,0.012000000104308128,12,6,16757575);
m.orb(0.23999999463558197,0.17000000178813934,0.00800000037997961,0.05999999865889549,0.054999999701976776,0.009999999776482582,10,5,16774102);
m.orb(0.1599999964237213,(-0.12999999523162842),0.00800000037997961,0.04500000178813934,0.04500000178813934,0.009999999776482582,10,5,8084694);
m.tube(5,1845816,Float32Array.of(0,0,0,0.012000000104308128,0.11999999731779099,0.23999999463558197,0,0.009999999776482582,0.27000001072883606,0.25999999046325684,0,0.008999999612569809,0.3499999940395355,0.14000000059604645,0,0.008999999612569809,0.25,0,0,0.008999999612569809,0,0,0,0.009999999776482582));
}
static hen(m){
m.orb(0,0.25999999046325684,0,0.23999999463558197,0.20999999344348907,0.30000001192092896,16,10,16774886);
m.tube(10,16774886,Float32Array.of(0,0.3199999928474426,0.17000000178813934,0.12999999523162842,0,0.47999998927116394,0.25,0.0949999988079071,0,0.5600000023841858,0.27000001072883606,0.09000000357627869));
for(let i=-1;(i<=1);i++){
m.orb(0,$f(0.6650000214576721+(((i===0)?0.019999999552965164:0))),$f(0.27000001072883606+$f(i*0.05000000074505806)),0.017999999225139618,0.04500000178813934,0.03200000151991844,8,5,15087942);
m.orb($f(i*0.09000000357627869),0.4000000059604645,(-0.30000001192092896),0.05000000074505806,0.12999999523162842,0.05000000074505806,8,5,15982528);
}
m.orb(0,0.5550000071525574,0.38499999046325684,0.02800000086426735,0.02199999988079071,0.05000000074505806,8,5,16754219);
m.orb(0,0.4950000047683716,0.36000001430511475,0.02199999988079071,0.03999999910593033,0.017999999225139618,8,5,15087942);
for(let s=-1;(s<=1);(s=$int(s+2))){
m.orb($f(s*0.22499999403953552),0.27000001072883606,(-0.019999999552965164),0.03999999910593033,0.11999999731779099,0.18000000715255737,10,6,15982528);
m.orb($f(s*0.07500000298023224),0.5849999785423279,0.32499998807907104,0.017999999225139618,0.02199999988079071,0.014000000432133675,8,5,1845816);
m.rod_F_F_F_F_F_F_F_F_I($f(s*0.07999999821186066),0.07999999821186066,0.019999999552965164,$f(s*0.07999999821186066),0,0.03999999910593033,0.01600000075995922,0.01600000075995922,16754219);
m.orb($f(s*0.07999999821186066),0.012000000104308128,0.07000000029802322,0.04500000178813934,0.012000000104308128,0.05999999865889549,8,4,16754219);
}
}
static bee_Mesh(m){
for(let i=0;(i<5);i++)m.orb(0,0,$f(0.10000000149011612-$f(i*0.054999999701976776)),$f(0.08500000089406967-$f(0.012000000104308128*Math.abs($f(i-1.600000023841858)))),$f(0.08500000089406967-$f(0.012000000104308128*Math.abs($f(i-1.600000023841858)))),0.041999999433755875,12,7,(((i%2)===0)?16763176:2958359));
m.orb(0,0.009999999776482582,0.16500000655651093,0.06199999898672104,0.06199999898672104,0.054999999701976776,12,7,3812634);
m.lathe(0,(-0.0020000000949949026),(-0.17000000178813934),6,2958359,Float32Array.of(0.012000000104308128,0,0,0.029999999329447746));
for(let s=-1;(s<=1);(s=$int(s+2))){
m.orb($f(s*0.03500000014901161),0.029999999329447746,0.20499999821186066,0.02199999988079071,0.026000000536441803,0.01600000075995922,8,5,16776694);
m.orb($f(s*0.03700000047683716),0.029999999329447746,0.21799999475479126,0.010999999940395355,0.014000000432133675,0.008999999612569809,6,4,1845816);
m.tube(4,2958359,Float32Array.of($f(s*0.019999999552965164),0.05999999865889549,0.18000000715255737,0.006000000052154064,$f(s*0.03999999910593033),0.11999999731779099,0.20000000298023224,0.004999999888241291,$f(s*0.054999999701976776),0.12999999523162842,0.23000000417232513,0.007000000216066837));
}
}
static rabbit(m){
let fur=13349786;
m.orb(0,0.20000000298023224,(-0.029999999329447746),0.17000000178813934,0.1899999976158142,0.23000000417232513,16,10,fur);
m.orb(0,0.41999998688697815,0.14000000059604645,0.125,0.11500000208616257,0.12999999523162842,14,9,fur);
m.orb(0,0.20000000298023224,(-0.25999999046325684),0.07000000029802322,0.07000000029802322,0.07000000029802322,10,6,16775922);
for(let s=-1;(s<=1);(s=$int(s+2))){
m.orb($f(s*0.054999999701976776),0.6200000047683716,0.09000000357627869,0.035999998450279236,0.15000000596046448,0.024000000208616257,10,8,fur);
m.orb($f(s*0.054999999701976776),0.6200000047683716,0.1080000028014183,0.019999999552965164,0.11500000208616257,0.012000000104308128,8,6,15967925);
PlayModels.eye_Mesh_F_F_F_F(m,$f(s*0.06800000369548798),0.4449999928474426,0.23499999940395355,0.027000000700354576);
m.orb($f(s*0.10000000149011612),0.03999999910593033,0.11999999731779099,0.05000000074505806,0.03999999910593033,0.10000000149011612,10,6,fur);
m.orb($f(s*0.12999999523162842),0.11999999731779099,(-0.10000000149011612),0.07999999821186066,0.12999999523162842,0.12999999523162842,10,7,12428425);
m.orb($f(s*0.029999999329447746),0.38499999046325684,0.2549999952316284,0.03200000151991844,0.026000000536441803,0.02199999988079071,8,5,16775922);
}
m.orb(0,0.4099999964237213,0.2720000147819519,0.01600000075995922,0.012000000104308128,0.009999999776482582,8,4,14969215);
}
static cow(m){
let hide=16775922;
let patch=4864563;
m.orb(0,0.5199999809265137,(-0.05999999865889549),0.25,0.23000000417232513,0.4000000059604645,18,11,hide);
m.orb(0.1599999964237213,0.6000000238418579,0.05999999865889549,0.11999999731779099,0.11999999731779099,0.14000000059604645,12,7,patch);
m.orb((-0.15000000596046448),0.5799999833106995,(-0.2199999988079071),0.12999999523162842,0.12999999523162842,0.15000000596046448,12,7,patch);
m.orb(0,0.7200000286102295,0.4000000059604645,0.13500000536441803,0.14499999582767487,0.17000000178813934,16,10,hide);
m.orb(0,0.6600000262260437,0.5299999713897705,0.11500000208616257,0.08500000089406967,0.08500000089406967,14,8,15967925);
m.orb(0,0.30000001192092896,(-0.18000000715255737),0.09000000357627869,0.05999999865889549,0.09000000357627869,10,6,15967925);
for(let s=-1;(s<=1);(s=$int(s+2))){
for(let z=-1;(z<=1);(z=$int(z+2))){
m.tube(8,hide,Float32Array.of($f(s*0.14000000059604645),0.41999998688697815,$f((-0.05999999865889549)+$f(z*0.23999999463558197)),0.07500000298023224,$f(s*0.15000000596046448),0.10000000149011612,$f((-0.05999999865889549)+$f(z*0.23999999463558197)),0.054999999701976776));
m.rod_F_F_F_F_F_F_F_F_I($f(s*0.15000000596046448),0,$f((-0.05999999865889549)+$f(z*0.23999999463558197)),$f(s*0.15000000596046448),0.07500000298023224,$f((-0.05999999865889549)+$f(z*0.23999999463558197)),0.06199999898672104,0.0560000017285347,patch);
}
m.orb($f(s*0.1899999976158142),0.7900000214576721,0.36000001430511475,0.08500000089406967,0.03500000014901161,0.04500000178813934,10,6,patch);
m.tube(6,15259824,Float32Array.of($f(s*0.07999999821186066),0.8500000238418579,0.36000001430511475,0.02199999988079071,$f(s*0.12999999523162842),0.9399999976158142,0.3799999952316284,0.009999999776482582));
PlayModels.eye_Mesh_F_F_F_F(m,$f(s*0.07199999690055847),0.7649999856948853,0.5350000262260437,0.02800000086426735);
m.orb($f(s*0.04500000178813934),0.6650000214576721,0.6100000143051147,0.01600000075995922,0.012000000104308128,0.009999999776482582,6,4,12085880);
}
m.tube(6,hide,Float32Array.of(0,0.6200000047683716,(-0.4399999976158142),0.02199999988079071,0.05000000074505806,0.41999998688697815,(-0.5400000214576721),0.01600000075995922,0.05000000074505806,0.23999999463558197,(-0.5199999809265137),0.014000000432133675));
m.orb(0.05000000074505806,0.20000000298023224,(-0.5199999809265137),0.029999999329447746,0.05999999865889549,0.029999999329447746,8,5,patch);
}
static volcano(m){
m.lathe(0,0,0,18,8018508,Float32Array.of(0.800000011920929,0,0.6200000047683716,0.1599999964237213,0.4399999976158142,0.46000000834465027,0.30000001192092896,0.7799999713897705,0.23999999463558197,0.8999999761581421));
m.lathe(0,0,0,18,5060656,Float32Array.of(0.23999999463558197,0.8999999761581421,0.17000000178813934,0.8600000143051147,0.11999999731779099,0.699999988079071));
m.tri_F_F_F_F_F_F_F_F_F_I((-0.17000000178813934),0.10000000149011612,0.699999988079071,0.17000000178813934,0.10000000149011612,0.699999988079071,0.08500000089406967,0.8399999737739563,0.2750000059604645,3811362);
m.tri_F_F_F_F_F_F_F_F_F_I((-0.17000000178813934),0.10000000149011612,0.699999988079071,0.08500000089406967,0.8399999737739563,0.2750000059604645,(-0.08500000089406967),0.8399999737739563,0.2750000059604645,3811362);
for(let i=0;(i<9);i++){
let a=((i*0.72)+2);
m.orb($f(WonderModels.cos(a)*0.6200000047683716),0.11999999731779099,$f(WonderModels.sin(a)*0.6200000047683716),0.09000000357627869,0.05999999865889549,0.07999999821186066,8,5,6265682);
}
}
static gear(m,teeth,r,c){
let d=0.07000000029802322;
let inner=$f(r-0.04500000178813934);
let outer=$f(r+0.04500000178813934);
for(let i=0;(i<teeth);i++){
let s=((2*3.141592653589793)/teeth);
let a=(i*s);
let q=Float64Array.of((a-(s*0.5)),(a-(s*0.27)),(a-(s*0.15)),(a+(s*0.15)),(a+(s*0.27)),(a+(s*0.5)));
let rr=Float32Array.of(inner,inner,outer,outer,inner,inner);
for(let k=0;(k<5);k++){
let ax=$f(WonderModels.cos(q[k])*rr[k]);
let ay=$f(WonderModels.sin(q[k])*rr[k]);
let bx=$f(WonderModels.cos(q[(k+1|0)])*rr[(k+1|0)]);
let by=$f(WonderModels.sin(q[(k+1|0)])*rr[(k+1|0)]);
m.tri_F_F_F_F_F_F_F_F_F_I(0,0,d,ax,ay,d,bx,by,d,c);
m.tri_F_F_F_F_F_F_F_F_F_I(0,0,(-d),bx,by,(-d),ax,ay,(-d),c);
m.tri_F_F_F_F_F_F_F_F_F_I(ax,ay,d,ax,ay,(-d),bx,by,(-d),c);
m.tri_F_F_F_F_F_F_F_F_F_I(ax,ay,d,bx,by,(-d),bx,by,d,c);
}
}
m.rod_F_F_F_F_F_F_F_F_I(0,0,$f((-d)-0.019999999552965164),0,0,$f(d+0.029999999329447746),0.05999999865889549,0.05999999865889549,5991292);
m.orb($f(r*0.6200000047683716),0,$f(d+0.004999999888241291),0.03500000014901161,0.03500000014901161,0.017999999225139618,10,5,16777215);
}
}
$lazy(WonderModels,[],()=>{});
class AtlasGlobe {
constructor(){}
$fields$AtlasGlobe(){}
$init$AtlasGlobe(){this.$fields$AtlasGlobe();
return this;}
static portalStopIndex(pinIndex){
if(((pinIndex<0)||(pinIndex>=AtlasGlobe._PORTAL_STOPS.length)))return 0;
return AtlasGlobe._PORTAL_STOPS[pinIndex]._photoStopIndex;
}
static nearestPortal(latDeg,lonDeg){
let target=new Float64Array(3);
let pin=new Float64Array(3);
AtlasGlobe.latLonToUnit(latDeg,lonDeg,target);
let best=0;
let bestDot=(-2);
for(let i=0;(i<AtlasGlobe._PORTAL_STOPS.length);i++){
AtlasGlobe.latLonToUnit(AtlasGlobe._PORTAL_STOPS[i]._latDeg,AtlasGlobe._PORTAL_STOPS[i]._lonDeg,pin);
let dot=(((target[0]*pin[0])+(target[1]*pin[1]))+(target[2]*pin[2]));
if((dot>bestDot)){
(bestDot=dot);
(best=i);
}
}
return best;
}
static drawLiving(m,season,phase,spinDeg,showMigrations,showPortals,activePortal){
let s=((season!==null)?season:AtlasGlobe$Season._SPRING);
let t=(Number.isFinite(phase)?($f(phase-$f(Math.floor(phase)))):0);
let lon=(Number.isFinite(spinDeg)?spinDeg:0);
let tiltSign=((s===AtlasGlobe$Season._WINTER)?(-1):((s===AtlasGlobe$Season._SUMMER)?1:0.45));
let tiltRad=((23.440000534057617*tiltSign)/180*Math.PI);
let ct=Math.cos(tiltRad);
let st=Math.sin(tiltRad);
let a=(lon/180*Math.PI);
let sa=Math.sin(a);
let ca=Math.cos(a);
let verts=new Float32Array(Math.imul(4186,3));
for(let idx=0;(idx<Math.imul(4186,3));(idx=$int(idx+3))){
let x=AtlasGlobe._UNIT_GRID[idx];
let y=AtlasGlobe._UNIT_GRID[(idx+1|0)];
let z=AtlasGlobe._UNIT_GRID[(idx+2|0)];
let rx=((ca*x)-(sa*z));
let rz=((sa*x)+(ca*z));
let tx=((ct*rx)-(st*y));
let ty=((st*rx)+(ct*y));
(verts[idx]=$f(1.0499999523162842*$f(tx)));
(verts[(idx+1|0)]=$f(1.100000023841858+$f(1.0499999523162842*$f(ty))));
(verts[(idx+2|0)]=$f(1.0499999523162842*$f(rz)));
}
for(let row=0;(row<45);row++){
let regions=AtlasGlobe._REGIONS[row];
let latDeg=((-88)+(4*row));
for(let col=0;(col<90);col++){
let sw=Math.imul(((Math.imul(row,91)+col|0)),3);
let se=(sw+3|0);
let nw=(sw+Math.imul(91,3)|0);
let ne=(nw+3|0);
let first=$digit(regions.charCodeAt(Math.imul(2,col)),16);
let second=$digit(regions.charCodeAt((Math.imul(2,col)+1|0)),16);
let c1=AtlasGlobe.seasonalColor(first,s,latDeg);
let c2=AtlasGlobe.seasonalColor(second,s,latDeg);
if(((((row+col|0))%2)===0)){
if((row>0))AtlasGlobe.triangleFlat(m,verts,sw,se,ne,c1);
if((row<(45-1|0)))AtlasGlobe.triangleFlat(m,verts,sw,ne,nw,c2);
}
else {
if((row>0))AtlasGlobe.triangleFlat(m,verts,sw,se,nw,c1);
if((row<(45-1|0)))AtlasGlobe.triangleFlat(m,verts,se,ne,nw,c2);
}
}
}
let poleLen=$f(1.0499999523162842+0.2199999988079071);
let px=$f((((-st)*poleLen)));
let py=$f(((ct*poleLen)));
m.rod_F_F_F_F_F_F_F_F_I((-px),$f(1.100000023841858-py),0,px,$f(1.100000023841858+py),0,0.01600000075995922,0.01600000075995922,14267756);
if(showMigrations){
let u0=new Float64Array(3);
let u1=new Float64Array(3);
let p0=new Float32Array(3);
let p1=new Float32Array(3);
let segments=14;
for(const mig of AtlasGlobe$Migration.values()){
for(let seg=0;(seg<segments);seg++){
let f0=$f(seg/segments);
let f1=$f(((seg+1|0))/segments);
mig.unitSpherePoint(f0,u0);
mig.unitSpherePoint(f1,u1);
let lift0=$f($f(1.0499999523162842+0.04500000178813934)+$f(0.14000000059604645*$f(Math.sin((3.141592653589793*f0)))));
let lift1=$f($f(1.0499999523162842+0.04500000178813934)+$f(0.14000000059604645*$f(Math.sin((3.141592653589793*f1)))));
AtlasGlobe.transformGlobePoint((u0[0]*lift0),(u0[1]*lift0),(u0[2]*lift0),ca,sa,ct,st,p0);
AtlasGlobe.transformGlobePoint((u1[0]*lift1),(u1[1]*lift1),(u1[2]*lift1),ca,sa,ct,st,p1);
m.rod_F_F_F_F_F_F_F_F_I(p0[0],p0[1],p0[2],p1[0],p1[1],p1[2],0.012000000104308128,0.012000000104308128,mig._color);
}
mig.unitSpherePoint(t,u0);
let markerLift=$f($f(1.0499999523162842+0.054999999701976776)+$f(0.14000000059604645*$f(Math.sin((3.141592653589793*t)))));
AtlasGlobe.transformGlobePoint((u0[0]*markerLift),(u0[1]*markerLift),(u0[2]*markerLift),ca,sa,ct,st,p0);
m.ball_F_F_F_F_F_F_I(p0[0],p0[1],p0[2],0.04800000041723251,0.04800000041723251,0.04800000041723251,16775388);
}
}
if(showPortals){
let u=new Float64Array(3);
let basePt=new Float32Array(3);
let tipPt=new Float32Array(3);
for(let i=0;(i<AtlasGlobe._PORTAL_STOPS.length);i++){
let pin=AtlasGlobe._PORTAL_STOPS[i];
AtlasGlobe.latLonToUnit(pin._latDeg,pin._lonDeg,u);
let highlighted=(i===activePortal);
let rBase=$f(1.0499999523162842+0.004999999888241291);
let rTip=$f(1.0499999523162842+((highlighted?0.17000000178813934:0.10999999940395355)));
AtlasGlobe.transformGlobePoint((u[0]*rBase),(u[1]*rBase),(u[2]*rBase),ca,sa,ct,st,basePt);
AtlasGlobe.transformGlobePoint((u[0]*rTip),(u[1]*rTip),(u[2]*rTip),ca,sa,ct,st,tipPt);
let brass=(highlighted?16770155:14067788);
let gem=(highlighted?8388576:16763737);
m.rod_F_F_F_F_F_F_F_F_I(basePt[0],basePt[1],basePt[2],tipPt[0],tipPt[1],tipPt[2],0.014000000432133675,0.009999999776482582,brass);
m.ball_F_F_F_F_F_F_I(tipPt[0],tipPt[1],tipPt[2],(highlighted?0.052000001072883606:0.035999998450279236),(highlighted?0.052000001072883606:0.035999998450279236),(highlighted?0.052000001072883606:0.035999998450279236),gem);
}
}
}
static seasonalColor(region,season,latDeg){
let isLand=((region<7)||(region===13));
if((region===1))return 15069426;
if(!isLand){
if(((latDeg>=(season._northSnowLatDeg+8))||(latDeg<=(season._southSnowLatDeg-8)))){
return 12508136;
}
let eq=$f(Math.max(0,(1-(Math.abs(latDeg)/75))));
return Mesh.mix_I_I_F(2052984,2983848,eq);
}
if(((latDeg>=season._northSnowLatDeg)||(latDeg<=season._southSnowLatDeg))){
return 15594741;
}
let absLat=Math.abs(latDeg);
let north=(latDeg>=0);
if(((absLat>=28)&&(absLat<60))){
let inAutumn=(((north&&(season===AtlasGlobe$Season._AUTUMN)))||((!north&&(season===AtlasGlobe$Season._SPRING))));
let inWinter=(((north&&(season===AtlasGlobe$Season._WINTER)))||((!north&&(season===AtlasGlobe$Season._SUMMER))));
let inSummer=(((north&&(season===AtlasGlobe$Season._SUMMER)))||((!north&&(season===AtlasGlobe$Season._WINTER))));
if(inWinter)return Mesh.mix_I_I_F(AtlasGlobe._LAND,14213860,0.41999998688697815);
if(inAutumn)return Mesh.mix_I_I_F(AtlasGlobe._LAND,14256714,0.44999998807907104);
if(inSummer)return Mesh.mix_I_I_F(AtlasGlobe._LAND,6202980,0.3499999940395355);
return Mesh.mix_I_I_F(AtlasGlobe._LAND,9226610,0.25);
}
if(((absLat>=15)&&(absLat<28))){
return Mesh.mix_I_I_F(AtlasGlobe._LAND,13742969,0.3499999940395355);
}
return Mesh.mix_I_I_F(AtlasGlobe._LAND,4952408,0.3799999952316284);
}
static latLonToUnit(latDeg,lonDeg,out){
let phi=(latDeg/180*Math.PI);
let lambda=(lonDeg/180*Math.PI);
let cp=Math.cos(phi);
(out[0]=(cp*Math.sin(lambda)));
(out[1]=Math.sin(phi));
(out[2]=(cp*Math.cos(lambda)));
}
static transformGlobePoint(x,y,z,ca,sa,ct,st,out){
let rx=((ca*x)-(sa*z));
let ry=y;
let rz=((sa*x)+(ca*z));
let tx=((ct*rx)-(st*ry));
let ty=((st*rx)+(ct*ry));
(out[0]=$f(tx));
(out[1]=$f(1.100000023841858+$f(ty)));
(out[2]=$f(rz));
}
static draw_Mesh_String(m,id){
let selected=AtlasGlobe.selectedRegion(id);
let continents=("continents"===id);
let oceans=("oceans"===id);
let americas=("americas"===id);
let spinning=("spinning"===id);
let lat=(spinning?0:((selected>=0)?AtlasGlobe._LATITUDE[selected]:(americas?15:(oceans?0:15))));
let lon=(spinning?0:((selected>=0)?AtlasGlobe._LONGITUDE[selected]:(americas?-95:(oceans?-155:20))));
let a=(lon/180*Math.PI);
let b=(lat/180*Math.PI);
let sa=Math.sin(a);
let ca=Math.cos(a);
let sb=Math.sin(b);
let cb=Math.cos(b);
let verts=new Float32Array(Math.imul(4186,3));
for(let idx=0;(idx<Math.imul(4186,3));(idx=$int(idx+3))){
let x=AtlasGlobe._UNIT_GRID[idx];
let y=AtlasGlobe._UNIT_GRID[(idx+1|0)];
let z=AtlasGlobe._UNIT_GRID[(idx+2|0)];
(verts[idx]=$f(1.0499999523162842*$f((((ca*x)-(sa*z))))));
(verts[(idx+1|0)]=$f(1.100000023841858+$f(1.0499999523162842*$f(((((((-sb)*sa)*x)+(cb*y))-((sb*ca)*z)))))));
(verts[(idx+2|0)]=$f(1.0499999523162842*$f((((((cb*sa)*x)+(sb*y))+((cb*ca)*z))))));
}
for(let row=0;(row<45);row++){
let regions=AtlasGlobe._REGIONS[row];
for(let col=0;(col<90);col++){
let sw=Math.imul(((Math.imul(row,91)+col|0)),3);
let se=(sw+3|0);
let nw=(sw+Math.imul(91,3)|0);
let ne=(nw+3|0);
let first=$digit(regions.charCodeAt(Math.imul(2,col)),16);
let second=$digit(regions.charCodeAt((Math.imul(2,col)+1|0)),16);
let c1=AtlasGlobe.color(first,selected,continents,oceans,americas);
let c2=AtlasGlobe.color(second,selected,continents,oceans,americas);
if(((((row+col|0))%2)===0)){
if((row>0))AtlasGlobe.triangleFlat(m,verts,sw,se,ne,c1);
if((row<(45-1|0)))AtlasGlobe.triangleFlat(m,verts,sw,ne,nw,c2);
}
else {
if((row>0))AtlasGlobe.triangleFlat(m,verts,sw,se,nw,c1);
if((row<(45-1|0)))AtlasGlobe.triangleFlat(m,verts,se,ne,nw,c2);
}
}
}
}
static selectedRegion(id){
if(("africa"===id))return 0;
if(("asia"===id))return 2;
if(((id!==null)&&id.startsWith("atlas_"))){
try{
let index=$parse(id.substring(6));
if(((index>=0)&&(index<12)))return index;
}
catch(ignored){
}
}
return -1;
}
static color(region,selected,continents,oceans,americas){
if(((region===selected)||((americas&&(((region===5)||(region===6))))))){
return ((region<7)?16763737:2216132);
}
if((region<7)){
if(continents)return AtlasGlobe._CONTINENT_COLORS[region];
if((region===1))return 12833231;
return AtlasGlobe._LAND;
}
if((region<12))return (oceans?AtlasGlobe._OCEAN_COLORS[(region-7|0)]:AtlasGlobe._WATER);
return ((region===12)?AtlasGlobe._WATER:AtlasGlobe._LAND);
}
static triangleFlat(m,v,a,b,c,color){
m.tri_F_F_F_F_F_F_F_F_F_I(v[a],v[(a+1|0)],v[(a+2|0)],v[b],v[(b+1|0)],v[(b+2|0)],v[c],v[(c+1|0)],v[(c+2|0)],color);
}
}
$lazy(AtlasGlobe,['_LAND','_WATER','_CONTINENT_COLORS','_OCEAN_COLORS','_REGIONS','_LATITUDE','_LONGITUDE','_PORTAL_STOPS','_UNIT_GRID'],()=>{AtlasGlobe._LAND=(Mesh._fine?9424760:8232316);
AtlasGlobe._WATER=(Mesh._fine?3843805:2648202);
AtlasGlobe._CONTINENT_COLORS=Int32Array.of(15312458,15790297,14254165,9551205,12167135,7517635,10211694);
AtlasGlobe._OCEAN_COLORS=Int32Array.of(3313321,3632574,3190449,6584506,9554391);
AtlasGlobe._REGIONS=["111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111","1A1A1AAAAAAAAAA1A11111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111A1A1A","AAAAAAAAAAAAAAA11111111111111111111111111111111111111AAA1A1AAAAA11A1AAAAA1111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111AAAAAAAAAA","AAAAAAAAAAAAAAAA11111111111111111111111111111111111111A1A1AAAAAAAAAAAAAAAAAA1A1A11111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111AAAAAAAA","AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA1AAAAAAAAAA1111AAAAAAAAAAAAAAAAAAAAAAAAA1A1A1111111111111111111111111111111111111A1111111111111111111111111111111111111111111111111AAAAA","AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA11AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA1AAA1A1A1111111A1A1AAAAA1A111111111111111111111111111111111AAAAAAAAAAAAAAA","AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA1AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA","A7A7A7A7A7A7A7A7A7A7A7A7A7A7A7A7A7A7A7A7A7A7A7A7A7A7A7A7A8A8A8A8A8A8A8A8A8A8A8A8A8A8A8A8A8A8A8A8A8A8A9A9A9A9A9A9A9A9A9A9A9A9A9A9A9A9A9A9A9A9A9A9A9A9A9A9A9A9A9A9A9A9A9A9A9A9A7A7A7A7","777777777777777777777777777777777777777777777777777777768888888888888888888888888888888888888888888899999999999999999999999999999999999999999999999999999999999999999999999979777777","777777777777777777777777777777777777777777777777777776668888888888888888888888888888888888888888888899999999999999999999999999999999999999999999999999999999999999999999999997777777","777777777777777777777777777777777777777777777777777766668688888888888888888888888888888888888888888899999999999999999999999999999999999999999999999999999999999999999999977777777777","777777777777777777777777777777777777777777777777777777666688888888888888888888888888888888888888888899999999999999999999999999999999999999999999999999999999999999999777777777D77777","777777777777777777777777777777777777777777777777777767666668888888888888888888888888888888888888888899999999999999999999999999999999999999999999999999999999999999977777777777777777","777777777777777777777777777777777777777777777777777777666666668888888888888888888888888888888888888899999999999999999999999999999999999999999999999999999999999933333777777777777777","777777777777777777777777777777777777777777777777777777666666666688888888888888888888888888888888888000009099999999999999999999999999999999999999999933339393333333333377777777777777","777777777777777777777777777777777777777777777777777777666666666666888888888888888888888888888888880000000099999999999999999999999999999999999999993933333333333333333377777777777777","777777777777777777777777777777777777777777777777777777766666666666868888888888888888888888888888080000000000999900999999999999999999999999999999999333333333333333333377777777777777","777777777777777777777777777777777777777777777777777777676666666666666688888888888888888888888888000000000000999900999999999999999999999999999999999999333333333333337777777777777777","777777777777777777777777777777777777777777777777777776666666666666666688888888888888888888888888000000000000009909099999999999999999999999999999999999993333333737377777777777777777","777777777777777777777777777777777777777777777777777766666666666666666686888888888888888888888888000000000000009999999999999999999999999999999999999999999939377773777777777777777777","7777777777777777777777777777777777777777777777777766666666666666666666668888888888888888888888880000000000000099999999999999999999999999999999929297272727977773337377777D7777777777","777777777777777777777777777777777777777777777777776666666666666666666688888888888888888888888888000000000000009999999999999999999999999999999272777777227272733333777777777777777777","777777777777777777777777777777777777777777777777776666666666666666888888888888888888888888888800000000000000000099999999999999999999999999992277222272727777777777777777777777777777","777777777777777777777777777777777777777777777777776766666666666688888888888888888888888088888000000000000000000000999999999999999999999999222277772727777777777777777777777777777777","777777777777777777777777777777777777777777777777757866666666888888888888888888888888000000000000000000000000000000099999999999999229999999927777777777777277777777777777777777777777","777777777777777777777777777777777777777777777755888888688888888888888888888888888800000000000000000000000000000099099999999999992299999999997222777777222777777777777777777777777777","777777777777777777777777777777777777777775755558888888888888888888888888888888888800000000000000000000000000009922229999999999922299999999922222777777277777777777777777777777777777","777777777777777777777777777777777777755555885588888888888888888888888888888888888800000000000000000000000000992222222292999999222222929992222272277777777777777777777777777777777777","777777777777777777777777777777777777555585888888888888888888888888888888888888888800000000000000000000000000922222222929999922222222222222222222222272277777777777777777777777777777","777777777777777777777777777777775555555555888888858888888888888888888888888888888888000000000000000000000092222222992222222222222222222222222222222222727777777777777777777777777777","777777777777777777777777777777775555555555555555858888888888888888888888888888888888080000000000008800080888222222222222222222222222222222222222222222277772777777777777777777777777","777777777777777777777777777775555555555555555555555588888888888888888888888888888888880888080000888884888282222222222222222222222222222222222222222222777272272277777777777777777777","7777777777777777777777777777555555555555555555555555858888888888888888888888888888884844448888488888448422222222222C2222222222222222222222222222222222722277777772777777777777777777","777777777777777777777777777755555555555555555555555555858588888888888888888888888888884844444444484444448888844422CC2222222222222222222222222222222222222222227722777777777777777777","777777777777777777777777777755555555555555555555555555555588858888888888888888888888888844444444444444444444444444442422222222222222222222222222222222222222222227777777777777777777","777777777777777777777777775555555555555555555555585855555555558888888888888888888888848444844444444444444444444444444424222222222222222222222222222222222222222272777777777777777777","777777775777777777777777555555555555555555555558888855555558888888888888888888888888888484888848848844444444444444444444222222222222222222222222222222222222227777777777222277777777","777777777555557575755555555555555555555555858888885855858888888888888888888888888888888888888444448484444444444444444444222222222222222222222222222222222222222222227222772772727777","777257755555555555555555555555555555555555558585858585555588888855558588888888848488888888888848444444444444444444444444222222222222222222222222222222222222222222222222222222222222","2BBBBBBB55555555555555555555555555555B5B5B5B555B5588855558888858555555555585888888888888888888888844444444444BBB4B4B4B4B4422222B2222222222222222222222222222222222222222222222222222","BBBBBBBBBBBBBBBBBBBBBBBBBBBB55B5555555B5B55B5B555558588888888885555555555555855888888888888888888888888BBBBBBBBBBBBB44BBBBBB22222B2222222222222222222222222B2B2B222B2BBBBBBBBBBBBBBB","BBBBBBBBBBBBBBBBBBBBBBBBBBBBB5555B5B5BBB5BB555555585888885855555555555555555555588888888888888888888BBBBBBBBBBBBBBBBBB4B4BBBBBBBBBBBBB2B2B2B222222BBBBBBBBBBBB2B2B2BBBBBBBBBBBBBBBBB","BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB555555555858B5B5555555555555555555555858888888888888B4B4BBBBBBBBBBBBBBBB4BBBBBBBBBBBBBBBBBBBB222BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB","BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB5B5B5B5BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB","BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB"];
AtlasGlobe._LATITUDE=Float32Array.of(0,-90,45,-25,50,45,-18,0,5,-20,-65,90);
AtlasGlobe._LONGITUDE=Float32Array.of(20,0,100,135,15,-100,-60,-155,-35,80,0,0);
AtlasGlobe._PORTAL_STOPS=[new AtlasGlobe$PortalPin().$init$AtlasGlobe$PortalPin_String_String_D_D_I("kiva","Mesa Verde, USA",37.23,(-108.46),0),new AtlasGlobe$PortalPin().$init$AtlasGlobe$PortalPin_String_String_D_D_I("canyon","Grand Canyon, USA",36.05,(-112.14),1),new AtlasGlobe$PortalPin().$init$AtlasGlobe$PortalPin_String_String_D_D_I("lassen","Volcanic basin, USA",40.49,(-121.51),2),new AtlasGlobe$PortalPin().$init$AtlasGlobe$PortalPin_String_String_D_D_I("forest","Forest trail, South Africa",(-33.95),23.05,3),new AtlasGlobe$PortalPin().$init$AtlasGlobe$PortalPin_String_String_D_D_I("kohama","Coral Beach, Japan",24.34,123.98,4)];
AtlasGlobe._UNIT_GRID=new Float32Array(Math.imul(4186,3));
{
for(let row=0;(row<=45);row++){
let phi=((-90+Math.imul(4,row)|0)/180*Math.PI);
let cp=Math.cos(phi);
let sp=Math.sin(phi);
for(let col=0;(col<=90);col++){
let lambda=((-180+Math.imul(4,col)|0)/180*Math.PI);
let idx=Math.imul(((Math.imul(row,91)+col|0)),3);
(AtlasGlobe._UNIT_GRID[idx]=$f(((cp*Math.sin(lambda)))));
(AtlasGlobe._UNIT_GRID[(idx+1|0)]=$f(sp));
(AtlasGlobe._UNIT_GRID[(idx+2|0)]=$f(((cp*Math.cos(lambda)))));
}
}
}
});
class ReefStory extends StoryStage {
constructor(){super();}
$fields$ReefStory(){}
$init$ReefStory(){this.$init$StoryStage_I(16);
this.$fields$ReefStory();
ReefStory.turtle(this._parts[0]);
ReefStory.flipper(this._parts[1],1,true);
ReefStory.flipper(this._parts[2],-1,true);
ReefStory.flipper(this._parts[3],1,false);
ReefStory.flipper(this._parts[4],-1,false);
ReefStory.fish_Mesh_I_I_Bo(this._parts[5],16161352,16770748,true);
ReefStory.fish_Mesh_I_I_Bo(this._parts[6],5748949,16105822,false);
ReefStory.fish_Mesh_I_I_Bo(this._parts[7],15907929,6994109,false);
ReefStory.fish_Mesh_I_I_Bo(this._parts[8],13952980,7185585,false);
for(let i=9;(i<=12);i++)ReefStory.bubble(this._parts[i]);
ReefStory.seagrass_Mesh_D_I(this._parts[13],0.78,3574373);
ReefStory.seagrass_Mesh_D_I(this._parts[14],0.87,5877111);
ReefStory.ripple(this._parts[15]);
ReefStory.reef_Mesh(this._base);
return this;}
static ball_Mesh_D_D_D_D_D_D_I(m,x,y,z,rx,ry,rz,color){
m.ball_F_F_F_F_F_F_I($f(x),$f(y),$f(z),$f(rx),$f(ry),$f(rz),color);
}
static rod_Mesh_D_D_D_D_D_D_D_D_I(m,x,y,z,xx,yy,zz,a,b,color){
m.rod_F_F_F_F_F_F_F_F_I($f(x),$f(y),$f(z),$f(xx),$f(yy),$f(zz),$f(a),$f(b),color);
}
static tri_Mesh_AD_AD_AD_I(m,a,b,c,color){
m.tri_F_F_F_F_F_F_F_F_F_I($f(a[0]),$f(a[1]),$f(a[2]),$f(b[0]),$f(b[1]),$f(b[2]),$f(c[0]),$f(c[1]),$f(c[2]),color);
}
static point_D_D_D(x,y,z){
return Float64Array.of(x,y,z);
}
static dome(phi,theta){
return ReefStory.point_D_D_D(((-0.1)+((0.76*Math.cos(phi))*Math.cos(theta))),((-0.065)+(0.4*Math.sin(phi))),((0.51*Math.cos(phi))*Math.sin(theta)));
}
static shellY(x,z){
let sx=(((x+0.1))/0.76);
let sz=(z/0.51);
return ((-0.065)+(0.4*Math.sqrt(Math.max(0,((1-(sx*sx))-(sz*sz))))));
}
static scuteLine(m,ax,az,bx,bz){
let x=ax;
let z=az;
for(let i=1;(i<=3);i++){
let xx=(ax+((((bx-ax))*i)/3));
let zz=(az+((((bz-az))*i)/3));
ReefStory.rod_Mesh_D_D_D_D_D_D_D_D_I(m,x,(ReefStory.shellY(x,z)+0.014),z,xx,(ReefStory.shellY(xx,zz)+0.014),zz,0.01,0.01,3754801);
(x=xx);
(z=zz);
}
}
static carapace(m){
let rings=5;
let sectors=20;
for(let ring=0;(ring<rings);ring++)for(let i=0;(i<sectors);i++){
let p=(((3.141592653589793*0.5)*ring)/rings);
let q=(((3.141592653589793*0.5)*((ring+1|0)))/rings);
let a=((6.283185307179586*i)/sectors);
let b=((6.283185307179586*((i+1|0)))/sectors);
let lowA=ReefStory.dome(p,a);
let lowB=ReefStory.dome(p,b);
let highA=ReefStory.dome(q,a);
let highB=ReefStory.dome(q,b);
let tone=Int32Array.of(9406024,10259790,8224323,9799501)[(((i+Math.imul(2,ring)|0))%4)];
if((ring===0))(tone=(((i%2)===0)?12691297:10783566));
if((ring<(rings-1|0)))ReefStory.tri_Mesh_AD_AD_AD_I(m,lowA,highA,highB,tone);
ReefStory.tri_Mesh_AD_AD_AD_I(m,lowA,highB,lowB,tone);
}
let x=Float64Array.of((-0.76),(-0.55),(-0.3),(-0.04),0.22,0.52);
for(const s of Int32Array.of(-1,1)){
for(let i=0;(i<(x.length-1|0));i++){
let za=((s*0.126)*Math.sqrt(Math.max(0,(1-Math.pow((((x[i]+0.1))/0.76),2)))));
let zb=((s*0.126)*Math.sqrt(Math.max(0,(1-Math.pow((((x[(i+1|0)]+0.1))/0.76),2)))));
ReefStory.scuteLine(m,x[i],za,x[(i+1|0)],zb);
}
for(let i=1;(i<=4);i++){
let xx=x[i];
let outer=((s*0.42)*Math.sqrt(Math.max(0,(1-Math.pow((((xx+0.1))/0.76),2)))));
ReefStory.scuteLine(m,xx,(s*0.12),(xx-0.04),outer);
}
}
for(let i=1;(i<=4);i++)ReefStory.scuteLine(m,x[i],(-0.12),x[i],0.12);
for(let i=0;(i<20);i++){
let a=((6.283185307179586*i)/20);
let b=((6.283185307179586*((i+1|0)))/20);
ReefStory.rod_Mesh_D_D_D_D_D_D_D_D_I(m,((-0.1)+(0.76*Math.cos(a))),(-0.068),(0.51*Math.sin(a)),((-0.1)+(0.76*Math.cos(b))),(-0.068),(0.51*Math.sin(b)),0.025,0.025,12032596);
}
}
static turtle(m){
ReefStory.ball_Mesh_D_D_D_D_D_D_I(m,(-0.1),(-0.13),0,0.72,0.21,0.49,12627314);
ReefStory.ball_Mesh_D_D_D_D_D_D_I(m,(-0.05),(-0.1),0,0.67,0.23,0.46,6524259);
ReefStory.carapace(m);
ReefStory.ball_Mesh_D_D_D_D_D_D_I(m,0.63,(-0.055),0,0.28,0.16,0.18,6524259);
ReefStory.ball_Mesh_D_D_D_D_D_D_I(m,0.87,(-0.015),0,0.235,0.18,0.19,6524259);
ReefStory.ball_Mesh_D_D_D_D_D_D_I(m,1.045,(-0.065),0,0.135,0.105,0.15,12170373);
ReefStory.ball_Mesh_D_D_D_D_D_D_I(m,1.1,(-0.015),0,0.085,0.064,0.125,10200440);
for(const s of Int32Array.of(-1,1)){
ReefStory.ball_Mesh_D_D_D_D_D_D_I(m,0.92,0.035,(s*0.162),0.079,0.075,0.039,12042644);
ReefStory.ball_Mesh_D_D_D_D_D_D_I(m,0.94,0.037,(s*0.192),0.043,0.049,0.021,1589063);
ReefStory.ball_Mesh_D_D_D_D_D_D_I(m,0.953,0.055,(s*0.207),0.014,0.017,0.007,16248786);
ReefStory.ball_Mesh_D_D_D_D_D_D_I(m,1.12,0.025,(s*0.065),0.018,0.012,0.014,3561807);
ReefStory.rod_Mesh_D_D_D_D_D_D_D_D_I(m,1.02,(-0.1),(s*0.12),1.13,(-0.09),(s*0.083),0.01,0.009,3561807);
for(let i=0;(i<4);i++){
ReefStory.ball_Mesh_D_D_D_D_D_D_I(m,(0.71+(i*0.048)),(0.045+(((i%2))*0.045)),(s*((0.145+(i*0.009)))),0.033,0.026,0.014,(((i%2)===0)?3561807:10268537));
}
}
ReefStory.rod_Mesh_D_D_D_D_D_D_D_D_I(m,(-0.74),(-0.13),0,(-0.96),(-0.17),0,0.095,0.013,6524259);
}
static flipper(m,sign,front){
let span=(front?0.67:0.34);
let outline=(front?[Float64Array.of(0.11,0,0),Float64Array.of(0.17,0,0.23),Float64Array.of(0.02,0,0.46),Float64Array.of((-0.28),(-0.01),span),Float64Array.of((-0.42),(-0.025),(span*0.88)),Float64Array.of((-0.31),(-0.02),0.37),Float64Array.of((-0.17),0,0.15),Float64Array.of((-0.12),0,0)]:[Float64Array.of(0.09,0,0),Float64Array.of(0.12,0,0.16),Float64Array.of((-0.15),0,span),Float64Array.of((-0.32),(-0.02),0.31),Float64Array.of((-0.27),(-0.015),0.15),Float64Array.of((-0.09),0,0)]);
for(const p of outline)(p[2]*=sign);
let top=ReefStory.point_D_D_D((front?(-0.08):(-0.06)),0.076,((span*0.37)*sign));
let bottom=ReefStory.point_D_D_D((front?(-0.08):(-0.06)),(-0.045),((span*0.37)*sign));
for(let i=0;(i<outline.length);i++){
let a=outline[i];
let b=outline[(((i+1|0))%outline.length)];
let color=(((i%2)===0)?7574378:5338971);
if((sign>0)){
ReefStory.tri_Mesh_AD_AD_AD_I(m,top,b,a,color);
ReefStory.tri_Mesh_AD_AD_AD_I(m,bottom,a,b,14076305);
}
else {
ReefStory.tri_Mesh_AD_AD_AD_I(m,top,a,b,color);
ReefStory.tri_Mesh_AD_AD_AD_I(m,bottom,b,a,14076305);
}
}
if(front){
for(let i=0;(i<3);i++){
let z=(((0.17+(i*0.12)))*sign);
ReefStory.ball_Mesh_D_D_D_D_D_D_I(m,(0.07-(i*0.11)),0.045,z,0.055,0.022,0.041,(((i%2)===0)?3561807:9677435));
}
}
}
static fish_Mesh_I_I_Bo(m,color,accent,striped){
ReefStory.ball_Mesh_D_D_D_D_D_D_I(m,0,0,0,0.17,0.1,0.069,color);
ReefStory.ball_Mesh_D_D_D_D_D_D_I(m,0.04,(-0.048),0,0.12,0.05,0.054,Mesh.mix_I_I_F(color,16312505,0.4000000059604645));
let tail=ReefStory.point_D_D_D((-0.15),0,0);
ReefStory.tri_Mesh_AD_AD_AD_I(m,tail,ReefStory.point_D_D_D((-0.29),0.108,0),ReefStory.point_D_D_D((-0.29),(-0.108),0),accent);
ReefStory.tri_Mesh_AD_AD_AD_I(m,ReefStory.point_D_D_D((-0.075),0.075,0),ReefStory.point_D_D_D((-0.05),0.14,0),ReefStory.point_D_D_D(0.09,0.078,0),accent);
for(const s of Int32Array.of(-1,1)){
ReefStory.tri_Mesh_AD_AD_AD_I(m,ReefStory.point_D_D_D(0.02,(-0.015),(s*0.048)),ReefStory.point_D_D_D((-0.11),(-0.07),(s*0.1)),ReefStory.point_D_D_D((-0.05),0.02,(s*0.067)),accent);
ReefStory.ball_Mesh_D_D_D_D_D_D_I(m,0.111,0.022,(s*0.053),0.024,0.027,0.014,1589063);
ReefStory.ball_Mesh_D_D_D_D_D_D_I(m,0.116,0.032,(s*0.065),0.008,0.008,0.004,16773071);
}
if(striped){
ReefStory.ball_Mesh_D_D_D_D_D_D_I(m,(-0.07),0,0,0.026,0.098,0.072,1589063);
ReefStory.ball_Mesh_D_D_D_D_D_D_I(m,(-0.07),0,0,0.016,0.1,0.074,accent);
ReefStory.ball_Mesh_D_D_D_D_D_D_I(m,0.045,0,0,0.022,0.099,0.07,1589063);
ReefStory.ball_Mesh_D_D_D_D_D_D_I(m,0.045,0,0,0.013,0.101,0.072,accent);
}
}
static bubble(m){
ReefStory.ball_Mesh_D_D_D_D_D_D_I(m,0,0,0,0.047,0.047,0.047,7914442);
ReefStory.ball_Mesh_D_D_D_D_D_D_I(m,(-0.012),0.013,0.037,0.018,0.014,0.01,13955804);
}
static seagrass_Mesh_D_I(m,h,color){
for(let i=0;(i<7);i++){
let a=((i*6.283185307179586)/7);
let dx=Math.cos(a);
let dz=Math.sin(a);
let x=(dx*0.055);
let z=(dz*0.055);
let len=(h*((0.68+(0.055*((i%6))))));
let left=ReefStory.point_D_D_D((x-(dz*0.045)),0,(z+(dx*0.045)));
let right=ReefStory.point_D_D_D((x+(dz*0.045)),0,(z-(dx*0.045)));
let mid=ReefStory.point_D_D_D((x+(dx*0.085)),(len*0.52),(z+(dz*0.085)));
let midLeft=ReefStory.point_D_D_D((mid[0]-(dz*0.036)),mid[1],(mid[2]+(dx*0.036)));
let midRight=ReefStory.point_D_D_D((mid[0]+(dz*0.036)),mid[1],(mid[2]-(dx*0.036)));
let tip=ReefStory.point_D_D_D((x+(dx*0.22)),len,(z+(dz*0.22)));
ReefStory.tri_Mesh_AD_AD_AD_I(m,left,right,midRight,color);
ReefStory.tri_Mesh_AD_AD_AD_I(m,left,midRight,midLeft,color);
ReefStory.tri_Mesh_AD_AD_AD_I(m,midLeft,midRight,tip,Mesh.mix_I_I_F(color,11913841,0.30000001192092896));
}
}
static fixedGrass(m,x,z,height,color){
for(let i=0;(i<5);i++){
let a=((i*6.283185307179586)/5);
let dx=Math.cos(a);
let dz=Math.sin(a);
ReefStory.tri_Mesh_AD_AD_AD_I(m,ReefStory.point_D_D_D((x-(dz*0.045)),(-1.48),(z+(dx*0.045))),ReefStory.point_D_D_D((x+(dz*0.045)),(-1.48),(z-(dx*0.045))),ReefStory.point_D_D_D((x+(dx*0.16)),((-1.48)+(height*((0.84+(0.04*i))))),(z+(dz*0.16))),color);
}
}
static coral_Mesh_D_D_D_I_I(m,x,z,height,color,tip){
let y=(-1.38);
ReefStory.rod_Mesh_D_D_D_D_D_D_D_D_I(m,x,y,z,x,(y+height),z,0.1,0.043,color);
for(const s of Int32Array.of(-1,1)){
ReefStory.rod_Mesh_D_D_D_D_D_D_D_D_I(m,x,(y+(height*0.42)),z,(x+(s*0.21)),(y+(height*0.65)),(z+0.07),0.06,0.042,color);
ReefStory.rod_Mesh_D_D_D_D_D_D_D_D_I(m,(x+(s*0.21)),(y+(height*0.65)),(z+0.07),(x+(s*0.26)),(y+(height*0.95)),(z+0.11),0.042,0.022,tip);
ReefStory.rod_Mesh_D_D_D_D_D_D_D_D_I(m,x,(y+(height*0.7)),z,(x+(s*0.13)),(y+(height*1.04)),(z-0.07),0.043,0.022,tip);
}
}
static sponge(m,x,z,height,color){
let y=(-1.36);
ReefStory.rod_Mesh_D_D_D_D_D_D_D_D_I(m,x,y,z,x,(y+height),z,0.11,0.14,color);
ReefStory.rod_Mesh_D_D_D_D_D_D_D_D_I(m,x,(y+height),z,x,((y+height)+0.018),z,0.091,0.091,5399404);
ReefStory.rod_Mesh_D_D_D_D_D_D_D_D_I(m,x,((y+height)+0.019),z,x,((y+height)+0.035),z,0.136,0.136,color);
ReefStory.rod_Mesh_D_D_D_D_D_D_D_D_I(m,x,((y+height)+0.036),z,x,((y+height)+0.042),z,0.078,0.078,2571085);
}
static reef_Mesh(m){
ReefStory.ball_Mesh_D_D_D_D_D_D_I(m,(-1.43),(-1.36),(-0.3),0.42,0.18,0.37,13547415);
ReefStory.ball_Mesh_D_D_D_D_D_D_I(m,(-1.65),(-1.3),(-0.48),0.29,0.26,0.29,9212293);
ReefStory.ball_Mesh_D_D_D_D_D_D_I(m,1.43,(-1.34),(-0.24),0.38,0.2,0.31,13547415);
ReefStory.ball_Mesh_D_D_D_D_D_D_I(m,0.47,(-1.38),(-0.55),0.47,0.16,0.21,12824978);
ReefStory.coral_Mesh_D_D_D_I_I(m,(-1.6),(-0.43),0.83,12610697,14851486);
ReefStory.coral_Mesh_D_D_D_I_I(m,(-1.19),(-0.57),0.6,14975065,16170370);
ReefStory.coral_Mesh_D_D_D_I_I(m,1.62,(-0.51),0.67,9072823,11576286);
ReefStory.coral_Mesh_D_D_D_I_I(m,1.9,(-0.62),0.49,14579805,16167558);
for(let i=0;(i<3);i++){
ReefStory.sponge(m,((-1.34)+(i*0.18)),0.12,(0.23+(i*0.06)),10190007);
ReefStory.sponge(m,(0.05+(i*0.17)),(-0.5),(0.22+(((2-i|0))*0.08)),14656848);
}
for(let i=0;(i<7);i++){
let x=(0.72+(i*0.17));
ReefStory.fixedGrass(m,x,(0.1-(0.055*((i%3)))),(0.58+(0.07*((i%4)))),(((i%2)===0)?4166512:7450483));
}
ReefStory.fixedGrass(m,(-0.56),0.12,0.47,6072185);
ReefStory.fixedGrass(m,(-0.9),(-0.18),0.51,6860151);
for(let i=0;(i<5);i++){
let x=((-0.65)+(i*0.28));
let z=(0.35-(0.05*((i%3))));
ReefStory.ball_Mesh_D_D_D_D_D_D_I(m,x,(-1.48),z,0.105,0.065,0.09,15847842);
}
for(const s of Int32Array.of(-1,1))for(let row=0;(row<2);row++){
for(let i=0;(i<8);i++){
let x=(s*((0.47+(i*0.17))));
let xx=(s*((0.47+(((i+1|0))*0.17))));
let y=(1.149999976158142+(0.022*Math.sin(((i*0.65)+row))));
let yy=(1.149999976158142+(0.022*Math.sin(((((i+1|0))*0.65)+row))));
ReefStory.rod_Mesh_D_D_D_D_D_D_D_D_I(m,x,y,((-0.55)-(row*0.22)),xx,yy,((-0.55)-(row*0.22)),0.009,0.009,((row===0)?8964305:5086644));
}
}
}
static ripple(m){
for(let ring=0;(ring<2);ring++)for(let i=0;(i<12);i++){
let a=((i*6.283185307179586)/12);
let b=((((i+1|0))*6.283185307179586)/12);
let r=(0.2+(ring*0.11));
ReefStory.rod_Mesh_D_D_D_D_D_D_D_D_I(m,(r*Math.cos(a)),0,((r*0.82)*Math.sin(a)),(r*Math.cos(b)),0,((r*0.82)*Math.sin(b)),0.01,0.01,((ring===0)?12904671:7518666));
}
}
static smooth(u){
(u=Math.max(0,Math.min(1,u)));
return $f($f(u*u)*($f(3-$f(2*u))));
}
static lerp(a,b,t){
return $f(a+$f(($f(b-a))*t));
}
animate_F_AAF(t,out){
(t=Math.max(0,Math.min(40,t)));
let x;
let y;
let z;
let yaw;
let pitch;
let roll;
if((t<10)){
let u=$f(t/10);
(x=ReefStory.lerp((-0.7300000190734863),0.4699999988079071,u));
(y=$f(0.07500000298023224+$f(0.04100000113248825*$f(((Math.sin((t*1.35))*Math.sin((3.141592653589793*u))))))));
(z=ReefStory.lerp((-0.05999999865889549),(-0.15000000596046448),u));
(yaw=(-0.30000001192092896));
(pitch=0.09000000357627869);
(roll=0.017999999225139618);
}
else if((t<14)){
let u=ReefStory.smooth($f(($f(t-10))/4));
(x=$f(0.4699999988079071+$f(0.11999999731779099*$f(Math.sin((3.141592653589793*u))))));
(y=ReefStory.lerp(0.07500000298023224,0.15000000596046448,u));
(z=$f((-0.15000000596046448)+$f(0.04500000178813934*$f(Math.sin((3.141592653589793*u))))));
(yaw=ReefStory.lerp((-0.30000001192092896),(-2.8299999237060547),u));
(pitch=ReefStory.lerp(0.09000000357627869,(-0.4699999988079071),u));
(roll=0.017999999225139618);
}
else if((t<20)){
let u=ReefStory.smooth($f(($f(t-14))/6));
(x=ReefStory.lerp(0.4699999988079071,(-0.36000001430511475),u));
(y=ReefStory.lerp(0.15000000596046448,0.11999999731779099,u));
(z=(-0.15000000596046448));
(yaw=(-2.8299999237060547));
(pitch=ReefStory.lerp((-0.4699999988079071),(-0.12999999523162842),u));
(roll=0.017999999225139618);
}
else if((t<24)){
let u=ReefStory.smooth($f(($f(t-20))/4));
(x=ReefStory.lerp((-0.36000001430511475),(-0.6399999856948853),u));
(y=ReefStory.lerp(0.11999999731779099,0.8399999737739563,u));
(z=ReefStory.lerp((-0.15000000596046448),(-0.05999999865889549),u));
(yaw=(-2.8299999237060547));
(pitch=ReefStory.lerp((-0.12999999523162842),0,u));
(roll=ReefStory.lerp(0.017999999225139618,0.30000001192092896,u));
}
else if((t<26)){
let u=$f(($f(t-24))/2);
(x=(-0.6399999856948853));
(y=$f(0.8399999737739563+$f(0.012000000104308128*$f(Math.sin((u*3.141592653589793))))));
(z=(-0.05999999865889549));
(yaw=(-2.8299999237060547));
(pitch=0);
(roll=0.30000001192092896);
}
else if((t<30)){
let u=ReefStory.smooth($f(($f(t-26))/4));
(x=$f(ReefStory.lerp((-0.6399999856948853),(-0.6299999952316284),u)-$f(0.10000000149011612*$f(Math.sin((3.141592653589793*u))))));
(y=ReefStory.lerp(0.8399999737739563,(-0.30000001192092896),u));
(z=$f(ReefStory.lerp((-0.05999999865889549),(-0.17000000178813934),u)-$f(0.029999999329447746*$f(Math.sin((3.141592653589793*u))))));
(yaw=ReefStory.lerp((-2.8299999237060547),(-6.019999980926514),u));
(pitch=$f(0.07000000029802322*$f(Math.sin((3.141592653589793*u)))));
(roll=$f(ReefStory.lerp(0.30000001192092896,(-0.12999999523162842),u)-$f(0.2199999988079071*$f(Math.sin((3.141592653589793*u))))));
}
else {
let u=$f(($f(t-30))/10);
(x=ReefStory.lerp((-0.6299999952316284),0.6499999761581421,ReefStory.smooth(u)));
(y=$f((-0.30000001192092896)-$f(0.1899999976158142*$f(Math.sin((3.141592653589793*u))))));
(z=ReefStory.lerp((-0.17000000178813934),0.029999999329447746,u));
(yaw=(-6.019999980926514));
(pitch=ReefStory.lerp(0,0.07999999821186066,u));
(roll=ReefStory.lerp((-0.12999999523162842),(-0.23999999463558197),ReefStory.smooth(u)));
}
StoryStage.pose_AF_F_F_F_F_F_F_F(out[0],x,y,z,yaw,pitch,roll,1);
let effort=$f($f($f($f(0.47999998927116394+$f(0.07000000029802322*ReefStory.smooth($f(t-19))))-$f(0.46000000834465027*ReefStory.smooth($f(t-23))))+$f(0.3400000035762787*ReefStory.smooth($f(t-26))))-$f(0.15000000596046448*ReefStory.smooth($f(t-29))));
let stroke=$f(effort*$f(Math.sin((t*3.35))));
let sweep=$f(0.09000000357627869*$f(Math.cos((t*3.35))));
for(let side=0;(side<2);side++){
let s=((side===0)?1:-1);
StoryStage.compose(out[(1+side|0)],out[0],0.3499999940395355,(-0.12999999523162842),$f(s*0.3799999952316284),$f(s*sweep),$f(s*($f(stroke+0.03999999910593033))),(-0.09000000357627869),1);
StoryStage.compose(out[(3+side|0)],out[0],(-0.6200000047683716),(-0.14000000059604645),$f(s*0.28999999165534973),$f($f(s*0.04500000178813934)*$f(Math.sin((t*2.7)))),$f($f(s*0.09000000357627869)*$f(Math.sin(((t*2.8)+0.7)))),0.014999999664723873,1);
}
for(let i=0;(i<4);i++){
let a=$f((((t*((0.53+(0.07*i))))+(i*1.7))));
let cx=((i<2)?(-1.25):1.2799999713897705);
let cy=((((i%2)===0)?(-0.4399999976158142):(-0.07000000029802322)));
let fx=$f(cx+$f(0.3400000035762787*$f(Math.cos(a))));
let fy=$f(cy+$f(0.14000000059604645*$f(Math.sin($f(a*0.7200000286102295)))));
let fz=$f((-0.6100000143051147)+$f(0.18000000715255737*$f(Math.sin(a))));
let heading=$f(Math.atan2(((-0.18)*Math.cos(a)),((-0.34)*Math.sin(a))));
StoryStage.pose_AF_F_F_F_F_F_F_F(out[(5+i|0)],fx,fy,fz,heading,$f(0.03999999910593033*$f(Math.cos(a))),0,1);
}
for(let i=0;(i<4);i++){
let u=$f(($f($f(t*0.23999999463558197)+$f(i*0.23899999260902405)))%1);
let size=$f(Math.sin((3.141592653589793*u)));
let bx=$f((((i<2)?(-1.5099999904632568):1.5199999809265137))+$f(0.10000000149011612*$f(Math.sin($f($f(t*0.800000011920929)+i)))));
StoryStage.pose_AF_F_F_F_F_F_F_F(out[(9+i|0)],bx,ReefStory.lerp((-1.059999942779541),1.100000023841858,u),$f((-0.3400000035762787)+$f(((i%2))*0.1599999964237213)),0,0,0,$f(size*0.8999999761581421));
}
StoryStage.pose_AF_F_F_F_F_F_F_F(out[13],1.0299999713897705,(-1.4800000190734863),0.33000001311302185,0,0,$f(0.14000000059604645*$f(Math.sin((t*1.4)))),1);
StoryStage.pose_AF_F_F_F_F_F_F_F(out[14],1.4700000286102295,(-1.4800000190734863),0.25,0.3100000023841858,0,$f(0.11999999731779099*$f(Math.sin(((t*1.4)+0.8)))),1);
let rippleSize=$f(ReefStory.smooth($f(($f(t-23.100000381469727))/0.8999999761581421))*($f(1-ReefStory.smooth($f(($f(t-26))/1.100000023841858)))));
StoryStage.pose_AF_F_F_F_F_F_F_F(out[15],(-1.6299999952316284),1.149999976158142,0.2800000011920929,0,0,0,$f(rippleSize*0.7200000286102295));
}
}
$lazy(ReefStory,[],()=>{});
class BeeStory extends StoryStage {
constructor(){super();}
$fields$BeeStory(){}
$init$BeeStory(){this.$init$StoryStage_I(13);
this.$fields$BeeStory();
this.stems$BeeStory();
BeeStory.bee_Mesh(this._parts[0]);
BeeStory.wing_Mesh_I(this._parts[1],-1);
BeeStory.wing_Mesh_I(this._parts[2],1);
BeeStory.rod_Mesh_D_D_D_D_D_D_D_D_I(this._parts[3],0,0,0,0,(-0.045),0.12,0.02,0.013,7754042);
BeeStory.rod_Mesh_D_D_D_D_D_D_D_D_I(this._parts[3],0,(-0.045),0.12,0,(-0.095),0.2,0.013,0.008,10120261);
BeeStory.flower_Mesh_Bo(this._parts[4],false);
BeeStory.flower_Mesh_Bo(this._parts[5],true);
BeeStory.ball_Mesh_D_D_D_D_D_D_I(this._parts[6],0,0,0,0.056,0.046,0.054,16366935);
BeeStory.ball_Mesh_D_D_D_D_D_D_I(this._parts[6],(-0.017),0.015,0.013,0.018,0.014,0.017,16770728);
BeeStory.pollenBasket(this._parts[7]);
BeeStory.pollenBasket(this._parts[8]);
BeeStory.looseGrains(this._parts[9],0.04);
BeeStory.looseGrains(this._parts[10],0.04);
BeeStory.looseGrains(this._parts[11],0.043);
BeeStory.looseGrains(this._parts[12],0.044);
return this;}
static smooth(x){
let a=Math.max(0,Math.min(1,x));
return $f($f(a*a)*($f(3-$f(2*a))));
}
static lerp(a,b,t){
return $f(a+$f(($f(b-a))*t));
}
animate_F_AAF(t,out){
(t=Math.max(0,Math.min(40,t)));
let x;
let y;
let z;
let yaw;
let pitch;
let flight;
if((t<8)){
let u=BeeStory.smooth($f(t/8));
(x=BeeStory.lerp(0.3799999952316284,(-0.550000011920929),u));
(y=$f(BeeStory.lerp(0.7699999809265137,0.25,u)+$f(0.10000000149011612*$f(Math.sin($f(3.1415927410125732*u))))));
(z=BeeStory.lerp(0.27000001072883606,0.10000000149011612,u));
(yaw=BeeStory.lerp((-0.8799999952316284),$f((-3.1415927410125732)*0.5),u));
(pitch=BeeStory.lerp((-0.05000000074505806),0.23999999463558197,u));
(flight=$f(1-BeeStory.smooth($f(($f(t-6))/2))));
}
else if((t<20)){
let u=BeeStory.smooth($f(($f(t-8))/2));
(x=BeeStory.lerp((-0.550000011920929),(-0.6100000143051147),u));
(y=$f(BeeStory.lerp(0.25,0.20000000298023224,u)+$f(0.01600000075995922*$f(Math.sin($f(t*2.700000047683716))))));
(z=0.10000000149011612);
(yaw=$f($f((-3.1415927410125732)*0.5)+$f(0.04500000178813934*$f(Math.sin($f(t*1.100000023841858))))));
(pitch=$f(0.23999999463558197+$f(0.06499999761581421*u)));
(flight=0);
}
else if((t<25)){
let u=BeeStory.smooth($f(($f(t-20))/5));
(x=BeeStory.lerp((-0.6100000143051147),(-0.9100000262260437),u));
(y=$f($f(0.20000000298023224+$f(0.054999999701976776*u))+$f(0.017999999225139618*$f(Math.sin($f(t*2.0999999046325684))))));
(z=BeeStory.lerp(0.10000000149011612,0.07000000029802322,u));
(yaw=$f((-3.1415927410125732)*0.5));
(pitch=BeeStory.lerp(0.3050000071525574,0.14000000059604645,u));
(flight=$f(BeeStory.smooth($f(($f(t-23))/2))*0.550000011920929));
}
else if((t<32)){
let u=BeeStory.smooth($f(($f(t-25))/7));
(x=BeeStory.lerp((-0.9100000262260437),0.6000000238418579,u));
(y=$f(BeeStory.lerp(0.2549999952316284,0.25999999046325684,u)+$f(0.550000011920929*$f(Math.sin($f(3.1415927410125732*u))))));
(z=$f(0.07000000029802322+$f(0.12999999523162842*$f(Math.sin($f(3.1415927410125732*u))))));
(yaw=BeeStory.lerp($f((-3.1415927410125732)*0.5),$f(3.1415927410125732*0.5),BeeStory.smooth($f(($f(t-25))/3.700000047683716))));
(pitch=$f(BeeStory.lerp(0.14000000059604645,0.2199999988079071,u)-$f(0.10000000149011612*$f(Math.sin($f($f(2*3.1415927410125732)*u))))));
(flight=$f(BeeStory.lerp(0.550000011920929,1,BeeStory.smooth($f(($f(t-25))/1.2000000476837158)))*($f(1-$f(BeeStory.smooth($f(($f(t-30.5))/1.5))*0.75)))));
}
else if((t<37)){
let u=BeeStory.smooth($f(($f(t-32))/5));
(x=BeeStory.lerp(0.6000000238418579,1.0199999809265137,u));
(y=$f(BeeStory.lerp(0.25999999046325684,0.23000000417232513,u)+$f(0.014000000432133675*$f(Math.sin($f(t*2.5999999046325684))))));
(z=BeeStory.lerp(0.07000000029802322,0.05999999865889549,u));
(yaw=$f(3.1415927410125732*0.5));
(pitch=BeeStory.lerp(0.2199999988079071,0.12999999523162842,u));
(flight=$f(0.25*($f(1-u))));
}
else {
let u=BeeStory.smooth($f(($f(t-37))/3));
(x=BeeStory.lerp(1.0199999809265137,0.8700000047683716,u));
(y=BeeStory.lerp(0.23000000417232513,0.5799999833106995,u));
(z=BeeStory.lerp(0.05999999865889549,0.20000000298023224,u));
(yaw=BeeStory.lerp($f(3.1415927410125732*0.5),0.6600000262260437,u));
(pitch=BeeStory.lerp(0.12999999523162842,(-0.10000000149011612),u));
(flight=u);
}
let flutter=$f(($f(0.07999999821186066+$f(0.5600000023841858*flight)))*$f(Math.sin($f($f(2*3.1415927410125732)*($f(5.599999904632568*t))))));
let wingLift=$f($f(0.12999999523162842+$f(0.25999999046325684*flight))+flutter);
let banking=$f($f(0.05999999865889549*flight)*$f(Math.sin($f(t*1.5))));
StoryStage.pose_AF_F_F_F_F_F_F_F(out[0],x,y,z,yaw,pitch,banking,1);
StoryStage.compose(out[1],out[0],(-0.10999999940395355),0.0949999988079071,0.03500000014901161,0,0,(-wingLift),1);
StoryStage.compose(out[2],out[0],0.10999999940395355,0.0949999988079071,0.03500000014901161,0,0,wingLift,1);
let sip=$f(BeeStory.smooth($f(($f(t-9.5))/2))*($f(1-BeeStory.smooth($f(($f(t-18))/2)))));
StoryStage.compose(out[3],out[0],0,(-0.05999999865889549),0.3799999952316284,0,0,0,$f(0.014999999664723873+$f(0.9850000143051147*sip)));
StoryStage.pose_AF_F_F_F_F_F_F_F(out[4],(-1.100000023841858),(-0.07999999821186066),(-0.05999999865889549),0,$f(0.7300000190734863+$f(0.03500000014901161*$f(Math.sin($f(t*1.2000000476837158))))),$f(0.03500000014901161*$f(Math.sin($f(t*0.800000011920929)))),1);
StoryStage.pose_AF_F_F_F_F_F_F_F(out[5],1.100000023841858,(-0.029999999329447746),(-0.03999999910593033),0.18000000715255737,$f(0.7599999904632568+$f(0.03500000014901161*$f(Math.sin($f($f(t*0.949999988079071)+1))))),$f(0.02800000086426735*$f(Math.sin($f($f(t*0.699999988079071)+1)))),1);
StoryStage.compose(out[6],out[4],(-0.04500000178813934),0.0949999988079071,0.07500000298023224,0,0,0,$f(1-$f(0.9399999976158142*BeeStory.smooth($f(($f(t-11))/8)))));
let collect=BeeStory.smooth($f(($f(t-20.100000381469727))/5.099999904632568));
StoryStage.compose(out[7],out[0],(-0.24500000476837158),(-0.20000000298023224),(-0.23000000417232513),0,0,0,$f(0.019999999552965164+$f(0.9800000190734863*collect)));
StoryStage.compose(out[8],out[0],0.24500000476837158,(-0.20000000298023224),(-0.23000000417232513),0,0,0,$f(0.019999999552965164+$f(0.9800000190734863*collect)));
let given=BeeStory.smooth($f(($f(t-34.70000076293945))/3.0999999046325684));
StoryStage.compose(out[12],out[0],0.14499999582767487,(-0.07500000298023224),0.12999999523162842,0,0,0,$f(0.014999999664723873+$f(collect*($f(0.9850000143051147-$f(0.46000000834465027*given))))));
let catchProgress=BeeStory.smooth($f(($f(t-20))/4));
let catchVisible=$f(BeeStory.smooth($f(($f(t-20))/0.800000011920929))*($f(1-BeeStory.smooth($f(($f(t-23.700000762939453))/0.800000011920929)))));
BeeStory.drift(out[9],out[4],(-0.10999999940395355),0.12999999523162842,0.05999999865889549,out[0],0.14499999582767487,(-0.07500000298023224),0.12999999523162842,catchProgress,$f(0.009999999776482582+$f(0.8799999952316284*catchVisible)),0.054999999701976776);
let transferProgress=BeeStory.smooth($f(($f(t-34.5))/2.9000000953674316));
let transferVisible=$f(BeeStory.smooth($f(($f(t-34.5))/0.6000000238418579))*($f(1-BeeStory.smooth($f(($f(t-37))/0.6000000238418579)))));
BeeStory.drift(out[10],out[0],0.14499999582767487,(-0.07500000298023224),0.12999999523162842,out[5],0,0.1599999964237213,0,transferProgress,$f(0.009999999776482582+$f(0.8500000238418579*transferVisible)),0.04500000178813934);
StoryStage.compose(out[11],out[5],0.019999999552965164,0.17000000178813934,0,0,0,0,$f(0.014999999664723873+$f(0.9850000143051147*given)));
}
static drift(out,a,ax,ay,az,b,bx,by,bz,u,scale,arc){
let x=BeeStory.lerp(BeeStory.transform(a,0,ax,ay,az),BeeStory.transform(b,0,bx,by,bz),u);
let y=$f(BeeStory.lerp(BeeStory.transform(a,1,ax,ay,az),BeeStory.transform(b,1,bx,by,bz),u)+$f(arc*$f(Math.sin($f(3.1415927410125732*u)))));
let z=BeeStory.lerp(BeeStory.transform(a,2,ax,ay,az),BeeStory.transform(b,2,bx,by,bz),u);
StoryStage.pose_AF_F_F_F_F_F_F_F(out,x,y,z,$f(3.1415927410125732*u),0,0,scale);
}
static transform(matrix,row,x,y,z){
return $f($f($f($f(matrix[row]*x)+$f(matrix[(4+row|0)]*y))+$f(matrix[(8+row|0)]*z))+matrix[(12+row|0)]);
}
static ball_Mesh_D_D_D_D_D_D_I(m,x,y,z,rx,ry,rz,color){
m.ball_F_F_F_F_F_F_I($f(x),$f(y),$f(z),$f(rx),$f(ry),$f(rz),color);
}
static rod_Mesh_D_D_D_D_D_D_D_D_I(m,x,y,z,bx,by,bz,ra,rb,color){
m.rod_F_F_F_F_F_F_F_F_I($f(x),$f(y),$f(z),$f(bx),$f(by),$f(bz),$f(ra),$f(rb),color);
}
static point_D_D_D(x,y,z){
return Float64Array.of(x,y,z);
}
static tri_Mesh_AD_AD_AD_I(m,a,b,c,color){
m.tri_F_F_F_F_F_F_F_F_F_I($f(a[0]),$f(a[1]),$f(a[2]),$f(b[0]),$f(b[1]),$f(b[2]),$f(c[0]),$f(c[1]),$f(c[2]),color);
}
static quad_Mesh_AD_AD_AD_AD_I(m,a,b,c,d,color){
BeeStory.tri_Mesh_AD_AD_AD_I(m,a,b,c,color);
BeeStory.tri_Mesh_AD_AD_AD_I(m,a,c,d,color);
}
stems$BeeStory(){
this.stalk$BeeStory((-1.100000023841858),(-0.07999999821186066),(-0.05999999865889549),(-0.13));
this.stalk$BeeStory(1.100000023841858,(-0.029999999329447746),(-0.03999999910593033),0.12);
for(let i=0;(i<5);i++){
let x=((-1.75)+(i*0.86));
let z=((-0.67)-(0.18*Math.cos((i*1.7))));
let h=((-0.83)+(0.18*Math.sin(Math.imul(i,2))));
BeeStory.rod_Mesh_D_D_D_D_D_D_D_D_I(this._base,x,(-1.55),z,(x+0.08),h,(z+0.02),0.035,0.014,5540171);
BeeStory.leaf_Mesh_D_D_D_D_D_D_I(this._base,(x+0.035),(-1.25),z,0.25,0.13,(-0.1),i);
BeeStory.leaf_Mesh_D_D_D_D_D_D_I(this._base,(x+0.07),(-1.05),z,(-0.2),0.12,0.12,(i+1|0));
BeeStory.ball_Mesh_D_D_D_D_D_D_I(this._base,(x+0.08),(h+0.07),(z+0.02),0.065,0.09,0.063,15247688);
}
for(let i=0;(i<5);i++){
let x=((-1.68)+(i*0.82));
let z=(0.45+(0.11*Math.sin(i)));
BeeStory.leaf_Mesh_D_D_D_D_D_D_I(this._base,x,(-1.45),z,0.17,0.22,(-0.11),i);
BeeStory.leaf_Mesh_D_D_D_D_D_D_I(this._base,x,(-1.45),z,(-0.15),0.2,0.12,(i+1|0));
}
}
stalk$BeeStory(x,y,z,bend){
let baseX=(x-bend);
let baseZ=(z-0.1);
BeeStory.rod_Mesh_D_D_D_D_D_D_D_D_I(this._base,baseX,(-1.55),baseZ,(baseX+(bend*0.4)),(-0.99),(z-0.06),0.063,0.05,4685635);
BeeStory.rod_Mesh_D_D_D_D_D_D_D_D_I(this._base,(baseX+(bend*0.4)),(-0.99),(z-0.06),x,(-0.5),(z-0.01),0.05,0.04,5805895);
BeeStory.rod_Mesh_D_D_D_D_D_D_D_D_I(this._base,x,(-0.5),(z-0.01),x,y,z,0.04,0.035,6070346);
BeeStory.leaf_Mesh_D_D_D_D_D_D_I(this._base,(x-(bend*0.42)),(-1.08),z,(-0.4),0.3,0.11,1);
BeeStory.leaf_Mesh_D_D_D_D_D_D_I(this._base,x,(-0.8),z,0.43,0.28,0.09,2);
BeeStory.leaf_Mesh_D_D_D_D_D_D_I(this._base,x,(-0.52),z,(-0.31),0.24,(-0.2),0);
BeeStory.leaf_Mesh_D_D_D_D_D_D_I(this._base,x,(-0.3),z,0.22,0.15,(-0.13),3);
}
static leaf_Mesh_D_D_D_D_D_D_I(m,x,y,z,dx,dy,dz,tint){
let length=Math.hypot(dx,dz);
let ux=((-dz)/length);
let uz=(dx/length);
let width=0.12;
let a=BeeStory.point_D_D_D(x,y,z);
let tip=BeeStory.point_D_D_D((x+dx),(y+dy),(z+dz));
let left=BeeStory.point_D_D_D(((x+(dx*0.53))+(ux*width)),(y+(dy*0.57)),((z+(dz*0.53))+(uz*width)));
let right=BeeStory.point_D_D_D(((x+(dx*0.53))-(ux*width)),(y+(dy*0.57)),((z+(dz*0.53))-(uz*width)));
let ridge=BeeStory.point_D_D_D((x+(dx*0.55)),(y+(dy*0.67)),(z+(dz*0.55)));
BeeStory.tri_Mesh_AD_AD_AD_I(m,a,left,ridge,BeeStory._GREENS[(tint%4)]);
BeeStory.tri_Mesh_AD_AD_AD_I(m,left,tip,ridge,BeeStory._GREENS[(tint%4)]);
BeeStory.tri_Mesh_AD_AD_AD_I(m,a,ridge,right,BeeStory._GREENS[(((tint+1|0))%4)]);
BeeStory.tri_Mesh_AD_AD_AD_I(m,right,ridge,tip,BeeStory._GREENS[(((tint+1|0))%4)]);
BeeStory.rod_Mesh_D_D_D_D_D_D_D_D_I(m,x,(y+0.012),z,ridge[0],ridge[1],ridge[2],0.013,0.007,11322475);
}
static flower_Mesh_Bo(m,recipient){
let petals=(recipient?Int32Array.of(16769412,16762451,16767603):Int32Array.of(16761919,16767593,15899193));
BeeStory.ball_Mesh_D_D_D_D_D_D_I(m,0,(-0.015),0,0.185,0.07,0.185,7445315);
for(let i=0;(i<14);i++){
let a=(((2*3.141592653589793)*i)/14);
BeeStory.petal(m,a,(0.6+(0.022*Math.sin((i*1.7)))),0.125,petals[(i%3)]);
if(((i%2)===0))BeeStory.petal(m,(a+0.16),0.42,0.09,16099897);
}
BeeStory.ball_Mesh_D_D_D_D_D_D_I(m,0,0.025,0,0.205,0.065,0.205,11365689);
for(let i=0;(i<13);i++){
let a=(((2*3.141592653589793)*i)/13);
let x=(0.146*Math.cos(a));
let z=(0.146*Math.sin(a));
BeeStory.rod_Mesh_D_D_D_D_D_D_D_D_I(m,x,0.052,z,x,0.108,z,0.014,0.01,12158271);
BeeStory.ball_Mesh_D_D_D_D_D_D_I(m,x,0.112,z,0.034,0.027,0.034,(((i%2)===0)?16766571:16038978));
}
BeeStory.rod_Mesh_D_D_D_D_D_D_D_D_I(m,0,0.04,0,0,0.145,0,0.028,0.023,13867076);
BeeStory.ball_Mesh_D_D_D_D_D_D_I(m,0,0.147,0,0.048,0.029,0.048,15382878);
for(let i=0;(i<4);i++){
let a=$f($f(i*3.1415927410125732)/2);
BeeStory.ball_Mesh_D_D_D_D_D_D_I(m,(0.055*Math.cos(a)),0.085,(0.055*Math.sin(a)),0.026,0.018,0.026,13208117);
}
}
static petal(m,angle,length,width,color){
let dx=Math.cos(angle);
let dz=Math.sin(angle);
let ux=(-dz);
let uz=dx;
let scale=(length/0.6);
let root=BeeStory.point_D_D_D((dx*0.13),0.012,(dz*0.13));
let neck=BeeStory.point_D_D_D(((dx*0.27)*scale),0.045,((dz*0.27)*scale));
let ridge=BeeStory.point_D_D_D(((dx*0.43)*scale),0.065,((dz*0.43)*scale));
let left=BeeStory.point_D_D_D((((dx*0.37)*scale)+(ux*width)),0.02,(((dz*0.37)*scale)+(uz*width)));
let right=BeeStory.point_D_D_D((((dx*0.37)*scale)-(ux*width)),0.02,(((dz*0.37)*scale)-(uz*width)));
let leftTip=BeeStory.point_D_D_D((((dx*0.55)*scale)+((ux*width)*0.6)),0.012,(((dz*0.55)*scale)+((uz*width)*0.6)));
let rightTip=BeeStory.point_D_D_D((((dx*0.55)*scale)-((ux*width)*0.6)),0.012,(((dz*0.55)*scale)-((uz*width)*0.6)));
let tip=BeeStory.point_D_D_D((dx*length),(-0.01),(dz*length));
BeeStory.tri_Mesh_AD_AD_AD_I(m,root,left,neck,color);
BeeStory.tri_Mesh_AD_AD_AD_I(m,root,neck,right,Mesh.mix_I_I_F(color,14060342,0.1599999964237213));
BeeStory.quad_Mesh_AD_AD_AD_AD_I(m,neck,left,leftTip,ridge,color);
BeeStory.quad_Mesh_AD_AD_AD_AD_I(m,right,neck,ridge,rightTip,Mesh.mix_I_I_F(color,14985027,0.12999999523162842));
BeeStory.quad_Mesh_AD_AD_AD_AD_I(m,ridge,leftTip,tip,rightTip,Mesh.mix_I_I_F(color,16772252,0.20000000298023224));
}
static bee_Mesh(m){
BeeStory.stripedAbdomen(m);
BeeStory.ball_Mesh_D_D_D_D_D_D_I(m,0,0,0.01,0.193,0.181,0.235,12024632);
for(let side=-1;(side<=1);(side=$int(side+2))){
for(let i=0;(i<7);i++){
let z=((-0.12)+(i*0.045));
BeeStory.ball_Mesh_D_D_D_D_D_D_I(m,(side*0.138),(0.083+(0.035*Math.sin(i))),z,0.065,0.065,0.055,(((i%2)===0)?15773506:13667127));
}
}
BeeStory.ball_Mesh_D_D_D_D_D_D_I(m,0,0.012,0.265,0.145,0.145,0.157,3746858);
for(let side=-1;(side<=1);(side=$int(side+2))){
BeeStory.ball_Mesh_D_D_D_D_D_D_I(m,(side*0.106),0.04,0.345,0.061,0.084,0.067,2434865);
BeeStory.ball_Mesh_D_D_D_D_D_D_I(m,(side*0.13),0.072,0.383,0.017,0.024,0.016,15325870);
BeeStory.rod_Mesh_D_D_D_D_D_D_D_D_I(m,(side*0.055),0.105,0.35,(side*0.09),0.2,0.41,0.016,0.013,3746858);
BeeStory.rod_Mesh_D_D_D_D_D_D_D_D_I(m,(side*0.09),0.2,0.41,(side*0.148),0.227,0.475,0.013,0.009,3746858);
BeeStory.ball_Mesh_D_D_D_D_D_D_I(m,(side*0.148),0.227,0.475,0.015,0.014,0.015,7426877);
for(let leg=0;(leg<3);leg++){
let z=(0.115-(leg*0.146));
let spread=((leg===2)?0.25:0.22);
let kneeZ=(z+(((leg===0)?0.08:((leg===2)?(-0.08):0))));
BeeStory.rod_Mesh_D_D_D_D_D_D_D_D_I(m,(side*0.105),(-0.095),z,(side*spread),(-0.19),kneeZ,0.024,0.017,3746858);
BeeStory.rod_Mesh_D_D_D_D_D_D_D_D_I(m,(side*spread),(-0.19),kneeZ,(side*((spread+0.053))),(-0.29),(kneeZ+0.035),0.017,0.012,3746858);
BeeStory.rod_Mesh_D_D_D_D_D_D_D_D_I(m,(side*((spread+0.053))),(-0.29),(kneeZ+0.035),(side*((spread+0.073))),(-0.31),(kneeZ+0.09),0.012,0.008,6177840);
}
}
}
static stripedAbdomen(m){
let sides=14;
let rows=12;
let stripes=Int32Array.of(3746858,3746858,15773506,15773506,3746858,3746858,16764502,16764502,3746858,3746858,15773506,3746858);
for(let j=0;(j<rows);j++){
let a=((3.141592653589793*j)/rows);
let b=((3.141592653589793*((j+1|0)))/rows);
let z1=((-0.3)-(0.32*Math.cos(a)));
let z2=((-0.3)-(0.32*Math.cos(b)));
let r1=Math.sin(a);
let r2=Math.sin(b);
for(let i=0;(i<sides);i++){
let u=(((2*3.141592653589793)*i)/sides);
let v=(((2*3.141592653589793)*((i+1|0)))/sides);
let p=BeeStory.point_D_D_D(((0.225*r1)*Math.cos(u)),((0.176*r1)*Math.sin(u)),z1);
let q=BeeStory.point_D_D_D(((0.225*r1)*Math.cos(v)),((0.176*r1)*Math.sin(v)),z1);
let r=BeeStory.point_D_D_D(((0.225*r2)*Math.cos(v)),((0.176*r2)*Math.sin(v)),z2);
let s=BeeStory.point_D_D_D(((0.225*r2)*Math.cos(u)),((0.176*r2)*Math.sin(u)),z2);
if((j>0))BeeStory.tri_Mesh_AD_AD_AD_I(m,p,q,r,stripes[j]);
if(((j+1|0)<rows))BeeStory.tri_Mesh_AD_AD_AD_I(m,p,r,s,stripes[j]);
}
}
}
static wing_Mesh_I(m,sign){
BeeStory.wingBlade(m,sign,0.54,0.07,(-0.24),14477799);
BeeStory.wingBlade(m,sign,0.38,(-0.09),(-0.36),12901857);
}
static wingBlade(m,sign,length,lead,trail,color){
let root=BeeStory.point_D_D_D(0,0,0);
let shoulder=BeeStory.point_D_D_D(((sign*length)*0.46),0.018,lead);
let tip=BeeStory.point_D_D_D((sign*length),0.025,(lead-0.085));
let rear=BeeStory.point_D_D_D(((sign*length)*0.76),(-0.008),trail);
let tail=BeeStory.point_D_D_D(((sign*length)*0.31),0,(trail*0.72));
let ridge=BeeStory.point_D_D_D(((sign*length)*0.48),0.035,(((lead+trail))*0.52));
BeeStory.tri_Mesh_AD_AD_AD_I(m,root,shoulder,ridge,color);
BeeStory.tri_Mesh_AD_AD_AD_I(m,shoulder,tip,ridge,15790044);
BeeStory.tri_Mesh_AD_AD_AD_I(m,tip,rear,ridge,color);
BeeStory.tri_Mesh_AD_AD_AD_I(m,rear,tail,ridge,13755622);
BeeStory.tri_Mesh_AD_AD_AD_I(m,tail,root,ridge,12637912);
BeeStory.rod_Mesh_D_D_D_D_D_D_D_D_I(m,0,0.01,0,ridge[0],(ridge[1]+0.005),ridge[2],0.012,0.008,10335932);
BeeStory.rod_Mesh_D_D_D_D_D_D_D_D_I(m,ridge[0],(ridge[1]+0.006),ridge[2],tip[0],tip[1],tip[2],0.008,0.004,11124934);
BeeStory.rod_Mesh_D_D_D_D_D_D_D_D_I(m,ridge[0],(ridge[1]+0.006),ridge[2],rear[0],rear[1],rear[2],0.007,0.004,11649990);
}
static pollenBasket(m){
BeeStory.ball_Mesh_D_D_D_D_D_D_I(m,0,0,0,0.071,0.061,0.075,16038978);
for(let i=0;(i<5);i++){
let a=(((2*3.141592653589793)*i)/5);
BeeStory.ball_Mesh_D_D_D_D_D_D_I(m,(0.047*Math.cos(a)),0.023,(0.05*Math.sin(a)),0.029,0.025,0.028,(((i%2)===0)?16766571:16038978));
}
}
static looseGrains(m,r){
BeeStory.ball_Mesh_D_D_D_D_D_D_I(m,0,0,0,r,(r*0.79),(r*0.89),16038978);
BeeStory.ball_Mesh_D_D_D_D_D_D_I(m,(r*0.95),(r*0.35),((-r)*0.55),(r*0.62),(r*0.58),(r*0.62),16766571);
BeeStory.ball_Mesh_D_D_D_D_D_D_I(m,((-r)*0.7),((-r)*0.2),(r*0.82),(r*0.68),(r*0.55),(r*0.6),15181876);
BeeStory.ball_Mesh_D_D_D_D_D_D_I(m,(r*0.1),(r*0.9),(r*0.6),(r*0.6),(r*0.52),(r*0.55),16768887);
}
}
$lazy(BeeStory,['_GREENS'],()=>{BeeStory._GREENS=Int32Array.of(5149516,6862429,4097874,9616984);
});
class DayStory extends StoryStage {
constructor(){super();this._axis$DayStory=null;}
$fields$DayStory(){this._axis$DayStory=new Float32Array(16);
}
$init$DayStory(){this.$init$StoryStage_I(3);
this.$fields$DayStory();
let globe=this._parts[0];
AtlasGlobe.draw_Mesh_String(globe,"spinning");
for(let i=0;(i<globe._size);(i=$int(i+6))){
(globe._data[(i+1|0)]-=1.100000023841858);
let land=(globe._data[(i+3|0)]>0.23999999463558197);
let ice=(globe._data[(i+3|0)]>0.6600000262260437);
(globe._data[(i+3|0)]=(ice?0.9599999785423279:(land?0.30000001192092896:0.07000000029802322)));
(globe._data[(i+4|0)]=(ice?1:(land?0.8100000023841858:0.5400000214576721)));
(globe._data[(i+5|0)]=(ice?1:(land?0.550000011920929:0.9100000262260437)));
}
this._parts[1].ball_F_F_F_F_F_F_I(0,0,0,0.09799999743700027,0.09799999743700027,0.09799999743700027,16776436);
this._parts[1].ball_F_F_F_F_F_F_I(0,0,0.052000001072883606,0.0820000022649765,0.0820000022649765,0.0820000022649765,16724574);
this._base.ball_F_F_F_F_F_F_I((-1.559999942779541),0,0,0.4749999940395355,0.4749999940395355,0.4749999940395355,16761900);
this._base.ball_F_F_F_F_F_F_I($f((-1.559999942779541)+0.03500000014901161),0.054999999701976776,0.0949999988079071,0.38499999046325684,0.38999998569488525,0.38999998569488525,16769622);
for(let i=0;(i<18);i++){
let a=$f($f(6.2831854820251465*i)/18);
let x=$f(Math.cos(a));
let y=$f(Math.sin(a));
let r=(((i%2)===0)?0.7400000095367432:0.6200000047683716);
this._base.rod_F_F_F_F_F_F_F_F_I($f((-1.559999942779541)+$f(0.46000000834465027*x)),$f(0.46000000834465027*y),0,$f((-1.559999942779541)+$f(r*x)),$f(r*y),0,0.06199999898672104,0.007000000216066837,16757298);
}
for(let i=-1;(i<=1);i++){
let y=$f(i*0.3199999928474426);
this._parts[2].rod_F_F_F_F_F_F_F_F_I(0,y,0,0.15000000596046448,y,0,0.017999999225139618,0.017999999225139618,16772502);
this._parts[2].rod_F_F_F_F_F_F_F_F_I(0.14000000059604645,y,0,0.23999999463558197,y,0,0.04600000008940697,0.0010000000474974513,16772502);
}
StoryStage.pose_AF_F_F_F_F_F_F_F(this._axis$DayStory,0.8199999928474426,0,0,0,0.8600000143051147,0,1);
return this;}
animate_F_AAF(t,out){
let spin=$f(6.2831854820251465*($f($f(t/40)-0.25)));
StoryStage.compose(out[0],this._axis$DayStory,0,0,0,spin,0,0,1);
let x=$f(0.6848999857902527*$f(Math.sin(spin)));
let z=$f(0.6848999857902527*$f(Math.cos(spin)));
StoryStage.compose(out[1],this._axis$DayStory,x,0.8779000043869019,z,0,(-0.8600000143051147),0,1);
let phase=$f(($f(t/2.5))%1);
let size=$f(Math.sin((phase*3.141592653589793)));
StoryStage.pose_AF_F_F_F_F_F_F_F(out[2],$f((-0.9599999785423279)+$f(0.6299999952316284*phase)),0,0,0,0,0,1);
(out[2][0]=(out[2][10]=size));
}
}
$lazy(DayStory,[],()=>{});
class MakeStory extends StoryStage {
constructor(){super();this._kind$MakeStory=0;this._ranges$MakeStory=null;this._always$MakeStory=null;this._wobble$MakeStory=null;}
$fields$MakeStory(){}
$init$MakeStory_I(kind){this.$init$StoryStage_I(MakeStory.count_I(kind));
this.$fields$MakeStory();
(this._kind$MakeStory=kind);
(this._always$MakeStory=new Array(this._parts.length).fill(false));
(this._always$MakeStory[0]=true);
(this._wobble$MakeStory=new Float32Array(this._parts.length));
MakeStory.sky_Mesh(this._parts[0]);
switch(kind){
case 0:(this._ranges$MakeStory=Int32Array.of(1,4,8,11,14));
(this._wobble$MakeStory[1]=(this._wobble$MakeStory[2]=(this._wobble$MakeStory[3]=0.5)));
this.breadScene$MakeStory();
break;
case 1:(this._ranges$MakeStory=Int32Array.of(1,3,5,8,11));
(this._wobble$MakeStory[1]=0.4000000059604645);
this.paperScene$MakeStory();
break;
case 2:(this._ranges$MakeStory=Int32Array.of(1,3,5,8,11));
(this._wobble$MakeStory[7]=0.800000011920929);
this.woolScene$MakeStory();
break;
case 3:(this._ranges$MakeStory=Int32Array.of(1,4,7,11,14));
(this._wobble$MakeStory[2]=(this._wobble$MakeStory[3]=(this._wobble$MakeStory[8]=(this._wobble$MakeStory[9]=0.699999988079071))));
this.honeyScene$MakeStory();
break;
case 4:(this._ranges$MakeStory=Int32Array.of(1,4,8,11,14));
this.cheeseScene$MakeStory();
break;
default:throw new Error(("Unknown making story "+$s(kind)));
}
return this;}
static count_I(kind){
switch(kind){
case 0:case 3:case 4:return 14;
default:return 11;
}
}
static ball_Mesh_D_D_D_D_D_D_I(m,x,y,z,rx,ry,rz,c){
m.ball_F_F_F_F_F_F_I($f(x),$f(y),$f(z),$f(rx),$f(ry),$f(rz),c);
}
static box_Mesh_D_D_D_D_D_D_I(m,x,y,z,w,h,d,c){
m.box_F_F_F_F_F_F_I($f(x),$f(y),$f(z),$f(w),$f(h),$f(d),c);
}
static rod_Mesh_D_D_D_D_D_D_D_D_I(m,x,y,z,bx,by,bz,ra,rb,c){
m.rod_F_F_F_F_F_F_F_F_I($f(x),$f(y),$f(z),$f(bx),$f(by),$f(bz),$f(ra),$f(rb),c);
}
static ground_Mesh(m){
MakeStory.box_Mesh_D_D_D_D_D_D_I(m,0,(-0.86),0,3.4,0.2,1.5,(-2510241));
}
static sky_Mesh(m){
MakeStory.ball_Mesh_D_D_D_D_D_D_I(m,1.28,0.66,(-0.35),0.17,0.17,0.12,-670398);
for(let i=0;(i<10);i++){
let a=(((2*3.141592653589793)*i)/10);
MakeStory.rod_Mesh_D_D_D_D_D_D_D_D_I(m,(1.28+(0.27*Math.cos(a))),(0.66+(0.27*Math.sin(a))),(-0.35),(1.28+(0.4*Math.cos(a))),(0.66+(0.4*Math.sin(a))),(-0.35),0.03,0.012,-11930);
}
}
breadScene$MakeStory(){
MakeStory.ground_Mesh(this._base);
for(let i=0;(i<9);i++){
let x=((-1.05)+(i*0.26));
MakeStory.rod_Mesh_D_D_D_D_D_D_D_D_I(this._parts[1],x,(-0.76),(-0.05),(x+((((i%2)===0)?0.04:(-0.03)))),(-0.1),0,0.035,0.015,13215806);
MakeStory.ball_Mesh_D_D_D_D_D_D_I(this._parts[1],(x+((((i%2)===0)?0.04:(-0.03)))),(-0.04),0,0.085,0.19,0.07,15254866);
MakeStory.rod_Mesh_D_D_D_D_D_D_D_D_I(this._parts[1],x,(-0.52),(-0.02),(x+((((i%2)===0)?0.12:(-0.1)))),(-0.4),0.02,0.03,0.008,10335050);
}
MakeStory.box_Mesh_D_D_D_D_D_D_I(this._parts[2],0,(-0.78),(-0.28),2.8,0.12,0.3,12558396);
for(let i=0;(i<4);i++){
let x=(1.02+(i*0.17));
MakeStory.rod_Mesh_D_D_D_D_D_D_D_D_I(this._parts[3],x,(-0.76),(-0.22),(x+((((i%2)===0)?0.05:(-0.04)))),(-0.2),(-0.2),0.03,0.012,12165706);
MakeStory.ball_Mesh_D_D_D_D_D_D_I(this._parts[3],(x+((((i%2)===0)?0.05:(-0.04)))),(-0.14),(-0.2),0.07,0.16,0.06,14268492);
}
MakeStory.rod_Mesh_D_D_D_D_D_D_D_D_I(this._parts[4],0,(-0.48),(-0.05),0,0.18,(-0.05),0.46,0.46,10131600);
MakeStory.rod_Mesh_D_D_D_D_D_D_D_D_I(this._parts[4],0,0.18,(-0.05),0,0.3,(-0.05),0.4,0.36,8355189);
MakeStory.rod_Mesh_D_D_D_D_D_D_D_D_I(this._parts[4],0,(-0.48),(-0.05),0,0.3,(-0.05),0.09,0.09,6117970);
MakeStory.ball_Mesh_D_D_D_D_D_D_I(this._parts[5],0.86,(-0.4),0.05,0.34,0.4,0.28,15259052);
MakeStory.box_Mesh_D_D_D_D_D_D_I(this._parts[5],0.86,(-0.02),0.05,0.26,0.12,0.2,14271120);
MakeStory.rod_Mesh_D_D_D_D_D_D_D_D_I(this._parts[6],(-0.86),(-0.52),0.08,(-0.86),(-0.46),0.08,0.4,0.34,8366532);
MakeStory.ball_Mesh_D_D_D_D_D_D_I(this._parts[6],(-0.86),(-0.32),0.08,0.34,0.16,0.3,15918793);
MakeStory.ball_Mesh_D_D_D_D_D_D_I(this._parts[7],(-0.72),(-0.26),0.16,0.1,0.06,0.09,16777215);
MakeStory.rod_Mesh_D_D_D_D_D_D_D_D_I(this._parts[8],0,(-0.5),0.05,0,(-0.34),0.05,0.5,0.56,7314360);
MakeStory.ball_Mesh_D_D_D_D_D_D_I(this._parts[8],0,(-0.28),0.05,0.42,0.24,0.42,15784360);
MakeStory.box_Mesh_D_D_D_D_D_D_I(this._parts[8],0,(-0.14),0.05,0.8,0.06,0.8,11129576);
MakeStory.box_Mesh_D_D_D_D_D_D_I(this._parts[9],0.98,(-0.38),(-0.15),0.62,0.9,0.66,8014389);
MakeStory.box_Mesh_D_D_D_D_D_D_I(this._parts[9],0.98,(-0.72),(-0.15),0.78,0.18,0.8,6109224);
MakeStory.box_Mesh_D_D_D_D_D_D_I(this._parts[9],0.98,(-0.26),0.2,0.42,0.3,0.04,2759190);
MakeStory.box_Mesh_D_D_D_D_D_D_I(this._parts[9],0.98,(-0.26),0.22,0.3,0.16,0.04,16747310);
MakeStory.ball_Mesh_D_D_D_D_D_D_I(this._parts[10],0.98,(-0.26),0.27,0.12,0.1,0.04,16765286);
MakeStory.box_Mesh_D_D_D_D_D_D_I(this._parts[11],0,(-0.7),0.05,1.55,0.12,0.85,(-7710148));
MakeStory.ball_Mesh_D_D_D_D_D_D_I(this._parts[12],0,(-0.4),0.05,0.62,0.34,0.36,13208139);
MakeStory.ball_Mesh_D_D_D_D_D_D_I(this._parts[12],0,(-0.28),0.06,0.54,0.28,0.32,14524253);
for(let i=-2;(i<=2);i++){
MakeStory.rod_Mesh_D_D_D_D_D_D_D_D_I(this._parts[12],((i*0.17)-0.05),(-0.12),0.3,((i*0.17)+0.1),(-0.04),0.3,0.038,0.022,15910268);
}
MakeStory.box_Mesh_D_D_D_D_D_D_I(this._parts[13],0,(-0.6),0.44,1.2,0.05,0.08,15259052);
}
paperScene$MakeStory(){
MakeStory.ground_Mesh(this._base);
MakeStory.rod_Mesh_D_D_D_D_D_D_D_D_I(this._parts[1],(-0.78),(-0.76),(-0.05),(-0.78),0.42,(-0.05),0.17,0.12,8014389);
MakeStory.ball_Mesh_D_D_D_D_D_D_I(this._parts[1],(-0.78),0.58,(-0.05),0.55,0.42,0.5,(-10506674));
MakeStory.ball_Mesh_D_D_D_D_D_D_I(this._parts[1],(-0.48),0.36,0.05,0.34,0.3,0.34,5020228);
MakeStory.box_Mesh_D_D_D_D_D_D_I(this._parts[2],0.48,(-0.66),0.02,0.95,0.22,0.3,(-7710148));
MakeStory.rod_Mesh_D_D_D_D_D_D_D_D_I(this._parts[2],0.05,(-0.66),0.06,0.95,(-0.66),0.06,0.11,0.11,7160108);
MakeStory.rod_Mesh_D_D_D_D_D_D_D_D_I(this._parts[2],0.05,(-0.6),0.06,0.95,(-0.6),0.06,0.11,0.11,11105104);
for(let i=0;(i<7);i++){
MakeStory.box_Mesh_D_D_D_D_D_D_I(this._parts[3],(0.72+(((i%3))*0.18)),((-0.66)+(((i/3|0))*0.1)),0.1,0.17,0.07,0.12,13805688);
}
MakeStory.rod_Mesh_D_D_D_D_D_D_D_D_I(this._parts[4],0,(-0.52),0.05,0,(-0.16),0.05,0.54,0.6,7314360);
MakeStory.ball_Mesh_D_D_D_D_D_D_I(this._parts[4],0,(-0.12),0.05,0.46,0.16,0.46,15327949);
MakeStory.rod_Mesh_D_D_D_D_D_D_D_D_I(this._parts[4],0,(-0.18),0.05,0,0.22,0.05,0.07,0.07,12159572);
MakeStory.box_Mesh_D_D_D_D_D_D_I(this._parts[4],(-0.2),0.2,0.3,0.36,0.07,0.07,12159572);
MakeStory.rod_Mesh_D_D_D_D_D_D_D_D_I(this._parts[4],0,(-0.26),0.4,0,0.08,0.4,0.06,0.04,16777215);
MakeStory.box_Mesh_D_D_D_D_D_D_I(this._parts[5],0,(-0.22),0.05,1.05,0.08,0.72,12159572);
MakeStory.box_Mesh_D_D_D_D_D_D_I(this._parts[5],(-0.5),(-0.22),0.05,0.1,0.1,0.72,10647108);
MakeStory.box_Mesh_D_D_D_D_D_D_I(this._parts[5],0.5,(-0.22),0.05,0.1,0.1,0.72,10647108);
MakeStory.box_Mesh_D_D_D_D_D_D_I(this._parts[6],0,(-0.2),0.05,0.88,0.03,0.56,15134448);
for(let i=-2;(i<=2);i++){
MakeStory.ball_Mesh_D_D_D_D_D_D_I(this._parts[6],(i*0.16),(-0.28),0.1,0.035,0.06,0.035,9422568);
MakeStory.ball_Mesh_D_D_D_D_D_D_I(this._parts[6],((i*0.16)+0.05),(-0.42),0.1,0.028,0.05,0.028,9422568);
}
MakeStory.rod_Mesh_D_D_D_D_D_D_D_D_I(this._parts[7],0.92,(-0.72),0.05,0.92,(-0.44),0.05,0.26,0.3,7314360);
MakeStory.ball_Mesh_D_D_D_D_D_D_I(this._parts[7],0.92,(-0.44),0.05,0.24,0.05,0.24,9422568);
MakeStory.box_Mesh_D_D_D_D_D_D_I(this._parts[8],(-0.72),(-0.5),0.05,0.74,0.14,0.7,9067068);
MakeStory.box_Mesh_D_D_D_D_D_D_I(this._parts[8],(-0.72),(-0.42),0.05,0.58,0.04,0.54,14214376);
MakeStory.box_Mesh_D_D_D_D_D_D_I(this._parts[9],(-0.72),(-0.12),0.05,0.58,0.04,0.54,(-527384));
for(let i=0;(i<4);i++)MakeStory.box_Mesh_D_D_D_D_D_D_I(this._parts[10],0.58,((-0.68)+(i*0.09)),0.05,0.76,0.06,0.58,(((i%2)===0)?(-527384):15133934));
MakeStory.box_Mesh_D_D_D_D_D_D_I(this._parts[10],0.58,(-0.52),0.05,0.2,0.12,0.16,9418439);
}
woolScene$MakeStory(){
this._base.box_F_F_F_F_F_F_I(0,(-0.8600000143051147),0,3.4000000953674316,0.20000000298023224,1.5,-7949441);
this.sheep$MakeStory(this._parts[1],false);
for(let i=0;(i<5);i++)MakeStory.rod_Mesh_D_D_D_D_D_D_D_D_I(this._parts[2],((-1.2)+(i*0.6)),(-0.76),0.16,((-1.15)+(i*0.6)),(-0.58),0.16,0.03,0.01,5020228);
this.sheep$MakeStory(this._parts[3],true);
MakeStory.ball_Mesh_D_D_D_D_D_D_I(this._parts[4],0.1,(-0.68),0.2,0.62,0.22,0.4,15919830);
MakeStory.ball_Mesh_D_D_D_D_D_D_I(this._parts[4],(-0.36),(-0.62),0.22,0.3,0.18,0.26,15261640);
MakeStory.ball_Mesh_D_D_D_D_D_D_I(this._parts[4],0.52,(-0.64),0.2,0.28,0.17,0.24,15261640);
MakeStory.rod_Mesh_D_D_D_D_D_D_D_D_I(this._parts[5],(-0.74),(-0.56),0.05,(-0.74),(-0.4),0.05,0.48,0.56,12159572);
MakeStory.ball_Mesh_D_D_D_D_D_D_I(this._parts[5],(-0.74),(-0.4),0.05,0.42,0.26,0.42,15919830);
MakeStory.ball_Mesh_D_D_D_D_D_D_I(this._parts[5],(-0.58),(-0.32),0.16,0.22,0.18,0.2,15261640);
LittleModels.ring_Mesh_D_D_D_D_D_I(this._parts[6],0.72,(-0.18),0.05,0.38,0.07,12159572);
MakeStory.rod_Mesh_D_D_D_D_D_D_D_D_I(this._parts[6],0.72,(-0.18),0.05,0.72,(-0.18),0.05,0.38,0.38,13280362);
MakeStory.rod_Mesh_D_D_D_D_D_D_D_D_I(this._parts[6],0.72,(-0.7),0.05,0.72,(-0.18),0.05,0.05,0.04,(-7710148));
MakeStory.rod_Mesh_D_D_D_D_D_D_D_D_I(this._parts[6],(-0.1),(-0.46),0.1,1.12,(-0.1),0.1,0.018,0.018,14275782);
MakeStory.ball_Mesh_D_D_D_D_D_D_I(this._parts[7],0.18,(-0.44),0.1,0.2,0.2,0.2,4161476);
MakeStory.ball_Mesh_D_D_D_D_D_D_I(this._parts[8],(-0.72),(-0.46),0.05,0.34,0.34,0.34,4161476);
MakeStory.rod_Mesh_D_D_D_D_D_D_D_D_I(this._parts[8],(-0.72),(-0.46),0.05,(-0.46),(-0.1),0.15,0.02,0.02,8827872);
MakeStory.box_Mesh_D_D_D_D_D_D_I(this._parts[9],0.42,(-0.28),0.05,0.68,0.78,0.3,4161476);
MakeStory.box_Mesh_D_D_D_D_D_D_I(this._parts[9],(-0.02),(-0.18),0.05,0.28,0.48,0.26,4161476);
MakeStory.box_Mesh_D_D_D_D_D_D_I(this._parts[9],0.86,(-0.18),0.05,0.28,0.48,0.26,4161476);
MakeStory.box_Mesh_D_D_D_D_D_D_I(this._parts[9],0.42,0.14,0.05,0.32,0.12,0.22,2973593);
for(let i=0;(i<3);i++)MakeStory.box_Mesh_D_D_D_D_D_D_I(this._parts[9],0.42,((-0.06)-(i*0.18)),0.21,0.62,0.04,0.02,8827872);
MakeStory.box_Mesh_D_D_D_D_D_D_I(this._parts[10],0.42,0.2,0.05,0.34,0.14,0.24,2973593);
}
sheep$MakeStory(m,sheared){
if(!sheared){
MakeStory.ball_Mesh_D_D_D_D_D_D_I(m,0,(-0.42),0,0.52,0.4,0.36,15919830);
MakeStory.ball_Mesh_D_D_D_D_D_D_I(m,(-0.3),(-0.38),0.12,0.22,0.2,0.2,16512486);
MakeStory.ball_Mesh_D_D_D_D_D_D_I(m,0.28,(-0.44),0.1,0.24,0.2,0.22,15261640);
MakeStory.ball_Mesh_D_D_D_D_D_D_I(m,0,(-0.14),0,0.3,0.2,0.28,16512486);
}
MakeStory.ball_Mesh_D_D_D_D_D_D_I(m,(-0.44),(-0.42),0.12,0.19,0.22,0.19,4866105);
MakeStory.ball_Mesh_D_D_D_D_D_D_I(m,(-0.52),(-0.36),0.26,0.05,0.05,0.04,1774866);
MakeStory.rod_Mesh_D_D_D_D_D_D_D_D_I(m,(-0.32),(-0.62),0.06,(-0.32),(-0.76),0.06,0.055,0.045,4866105);
MakeStory.rod_Mesh_D_D_D_D_D_D_D_D_I(m,0.3,(-0.62),0.06,0.3,(-0.76),0.06,0.055,0.045,4866105);
MakeStory.rod_Mesh_D_D_D_D_D_D_D_D_I(m,0.3,(-0.62),(-0.1),0.3,(-0.76),(-0.1),0.055,0.045,4866105);
MakeStory.rod_Mesh_D_D_D_D_D_D_D_D_I(m,(-0.32),(-0.62),(-0.1),(-0.32),(-0.76),(-0.1),0.055,0.045,4866105);
}
honeyScene$MakeStory(){
this._base.box_F_F_F_F_F_F_I(0,(-0.8600000143051147),0,3.4000000953674316,0.20000000298023224,1.5,-8409502);
MakeStory.rod_Mesh_D_D_D_D_D_D_D_D_I(this._parts[1],(-0.52),(-0.76),0,(-0.52),(-0.1),0,0.045,0.03,5020228);
MakeStory.ball_Mesh_D_D_D_D_D_D_I(this._parts[1],(-0.52),(-0.3),0,0.2,0.09,0.18,5020228);
for(let i=0;(i<6);i++){
let a=(((2*3.141592653589793)*i)/6);
MakeStory.ball_Mesh_D_D_D_D_D_D_I(this._parts[1],((-0.52)+(0.26*Math.cos(a))),((-0.02)+(0.06*Math.sin(a))),(0.04+(0.18*Math.sin(a))),0.16,0.08,0.16,(((i%2)===0)?15764149:16233679));
}
MakeStory.ball_Mesh_D_D_D_D_D_D_I(this._parts[1],(-0.52),(-0.02),0.1,0.13,0.1,0.13,(-11930));
this.bee_Mesh_D_D_D_D$MakeStory(this._parts[2],(-0.05),(-0.12),0.12,1);
this.wing_Mesh_D_D_D_D$MakeStory(this._parts[3],0.2,0.1,0.32,1);
MakeStory.ball_Mesh_D_D_D_D_D_D_I(this._parts[3],(-0.05),0.02,0.28,0.09,0.06,0.05,13625071);
MakeStory.box_Mesh_D_D_D_D_D_D_I(this._parts[4],0,(-0.44),0,0.92,0.68,0.56,15784360);
MakeStory.box_Mesh_D_D_D_D_D_D_I(this._parts[4],0,(-0.72),0,1.02,0.08,0.66,9067068);
MakeStory.box_Mesh_D_D_D_D_D_D_I(this._parts[4],0,0.02,0,1.04,0.1,0.66,9067068);
MakeStory.box_Mesh_D_D_D_D_D_D_I(this._parts[4],0,(-0.3),0.3,0.3,0.1,0.04,4863268);
MakeStory.box_Mesh_D_D_D_D_D_D_I(this._parts[5],0,(-0.36),0.28,0.78,0.56,0.06,14267487);
for(let r=0;(r<3);r++){
for(let c=0;(c<4);c++){
MakeStory.ball_Mesh_D_D_D_D_D_D_I(this._parts[5],((-0.27)+(c*0.18)),((-0.14)-(r*0.18)),0.32,0.08,0.08,0.035,(((((r+c|0))%2)===0)?15906364:16764502));
}
}
this.bee_Mesh_D_D_D_D$MakeStory(this._parts[6],(-0.8),(-0.56),0.3,0.85);
this.wing_Mesh_D_D_D_D$MakeStory(this._parts[6],(-0.68),(-0.4),0.42,0.85);
MakeStory.box_Mesh_D_D_D_D_D_D_I(this._parts[7],0,(-0.36),0.28,0.78,0.56,0.06,14267487);
for(let r=0;(r<3);r++)for(let c=0;(c<4);c++)MakeStory.ball_Mesh_D_D_D_D_D_D_I(this._parts[7],((-0.27)+(c*0.18)),((-0.14)-(r*0.18)),0.32,0.085,0.085,0.04,15906364);
this.bee_Mesh_D_D_D_D$MakeStory(this._parts[8],(-0.72),(-0.12),0.3,0.85);
this.wing_Mesh_D_D_D_D$MakeStory(this._parts[8],(-0.6),0.06,0.42,0.85);
MakeStory.box_Mesh_D_D_D_D_D_D_I(this._parts[8],(-0.86),0.06,0.4,0.16,0.025,0.08,14477799);
this.bee_Mesh_D_D_D_D$MakeStory(this._parts[9],0.7,(-0.16),0.3,0.85);
this.wing_Mesh_D_D_D_D$MakeStory(this._parts[9],0.82,0.02,0.42,0.85);
MakeStory.box_Mesh_D_D_D_D_D_D_I(this._parts[9],0.56,0.02,0.4,0.16,0.025,0.08,14477799);
for(let i=0;(i<4);i++)MakeStory.rod_Mesh_D_D_D_D_D_D_D_D_I(this._parts[10],((-0.18)+(i*0.12)),(-0.44),0.4,((-0.18)+(i*0.12)),(-0.58),0.44,0.012,0.008,12575730);
MakeStory.rod_Mesh_D_D_D_D_D_D_D_D_I(this._parts[11],0,(-0.46),0.05,0,0.06,0.05,0.46,0.42,15906364);
MakeStory.rod_Mesh_D_D_D_D_D_D_D_D_I(this._parts[11],0,0.06,0.05,0,0.26,0.05,0.4,0.4,(-11930));
MakeStory.box_Mesh_D_D_D_D_D_D_I(this._parts[11],0,0.34,0.05,0.74,0.14,0.74,12157486);
MakeStory.box_Mesh_D_D_D_D_D_D_I(this._parts[12],0,(-0.16),0.46,0.5,0.36,0.03,16773314);
for(let i=0;(i<2);i++)MakeStory.ball_Mesh_D_D_D_D_D_D_I(this._parts[12],((-0.09)+(i*0.18)),(-0.16),0.49,0.05,0.055,0.02,8014364);
MakeStory.rod_Mesh_D_D_D_D_D_D_D_D_I(this._parts[13],0.58,(-0.72),0.1,0.58,0.18,0.1,0.045,0.035,14262858);
for(let i=0;(i<3);i++)MakeStory.ball_Mesh_D_D_D_D_D_D_I(this._parts[13],0.58,(0.28-(i*0.14)),0.1,(0.1-(i*0.01)),0.08,0.1,16764502);
}
bee_Mesh_D_D_D_D$MakeStory(m,x,y,z,s){
MakeStory.ball_Mesh_D_D_D_D_D_D_I(m,x,y,z,(0.16*s),(0.11*s),(0.12*s),15906364);
MakeStory.ball_Mesh_D_D_D_D_D_D_I(m,(x-(0.05*s)),y,(z+(0.1*s)),(0.035*s),(0.1*s),(0.1*s),3090980);
MakeStory.ball_Mesh_D_D_D_D_D_D_I(m,(x+(0.05*s)),y,(z+(0.1*s)),(0.035*s),(0.1*s),(0.1*s),3090980);
MakeStory.ball_Mesh_D_D_D_D_D_D_I(m,(x+(0.15*s)),(y+0.01),z,(0.08*s),(0.07*s),(0.07*s),3746858);
}
wing_Mesh_D_D_D_D$MakeStory(m,x,y,z,s){
m.tri_F_F_F_F_F_F_F_F_F_I($f(x),$f(y),$f(z),$f(((x-(0.12*s)))),$f(((y+(0.22*s)))),$f(z),$f(((x+(0.22*s)))),$f(((y+(0.16*s)))),$f(z),14477799);
}
cheeseScene$MakeStory(){
this._base.box_F_F_F_F_F_F_I(0,(-0.8600000143051147),0,3.4000000953674316,0.20000000298023224,1.5,-6307734);
this.cow$MakeStory(this._parts[1]);
MakeStory.rod_Mesh_D_D_D_D_D_D_D_D_I(this._parts[2],(-0.86),(-0.76),0.22,(-0.86),(-0.5),0.22,0.18,0.2,13029592);
MakeStory.ball_Mesh_D_D_D_D_D_D_I(this._parts[2],(-0.86),(-0.48),0.22,0.22,0.06,0.22,16249832);
MakeStory.rod_Mesh_D_D_D_D_D_D_D_D_I(this._parts[2],(-0.86),(-0.46),0.22,(-0.86),(-0.34),0.22,0.19,0.16,10465469);
for(let i=0;(i<5);i++){
let x=((-0.92)+(i*0.22));
MakeStory.rod_Mesh_D_D_D_D_D_D_D_D_I(this._parts[3],x,(-0.76),0.26,(x+((((i%2)===0)?0.04:(-0.04)))),(-0.56),0.26,0.025,0.01,5020228);
if(((i%2)===0))MakeStory.ball_Mesh_D_D_D_D_D_D_I(this._parts[3],(x+0.04),(-0.52),0.26,0.05,0.05,0.05,15764149);
}
MakeStory.rod_Mesh_D_D_D_D_D_D_D_D_I(this._parts[4],0,(-0.6),0.05,0,(-0.18),0.05,0.58,0.62,9411491);
MakeStory.ball_Mesh_D_D_D_D_D_D_I(this._parts[4],0,(-0.18),0.05,0.52,0.08,0.52,16249832);
for(let i=0;(i<5);i++)MakeStory.ball_Mesh_D_D_D_D_D_D_I(this._parts[5],((-0.26)+(i*0.13)),(-0.12),(0.05+(((i%2))*0.12)),0.07,0.05,0.07,16776690);
MakeStory.box_Mesh_D_D_D_D_D_D_I(this._parts[6],0.92,(-0.28),0.1,0.16,0.3,0.14,8366532);
MakeStory.box_Mesh_D_D_D_D_D_D_I(this._parts[6],0.92,(-0.1),0.1,0.1,0.07,0.08,16249832);
MakeStory.box_Mesh_D_D_D_D_D_D_I(this._parts[7],(-0.92),(-0.66),0.05,0.38,0.28,0.38,8014389);
MakeStory.box_Mesh_D_D_D_D_D_D_I(this._parts[7],(-0.92),(-0.5),0.05,0.3,0.04,0.3,16747310);
MakeStory.ball_Mesh_D_D_D_D_D_D_I(this._parts[7],(-0.92),(-0.54),0.05,0.1,0.1,0.06,16765286);
MakeStory.box_Mesh_D_D_D_D_D_D_I(this._parts[8],0,(-0.7),0.05,1.1,0.12,0.9,(-7710148));
for(let i=0;(i<2);i++)MakeStory.rod_Mesh_D_D_D_D_D_D_D_D_I(this._parts[8],((-0.3)+(i*0.6)),(-0.64),0.05,((-0.3)+(i*0.6)),(-0.06),0.05,0.05,0.05,9067068);
MakeStory.box_Mesh_D_D_D_D_D_D_I(this._parts[8],0,(-0.04),0.05,1,0.12,0.8,9067068);
MakeStory.rod_Mesh_D_D_D_D_D_D_D_D_I(this._parts[9],0,(-0.62),0.05,0,(-0.16),0.05,0.44,0.44,16249832);
MakeStory.rod_Mesh_D_D_D_D_D_D_D_D_I(this._parts[9],0,(-0.38),0.05,0,(-0.16),0.05,0.42,0.42,16776690);
for(let i=0;(i<3);i++)MakeStory.ball_Mesh_D_D_D_D_D_D_I(this._parts[10],((-0.2)+(i*0.2)),(-0.66),0.38,0.05,0.06,0.04,14478580);
MakeStory.rod_Mesh_D_D_D_D_D_D_D_D_I(this._parts[11],0,(-0.56),0.05,0,(-0.1),0.05,0.62,0.62,(-11930));
MakeStory.rod_Mesh_D_D_D_D_D_D_D_D_I(this._parts[11],0,(-0.1),0.05,0,0.04,0.05,0.58,0.55,16241498);
for(let i=0;(i<6);i++){
let a=(((2*3.141592653589793)*i)/6);
MakeStory.ball_Mesh_D_D_D_D_D_D_I(this._parts[11],(0.34*Math.cos(a)),0.05,((0.34*Math.sin(a))+0.05),0.09,0.025,0.09,14723374);
}
MakeStory.m3Slice(this._parts[12]);
MakeStory.rod_Mesh_D_D_D_D_D_D_D_D_I(this._parts[13],(-0.9),(-0.66),0.05,(-0.9),0.3,0.05,0.04,0.03,13208139);
}
static m3Slice(m){
m.tri_F_F_F_F_F_F_F_F_F_I((-0.8600000143051147),(-0.11999999731779099),0.10000000149011612,(-0.8600000143051147),(-0.11999999731779099),0.5199999809265137,(-0.36000001430511475),(-0.11999999731779099),0.30000001192092896,16774876);
m.tri_F_F_F_F_F_F_F_F_F_I((-0.8600000143051147),(-0.11999999731779099),0.10000000149011612,(-0.36000001430511475),(-0.11999999731779099),0.30000001192092896,(-0.6000000238418579),(-0.11999999731779099),0.019999999552965164,15979130);
m.tri_F_F_F_F_F_F_F_F_F_I((-0.8600000143051147),0.11999999731779099,0.10000000149011612,(-0.8600000143051147),0.11999999731779099,0.5199999809265137,(-0.36000001430511475),0.11999999731779099,0.4000000059604645,16774876);
m.box_F_F_F_F_F_F_I((-0.699999988079071),0,0.2800000011920929,0.800000011920929,0.07999999821186066,0.30000001192092896,16241498);
}
cow$MakeStory(m){
MakeStory.box_Mesh_D_D_D_D_D_D_I(m,0.1,(-0.34),0,1.1,0.5,0.54,16249832);
MakeStory.box_Mesh_D_D_D_D_D_D_I(m,0.3,(-0.32),0.25,0.3,0.26,0.08,4866105);
MakeStory.box_Mesh_D_D_D_D_D_D_I(m,(-0.16),(-0.24),0.25,0.22,0.2,0.08,4866105);
MakeStory.ball_Mesh_D_D_D_D_D_D_I(m,(-0.62),(-0.32),0.1,0.26,0.26,0.26,16249832);
MakeStory.ball_Mesh_D_D_D_D_D_D_I(m,(-0.8),(-0.38),0.18,0.17,0.14,0.16,15976378);
MakeStory.ball_Mesh_D_D_D_D_D_D_I(m,(-0.92),(-0.36),0.2,0.07,0.05,0.05,15246240);
MakeStory.ball_Mesh_D_D_D_D_D_D_I(m,(-0.74),(-0.14),0.16,0.04,0.04,0.04,3090980);
MakeStory.rod_Mesh_D_D_D_D_D_D_D_D_I(m,(-0.54),(-0.1),0.06,(-0.6),0.06,0.06,0.035,0.02,14272424);
MakeStory.rod_Mesh_D_D_D_D_D_D_D_D_I(m,(-0.7),(-0.08),0.14,(-0.76),0.08,0.16,0.035,0.02,14272424);
for(let i=0;(i<2);i++){
MakeStory.rod_Mesh_D_D_D_D_D_D_D_D_I(m,((-0.2)+(i*0.66)),(-0.62),(-0.16),((-0.2)+(i*0.66)),(-0.78),(-0.16),0.06,0.05,15261640);
MakeStory.rod_Mesh_D_D_D_D_D_D_D_D_I(m,((-0.2)+(i*0.66)),(-0.62),0.16,((-0.2)+(i*0.66)),(-0.78),0.16,0.06,0.05,15261640);
}
MakeStory.rod_Mesh_D_D_D_D_D_D_D_D_I(m,0.6,(-0.36),(-0.2),0.76,(-0.46),(-0.24),0.025,0.015,16249832);
MakeStory.ball_Mesh_D_D_D_D_D_D_I(m,0.78,(-0.48),(-0.24),0.06,0.06,0.06,4866105);
}
static smooth(x){
let a=Math.max(0,Math.min(1,x));
return $f($f(a*a)*($f(3-$f(2*a))));
}
animate_F_AAF(t,out){
(t=Math.max(0,Math.min(40,t)));
let beat=Math.min(3.990000009536743,$f(t/10));
let index=Math.min(3,$int(beat));
let local=$f(beat-index);
let first=this._ranges$MakeStory[index];
let end=this._ranges$MakeStory[(index+1|0)];
let enter=MakeStory.smooth($f(local/0.2199999988079071));
let leave=$f(1-MakeStory.smooth($f(($f(local-0.8600000143051147))/0.14000000059604645)));
for(let i=0;(i<this._parts.length);i++){
let visible=(this._always$MakeStory[i]||(((i>=first)&&(i<end))));
if(!visible){
StoryStage.pose_AF_F_F_F_F_F_F_F(out[i],0,0,0,0,0,0,0);
continue;
}
let scale=(this._always$MakeStory[i]?1:Math.min(enter,leave));
let x=0;
let y=0;
let z=0;
let yaw=0;
let roll=0;
if((this._wobble$MakeStory[i]>0)){
let w=this._wobble$MakeStory[i];
(x=$f($f(Math.sin($f($f(t*($f(1.2999999523162842+w)))+i)))*0.03999999910593033));
(y=$f($f(Math.sin($f($f($f(t*($f(1.899999976158142+w)))*1.100000023841858)+Math.imul(i,2))))*0.02500000037252903));
(yaw=$f($f($f(Math.sin($f($f(t*1.2000000476837158)+i)))*0.10000000149011612)*w));
(roll=$f($f($f(Math.sin($f($f(t*1.5)+$f(i*0.699999988079071))))*0.05999999865889549)*w));
}
(y=$f(y+$f(($f(1-enter))*0.18000000715255737)));
StoryStage.pose_AF_F_F_F_F_F_F_F(out[i],x,y,z,yaw,0,roll,scale);
}
if((this._kind$MakeStory===0)){
if((index===2)){
let rise=MakeStory.smooth(local);
(out[8][13]-=0.019999999552965164);
(out[8][5]=(out[8][10]=$f(1+$f(rise*0.3499999940395355))));
(out[8][0]=$f(1+$f(rise*0.3499999940395355)));
}
else if((index===3)){
let rest=MakeStory.smooth(local);
StoryStage.pose_AF_F_F_F_F_F_F_F(out[12],0,$f(($f(1-rest))*0.2199999988079071),0,0,0,0,1);
}
}
if(((this._kind$MakeStory===3)&&(index===2))){
let buzz=$f($f(Math.sin($f(t*10)))*0.029999999329447746);
(out[8][13]+=buzz);
(out[9][13]-=buzz);
}
}
}
$lazy(MakeStory,[],()=>{});
class FieldModels {
constructor(){}
$fields$FieldModels(){}
$init$FieldModels(){this.$fields$FieldModels();
return this;}
static b(m,x,y,z,a,c,d,col){
m.ball_F_F_F_F_F_F_I($f(x),$f(y),$f(z),$f(a),$f(c),$f(d),col);
}
static r(m,x,y,z,X,Y,Z,a,c,col){
m.rod_F_F_F_F_F_F_F_F_I($f(x),$f(y),$f(z),$f(X),$f(Y),$f(Z),$f(a),$f(c),col);
}
static box_Mesh_D_D_D_D_D_D_I(m,x,y,z,a,c,d,col){
m.box_F_F_F_F_F_F_I($f(x),$f(y),$f(z),$f(a),$f(c),$f(d),col);
}
static eyes(m,y,z,spread){
for(const s of Int32Array.of(-1,1)){
FieldModels.b(m,(s*spread),y,z,0.067,0.067,0.04,2699578);
FieldModels.b(m,((s*spread)-0.015),(y+0.02),(z+0.035),0.018,0.018,0.01,15987950);
}
}
static ears(m,x,y,z,height,c){
for(const s of Int32Array.of(-1,1)){
FieldModels.r(m,(s*x),y,z,(s*((x+0.1))),(y+height),z,0.16,0.025,c);
FieldModels.b(m,(s*((x+0.03))),(y+(height*0.4)),(z+0.08),0.06,(height*0.25),0.025,14133401);
}
}
static quadruped(m,c,muzzle,ear){
FieldModels.b(m,0,0.78,(-0.2),0.52,0.45,0.67,c);
for(const s of Int32Array.of(-1,1))for(const z of Int32Array.of(-1,1)){
FieldModels.r(m,(s*0.34),0.77,((z*0.41)-0.18),(s*0.35),0.14,((z*0.41)-0.18),0.14,0.1,c);
FieldModels.b(m,(s*0.35),0.12,((z*0.41)-0.13),0.14,0.12,0.17,muzzle);
}
FieldModels.b(m,0,1.12,0.51,0.38,0.35,0.36,c);
FieldModels.b(m,0,0.99,0.8,0.25,0.16,0.22,muzzle);
FieldModels.b(m,0,1.06,1,0.09,0.06,0.04,2699578);
FieldModels.eyes(m,1.22,0.81,0.22);
FieldModels.ears(m,0.27,1.3,0.48,ear,c);
}
static fox(m,c,largeEars){
FieldModels.quadruped(m,c,16113593,(largeEars?0.55:0.32));
FieldModels.r(m,0,0.72,(-0.75),0.56,0.52,(-0.96),0.18,0.24,c);
FieldModels.b(m,0.6,0.53,(-0.99),0.28,0.21,0.14,15987950);
}
static fish_Mesh_I_Bo(m,c,whale){
FieldModels.b(m,0,0.93,(-0.03),0.43,0.38,0.78,c);
FieldModels.b(m,0,0.92,0.63,0.36,0.25,0.37,c);
for(const s of Int32Array.of(-1,1)){
FieldModels.r(m,(s*0.28),0.83,0.1,(s*0.92),0.66,(-0.05),0.2,0.02,c);
FieldModels.b(m,(s*0.25),1.06,0.84,0.05,0.05,0.025,2699578);
FieldModels.r(m,0,0.9,(-0.73),(s*0.53),0.93,(-1.1),0.14,0.02,c);
}
if(!whale){
FieldModels.r(m,0,1.21,(-0.18),0,1.6,(-0.33),0.23,0.015,c);
FieldModels.b(m,0,1,0.91,0.16,0.1,0.14,c);
}
else {
for(let i=-2;(i<=2);i++)FieldModels.r(m,(i*0.1),0.72,0.72,(i*0.08),0.69,0.97,0.014,0.014,11455445);
}
}
static landmark(m,id){
if((id==="eiffel")){
for(const s of Int32Array.of(-1,1))for(const z of Int32Array.of(-1,1))FieldModels.r(m,(s*0.78),0.08,(z*0.52),(s*0.13),2.18,(z*0.1),0.07,0.035,8414292);
for(let i=0;(i<5);i++){
let y=(0.34+(i*0.37));
let w=(0.76-(i*0.13));
let d=(0.51-(i*0.085));
for(const z of Int32Array.of(-1,1)){
FieldModels.r(m,(-w),y,(z*d),w,y,(z*d),0.035,0.035,11110761);
if((i<4)){
FieldModels.r(m,(-w),y,(z*d),(w-0.13),(y+0.37),(z*((d-0.085))),0.02,0.02,11110761);
FieldModels.r(m,w,y,(z*d),((-w)+0.13),(y+0.37),(z*((d-0.085))),0.02,0.02,11110761);
}
}
}
FieldModels.r(m,0,2.1,0,0,2.37,0,0.05,0.015,8414292);
}
else if((id==="everest")){
for(let i=0;(i<10);i++){
let a=((i*3.141592653589793)/5);
let x=Math.cos(a);
let z=(Math.sin(a)*0.85);
FieldModels.r(m,(x*0.55),0.18,(z*0.55),0,2.1,0,0.32,0.01,(((i%2)===0)?7831169:10266021));
FieldModels.b(m,(x*0.74),0.25,(z*0.74),0.39,0.25,0.35,7832708);
}
FieldModels.r(m,0,1.49,0,0,2.17,0,0.27,0.005,15987950);
FieldModels.b(m,0,0.14,0,0.96,0.14,0.8,6913922);
}
else if((id==="canyon")){
for(let i=0;(i<6);i++)for(const s of Int32Array.of(-1,1)){
let y=(0.15+(i*0.18));
FieldModels.box_Mesh_D_D_D_D_D_D_I(m,(s*((0.92-(i*0.045)))),y,(-0.04),0.42,0.18,1.8,(((i%2)===0)?11951935:13667162));
}
FieldModels.box_Mesh_D_D_D_D_D_D_I(m,0,0.07,0,0.5,0.14,1.85,6068907);
for(let i=0;(i<8);i++){
let z=((-0.78)+(i*0.22));
FieldModels.b(m,(-0.95),0.22,z,0.16,0.13,0.12,13203790);
FieldModels.b(m,0.95,0.22,z,0.16,0.13,0.12,13203790);
}
}
else {
for(let i=0;(i<9);i++){
let x=(((i-4|0))*0.21);
FieldModels.b(m,x,1.1,(-0.27),0.2,0.18,0.35,8228229);
FieldModels.box_Mesh_D_D_D_D_D_D_I(m,x,0.6,0.12,0.2,1,0.13,(((i%2)===0)?12183796:15334399));
FieldModels.b(m,x,0.14,0.24,0.21,0.12,0.23,15987950);
}
FieldModels.box_Mesh_D_D_D_D_D_D_I(m,0,1.14,(-0.5),1.9,0.18,0.55,5804452);
FieldModels.b(m,0,0.09,0.36,1.05,0.09,0.75,5942208);
}
}
static draw_Mesh_String(m,id){
switch(id){
case "eiffel":case "everest":case "canyon":case "niagara":FieldModels.landmark(m,id);
return;
case "dolphin":FieldModels.fish_Mesh_I_Bo(m,9218999,false);
return;
case "blue_whale":FieldModels.fish_Mesh_I_Bo(m,6064030,true);
return;
case "octopus":FieldModels.b(m,0,1.1,0,0.43,0.57,0.4,13199953);
FieldModels.b(m,0,0.73,0.11,0.44,0.2,0.4,13199953);
FieldModels.eyes(m,1.18,0.36,0.22);
for(let i=0;(i<8);i++){
let a=((i*3.141592653589793)/4);
let x=Math.cos(a);
let z=Math.sin(a);
FieldModels.r(m,(x*0.25),0.7,(z*0.25),(x*0.65),0.35,(z*0.65),0.16,0.12,13199953);
FieldModels.r(m,(x*0.65),0.35,(z*0.65),(x*0.99),0.28,(z*0.99),0.12,0.035,13199953);
for(let j=0;(j<3);j++)FieldModels.b(m,(x*((0.5+(j*0.15)))),0.29,(z*((0.5+(j*0.15)))),0.05,0.035,0.05,16104352);
}
return;
case "owl":FieldModels.b(m,0,0.87,0,0.49,0.67,0.4,9856838);
FieldModels.b(m,0,1.37,0.14,0.48,0.42,0.38,11041872);
for(const s of Int32Array.of(-1,1)){
FieldModels.b(m,(s*0.23),1.43,0.48,0.21,0.23,0.055,16113593);
FieldModels.b(m,(s*0.23),1.43,0.53,0.105,0.11,0.035,14854211);
FieldModels.b(m,(s*0.23),1.43,0.56,0.05,0.055,0.025,2699578);
FieldModels.r(m,(s*0.38),1.62,0.08,(s*0.43),1.92,0.1,0.1,0.01,9856838);
FieldModels.b(m,(s*0.45),0.84,0.04,0.18,0.48,0.24,7885625);
FieldModels.r(m,(s*0.22),0.3,0.15,(s*0.22),0.12,0.3,0.075,0.05,13011522);
}
FieldModels.b(m,0,1.25,0.55,0.09,0.09,0.08,14986315);
return;
case "orangutan":FieldModels.b(m,0,0.85,0,0.49,0.55,0.42,12938802);
FieldModels.b(m,0,1.49,0.18,0.39,0.39,0.34,12938802);
FieldModels.b(m,0,1.43,0.46,0.29,0.26,0.08,8477518);
FieldModels.eyes(m,1.52,0.54,0.15);
FieldModels.b(m,0,1.32,0.56,0.18,0.1,0.08,6899262);
for(const s of Int32Array.of(-1,1)){
FieldModels.r(m,(s*0.4),1.15,0,(s*0.65),0.32,0.2,0.18,0.12,12938802);
FieldModels.b(m,(s*0.66),0.23,0.22,0.16,0.13,0.14,7755080);
FieldModels.r(m,(s*0.22),0.48,0,(s*0.27),0.1,0.2,0.16,0.1,12938802);
}
return;
case "walrus":FieldModels.b(m,0,0.69,(-0.13),0.66,0.55,0.77,9795174);
FieldModels.b(m,0,1,0.53,0.4,0.32,0.35,10519667);
FieldModels.b(m,0,0.88,0.84,0.3,0.15,0.19,16113593);
FieldModels.eyes(m,1.13,0.8,0.21);
for(const s of Int32Array.of(-1,1)){
FieldModels.r(m,(s*0.19),0.88,0.95,(s*0.23),0.37,0.98,0.08,0.025,16113593);
FieldModels.r(m,(s*0.42),0.51,(-0.2),(s*0.98),0.22,(-0.18),0.23,0.05,8415070);
for(let i=0;(i<3);i++)FieldModels.r(m,(s*0.2),(0.91+(i*0.04)),0.99,(s*0.48),(1+(i*0.04)),1.02,0.008,0.008,16113593);
}
return;
case "tortoise":FieldModels.b(m,0,0.64,(-0.1),0.68,0.48,0.75,6650183);
FieldModels.b(m,0,0.45,(-0.08),0.67,0.19,0.73,13022845);
FieldModels.b(m,0,0.58,0.69,0.26,0.22,0.31,9345892);
FieldModels.eyes(m,0.68,0.95,0.16);
for(const s of Int32Array.of(-1,1))for(const z of Int32Array.of(-1,1))FieldModels.r(m,(s*0.42),0.48,(z*0.42),(s*0.6),0.12,(z*0.55),0.18,0.13,9345892);
for(let i=-2;(i<=2);i++)for(let j=-1;(j<=1);j++)FieldModels.b(m,(i*0.23),(0.98-(Math.abs(i)*0.055)),((j*0.28)-0.1),0.1,0.035,0.11,10725991);
return;
case "camel":FieldModels.quadruped(m,13212770,8742465,0.25);
FieldModels.b(m,0,1.25,(-0.35),0.35,0.42,0.36,13212770);
FieldModels.r(m,0,1,0.3,0,1.65,0.5,0.21,0.15,13212770);
FieldModels.b(m,0,1.66,0.58,0.31,0.24,0.29,13212770);
FieldModels.eyes(m,1.72,0.84,0.19);
return;
case "zebra":FieldModels.quadruped(m,15987950,7566455,0.35);
for(let i=0;(i<7);i++){
let z=((-0.72)+(i*0.18));
FieldModels.r(m,(-0.48),0.76,z,(-0.38),1.08,(z+0.04),0.035,0.035,2699578);
FieldModels.r(m,0.48,0.76,z,0.38,1.08,(z+0.04),0.035,0.035,2699578);
}
for(let i=0;(i<5);i++)FieldModels.r(m,(-0.2),(1.35-(i*0.11)),0.73,0.2,(1.35-(i*0.11)),0.73,0.024,0.024,2699578);
return;
case "jaguar":FieldModels.quadruped(m,14395480,16113593,0.2);
for(const s of Int32Array.of(-1,1))for(let i=0;(i<4);i++)for(let j=0;(j<3);j++){
let z=((-0.65)+(i*0.28));
let y=(0.58+(j*0.2));
FieldModels.r(m,(s*0.49),(y-0.04),z,(s*0.49),(y+0.04),z,0.035,0.035,2699578);
}
FieldModels.r(m,0,0.68,(-0.78),0.55,0.75,(-1.03),0.1,0.06,14395480);
return;
case "arctic_fox":FieldModels.fox(m,15330795,false);
return;
case "red_fox":FieldModels.fox(m,13135166,false);
return;
case "fennec_fox":FieldModels.fox(m,14466953,true);
return;
case "deer":FieldModels.quadruped(m,12091989,16113593,0.29);
for(const s of Int32Array.of(-1,1)){
FieldModels.r(m,(s*0.2),1.38,0.42,(s*0.34),1.94,0.37,0.055,0.025,10389614);
for(let i=0;(i<3);i++)FieldModels.r(m,(s*((0.25+(i*0.03)))),(1.57+(i*0.12)),0.4,(s*((0.43+(i*0.06)))),(1.72+(i*0.14)),0.38,0.035,0.01,10389614);
}
return;
case "beaver":FieldModels.quadruped(m,8410683,10910552,0.12);
FieldModels.b(m,0,0.3,(-0.91),0.37,0.09,0.34,6309433);
for(const s of Int32Array.of(-1,1))FieldModels.box_Mesh_D_D_D_D_D_D_I(m,(s*0.075),0.9,1,0.1,0.17,0.04,16113593);
return;
case "meerkat":FieldModels.b(m,0,0.73,0,0.29,0.53,0.26,13216121);
FieldModels.b(m,0,1.35,0.13,0.29,0.26,0.25,13216121);
FieldModels.b(m,0,1.27,0.36,0.19,0.12,0.14,16113593);
FieldModels.eyes(m,1.42,0.35,0.16);
FieldModels.ears(m,0.22,1.49,0.08,0.14,10453083);
for(const s of Int32Array.of(-1,1)){
FieldModels.r(m,(s*0.22),0.97,0.03,(s*0.25),0.58,0.29,0.09,0.06,13216121);
FieldModels.r(m,(s*0.16),0.35,0,(s*0.19),0.1,0.23,0.1,0.07,13216121);
}
FieldModels.r(m,0,0.39,(-0.18),0.48,0.1,(-0.65),0.1,0.02,10582865);
return;
default:throw new Error(("Unknown field model "+$s(id)));
}
}
}
$lazy(FieldModels,[],()=>{});
class LivingModels {
constructor(){}
$fields$LivingModels(){}
$init$LivingModels(){this.$fields$LivingModels();
return this;}
static build_Mesh_I(m,id){
let white=16777215;
let ink=1845816;
switch((id-92|0)){
case 0:m.tube(16,14041162,Float32Array.of((-0.019999999552965164),0.11999999731779099,0,0.17000000178813934,0,0.019999999552965164,0.009999999776482582,0.20000000298023224,0.03999999910593033,(-0.11999999731779099),0.029999999329447746,0.17000000178813934,0.10000000149011612,(-0.25999999046325684),0.05000000074505806,0.07999999821186066,0.12999999523162842,(-0.3199999928474426),0.05000000074505806,0.019999999552965164));
m.orb((-0.14000000059604645),0.11999999731779099,0.019999999552965164,0.10000000149011612,0.10000000149011612,0.10000000149011612,14,9,12071484);
m.orb(0.12999999523162842,0.14000000059604645,(-0.019999999552965164),0.09000000357627869,0.07999999821186066,0.09000000357627869,14,9,12071484);
m.tube(12,15229279,Float32Array.of(0,0.10000000149011612,0,0.06499999761581421,0,0.2800000011920929,0,0.06499999761581421,0.05999999865889549,0.36000001430511475,(-0.019999999552965164),0.06199999898672104,0.15000000596046448,0.3499999940395355,(-0.05000000074505806),0.057999998331069946,0.1899999976158142,0.25,(-0.07999999821186066),0.052000001072883606));
m.tube(10,12733027,Float32Array.of(0.03999999910593033,0.11999999731779099,0.10000000149011612,0.05000000074505806,(-0.019999999552965164),0.23999999463558197,0.09000000357627869,0.05000000074505806,(-0.11999999731779099),0.28999999165534973,0.03999999910593033,0.04500000178813934));
m.tube(6,15769722,Float32Array.of((-0.03999999910593033),0.10000000149011612,0.1899999976158142,0.012000000104308128,0.019999999552965164,(-0.03999999910593033),0.20000000298023224,0.012000000104308128,0.07999999821186066,(-0.18000000715255737),0.17000000178813934,0.009999999776482582));
break;
case 1:m.tube(16,white,Float32Array.of(0.12999999523162842,0.05000000074505806,0,0.12999999523162842,0.15000000596046448,0.20000000298023224,0,0.1550000011920929,0.14000000059604645,0.3799999952316284,0,0.12999999523162842,0.10000000149011612,0.5400000214576721,0,0.07000000029802322,0.07999999821186066,0.6000000238418579,0,0.019999999552965164));
break;
case 2:{
let p=new Float32Array(Math.imul(4,26));
let n=0;
for(let row=0;(row<4);row++)for(let k=0;(k<6);k++){
let x=$f($f(($f($f(k/5)-0.5))*0.47999998927116394)*((((row%2)===0)?1:-1)));
(p[n++]=x);
(p[n++]=$f($f(0.30000001192092896-$f(row*0.0949999988079071))-((((k===0)||(k===5))?0.019999999552965164:0))));
(p[n++]=$f(0.029999999329447746*LivingModels.sin(((k*2.1)+row))));
(p[n++]=0.04399999976158142);
}
(p[n++]=0);
(p[n++]=(-0.05999999865889549));
(p[n++]=0);
(p[n++]=0.04500000178813934);
(p[n++]=0);
(p[n++]=(-0.14000000059604645));
(p[n++]=0);
(p[n++]=0.04500000178813934);
m.tube(9,15901838,p);
break;
}
case 3:m.orb(0,0.029999999329447746,0,0.04500000178813934,0.05000000074505806,0.03200000151991844,10,6,white);
m.box_F_F_F_F_F_F_I(0,0.09000000357627869,0,0.07800000160932541,0.10999999940395355,0.035999998450279236,white);
break;
case 4:m.box_F_F_F_F_F_F_I(0,0.05999999865889549,0,0.11999999731779099,0.10999999940395355,0.10999999940395355,white);
for(let i=0;(i<4);i++)m.orb(((((i%2)===0)?(-0.029999999329447746):0.029999999329447746)),0.11500000208616257,((i<2)?0.02800000086426735:(-0.02800000086426735)),0.03400000184774399,0.02800000086426735,0.03200000151991844,8,5,white);
break;
case 5:m.lathe(0,0,0,12,16511965,Float32Array.of(0.05000000074505806,0.029999999329447746,0.029999999329447746,0.11999999731779099,0.026000000536441803,0.5,0.029999999329447746,0.8799999952316284,0.05000000074505806,0.9700000286102295));
for(let end=0;(end<2);end++)for(let s=-1;(s<=1);(s=$int(s+2)))m.orb($f(s*0.03500000014901161),((end===0)?0.019999999552965164:0.9800000190734863),0,0.05000000074505806,0.04500000178813934,0.05000000074505806,10,7,16511965);
break;
case 6:m.torus(0,0,0,0.20000000298023224,0.05000000074505806,24,8,false,15775118);
m.orb(0,0,(-0.029999999329447746),0.1899999976158142,0.25,0.029999999329447746,16,6,15114876);
m.orb((-0.019999999552965164),(-0.23999999463558197),0,0.09000000357627869,0.07999999821186066,0.05000000074505806,12,7,15775118);
m.orb(0.029999999329447746,0,0.009999999776482582,0.07000000029802322,0.07999999821186066,0.029999999329447746,12,6,9064252);
break;
case 7:{
let p=new Float32Array(Math.imul(4,22));
for(let i=0;(i<22);i++){
let a=(i*0.62);
let r=$f(0.1899999976158142-$f(0.007799999788403511*i));
(p[Math.imul(i,4)]=$f(r*LivingModels.cos(a)));
(p[(Math.imul(i,4)+1|0)]=$f(r*LivingModels.sin(a)));
(p[(Math.imul(i,4)+2|0)]=$f(0.007000000216066837*i));
(p[(Math.imul(i,4)+3|0)]=$f(0.057999998331069946-$f(0.0020000000949949026*i)));
}
m.tube(9,white,p);
break;
}
case 8:m.orb(0,0,0,0.2800000011920929,0.20000000298023224,0.20000000298023224,18,11,white);
for(let i=0;(i<5);i++){
let x=$f((-0.18000000715255737)+$f(i*0.09000000357627869));
m.tube(6,white,Float32Array.of($f(x-0.03999999910593033),0.10000000149011612,0.12999999523162842,0.029999999329447746,$f(x+0.019999999552965164),0.05000000074505806,0.1850000023841858,0.03200000151991844,$f(x-0.029999999329447746),(-0.019999999552965164),0.19499999284744263,0.03200000151991844,$f(x+0.029999999329447746),(-0.09000000357627869),0.16500000655651093,0.029999999329447746));
}
m.orb(0.17000000178813934,(-0.15000000596046448),0.019999999552965164,0.10000000149011612,0.07000000029802322,0.09000000357627869,10,7,white);
break;
case 9:m.tube(14,4165372,Float32Array.of(0,0.019999999552965164,0.30000001192092896,0.019999999552965164,0,0.05000000074505806,0.2199999988079071,0.09000000357627869,0,0.019999999552965164,0.05999999865889549,0.12999999523162842,0,0,(-0.11999999731779099),0.09000000357627869,0,0.009999999776482582,(-0.23999999463558197),0.03500000014901161));
m.orb(0,(-0.05000000074505806),0.07999999821186066,0.10000000149011612,0.09000000357627869,0.17000000178813934,14,8,16773590);
m.orb(0,0.09000000357627869,0.25999999046325684,0.08500000089406967,0.08500000089406967,0.09000000357627869,14,9,4165372);
m.tube(7,16754219,Float32Array.of(0,0.07999999821186066,0.33000001311302185,0.02800000086426735,0,0.07000000029802322,0.41999998688697815,0.004000000189989805));
for(let s=-1;(s<=1);(s=$int(s+2))){
m.orb($f(s*0.06599999964237213),0.11500000208616257,0.30000001192092896,0.017999999225139618,0.02199999988079071,0.017999999225139618,8,5,ink);
m.tri_F_F_F_F_F_F_F_F_F_I($f(s*0.019999999552965164),0.009999999776482582,(-0.20000000298023224),$f(s*0.12999999523162842),0.019999999552965164,(-0.4399999976158142),0,0.019999999552965164,(-0.4000000059604645),2846672);
}
break;
case 10:m.orb(0.1599999964237213,0,0.019999999552965164,0.18000000715255737,0.02199999988079071,0.10000000149011612,12,5,4165372);
m.orb(0.4000000059604645,0,0,0.1599999964237213,0.01600000075995922,0.08500000089406967,12,5,5939967);
for(let i=0;(i<6);i++)m.orb($f(0.14000000059604645+$f(i*0.08500000089406967)),(-0.004000000189989805),$f((-0.10000000149011612)-$f(0.019999999552965164*((i%2)))),0.04500000178813934,0.00800000037997961,$f(0.11500000208616257-$f(0.006000000052154064*i)),8,4,(((i%2)===0)?2846672:8239359));
break;
case 11:m.orb(0,0,0,0.15000000596046448,0.09000000357627869,0.08500000089406967,14,8,8018508);
m.orb(0.17000000178813934,0.05000000074505806,0,0.08500000089406967,0.07999999821186066,0.07999999821186066,14,8,9070680);
m.orb(0.25,0.029999999329447746,0,0.03200000151991844,0.026000000536441803,0.029999999329447746,8,5,6243385);
for(let s=-1;(s<=1);(s=$int(s+2))){
m.orb(0.15000000596046448,0.15000000596046448,$f(s*0.054999999701976776),0.03500000014901161,0.07500000298023224,0.017999999225139618,8,6,9070680);
m.orb(0.15800000727176666,0.15000000596046448,$f(s*0.057999998331069946),0.019999999552965164,0.054999999701976776,0.014000000432133675,8,5,15773856);
m.orb(0.22499999403953552,0.08500000089406967,$f(s*0.04500000178813934),0.017000000923871994,0.019999999552965164,0.014000000432133675,8,5,ink);
}
break;
case 12:for(let i=0;(i<4);i++){
let a=(0.95-(i*0.55));
let b=(0.95-(((i+1|0))*0.55));
let r=$f(0.5199999809265137-$f(0.05000000074505806*i));
let q=$f(0.5199999809265137-$f(0.05000000074505806*((i+1|0))));
m.tri_F_F_F_F_F_F_F_F_F_I(0,0,0,$f(r*LivingModels.sin(a)),0,$f(r*LivingModels.cos(a)),$f($f(q*LivingModels.sin(b))*0.8600000143051147),0,$f($f(q*LivingModels.cos(b))*0.8600000143051147),(((i%2)===0)?6243385:7163972));
m.rod_F_F_F_F_F_F_F_F_I(0,0.004000000189989805,0,$f(r*LivingModels.sin(a)),0.004000000189989805,$f(r*LivingModels.cos(a)),0.012000000104308128,0.004999999888241291,9070680);
}
break;
case 13:m.orb(0,0.36000001430511475,(-0.019999999552965164),0.1899999976158142,0.23000000417232513,0.18000000715255737,18,12,white);
m.orb(0,0.1599999964237213,0.019999999552965164,0.15000000596046448,0.10000000149011612,0.14000000059604645,16,8,white);
for(let i=0;(i<8);i++){
let a=((i*0.7854)+0.39);
let c=LivingModels.cos(a);
let s=LivingModels.sin(a);
let w=$f(0.05999999865889549*((((i%2)===0)?1:-1)));
m.tube(8,white,Float32Array.of($f(c*0.10000000149011612),0.12999999523162842,$f(s*0.10000000149011612),0.052000001072883606,$f(c*0.2199999988079071),0.05999999865889549,$f(s*0.20000000298023224),0.04399999976158142,$f($f(c*0.36000001430511475)-$f(s*w)),0.04500000178813934,$f($f(s*0.3199999928474426)+$f(c*w)),0.03200000151991844,$f($f(c*0.46000000834465027)-$f($f(s*w)*2.200000047683716)),0.05999999865889549,$f($f(s*0.4000000059604645)+$f($f(c*w)*2.200000047683716)),0.019999999552965164,$f($f(c*0.4699999988079071)-$f($f(s*w)*3.5999999046325684)),0.10000000149011612,$f($f(s*0.4099999964237213)+$f($f(c*w)*3.5999999046325684)),0.009999999776482582));
}
break;
case 14:for(let s=-1;(s<=1);(s=$int(s+2))){
m.orb($f(s*0.08500000089406967),0.30000001192092896,0.13500000536441803,0.04500000178813934,0.05000000074505806,0.03500000014901161,12,8,16774872);
m.orb($f(s*0.08500000089406967),0.30000001192092896,0.16500000655651093,0.029999999329447746,0.012000000104308128,0.014000000432133675,10,5,ink);
}
break;
case 15:m.orb(0,(-0.04500000178813934),0.029999999329447746,0.054999999701976776,0.06800000369548798,0.04500000178813934,14,8,8014634);
m.orb(0,0.03500000014901161,0.029999999329447746,0.035999998450279236,0.035999998450279236,0.03200000151991844,12,7,5912096);
m.orb(0,(-0.05000000074505806),0.07000000029802322,0.019999999552965164,0.03400000184774399,0.012000000104308128,8,5,15780231);
for(let s=-1;(s<=1);(s=$int(s+2)))for(let i=0;(i<4);i++){
let y=$f(0.05000000074505806-$f(i*0.017999999225139618));
let out=((i===0)?0.10000000149011612:((i===3)?(-0.11999999731779099):$f(0.029999999329447746-$f(0.029999999329447746*i))));
m.tube(4,4860954,Float32Array.of($f(s*0.029999999329447746),y,0.03999999910593033,0.007000000216066837,$f(s*0.08500000089406967),$f($f(y+$f(out*0.5))+0.019999999552965164),0.07500000298023224,0.006000000052154064,$f(s*0.13500000536441803),$f(y+out),0.019999999552965164,0.004000000189989805));
}
break;
case 16:for(let s=-1;(s<=1);(s=$int(s+2))){
m.orb($f(s*0.07500000298023224),0.019999999552965164,0,0.04500000178813934,0.04500000178813934,0.04500000178813934,12,8,5216830);
m.orb($f(s*0.07999999821186066),0.02800000086426735,0.029999999329447746,0.026000000536441803,0.029999999329447746,0.02199999988079071,10,6,16769146);
m.orb($f(s*0.0820000022649765),0.02800000086426735,0.04699999839067459,0.012000000104308128,0.017000000923871994,0.009999999776482582,8,5,ink);
}
break;
case 17:m.box_F_F_F_F_F_F_I(0.23999999463558197,0,0,0.6200000047683716,0.04500000178813934,0.05000000074505806,4165372);
m.box_F_F_F_F_F_F_I((-0.11999999731779099),(-0.004999999888241291),0,0.20000000298023224,0.05000000074505806,0.05999999865889549,8239359);
for(let i=0;(i<5);i++)for(let k=0;(k<2);k++)m.box_F_F_F_F_F_F_I($f((-0.20000000298023224)+$f(i*0.03999999910593033)),(-0.07500000298023224),$f((-0.01600000075995922)+$f(k*0.03200000151991844)),0.02800000086426735,0.10000000149011612,0.024000000208616257,(((i%2)===0)?white:12575743));
break;
case 18:m.orb(0,0.05000000074505806,0,0.054999999701976776,0.06499999761581421,0.02800000086426735,12,7,16511965);
for(let i=0;(i<4);i++)m.tube(6,16511965,Float32Array.of($f((-0.03999999910593033)+$f(i*0.027000000700354576)),0.09000000357627869,0,0.014000000432133675,$f((-0.052000001072883606)+$f(i*0.03500000014901161)),0.15000000596046448,0.004999999888241291,0.012000000104308128,$f((-0.05999999865889549)+$f(i*0.03999999910593033)),$f(0.20000000298023224-$f(0.012000000104308128*Math.abs($f(i-1.5)))),0.012000000104308128,0.009999999776482582));
m.tube(6,16511965,Float32Array.of(0.05000000074505806,0.03999999910593033,0,0.014000000432133675,0.10000000149011612,0.07999999821186066,0.009999999776482582,0.012000000104308128,0.11999999731779099,0.11999999731779099,0.019999999552965164,0.009999999776482582));
break;
case 19:m.orb(0,0,(-0.17000000178813934),0.017999999225139618,0.054999999701976776,0.1899999976158142,10,7,white);
m.orb(0,0,(-0.05000000074505806),0.04500000178813934,0.04500000178813934,0.09000000357627869,10,7,white);
break;
default:throw new Error(("Unknown living model "+$s(id)));
}
}
static cos(a){
return $f(Math.cos(a));
}
static sin(a){
return $f(Math.sin(a));
}
}
$lazy(LivingModels,[],()=>{});
class AtlasGlobe$Season {
constructor(){this._label=null;this._solarDeclinationDeg=0;this._northSnowLatDeg=0;this._southSnowLatDeg=0;this.$name='';this.$ordinal=0;}
$fields$AtlasGlobe$Season(){}
$init$AtlasGlobe$Season_String_F_F_F(label,solarDeclinationDeg,northSnowLatDeg,southSnowLatDeg){this.$fields$AtlasGlobe$Season();
(this._label=label);
(this._solarDeclinationDeg=solarDeclinationDeg);
(this._northSnowLatDeg=northSnowLatDeg);
(this._southSnowLatDeg=southSnowLatDeg);
return this;}
static values(){return AtlasGlobe$Season.$all.slice();}
name(){return this.$name;}
ordinal(){return this.$ordinal;}
toString(){return this.$name;}
}
$lazy(AtlasGlobe$Season,['_SPRING','_SUMMER','_AUTUMN','_WINTER','$all'],()=>{(AtlasGlobe$Season._SPRING=new AtlasGlobe$Season().$init$AtlasGlobe$Season_String_F_F_F("Spring",0,64,(-64))).$name='SPRING';AtlasGlobe$Season._SPRING.$ordinal=0;
(AtlasGlobe$Season._SUMMER=new AtlasGlobe$Season().$init$AtlasGlobe$Season_String_F_F_F("Summer",23.440000534057617,76,(-52))).$name='SUMMER';AtlasGlobe$Season._SUMMER.$ordinal=1;
(AtlasGlobe$Season._AUTUMN=new AtlasGlobe$Season().$init$AtlasGlobe$Season_String_F_F_F("Autumn",0,62,(-62))).$name='AUTUMN';AtlasGlobe$Season._AUTUMN.$ordinal=2;
(AtlasGlobe$Season._WINTER=new AtlasGlobe$Season().$init$AtlasGlobe$Season_String_F_F_F("Winter",(-23.440000534057617),46,(-72))).$name='WINTER';AtlasGlobe$Season._WINTER.$ordinal=3;
AtlasGlobe$Season.$all=[AtlasGlobe$Season._SPRING,AtlasGlobe$Season._SUMMER,AtlasGlobe$Season._AUTUMN,AtlasGlobe$Season._WINTER];});
class AtlasGlobe$Migration {
constructor(){this._label=null;this._startLatDeg=0;this._startLonDeg=0;this._endLatDeg=0;this._endLonDeg=0;this._color=0;this.$name='';this.$ordinal=0;}
$fields$AtlasGlobe$Migration(){}
$init$AtlasGlobe$Migration_String_D_D_D_D_I(label,startLatDeg,startLonDeg,endLatDeg,endLonDeg,color){this.$fields$AtlasGlobe$Migration();
(this._label=label);
(this._startLatDeg=startLatDeg);
(this._startLonDeg=startLonDeg);
(this._endLatDeg=endLatDeg);
(this._endLonDeg=endLonDeg);
(this._color=color);
return this;}
greatCircleKm(){
let lat1=(this._startLatDeg/180*Math.PI);
let lat2=(this._endLatDeg/180*Math.PI);
let dLat=(lat2-lat1);
let dLon=((this._endLonDeg-this._startLonDeg)/180*Math.PI);
let a=((Math.sin((dLat*0.5))*Math.sin((dLat*0.5)))+(((Math.cos(lat1)*Math.cos(lat2))*Math.sin((dLon*0.5)))*Math.sin((dLon*0.5))));
let c=(2*Math.atan2(Math.sqrt(a),Math.sqrt(Math.max(0,(1-a)))));
return (6371*c);
}
unitSpherePoint(frac,xyzOut){
let t=Math.max(0,Math.min(1,(Number.isFinite(frac)?frac:0)));
let phiA=(this._startLatDeg/180*Math.PI);
let lamA=(this._startLonDeg/180*Math.PI);
let cpA=Math.cos(phiA);
let ax=(cpA*Math.sin(lamA));
let ay=Math.sin(phiA);
let az=(cpA*Math.cos(lamA));
let phiB=(this._endLatDeg/180*Math.PI);
let lamB=(this._endLonDeg/180*Math.PI);
let cpB=Math.cos(phiB);
let bx=(cpB*Math.sin(lamB));
let by=Math.sin(phiB);
let bz=(cpB*Math.cos(lamB));
let dot=Math.max((-1),Math.min(1,(((ax*bx)+(ay*by))+(az*bz))));
let omega=Math.acos(dot);
if((omega<1.0E-5)){
(xyzOut[0]=ax);
(xyzOut[1]=ay);
(xyzOut[2]=az);
return;
}
let sinO=Math.sin(omega);
let wa=(Math.sin((((1-t))*omega))/sinO);
let wb=(Math.sin((t*omega))/sinO);
(xyzOut[0]=((wa*ax)+(wb*bx)));
(xyzOut[1]=((wa*ay)+(wb*by)));
(xyzOut[2]=((wa*az)+(wb*bz)));
}
static values(){return AtlasGlobe$Migration.$all.slice();}
name(){return this.$name;}
ordinal(){return this.$ordinal;}
toString(){return this.$name;}
}
$lazy(AtlasGlobe$Migration,['_ARCTIC_TERN','_MONARCH_BUTTERFLY','_HUMPBACK_WHALE','$all'],()=>{(AtlasGlobe$Migration._ARCTIC_TERN=new AtlasGlobe$Migration().$init$AtlasGlobe$Migration_String_D_D_D_D_I("Arctic Tern",72,(-20),(-70),(-45),16767083)).$name='ARCTIC_TERN';AtlasGlobe$Migration._ARCTIC_TERN.$ordinal=0;
(AtlasGlobe$Migration._MONARCH_BUTTERFLY=new AtlasGlobe$Migration().$init$AtlasGlobe$Migration_String_D_D_D_D_I("Monarch Butterfly",45,(-82),19.5,(-100.2),16747855)).$name='MONARCH_BUTTERFLY';AtlasGlobe$Migration._MONARCH_BUTTERFLY.$ordinal=1;
(AtlasGlobe$Migration._HUMPBACK_WHALE=new AtlasGlobe$Migration().$init$AtlasGlobe$Migration_String_D_D_D_D_I("Humpback Whale",58,(-148),20.8,(-156.5),6481663)).$name='HUMPBACK_WHALE';AtlasGlobe$Migration._HUMPBACK_WHALE.$ordinal=2;
AtlasGlobe$Migration.$all=[AtlasGlobe$Migration._ARCTIC_TERN,AtlasGlobe$Migration._MONARCH_BUTTERFLY,AtlasGlobe$Migration._HUMPBACK_WHALE];});
class AtlasGlobe$PortalPin {
constructor(){this._photoId=null;this._label=null;this._latDeg=0;this._lonDeg=0;this._photoStopIndex=0;}
$fields$AtlasGlobe$PortalPin(){}
$init$AtlasGlobe$PortalPin_String_String_D_D_I(photoId,label,latDeg,lonDeg,photoStopIndex){this.$fields$AtlasGlobe$PortalPin();
(this._photoId=photoId);
(this._label=label);
(this._latDeg=latDeg);
(this._lonDeg=lonDeg);
(this._photoStopIndex=photoStopIndex);
return this;}
}
$lazy(AtlasGlobe$PortalPin,[],()=>{});
class LittleModels {
constructor(){}
$fields$LittleModels(){}
$init$LittleModels(){this.$fields$LittleModels();
return this;}
static prompt_Mesh_String(m,key){
switch(key){
case "apples3":LittleModels.appleGroup(m,3,14236466);
break;
case "balloons_mix":LittleModels.balloons(m,3,true);
break;
case "shapes_mix":LittleModels.shapesRow(m,3,["circle","square","triangle"]);
break;
case "balls_two":LittleModels.ballsCompare(m);
break;
case "pattern_rbr":LittleModels.ballPattern(m);
break;
case "sound_wave":LittleModels.soundWave(m);
break;
case "mem_ball_duck":LittleModels.memorySet(m,["ball","duck"]);
break;
case "ducks6":LittleModels.duckGroup(m,6);
break;
case "stars4":LittleModels.stars_Mesh_I(m,4);
break;
case "compare":LittleModels.scale(m);
break;
case "pattern_smsm":LittleModels.shapePattern(m,["star","moon","star","moon"]);
break;
case "shapes_three":LittleModels.shapesRow(m,3,["triangle","square","circle"]);
break;
case "mem_boat_apple_duck":LittleModels.memorySet(m,["boat","apple","duck"]);
break;
case "apples3_plus2":LittleModels.applesAdd(m);
break;
case "balloons5_pop":LittleModels.balloonsPop(m);
break;
case "ten_frame":LittleModels.tenFrame(m);
break;
case "ten_rod_3":LittleModels.blocks(m,13);
break;
case "pattern_tsc":LittleModels.shapePattern(m,["triangle","square","circle","triangle","square"]);
break;
case "counters_8_5":LittleModels.countersAdd(m);
break;
case "counters_13_4":LittleModels.countersTake(m);
break;
case "blocks_24":LittleModels.blocks(m,24);
break;
case "fives_row":LittleModels.fivesRow(m);
break;
case "missing_7_10":LittleModels.missingTen(m);
break;
case "birds8_fly":LittleModels.birdsStory(m);
break;
default:throw new Error(("Unknown Little prompt "+$s(key)));
}
}
static icon_Mesh_String(m,key){
if((key===null))return;
if((key.startsWith("dots")&&(key.length>4))){
LittleModels.dotGroup(m,$parse(key.substring(4)),16765286);
return;
}
if((key.startsWith("blocks")&&(key.length>6))){
LittleModels.blocks(m,$parse(key.substring(6)));
return;
}
switch(key){
case "apples2":LittleModels.appleGroup(m,2,14236466);
break;
case "apples3":LittleModels.appleGroup(m,3,14236466);
break;
case "apples4":LittleModels.appleGroup(m,4,14236466);
break;
case "apples5":LittleModels.appleGroup(m,5,14236466);
break;
case "ducks5":LittleModels.duckGroup(m,5);
break;
case "ducks6":LittleModels.duckGroup(m,6);
break;
case "ducks7":LittleModels.duckGroup(m,7);
break;
case "berries4":LittleModels.dotGroup(m,4,11749243);
break;
case "berries6":LittleModels.dotGroup(m,6,11749243);
break;
case "balloon_red":LittleModels.balloon_Mesh_D_D_I(m,0,0,15091773);
break;
case "balloon_blue":LittleModels.balloon_Mesh_D_D_I(m,0,0,3835606);
break;
case "balloon_yellow":LittleModels.balloon_Mesh_D_D_I(m,0,0,16106818);
break;
case "ball_big":LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,0,0,0,0.62,0.62,0.62,15091773);
break;
case "ball_small":LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,0,0,0,0.31,0.31,0.31,15091773);
break;
case "ball_red":LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,0,0,0,0.42,0.42,0.42,15091773);
break;
case "ball_blue":LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,0,0,0,0.42,0.42,0.42,3835606);
break;
case "shape_circle":LittleModels.shape(m,"circle",0,0,1);
break;
case "shape_square":LittleModels.shape(m,"square",0,0,1);
break;
case "shape_triangle":LittleModels.shape(m,"triangle",0,0,1);
break;
case "shape_star":LittleModels.shape(m,"star",0,0,1);
break;
case "shape_moon":LittleModels.shape(m,"moon",0,0,1);
break;
case "shape_sun":LittleModels.shape(m,"sun",0,0,1);
break;
case "sun":LittleModels.sunModel(m);
break;
case "cat":LittleModels.cat(m);
break;
case "dog":LittleModels.dog(m);
break;
case "hat":LittleModels.hat(m);
break;
case "cap":LittleModels.cap(m);
break;
case "ship":LittleModels.ship_Mesh(m);
break;
case "cup":LittleModels.cup_Mesh(m);
break;
case "chip":LittleModels.chip(m);
break;
case "boat":LittleModels.ship_Mesh(m);
break;
case "car":LittleModels.car_Mesh(m);
break;
case "fish":LittleModels.fish_Mesh(m);
break;
default:throw new Error(("Unknown Little icon "+$s(key)));
}
}
static points(key){
switch(key){
case "apples3":return LittleModels.centres(3,3,0.7799999713897705,0);
case "ducks6":return LittleModels.centres(6,3,0.8600000143051147,0.7400000095367432);
case "stars4":return LittleModels.centres(4,2,0.7400000095367432,0.7400000095367432);
case "apples3_plus2":return LittleModels.addPoints();
case "balloons5_pop":return LittleModels.centres(5,5,0.5799999833106995,0);
default:return new Float32Array(0);
}
}
static miniature_Mesh_Task(m,task){
LittleModels.prompt_Mesh_String(m,task._model);
}
static ring_Mesh_D_D_D_D_D_I(m,cx,cy,cz,r,width,color){
let n=20;
for(let i=0;(i<n);i++){
let a=(((2*3.141592653589793)*i)/n);
let b=(((2*3.141592653589793)*((i+1|0)))/n);
let ro=(r+(width/2));
let ri=(r-(width/2));
let ax=$f(((cx+(ro*Math.cos(a)))));
let ay=$f(((cy+(ro*Math.sin(a)))));
let bx=$f(((cx+(ro*Math.cos(b)))));
let by=$f(((cy+(ro*Math.sin(b)))));
let cx2=$f(((cx+(ri*Math.cos(b)))));
let cy2=$f(((cy+(ri*Math.sin(b)))));
let dx2=$f(((cx+(ri*Math.cos(a)))));
let dy2=$f(((cy+(ri*Math.sin(a)))));
let z=$f(cz);
m.tri_F_F_F_F_F_F_F_F_F_I(ax,ay,z,bx,by,z,cx2,cy2,z,color);
m.tri_F_F_F_F_F_F_F_F_F_I(ax,ay,z,cx2,cy2,z,dx2,dy2,z,color);
}
}
static ball_Mesh_D_D_D_D_D_D_I(m,x,y,z,rx,ry,rz,c){
m.ball_F_F_F_F_F_F_I($f(x),$f(y),$f(z),$f(rx),$f(ry),$f(rz),c);
}
static box_Mesh_D_D_D_D_D_D_I(m,x,y,z,w,h,d,c){
m.box_F_F_F_F_F_F_I($f(x),$f(y),$f(z),$f(w),$f(h),$f(d),c);
}
static rod_Mesh_D_D_D_D_D_D_D_D_I(m,x,y,z,bx,by,bz,ra,rb,c){
m.rod_F_F_F_F_F_F_F_F_I($f(x),$f(y),$f(z),$f(bx),$f(by),$f(bz),$f(ra),$f(rb),c);
}
static centres(n,cols,dx,dy){
let out=new Float32Array(Math.imul(n,2));
let rows=((((n+cols|0)-1|0))/cols|0);
for(let i=0;(i<n);i++){
let r=(i/cols|0);
let c=(i%cols);
let inRow=Math.min(cols,(n-Math.imul(r,cols)|0));
(out[Math.imul(i,2)]=$f(($f(c-$f(((inRow-1|0))/2)))*dx));
(out[(Math.imul(i,2)+1|0)]=$f(($f($f(((rows-1|0))/2)-r))*dy));
}
return out;
}
static point_AF_I(pts,i){
return Float64Array.of(pts[Math.imul(i,2)],pts[(Math.imul(i,2)+1|0)]);
}
static apple(m,x,y,s,color){
LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,x,y,0,(0.27*s),(0.25*s),(0.27*s),color);
LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,(x-(0.09*s)),(y+(0.08*s)),(0.17*s),(0.07*s),(0.07*s),(0.05*s),16773336);
LittleModels.rod_Mesh_D_D_D_D_D_D_D_D_I(m,x,(y+(0.2*s)),0,(x+(0.04*s)),(y+(0.36*s)),0,(0.025*s),(0.018*s),9067068);
LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,(x+(0.14*s)),(y+(0.29*s)),0,(0.1*s),(0.05*s),(0.06*s),6270542);
}
static appleGroup(m,n,color){
let p=LittleModels.centres(n,((n<=3)?n:((n===4)?2:3)),0.8199999928474426,0.7799999713897705);
let s=((n>=4)?0.82:1);
for(let i=0;(i<n);i++)LittleModels.apple(m,p[Math.imul(i,2)],p[(Math.imul(i,2)+1|0)],s,color);
}
static balloon_Mesh_D_D_I(m,x,y,color){
LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,x,(y+0.1),0,0.3,0.38,0.3,color);
LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,(x-0.09),(y+0.2),0.24,0.06,0.07,0.04,16774630);
LittleModels.box_Mesh_D_D_D_D_D_D_I(m,x,(y-0.27),0,0.08,0.07,0.07,color);
LittleModels.rod_Mesh_D_D_D_D_D_D_D_D_I(m,x,(y-0.3),0,(x+0.04),(y-0.7),0,0.012,0.01,14275782);
}
static balloons(m,count,mix){
let colors=Int32Array.of(15091773,3835606,16106818);
let p=LittleModels.centres(count,count,0.800000011920929,0);
for(let i=0;(i<count);i++)LittleModels.balloon_Mesh_D_D_I(m,p[Math.imul(i,2)],(p[(Math.imul(i,2)+1|0)]+0.14),colors[(i%colors.length)]);
}
static shape(m,kind,x,y,s){
let z=0;
switch(kind){
case "circle":{
let n=24;
for(let i=0;(i<n);i++){
let a=(((2*3.141592653589793)*i)/n);
let b=(((2*3.141592653589793)*((i+1|0)))/n);
m.tri_F_F_F_F_F_F_F_F_F_I($f(x),$f(y),z,$f(((x+((0.52*s)*Math.cos(a))))),$f(((y+((0.52*s)*Math.sin(a))))),z,$f(((x+((0.52*s)*Math.cos(b))))),$f(((y+((0.52*s)*Math.sin(b))))),z,15091773);
}
LittleModels.ring_Mesh_D_D_D_D_D_I(m,x,y,(z+0.01),(0.52*s),(0.07*s),12136490);
break;
}
case "square":{
let h=$f(0.4699999988079071*$f(s));
let ax=$f($f(x)-h);
let bx=$f($f(x)+h);
let ay=$f($f(y)-h);
let by=$f($f(y)+h);
m.tri_F_F_F_F_F_F_F_F_F_I(ax,ay,z,bx,ay,z,bx,by,z,3835606);
m.tri_F_F_F_F_F_F_F_F_F_I(ax,ay,z,bx,by,z,ax,by,z,3835606);
let t=$f(0.05999999865889549*$f(s));
m.box_F_F_F_F_F_F_I($f(x),$f(by-t),z,$f(2*h),t,0.019999999552965164,2842524);
m.box_F_F_F_F_F_F_I($f(x),$f(ay+t),z,$f(2*h),t,0.019999999552965164,2842524);
m.box_F_F_F_F_F_F_I($f(ax+t),$f(y),z,t,$f(2*h),0.019999999552965164,2842524);
m.box_F_F_F_F_F_F_I($f(bx-t),$f(y),z,t,$f(2*h),0.019999999552965164,2842524);
break;
}
case "triangle":{
let h=$f(0.550000011920929*$f(s));
m.tri_F_F_F_F_F_F_F_F_F_I($f(x),$f($f(y)+h),z,$f($f(x)-h),$f($f(y)-$f(h*0.8500000238418579)),z,$f($f(x)+h),$f($f(y)-$f(h*0.8500000238418579)),z,5217880);
m.tri_F_F_F_F_F_F_F_F_F_I($f(x),$f($f(y)+$f(h*0.7799999713897705)),z,$f($f(x)-$f(h*0.7200000286102295)),$f($f(y)-$f(h*0.6600000262260437)),z,$f($f(x)+$f(h*0.7200000286102295)),$f($f(y)-$f(h*0.6600000262260437)),z,4031303);
break;
}
case "star":{
let outer=$f(0.5600000023841858*$f(s));
let inner=$f(0.23999999463558197*$f(s));
let cx=$f(x);
let cy=$f(y);
for(let i=0;(i<10);i++){
let a=((3.141592653589793/2)+((i*3.141592653589793)/5));
let b=((3.141592653589793/2)+((((i+1|0))*3.141592653589793)/5));
let r1=((((i%2)===0))?outer:inner);
let r2=((((i%2)===0))?inner:outer);
m.tri_F_F_F_F_F_F_F_F_F_I(cx,cy,z,$f(cx+$f(r1*$f(Math.cos(a)))),$f(cy+$f(r1*$f(Math.sin(a)))),z,$f(cx+$f(r2*$f(Math.cos(b)))),$f(cy+$f(r2*$f(Math.sin(b)))),z,16106818);
}
LittleModels.ring_Mesh_D_D_D_D_D_I(m,cx,cy,(z+0.01),(0.2*s),(0.05*s),14723374);
break;
}
case "moon":{
let outer=$f(0.5400000214576721*$f(s));
let cx=$f(x);
let cy=$f(y);
let n=16;
for(let i=0;(i<n);i++){
let a0=(((-3.141592653589793)*0.55)+(((3.141592653589793*1.1)*i)/n));
let a1=(((-3.141592653589793)*0.55)+(((3.141592653589793*1.1)*((i+1|0)))/n));
let ox0=$f(cx+$f(outer*$f(Math.cos(a0))));
let oy0=$f(cy+$f(outer*$f(Math.sin(a0))));
let ox1=$f(cx+$f(outer*$f(Math.cos(a1))));
let oy1=$f(cy+$f(outer*$f(Math.sin(a1))));
let ix0=$f($f(cx+$f(outer*0.6200000047683716))+$f($f(outer*0.7799999713897705)*$f(Math.cos(a0))));
let iy0=$f(cy+$f($f(outer*0.7799999713897705)*$f(Math.sin(a0))));
let ix1=$f($f(cx+$f(outer*0.6200000047683716))+$f($f(outer*0.7799999713897705)*$f(Math.cos(a1))));
let iy1=$f(cy+$f($f(outer*0.7799999713897705)*$f(Math.sin(a1))));
m.tri_F_F_F_F_F_F_F_F_F_I(cx,cy,z,ox0,oy0,z,ox1,oy1,z,15984568);
m.tri_F_F_F_F_F_F_F_F_F_I(ox0,oy0,z,ix0,iy0,z,ix1,iy1,z,14668192);
}
let k=10;
for(let i=0;(i<k);i++){
let a0=((3.141592653589793*0.35)+(((3.141592653589793*1.3)*i)/k));
let a1=((3.141592653589793*0.35)+(((3.141592653589793*1.3)*((i+1|0)))/k));
let ox0=$f(cx+$f(outer*$f(Math.cos(a0))));
let oy0=$f(cy+$f(outer*$f(Math.sin(a0))));
let ox1=$f(cx+$f(outer*$f(Math.cos(a1))));
let oy1=$f(cy+$f(outer*$f(Math.sin(a1))));
let ix0=$f($f(cx+$f(outer*0.550000011920929))+$f($f(outer*0.800000011920929)*$f(Math.cos(a0))));
let iy0=$f(cy+$f($f(outer*0.800000011920929)*$f(Math.sin(a0))));
let ix1=$f($f(cx+$f(outer*0.550000011920929))+$f($f(outer*0.800000011920929)*$f(Math.cos(a1))));
let iy1=$f(cy+$f($f(outer*0.800000011920929)*$f(Math.sin(a1))));
m.tri_F_F_F_F_F_F_F_F_F_I(ox0,oy0,z,ox1,oy1,z,ix1,iy1,z,15984568);
m.tri_F_F_F_F_F_F_F_F_F_I(ox0,oy0,z,ix1,iy1,z,ix0,iy0,z,15984568);
}
break;
}
case "sun":{
let cx=$f(x);
let cy=$f(y);
LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,cx,cy,0,(0.34*s),(0.34*s),(0.14*s),16106818);
for(let i=0;(i<12);i++){
let a=(((2*3.141592653589793)*i)/12);
let bx=(cx+((0.6*s)*Math.cos(a)));
let by=(cy+((0.6*s)*Math.sin(a)));
let ax=(cx+((0.42*s)*Math.cos(a)));
let ay=(cy+((0.42*s)*Math.sin(a)));
LittleModels.rod_Mesh_D_D_D_D_D_D_D_D_I(m,ax,ay,0,bx,by,0,(0.05*s),(0.02*s),16756782);
}
break;
}
default:throw new Error(("Unknown shape "+$s(kind)));
}
}
static shapesRow(m,count,kinds){
let p=LittleModels.centres(count,count,1.0499999523162842,0);
for(let i=0;(i<count);i++)LittleModels.shape(m,kinds[i],p[Math.imul(i,2)],p[(Math.imul(i,2)+1|0)],0.9);
}
static ballsCompare(m){
LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,(-0.42),(-0.05),0,0.46,0.46,0.46,15091773);
LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,(-0.52),0.1,0.34,0.12,0.12,0.08,16767433);
LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,0.6,(-0.22),0,0.23,0.23,0.23,16106818);
LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,0.55,(-0.15),0.18,0.06,0.06,0.04,16774084);
}
static ballPattern(m){
let p=LittleModels.centres(4,4,0.800000011920929,0);
LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,p[0],p[1],0,0.3,0.3,0.3,15091773);
LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,p[2],p[3],0,0.3,0.3,0.3,3835606);
LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,p[4],p[5],0,0.3,0.3,0.3,15091773);
LittleModels.ring_Mesh_D_D_D_D_D_I(m,p[6],p[7],0,0.28,0.06,16249832);
}
static shapePattern(m,kinds){
let n=(kinds.length+1|0);
let p=LittleModels.centres(n,n,0.8600000143051147,0);
for(let i=0;(i<kinds.length);i++)LittleModels.shape(m,kinds[i],p[Math.imul(i,2)],p[(Math.imul(i,2)+1|0)],0.72);
LittleModels.ring_Mesh_D_D_D_D_D_I(m,p[Math.imul(((n-1|0)),2)],p[(Math.imul(((n-1|0)),2)+1|0)],0,0.26,0.06,16249832);
}
static soundWave(m){
LittleModels.box_Mesh_D_D_D_D_D_D_I(m,(-0.55),(-0.05),0,0.32,0.6,0.3,16765286);
LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,(-0.55),(-0.05),0.16,0.17,0.17,0.1,16770202);
for(let i=0;(i<3);i++){
let r=(0.42+(i*0.24));
for(let k=0;(k<7);k++){
let a0=((-0.72)+((1.44*k)/7));
let a1=((-0.72)+((1.44*((k+1|0)))/7));
LittleModels.rod_Mesh_D_D_D_D_D_D_D_D_I(m,((-0.25)+(r*Math.cos(a0))),(r*Math.sin(a0)),0,((-0.25)+(r*Math.cos(a1))),(r*Math.sin(a1)),0,0.035,0.035,2923168);
}
}
}
static memorySet(m,kinds){
let p=LittleModels.centres(kinds.length,kinds.length,1.149999976158142,0);
for(let i=0;(i<kinds.length);i++){
switch(kinds[i]){
case "ball":LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,p[Math.imul(i,2)],p[(Math.imul(i,2)+1|0)],0,0.36,0.36,0.36,15091773);
break;
case "duck":LittleModels.duck_Mesh_D_D_D(m,p[Math.imul(i,2)],p[(Math.imul(i,2)+1|0)],0.92);
break;
case "boat":{
let b=new Mesh().$init$Mesh();
LittleModels.ship_Mesh(b);
LittleModels.stamp(m,b,p[Math.imul(i,2)],p[(Math.imul(i,2)+1|0)],0,0.8199999928474426);
break;
}
case "apple":LittleModels.apple(m,p[Math.imul(i,2)],p[(Math.imul(i,2)+1|0)],0.95,14236466);
break;
default:throw new Error(("Unknown memory item "+$s(kinds[i])));
}
}
}
static dotGroup(m,n,color){
let cols=((n<=4)?2:((n<=6)?3:((n<=10)?5:5)));
let dx=((n<=6)?0.41999998688697815:0.3400000035762787);
let dy=((n<=6)?0.41999998688697815:0.3400000035762787);
let p=LittleModels.centres(n,cols,dx,dy);
let r=((n<=6)?0.13500000536441803:0.10499999672174454);
for(let i=0;(i<n);i++){
LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,p[Math.imul(i,2)],p[(Math.imul(i,2)+1|0)],0,r,r,r,color);
}
if((n<=6)){
for(let i=0;(i<n);i++){
LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,(p[Math.imul(i,2)]-(r*0.3)),(p[(Math.imul(i,2)+1|0)]+(r*0.35)),(r*0.75),(r*0.22),(r*0.22),(r*0.16),16773840);
}
}
}
static tenFrame(m){
for(let i=0;(i<10);i++){
let r=(i/5|0);
let c=(i%5);
let x=$f(((c-2|0))*0.41999998688697815);
let y=$f(($f(0.5-r))*0.47999998927116394);
LittleModels.box_Mesh_D_D_D_D_D_D_I(m,x,y,(-0.08),0.36,0.38,0.05,2771558);
if((i<6))LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,x,y,0.02,0.13,0.13,0.12,15091773);
else LittleModels.ring_Mesh_D_D_D_D_D_I(m,x,y,0.02,0.11,0.04,10470618);
}
}
static missingTen(m){
for(let i=0;(i<10);i++){
let r=(i/5|0);
let c=(i%5);
let x=$f(((c-2|0))*0.41999998688697815);
let y=$f(($f(0.5-r))*0.47999998927116394);
LittleModels.box_Mesh_D_D_D_D_D_D_I(m,x,y,(-0.08),0.36,0.38,0.05,2771558);
if((i<7))LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,x,y,0.02,0.13,0.13,0.12,16765286);
else LittleModels.ring_Mesh_D_D_D_D_D_I(m,x,y,0.02,0.12,0.045,16249832);
}
}
static addPoints(){
let p=new Float32Array(10);
let red=LittleModels.centres(3,3,0.6200000047683716,0);
let green=LittleModels.centres(2,2,0.6200000047683716,0);
for(let i=0;(i<3);i++){
(p[Math.imul(i,2)]=$f(red[Math.imul(i,2)]-1));
(p[(Math.imul(i,2)+1|0)]=red[(Math.imul(i,2)+1|0)]);
}
for(let i=0;(i<2);i++){
(p[Math.imul(((i+3|0)),2)]=$f(green[Math.imul(i,2)]+1));
(p[(Math.imul(((i+3|0)),2)+1|0)]=green[(Math.imul(i,2)+1|0)]);
}
return p;
}
static applesAdd(m){
let p=LittleModels.addPoints();
for(let i=0;(i<3);i++)LittleModels.apple(m,p[Math.imul(i,2)],p[(Math.imul(i,2)+1|0)],0.84,14236466);
for(let i=3;(i<5);i++)LittleModels.apple(m,p[Math.imul(i,2)],p[(Math.imul(i,2)+1|0)],0.84,8106818);
LittleModels.plusSign(m,0,(-0.05),0.3400000035762787,16249832);
}
static plusSign(m,x,y,s,color){
LittleModels.box_Mesh_D_D_D_D_D_D_I(m,x,y,0,(s*1.1),(s*0.32),0.1,color);
LittleModels.box_Mesh_D_D_D_D_D_D_I(m,x,y,0,(s*0.32),(s*1.1),0.1,color);
}
static balloonsPop(m){
let p=LittleModels.centres(5,5,0.5799999833106995,0);
for(let i=0;(i<3);i++)LittleModels.balloon_Mesh_D_D_I(m,p[Math.imul(i,2)],(p[(Math.imul(i,2)+1|0)]+0.12),((i===0)?15091773:((i===1)?3835606:16106818)));
for(let i=3;(i<5);i++){
let x=p[Math.imul(i,2)];
let y=(p[(Math.imul(i,2)+1|0)]+0.5);
for(let k=0;(k<5);k++){
let a=(((2*3.141592653589793)*k)/5);
LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,(x+(0.16*Math.cos(a))),(y+(0.16*Math.sin(a))),0,0.06,0.06,0.06,(((k%2)===0)?15170726:15764028));
}
LittleModels.ring_Mesh_D_D_D_D_D_I(m,x,y,0,0.2,0.05,13621471);
}
}
static duck_Mesh_D_D_D(m,x,y,s){
LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,x,(y-(0.05*s)),0,(0.3*s),(0.23*s),(0.26*s),16106818);
LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,(x+(0.2*s)),(y+(0.14*s)),0,(0.16*s),(0.16*s),(0.15*s),16106818);
LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,(x+(0.36*s)),(y+(0.1*s)),0,(0.08*s),(0.045*s),(0.05*s),15764028);
LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,(x+(0.25*s)),(y+(0.19*s)),(0.13*s),(0.025*s),(0.025*s),(0.02*s),1780538);
LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,(x-(0.2*s)),(y+(0.02*s)),((-0.1)*s),(0.11*s),(0.08*s),(0.1*s),15775802);
}
static duckGroup(m,n){
let p=LittleModels.centres(n,((n<=3)?n:3),0.8600000143051147,0.699999988079071);
let s=((n>=5)?0.88:1);
for(let i=0;(i<n);i++)LittleModels.duck_Mesh_D_D_D(m,p[Math.imul(i,2)],p[(Math.imul(i,2)+1|0)],s);
}
static stars_Mesh_I(m,n){
let p=LittleModels.centres(n,2,0.7400000095367432,0.7400000095367432);
for(let i=0;(i<n);i++)LittleModels.shape(m,"star",p[Math.imul(i,2)],p[(Math.imul(i,2)+1|0)],0.62);
}
static blocks(m,n){
let tens=(n/10|0);
let ones=(n%10);
let slots=(tens+ones|0);
let x=$f((-((slots-1|0))|0)*0.1899999976158142);
for(let t=0;(t<tens);t++){
LittleModels.box_Mesh_D_D_D_D_D_D_I(m,x,0,0,0.26,1.05,0.26,3835606);
for(let k=1;(k<10);k++)LittleModels.box_Mesh_D_D_D_D_D_D_I(m,x,$f((-0.5249999761581421)+$f(k*0.10499999672174454)),0,0.28,0.02,0.28,2842524);
(x=$f(x+0.46000000834465027));
}
for(let o=0;(o<ones);o++){
LittleModels.box_Mesh_D_D_D_D_D_D_I(m,x,(-0.3799999952316284),0,0.26,0.26,0.26,16765286);
(x=$f(x+0.3799999952316284));
}
if((ones===0)){
}
}
static countersAdd(m){
let r=LittleModels.centres(8,4,0.3400000035762787,0.4000000059604645);
for(let i=0;(i<8);i++)LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,$f(r[Math.imul(i,2)]-0.7200000286102295),r[(Math.imul(i,2)+1|0)],0,0.12,0.12,0.12,15091773);
let b=LittleModels.centres(5,3,0.3400000035762787,0.4000000059604645);
for(let i=0;(i<5);i++)LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,$f(b[Math.imul(i,2)]+0.8600000143051147),b[(Math.imul(i,2)+1|0)],0,0.12,0.12,0.12,3835606);
LittleModels.plusSign(m,0.08,0,0.2800000011920929,16249832);
}
static countersTake(m){
let p=LittleModels.centres(13,5,0.3799999952316284,0.41999998688697815);
for(let i=0;(i<13);i++){
let x=p[Math.imul(i,2)];
let y=p[(Math.imul(i,2)+1|0)];
LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,x,y,0,0.12,0.12,0.12,((i>=9)?9742261:16765286));
if((i>=9)){
LittleModels.rod_Mesh_D_D_D_D_D_D_D_D_I(m,(x-0.12),(y-0.12),0.05,(x+0.12),(y+0.12),0.05,0.022,0.022,15091773);
LittleModels.rod_Mesh_D_D_D_D_D_D_D_D_I(m,(x-0.12),(y+0.12),0.05,(x+0.12),(y-0.12),0.05,0.022,0.022,15091773);
}
}
}
static fivesRow(m){
let c=LittleModels.centres(4,4,0.8600000143051147,0);
for(let k=0;(k<3);k++){
let cx=c[Math.imul(k,2)];
let cy=c[(Math.imul(k,2)+1|0)];
let rel=[Float32Array.of((-0.12999999523162842),0.12999999523162842),Float32Array.of(0.12999999523162842,0.12999999523162842),Float32Array.of((-0.12999999523162842),(-0.12999999523162842)),Float32Array.of(0.12999999523162842,(-0.12999999523162842)),Float32Array.of(0,0)];
for(const q of rel)LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,$f(cx+q[0]),$f(cy+q[1]),0,0.09,0.09,0.09,16765286);
}
LittleModels.ring_Mesh_D_D_D_D_D_I(m,c[6],c[7],0,0.28,0.06,16249832);
}
static birdsStory(m){
let p=LittleModels.centres(8,8,0.3400000035762787,0);
LittleModels.rod_Mesh_D_D_D_D_D_D_D_D_I(m,(-1.35),(-0.3),0,1.35,(-0.3),0,0.07,0.05,9067068);
for(let i=0;(i<8);i++){
let x=p[Math.imul(i,2)];
let y=(p[(Math.imul(i,2)+1|0)]-0.1);
let flying=(i>=3);
if(flying)(y+=0.52);
LittleModels.bird_Mesh_D_D_I_Bo(m,x,y,(((i%2)===0)?3835606:15764028),flying);
}
}
static bird_Mesh_D_D_I_Bo(m,x,y,color,flying){
LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,x,y,0,0.11,0.1,0.11,color);
LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,(x+0.09),(y+0.07),0,0.065,0.065,0.065,color);
LittleModels.rod_Mesh_D_D_D_D_D_D_D_D_I(m,(x+0.14),(y+0.07),0,(x+0.2),(y+0.05),0,0.025,0.006,16765286);
if(flying){
LittleModels.rod_Mesh_D_D_D_D_D_D_D_D_I(m,x,y,0,(x-0.17),(y+0.15),0,0.04,0.02,14674416);
LittleModels.rod_Mesh_D_D_D_D_D_D_D_D_I(m,x,y,0,(x+0.15),(y+0.16),0,0.04,0.02,14674416);
}
else {
LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,(x-0.1),(y+0.02),0,0.07,0.045,0.05,Mesh.mix_I_I_F(color,1780538,0.30000001192092896));
}
}
static sunModel(m){
LittleModels.shape(m,"sun",0,0,1.05);
}
static cat(m){
LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,0,0,0,0.42,0.38,0.36,15764028);
m.tri_F_F_F_F_F_F_F_F_F_I((-0.30000001192092896),0.25999999046325684,0,(-0.41999998688697815),0.5799999833106995,0,(-0.10000000149011612),0.36000001430511475,0,15764028);
m.tri_F_F_F_F_F_F_F_F_F_I(0.30000001192092896,0.25999999046325684,0,0.41999998688697815,0.5799999833106995,0,0.10000000149011612,0.36000001430511475,0,15764028);
LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,(-0.15),0.06,0.32,0.055,0.065,0.04,1780538);
LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,0.15,0.06,0.32,0.055,0.065,0.04,1780538);
LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,0,(-0.07),0.37,0.045,0.035,0.03,15170726);
for(let i=-1;(i<=1);(i=$int(i+2))){
LittleModels.rod_Mesh_D_D_D_D_D_D_D_D_I(m,(0.1*i),(-0.1),0.34,(0.42*i),((-0.06)-(i*0.02)),0.3,0.012,0.008,16249832);
LittleModels.rod_Mesh_D_D_D_D_D_D_D_D_I(m,(0.1*i),(-0.13),0.34,(0.42*i),((-0.16)-(i*0.02)),0.3,0.012,0.008,16249832);
}
}
static dog(m){
LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,0,0,0,0.4,0.38,0.35,12157781);
LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,0,(-0.1),0.28,0.2,0.16,0.16,15918793);
LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,0,(-0.08),0.43,0.07,0.05,0.04,1780538);
LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,(-0.14),0.08,0.31,0.05,0.055,0.04,1780538);
LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,0.14,0.08,0.31,0.05,0.055,0.04,1780538);
LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,(-0.36),0.05,0,0.1,0.2,0.12,9067068);
LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,0.36,0.05,0,0.1,0.2,0.12,9067068);
}
static hat(m){
LittleModels.rod_Mesh_D_D_D_D_D_D_D_D_I(m,0,(-0.16),0,0,(-0.12),0,0.44,0.44,3099514);
LittleModels.rod_Mesh_D_D_D_D_D_D_D_D_I(m,0,(-0.12),0,0,0.34,0,0.28,0.22,3825044);
LittleModels.rod_Mesh_D_D_D_D_D_D_D_D_I(m,0,(-0.02),0,0,0.04,0,0.3,0.3,16765286);
}
static cap(m){
LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,0,0.02,0,0.36,0.26,0.34,15091773);
LittleModels.box_Mesh_D_D_D_D_D_D_I(m,0,(-0.08),0.3,0.52,0.06,0.26,13187634);
}
static ship_Mesh(m){
LittleModels.box_Mesh_D_D_D_D_D_D_I(m,0,(-0.22),0,0.9,0.22,0.32,9067068);
m.tri_F_F_F_F_F_F_F_F_F_I((-0.44999998807907104),(-0.10999999940395355),0.1599999964237213,0.44999998807907104,(-0.10999999940395355),0.1599999964237213,0.30000001192092896,(-0.10999999940395355),0.30000001192092896,10120005);
LittleModels.rod_Mesh_D_D_D_D_D_D_D_D_I(m,0,(-0.1),0,0,0.55,0,0.03,0.025,9067068);
m.tri_F_F_F_F_F_F_F_F_F_I(0,0.5199999809265137,0,0,0.019999999552965164,0,0.41999998688697815,0.10000000149011612,0,16249832);
m.tri_F_F_F_F_F_F_F_F_F_I(0,0.47999998927116394,0,0,0.05999999865889549,0,(-0.3199999928474426),0.11999999731779099,0,15789024);
LittleModels.box_Mesh_D_D_D_D_D_D_I(m,0,(-0.3),0,0.92,0.05,0.34,3106728);
}
static cup_Mesh(m){
LittleModels.rod_Mesh_D_D_D_D_D_D_D_D_I(m,0,(-0.28),0,0,0.14,0,0.2,0.26,16249832);
LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,0,0.14,0,0.24,0.05,0.24,14216437);
LittleModels.ring_Mesh_D_D_D_D_D_I(m,0.3,(-0.06),0,0.14,0.055,16249832);
}
static chip(m){
LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,0,0,0,0.42,0.3,0.08,16765286);
LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,(-0.08),0.06,0.06,0.1,0.06,0.03,16773308);
LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,0.12,(-0.05),0.06,0.07,0.05,0.03,15764028);
LittleModels.box_Mesh_D_D_D_D_D_D_I(m,(-0.16),(-0.1),0.04,0.06,0.04,0.04,13204010);
}
static car_Mesh(m){
LittleModels.box_Mesh_D_D_D_D_D_D_I(m,0,(-0.08),0,0.82,0.24,0.4,15091773);
LittleModels.box_Mesh_D_D_D_D_D_D_I(m,(-0.05),0.12,0,0.44,0.2,0.34,15764028);
LittleModels.box_Mesh_D_D_D_D_D_D_I(m,(-0.05),0.13,0.175,0.26,0.12,0.02,9425908);
LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,(-0.26),(-0.22),0.19,0.11,0.11,0.08,1780538);
LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,0.26,(-0.22),0.19,0.11,0.11,0.08,1780538);
LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,(-0.26),(-0.22),(-0.19),0.11,0.11,0.08,1780538);
LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,0.26,(-0.22),(-0.19),0.11,0.11,0.08,1780538);
}
static fish_Mesh(m){
LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,0,0,0,0.34,0.22,0.18,9425908);
m.tri_F_F_F_F_F_F_F_F_F_I((-0.30000001192092896),0,0,(-0.6200000047683716),0.23999999463558197,0,(-0.6200000047683716),(-0.23999999463558197),0,2923168);
LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,0.2,0.05,0.14,0.05,0.05,0.04,1780538);
LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,0,0.15,0,0.12,0.1,0.06,2923168);
LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,(-0.05),(-0.2),0,0.1,0.06,0.05,2923168);
}
static scale(m){
LittleModels.box_Mesh_D_D_D_D_D_D_I(m,0,(-0.38),0,0.7,0.1,0.3,9067068);
LittleModels.rod_Mesh_D_D_D_D_D_D_D_D_I(m,0,(-0.34),0,0,0.3,0,0.05,0.04,9067068);
LittleModels.rod_Mesh_D_D_D_D_D_D_D_D_I(m,(-0.62),0.26,0,0.62,0.26,0,0.04,0.04,9067068);
for(let side=-1;(side<=1);(side=$int(side+2))){
LittleModels.rod_Mesh_D_D_D_D_D_D_D_D_I(m,(0.56*side),0.26,0,(0.56*side),(-0.02),0,0.015,0.015,14275782);
LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,(0.56*side),(-0.06),0,0.24,0.06,0.2,9418439);
}
LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,0,0.3,0,0.08,0.08,0.08,16765286);
}
static makeIcon(m,index){
switch(index){
case 0:LittleModels.bread(m);
break;
case 1:LittleModels.paper(m);
break;
case 2:LittleModels.sweater(m);
break;
case 3:LittleModels.honey(m);
break;
case 4:LittleModels.cheese(m);
break;
default:throw new Error(("Unknown making icon "+$s(index)));
}
}
static filmIcon(m,index){
LittleModels.makeIcon(m,index);
let z=0.550000011920929;
m.tri_F_F_F_F_F_F_F_F_F_I((-0.6200000047683716),0.5799999833106995,z,(-0.6200000047683716),0.25999999046325684,z,(-0.2800000011920929),0.41999998688697815,z,16774880);
}
static stamp(dest,src,ox,oy,oz,scale){
for(let i=0;(i<src._size);(i=$int(i+6))){
let color=((((Math.floor($f(src._data[(i+3|0)]*255)+.5)<<16))|((Math.floor($f(src._data[(i+4|0)]*255)+.5)<<8)))|Math.floor($f(src._data[(i+5|0)]*255)+.5));
dest.point_F_F_F_I($f($f(src._data[i]*scale)+ox),$f($f(src._data[(i+1|0)]*scale)+oy),$f($f(src._data[(i+2|0)]*scale)+oz),color);
}
}
static makeMenu(m){
let a=new Mesh().$init$Mesh();
LittleModels.makeIcon(a,0);
LittleModels.stamp(m,a,(-0.8199999928474426),0.019999999552965164,0,0.6200000047683716);
let b=new Mesh().$init$Mesh();
LittleModels.makeIcon(b,1);
LittleModels.stamp(m,b,(-0.05000000074505806),0.05999999865889549,0,0.6200000047683716);
let c=new Mesh().$init$Mesh();
LittleModels.makeIcon(c,3);
LittleModels.stamp(m,c,0.7799999713897705,0.019999999552965164,0,0.6200000047683716);
}
static watchMenu(m){
let a=new Mesh().$init$Mesh();
LittleModels.filmIcon(a,0);
LittleModels.stamp(m,a,0,0,0,1);
}
static ageTile(m,age){
let n=(age+4|0);
let cols=((n<=4)?2:((n<=6)?3:4));
let rows=((((n+cols|0)-1|0))/cols|0);
let colors=Int32Array.of(15091773,3835606,16106818,5217880,15764028,9068480,2923168,15170726);
let k=0;
for(let r=0;(r<rows);r++){
let inRow=Math.min(cols,(n-Math.imul(r,cols)|0));
for(let c=0;(c<inRow);c++,k++){
let x=$f(($f(c-$f(((inRow-1|0))/2)))*0.47999998927116394);
let y=$f(($f($f(((rows-1|0))/2)-r))*0.47999998927116394);
LittleModels.box_Mesh_D_D_D_D_D_D_I(m,x,y,0,0.36,0.36,0.36,colors[(k%colors.length)]);
}
}
}
static bread(m){
LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,0,(-0.06),0,0.56,0.32,0.34,13208139);
LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,0,0.06,0.04,0.48,0.26,0.3,14524253);
for(let i=-2;(i<=2);i++){
LittleModels.rod_Mesh_D_D_D_D_D_D_D_D_I(m,((i*0.16)-0.04),0.19,0.26,((i*0.16)+0.09),0.27,0.26,0.035,0.02,15777912);
}
for(let i=0;(i<3);i++)LittleModels.box_Mesh_D_D_D_D_D_D_I(m,0,((-0.02)+(((i-1|0))*0.01)),((-0.3)-(i*0.03)),(0.8-(i*0.1)),0.12,0.03,14262368);
}
static paper(m){
for(let i=0;(i<4);i++){
LittleModels.box_Mesh_D_D_D_D_D_D_I(m,0,((-0.18)+(i*0.07)),0,(0.78-(i*0.02)),0.05,0.56,(((i%2)===0)?16249832:15331056));
}
LittleModels.box_Mesh_D_D_D_D_D_D_I(m,0,0.1,0,0.8,0.03,0.58,16777215);
for(let i=0;(i<3);i++)LittleModels.box_Mesh_D_D_D_D_D_D_I(m,(-0.16),0.13,(0.15-(i*0.12)),0.36,0.012,0.02,9418439);
}
static sweater(m){
let wool=4161476;
LittleModels.box_Mesh_D_D_D_D_D_D_I(m,0,0,0,0.62,0.7,0.26,wool);
LittleModels.box_Mesh_D_D_D_D_D_D_I(m,(-0.44),0.1,0,0.26,0.46,0.24,wool);
LittleModels.box_Mesh_D_D_D_D_D_D_I(m,0.44,0.1,0,0.26,0.46,0.24,wool);
LittleModels.box_Mesh_D_D_D_D_D_D_I(m,0,0.4,0,0.3,0.12,0.2,2973593);
for(let i=0;(i<3);i++)LittleModels.box_Mesh_D_D_D_D_D_D_I(m,0,(0.2-(i*0.16)),0.135,0.56,0.035,0.02,8827872);
LittleModels.box_Mesh_D_D_D_D_D_D_I(m,(-0.44),(-0.16),0,0.27,0.1,0.25,2973593);
LittleModels.box_Mesh_D_D_D_D_D_D_I(m,0.44,(-0.16),0,0.27,0.1,0.25,2973593);
}
static honey(m){
LittleModels.rod_Mesh_D_D_D_D_D_D_D_D_I(m,0,(-0.1),0,0,0.3,0,0.3,0.26,15906364);
LittleModels.rod_Mesh_D_D_D_D_D_D_D_D_I(m,0,0.3,0,0,0.38,0,0.28,0.28,16765286);
LittleModels.box_Mesh_D_D_D_D_D_D_I(m,0,0.42,0,0.52,0.1,0.52,12157486);
LittleModels.box_Mesh_D_D_D_D_D_D_I(m,0,0.02,0,0.4,0.28,0.02,16773314);
for(let i=0;(i<2);i++)LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,((-0.08)+(i*0.16)),0.02,0.03,0.045,0.05,0.02,8014364);
}
static cheese(m){
LittleModels.rod_Mesh_D_D_D_D_D_D_D_D_I(m,0,(-0.05),0,0,0.22,0,0.56,0.56,16106818);
LittleModels.rod_Mesh_D_D_D_D_D_D_D_D_I(m,0,0.2,0,0,0.26,0,0.52,0.5,16241498);
for(let i=0;(i<5);i++){
let a=((((2*3.141592653589793)*i)/5)+0.4);
LittleModels.ball_Mesh_D_D_D_D_D_D_I(m,(0.3*Math.cos(a)),0.265,(0.3*Math.sin(a)),0.08,0.02,0.08,14723374);
}
m.tri_F_F_F_F_F_F_F_F_F_I((-0.550000011920929),0.23999999463558197,(-0.20000000298023224),(-0.550000011920929),0.23999999463558197,0.30000001192092896,(-0.05000000074505806),0.23999999463558197,0.05000000074505806,15918793);
m.tri_F_F_F_F_F_F_F_F_F_I((-0.550000011920929),0.23999999463558197,(-0.20000000298023224),(-0.05000000074505806),0.23999999463558197,0.05000000074505806,(-0.20000000298023224),0.23999999463558197,(-0.30000001192092896),15979130);
}
}
$lazy(LittleModels,[],()=>{});
class PlayPark extends PlayWorld {
constructor(){super();this._found=null;this._stars=0;this._x$PlayPark=null;this._z$PlayPark=null;this._face$PlayPark=null;this._owner$PlayPark=null;this._part$PlayPark=null;this._rocket$PlayPark=0;this._dino$PlayPark=0;this._spray$PlayPark=0;this._robot$PlayPark=0;this._whirl$PlayPark=0;this._whirlSpeed$PlayPark=0;this._carousel$PlayPark=0;this._train$PlayPark=0;this._trainSpeed$PlayPark=0;this._trainRush$PlayPark=0;this._rainbow$PlayPark=0;this._party$PlayPark=0;this._seasonAge$PlayPark=0;this._keyDip$PlayPark=null;this._popped$PlayPark=null;this._duckHop$PlayPark=null;this._played$PlayPark=null;this._blockY$PlayPark=null;this._blockV$PlayPark=null;this._tumble$PlayPark=null;this._blocks$PlayPark=0;this._season$PlayPark=0;this._ducksCounted$PlayPark=0;this._fallen$PlayPark=0;this._parent$PlayPark=null;}
$fields$PlayPark(){this._found=new Array(12).fill(false);
this._x$PlayPark=new Float32Array(12);
this._z$PlayPark=new Float32Array(12);
this._face$PlayPark=new Float32Array(12);
this._owner$PlayPark=new Int32Array(64);
this._part$PlayPark=new Int32Array(64);
this._rocket$PlayPark=-1;
this._dino$PlayPark=-1;
this._spray$PlayPark=-1;
this._robot$PlayPark=-1;
this._whirlSpeed$PlayPark=0.25;
this._carousel$PlayPark=-1;
this._train$PlayPark=2.200000047683716;
this._trainSpeed$PlayPark=0.12999999523162842;
this._party$PlayPark=-1;
this._seasonAge$PlayPark=9;
this._keyDip$PlayPark=new Float32Array(8);
this._popped$PlayPark=new Float32Array(8);
this._duckHop$PlayPark=new Float32Array(5);
this._played$PlayPark=new Array(8).fill(false);
this._blockY$PlayPark=new Float32Array(8);
this._blockV$PlayPark=new Float32Array(8);
this._tumble$PlayPark=Array.from({length:8},()=>new Float32Array(6));
this._blocks$PlayPark=3;
this._season$PlayPark=1;
this._fallen$PlayPark=-1;
this._parent$PlayPark=new Float32Array(16);
}
$init$PlayPark(){this.$init$PlayWorld();
this.$fields$PlayPark();
for(let i=0;(i<12);i++){
let a=(PlayPark._ANGLE[i]/180*Math.PI);
(this._x$PlayPark[i]=$f(PlayPark._AWAY[i]*PlayWorld.sin(a)));
(this._z$PlayPark[i]=$f((-PlayPark._AWAY[i])*PlayWorld.cos(a)));
(this._face$PlayPark[i]=$f((-a)));
}
for(let i=0;(i<8);i++){
(this._popped$PlayPark[i]=9);
(this._blockY$PlayPark[i]=$f(i*0.36000001430511475));
}
this.build$PlayPark();
this.say("Welcome to the play park!","play_park-intro");
return this;}
surroundings(){
return "round_park";
}
build$PlayPark(){
this.sky_I_I_I(16774097,10216434,4037600);
this.ground_I_I(8835433,12181642);
this.hills(7652197,9687668);
this.disc(0,0,2,2,0.012000000104308128,16179891,15520410);
for(let i=0;(i<12);i++){
if((((i===3)||(i===6))||(i===10)))continue;
let r=((i===0)?1.7000000476837158:((i===11)?2.299999952316284:((i===9)?2:1.4500000476837158)));
if((i===9)){
this.disc(this._x$PlayPark[i],this._z$PlayPark[i],$f(r+0.25),$f($f(r*0.8500000238418579)+0.20000000298023224),0.019999999552965164,16179891,15520410);
this.disc(this._x$PlayPark[i],this._z$PlayPark[i],r,$f(r*0.8500000238418579),0.03500000014901161,5030886,8838896);
}
else this.disc(this._x$PlayPark[i],this._z$PlayPark[i],r,r,0.014999999664723873,Mesh.mix_I_I_F(16179891,PlayModels._RAINBOW_COLORS[(i%8)],0.25),15981742);
}
this._scenery.lathe(this._x$PlayPark[0],(-1.5),this._z$PlayPark[0],20,9148840,Float32Array.of(1.149999976158142,0,1,0.14000000059604645,0,0.14000000059604645));
this._scenery.torus(this._x$PlayPark[0],$f((-1.5)+0.15000000596046448),this._z$PlayPark[0],0.8199999928474426,0.029999999329447746,28,6,true,16765503);
for(let i=0;(i<7);i++){
let y=$f($f((-1.5)+0.14000000059604645)+$f(i*0.44999998807907104));
for(let s=-1;(s<=1);(s=$int(s+2)))this._scenery.rod_F_F_F_F_F_F_F_F_I($f($f(this._x$PlayPark[0]-1.350000023841858)+$f(s*0.1599999964237213)),y,this._z$PlayPark[0],$f($f(this._x$PlayPark[0]-1.350000023841858)+$f(s*0.1599999964237213)),$f(y+0.44999998807907104),this._z$PlayPark[0],0.03500000014901161,0.03500000014901161,14964526);
this._scenery.rod_F_F_F_F_F_F_F_F_I($f(this._x$PlayPark[0]-1.5099999904632568),y,this._z$PlayPark[0],$f(this._x$PlayPark[0]-1.190000057220459),$f(y+0.44999998807907104),this._z$PlayPark[0],0.02199999988079071,0.02199999988079071,15764028);
}
let r=PlayPark._AWAY[6];
this._scenery.torus(0,$f((-1.5)+0.05000000074505806),0,$f(r-0.23999999463558197),0.02500000037252903,72,5,true,9279910);
this._scenery.torus(0,$f((-1.5)+0.05000000074505806),0,$f(r+0.23999999463558197),0.02500000037252903,72,5,true,9279910);
let p=new Float32Array(16);
let tie=new Mesh().$init$Mesh();
tie.box_F_F_F_F_F_F_I(0,0,0,0.7200000286102295,0.03999999910593033,0.12999999523162842,10120005);
for(let i=0;(i<60);i++){
let a=((3.141592653589793*i)/30);
StoryStage.pose_AF_F_F_F_F_F_F_F(p,$f(r*PlayWorld.sin(a)),$f((-1.5)+0.02500000037252903),$f((-r)*PlayWorld.cos(a)),$f($f((-a))+$f($f(3.141592653589793)/2)),0,0,1);
this._scenery.add(tie,p);
}
this._scenery.box_F_F_F_F_F_F_I(0,(-0.9300000071525574),(-2.2799999713897705),2.180000066757202,0.07000000029802322,0.5,6113930);
for(let s=-1;(s<=1);(s=$int(s+2)))this._scenery.tube(8,6113930,Float32Array.of($f(s*0.9800000190734863),(-0.9399999976158142),(-2.2799999713897705),0.04500000178813934,$f(s*1.059999942779541),(-1.5),(-2.2799999713897705),0.04500000178813934));
let tx=this._x$PlayPark[7];
let tz=this._z$PlayPark[7];
this._scenery.tube(12,9067066,Float32Array.of(tx,(-1.5),tz,0.36000001430511475,$f(tx+0.03999999910593033),$f((-1.5)+0.44999998807907104),tz,0.23999999463558197,tx,$f((-1.5)+1.2999999523162842),tz,0.20000000298023224,$f(tx+0.05000000074505806),$f((-1.5)+2),tz,0.1599999964237213));
this._scenery.tube(8,9067066,Float32Array.of(tx,$f((-1.5)+1.2000000476837158),tz,0.11999999731779099,$f(tx-0.5),$f((-1.5)+1.7999999523162842),$f(tz+0.05000000074505806),0.07999999821186066,$f(tx-0.800000011920929),$f((-1.5)+2.0999999046325684),tz,0.05000000074505806));
this._scenery.tube(8,9067066,Float32Array.of(tx,$f((-1.5)+1.2999999523162842),tz,0.11999999731779099,$f(tx+0.5),$f((-1.5)+1.7999999523162842),$f(tz+0.05000000074505806),0.07999999821186066,$f(tx+0.800000011920929),$f((-1.5)+2.049999952316284),tz,0.05000000074505806));
this._scenery.lathe(this._x$PlayPark[4],(-1.5),this._z$PlayPark[4],14,15681391,Float32Array.of(0.44999998807907104,0,0.4000000059604645,0.3499999940395355,0.4399999976158142,0.36000001430511475,0,0.36000001430511475));
this._scenery.torus(this._x$PlayPark[4],$f((-1.5)+0.18000000715255737),this._z$PlayPark[4],0.4300000071525574,0.029999999329447746,20,6,true,16765503);
for(let i=0;(i<9);i++){
let a=(i*0.7);
let q=$f(this._x$PlayPark[9]+$f(2.049999952316284*PlayWorld.cos(a)));
let w=$f(this._z$PlayPark[9]+$f(1.75*PlayWorld.sin(a)));
this._scenery.tube(5,5218378,Float32Array.of(q,(-1.5),w,0.019999999552965164,$f(q+0.029999999329447746),$f((-1.5)+0.44999998807907104),w,0.014999999664723873));
this._scenery.orb($f(q+0.029999999329447746),$f((-1.5)+0.5199999809265137),w,0.03500000014901161,0.10000000149011612,0.03500000014901161,8,5,9067066);
}
for(let i=0;(i<4);i++)this._scenery.orb($f(this._x$PlayPark[9]+$f(0.8999999761581421*PlayWorld.cos(((i*1.6)+0.5)))),$f((-1.5)+0.04500000178813934),$f(this._z$PlayPark[9]+$f(0.800000011920929*PlayWorld.sin(((i*1.6)+0.5)))),0.17000000178813934,0.014999999664723873,0.15000000596046448,10,4,6274914);
for(let i=0;(i<26);i++){
let a=$f($f(i*0.24169999361038208)+0.07999999821186066);
let d=$f(12.5+this.between(0,5));
if((Math.abs(Math.sin($f(a/2)))<0.11999999731779099))continue;
this.stand(50,$f(d*PlayWorld.sin(a)),$f((-d)*PlayWorld.cos(a)),i,this.between(1.5,2.5));
}
this.stand(41,(-7.599999904632568),(-14.5),0.44999998807907104,2.5);
this.stand(36,7.900000095367432,(-13.5),(-0.5),1.7999999523162842);
this.stand(36,10.800000190734863,(-11.800000190734863),(-0.75),1.5);
this.stand(36,-14,3,1.7999999523162842,1.899999976158142);
this.stand(41,5,14.5,3.5,2.5999999046325684);
this.lawnFlowers(46,2.5999999046325684,12);
}
mine$PlayPark(surprise,piece,px,py,pz,r){
let id=this.toy(px,py,pz,r);
(this._owner$PlayPark[id]=surprise);
(this._part$PlayPark[id]=piece);
}
step(dt){
if((this._rocket$PlayPark>=0)){
let before=this._rocket$PlayPark;
(this._rocket$PlayPark=$f(this._rocket$PlayPark+dt));
if(((before<2.4000000953674316)&&(this._rocket$PlayPark>=2.4000000953674316)))this.whoosh(3.200000047683716);
if((((this._rocket$PlayPark>2.200000047683716)&&(this._rocket$PlayPark<4.199999809265137))&&!this._calm))this.spark(4,16052714,false,$f(this._x$PlayPark[0]+this.between((-0.5),0.5)),$f((-1.5)+0.20000000298023224),$f(this._z$PlayPark[0]+this.between((-0.30000001192092896),0.5)),this.between((-1.600000023841858),1.600000023841858),this.between(0.10000000149011612,0.699999988079071),this.between((-0.30000001192092896),1.2000000476837158),1.5,this.between(0.30000001192092896,0.550000011920929),0);
if(((before<14.399999618530273)&&(this._rocket$PlayPark>=14.399999618530273))){
this.thud(0);
this.burst(4,16052714,false,this._x$PlayPark[0],$f((-1.5)+0.20000000298023224),this._z$PlayPark[0],7,1.2000000476837158,0.3499999940395355,0);
}
if((this._rocket$PlayPark>15))(this._rocket$PlayPark=-1);
}
this.mine$PlayPark(0,0,this._x$PlayPark[0],$f($f((-1.5)+1.7000000476837158)+Math.min(4,this.rocketHeight$PlayPark())),this._z$PlayPark[0],1.4500000476837158);
if((this._dino$PlayPark>=0)){
let before=this._dino$PlayPark;
(this._dino$PlayPark=$f(this._dino$PlayPark+dt));
for(let i=0;(i<2);i++){
let land=$f(0.5199999809265137+$f(i*0.5199999809265137));
if(((before<land)&&(this._dino$PlayPark>=land))){
this.thud(0);
this.burst(4,15983549,false,this._x$PlayPark[1],$f((-1.5)+0.10000000149011612),this._z$PlayPark[1],5,1.2999999523162842,0.20000000298023224,0);
}
}
if((this._dino$PlayPark>2.5999999046325684))(this._dino$PlayPark=-1);
}
this.mine$PlayPark(1,0,this._x$PlayPark[1],$f((-1.5)+1.4500000476837158),this._z$PlayPark[1],1.25);
if((this._spray$PlayPark>=0)){
(this._spray$PlayPark=$f(this._spray$PlayPark+dt));
if(((this._spray$PlayPark>0.5)&&(this._spray$PlayPark<2.700000047683716)))for(let i=0;(i<((this._calm?1:2)));i++)this.spark(0,((i===0)?9430011:14284543),false,this.trunkTip$PlayPark(0),this.trunkTip$PlayPark(1),this.trunkTip$PlayPark(2),this.between((-1.2999999523162842),0.5),this.between(2.5999999046325684,3.799999952316284),this.between(1,2),1.25,this.between(0.03500000014901161,0.07000000029802322),6);
if((this._spray$PlayPark>3.200000047683716))(this._spray$PlayPark=-1);
}
this.mine$PlayPark(2,0,this._x$PlayPark[2],$f((-1.5)+1.4500000476837158),this._z$PlayPark[2],1.350000023841858);
for(let i=0;(i<8);i++){
(this._keyDip$PlayPark[i]=Math.max(0,$f(this._keyDip$PlayPark[i]-$f(dt*3.5))));
this.mine$PlayPark(3,i,$f(($f(i-3.5))*0.2619999945163727),(-0.8500000238418579),(-2.200000047683716),0.1550000011920929);
}
(this._rainbow$PlayPark=Math.max(0,$f(this._rainbow$PlayPark-dt)));
for(let i=0;(i<8);i++){
(this._popped$PlayPark[i]+=dt);
if((this._popped$PlayPark[i]>4))this.mine$PlayPark(4,i,this.balloonX$PlayPark(i),this.balloonY$PlayPark(i),this.balloonZ$PlayPark(i),0.4000000059604645);
}
if((this._fallen$PlayPark>=0)){
(this._fallen$PlayPark=$f(this._fallen$PlayPark+dt));
for(const t of this._tumble$PlayPark){
(t[4]-=$f(7*dt));
for(let k=0;(k<3);k++)(t[k]+=$f(t[(3+k|0)]*dt));
if((t[1]<0.18000000715255737)){
(t[1]=0.18000000715255737);
(t[4]=$f(Math.abs(t[4])*0.3499999940395355));
(t[3]*=0.5);
(t[5]*=0.5);
}
}
if((this._fallen$PlayPark>3.200000047683716)){
(this._fallen$PlayPark=-1);
(this._blocks$PlayPark=1);
(this._blockY$PlayPark[0]=0);
}
}
else for(let i=0;(i<this._blocks$PlayPark);i++){
if((this._blockY$PlayPark[i]<=$f(i*0.36000001430511475)))continue;
(this._blockV$PlayPark[i]-=$f(9*dt));
(this._blockY$PlayPark[i]+=$f(this._blockV$PlayPark[i]*dt));
if((this._blockY$PlayPark[i]<=$f(i*0.36000001430511475))){
(this._blockY$PlayPark[i]=$f(i*0.36000001430511475));
(this._blockV$PlayPark[i]=0);
this.sound(Float32Array.of((300+Math.imul(i,70)|0),(210+Math.imul(i,60)|0),0.09000000357627869,0.30000001192092896,0.550000011920929,0,0,0.30000001192092896));
}
}
if((((this._blocks$PlayPark===8)&&(this._fallen$PlayPark<0))&&(this._blockY$PlayPark[7]<=$f(7*0.36000001430511475))))this.topple$PlayPark();
this.mine$PlayPark(5,0,this._x$PlayPark[5],$f((-1.5)+0.8999999761581421),this._z$PlayPark[5],1.149999976158142);
(this._trainRush$PlayPark=Math.max(0,$f(this._trainRush$PlayPark-dt)));
(this._trainSpeed$PlayPark=$f(this._trainSpeed$PlayPark+$f(($f((((this._trainRush$PlayPark>0)?0.6200000047683716:0.12999999523162842))-this._trainSpeed$PlayPark))*Math.min(1,$f(dt*1.5)))));
let was=this._train$PlayPark;
(this._train$PlayPark=$f(this._train$PlayPark+$f(this._trainSpeed$PlayPark*dt)));
if((!this._calm&&($int(($f(was*(((this._trainRush$PlayPark>0)?9:5)))))!==$int(($f(this._train$PlayPark*(((this._trainRush$PlayPark>0)?9:5)))))))){
let r=PlayPark._AWAY[6];
this.spark(4,16250871,false,$f(r*PlayWorld.sin(this._train$PlayPark)),$f((-1.5)+1.25),$f((-r)*PlayWorld.cos(this._train$PlayPark)),0,0.75,0,1.399999976158142,0.12999999523162842,0);
}
for(let i=0;(i<4);i++){
let a=(this._train$PlayPark-(i*0.245));
this.mine$PlayPark(6,i,$f(PlayPark._AWAY[6]*PlayWorld.sin(a)),$f((-1.5)+0.550000011920929),$f((-PlayPark._AWAY[6])*PlayWorld.cos(a)),0.6200000047683716);
}
(this._seasonAge$PlayPark=$f(this._seasonAge$PlayPark+dt));
if(((((((this._season$PlayPark===2)||(this._season$PlayPark===3))||(this._season$PlayPark===0)))&&!this._calm)&&($int(($f(this._clock*4)))!==$int(($f(($f(this._clock-dt))*4))))))this.spark(((this._season$PlayPark===3)?0:1),((this._season$PlayPark===3)?16777215:((this._season$PlayPark===0)?16765154:(this._rng.nextBoolean()?15764028:14964526))),false,$f(this._x$PlayPark[7]+this.between((-1.600000023841858),1.600000023841858)),$f((-1.5)+this.between(1.7999999523162842,3)),$f(this._z$PlayPark[7]+this.between((-0.6000000238418579),1)),this.between((-0.20000000298023224),0.20000000298023224),(-0.3499999940395355),this.between((-0.10000000149011612),0.20000000298023224),2.5999999046325684,((this._season$PlayPark===3)?0.03500000014901161:0.05999999865889549),0.07999999821186066);
this.mine$PlayPark(7,0,this._x$PlayPark[7],$f((-1.5)+2.0999999046325684),this._z$PlayPark[7],1.649999976158142);
if((this._robot$PlayPark>=0)){
(this._robot$PlayPark=$f(this._robot$PlayPark+dt));
if((this._robot$PlayPark>4.800000190734863))(this._robot$PlayPark=-1);
}
this.mine$PlayPark(8,0,this._x$PlayPark[8],$f((-1.5)+1),this._z$PlayPark[8],1.0499999523162842);
for(let i=0;(i<5);i++){
(this._duckHop$PlayPark[i]=Math.max(0,$f(this._duckHop$PlayPark[i]-$f(dt*1.7000000476837158))));
this.mine$PlayPark(9,i,this.duckX$PlayPark(i),$f((-1.5)+0.3499999940395355),this.duckZ$PlayPark(i),0.36000001430511475);
}
this.mine$PlayPark(10,0,this._x$PlayPark[10],13.5,this._z$PlayPark[10],3.5999999046325684);
if((this._carousel$PlayPark>=0)){
(this._carousel$PlayPark=$f(this._carousel$PlayPark+dt));
if((this._carousel$PlayPark>7))(this._carousel$PlayPark=-1);
}
(this._whirlSpeed$PlayPark=$f(this._whirlSpeed$PlayPark+$f(($f((((this._carousel$PlayPark>=0)?1.5:0.25))-this._whirlSpeed$PlayPark))*Math.min(1,$f(dt*1.2999999523162842)))));
(this._whirl$PlayPark=$f(this._whirl$PlayPark+$f(this._whirlSpeed$PlayPark*dt)));
this.mine$PlayPark(11,0,this._x$PlayPark[11],$f((-1.5)+1.7000000476837158),this._z$PlayPark[11],2);
if((this._party$PlayPark>=0)){
let before=$int(($f(this._party$PlayPark*2.200000047683716)));
(this._party$PlayPark=$f(this._party$PlayPark+dt));
if((($int(($f(this._party$PlayPark*2.200000047683716)))!==before)&&(this._party$PlayPark<11))){
let a=this.between((-0.8500000238418579),0.8500000238418579);
let y=this.between(5,9);
let c=PlayModels._RAINBOW_COLORS[this._rng.nextInt(8)];
this.burst(2,c,true,$f(15*PlayWorld.sin(a)),y,$f(-15*PlayWorld.cos(a)),11,3.4000000953674316,0.20000000298023224,1.600000023841858);
this.sound(Float32Array.of(240,60,0.5,0.800000011920929,0.550000011920929,0,0.05000000074505806,0));
}
if((this._party$PlayPark>13))(this._party$PlayPark=-1);
}
}
rocketHeight$PlayPark(){
if((this._rocket$PlayPark<2.4000000953674316))return 0;
if((this._rocket$PlayPark<6.800000190734863)){
let t=$f(this._rocket$PlayPark-2.4000000953674316);
return $f($f(1.75*t)*t);
}
return $f(24*($f(1-PlayWorld.ease($f(($f(this._rocket$PlayPark-6.800000190734863))/7.599999904632568)))));
}
trunkTip$PlayPark(axis){
let s=1.25;
let lx=0;
let ly=1.7200000286102295;
let lz=1.7200000286102295;
let a=this._face$PlayPark[2];
return ((axis===0)?$f(this._x$PlayPark[2]+$f(s*($f($f(lx*PlayWorld.cos(a))+$f(lz*PlayWorld.sin(a)))))):((axis===1)?$f((-1.5)+$f(s*ly)):$f(this._z$PlayPark[2]+$f(s*($f($f(lz*PlayWorld.cos(a))-$f(lx*PlayWorld.sin(a))))))));
}
balloonX$PlayPark(i){
return $f($f(this._x$PlayPark[4]+$f($f(PlayWorld.cos(this._face$PlayPark[4])*($f(((i%4))-1.5)))*0.7200000286102295))+$f(0.05999999865889549*PlayWorld.sin(((this._clock*1.1)+i))));
}
balloonZ$PlayPark(i){
return $f(this._z$PlayPark[4]-$f($f(PlayWorld.sin(this._face$PlayPark[4])*($f(((i%4))-1.5)))*0.7200000286102295));
}
balloonY$PlayPark(i){
return $f($f($f($f((-1.5)+1.75)+$f(((i/4|0))*0.949999988079071))+$f(0.18000000715255737*(((i%2)))))+$f(0.09000000357627869*PlayWorld.sin(((this._clock*1.4)+(i*1.7)))));
}
duckX$PlayPark(i){
return $f(this._x$PlayPark[9]+$f(1.25*PlayWorld.cos(((this._clock*0.22)+(i*1.257)))));
}
duckZ$PlayPark(i){
return $f(this._z$PlayPark[9]+$f(0.9800000190734863*PlayWorld.sin(((this._clock*0.22)+(i*1.257)))));
}
topple$PlayPark(){
(this._fallen$PlayPark=0);
for(let i=0;(i<8);i++){
let t=this._tumble$PlayPark[i];
(t[0]=0);
(t[1]=$f($f(i*0.36000001430511475)+0.18000000715255737));
(t[2]=0);
(t[3]=$f(this.between((-1.5),1.5)*($f(0.4000000059604645+$f(i*0.1599999964237213)))));
(t[4]=this.between(0,1.600000023841858));
(t[5]=$f(this.between((-0.30000001192092896),1.2999999523162842)*($f(0.4000000059604645+$f(i*0.11999999731779099)))));
}
this.thud(0);
this.thud(0.18000000715255737);
this.thud(0.41999998688697815);
this.thud(0.6000000238418579);
this.burst(1,-1,false,this._x$PlayPark[5],$f((-1.5)+2),this._z$PlayPark[5],14,2.4000000953674316,0.09000000357627869,3);
}
dwell(toy){
if((toy>=this._toyCount))return 0;
return ((this._owner$PlayPark[toy]===3)?0.2199999988079071:((this._owner$PlayPark[toy]===10)?1.100000023841858:0.6000000238418579));
}
touch(toy){
if(((toy<0)||(toy>=this._toyCount)))return;
let who=this._owner$PlayPark[toy];
let piece=this._part$PlayPark[toy];
this.play_I_I$PlayPark(who,piece);
if(!this._found[who]){
(this._found[who]=true);
this._stars++;
if((who!==3))this.sound(Float32Array.of(1175,1568,0.3499999940395355,0,0.3499999940395355,0,0.10000000149011612,0));
this.say(PlayPark.title(who),($s(("play_"+$s(PlayPark._IDS[who])))+"-fact"));
if((this._stars===12)){
(this._party$PlayPark=0);
this.fanfare();
this.say("You found every surprise!","play_park-answer");
}
}
else if((who===7))this.say(PlayPark._SEASON_NAMES[this._season$PlayPark],null);
else if((who===10))this.say(((this._nightTarget>0.5)?"Good night, sun!":"Good morning!"),null);
}
static title(who){
switch(who){
case 0:return "3, 2, 1, blast off!";
case 1:return "Stomp, stomp, roar!";
case 2:return "Splash!";
case 3:return "Play the rainbow!";
case 4:return "Pop all eight!";
case 5:return "How tall can it grow?";
case 6:return "All aboard!";
case 7:return "The seasons change";
case 8:return "Dance with the robot!";
case 9:return "Count the ducks!";
case 10:return "Good night, sun!";
default:return "Round and round!";
}
}
play_I_I$PlayPark(who,piece){
switch(who){
case 0:if((this._rocket$PlayPark>=0))return;
(this._rocket$PlayPark=0);
for(let i=0;(i<3);i++)this.sound(Float32Array.of(660,660,0.18000000715255737,0,0.5,0,$f(i*0.800000011920929),0.20000000298023224));
break;
case 1:if((this._dino$PlayPark<0)){
(this._dino$PlayPark=0);
this._sounds.add(Float32Array.of(150,62,1.100000023841858,0.3499999940395355,0.800000011920929,27,1.100000023841858,0.800000011920929));
this.boing();
}
break;
case 2:if((this._spray$PlayPark<0)){
(this._spray$PlayPark=0);
this.trumpet();
this.sound(Float32Array.of(700,900,2.0999999046325684,0.949999988079071,0.25,0,0.5,0));
}
break;
case 3:(this._keyDip$PlayPark[piece]=1);
this.note(PlayPark._NOTES[piece],0);
this.spark(2,PlayModels._RAINBOW_COLORS[piece],true,$f(($f(piece-3.5))*0.2619999945163727),(-0.7599999904632568),(-2.25),this.between((-0.15000000596046448),0.15000000596046448),0.75,(-0.15000000596046448),1.100000023841858,0.04500000178813934,0.20000000298023224);
(this._played$PlayPark[piece]=true);
let all=true;
for(const b of this._played$PlayPark)(all=!!(all&b));
if(all){
(this._rainbow$PlayPark=14);
$fill(this._played$PlayPark,false);
this.sparkle();
this.say("You made a rainbow!",null);
}
break;
case 4:if((this._popped$PlayPark[piece]<=4))return;
(this._popped$PlayPark[piece]=0);
this.pop();
this.burst(1,PlayModels._RAINBOW_COLORS[piece],false,this.balloonX$PlayPark(piece),this.balloonY$PlayPark(piece),this.balloonZ$PlayPark(piece),10,2.200000047683716,0.07500000298023224,3.200000047683716);
let left=0;
for(const p of this._popped$PlayPark)if((p>4))left++;
if((left===0)){
this.sparkle();
this.say("You popped all eight!",null);
}
break;
case 5:if((((this._fallen$PlayPark>=0)||(this._blocks$PlayPark===8))||(this._blockY$PlayPark[(this._blocks$PlayPark-1|0)]>$f(((this._blocks$PlayPark-1|0))*0.36000001430511475))))return;
(this._blockY$PlayPark[this._blocks$PlayPark]=$f($f(this._blocks$PlayPark*0.36000001430511475)+1.5));
(this._blockV$PlayPark[this._blocks$PlayPark]=0);
this._blocks$PlayPark++;
break;
case 6:(this._trainRush$PlayPark=6);
this.whistle();
break;
case 7:(this._season$PlayPark=(((this._season$PlayPark+1|0))%4));
(this._seasonAge$PlayPark=0);
this.sparkle();
this.burst(((this._season$PlayPark===3)?0:1),PlayPark._SEASONS[this._season$PlayPark],false,this._x$PlayPark[7],$f((-1.5)+2.299999952316284),this._z$PlayPark[7],14,2,((this._season$PlayPark===3)?0.05000000074505806:0.07999999821186066),1.600000023841858);
break;
case 8:if((this._robot$PlayPark>=0))return;
(this._robot$PlayPark=0);
let tune=Float32Array.of(392,523,523,659,587,523,587,659,523,523,659,784,784);
for(let i=0;(i<tune.length);i++)this.sound(Float32Array.of(tune[i],tune[i],0.25999999046325684,0,0.41999998688697815,0,$f(i*0.3400000035762787),0.44999998807907104));
break;
case 9:(this._duckHop$PlayPark[piece]=1);
this.quack();
this.note(PlayPark._NOTES[(this._ducksCounted$PlayPark++%5)],0.11999999731779099);
break;
case 10:(this._nightTarget=((this._nightTarget>0.5)?0:1));
this.sparkle();
break;
case 11:if((this._carousel$PlayPark>=0))return;
(this._carousel$PlayPark=0);
let waltz=Float32Array.of(523,659,784,659,587,698,880,698,523,659,784,1047);
for(let i=0;(i<waltz.length);i++)this.note(waltz[i],$f(i*0.41999998688697815));
break;
default:break;
}
}
draw(){
this.drawSkyLife(2);
this.put_I_I_Bo_F_F_F_F_F_F_F(27,16777215,true,this._x$PlayPark[10],$f(13.5-$f(22*PlayWorld.ease($f(this._night*1.600000023841858)))),this._z$PlayPark[10],this._face$PlayPark[10],(-0.3499999940395355),$f(0.05000000074505806*PlayWorld.sin((this._clock*0.6))),2.299999952316284);
if((this._night>0.20000000298023224))this.put_I_I_Bo_F_F_F_F_F_F_F(28,16777215,true,this._x$PlayPark[10],$f(13.5-$f(22*PlayWorld.ease($f(($f(1-this._night))*1.600000023841858)))),this._z$PlayPark[10],this._face$PlayPark[10],(-0.3499999940395355),0,2.0999999046325684);
let shake=(((this._rocket$PlayPark>=1.2000000476837158)&&(this._rocket$PlayPark<3))?$f(0.02500000037252903*PlayWorld.sin($f(this._clock*70))):0);
let h=this.rocketHeight$PlayPark();
let r=this.put_I_I_Bo_F_F_F_F_F_F_F(6,16777215,false,$f(this._x$PlayPark[0]+shake),$f($f((-1.5)+0.14000000059604645)+h),this._z$PlayPark[0],$f(0.25+(((this._rocket$PlayPark>2.4000000953674316)?$f(h*0.029999999329447746):0))),0,0,1);
if(((this._rocket$PlayPark>2.200000047683716)&&(this._rocket$PlayPark<6.800000190734863)))PlayWorld.stretch(this.flame_AF$PlayPark(r),1,$f(1.100000023841858+$f(0.3499999940395355*PlayWorld.sin($f(this._clock*43)))),1);
if(((this._rocket$PlayPark>6.900000095367432)&&(this._rocket$PlayPark<14.5)))this.put_I_AF_F_F_F_F_F_F_F(8,r,0,3.1500000953674316,0,0,$f(0.05000000074505806*PlayWorld.sin($f(this._clock*2))),$f(0.05999999865889549*PlayWorld.sin((this._clock*1.7))),1);
let t=this._dino$PlayPark;
let hop=0;
let open=$f(0.05999999865889549+$f(0.029999999329447746*PlayWorld.sin((this._clock*1.7))));
let lift=$f(0.05000000074505806*PlayWorld.sin((this._clock*1.7)));
if((t>=0)){
if((t<1.0399999618530273))(hop=$f(0.41999998688697815*Math.abs(PlayWorld.sin(($f(t/0.5199999809265137)*3.141592653589793)))));
else {
let k=$f(PlayWorld.ease($f(($f(t-1.0399999618530273))*5))*PlayWorld.ease($f(($f(2.5999999046325684-t))*3)));
(open=$f($f(0.6200000047683716*k)+$f($f(0.05000000074505806*PlayWorld.sin($f(this._clock*50)))*k)));
(lift=$f((-0.3799999952316284)*k));
}
}
StoryStage.pose_AF_F_F_F_F_F_F_F(this._parent$PlayPark,this._x$PlayPark[1],$f((-1.5)+hop),this._z$PlayPark[1],$f(this._face$PlayPark[1]+0.25),0,0,1.1799999475479126);
this.put_I_AF_F_F_F_F_F_F_F(9,this._parent$PlayPark,0,0,0,0,0,0,1);
this.put_I_AF_F_F_F_F_F_F_F(12,this._parent$PlayPark,0,1.0499999523162842,(-0.550000011920929),$f(0.3199999928474426*PlayWorld.sin((this._clock*(((t>=0)?9:1.9))))),0,0,1);
let head=this.put_I_AF_F_F_F_F_F_F_F(10,this._parent$PlayPark,0,1.9500000476837158,0.30000001192092896,$f(0.18000000715255737*PlayWorld.sin((this._clock*0.8))),lift,0,1);
this.put_I_AF_F_F_F_F_F_F_F(11,head,0,0.25,0.30000001192092896,0,open,0,1);
let up=((this._spray$PlayPark>=0)?$f(PlayWorld.ease($f(this._spray$PlayPark*2.5999999046325684))*PlayWorld.ease($f(($f(3.200000047683716-this._spray$PlayPark))*2.5999999046325684))):0);
StoryStage.pose_AF_F_F_F_F_F_F_F(this._parent$PlayPark,this._x$PlayPark[2],(-1.5),this._z$PlayPark[2],this._face$PlayPark[2],$f((-0.05000000074505806)*up),0,1.25);
this.put_I_AF_F_F_F_F_F_F_F(13,this._parent$PlayPark,0,0,0,0,0,0,1);
this.put_I_AF_F_F_F_F_F_F_F(14,this._parent$PlayPark,0,1.3600000143051147,0.8799999952316284,$f($f(0.14000000059604645*PlayWorld.sin((this._clock*1.3)))*($f(1-up))),$f((-2.1500000953674316)*up),0,1);
let flap=$f(0.2800000011920929+$f(0.2199999988079071*PlayWorld.sin((this._clock*(((up>0)?10:2.2))))));
this.put_I_AF_F_F_F_F_F_F_F(15,this._parent$PlayPark,0.36000001430511475,1.5199999809265137,0.46000000834465027,flap,0,0,1);
this.put_I_AF_F_F_F_F_F_F_F(15,this._parent$PlayPark,(-0.36000001430511475),1.5199999809265137,0.46000000834465027,$f($f(3.141592653589793)-flap),0,0,1);
for(let i=0;(i<8);i++)this.put_I_I_Bo_F_F_F_F_F_F_F(16,Mesh.mix_I_I_F(PlayModels._RAINBOW_COLORS[i],16777215,$f(this._keyDip$PlayPark[i]*0.44999998807907104)),(this._keyDip$PlayPark[i]>0),$f(($f(i-3.5))*0.2619999945163727),$f((-0.8600000143051147)-$f(0.029999999329447746*this._keyDip$PlayPark[i])),(-2.200000047683716),0,$f(0.2199999988079071+$f(0.10000000149011612*this._keyDip$PlayPark[i])),0,1);
if((this._rainbow$PlayPark>0))PlayWorld.stretch(this.put_I_I_Bo_F_F_F_F_F_F_F(35,16777215,true,0,$f((-1.5)-1),-26,0,0,0,1.7000000476837158),1,PlayWorld.ease(Math.min($f(($f(14-this._rainbow$PlayPark))*0.800000011920929),this._rainbow$PlayPark)),1);
for(let i=0;(i<8);i++){
let grow=((this._popped$PlayPark[i]>4)?1:PlayWorld.ease($f(($f(this._popped$PlayPark[i]-3))/1)));
if((grow>0.019999999552965164))this.put_I_I_Bo_F_F_F_F_F_F_F(17,PlayModels._RAINBOW_COLORS[i],false,this.balloonX$PlayPark(i),this.balloonY$PlayPark(i),this.balloonZ$PlayPark(i),0,0,$f(0.07999999821186066*PlayWorld.sin($f(this._clock+i))),$f(1.25*grow));
}
for(let i=0;(i<this._blocks$PlayPark);i++){
let c=PlayModels._RAINBOW_COLORS[((Math.imul(i,3))%8)];
if((this._fallen$PlayPark>=0)){
let b=this._tumble$PlayPark[i];
let spin=$f(this._fallen$PlayPark*($f(b[3]+b[5])));
let fade=PlayWorld.ease($f(($f(3.200000047683716-this._fallen$PlayPark))*2));
this.put_I_I_Bo_F_F_F_F_F_F_F(18,c,false,$f(this._x$PlayPark[5]+b[0]),$f((-1.5)+b[1]),$f(this._z$PlayPark[5]+b[2]),spin,$f(spin*0.6000000238418579),0,Math.max(0.009999999776482582,fade));
}
else this.put_I_I_Bo_F_F_F_F_F_F_F(18,c,false,this._x$PlayPark[5],$f($f((-1.5)+0.18000000715255737)+this._blockY$PlayPark[i]),this._z$PlayPark[5],$f(this._face$PlayPark[5]+$f(0.18000000715255737*PlayWorld.sin((i*2.4)))),0,0,1);
}
for(let i=0;(i<4);i++){
let a=(this._train$PlayPark-(i*0.245));
let q=PlayPark._AWAY[6];
let car=this.put_I_I_Bo_F_F_F_F_F_F_F(((i===0)?19:20),((i===0)?16777215:PlayModels._RAINBOW_COLORS[Math.imul(i,2)]),false,$f(q*PlayWorld.sin(a)),$f($f((-1.5)+0.07000000029802322)+$f(0.012000000104308128*PlayWorld.sin($f($f(this._clock*14)+i)))),$f((-q)*PlayWorld.cos(a)),$f($f((((3.141592653589793/2)-a)))+0),0,0,1);
if((i===1)){
let d=this.put_I_AF_F_F_F_F_F_F_F(26,car,0,0.41999998688697815,0,0,0,$f(0.07999999821186066*PlayWorld.sin($f(this._clock*4))),1);
(this._tint[(this._count-1|0)]=16768858);
(d[15]=1);
}
if((i===2))this.put_I_AF_F_F_F_F_F_F_F(46,car,0,0.36000001430511475,0,$f(0.5*PlayWorld.sin((this._clock*0.8))),0,0,0.7200000286102295);
if((i===3))for(let k=0;(k<3);k++)this.put_I_AF_F_F_F_F_F_F_F(22,car,$f(((k-1|0))*0.12999999523162842),0.6200000047683716,$f($f(((k%2))*0.18000000715255737)-0.05000000074505806),k,0,0,1.5);
}
let swell=$f(1+$f(0.11999999731779099*PlayWorld.sin((Math.min(1,$f(this._seasonAge$PlayPark*1.600000023841858))*3.141592653589793))));
this.put_I_I_Bo_F_F_F_F_F_F_F(21,PlayPark._SEASONS[this._season$PlayPark],false,this._x$PlayPark[7],$f((-1.5)+2.549999952316284),this._z$PlayPark[7],this._face$PlayPark[7],0,$f(0.019999999552965164*PlayWorld.sin(this._clock)),$f(1.25*swell));
if((this._season$PlayPark===1))for(let i=0;(i<7);i++)this.put_I_I_Bo_F_F_F_F_F_F_F(22,16777215,false,$f($f(this._x$PlayPark[7]+$f($f(PlayWorld.cos(this._face$PlayPark[7])*((i-3|0)))*0.41999998688697815))+$f($f(PlayWorld.sin(this._face$PlayPark[7])*1.2200000286102295)*PlayWorld.cos((((i-3|0))*0.33)))),$f($f((-1.5)+2.3499999046325684)+$f(0.41999998688697815*PlayWorld.sin((i*2.3)))),$f($f(this._z$PlayPark[7]-$f($f(PlayWorld.sin(this._face$PlayPark[7])*((i-3|0)))*0.41999998688697815))+$f($f(PlayWorld.cos(this._face$PlayPark[7])*1.2200000286102295)*PlayWorld.cos((((i-3|0))*0.33)))),i,0,$f(0.10000000149011612*PlayWorld.sin($f($f(this._clock*2)+i))),1.350000023841858);
let beat=((this._robot$PlayPark>=0)?PlayWorld.sin(($f(this._robot$PlayPark/0.3400000035762787)*3.141592653589793)):0);
let k=((this._robot$PlayPark>=0)?1:0);
StoryStage.pose_AF_F_F_F_F_F_F_F(this._parent$PlayPark,$f(this._x$PlayPark[8]+$f($f(0.11999999731779099*beat)*PlayWorld.cos(this._face$PlayPark[8]))),$f((-1.5)+$f(0.09000000357627869*Math.abs(beat))),$f(this._z$PlayPark[8]-$f($f(0.11999999731779099*beat)*PlayWorld.sin(this._face$PlayPark[8]))),$f(this._face$PlayPark[8]+(((this._robot$PlayPark>3.5999999046325684)?$f(PlayWorld.ease($f(($f(this._robot$PlayPark-3.5999999046325684))/1.100000023841858))*6.2829999923706055):$f(0.30000001192092896*beat)))),0,$f(0.07000000029802322*beat),1.149999976158142);
this.put_I_AF_F_F_F_F_F_F_F(23,this._parent$PlayPark,0,0,0,0,0,0,1);
this.put_I_AF_F_F_F_F_F_F_F(24,this._parent$PlayPark,0,1.3600000143051147,0,$f($f($f(0.3499999940395355*PlayWorld.sin((this._clock*1.1)))*($f(1-k)))+$f(0.30000001192092896*beat)),0,$f(0.18000000715255737*beat),1);
this.put_I_AF_F_F_F_F_F_F_F(25,this._parent$PlayPark,0.3700000047683716,1.1799999475479126,0,0,0,$f($f(k*($f(1.399999976158142+$f(1*beat))))+$f(0.07999999821186066*PlayWorld.sin((this._clock*1.6)))),1);
let arm=this.put_I_AF_F_F_F_F_F_F_F(25,this._parent$PlayPark,(-0.3700000047683716),1.1799999475479126,0,$f(3.141592653589793),0,$f($f(k*($f(1.399999976158142-$f(1*beat))))+$f(0.07999999821186066*PlayWorld.sin((this._clock*1.6)))),1);
(arm[15]=1);
for(let i=0;(i<5);i++){
let a=((this._clock*0.22)+(i*1.257));
let jump=PlayWorld.sin((this._duckHop$PlayPark[i]*3.141592653589793));
this.put_I_I_Bo_F_F_F_F_F_F_F(26,((i===0)?16777215:16768858),false,this.duckX$PlayPark(i),$f($f($f((-1.5)+0.029999999329447746)+$f(0.019999999552965164*PlayWorld.sin(((this._clock*2.4)+i))))+$f(0.5*jump)),this.duckZ$PlayPark(i),$f($f((-a))+$f($f(jump*6.2829999923706055)*(((this._duckHop$PlayPark[i]>0)?$f(1-this._duckHop$PlayPark[i]):0)))),0,$f(0.05000000074505806*PlayWorld.sin($f($f(this._clock*2)+i))),((i===0)?1.350000023841858:1.0499999523162842));
}
StoryStage.pose_AF_F_F_F_F_F_F_F(this._parent$PlayPark,this._x$PlayPark[11],(-1.5),this._z$PlayPark[11],this._whirl$PlayPark,0,0,1.0499999523162842);
this.put_I_AF_F_F_F_F_F_F_F(30,this._parent$PlayPark,0,0,0,0,0,0,1);
for(let i=0;(i<6);i++){
let a=((3.141592653589793*i)/3);
this.put_I_AF_F_F_F_F_F_F_F(31,this._parent$PlayPark,$f(1.2200000286102295*PlayWorld.cos(a)),$f(1.0199999809265137+$f(0.17000000178813934*PlayWorld.sin(($f(this._whirl$PlayPark*3)+(i*2.1))))),$f(1.2200000286102295*PlayWorld.sin(a)),$f($f((-a))+$f(3.141592653589793)),0,0,1.0499999523162842);
(this._tint[(this._count-1|0)]=PlayModels._RAINBOW_COLORS[(((Math.imul(i,3)+1|0))%8)]);
}
if(((this._night>0.30000001192092896)&&!this._calm))for(let i=0;(i<12);i++){
let a=(((i*0.6)-3.2)+(0.2*PlayWorld.sin(((this._clock*0.5)+i))));
this.put_I_I_Bo_F_F_F_F_F_F_F(0,16187279,true,$f(($f(3.4000000953674316+$f(((i%3))*1.399999976158142)))*PlayWorld.sin(a)),$f($f($f((-1.5)+0.6000000238418579)+$f(0.3499999940395355*PlayWorld.sin(((this._clock*0.9)+(i*1.9)))))+$f(((i%4))*0.30000001192092896)),$f((-($f(3.4000000953674316+$f(((i%3))*1.399999976158142))))*PlayWorld.cos(a)),0,0,0,$f(($f(0.01600000075995922+$f(0.014000000432133675*PlayWorld.sin(($f(this._clock*3)+(i*2.2))))))*Math.min(1,$f(($f(this._night-0.30000001192092896))*3))));
}
for(let i=0;(i<12);i++){
let a=((-33+Math.imul(i,6)|0)/180*Math.PI);
let s=(this._found[i]?$f(0.36000001430511475+$f(0.029999999329447746*PlayWorld.sin($f($f(this._clock*3)+i)))):0.23999999463558197);
this.put_I_I_Bo_F_F_F_F_F_F_F(2,(this._found[i]?16765503:6258608),this._found[i],$f(14*PlayWorld.sin(a)),$f(4.199999809265137+$f(0.550000011920929*PlayWorld.cos((((i-5.5))*0.28)))),$f(-14*PlayWorld.cos(a)),$f($f((-a))+((this._found[i]?$f(0.5*PlayWorld.sin(((this._clock*1.4)+i))):0))),0,0,s);
if((this._found[i]||(i===10)))continue;
let y=$f(0.1599999964237213*Math.abs(PlayWorld.sin(((this._clock*2.4)+i))));
let mx=this._x$PlayPark[i];
let my=$f($f((-1.5)+PlayPark.markerHeight(i))+y);
let mz=this._z$PlayPark[i];
let ms=0.949999988079071;
if((i===6)){
(mx=$f(PlayPark._AWAY[6]*PlayWorld.sin(this._train$PlayPark)));
(mz=$f((-PlayPark._AWAY[6])*PlayWorld.cos(this._train$PlayPark)));
}
if((i===3)){
(my=$f((-0.6600000262260437)+$f(y*0.30000001192092896)));
(mz=(-2.299999952316284));
(ms=0.2800000011920929);
}
this.put_I_I_Bo_F_F_F_F_F_F_F(3,16777215,true,mx,my,mz,this._clock,0,0,ms);
}
}
static markerHeight(i){
switch(i){
case 0:return 3.6500000953674316;
case 1:return 3.450000047683716;
case 2:return 2.950000047683716;
case 4:return 3.549999952316284;
case 5:return 3.200000047683716;
case 6:return 1.75;
case 7:return 4.099999904632568;
case 8:return 2.700000047683716;
case 9:return 1.2999999523162842;
default:return 3.75;
}
}
flame_AF$PlayPark(rocketPose){
let f=this.put_I_AF_F_F_F_F_F_F_F(7,rocketPose,0,0.2199999988079071,0,0,0,0,1);
(this._glow[(this._count-1|0)]=true);
return f;
}
where(name){
for(let i=0;(i<12);i++)if($same(PlayPark._IDS[i],name))for(let t=0;(t<this._toyCount);t++)if((this._owner$PlayPark[t]===i))return Float32Array.of(this._toyX[t],this._toyY[t],this._toyZ[t]);
return null;
}
remote_String_F_F(name,px,pz){
for(let i=0;(i<12);i++)if((PlayPark._IDS[i]===name))for(let t=0;(t<this._toyCount);t++)if((this._owner$PlayPark[t]===i)){
let pieces=0;
for(let k=t;((k<this._toyCount)&&(this._owner$PlayPark[k]===i));k++)pieces++;
this.touch((t+(((i===6)?0:($int(($f(this._clock*3)))%pieces)))|0));
return true;
}
return false;
}
ownerOf(toy){
return (((toy>=0)&&(toy<this._toyCount))?this._owner$PlayPark[toy]:-1);
}
}
$lazy(PlayPark,['_IDS','_LINES','_NOTES','_SEASONS','_SEASON_NAMES','_ANGLE','_AWAY'],()=>{PlayPark._IDS=["rocket","dino","elephant","piano","balloons","blocks","train","tree","robot","ducks","sun","carousel"];
PlayPark._LINES=["Three, two, one, blast off!","Stomp, stomp, roar!","Splash! The elephant sprays water with its trunk.","Play the rainbow! Each color is a different note.","Pop! Can you pop all eight balloons?","One more block! How tall can the tower grow?","All aboard! Choo choo!","The tree changes with every season.","Dance with the robot!","Quack! Count the ducks. One, two, three, four, five.","Good night, sun. Hello, moon and stars!","Round and round the ponies go!"];
PlayPark._NOTES=Float32Array.of(523.25,587.3300170898438,659.25,698.4600219726562,783.989990234375,880,987.77001953125,1046.5);
PlayPark._SEASONS=Int32Array.of(16365780,6274914,15764028,15923455);
PlayPark._SEASON_NAMES=["Spring blossom","Summer apples","Autumn leaves","Winter snow"];
PlayPark._ANGLE=Float32Array.of(0,-29,30,0,55,80,0,-56,-82,-112,38,112);
PlayPark._AWAY=Float32Array.of(9.5,7.199999809265137,7.400000095367432,2.299999952316284,6.599999904632568,6.400000095367432,4.699999809265137,7.400000095367432,6.400000095367432,6.599999904632568,24,8.199999809265137);
});
class BuildYard extends PlayWorld {
constructor(){super();this._picked=0;this._placed=0;this._page=0;this._kind$BuildYard=null;this._color$BuildYard=null;this._px$BuildYard=null;this._pz$BuildYard=null;this._yaw$BuildYard=null;this._age$BuildYard=null;this._act$BuildYard=null;this._hue$BuildYard=0;this._parent$BuildYard=null;}
$fields$BuildYard(){this._picked=0;
this._kind$BuildYard=new Int32Array(30);
this._color$BuildYard=new Int32Array(30);
this._px$BuildYard=new Float32Array(30);
this._pz$BuildYard=new Float32Array(30);
this._yaw$BuildYard=new Float32Array(30);
this._age$BuildYard=new Float32Array(30);
this._act$BuildYard=new Float32Array(30);
this._parent$BuildYard=new Float32Array(16);
}
$init$BuildYard(){this.$init$PlayWorld();
this.$fields$BuildYard();
this.sky_I_I_I(16772811,11134702,4890594);
this.ground_I_I(9426546,12575634);
this.hills(8178026,10212988);
this.disc(0,0,1.7000000476837158,1.7000000476837158,0.012000000104308128,16179891,15520410);
for(let i=0;(i<30);i++){
let a=$f(i*0.2093999981880188);
let d=$f(14.5+this.between(0,4));
this.stand(50,$f(d*PlayWorld.sin(a)),$f((-d)*PlayWorld.cos(a)),i,this.between(1.600000023841858,2.5999999046325684));
}
for(let i=0;(i<40);i++){
let a=((3.141592653589793*i)/20);
let b=((3.141592653589793*((i+1|0)))/20);
let r=12.600000381469727;
this._scenery.box_F_F_F_F_F_F_I($f(r*PlayWorld.sin(a)),$f((-1.5)+0.2800000011920929),$f((-r)*PlayWorld.cos(a)),0.11999999731779099,0.6200000047683716,0.11999999731779099,16775920);
for(let k=0;(k<2);k++)this._scenery.rod_F_F_F_F_F_F_F_F_I($f(r*PlayWorld.sin(a)),$f($f((-1.5)+0.2199999988079071)+$f(k*0.2199999988079071)),$f((-r)*PlayWorld.cos(a)),$f(r*PlayWorld.sin(b)),$f($f((-1.5)+0.2199999988079071)+$f(k*0.2199999988079071)),$f((-r)*PlayWorld.cos(b)),0.03500000014901161,0.03500000014901161,16775920);
}
this.lawnFlowers(26,9.5,13);
this.say("Build your own town!","play_build-intro");
return this;}
surroundings(){
return "round_yard";
}
groundReacts(){
return true;
}
dwell(toy){
return ((toy===1000)?1:((toy<14)?0.6000000238418579:0.8999999761581421));
}
turnShelf(){
(this._page=(1-this._page|0));
(this._picked=(Math.imul(this._page,14)+(this._picked%14)|0));
this.sound(Float32Array.of(520,780,0.14000000059604645,0.10000000149011612,0.4000000059604645,0,0,0.10000000149011612));
this.say(((this._page===0)?"Toys and buildings":"Animals and machines"),null);
}
static shelfX(i){
return $f((((i%7)-3|0))*0.3700000047683716);
}
static shelfY(i){
return ((i<7)?0.6200000047683716:0.2199999988079071);
}
step(dt){
for(let i=0;(i<14);i++)this.toy(BuildYard.shelfX(i),$f(BuildYard.shelfY(i)+0.10999999940395355),(-2.549999952316284),0.16500000655651093);
for(let i=0;(i<this._placed);i++){
(this._age$BuildYard[i]+=dt);
if((this._act$BuildYard[i]>=0)){
(this._act$BuildYard[i]+=dt);
if((this._act$BuildYard[i]>(((this._kind$BuildYard[i]===12)?6:1.600000023841858))))(this._act$BuildYard[i]=-1);
}
let s=BuildYard._SIZE[this._kind$BuildYard[i]];
let h=$f(BuildYard._HEIGHT[this._kind$BuildYard[i]]*s);
this.toy(this.carX$BuildYard(i),$f((-1.5)+$f(h*0.5)),this.carZ$BuildYard(i),$f(Math.max($f(BuildYard._RADIUS[this._kind$BuildYard[i]]*s),$f(h*0.5))*0.9200000166893005));
}
}
carX$BuildYard(i){
return ((this._kind$BuildYard[i]===3)?$f(this._px$BuildYard[i]+$f(0.75*PlayWorld.sin((this._age$BuildYard[i]*0.7)))):this._px$BuildYard[i]);
}
carZ$BuildYard(i){
return ((this._kind$BuildYard[i]===3)?$f(this._pz$BuildYard[i]+$f(0.75*($f(PlayWorld.cos((this._age$BuildYard[i]*0.7))-1)))):this._pz$BuildYard[i]);
}
static reachable(x,z){
let d=$f(Math.sqrt($f($f(x*x)+$f(z*z))));
return ((d>=2.5)&&(d<=12));
}
touch(toy){
if((toy===1000)){
this.place_F_F(this._aimX,this._aimZ);
return;
}
if((toy<14)){
(this._picked=(Math.imul(this._page,14)+toy|0));
this.sound(Float32Array.of(660,880,0.11999999731779099,0,0.4000000059604645,0,0,0.10000000149011612));
this.say(BuildYard._NAMES[this._picked],null);
return;
}
let i=(toy-14|0);
if(((i>=this._placed)||(this._act$BuildYard[i]>=0)))return;
(this._act$BuildYard[i]=0);
switch(this._kind$BuildYard[i]){
case 7:this.roar();
break;
case 8:this.trumpet();
break;
case 9:this.meow();
break;
case 14:this.sound(Float32Array.of(190,140,1,0.05000000074505806,0.550000011920929,7,0,0.699999988079071));
break;
case 16:this.sound(Float32Array.of(620,380,0.18000000715255737,0.20000000298023224,0.44999998807907104,30,0,0.6000000238418579));
break;
case 17:this.sound(Float32Array.of(430,360,0.10000000149011612,0.10000000149011612,0.44999998807907104,40,0,0.699999988079071));
this.sound(Float32Array.of(520,340,0.2199999988079071,0.10000000149011612,0.44999998807907104,40,0.1599999964237213,0.699999988079071));
break;
case 21:this.sound(Float32Array.of(60,38,1.399999976158142,0.6000000238418579,0.8999999761581421,11,0,0.5));
this.burst(0,16738847,true,this._px$BuildYard[i],$f((-1.5)+1.2000000476837158),this._pz$BuildYard[i],16,3,0.07999999821186066,5);
break;
case 24:this.whistle();
break;
case 22:this.whoosh(1.2000000476837158);
break;
case 25:this.sound(Float32Array.of(900,1100,1.399999976158142,0.9599999785423279,0.25,0,0,0));
this.burst(0,9430011,false,this._px$BuildYard[i],$f((-1.5)+1.100000023841858),this._pz$BuildYard[i],16,2.4000000953674316,0.05000000074505806,5);
break;
case 23:this.sound(Float32Array.of(880,880,0.10000000149011612,0,0.4000000059604645,0,0,0.20000000298023224));
this.sound(Float32Array.of(660,660,0.14000000059604645,0,0.4000000059604645,0,0.14000000059604645,0.20000000298023224));
break;
case 27:for(let n=0;(n<6);n++)this.note(PlayPark._NOTES[((Math.imul(n,2))%8)],$f(n*0.23999999463558197));
break;
case 10:this.quack();
break;
case 12:this.whoosh(2.5999999046325684);
break;
case 3:this.sound(Float32Array.of(392,392,0.18000000715255737,0,0.4000000059604645,0,0,0.6000000238418579));
this.sound(Float32Array.of(392,392,0.25999999046325684,0,0.4000000059604645,0,0.23999999463558197,0.6000000238418579));
break;
case 13:this.sound(Float32Array.of(660,990,0.11999999731779099,0,0.4000000059604645,0,0,0.5));
this.sound(Float32Array.of(880,550,0.1599999964237213,0,0.4000000059604645,0,0.1599999964237213,0.5));
break;
case 6:case 0:(this._nightTarget=((this._nightTarget>0.5)?0:1));
this.sparkle();
break;
default:this.boing();
break;
}
}
place_F_F(x,z){
if(!BuildYard.reachable(x,z))return false;
if((this._placed===30)){
this.say("Your town is full!","play_build-clue");
return false;
}
for(let i=0;(i<this._placed);i++){
let dx=$f(this._px$BuildYard[i]-x);
let dz=$f(this._pz$BuildYard[i]-z);
let gap=$f(0.550000011920929*($f($f(BuildYard._RADIUS[this._kind$BuildYard[i]]*BuildYard._SIZE[this._kind$BuildYard[i]])+$f(BuildYard._RADIUS[this._picked]*BuildYard._SIZE[this._picked]))));
if(($f($f(dx*dx)+$f(dz*dz))<$f(gap*gap)))return false;
}
let i=this._placed++;
(this._kind$BuildYard[i]=this._picked);
(this._px$BuildYard[i]=x);
(this._pz$BuildYard[i]=z);
(this._age$BuildYard[i]=0);
(this._act$BuildYard[i]=-1);
(this._color$BuildYard[i]=PlayModels._RAINBOW_COLORS[((Math.imul(this._hue$BuildYard++,3))%8)]);
(this._yaw$BuildYard[i]=$f(Math.atan2((-x),(-z))));
this.thud(0.11999999731779099);
this.note(PlayPark._NOTES[(this._placed%8)],0.05000000074505806);
this.burst(4,16774880,false,x,$f((-1.5)+0.10000000149011612),z,5,1.100000023841858,0.1599999964237213,0);
if((this._placed===1))this.say("Now add another!",null);
else if(((this._placed%5)===0)){
this.sparkle();
this.say(($s(this._placed)+" things in your town!"),null);
}
return true;
}
where(name){
for(let i=0;(i<28);i++)if(($same(BuildYard._NAMES[i],name)&&((i/14|0)===this._page)))return Float32Array.of(BuildYard.shelfX((i%14)),$f(BuildYard.shelfY((i%14))+0.10999999940395355),(-2.549999952316284));
return null;
}
remote_String_F_F(name,x,z){
for(let i=0;(i<28);i++)if($same(BuildYard._NAMES[i],name)){
let before=this._picked;
(this._picked=i);
let ok=this.place_F_F(x,z);
if(!ok)(this._picked=before);
return ok;
}
return false;
}
undo(){
if((this._placed===0)){
this.say("Nothing to undo yet",null);
return;
}
this._placed--;
this.pop();
this.burst(1,-1,false,this._px$BuildYard[this._placed],$f((-1.5)+0.6000000238418579),this._pz$BuildYard[this._placed],8,1.600000023841858,0.07000000029802322,3);
this.say(((this._placed===0)?"An empty meadow":($s(($s(this._placed)+$s((((this._placed===1)?" thing":" things")))))+" in your town")),null);
}
clear(){
if((this._placed===0)){
this.say("The meadow is ready",null);
return;
}
for(let i=0;(i<Math.min(this._placed,8));i++)this.burst(1,-1,false,this._px$BuildYard[i],$f((-1.5)+0.6000000238418579),this._pz$BuildYard[i],5,1.600000023841858,0.07000000029802322,3);
if((this._placed>0))this.whoosh(0.5);
(this._placed=0);
this.say("Build something new!",null);
}
toggleNight(){
(this._nightTarget=((this._nightTarget>0.5)?0:1));
this.sparkle();
}
isNight(){
return (this._nightTarget>0.5);
}
draw(){
this.drawSkyLife(3);
let sa=(-42/180*Math.PI);
this.put_I_I_Bo_F_F_F_F_F_F_F(27,16777215,true,$f(24*PlayWorld.sin(sa)),$f(14-$f(23*PlayWorld.ease($f(this._night*1.600000023841858)))),$f(-24*PlayWorld.cos(sa)),$f((-sa)),(-0.3499999940395355),$f(0.05000000074505806*PlayWorld.sin((this._clock*0.6))),2.200000047683716);
if((this._night>0.20000000298023224))this.put_I_I_Bo_F_F_F_F_F_F_F(28,16777215,true,$f(24*PlayWorld.sin(sa)),$f(14-$f(23*PlayWorld.ease($f(($f(1-this._night))*1.600000023841858)))),$f(-24*PlayWorld.cos(sa)),$f((-sa)),(-0.3499999940395355),0,2);
for(let row=0;(row<2);row++)this.put_I_I_Bo_F_F_F_F_F_F_F(48,16777215,true,0,$f(BuildYard.shelfY(Math.imul(row,7))-0.03500000014901161),(-2.549999952316284),0,0,0,1);
for(let i=0;(i<14);i++){
let kindHere=(Math.imul(this._page,14)+i|0);
let on=(kindHere===this._picked);
let s=$f(Math.min($f(0.27000001072883606/BuildYard._HEIGHT[kindHere]),$f(0.12999999523162842/BuildYard._RADIUS[kindHere]))*((on?1.1799999475479126:0.9200000166893005)));
StoryStage.pose_AF_F_F_F_F_F_F_F(this._parent$BuildYard,BuildYard.shelfX(i),$f($f(BuildYard.shelfY(i)-0.014999999664723873)+((on?$f(0.02500000037252903+$f(0.012000000104308128*PlayWorld.sin($f(this._clock*4)))):0))),(-2.549999952316284),(on?$f(this._clock*1.2999999523162842):(-0.3499999940395355)),0,0,s);
let from=this._count;
this.thing$BuildYard(kindHere,this._parent$BuildYard,PlayModels._RAINBOW_COLORS[((Math.imul(this._hue$BuildYard,3))%8)],this._clock,-1,false);
for(let k=from;(k<this._count);k++)(this._glow[k]=true);
if(on)this.put_I_I_Bo_F_F_F_F_F_F_F(5,16770155,true,BuildYard.shelfX(i),$f(BuildYard.shelfY(i)-0.012000000104308128),(-2.549999952316284),0,0,0,0.1550000011920929);
}
for(let i=0;(i<this._placed);i++){
let grow=Math.min(1,$f(this._age$BuildYard[i]/0.44999998807907104));
let pop=((grow<1)?$f(PlayWorld.ease(grow)*($f(1+$f(0.3499999940395355*PlayWorld.sin((grow*3.141592653589793)))))):1);
let a=this._act$BuildYard[i];
let hop=0;
let turn=0;
let stays=((((((this._kind$BuildYard[i]===0)||(this._kind$BuildYard[i]===4))||(this._kind$BuildYard[i]===6))||(this._kind$BuildYard[i]===5))||(this._kind$BuildYard[i]===12))||(this._kind$BuildYard[i]>=19));
if(((a>=0)&&!stays)){
(hop=$f(0.5*Math.abs(PlayWorld.sin(($f(a/0.800000011920929)*3.141592653589793)))));
(turn=((this._kind$BuildYard[i]===3)?0:$f(PlayWorld.ease($f(a/1.600000023841858))*6.2829999923706055)));
}
if(((this._kind$BuildYard[i]===12)&&(a>=0)))(hop=((a<3)?$f($f(1.600000023841858*a)*a):$f(14.399999618530273*($f(1-PlayWorld.ease($f(($f(a-3))/3)))))));
let face=((this._kind$BuildYard[i]===3)?$f((((3.141592653589793/2)+(this._age$BuildYard[i]*0.7)))):$f(this._yaw$BuildYard[i]+turn));
StoryStage.pose_AF_F_F_F_F_F_F_F(this._parent$BuildYard,this.carX$BuildYard(i),$f((-1.5)+hop),this.carZ$BuildYard(i),face,0,0,$f(BuildYard._SIZE[this._kind$BuildYard[i]]*pop));
this.thing$BuildYard(this._kind$BuildYard[i],this._parent$BuildYard,this._color$BuildYard[i],$f(this._clock+i),a,true);
}
if((this._aimed&&(this._target===1000))){
let ok=(BuildYard.reachable(this._aimX,this._aimZ)&&(this._placed<30));
this.put_I_I_Bo_F_F_F_F_F_F_F(5,(ok?8257494:16748410),true,this._aimX,$f((-1.5)+0.029999999329447746),this._aimZ,0,0,0,$f($f(BuildYard._RADIUS[this._picked]*BuildYard._SIZE[this._picked])*($f(1+$f(0.05000000074505806*PlayWorld.sin($f(this._clock*5)))))));
if(ok){
StoryStage.pose_AF_F_F_F_F_F_F_F(this._parent$BuildYard,this._aimX,$f($f((-1.5)+0.11999999731779099)+$f(0.05000000074505806*PlayWorld.sin($f(this._clock*4)))),this._aimZ,$f(Math.atan2((-this._aimX),(-this._aimZ))),0,0,$f(BuildYard._SIZE[this._picked]*0.550000011920929));
this.thing$BuildYard(this._picked,this._parent$BuildYard,PlayModels._RAINBOW_COLORS[((Math.imul(this._hue$BuildYard,3))%8)],this._clock,-1,false);
}
}
}
thing$BuildYard(k,p,c,t,act,real){
switch(k){
case 0:this.put_I_AF_F_F_F_F_F_F_F(36,p,0,0,0,0,0,0,1);
this.put_I_AF_F_F_F_F_F_F_F(37,p,0,0,0,0,0,0,1);
(this._tint[(this._count-1|0)]=((this._night>0.4000000059604645)?16769162:10476786));
(this._glow[(this._count-1|0)]=(this._night>0.4000000059604645));
break;
case 1:this.put_I_AF_F_F_F_F_F_F_F(38,p,0,0,0,0,0,(real?$f(0.02500000037252903*PlayWorld.sin((t*1.2))):0),1);
break;
case 2:this.put_I_AF_F_F_F_F_F_F_F(39,p,0,0,0,0,0,0,1);
break;
case 3:this.put_I_AF_F_F_F_F_F_F_F(40,p,0,0,0,0,0,0,1);
(this._tint[(this._count-1|0)]=c);
break;
case 4:this.put_I_AF_F_F_F_F_F_F_F(41,p,0,0,0,0,0,0,1);
break;
case 5:this.put_I_AF_F_F_F_F_F_F_F(42,p,0,0,0,0,0,0,1);
this.put_I_AF_F_F_F_F_F_F_F(43,p,0,1.3600000143051147,0.4399999976158142,0,0,$f(t*(((act>=0)?6:1.100000023841858))),1);
break;
case 6:this.put_I_AF_F_F_F_F_F_F_F(44,p,0,0,0,0,0,0,1);
this.put_I_AF_F_F_F_F_F_F_F(45,p,0,0,0,0,0,0,1);
(this._glow[(this._count-1|0)]=true);
(this._tint[(this._count-1|0)]=((this._night>0.4000000059604645)?16777215:13621468));
break;
case 7:this.put_I_AF_F_F_F_F_F_F_F(9,p,0,0,0,0,0,0,1);
this.put_I_AF_F_F_F_F_F_F_F(12,p,0,1.0499999523162842,(-0.550000011920929),$f(0.30000001192092896*PlayWorld.sin($f(t*2))),0,0,1);
let h=this.put_I_AF_F_F_F_F_F_F_F(10,p,0,1.9500000476837158,0.30000001192092896,$f(0.15000000596046448*PlayWorld.sin((t*0.8))),((act>=0)?(-0.30000001192092896):0),0,1);
this.put_I_AF_F_F_F_F_F_F_F(11,h,0,0.25,0.30000001192092896,0,((act>=0)?0.5:0.05999999865889549),0,1);
break;
case 8:this.put_I_AF_F_F_F_F_F_F_F(13,p,0,0,0,0,0,0,1);
this.put_I_AF_F_F_F_F_F_F_F(14,p,0,1.3600000143051147,0.8799999952316284,$f(0.11999999731779099*PlayWorld.sin((t*1.3))),((act>=0)?$f((-1.899999976158142)*PlayWorld.sin((Math.min(1,$f(act/1.600000023841858))*3.141592653589793))):0),0,1);
let f=$f(0.2800000011920929+$f(0.20000000298023224*PlayWorld.sin((t*2.2))));
this.put_I_AF_F_F_F_F_F_F_F(15,p,0.36000001430511475,1.5199999809265137,0.46000000834465027,f,0,0,1);
this.put_I_AF_F_F_F_F_F_F_F(15,p,(-0.36000001430511475),1.5199999809265137,0.46000000834465027,$f($f(3.141592653589793)-f),0,0,1);
break;
case 9:this.put_I_AF_F_F_F_F_F_F_F(46,p,0,0,0,0,0,0,1);
break;
case 10:this.put_I_AF_F_F_F_F_F_F_F(26,p,0,0,0,0,0,(real?$f(0.05999999865889549*PlayWorld.sin($f(t*3))):0),1);
(this._tint[(this._count-1|0)]=16768858);
break;
case 11:this.put_I_AF_F_F_F_F_F_F_F(47,p,0,0,0,0,0,0,1);
break;
case 12:this.put_I_AF_F_F_F_F_F_F_F(6,p,0,0,0,0,0,0,1);
if(((act>=0)&&(act<3.0999999046325684))){
PlayWorld.stretch(this.put_I_AF_F_F_F_F_F_F_F(7,p,0,0.2199999988079071,0,0,0,0,1),1,$f(1+$f(0.30000001192092896*PlayWorld.sin($f(t*40)))),1);
(this._glow[(this._count-1|0)]=true);
}
break;
case 14:this.put_I_AF_F_F_F_F_F_F_F(77,p,0,0,0,0,0,0,1);
break;
case 15:this.put_I_AF_F_F_F_F_F_F_F(62,p,0,0,0,0,0,0,1);
break;
case 16:this.put_I_AF_F_F_F_F_F_F_F(63,p,0,0,0,0,0,0,1);
break;
case 17:this.put_I_AF_F_F_F_F_F_F_F(57,p,0,0,0,0,0,(real?$f(0.03999999910593033*PlayWorld.sin($f(t*4))):0),1);
break;
case 18:{
let x=(real?$f(0.2800000011920929*PlayWorld.sin((t*0.9))):0);
let z=(real?$f(0.2800000011920929*PlayWorld.cos((t*0.9))):0);
let flap=$f(0.25+$f(0.8500000238418579*Math.abs(PlayWorld.sin($f(t*5)))));
let body=this.put_I_AF_F_F_F_F_F_F_F(0,p,x,$f(0.800000011920929+$f(0.11999999731779099*PlayWorld.sin((t*1.7)))),z,0,(-0.3499999940395355),0,1);
let hinge=body.slice();
PlayWorld.stretch(body,0.02199999988079071,0.14000000059604645,0.02199999988079071);
(this._tint[(this._count-1|0)]=3812650);
this.put_I_AF_F_F_F_F_F_F_F(56,hinge,0.012000000104308128,0,0,(-flap),0,0,1);
this.put_I_AF_F_F_F_F_F_F_F(56,hinge,(-0.012000000104308128),0,0,$f($f(3.141592653589793)+flap),0,0,1);
break;
}
case 19:this.put_I_AF_F_F_F_F_F_F_F(87,p,0,0,0,0,0,0,1);
break;
case 20:this.put_I_AF_F_F_F_F_F_F_F(88,p,0,0.029999999329447746,0,0,0,0,1);
for(let d=0;(d<2);d++){
let a=((t*0.4)+(d*3.14));
this.put_I_AF_F_F_F_F_F_F_F(26,p,$f(0.36000001430511475*PlayWorld.cos(a)),0.07000000029802322,$f(0.23999999463558197*PlayWorld.sin(a)),$f((-a)),0,0,0.550000011920929);
(this._tint[(this._count-1|0)]=((d===0)?16768858:16777215));
}
break;
case 21:this.put_I_AF_F_F_F_F_F_F_F(64,p,0,0,0,0,0,0,1);
PlayWorld.stretch(this.put_I_AF_F_F_F_F_F_F_F(0,p,0,0.8799999952316284,0,0,0,0,1),0.15000000596046448,0.05000000074505806,0.15000000596046448);
(this._tint[(this._count-1|0)]=16742943);
(this._glow[(this._count-1|0)]=true);
for(let n=0;(n<2);n++){
let q=$f(($f($f(t*0.25)+$f(n*0.5)))%1);
this.put_I_AF_F_F_F_F_F_F_F(4,p,$f(0.03999999910593033*PlayWorld.sin($f(t+n))),$f(1+$f(0.6000000238418579*q)),0,0,0,0,$f(($f(0.07999999821186066+$f(0.14000000059604645*q)))*($f(1-q))));
(this._tint[(this._count-1|0)]=12170676);
}
break;
case 22:PlayWorld.stretch(this.put_I_AF_F_F_F_F_F_F_F(51,p,0,0,0,0,0,0,1),0.054999999701976776,1.2999999523162842,0.054999999701976776);
(this._tint[(this._count-1|0)]=16054266);
this.put_I_AF_F_F_F_F_F_F_F(74,p,0,1.2999999523162842,0.10000000149011612,0,0,$f((-t)*(((act>=0)?7:1.600000023841858))),0.8500000238418579);
break;
case 23:{
this.put_I_AF_F_F_F_F_F_F_F(81,p,0,0,0,0,0,0,1);
let on=((act>=0)?2:((($int(($f(t*0.3499999940395355)))%4)===1)?1:((($int(($f(t*0.3499999940395355)))%4)>=2)?2:0)));
PlayWorld.stretch(this.put_I_AF_F_F_F_F_F_F_F(0,p,0,$f(1.1299999952316284-$f(on*0.20999999344348907)),0.10000000149011612,0,0,0,1),0.08799999952316284,0.08799999952316284,0.029999999329447746);
(this._tint[(this._count-1|0)]=((on===0)?16726832:((on===1)?16760878:3526747)));
(this._glow[(this._count-1|0)]=true);
break;
}
case 24:this.put_I_AF_F_F_F_F_F_F_F(19,p,0,0,0,0,0,0,1);
if(real)for(let n=0;(n<2);n++){
let q=$f(($f($f(t*0.6000000238418579)+$f(n*0.5)))%1);
this.put_I_AF_F_F_F_F_F_F_F(4,p,0,$f(1.2000000476837158+$f(0.5*q)),0.3799999952316284,0,0,0,$f(0.14000000059604645*($f(1-q))));
(this._tint[(this._count-1|0)]=16053492);
}
break;
case 25:this.put_I_AF_F_F_F_F_F_F_F(86,p,0,0,0,0,0,0,1);
if(real)for(let n=0;(n<6);n++){
let q=$f(($f($f(t*0.8999999761581421)+$f(n*0.16699999570846558)))%1);
let a=(n*1.047);
this.put_I_AF_F_F_F_F_F_F_F(0,p,$f($f(0.36000001430511475*q)*PlayWorld.cos(a)),$f($f(1+$f($f(0.8999999761581421*q)*($f(1-q))))-$f($f(0.7200000286102295*q)*q)),$f($f(0.36000001430511475*q)*PlayWorld.sin(a)),0,0,0,0.03500000014901161);
(this._tint[(this._count-1|0)]=12447484);
}
break;
case 26:this.put_I_AF_F_F_F_F_F_F_F(85,p,0,0,0,0,0,0,1);
break;
case 27:{
let turn=$f(t*(((act>=0)?1.7999999523162842:0.4000000059604645)));
this.put_I_AF_F_F_F_F_F_F_F(30,p,0,0,0,turn,0,0,1);
for(let n=0;(n<6);n++){
let a=(((3.141592653589793*n)/3)-turn);
this.put_I_AF_F_F_F_F_F_F_F(31,p,$f(1.2200000286102295*PlayWorld.cos(a)),$f(1.0199999809265137+$f(0.15000000596046448*PlayWorld.sin(($f(t*2)+(n*2.1))))),$f(1.2200000286102295*PlayWorld.sin(a)),$f($f((-a))+$f(3.141592653589793)),0,0,1.0499999523162842);
(this._tint[(this._count-1|0)]=PlayModels._RAINBOW_COLORS[(((Math.imul(n,3)+1|0))%8)]);
}
break;
}
default:this.put_I_AF_F_F_F_F_F_F_F(23,p,0,0,0,0,0,0,1);
this.put_I_AF_F_F_F_F_F_F_F(24,p,0,1.3600000143051147,0,$f(0.30000001192092896*PlayWorld.sin(t)),0,0,1);
this.put_I_AF_F_F_F_F_F_F_F(25,p,0.3700000047683716,1.1799999475479126,0,0,0,((act>=0)?$f(2.200000047683716+$f(0.4000000059604645*PlayWorld.sin($f(t*9)))):$f(0.07999999821186066*PlayWorld.sin((t*1.6)))),1);
this.put_I_AF_F_F_F_F_F_F_F(25,p,(-0.3700000047683716),1.1799999475479126,0,$f(3.141592653589793),0,$f(0.07999999821186066*PlayWorld.sin((t*1.6))),1);
}
}
}
$lazy(BuildYard,['_NAMES','_SIZE','_HEIGHT','_RADIUS'],()=>{BuildYard._NAMES=["House","Tree","Flowers","Car","Castle","Windmill","Lamp","Dinosaur","Elephant","Cat","Duck","Snowman","Rocket","Robot","Cow","Rabbit","Fox","Chicken","Butterfly","Pine","Pond","Volcano","Turbine","Traffic light","Train","Fountain","Tent","Carousel"];
BuildYard._SIZE=Float32Array.of(1.25,1.350000023841858,1.100000023841858,1.0499999523162842,1.25,1.2999999523162842,1.149999976158142,0.7200000286102295,0.7799999713897705,1.0499999523162842,1.25,0.949999988079071,0.6200000047683716,0.8500000238418579,1.25,1.350000023841858,1.2000000476837158,1.2999999523162842,1.2999999523162842,1.100000023841858,1.5,1.25,1,1.0499999523162842,1,1,1.2000000476837158,0.6200000047683716);
BuildYard._HEIGHT=Float32Array.of(1.5499999523162842,1.75,0.6499999761581421,0.75,2.5,1.9500000476837158,1.5499999523162842,2.75,2.049999952316284,1.0499999523162842,0.550000011920929,1.649999976158142,3.200000047683716,2.049999952316284,0.9599999785423279,0.7799999713897705,0.8500000238418579,0.7200000286102295,1.2000000476837158,1.659999966621399,0.3499999940395355,1.100000023841858,2,1.25,1.1200000047683716,1.0499999523162842,1.2000000476837158,3.200000047683716);
BuildYard._RADIUS=Float32Array.of(0.75,0.550000011920929,0.44999998807907104,0.6499999761581421,0.800000011920929,0.5,0.25,0.75,0.75,0.4000000059604645,0.3499999940395355,0.44999998807907104,0.75,0.5,0.5,0.30000001192092896,0.44999998807907104,0.3199999928474426,0.3499999940395355,0.5,0.7799999713897705,0.800000011920929,0.44999998807907104,0.25,0.6499999761581421,0.7400000095367432,0.6499999761581421,1.850000023841858);
});
class WonderPark extends PlayWorld {
constructor(){super();this._theme=0;this._step=null;this._shown$WonderPark=null;this._since$WonderPark=null;this._done=null;this._spin$WonderPark=0;this._gear$WonderPark=0;this._party$WonderPark=0;this._s$WonderPark=null;this._stand$WonderPark=null;this._living$WonderPark=null;this._caption=null;this._parentPose$WonderPark=null;}
$fields$WonderPark(){this._step=new Int32Array(Math.imul(6,6));
this._shown$WonderPark=new Float32Array(Math.imul(6,6));
this._since$WonderPark=new Float32Array(Math.imul(6,6));
this._done=new Array(Math.imul(6,6)).fill(false);
this._party$WonderPark=-1;
this._s$WonderPark=new Float32Array(16);
this._stand$WonderPark=new Float32Array(16);
this._living$WonderPark=new LivingExhibits().$init$LivingExhibits_WonderPark(this);
this._caption="";
this._parentPose$WonderPark=new Float32Array(16);
}
$init$WonderPark(){this.$init$PlayWorld();
this.$fields$WonderPark();
$fill(this._step,-1);
$fill(this._since$WonderPark,9);
this.sky_I_I_I(16772297,12117742,5940704);
this.ground_I_I(10212223,13034651);
this.hills(8833140,10802564);
this.disc(0,0,1.899999976158142,1.899999976158142,0.012000000104308128,16179891,15520410);
for(const angle of WonderPark._ANGLE){
let a=(angle/180*Math.PI);
let x=$f(5.199999809265137*PlayWorld.sin(a));
let z=$f((-5.199999809265137)*PlayWorld.cos(a));
this.disc(x,z,1.2999999523162842,1.2999999523162842,0.014999999664723873,16179891,15258012);
this.stand(54,x,z,0,1);
}
(this._planting=this._far);
for(let i=0;(i<26);i++){
let a=$f($f(i*0.24169999361038208)+0.05999999865889549);
let d=$f(12+this.between(0,5));
this.stand((((i%3)===0)?87:50),$f(d*PlayWorld.sin(a)),$f((-d)*PlayWorld.cos(a)),i,this.between(1.5,2.4000000953674316));
}
this.stand(42,(-14.5),(-1.5),1.399999976158142,2.200000047683716);
this.stand(36,14,-1,(-1.5),1.899999976158142);
this.lawnFlowers(30,3,11);
(this._planting=this._scenery);
this.stand(85,-9,7,2.200000047683716,1.7999999523162842);
this.stand(86,6,8,0,1.899999976158142);
this.openTheme(0);
return this;}
surroundings(){
return ("round_"+$s(WonderPark._THEME_IDS[this._theme]));
}
lawn(){
return ((this._theme===2)?"ground_boards":((this._theme===3)?"ground_cobbles":((this._theme===1)?"ground_sand":"ground_meadow")));
}
static clip_I_I(station,step){
return ($s(($s(($s(("how_"+$s(WonderPark._IDS[station])))+"_"))+$s(step)))+"-fact");
}
openTheme(next){
(this._theme=(((next+6|0))%6));
this.say(WonderPark._THEME_NAMES[this._theme],($s(("how_"+$s(WonderPark._THEME_IDS[this._theme])))+"-intro"));
(this._caption="Press an exhibit. Press again for the next step.");
}
learned(){
let n=0;
for(let i=0;(i<6);i++)if(this._done[(Math.imul(this._theme,6)+i|0)])n++;
return n;
}
dwell(toy){
return 0.8999999761581421;
}
step(dt){
for(let i=0;(i<6);i++){
let k=(Math.imul(this._theme,6)+i|0);
let want=Math.max(0,this._step[k]);
(this._shown$WonderPark[k]=((want<this._shown$WonderPark[k])?want:Math.min(want,$f(this._shown$WonderPark[k]+$f(dt*0.75)))));
(this._since$WonderPark[k]+=dt);
let a=(WonderPark._ANGLE[i]/180*Math.PI);
this.toy($f(5.199999809265137*PlayWorld.sin(a)),$f((-1.5)+1.149999976158142),$f((-5.199999809265137)*PlayWorld.cos(a)),1);
}
let globe=(6+1|0);
if((this._step[globe]<=0))(this._spin$WonderPark=$f(this._spin$WonderPark+$f(dt*0.699999988079071)));
else {
let to=((this._step[globe]===1)?(-0.8500000238418579):0.8500000238418579);
let d=$f($IEEEremainder($f(to-this._spin$WonderPark),(2*3.141592653589793)));
(this._spin$WonderPark=$f(this._spin$WonderPark+Math.max($f((-dt)*1.399999976158142),Math.min($f(dt*1.399999976158142),d))));
}
(this._gear$WonderPark=$f(this._gear$WonderPark+$f(dt*(((this._step[Math.imul(2,6)]<=0)?0:((this._step[Math.imul(2,6)]===1)?0.6000000238418579:1.100000023841858))))));
if((this._party$WonderPark>=0)){
let before=$int(($f(this._party$WonderPark*2.5)));
(this._party$WonderPark=$f(this._party$WonderPark+dt));
if((($int(($f(this._party$WonderPark*2.5)))!==before)&&(this._party$WonderPark<5))){
let a=this.between((-0.8999999761581421),0.8999999761581421);
this.burst(2,-1,true,$f(11*PlayWorld.sin(a)),this.between(3.5,6.5),$f(-11*PlayWorld.cos(a)),10,2.799999952316284,0.1599999964237213,1.600000023841858);
this.sound(Float32Array.of(240,60,0.44999998807907104,0.800000011920929,0.5,0,0.05000000074505806,0));
}
if((this._party$WonderPark>6))(this._party$WonderPark=-1);
}
}
touch(toy){
if(((toy<0)||(toy>=6)))return;
let k=(Math.imul(this._theme,6)+toy|0);
if((this._step[k]<0))(this._shown$WonderPark[k]=0);
(this._step[k]=(((this._step[k]+1|0))%3));
(this._since$WonderPark[k]=0);
(this._caption=WonderPark._LINES[k][this._step[k]]);
this.effect_I_I$WonderPark(k,this._step[k]);
let finished=((this._step[k]===(3-1|0))&&!this._done[k]);
if(finished){
(this._done[k]=true);
this.note(1175,0.15000000596046448);
this.note(1568,0.2800000011920929);
}
if((finished&&(this.learned()===6))){
(this._party$WonderPark=0);
this.fanfare();
}
this.say(WonderPark._TITLES[k],WonderPark.clip_I_I(k,this._step[k]));
}
effect_I_I$WonderPark(k,at){
let a=(WonderPark._ANGLE[(k%6)]/180*Math.PI);
let x=$f(5.199999809265137*PlayWorld.sin(a));
let z=$f((-5.199999809265137)*PlayWorld.cos(a));
let y=$f((-1.5)+1.2999999523162842);
this.note(PlayPark._NOTES[((((k%6)+Math.imul(at,2)|0))%8)],0);
switch((Math.imul(k,10)+at|0)){
case 20:this.sound(Float32Array.of(420,360,0.11999999731779099,0.10000000149011612,0.4000000059604645,40,0.20000000298023224,0.699999988079071));
break;
case 21:this.sound(Float32Array.of(900,300,0.07000000029802322,0.6000000238418579,0.5,0,0.5,0));
this.sound(Float32Array.of(900,300,0.07000000029802322,0.6000000238418579,0.5,0,0.8999999761581421,0));
break;
case 22:this.sound(Float32Array.of(1500,2100,0.10000000149011612,0,0.3499999940395355,0,0.699999988079071,0.20000000298023224));
this.sound(Float32Array.of(1600,2200,0.10000000149011612,0,0.3499999940395355,0,0.8999999761581421,0.20000000298023224));
break;
case 30:case 31:case 32:this.sound(Float32Array.of(210,235,1,0,0.2800000011920929,9,0.10000000149011612,0.8999999761581421));
break;
case 42:case 230:this.sound(Float32Array.of(900,1100,2.200000047683716,0.9599999785423279,0.25,0,0.4000000059604645,0));
break;
case 61:this.roarOfRock$WonderPark();
break;
case 112:this.sound(Float32Array.of(160,420,1.7999999523162842,0.8999999761581421,0.4000000059604645,0,0.20000000298023224,0));
break;
case 121:case 122:for(let i=0;(i<6);i++)this.sound(Float32Array.of(700,500,0.03999999910593033,0.5,0.3499999940395355,0,$f(0.20000000298023224+$f(i*0.17000000178813934)),0));
break;
case 132:this.thud(0.699999988079071);
this.boing();
break;
case 151:for(let i=0;(i<3);i++)this.sound(Float32Array.of(2200,1800,0.05000000074505806,0.20000000298023224,0.3499999940395355,0,$f(0.3499999940395355+$f(i*0.07999999821186066)),0.30000001192092896));
break;
case 162:this.sparkle();
break;
case 170:case 171:this.sound(Float32Array.of(130,260,1.399999976158142,0.8999999761581421,0.3499999940395355,0,0,0));
break;
case 190:this.sound(Float32Array.of(190,150,0.8999999761581421,0.05000000074505806,0.5,7,0.10000000149011612,0.699999988079071));
break;
case 201:this.sound(Float32Array.of(260,120,0.1599999964237213,0.6000000238418579,0.5,0,0.699999988079071,0));
break;
case 202:this.sound(Float32Array.of(200,70,0.23999999463558197,0.699999988079071,0.6000000238418579,0,0.699999988079071,0));
break;
case 211:this.sound(Float32Array.of(392,392,0.18000000715255737,0,0.3499999940395355,0,0.5,0.6000000238418579));
break;
case 220:this.sound(Float32Array.of(1900,1300,0.11999999731779099,0.10000000149011612,0.4000000059604645,0,0.699999988079071,0.10000000149011612));
break;
case 221:this.sound(Float32Array.of(80,140,1.399999976158142,0.800000011920929,0.4000000059604645,0,0,0));
break;
case 240:case 241:case 242:for(let i=0;(i<3);i++){
this.sound(Float32Array.of(82,46,0.12999999523162842,0.10000000149011612,0.8999999761581421,0,$f(0.20000000298023224+$f(i*0.8700000047683716)),0));
this.sound(Float32Array.of(70,42,0.10999999940395355,0.10000000149011612,0.699999988079071,0,$f(0.41999998688697815+$f(i*0.8700000047683716)),0));
}
break;
case 250:case 251:this.sound(Float32Array.of(300,520,1.2999999523162842,0.9700000286102295,0.30000001192092896,0,0.10000000149011612,0));
break;
case 252:this.sound(Float32Array.of(520,260,1.5,0.9700000286102295,0.2800000011920929,0,0.10000000149011612,0));
break;
case 260:case 270:for(let i=0;(i<3);i++)this.sound(Float32Array.of(900,260,0.07000000029802322,0.8500000238418579,0.44999998807907104,0,$f(0.20000000298023224+$f(i*0.41999998688697815)),0));
break;
case 261:for(let i=0;(i<4);i++)this.sound(Float32Array.of((120+Math.imul(i,25)|0),210,0.2199999988079071,0.15000000596046448,0.4000000059604645,14,$f(0.20000000298023224+$f(i*0.30000001192092896)),0.20000000298023224));
break;
case 262:this.sound(Float32Array.of(240,90,0.23999999463558197,0.20000000298023224,0.44999998807907104,22,0.800000011920929,0.6000000238418579));
break;
case 272:for(let i=0;(i<6);i++)this.sound(Float32Array.of(1500,1100,0.12999999523162842,0.9700000286102295,0.2800000011920929,0,$f(0.20000000298023224+$f(i*0.20000000298023224)),0));
break;
case 290:for(let i=0;(i<3);i++)this.sound(Float32Array.of(660,660,0.30000001192092896,0,0.4000000059604645,0,$f(0.20000000298023224+$f(i*0.44999998807907104)),0.10000000149011612));
break;
case 292:this.sparkle();
break;
case 300:case 301:case 302:for(let i=0;(i<3);i++)this.sound(Float32Array.of(260,130,0.23999999463558197,0.949999988079071,0.41999998688697815,0,$f(0.10000000149011612+$f(i*0.41999998688697815)),0));
break;
case 310:case 311:case 312:for(let i=0;(i<4);i++)this.sound(Float32Array.of((420+Math.imul(i,60)|0),900,0.09000000357627869,0,0.3199999928474426,0,$f(0.20000000298023224+$f(i*0.23999999463558197)),0));
break;
case 320:for(let i=0;(i<4);i++)this.sound(Float32Array.of(3100,2300,0.05000000074505806,0,0.2800000011920929,0,$f(0.20000000298023224+$f(i*0.2199999988079071)),0));
break;
case 321:for(let i=0;(i<4);i++){
this.sound(Float32Array.of(3100,2300,0.05000000074505806,0,0.2199999988079071,0,$f(0.20000000298023224+$f(i*0.3400000035762787)),0));
this.sound(Float32Array.of(2500,1900,0.05999999865889549,0,0.11999999731779099,0,$f(0.36000001430511475+$f(i*0.3400000035762787)),0));
}
break;
case 322:this.whoosh(0.699999988079071);
break;
case 330:case 331:case 332:for(let i=0;(i<3);i++)this.sound(Float32Array.of(180,340,0.1599999964237213,0.10000000149011612,0.3199999928474426,0,$f(0.20000000298023224+$f(i*0.25999999046325684)),0.10000000149011612));
break;
case 340:case 341:case 342:for(let i=0;(i<5);i++)this.note(PlayPark._NOTES[(((Math.imul(i,2)+at|0))%8)],$f(0.15000000596046448+$f(i*0.14000000059604645)));
break;
case 350:case 351:for(let i=0;(i<3);i++)this.sound(Float32Array.of(500,760,0.10000000149011612,0.20000000298023224,0.30000001192092896,0,$f(0.30000001192092896+$f(i*0.20000000298023224)),0));
break;
case 352:for(let i=0;(i<2);i++)this.sound(Float32Array.of(150,190,0.3400000035762787,0.05000000074505806,0.550000011920929,30,$f(0.8999999761581421+$f(i*0.550000011920929)),0.800000011920929));
break;
default:break;
}
if(((Math.imul(k,10)+at|0)===61))this.burst(0,16738847,true,x,$f(y+0.10000000149011612),z,16,2.5999999046325684,0.07000000029802322,5);
if(((Math.imul(k,10)+at|0)===22))this.burst(1,16774108,false,x,y,z,8,1.2999999523162842,0.05000000074505806,3);
}
roarOfRock$WonderPark(){
this.sound(Float32Array.of(60,38,1.600000023841858,0.6000000238418579,0.8999999761581421,11,0,0.5));
}
where(name){
for(let i=0;(i<6);i++)if($same(WonderPark._IDS[(Math.imul(this._theme,6)+i|0)],name))return Float32Array.of(this._toyX[i],this._toyY[i],this._toyZ[i]);
return null;
}
remote_String_F_F(name,x,z){
for(let k=0;(k<WonderPark._IDS.length);k++)if($same(WonderPark._IDS[k],name)){
if(((k/6|0)!==this._theme))this.openTheme((k/6|0));
this.touch((k%6));
return true;
}
return false;
}
part(id,color,lit,x,y,z,yaw,pitch,roll,sx,sy,sz){
let m=this.item(id,color,lit);
StoryStage.compose(m,this._s$WonderPark,x,y,z,yaw,pitch,roll,1);
PlayWorld.stretch(m,sx,sy,sz);
return m;
}
at_I_F_F_F_F_F$WonderPark(id,x,y,z,yaw,scale){
return this.part(id,16777215,false,x,y,z,yaw,0,0,scale,scale,scale);
}
ball_I_Bo_F_F_F_F(color,lit,x,y,z,r){
if((r>0.0010000000474974513))this.part(0,color,lit,x,y,z,0,0,0,r,r,r);
}
block_I_F_F_F_F_F_F(color,x,y,z,w,h,d){
this.part(52,color,false,x,y,z,0,0,0,w,h,d);
}
bar_I_Bo_F_F_F_F_F_F_F(color,lit,x,y,z,u,v,w,r){
let dx=$f(u-x);
let dy=$f(v-y);
let dz=$f(w-z);
let flat=$f(Math.sqrt($f($f(dx*dx)+$f(dz*dz))));
let len=$f(Math.sqrt($f($f(flat*flat)+$f(dy*dy))));
if((len<0.0020000000949949026))return;
this.part(51,color,lit,x,y,z,((flat<9.999999747378752E-6)?0:$f(Math.atan2(dx,dz))),$f(Math.atan2(flat,dy)),0,r,len,r);
}
static rise(p,from){
return PlayWorld.ease($f(p-from));
}
space(){
return this._s$WonderPark;
}
paint(color,lit){
(this._tint[(this._count-1|0)]=color);
(this._glow[(this._count-1|0)]=lit);
}
on(body,id,color,x,y,z,yaw,pitch,roll,sx,sy,sz){
PlayWorld.stretch(this.put_I_AF_F_F_F_F_F_F_F(id,body,x,y,z,yaw,pitch,roll,1),sx,sy,sz);
this.paint(color,false);
}
limb(body,color,x,y,z,u,v,w,r){
let dx=$f(u-x);
let dy=$f(v-y);
let dz=$f(w-z);
let flat=$f(Math.sqrt($f($f(dx*dx)+$f(dz*dz))));
let len=$f(Math.sqrt($f($f(flat*flat)+$f(dy*dy))));
if((len<0.0020000000949949026))return;
this.on(body,51,color,x,y,z,((flat<9.999999747378752E-6)?0:$f(Math.atan2(dx,dz))),$f(Math.atan2(flat,dy)),0,r,len,r);
}
draw(){
this.drawSkyLife(2);
this.put_I_I_Bo_F_F_F_F_F_F_F(27,16777215,true,$f(24*PlayWorld.sin(0.75)),13.5,$f(-24*PlayWorld.cos(0.75)),(-0.75),(-0.3499999940395355),$f(0.05000000074505806*PlayWorld.sin((this._clock*0.6))),2.0999999046325684);
for(let i=0;(i<6);i++){
let k=(Math.imul(this._theme,6)+i|0);
let a=(WonderPark._ANGLE[i]/180*Math.PI);
let x=$f(5.199999809265137*PlayWorld.sin(a));
let z=$f((-5.199999809265137)*PlayWorld.cos(a));
let face=$f((-a));
StoryStage.pose_AF_F_F_F_F_F_F_F(this._stand$WonderPark,x,(-1.5),z,face,0,0,1);
for(let n=0;(n<3);n++){
let lit=(this._done[k]||(this._step[k]>=n));
this.put_I_I_Bo_F_F_F_F_F_F_F(0,(lit?16765503:10135456),lit,x,(-1.5),z,0,0,0,1);
StoryStage.compose(this._pose[(this._count-1|0)],this._stand$WonderPark,$f(((n-1|0))*0.20000000298023224),0.2800000011920929,0.8899999856948853,0,0,0,((this._step[k]===n)?$f(0.06199999898672104+$f(0.00800000037997961*PlayWorld.sin($f(this._clock*5)))):0.04500000178813934));
}
if((this._step[k]<0))this.put_I_I_Bo_F_F_F_F_F_F_F(3,16777215,true,x,$f($f((-1.5)+2.450000047683716)+$f(0.14000000059604645*Math.abs(PlayWorld.sin(((this._clock*2.4)+i))))),z,this._clock,0,0,0.699999988079071);
else if(this._done[k])this.put_I_I_Bo_F_F_F_F_F_F_F(2,16765503,true,x,$f((-1.5)+2.549999952316284),z,$f(face+$f(0.5*PlayWorld.sin(((this._clock*1.4)+i)))),0,0,0.15000000596046448);
StoryStage.pose_AF_F_F_F_F_F_F_F(this._s$WonderPark,x,$f((-1.5)+0.550000011920929),z,face,0,0,1);
this.exhibit$WonderPark(k,this._shown$WonderPark[k],$f(this._clock+i));
}
for(let i=0;(i<Math.imul(6,6));i++){
let a=((-49+(i*2.8))/180*Math.PI);
this.put_I_I_Bo_F_F_F_F_F_F_F(2,(this._done[i]?16765503:(((i/6|0)===this._theme)?8365016:6258608)),this._done[i],$f(14*PlayWorld.sin(a)),$f(4.5+$f(0.4000000059604645*PlayWorld.cos((((i-17.5))*0.087)))),$f(-14*PlayWorld.cos(a)),$f((-a)),0,0,(this._done[i]?0.2199999988079071:0.14000000059604645));
}
}
exhibit$WonderPark(k,p,t){
let a=WonderPark.rise(p,0);
let b=WonderPark.rise(p,1);
if((k>=Math.imul(4,6))){
this._living$WonderPark.draw_I_I_F_F_F_F((k-Math.imul(4,6)|0),this._step[k],this._since$WonderPark[k],a,b,t);
return;
}
switch(k){
case 0:{
this.block_I_F_F_F_F_F_F(8016438,0,0.23999999463558197,0,1.100000023841858,0.47999998927116394,0.5199999809265137);
this.block_I_F_F_F_F_F_F(6272864,0,0.49000000953674316,0,1.1200000047683716,0.05000000074505806,0.5400000214576721);
let wet=$f(0.5+$f(0.5*PlayWorld.sin($f(t*2))));
this.part(0,14266481,false,0,0.33000001311302185,0.27000001072883606,0,0,0.4000000059604645,0.07500000298023224,0.10000000149011612,0.05000000074505806);
let root=((this._step[k]<0)?0:$f($f(0.10000000149011612+$f(0.05999999865889549*PlayWorld.ease(this._since$WonderPark[k])))+$f(0.11999999731779099*a)));
this.bar_I_Bo_F_F_F_F_F_F_F(16116434,false,0,0.27000001072883606,0.2800000011920929,0.019999999552965164,$f(0.27000001072883606-root),0.2800000011920929,0.01600000075995922);
if((a>0))for(let i=-1;(i<=1);(i=$int(i+2)))this.bar_I_Bo_F_F_F_F_F_F_F(16116434,false,0.009999999776482582,0.20000000298023224,0.2800000011920929,$f($f(i*0.14000000059604645)*a),$f(0.20000000298023224-$f(0.10000000149011612*a)),0.2800000011920929,0.009999999776482582);
for(let i=0;(i<3);i++)this.ball_I_Bo_F_F_F_F(5748718,false,$f((-0.2199999988079071)+$f(i*0.2199999988079071)),$f(0.46000000834465027-$f(0.14000000059604645*($f(($f($f(t*0.5)+$f(i*0.33000001311302185)))%1)))),0.2750000059604645,$f(0.02199999988079071+$f(0.006000000052154064*wet)));
let top=$f($f(0.4000000059604645+$f(0.6200000047683716*a))+$f(0.18000000715255737*b));
if((a>0)){
this.bar_I_Bo_F_F_F_F_F_F_F(6009936,false,0,0.3799999952316284,0.25999999046325684,0.019999999552965164,top,0.11999999731779099,0.026000000536441803);
for(let i=0;(i<4);i++){
let g=$f(PlayWorld.ease($f($f(a*1.600000023841858)-$f(i*0.15000000596046448)))*(((i<2)?1:b)));
if((g>0.009999999776482582))this.part(55,6865498,false,0.009999999776482582,$f(0.6200000047683716+$f(i*0.12999999523162842)),$f(0.1899999976158142-$f(i*0.019999999552965164)),$f(((i%2))*3.140000104904175),0,0.44999998807907104,$f(0.3400000035762787*g),$f(0.3400000035762787*g),$f(0.3400000035762787*g));
}
}
if((b>0))this.blossom$WonderPark(15888309,0.019999999552965164,top,0.11999999731779099,b);
this.part(27,16777215,true,0.5199999809265137,1.4199999570846558,(-0.10000000149011612),0,0,$f(t*0.20000000298023224),0.12999999523162842,0.12999999523162842,0.12999999523162842);
break;
}
case 1:{
this.bar_I_Bo_F_F_F_F_F_F_F(9067066,false,(-0.6200000047683716),0.8600000143051147,0,0.6200000047683716,1.0199999809265137,0,0.03500000014901161);
this.bar_I_Bo_F_F_F_F_F_F_F(9067066,false,(-0.44999998807907104),0,0,(-0.44999998807907104),0.8999999761581421,0,0.03999999910593033);
this.part(55,6865498,false,(-0.30000001192092896),0.9200000166893005,0.019999999552965164,0,0.20000000298023224,0.25,0.46000000834465027,0.46000000834465027,0.46000000834465027);
this.part(55,5746776,false,0.3400000035762787,1,0.019999999552965164,0,0.20000000298023224,0.4000000059604645,0.3400000035762787,0.3400000035762787,0.3400000035762787);
this.ball_I_Bo_F_F_F_F(16775128,false,(-0.11999999731779099),1.0099999904632568,0.05000000074505806,0.02800000086426735);
let grub=$f(1-PlayWorld.ease($f(p*1.7999999523162842)));
if((grub>0.019999999552965164))for(let i=0;(i<6);i++){
this.ball_I_Bo_F_F_F_F(((i===5)?3947052:(((i%2)===0)?10211659:16044095)),false,$f($f((-0.25999999046325684)+$f($f(i*0.06199999898672104)*grub))+$f(0.05000000074505806*PlayWorld.sin((t*0.6)))),$f($f(1.0449999570846558+$f(0.03500000014901161*Math.max(0,PlayWorld.sin(($f(t*3)-(i*0.9))))))+$f(i*0.012000000104308128)),0.05000000074505806,$f(0.041999999433755875*grub));
}
let pod=$f(PlayWorld.ease($f($f(p*1.5)-0.3499999940395355))*($f(1-$f(0.550000011920929*b))));
if((pod>0.019999999552965164))this.part(0,((b>0.4000000059604645)?12175759:8367694),false,0.11999999731779099,0.800000011920929,0.019999999552965164,0,0,$f(0.10000000149011612*PlayWorld.sin((t*2.2))),0.08500000089406967,$f(0.17000000178813934*pod),0.08500000089406967);
if((b>0))this.butterfly$WonderPark($f(0.11999999731779099+$f($f(0.30000001192092896*b)*PlayWorld.sin((t*0.8)))),$f($f(0.7200000286102295+$f(0.6200000047683716*b))+$f(0.05999999865889549*PlayWorld.sin((t*2.1)))),$f(0.11999999731779099+$f($f(0.2199999988079071*b)*PlayWorld.cos((t*0.8)))),$f(0.5*PlayWorld.sin((t*0.8))),t,$f(1.149999976158142*b));
break;
}
case 2:{
this.at_I_F_F_F_F_F$WonderPark(59,0,0.019999999552965164,0,0,1.0499999523162842);
let side=$f(a*0.6200000047683716);
this.at_I_F_F_F_F_F$WonderPark(57,(-side),$f($f(0.10000000149011612*($f(1-a)))+$f(0.019999999552965164*Math.abs(PlayWorld.sin($f(t*2))))),$f($f((-0.05999999865889549)*($f(1-a)))-$f(0.11999999731779099*a)),$f(0.5*a),1.25);
let shake=(((p>0.30000001192092896)&&(p<1.399999976158142))?$f($f(0.10000000149011612*PlayWorld.sin($f(t*22)))*Math.max(0,PlayWorld.sin((t*2.5)))):0);
if((b<0.15000000596046448)){
this.part(0,16773590,false,0,0.25999999046325684,$f($f(0.2199999988079071*($f(1-a)))+0.019999999552965164),0,0,shake,0.13500000536441803,0.17499999701976776,0.13500000536441803);
if((a>0.4000000059604645))for(let i=0;(i<5);i++)this.bar_I_Bo_F_F_F_F_F_F_F(7033144,false,$f((-0.10000000149011612)+$f(i*0.03999999910593033)),$f(0.28999999165534973+$f(((i%2))*0.03500000014901161)),0.15299999713897705,$f((-0.05999999865889549)+$f(i*0.03999999910593033)),$f(0.28999999165534973+$f(((((i+1|0))%2))*0.03500000014901161)),0.15800000727176666,0.006000000052154064);
}
else {
this.part(58,16773590,false,0,0.27000001072883606,0.019999999552965164,0,0,0,0.15000000596046448,0.15000000596046448,0.15000000596046448);
this.part(58,16773590,false,$f(0.23999999463558197*b),$f(0.1599999964237213+$f(0.2199999988079071*PlayWorld.sin($f(b*3.140000104904175)))),$f(0.20000000298023224*b),0,0,$f(3.140000104904175+$f(1.100000023841858*b)),0.15000000596046448,0.15000000596046448,0.15000000596046448);
let hop=$f(0.05000000074505806*Math.abs(PlayWorld.sin($f(t*4))));
this.part(26,16769126,false,0.019999999552965164,$f(0.20000000298023224+hop),0.05000000074505806,$f(0.30000001192092896*PlayWorld.sin(t)),0,$f(0.05999999865889549*PlayWorld.sin($f(t*8))),$f(0.6200000047683716*b),$f(0.6200000047683716*b),$f(0.6200000047683716*b));
}
break;
}
case 3:{
for(const id of Int32Array.of(60,91)){
let petals=(id===91);
this.part(id,(petals?15888309:16777215),false,(-0.41999998688697815),0,0,0,0,$f(0.029999999329447746*PlayWorld.sin(t)),1.2000000476837158,1.2000000476837158,1.2000000476837158);
this.part(id,(petals?8097008:16777215),false,0.4399999976158142,0,(-0.05000000074505806),0,0,$f(0.029999999329447746*PlayWorld.sin($f(t+1))),1.350000023841858,1.350000023841858,1.350000023841858);
}
let bx=$f((-0.41999998688697815)+$f(0.8600000143051147*b));
let by=$f($f($f(0.8399999737739563+$f(0.41999998688697815*PlayWorld.sin($f(b*3.140000104904175))))+$f(0.10000000149011612*b))+$f(0.019999999552965164*PlayWorld.sin($f(t*5))));
let bz=$f(0.20000000298023224+$f(0.10000000149011612*PlayWorld.sin($f(b*3.140000104904175))));
StoryStage.compose(this._parentPose$WonderPark,this._s$WonderPark,bx,by,bz,$f($f(0.8999999761581421-$f(1.7999999523162842*b))+((((b>0.019999999552965164)&&(b<0.9800000190734863))?1.2000000476837158:0))),0.25,0,1.25);
this.put_I_AF_F_F_F_F_F_F_F(61,this._parentPose$WonderPark,0,0,0,0,0,0,1);
for(let i=-1;(i<=1);(i=$int(i+2))){
let w=this.put_I_AF_F_F_F_F_F_F_F(0,this._parentPose$WonderPark,$f(i*0.10999999940395355),0.0949999988079071,0.029999999329447746,0,0,$f(i*($f(0.3499999940395355+$f(0.44999998807907104*PlayWorld.sin($f(t*60)))))),1);
PlayWorld.stretch(w,0.10000000149011612,0.00800000037997961,0.054999999701976776);
(this._tint[(this._count-1|0)]=15004923);
}
let grains=Math.floor($f(8*a)+.5);
for(let i=0;(i<grains);i++){
let g=this.put_I_AF_F_F_F_F_F_F_F(0,this._parentPose$WonderPark,$f(0.07500000298023224*PlayWorld.cos((i*2.4))),$f((-0.05000000074505806)+$f(0.019999999552965164*((i%2)))),$f(0.07000000029802322-$f(0.02199999988079071*i)),0,0,0,0.017999999225139618);
(this._tint[(this._count-1|0)]=16770125);
(this._glow[(this._count-1|0)]=true);
(g[15]=1);
}
if((b>0.8999999761581421))for(let i=0;(i<6);i++)this.ball_I_Bo_F_F_F_F(16770125,true,$f(0.4399999976158142+$f(0.09000000357627869*PlayWorld.cos((i*1.05)))),$f(0.8899999856948853+$f(0.09000000357627869*PlayWorld.sin((i*1.05)))),0.07500000298023224,0.017000000923871994);
break;
}
case 4:{
this.part(0,15520410,false,0,0.019999999552965164,0,0,0,0,0.800000011920929,0.05999999865889549,0.5199999809265137);
this.part(0,4174559,false,0,0.05000000074505806,0,0,0,0,0.699999988079071,0.05000000074505806,0.4300000071525574);
this.part(27,16777215,true,(-0.6200000047683716),1.4500000476837158,(-0.10000000149011612),0,0,$f(t*0.25),0.17000000178813934,0.17000000178813934,0.17000000178813934);
let up=$f(1-$f(0.75*b));
if((this._step[k]>=0))for(let i=0;(i<9);i++){
let q=$f(($f($f(t*0.2199999988079071)+$f(i*0.11100000143051147)))%1);
this.ball_I_Bo_F_F_F_F(15136507,true,$f($f((-0.41999998688697815)+$f(((i%5))*0.20999999344348907))+$f(0.029999999329447746*PlayWorld.sin($f($f(t*2)+i)))),$f(0.10000000149011612+$f(1.0499999523162842*q)),$f(0.10000000149011612-$f(0.05999999865889549*((i%3)))),$f($f(0.029999999329447746*up)*PlayWorld.sin($f(q*3.140000104904175))));
}
if((a>0)){
let c=Mesh.mix_I_I_F(16777215,9412019,b);
this.part(34,c,true,0.18000000715255737,1.3200000524520874,0,0,0,0,$f(0.3199999928474426*a),$f(0.41999998688697815*a),$f(0.36000001430511475*a));
}
if((b>0))for(let i=0;(i<14);i++){
let q=$f(($f($f(t*1.100000023841858)+$f(i*0.3700000047683716)))%1);
this.part(0,4892908,false,$f((-0.18000000715255737)+$f(((i%7))*0.11999999731779099)),$f(1.1799999475479126-$f(1.0800000429153442*q)),$f(0.11999999731779099-$f(0.09000000357627869*((i%3)))),0,0,0,$f(0.013000000268220901*b),$f(0.041999999433755875*b),$f(0.013000000268220901*b));
}
break;
}
case 5:{
for(let i=0;(i<9);i++){
let h=$f(0.2199999988079071+$f(0.10000000149011612*((i%3))));
this.part(53,(((i%2)===0)?6272864:8179562),false,$f((-0.6200000047683716)+$f(((i%5))*0.08500000089406967)),0,$f(0.1599999964237213-$f(((i/5|0))*0.1599999964237213)),0,0,$f(0.10000000149011612*PlayWorld.sin(((t*1.5)+i))),0.026000000536441803,$f(h*($f(1-$f($f(0.25*a)*((i%2)))))),0.026000000536441803);
}
this.part(27,16777215,true,(-0.6600000262260437),1.2999999523162842,(-0.10000000149011612),0,0,$f(t*0.25),0.15000000596046448,0.15000000596046448,0.15000000596046448);
if((a>0.009999999776482582))this.at_I_F_F_F_F_F$WonderPark(62,$f(0.5199999809265137-$f(0.5*a)),$f(0.10000000149011612*Math.abs(PlayWorld.sin($f(a*9)))),0.05999999865889549,$f((-1.100000023841858)+$f(0.10000000149011612*PlayWorld.sin($f(t*2)))),$f(0.949999988079071*Math.min(1,$f(a*4))));
if((b>0.009999999776482582))this.at_I_F_F_F_F_F$WonderPark(63,$f(1.0499999523162842-$f(0.4699999988079071*b)),$f(0.029999999329447746*Math.abs(PlayWorld.sin($f(b*9)))),(-0.10000000149011612),(-0.949999988079071),$f(0.800000011920929*Math.min(1,$f(b*4))));
let along=((b>0.5)?1.0499999523162842:((a>0.5)?0.550000011920929:0.2800000011920929));
if((this._step[k]>=0))for(let i=0;(i<5);i++){
let q=$f(($f($f(t*0.3499999940395355)+$f(i*0.20000000298023224)))%1);
this.ball_I_Bo_F_F_F_F(16770125,true,$f((-0.6200000047683716)+$f(along*q)),$f(0.6200000047683716+$f(0.1599999964237213*PlayWorld.sin($f(q*3.140000104904175)))),0.2199999988079071,$f($f(0.026000000536441803*PlayWorld.sin($f(q*3.140000104904175)))+0.006000000052154064));
}
break;
}
case 6:{
this.at_I_F_F_F_F_F$WonderPark(64,0,0,0,0,1);
let hot=$f(0.800000011920929+$f(0.20000000298023224*PlayWorld.sin($f(t*4))));
let lava=Mesh.mix_I_I_F(16742943,4866630,b);
let lit=(b<0.699999988079071);
this.part(0,Mesh.mix_I_I_F(16730642,16753969,$f(hot-0.6000000238418579)),true,0,0.12999999523162842,0.6399999856948853,0,0,0,0.1899999976158142,0.10000000149011612,0.09000000357627869);
this.bar_I_Bo_F_F_F_F_F_F_F(16738847,true,0,0.15000000596046448,0.6899999976158142,0,$f(0.1599999964237213+$f(0.6800000071525574*Math.max(a,((this._step[k]<0)?0:0.11999999731779099)))),$f(0.6899999976158142-$f(0.41999998688697815*a)),0.054999999701976776);
if((a>0.5)){
this.ball_I_Bo_F_F_F_F(lava,lit,0,0.8899999856948853,0,$f(0.1599999964237213*a));
for(let i=0;(i<4);i++){
let q=(1.1+(i*1.15));
let len=$f(Math.min(1,$f(($f(a-0.5))*2.200000047683716))*($f(0.550000011920929+$f(0.11999999731779099*((i%2))))));
let c=PlayWorld.cos(q);
let w=PlayWorld.sin(q);
this.bar_I_Bo_F_F_F_F_F_F_F(lava,lit,$f(c*0.20000000298023224),0.8999999761581421,$f(w*0.20000000298023224),$f(c*($f(0.20000000298023224+$f(0.36000001430511475*len)))),$f(0.8999999761581421-$f(0.6200000047683716*len)),$f(w*($f(0.20000000298023224+$f(0.36000001430511475*len)))),0.05000000074505806);
this.ball_I_Bo_F_F_F_F(lava,lit,$f(c*($f(0.20000000298023224+$f(0.36000001430511475*len)))),$f(0.8999999761581421-$f(0.6200000047683716*len)),$f(w*($f(0.20000000298023224+$f(0.36000001430511475*len)))),0.06199999898672104);
}
if(lit)for(let i=0;(i<6);i++){
let q=$f(($f($f(t*0.800000011920929)+$f(i*0.16699999570846558)))%1);
this.ball_I_Bo_F_F_F_F(16753969,true,$f($f(0.30000001192092896*q)*PlayWorld.cos((i*2.4))),$f(0.9200000166893005+$f($f($f(1.5*q)*($f(1-q)))*1.5)),$f($f(0.30000001192092896*q)*PlayWorld.sin((i*2.4))),$f(0.03500000014901161*($f(1-b))));
}
}
for(let i=0;(i<4);i++){
let q=$f(($f($f(t*0.2199999988079071)+$f(i*0.25)))%1);
if((a>0.30000001192092896))this.part(4,((b>0.5)?15330800:9276044),false,$f(0.05000000074505806*PlayWorld.sin($f(t+i))),$f(1.0199999809265137+$f(0.6000000238418579*q)),(-0.05000000074505806),0,0,0,$f(($f(0.05999999865889549+$f(0.11999999731779099*q)))*($f(1-$f(q*0.6000000238418579)))),$f(($f(0.05999999865889549+$f(0.11999999731779099*q)))*($f(1-$f(q*0.6000000238418579)))),0.10000000149011612);
}
break;
}
case 7:{
this.bar_I_Bo_F_F_F_F_F_F_F(5991292,false,0,0,0,0,0.23999999463558197,0,0.03999999910593033);
this.part(27,16777215,true,(-0.9200000166893005),0.8600000143051147,0.05000000074505806,0.8999999761581421,0,$f(t*0.15000000596046448),0.20999999344348907,0.20999999344348907,0.20999999344348907);
StoryStage.compose(this._parentPose$WonderPark,this._s$WonderPark,0.11999999731779099,0.7799999713897705,0,this._spin$WonderPark,0,0,0.5199999809265137);
this.put_I_AF_F_F_F_F_F_F_F(65,this._parentPose$WonderPark,0,0,0,0,0,0,1);
let home=this.put_I_AF_F_F_F_F_F_F_F(36,this._parentPose$WonderPark,0,0.3799999952316284,0.8999999761581421,0,1.1799999475479126,0,0.20000000298023224);
(home[15]=1);
this.part(66,16777215,true,0.11999999731779099,0.7799999713897705,0,0,0,0,0.5199999809265137,0.5199999809265137,0.5199999809265137);
if((this._step[k]>=0))for(let i=0;(i<5);i++){
let q=$f(($f($f(t*0.44999998807907104)+$f(i*0.20000000298023224)))%1);
this.ball_I_Bo_F_F_F_F(16773800,true,$f((-0.699999988079071)+$f(0.2800000011920929*q)),$f(0.6200000047683716+$f(i*0.09000000357627869)),0.10000000149011612,0.01600000075995922);
}
break;
}
case 8:{
this.part(27,16777215,true,(-0.949999988079071),0.41999998688697815,0,0.8999999761581421,0,$f(t*0.15000000596046448),0.17000000178813934,0.17000000178813934,0.17000000178813934);
this.bar_I_Bo_F_F_F_F_F_F_F(5991292,false,0,0,0,0,0.23999999463558197,0,0.029999999329447746);
this.part(65,16777215,false,0,0.4000000059604645,0,$f(t*0.5),0,0,0.17000000178813934,0.17000000178813934,0.17000000178813934);
this.part(5,9414856,true,0,0.4000000059604645,0,0,0,0,0.550000011920929,0.11999999731779099,0.550000011920929);
let orbit=((this._step[k]<=0)?0.4000000059604645:$f($f(this._since$WonderPark[k]*0.550000011920929)+0.4000000059604645));
this.part(67,16777215,true,$f(0.550000011920929*PlayWorld.sin(orbit)),0.4000000059604645,$f(0.550000011920929*PlayWorld.cos(orbit)),0,0,0,0.0949999988079071,0.0949999988079071,0.0949999988079071);
let seen=$f(0.75+$f(0.25*b));
this.part(67,16777215,true,0.20000000298023224,1.2200000286102295,0,orbit,0,0,$f(0.28999999165534973*seen),$f(0.28999999165534973*seen),$f(0.28999999165534973*seen));
break;
}
case 9:{
let near=$f(1-b);
if((near<0.019999999552965164)){
this.rainbowInTheSky$WonderPark(b,t);
break;
}
this.part(27,16777215,true,(-0.8799999952316284),1.2799999713897705,0.10000000149011612,0.6000000238418579,0,$f(t*0.20000000298023224),$f(0.1899999976158142*near),$f(0.1899999976158142*near),$f(0.1899999976158142*near));
this.part(0,10476789,false,0.10000000149011612,0.6200000047683716,0,0,0,0,$f(0.25*near),$f(0.2800000011920929*near),$f(0.25*near));
this.part(53,10476789,false,0.10000000149011612,$f(0.6200000047683716+$f(0.20000000298023224*near)),0,0,0,0,$f(0.1550000011920929*near),$f(0.25999999046325684*near),$f(0.1550000011920929*near));
let beam=((this._step[k]<0)?0:PlayWorld.ease($f(this._since$WonderPark[k]+Math.min(1,p))));
this.bar_I_Bo_F_F_F_F_F_F_F(16776688,true,(-0.7400000095367432),1.159999966621399,0.10000000149011612,$f((-0.7400000095367432)+$f(0.6800000071525574*beam)),$f(1.159999966621399-$f(0.46000000834465027*beam)),$f(0.10000000149011612+$f(0.10000000149011612*beam)),$f(0.024000000208616257*near));
if((a>0))for(let i=0;(i<7);i++)this.bar_I_Bo_F_F_F_F_F_F_F(PlayModels._RAINBOW_COLORS[i],true,(-0.019999999552965164),$f(0.6200000047683716-$f(0.012000000104308128*i)),0.23999999463558197,$f((-0.019999999552965164)-$f(0.6200000047683716*a)),$f($f(0.4000000059604645-$f(0.052000001072883606*i))-$f(0.20000000298023224*a)),$f(0.23999999463558197+$f(0.18000000715255737*a)),$f(0.017000000923871994*near));
if((b>0))this.rainbowInTheSky$WonderPark(b,t);
break;
}
case 10:{
this.block_I_F_F_F_F_F_F(5991292,0,0.07000000029802322,0,0.9200000166893005,0.14000000059604645,0.6000000238418579);
this.part(5,((p>0.30000001192092896)?16743214:3819092),(p>0.30000001192092896),0,0.15000000596046448,0,0,0,0,0.2199999988079071,0.30000001192092896,0.2199999988079071);
let ice=$f(1-PlayWorld.ease($f(p*1.149999976158142)));
let water=$f(a*($f(1-$f(0.44999998807907104*b))));
for(let i=0;(i<2);i++)this.part(5,15005437,true,0,$f(0.17000000178813934+$f(0.5*i)),0,0,0,0,0.3700000047683716,0.2199999988079071,0.3700000047683716);
for(let i=-1;(i<=1);(i=$int(i+2)))this.bar_I_Bo_F_F_F_F_F_F_F(15005437,true,$f(i*0.3700000047683716),0.17000000178813934,0,$f(i*0.3700000047683716),0.6700000166893005,0,0.012000000104308128);
if((water>0.019999999552965164)){
this.part(51,4830182,false,0,0.18000000715255737,0,0,0,0,0.35499998927116394,$f(0.30000001192092896*water),0.35499998927116394);
this.part(0,9361653,false,0,$f(0.18000000715255737+$f(0.30000001192092896*water)),0,0,0,0,0.35199999809265137,$f(0.009999999776482582+$f(0.006000000052154064*PlayWorld.sin($f(t*3)))),0.35199999809265137);
}
if((ice>0.019999999552965164))for(let i=0;(i<3);i++)this.part(52,((i===1)?14218237:12577274),false,$f((-0.12999999523162842)+$f(i*0.12999999523162842)),$f($f(0.28999999165534973+$f($f(0.20000000298023224*((i%2)))*ice))+$f($f(0.2199999988079071*water)*ice)),$f(0.05000000074505806-$f(0.07999999821186066*((i%2)))),$f(0.4000000059604645+i),$f(0.20000000298023224*i),0.10000000149011612,$f(0.2199999988079071*ice),$f(0.2199999988079071*ice),$f(0.2199999988079071*ice));
for(let i=0;((i<3)&&(a>0.10000000149011612));i++)this.part(7,16777215,true,$f((-0.1599999964237213)+$f(i*0.1599999964237213)),0.07999999821186066,0.28999999165534973,0,3.140000104904175,0,0.11999999731779099,$f($f(0.10000000149011612*($f(1+$f(0.30000001192092896*PlayWorld.sin($f($f(t*21)+i))))))*a),0.11999999731779099);
if((b>0))for(let i=0;(i<8);i++){
let q=$f(($f($f(t*0.3199999928474426)+$f(i*0.125)))%1);
this.part(4,16055295,true,$f(0.14000000059604645*PlayWorld.sin((t+(i*1.9)))),$f(0.41999998688697815+$f(1.100000023841858*q)),$f(0.05000000074505806*PlayWorld.cos(i)),0,0,0,$f($f(b*($f(0.05000000074505806+$f(0.10999999940395355*q))))*($f(1-q))),$f($f(b*($f(0.05000000074505806+$f(0.10999999940395355*q))))*($f(1-q))),$f(b*0.05999999865889549));
}
break;
}
case 11:{
this.part(0,14726250,false,(-0.30000001192092896),0.019999999552965164,0,0,0,0,0.41999998688697815,0.05000000074505806,0.4000000059604645);
this.part(0,6273246,false,0.5199999809265137,0.019999999552965164,0,0,0,0,0.36000001430511475,0.03999999910593033,0.3799999952316284);
this.part(27,16777215,true,(-0.44999998807907104),1.5,(-0.10000000149011612),0,0,$f(t*0.25),0.17000000178813934,0.17000000178813934,0.17000000178813934);
if((this._step[k]>=0))for(let i=0;(i<5);i++){
let q=$f(($f($f(t*0.6000000238418579)+$f(i*0.20000000298023224)))%1);
this.ball_I_Bo_F_F_F_F(16769146,true,$f((-0.47999998927116394)+$f(i*0.09000000357627869)),$f(1.2799999713897705-$f(1.1799999475479126*q)),0.05000000074505806,0.014000000432133675);
}
if((a>0))for(let i=0;(i<7);i++){
let q=$f(($f($f(t*0.3499999940395355)+$f(i*0.14300000667572021)))%1);
this.ball_I_Bo_F_F_F_F(16748395,true,$f($f((-0.41999998688697815)+$f(((i%4))*0.09000000357627869))+$f(0.03999999910593033*PlayWorld.sin($f($f(t*2)+i)))),$f(0.07999999821186066+$f(1*q)),$f(0.11999999731779099-$f(0.07999999821186066*((i%3)))),$f($f(a*0.05000000074505806)*PlayWorld.sin($f(q*3.140000104904175))));
}
if((b>0))for(let i=0;(i<8);i++){
let q=$f(($f($f(t*0.800000011920929)+$f(i*0.125)))%1);
this.bar_I_Bo_F_F_F_F_F_F_F(9428223,true,$f(0.8600000143051147-$f(1*q)),$f(0.1599999964237213+$f(((i%4))*0.09000000357627869)),$f(0.18000000715255737-$f(((i%3))*0.10000000149011612)),$f($f(0.8600000143051147-$f(1*q))+$f(0.17000000178813934*b)),$f(0.1599999964237213+$f(((i%4))*0.09000000357627869)),$f(0.18000000715255737-$f(((i%3))*0.10000000149011612)),$f($f(0.013000000268220901*PlayWorld.sin($f(q*3.140000104904175)))*b));
}
this.bar_I_Bo_F_F_F_F_F_F_F(9069113,false,0.20000000298023224,0,0.2199999988079071,0.20000000298023224,0.800000011920929,0.2199999988079071,0.017999999225139618);
this.part(43,16777215,false,0.20000000298023224,0.800000011920929,0.25,0,0,$f(t*($f(0.20000000298023224+$f(5*b)))),0.3199999928474426,0.3199999928474426,0.3199999928474426);
break;
}
case 12:{
this.block_I_F_F_F_F_F_F(9069113,0,0.05000000074505806,(-0.05000000074505806),1.350000023841858,0.10000000149011612,0.36000001430511475);
this.block_I_F_F_F_F_F_F(14268810,0,0.6200000047683716,(-0.14000000059604645),1.2999999523162842,1.100000023841858,0.05000000074505806);
this.part(68,15901500,false,(-0.23999999463558197),0.6200000047683716,0,0,0,this._gear$WonderPark,1,1,1);
this.part(69,4165372,false,0.38999998569488525,0.6200000047683716,0,0,0,$f($f(-2*this._gear$WonderPark)+0.3926999866962433),1,1,1);
if((this._step[k]>=2))this.part(69,6013542,false,(-0.23999999463558197),1.25,0,0,0,$f($f($f(-2*this._gear$WonderPark)+0.3926999866962433)+3.1415998935699463),1,1,1);
this.bar_I_Bo_F_F_F_F_F_F_F(5991292,false,(-0.23999999463558197),0.6200000047683716,0.07999999821186066,$f((-0.23999999463558197)+$f(0.2199999988079071*PlayWorld.cos(this._gear$WonderPark))),$f(0.6200000047683716+$f(0.2199999988079071*PlayWorld.sin(this._gear$WonderPark))),0.12999999523162842,0.02199999988079071);
this.ball_I_Bo_F_F_F_F(15087942,false,$f((-0.23999999463558197)+$f(0.2199999988079071*PlayWorld.cos(this._gear$WonderPark))),$f(0.6200000047683716+$f(0.2199999988079071*PlayWorld.sin(this._gear$WonderPark))),0.17000000178813934,0.04500000178813934);
break;
}
case 13:{
this.part(53,4165372,false,0,0,0,0,0,0,0.20000000298023224,0.4399999976158142,0.20000000298023224);
let tilt=$f(0.30000001192092896-$f(0.6000000238418579*b));
let load=$f(0.6600000262260437-$f(0.47999998927116394*a));
let c=PlayWorld.cos(tilt);
let n=PlayWorld.sin(tilt);
let y=0.46000000834465027;
this.part(52,12880463,false,0,y,0,0,0,tilt,1.6200000047683716,0.05999999865889549,0.3199999928474426);
for(let i=0;(i<3);i++){
let up=$f(0.12999999523162842+$f(i*0.20000000298023224));
this.part(18,14964526,false,$f($f((-load)*c)-$f(up*n)),$f($f(y-$f(load*n))+$f(up*c)),0,0,0,tilt,0.5600000023841858,0.5600000023841858,0.5600000023841858);
}
{
let up=0.12999999523162842;
let far=0.6600000262260437;
this.part(18,16765503,false,$f($f(far*c)-$f(up*n)),$f($f(y+$f(far*n))+$f(up*c)),0,0,0,tilt,0.5600000023841858,0.5600000023841858,0.5600000023841858);
}
break;
}
case 14:{
for(let i=-1;(i<=1);(i=$int(i+2)))this.bar_I_Bo_F_F_F_F_F_F_F(9069113,false,$f(i*0.5799999833106995),0,(-0.07999999821186066),$f(i*0.5799999833106995),1.4199999570846558,(-0.07999999821186066),0.03999999910593033);
this.bar_I_Bo_F_F_F_F_F_F_F(9069113,false,(-0.6399999856948853),1.4199999570846558,(-0.07999999821186066),0.6399999856948853,1.4199999570846558,(-0.07999999821186066),0.05000000074505806);
let lift=((this._step[k]<=0)?0:$f($f(0.5199999809265137*a)*($f(0.550000011920929+$f(0.44999998807907104*PlayWorld.sin(((t*0.9)-1.2)))))));
let turn=$f(lift/0.12999999523162842);
this.wheelAt$WonderPark(0,1.1799999475479126,turn);
this.bar_I_Bo_F_F_F_F_F_F_F(5991292,false,0,1.1799999475479126,(-0.019999999552965164),0,1.399999976158142,(-0.05999999865889549),0.02199999988079071);
let top=$f(0.36000001430511475+lift);
if((b>0.019999999552965164)){
this.wheelAt$WonderPark((-0.12999999523162842),$f(top+0.20000000298023224),(-turn));
this.bar_I_Bo_F_F_F_F_F_F_F(15918016,false,(-0.25999999046325684),$f(top+0.20000000298023224),0.019999999552965164,(-0.25999999046325684),1.3799999952316284,0.019999999552965164,0.014000000432133675);
this.bar_I_Bo_F_F_F_F_F_F_F(15918016,false,(-0),$f(top+0.20000000298023224),0.019999999552965164,(-0.019999999552965164),1.100000023841858,0.019999999552965164,0.014000000432133675);
this.bar_I_Bo_F_F_F_F_F_F_F(5991292,false,(-0.12999999523162842),top,0,(-0.12999999523162842),$f(top+0.20000000298023224),0,0.019999999552965164);
}
else this.bar_I_Bo_F_F_F_F_F_F_F(15918016,false,(-0.12999999523162842),top,0.019999999552965164,(-0.12999999523162842),1.1799999475479126,0.019999999552965164,0.014000000432133675);
this.at_I_F_F_F_F_F$WonderPark(90,(-0.12999999523162842),$f(0.019999999552965164+lift),0,0,1);
let hand=$f(0.7799999713897705-$f(lift*($f(1+$f(0.44999998807907104*b)))));
this.bar_I_Bo_F_F_F_F_F_F_F(15918016,false,0.12999999523162842,1.1799999475479126,0.019999999552965164,0.30000001192092896,hand,0.10000000149011612,0.014000000432133675);
this.part(25,16777215,false,0.3799999952316284,$f(hand+0.05999999865889549),0.10000000149011612,3.140000104904175,0,2.5999999046325684,0.550000011920929,0.550000011920929,0.550000011920929);
break;
}
case 15:{
this.block_I_F_F_F_F_F_F(12880463,0,0.05000000074505806,0,1.2999999523162842,0.10000000149011612,0.550000011920929);
let mx=$f((-0.3199999928474426)+$f(0.6200000047683716*b));
let my=$f($f(1-$f(0.10000000149011612*a))+$f(0.019999999552965164*PlayWorld.sin($f(t*2))));
this.part(70,16777215,false,mx,my,0.03999999910593033,0,0,$f(0.029999999329447746*PlayWorld.sin((t*1.7))),1,1,1);
for(let i=0;(i<4);i++){
let side=((i<2)?(-0.23999999463558197):0.23999999463558197);
let up=PlayWorld.ease($f($f(a*2.200000047683716)-$f(i*0.18000000715255737)));
let nx=$f($f(($f((-0.5)+$f(i*0.11999999731779099)))*($f(1-up)))+$f(($f($f($f(mx+side)+$f(((i%2))*0.05000000074505806))-0.02500000037252903))*up));
let ny=$f(0.10999999940395355+$f(($f($f(my-0.5799999833106995)-0.10999999940395355))*up));
this.part(71,16777215,false,nx,ny,$f($f(0.14000000059604645*($f(1-up)))+$f(0.05000000074505806*up)),0,$f(1.4500000476837158*($f(1-up))),0,1,1,1);
}
this.part(18,14262374,false,0.2199999988079071,0.20000000298023224,0.03999999910593033,0.30000001192092896,0,0,0.5,0.5,0.5);
this.part(22,16777215,false,0.5,0.20000000298023224,0.05000000074505806,0,0,0,1.25,1.25,1.25);
if((this._step[k]>=0))for(let i=0;(i<3);i++){
let q=$f(($f($f(t*0.6000000238418579)+$f(i*0.33000001311302185)))%1);
this.part(5,9428223,true,mx,$f($f(my-0.36000001430511475)-$f(0.2800000011920929*q)),0.03999999910593033,0,0,0,$f(0.11999999731779099+$f(0.18000000715255737*q)),0.10000000149011612,$f(0.10000000149011612+$f(0.10000000149011612*q)));
}
break;
}
case 16:{
StoryStage.compose(this._parentPose$WonderPark,this._s$WonderPark,0,0.41999998688697815,0,0,0.8500000238418579,0,1.100000023841858);
$copy(this._parentPose$WonderPark,0,this._s$WonderPark,0,16);
this.block_I_F_F_F_F_F_F(15326400,0,0.03999999910593033,0,1.2999999523162842,0.07999999821186066,0.699999988079071);
this.at_I_F_F_F_F_F$WonderPark(72,(-0.30000001192092896),0.2199999988079071,0.2199999988079071,0,1);
let on=((b>0.8500000238418579)?1:0);
let wire=14251066;
this.bar_I_Bo_F_F_F_F_F_F_F(wire,false,(-0.009999999776482582),0.2199999988079071,0.2199999988079071,0.5199999809265137,0.11999999731779099,0.2199999988079071,0.017999999225139618);
this.bar_I_Bo_F_F_F_F_F_F_F(wire,false,0.5199999809265137,0.11999999731779099,0.2199999988079071,0.5199999809265137,0.11999999731779099,(-0.23999999463558197),0.017999999225139618);
this.bar_I_Bo_F_F_F_F_F_F_F(wire,false,0.5199999809265137,0.11999999731779099,(-0.23999999463558197),0.07999999821186066,0.11999999731779099,(-0.23999999463558197),0.017999999225139618);
this.bar_I_Bo_F_F_F_F_F_F_F(wire,false,(-0.5400000214576721),0.2199999988079071,0.2199999988079071,(-0.5600000023841858),0.11999999731779099,(-0.019999999552965164),0.017999999225139618);
this.bar_I_Bo_F_F_F_F_F_F_F(wire,false,(-0.5600000023841858),0.11999999731779099,(-0.019999999552965164),(-0.5600000023841858),0.11999999731779099,(-0.23999999463558197),0.017999999225139618);
this.bar_I_Bo_F_F_F_F_F_F_F(wire,false,(-0.5600000023841858),0.11999999731779099,(-0.23999999463558197),(-0.3400000035762787),0.11999999731779099,(-0.23999999463558197),0.017999999225139618);
this.bar_I_Bo_F_F_F_F_F_F_F(wire,false,(-0.07999999821186066),0.11999999731779099,(-0.23999999463558197),0,0.11999999731779099,(-0.23999999463558197),0.017999999225139618);
let swing=(1.1*($f(1-b)));
this.ball_I_Bo_F_F_F_F(4165372,false,(-0.3400000035762787),0.12999999523162842,(-0.23999999463558197),0.03500000014901161);
this.ball_I_Bo_F_F_F_F(4165372,false,(-0.07999999821186066),0.12999999523162842,(-0.23999999463558197),0.03500000014901161);
this.bar_I_Bo_F_F_F_F_F_F_F(4165372,false,(-0.3400000035762787),0.12999999523162842,(-0.23999999463558197),$f((-0.3400000035762787)+$f(0.25999999046325684*PlayWorld.cos(swing))),$f(0.12999999523162842+$f(0.25999999046325684*PlayWorld.sin(swing))),(-0.23999999463558197),0.02199999988079071);
this.part(73,((on>0)?16771466:13624298),(on>0),0.03999999910593033,0.12999999523162842,(-0.23999999463558197),0,0,0,1.25,1.25,1.25);
if((on>0)){
for(let i=0;(i<8);i++){
let q=((i*0.785)+(t*0.4));
this.ball_I_Bo_F_F_F_F(16773800,true,$f(0.03999999910593033+$f(0.41999998688697815*PlayWorld.cos(q))),$f(0.550000011920929+$f(0.41999998688697815*PlayWorld.sin(q))),(-0.23999999463558197),0.02199999988079071);
}
}
for(let i=0;(i<7);i++){
let q=((on>0)?$f(($f($f(t*0.3499999940395355)+$f(i*0.14300000667572021)))%1):$f(0.019999999552965164+$f(i*0.012000000104308128)));
let c=WonderPark.loop(q);
if((this._step[k]>=0))this.ball_I_Bo_F_F_F_F(16770125,true,c[0],c[1],c[2],0.026000000536441803);
}
break;
}
case 17:{
this.bar_I_Bo_F_F_F_F_F_F_F(16054266,false,(-0.2800000011920929),0,0,(-0.2800000011920929),1.1799999475479126,0,0.05000000074505806);
this.block_I_F_F_F_F_F_F(14936558,(-0.2800000011920929),1.2000000476837158,(-0.03999999910593033),0.14000000059604645,0.12999999523162842,0.30000001192092896);
let fast=((this._step[k]<0)?0.4000000059604645:2.5999999046325684);
this.part(74,16777215,false,(-0.2800000011920929),1.2000000476837158,0.12999999523162842,0,0,$f((-t)*fast),0.6800000071525574,0.6800000071525574,0.6800000071525574);
if((this._step[k]>=0))for(let i=0;(i<6);i++){
let q=$f(($f($f(t*0.699999988079071)+$f(i*0.16699999570846558)))%1);
this.bar_I_Bo_F_F_F_F_F_F_F(13889531,true,$f((-1)+$f(1.100000023841858*q)),$f(0.8600000143051147+$f(((i%4))*0.20000000298023224)),0.3499999940395355,$f((-0.800000011920929)+$f(1.100000023841858*q)),$f(0.8600000143051147+$f(((i%4))*0.20000000298023224)),0.3499999940395355,$f(0.009999999776482582*PlayWorld.sin($f(q*3.140000104904175))));
}
if((a>0)){
this.block_I_F_F_F_F_F_F(4165372,(-0.2800000011920929),0.14000000059604645,0.10000000149011612,$f(0.30000001192092896*a),$f(0.2800000011920929*a),$f(0.23999999463558197*a));
this.part(5,16770125,true,(-0.2800000011920929),0.15000000596046448,0.23000000417232513,0,1.5700000524520874,0,$f(0.09000000357627869*a),$f(0.09000000357627869*a),$f(0.09000000357627869*a));
this.bar_I_Bo_F_F_F_F_F_F_F(16770125,true,(-0.2800000011920929),0.15000000596046448,0.23499999940395355,$f((-0.2800000011920929)+$f($f(0.07999999821186066*a)*PlayWorld.cos($f(t*fast)))),$f(0.15000000596046448+$f($f(0.07999999821186066*a)*PlayWorld.sin($f(t*fast)))),0.23499999940395355,0.012000000104308128);
}
this.at_I_F_F_F_F_F$WonderPark(36,0.44999998807907104,0,0,(-0.20000000298023224),0.5199999809265137);
this.part(37,((b>0.6000000238418579)?16769162:7178132),(b>0.6000000238418579),0.44999998807907104,0,0,(-0.20000000298023224),0,0,0.5199999809265137,0.5199999809265137,0.5199999809265137);
this.bar_I_Bo_F_F_F_F_F_F_F(5991292,false,(-0.14000000059604645),0.05000000074505806,0.10000000149011612,0.18000000715255737,0.05000000074505806,0.10000000149011612,0.01600000075995922);
if((b>0))for(let i=0;(i<4);i++){
let q=$f(($f($f(t*0.800000011920929)+$f(i*0.25)))%1);
this.ball_I_Bo_F_F_F_F(16770125,true,$f((-0.14000000059604645)+$f(0.3199999928474426*q)),0.05999999865889549,0.11999999731779099,0.02199999988079071);
}
break;
}
case 18:{
this.block_I_F_F_F_F_F_F(10120005,0,0.029999999329447746,0,1.350000023841858,0.05999999865889549,0.6200000047683716);
let field=$f(1-PlayWorld.ease($f(p*1.600000023841858)));
let mill=$f(PlayWorld.ease($f($f(p*1.600000023841858)-0.4000000059604645))*($f(1-PlayWorld.ease($f(($f(p-1))*1.600000023841858)))));
let bake=PlayWorld.ease($f($f(($f(p-1))*1.600000023841858)-0.4000000059604645));
if((field>0.009999999776482582))for(let i=0;(i<13);i++)this.part(75,16777215,false,$f((-0.5400000214576721)+$f(((i%7))*0.18000000715255737)),0.05000000074505806,$f(0.1599999964237213-$f(((i/7|0))*0.2800000011920929)),i,0,$f(0.10000000149011612*PlayWorld.sin(((t*1.6)+(i*0.5)))),$f(1.350000023841858*field),$f(1.350000023841858*field),$f(1.350000023841858*field));
if((mill>0.009999999776482582)){
this.part(51,12172998,false,(-0.25999999046325684),0.05999999865889549,0,0,0,0,$f(0.3199999928474426*mill),$f(0.14000000059604645*mill),$f(0.3199999928474426*mill));
this.part(51,10331052,false,(-0.25999999046325684),$f(0.05999999865889549+$f(0.15000000596046448*mill)),0,$f(t*1.600000023841858),0,0,$f(0.28999999165534973*mill),$f(0.12999999523162842*mill),$f(0.28999999165534973*mill));
this.bar_I_Bo_F_F_F_F_F_F_F(9069113,false,$f((-0.25999999046325684)+$f(0.20000000298023224*PlayWorld.cos((t*1.6)))),$f(0.30000001192092896*mill),$f((-0.20000000298023224)*PlayWorld.sin((t*1.6))),$f((-0.25999999046325684)+$f(0.20000000298023224*PlayWorld.cos((t*1.6)))),$f(0.5199999809265137*mill),$f((-0.20000000298023224)*PlayWorld.sin((t*1.6))),0.024000000208616257);
this.part(0,16774882,false,0.36000001430511475,$f(0.20000000298023224*mill),0.019999999552965164,0,0,0,$f(0.20000000298023224*mill),$f(0.2199999988079071*mill),$f(0.17000000178813934*mill));
this.part(53,16774882,false,0.36000001430511475,$f(0.3400000035762787*mill),0.019999999552965164,0,0,0,$f(0.10000000149011612*mill),$f(0.1599999964237213*mill),$f(0.10000000149011612*mill));
for(let i=0;(i<6);i++){
let q=$f(($f($f(t*0.699999988079071)+$f(i*0.16699999570846558)))%1);
this.ball_I_Bo_F_F_F_F(16775920,false,$f(0.019999999552965164+$f(0.11999999731779099*q)),$f(0.1599999964237213-$f(0.10000000149011612*q)),$f(0.10000000149011612+$f(0.03999999910593033*PlayWorld.sin(Math.imul(i,2)))),$f(0.01600000075995922*mill));
}
}
if((bake>0.009999999776482582)){
this.at_I_F_F_F_F_F$WonderPark(89,(-0.30000001192092896),0.05999999865889549,(-0.03999999910593033),0,bake);
this.part(52,16751164,true,(-0.30000001192092896),$f(0.05999999865889549+$f(0.30000001192092896*bake)),$f(0.25999999046325684*bake),0,0,0,$f(0.5*bake),$f(0.2800000011920929*bake),0.009999999776482582);
this.at_I_F_F_F_F_F$WonderPark(76,(-0.30000001192092896),$f(0.05999999865889549+$f(0.20000000298023224*bake)),$f(0.20000000298023224*bake),0,$f(0.6200000047683716*bake));
this.at_I_F_F_F_F_F$WonderPark(76,0.41999998688697815,0.05999999865889549,0.05999999865889549,0.4000000059604645,$f(bake*1.0499999523162842));
for(let i=0;(i<3);i++){
let q=$f(($f($f(t*0.3499999940395355)+$f(i*0.33000001311302185)))%1);
this.part(4,16777215,true,$f(0.41999998688697815+$f(0.03999999910593033*PlayWorld.sin($f($f(t*2)+i)))),$f(0.36000001430511475+$f(0.41999998688697815*q)),0.05000000074505806,0,0,0,$f($f(bake*0.054999999701976776)*PlayWorld.sin($f(q*3.140000104904175))),$f($f(bake*0.054999999701976776)*PlayWorld.sin($f(q*3.140000104904175))),0.029999999329447746);
}
}
break;
}
case 19:{
this.part(0,7127135,false,0,0.009999999776482582,0,0,0,0,0.8399999737739563,0.05000000074505806,0.5199999809265137);
this.at_I_F_F_F_F_F$WonderPark(77,(-0.30000001192092896),0.029999999329447746,(-0.05999999865889549),$f(0.6499999761581421+$f(0.05999999865889549*PlayWorld.sin((t*0.9)))),1.0499999523162842);
if((this._step[k]<1))for(let i=0;(i<5);i++)this.part(53,5218378,false,$f((-0.019999999552965164)+$f(i*0.04500000178813934)),0.029999999329447746,$f(0.3199999928474426+$f(0.03999999910593033*((i%2)))),0,0,$f(0.15000000596046448*PlayWorld.sin($f($f(t*3)+i))),0.017999999225139618,0.1599999964237213,0.017999999225139618);
if((a>0.009999999776482582)){
this.part(78,16777215,false,0.30000001192092896,0.05000000074505806,0.20000000298023224,0,0,0,$f(0.949999988079071*a),$f(0.949999988079071*a),$f(0.949999988079071*a));
this.part(51,4165372,false,0.30000001192092896,$f(0.05000000074505806+$f(0.5299999713897705*a)),0.20000000298023224,0,0,0,$f(0.06599999964237213*a),$f(0.05000000074505806*a),$f(0.06599999964237213*a));
this.part(78,16645624,false,0.5199999809265137,0.05000000074505806,0.019999999552965164,0,0,0,$f(0.800000011920929*a),$f(0.800000011920929*a),$f(0.800000011920929*a));
this.part(51,15087942,false,0.5199999809265137,$f(0.05000000074505806+$f(0.44999998807907104*a)),0.019999999552965164,0,0,0,$f(0.0560000017285347*a),$f(0.03999999910593033*a),$f(0.0560000017285347*a));
}
if((b>0.009999999776482582)){
this.at_I_F_F_F_F_F$WonderPark(79,0.3199999928474426,0.05000000074505806,0.46000000834465027,(-0.4000000059604645),b);
this.part(52,16771466,false,0.7200000286102295,0.10999999940395355,0.2800000011920929,0.4000000059604645,0,0,$f(0.23999999463558197*b),$f(0.10999999940395355*b),$f(0.12999999523162842*b));
}
break;
}
case 20:{
this.block_I_F_F_F_F_F_F(9361648,0,0.4000000059604645,(-0.25999999046325684),1.2400000095367432,0.7400000095367432,0.029999999329447746);
this.block_I_F_F_F_F_F_F(4165568,0,0.03999999910593033,0,1.2400000095367432,0.05000000074505806,0.5400000214576721);
for(let i=-1;(i<=1);(i=$int(i+2))){
this.block_I_F_F_F_F_F_F(6273246,$f(i*0.6200000047683716),0.4000000059604645,0,0.029999999329447746,0.7400000095367432,0.5400000214576721);
this.bar_I_Bo_F_F_F_F_F_F_F(16054266,false,$f(i*0.6200000047683716),0.019999999552965164,0.27000001072883606,$f(i*0.6200000047683716),0.800000011920929,0.27000001072883606,0.017999999225139618);
}
this.bar_I_Bo_F_F_F_F_F_F_F(16054266,false,(-0.6200000047683716),0.019999999552965164,0.27000001072883606,0.6200000047683716,0.019999999552965164,0.27000001072883606,0.017999999225139618);
this.bar_I_Bo_F_F_F_F_F_F_F(13234427,true,(-0.6200000047683716),$f(0.6000000238418579+$f(0.00800000037997961*PlayWorld.sin($f(t*2)))),0.27000001072883606,0.6200000047683716,$f(0.6000000238418579+$f(0.00800000037997961*PlayWorld.sin($f($f(t*2)+1)))),0.27000001072883606,0.012000000104308128);
this.block_I_F_F_F_F_F_F(12184570,0,0.6000000238418579,(-0.07999999821186066),1.2000000476837158,0.012000000104308128,0.3400000035762787);
let drop=Math.min(1,$f(a*1.5));
let bob=((a>0.6000000238418579)?$f(0.019999999552965164*PlayWorld.sin((t*2.6))):0);
let sink=b;
this.part(22,16777215,false,(-0.2800000011920929),$f($f(1.159999966621399-$f($f(0.5400000214576721*drop)*drop))+bob),0.11999999731779099,0,0,$f($f($f(0.10000000149011612*bob)*30)*0.10000000149011612),1.5,1.5,1.5);
this.part(84,16777215,false,0.2800000011920929,$f(1.159999966621399-$f($f(1.0099999904632568*sink)*sink)),0.11999999731779099,0.4000000059604645,0,$f(0.5*sink),1.149999976158142,1.149999976158142,1.149999976158142);
if((sink>0.5))for(let i=0;(i<4);i++){
let q=$f(($f($f(t*0.699999988079071)+$f(i*0.25)))%1);
this.ball_I_Bo_F_F_F_F(15399679,true,$f(0.25999999046325684+$f(0.03999999910593033*PlayWorld.sin($f(Math.imul(i,2)+t)))),$f(0.2199999988079071+$f(0.36000001430511475*q)),0.1599999964237213,$f(0.017999999225139618*($f(1-q))));
}
break;
}
case 21:{
this.block_I_F_F_F_F_F_F(5858158,0,0.019999999552965164,0.07999999821186066,1.7000000476837158,0.03999999910593033,0.4399999976158142);
for(let i=0;(i<5);i++)this.block_I_F_F_F_F_F_F(16054266,$f(0.1599999964237213+$f(i*0.07500000298023224)),0.04500000178813934,0.07999999821186066,0.03999999910593033,0.009999999776482582,0.41999998688697815);
this.block_I_F_F_F_F_F_F(16054266,0.05999999865889549,0.04500000178813934,0.07999999821186066,0.029999999329447746,0.009999999776482582,0.41999998688697815);
let go=(this._step[k]===1);
this.at_I_F_F_F_F_F$WonderPark(81,0.6200000047683716,0.019999999552965164,(-0.2800000011920929),(-0.15000000596046448),1.0499999523162842);
let c=Int32Array.of(16726832,16760878,3526747);
let sx=0.6200000047683716;
let sy=0.019999999552965164;
for(let i=0;(i<3);i++){
let lit=(go?(i===2):(i===0));
if(lit)this.part(0,c[i],true,$f(sx-0.017999999225139618),$f(sy+$f(1.0499999523162842*($f(1.1299999952316284-$f(i*0.20999999344348907))))),$f((-0.2800000011920929)+0.11500000208616257),0,0,0,0.08799999952316284,0.08799999952316284,0.029999999329447746);
}
let drive=((p<=1)?a:0);
let x=$f((-0.3199999928474426)+$f(1.600000023841858*drive));
if((p>1))(x=$f((-1.399999976158142)+$f(1.0800000429153442*b)));
if((x<1)){
let g=Math.min(1,Math.min($f(($f(x+1.5))*3),$f(($f(1.0499999523162842-x))*4)));
this.part(40,((go||(p<=1))?4165372:15888309),false,x,0.03999999910593033,0.07999999821186066,1.5707999467849731,0,0,$f(0.5799999833106995*g),$f(0.5799999833106995*g),$f(0.5799999833106995*g));
}
let walk=$f(b*($f(0.5-$f(0.5*PlayWorld.cos((Math.min(1,$f(this._since$WonderPark[k]*0.2800000011920929))*3.1416))))));
if((b>0.30000001192092896)){
this.part(46,16777215,false,0.3100000023841858,$f(0.03999999910593033+$f(0.029999999329447746*Math.abs(PlayWorld.sin($f(this._since$WonderPark[k]*6))))),$f((-0.41999998688697815)+$f(0.9200000166893005*walk)),0,0,$f(0.05000000074505806*PlayWorld.sin($f(this._since$WonderPark[k]*6))),0.41999998688697815,0.41999998688697815,0.41999998688697815);
this.part(0,16777215,true,0.6200000047683716,0.4000000059604645,(-0.20999999344348907),0,0,0,0.05000000074505806,0.07000000029802322,0.019999999552965164);
}
else this.part(46,16777215,false,0.3100000023841858,0.03999999910593033,(-0.41999998688697815),0,0,0,0.41999998688697815,0.41999998688697815,0.41999998688697815);
break;
}
case 22:{
let toss=((this._step[k]<0)?0:((p<0.05000000074505806)?PlayWorld.ease($f(this._since$WonderPark[k]*0.800000011920929)):1));
let melt=$f(PlayWorld.ease($f($f(p*1.600000023841858)-0.20000000298023224))*($f(1-PlayWorld.ease($f(($f(p-1))*1.7999999523162842)))));
let fresh=PlayWorld.ease($f($f(($f(p-1))*1.7999999523162842)-0.5));
this.at_I_F_F_F_F_F$WonderPark(82,(-0.46000000834465027),0,0,0,1.2000000476837158);
if((toss<0.9800000190734863))this.part(78,7327639,false,$f(0.05000000074505806-$f(0.5099999904632568*toss)),$f($f(0.10000000149011612+$f($f($f(1.5*toss)*($f(1-toss)))*1.600000023841858))+$f(0.20000000298023224*toss)),$f(0.11999999731779099*($f(1-toss))),0,0,$f(toss*2.5999999046325684),1,1,1);
if((melt>0.009999999776482582)){
this.part(51,11887946,false,0.2800000011920929,0,0,0,0,0,$f(0.36000001430511475*melt),$f(0.6200000047683716*melt),$f(0.3199999928474426*melt));
this.part(53,9390902,false,0.2800000011920929,$f(0.6200000047683716*melt),0,0,0,0,$f(0.36000001430511475*melt),$f(0.25999999046325684*melt),$f(0.3199999928474426*melt));
this.part(0,Mesh.mix_I_I_F(16742943,16765503,$f(0.5+$f(0.5*PlayWorld.sin($f(t*5))))),true,0.2800000011920929,$f(0.2800000011920929*melt),$f(0.30000001192092896*melt),0,0,0,$f(0.20000000298023224*melt),$f(0.17000000178813934*melt),0.05999999865889549);
for(let i=0;(i<3);i++)this.part(7,16777215,true,$f(0.1599999964237213+$f(i*0.11999999731779099)),0.10000000149011612,$f(0.33000001311302185*melt),0,3.140000104904175,0,$f(0.1599999964237213*melt),$f($f(0.1599999964237213*melt)*($f(1+$f(0.30000001192092896*PlayWorld.sin($f($f(t*19)+Math.imul(i,2))))))),$f(0.1599999964237213*melt));
}
if((fresh>0.009999999776482582)){
let hot=Mesh.mix_I_I_F(16753969,7327639,PlayWorld.ease($f($f(this._since$WonderPark[k]*0.6000000238418579)-1)));
let lit=(this._since$WonderPark[k]<2.5999999046325684);
for(let i=0;(i<3);i++)this.part(78,hot,lit,$f(0.05999999865889549+$f(i*0.27000001072883606)),0,$f(0.10000000149011612-$f(0.07999999821186066*((i%2)))),0,0,0,$f(($f(1.2000000476837158-$f(0.10000000149011612*((i%2)))))*fresh),$f(($f(1.2000000476837158-$f(0.10000000149011612*((i%2)))))*fresh),$f(($f(1.2000000476837158-$f(0.10000000149011612*((i%2)))))*fresh));
}
break;
}
default:{
this.part(0,6270554,false,(-0.5199999809265137),0.10000000149011612,(-0.10000000149011612),0,0,0,0.4000000059604645,0.2199999988079071,0.3400000035762787);
this.part(0,4174559,false,(-0.5199999809265137),0.28999999165534973,(-0.05999999865889549),0,0,0,0.27000001072883606,0.03500000014901161,0.2199999988079071);
this.part(34,10465480,true,(-0.5199999809265137),1.1799999475479126,(-0.05000000074505806),0,0,0,0.2199999988079071,0.25999999046325684,0.2199999988079071);
if((this._step[k]>=0))for(let i=0;(i<8);i++){
let q=$f(($f($f(t*1.100000023841858)+$f(i*0.3700000047683716)))%1);
this.part(0,4892908,false,$f((-0.7400000095367432)+$f(((i%5))*0.10999999940395355)),$f(1.059999942779541-$f(0.7599999904632568*q)),$f(0.019999999552965164-$f(0.05999999865889549*((i%3)))),0,0,0,0.010999999940395355,0.035999998450279236,0.010999999940395355);
}
let tank=$f(0.3499999940395355+$f(0.6499999761581421*a));
let flow=((this._step[k]>=1)?1:0);
this.bar_I_Bo_F_F_F_F_F_F_F(8228769,false,(-0.30000001192092896),0.20000000298023224,0.05999999865889549,(-0.10000000149011612),0.20000000298023224,0.05999999865889549,0.04500000178813934);
this.part(51,14936558,false,0.05999999865889549,0,0.019999999552965164,0,0,0,0.1899999976158142,$f(0.6200000047683716*tank),0.1899999976158142);
this.part(0,4165372,false,0.05999999865889549,$f(0.6200000047683716*tank),0.019999999552965164,0,0,0,0.20000000298023224,0.07000000029802322,0.20000000298023224);
if((flow>0)){
for(let i=0;(i<3);i++){
let q=$f(($f($f(t*0.5)+$f(i*0.33000001311302185)))%1);
this.ball_I_Bo_F_F_F_F((((i%2)===0)?15399679:9428223),true,$f(0.05999999865889549+$f(0.05999999865889549*PlayWorld.sin((i*2.1)))),$f(0.11999999731779099+$f(0.41999998688697815*q)),0.2150000035762787,$f(0.026000000536441803*PlayWorld.sin($f(q*3.140000104904175))));
}
}
if((b>0.009999999776482582)){
this.bar_I_Bo_F_F_F_F_F_F_F(8228769,false,0.23999999463558197,0.11999999731779099,0.03999999910593033,$f(0.23999999463558197+$f(0.23999999463558197*b)),0.11999999731779099,0.03999999910593033,0.03999999910593033);
this.bar_I_Bo_F_F_F_F_F_F_F(8228769,false,0.5,0.10000000149011612,0.03999999910593033,0.5,$f(0.10000000149011612+$f(0.6000000238418579*b)),0.03999999910593033,0.03999999910593033);
this.part(80,16777215,false,0.6800000071525574,0.7200000286102295,0.05999999865889549,(-0.3499999940395355),0,0,$f(0.6200000047683716*b),$f(0.6200000047683716*b),$f(0.6200000047683716*b));
let pour=((b>0.800000011920929)?1:0);
if((pour>0))this.bar_I_Bo_F_F_F_F_F_F_F(5748718,false,0.75,0.6000000238418579,0.09000000357627869,0.75,0.23999999463558197,0.09000000357627869,$f(0.02199999988079071+$f(0.003000000026077032*PlayWorld.sin($f(t*20)))));
this.part(51,13627130,false,0.75,0.019999999552965164,0.09000000357627869,0,0,0,$f(0.09000000357627869*b),$f(0.20000000298023224*b),$f(0.09000000357627869*b));
this.part(51,5748718,false,0.75,0.019999999552965164,0.0949999988079071,0,0,0,$f(0.0820000022649765*b),$f($f(b*($f(0.05000000074505806+$f(0.12999999523162842*Math.min(1,$f(Math.max(0,$f(this._since$WonderPark[k]-1.600000023841858))*0.30000001192092896))))))+0.003000000026077032),$f(0.09200000017881393*b));
}
}
}
}
rainbowInTheSky$WonderPark(b,t){
this.part(35,16777215,true,0,0.11999999731779099,(-0.20000000298023224),0,0,0,$f(0.13500000536441803*b),$f(0.13500000536441803*b),1);
for(let i=-1;(i<=1);(i=$int(i+2)))this.part(34,16777215,true,$f($f(i*1.0499999523162842)*b),0.18000000715255737,(-0.1599999964237213),0,0,0,$f(0.17000000178813934*b),$f(0.20000000298023224*b),0.17000000178813934);
for(let i=0;(i<10);i++){
let q=$f(($f($f(t*0.8999999761581421)+$f(i*0.3700000047683716)))%1);
this.part(0,10474738,true,$f((-0.550000011920929)+$f(((i%6))*0.2199999988079071)),$f(1.149999976158142-$f(1.0499999523162842*q)),(-0.44999998807907104),0,0,0,$f(0.00800000037997961*b),$f(0.03200000151991844*b),$f(0.00800000037997961*b));
}
}
wheelAt$WonderPark(x,y,turn){
this.part(5,4165372,false,x,y,0,0,1.5707999467849731,0,0.12999999523162842,0.5,0.12999999523162842);
for(let i=0;(i<2);i++){
let q=(turn+(i*1.5708));
this.bar_I_Bo_F_F_F_F_F_F_F(4165372,false,$f(x-$f(0.11999999731779099*PlayWorld.cos(q))),$f(y-$f(0.11999999731779099*PlayWorld.sin(q))),0,$f(x+$f(0.11999999731779099*PlayWorld.cos(q))),$f(y+$f(0.11999999731779099*PlayWorld.sin(q))),0,0.014000000432133675);
}
}
blossom$WonderPark(color,x,y,z,size){
for(let i=0;(i<8);i++){
let q=(i*0.7854);
this.part(0,color,false,$f(x+$f($f(0.11999999731779099*size)*PlayWorld.cos(q))),$f(y+$f($f(0.11999999731779099*size)*PlayWorld.sin(q))),$f(z+0.019999999552965164),0,0,0,$f(0.07500000298023224*size),$f(0.07500000298023224*size),$f(0.026000000536441803*size));
}
this.ball_I_Bo_F_F_F_F(16763450,false,x,y,$f(z+0.04500000178813934),$f(0.07000000029802322*size));
}
butterfly$WonderPark(x,y,z,yaw,t,size){
StoryStage.compose(this._parentPose$WonderPark,this._s$WonderPark,x,y,z,yaw,(-0.3499999940395355),0,size);
let flap=$f(0.25+$f(0.8500000238418579*Math.abs(PlayWorld.sin($f(t*5)))));
this.put_I_AF_F_F_F_F_F_F_F(56,this._parentPose$WonderPark,0.012000000104308128,0,0,(-flap),0,0,1);
this.put_I_AF_F_F_F_F_F_F_F(56,this._parentPose$WonderPark,(-0.012000000104308128),0,0,$f($f(3.141592653589793)+flap),0,0,1);
let body=this.put_I_AF_F_F_F_F_F_F_F(0,this._parentPose$WonderPark,0,0.009999999776482582,0,0,0,0,1);
PlayWorld.stretch(body,0.019999999552965164,0.12999999523162842,0.019999999552965164);
(this._tint[(this._count-1|0)]=3812650);
}
static loop(q){
let c=[Float32Array.of((-0.009999999776482582),0.2199999988079071,0.2199999988079071),Float32Array.of(0.5199999809265137,0.11999999731779099,0.2199999988079071),Float32Array.of(0.5199999809265137,0.11999999731779099,(-0.23999999463558197)),Float32Array.of(0.03999999910593033,0.14000000059604645,(-0.23999999463558197)),Float32Array.of((-0.3400000035762787),0.14000000059604645,(-0.23999999463558197)),Float32Array.of((-0.5600000023841858),0.11999999731779099,(-0.23999999463558197)),Float32Array.of((-0.5600000023841858),0.11999999731779099,(-0.019999999552965164)),Float32Array.of((-0.5400000214576721),0.2199999988079071,0.2199999988079071)];
let at=$f(q*((c.length-1|0)));
let i=Math.min((c.length-2|0),$int(at));
let u=$f(at-i);
return Float32Array.of($f(c[i][0]+$f(($f(c[(i+1|0)][0]-c[i][0]))*u)),$f($f(c[i][1]+$f(($f(c[(i+1|0)][1]-c[i][1]))*u))+0.029999999329447746),$f(c[i][2]+$f(($f(c[(i+1|0)][2]-c[i][2]))*u)));
}
}
$lazy(WonderPark,['_THEME_NAMES','_THEME_IDS','_INTROS','_IDS','_TITLES','_LINES','_ANGLE'],()=>{WonderPark._THEME_NAMES=["Nature","Earth and sky","Machines","Every day","Your body","Animals"];
WonderPark._THEME_IDS=["nature","earth","machines","everyday","body","animals"];
WonderPark._INTROS=["How nature works. Press an exhibit and watch it grow, hatch or bloom.","How our planet works. Press an exhibit to see what happens on Earth and in the sky.","How machines work. Press an exhibit to make it move.","How every day things work. Press an exhibit to see where things come from.","How your body works. Press an exhibit to look inside.","How animals do it. Press an exhibit to see their clever tricks."];
WonderPark._IDS=["seed","butterfly","chick","bee","rain","foodchain","volcano","daynight","moon","rainbow","steam","wind","gears","lever","pulley","magnet","circuit","turbine","bread","milk","float","traffic","recycle","tap","heart","lungs","food","teeth","arm","ear","bird","fish","bat","octopus","spider","frog"];
WonderPark._TITLES=["A seed grows","From egg to butterfly","A chick hatches","Bees and flowers","Where rain comes from","Who eats what","Inside a volcano","Day and night","The Moon changes shape","How rainbows form","Ice, water, vapor","What makes wind","Gears turn together","The seesaw trick","A pulley lifts","What magnets pull","Light a bulb","Power from wind","How bread is made","From cow to cheese","Float or sink","Stop and go","Glass again and again","Water to your tap","Your beating heart","Breathe in, breathe out","Where your food goes","What teeth do","Bones and muscles","How you hear","How birds fly","How fish breathe","Bats hear their dinner","The hiding octopus","A spider spins a web","From tadpole to frog"];
WonderPark._LINES=[["A seed soaks up water. A root pushes down first.","A green shoot climbs up toward the light.","Leaves use sunlight to make food, and a flower opens."],["A caterpillar hatches from a tiny egg and eats leaves.","It grows, then rests inside a chrysalis.","Its body changes, and a butterfly comes out."],["The hen keeps her egg warm while a chick grows inside.","After about three weeks, the chick cracks the shell.","Out comes a fluffy chick!"],["A bee visits a flower to drink sweet nectar.","Yellow pollen sticks to its fuzzy body.","The next flower gets some pollen. Now it can make seeds."],["The Sun warms the water. Some rises as vapor you cannot see.","High up, the vapor cools into tiny drops that make a cloud.","The drops join, grow heavy and fall as rain."],["Grass makes its own food from sunlight.","A rabbit eats the grass to get energy.","A fox eats rabbits. The energy moves along the chain."],["Hot melted rock called magma gathers deep underground.","Gas helps push it up and out. Now it is called lava.","The lava cools and hardens into new rock."],["Earth is always turning, like a slow spinning top.","The side facing the Sun has day.","The side turned away is in shadow. There it is night."],["The Moon makes no light. Sunlight shines on it.","The Moon travels around Earth in about a month.","From Earth we see more or less of its sunny side."],["Sunlight looks white, but it is a mix of many colors.","A raindrop bends the light and spreads the colors apart.","Put the Sun behind you, look toward rain, and find a rainbow."],["Ice is water that is frozen solid.","Warm it up, and the ice melts into water you can pour.","Heat it more, and the water turns into vapor in the air."],["The Sun warms the ground, and the ground warms the air.","Warm air is lighter, so it rises.","Cooler air rushes in to take its place. That is wind!"],["Gears have teeth that fit together.","Turn one gear, and its neighbor turns the other way.","The small gear has fewer teeth, so it spins faster."],["A heavy load pushes its side of the seesaw down.","Slide the heavy load closer to the middle.","Now one small block can lift it. That is a lever!"],["A pulley is a wheel with a rope over it.","Pull the rope down, and the load goes up.","Two pulleys make it feel lighter, but you pull more rope."],["A magnet pulls on things made of iron, even without touching.","The iron nails jump up to the magnet.","The wood block and the apple stay put. They are not magnetic."],["A battery can push electricity around a loop of wire.","A gap stops the flow, so the bulb stays dark.","Close the gap, and the bulb lights up!"],["Wind pushes the long blades around.","The turning blades spin a generator.","The generator makes electricity that can light a home."],["Bread begins as wheat growing in a field.","The grains are ground into soft flour.","Flour, water and yeast make dough. The oven bakes it into bread."],["Cows eat grass and make milk.","The farmer collects the milk and keeps it cold.","Milk can become cheese, butter or yogurt."],["Will they float? Hold them over the water.","The apple floats. It is light for its size.","The stone sinks. It is heavy for its size."],["Red means stop. Cars wait at the line.","Green means go, when the way is clear.","Walkers cross when the cars have stopped. Hold a grown-up's hand."],["An empty glass bottle goes in the recycling bin.","A very hot furnace melts the glass until it glows.","The hot glass becomes a brand new bottle."],["Rain fills rivers and lakes.","A water plant cleans the water.","Pipes carry the clean water to your tap."],["Your heart is a strong muscle. It squeezes and relaxes, over and over.","Each squeeze pushes blood out through tubes called blood vessels.","Blood carries oxygen around your body, then comes back to your heart."],["Breathe in. A muscle under your lungs pulls down to make room.","Your lungs fill with air, and oxygen passes into your blood.","Breathe out. Your lungs get smaller as the air goes out."],["Your teeth chew food into small bits, and spit makes it soft.","Your stomach squeezes and mixes the food into a thick soup.","Your gut takes in what your body needs. The rest becomes poo."],["Your front teeth cut. Your wide back teeth crush and grind.","Germs on your teeth turn sugar into acid that can hurt them.","Brushing twice a day with fluoride toothpaste helps keep teeth strong."],["Bones hold you up. They meet at joints, like your elbow.","One muscle gets shorter and pulls, and your arm bends.","Another muscle pulls from the other side, and your arm straightens."],["Sound goes into your ear and makes your eardrum shake.","Tiny bones pass the shaking on to a curly part deep inside.","A nerve carries a signal to your brain, and you hear the sound."],["A bird's strong chest muscles pull its wings down.","The wings push the air, and the air pushes the bird up and forward.","The wings fold a little on the way up, ready to flap again."],["This fish takes water in through its mouth.","The water flows over its gills, and oxygen passes into its blood.","The water goes out again behind the fish's head."],["In the dark, this bat calls out in very high sounds.","The sound bounces off a moth and comes back as an echo.","The bat listens to the echo and swoops in to catch the moth."],["This octopus has tiny bags of color all over its skin.","Little muscles pull the bags wide, and the colors spread out.","Now the octopus looks like the rocks, so it is hard to see."],["This spider lets out a silk thread, and the wind carries it across.","It adds more threads that meet in the middle, like wheel spokes.","Then it lays a sticky spiral, and a flying insect gets stuck."],["This tadpole hatches from an egg and breathes in water with gills.","Back legs grow, then front legs. Lungs grow inside.","Its tail shrinks into its body. Now it is a little frog."]];
WonderPark._ANGLE=Float32Array.of(-62,-37,(-12.5),12.5,37,62);
});
Mesh._fine = true;
return {KidsToys,PlayPark,BuildYard,WonderPark,PlayWorld,PlayModels,Mesh,StoryStage,LivingExhibits,WonderModels,AtlasGlobe,ReefStory,BeeStory,DayStory,MakeStory,FieldModels,LivingModels,AtlasGlobe$Season,AtlasGlobe$Migration,AtlasGlobe$PortalPin,LittleModels};
})();
