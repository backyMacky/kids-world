/* Same triangle buffers as the Android app. The monitor view uses its own
   projection, typography and input layout for desktop and tablet screens. */
"use strict";

const $ = id => document.getElementById(id);
const canvas = $("scene"), film = $("film"), voice = $("voice");
const iconPaths = {
    volume: '<path d="M3 9h4l5-4v14l-5-4H3z M16 9q3 3 0 6 M19 6q6 6 0 12"/>',
    silent: '<path d="M3 9h4l5-4v14l-5-4H3z M16 10l5 5m0-5-5 5"/>',
    stereo: '<path d="M4 5h16q2 0 2 2v10q0 2-2 2h-4l-4-4-4 4H4q-2 0-2-2V7q0-2 2-2Z"/><circle cx="7" cy="11" r="2"/><circle cx="17" cy="11" r="2"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-5m0-3v-.2"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m16 8-2.7 5.3L8 16l2.7-5.3Z"/>',
    right: '<path d="m9 6 6 6-6 6"/>',
    left: '<path d="m15 6-6 6 6 6"/>',
    play: '<path fill="currentColor" d="M6 4v16l13-8Z"/>',
    pause: '<path stroke-width="4" d="M8 5v14m8-14v14"/>',
    quiz: '<path d="M9 8a3.3 3.3 0 1 1 4.7 3q-1.7.7-1.7 2.4m0 3v.2"/><circle cx="12" cy="12" r="10"/>',
    arrow: '<path d="M3 12h17m-7-7 7 7-7 7"/>',
    back: '<path d="M21 12H4m7-7-7 7 7 7"/>',
    replay: '<path d="M5 10a8 8 0 1 1 1 7M5 4v6h6"/>',
    book: '<path d="M12 6V21M3 4l9 2 9-2v15l-9 2-9-2Z"/>',
    find: '<circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/>',
    atelier: '<path d="M4 7h16M4 17h16M9 4v6M15 14v6"/>',
};
function icon(name) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + iconPaths[name] + '</svg>';
}
for (const [id, glyph] of Object.entries({atelier:"atelier",sound:"silent",help:"info",stereo:"stereo",prev:"left",next:"right",reset:"compass"})) $(id).innerHTML = icon(glyph);

const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const portrait = matchMedia("(max-width:760px) and (orientation:portrait), (max-aspect-ratio:4/5)");
const palette = ["#af6131","#007c88","#534596","#a16a48","#4686b4","#2d7957","#215e92","#63528b"];
const descriptions = [
    "Meet elephants, tall giraffes and a pride of lions in the African savanna.",
    "Swim past sea turtles and clownfish to discover who builds a coral reef.",
    "Find rusty dust on Mars, icy rings on Saturn and the star we orbit.",
    "Look inside the stories of five places built in stone, from Giza to the Andes.",
    "Visit both poles and learn why polar bears and penguins live so far apart.",
    "Explore the forest from the tallest leafy crowns down to the soil.",
    "Turn a globe to discover the continents and the waters that connect them.",
    "See how a ball falls, a moon orbits and a tiny pivot can move a heavy load."
];
const cache = new Map(), thumbnails = new Map();
let data, renderer, cards, generation = 0;
let mode = "play", world = 0, stop = 0, chapter = 0, page = 0, detail = 0, movie = 0;
let correct = 0, lastChoice = null, completed = "", quizOrder = [];
let playing = false, spoken = true, selectedVoice = "", split = false, paused = false;
let remaining = 14, yaw = 0, pitch = 0, drag = null, dwell = null;
let dwellLock = null, choiceSlots = [], labChoice = -1, labTime = 0;
let turnAngle=0, turning=false;
let place=0, revealed=false;
let story=0, beat=0, storyTime=0;
let lesson=0, phase="predict", variant=0, seen=0, guess=-1, application=-1, lessonTime=0;
let lessonTrip=null;
let together=false, lessonSpeed=1;
let littleAge=0, littleTask=0, littlePhase="ask", littleRemoved=-1, littleHinted=false,
    littleTries=0, littleAgency=1, littleStreak=0, littleTime=0, littleAsked=0,
    littleStoryReturn=false, littleFilm=-1;
let lang = "en", bilingual = false, secondaryLang = "es";
let comfort = { spaced: false, contrast: false, motion: false, calmAudio: false, dwellSec: 1.15 };
let sunsetPreview = false, sunsetProgress = 0, sunsetAnimating = false;
let studioGroup = "sound", studioIndex = 0, studioVariant = 0, studioTime = 0, studioCase = false;
let soundHarmonic = 1, opticsAngleDeg = 48, botanistDay = 18, botanistSeason = 0;
let shadowBeat = 0, shadowLightDist = 0.60, shadowAsk = false;
let loomRow = [0, 1, 0, 1, 0, 1, 0, 1];
let fossilDug = [false, false, false, false, false];
let microSlider = 0.125;
let audioCtx = null, waiting = "";
const STUDIO_GROUPS = ["sound", "optics", "making2", "botanist", "shadow", "loom", "fossil", "microscope", "atlas"];
const identity = new Float32Array([1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1]);
let last = performance.now();
const wrap = (i,n) => (i+n)%n;
const two = n => String(n).padStart(2,"0");
const fraction = (i,n) => two(i+1) + " / " + two(n);
const timed = () => mode === "tour" || mode === "page";
const currentWorld = () => data.worlds[world];
const currentPage = () => data.chapters[chapter].pages[page];
function report(msg) { $("error").textContent = msg; $("error").hidden = !msg; }
function faceFront() { yaw = pitch = 0; }

function getGeometry(id) {
    // The app's own code builds every model here, so there is nothing to download.
    if (id.startsWith("habitat_")) id = "land_" + KidsCore.KidsWeb.land(id.slice(8));
    if (cache.has(id)) { const hit = cache.get(id); cache.delete(id); cache.set(id, hit); return hit; }
    const built = new Promise(done => done(build(id)));
    cache.set(id, built);
    // Keep what was used last. Building a scene again takes a few milliseconds.
    while (cache.size > 220) cache.delete(cache.keys().next().value);
    return built;
}
function build(id) {
    const {KidsWeb} = KidsCore;
    if (id.endsWith("_track")) {
        const name = id.slice(0, -6), spec = data.models[name];
        return KidsWeb.track(name, spec.fps, spec.duration);
    }
    const mesh = id.startsWith("land_") ? KidsWeb.landscape(id.slice(5)) : KidsWeb.mesh(id);
    return mesh._data.slice(0, mesh._size);
}

const solidVertex = `
attribute vec3 p, rgb;
uniform vec4 model, camera, projection;
uniform mat4 part;
uniform vec2 tilt, offset;
uniform vec3 haze;
uniform vec3 sunlight;
varying vec3 color;
void main(){
    vec3 a=(part*vec4(p,1.)).xyz*model.x;
    a.yz=mat2(tilt.x,tilt.y,-tilt.y,tilt.x)*a.yz;
    a.xz=mat2(model.y,-model.z,model.z,model.y)*a.xz;
    a+=vec3(0.,model.w,projection.w);
    a.xz=mat2(camera.x,-camera.y,camera.y,camera.x)*a.xz;
    a.yz=mat2(camera.z,-camera.w,camera.w,camera.z)*a.yz;
    a.x-=projection.z;
    float depth=-a.z;
    gl_Position=vec4(a.xy*projection.xy+depth*offset,depth*1.00308-.20031,depth);
    vec3 surface=rgb;
    if(dot(sunlight,sunlight)>.5){
        float d=dot(sunlight,p);
        surface=mix(rgb*.145+vec3(.012,.024,.10),rgb*(.86+.25*max(d,0.)),smoothstep(-.075,.075,d));
    }
    color=mix(surface,haze,clamp((depth-5.)/18.,0.,1.)*.22);
}`;
const solidFragment = "precision mediump float; varying vec3 color; void main(){gl_FragColor=vec4(color,1.);}";
const filmVertex = "attribute vec2 p; varying vec2 uv;void main(){uv=p;gl_Position=vec4(p,0.,1.);}";
const filmFragment = `
precision highp float;
varying vec2 uv;
uniform vec4 camera;
uniform vec2 plane;
uniform sampler2D movie;
uniform float cinemaEye;
void main(){
    if(cinemaEye>=0.0) {
        vec2 st = uv*vec2(.5,-.5)+.5;
        st.x = (cinemaEye+mix(2./960.,958./960.,st.x))*.5;
        gl_FragColor=texture2D(movie,st);
        return;
    }
    if(cinemaEye<-1.5) {
        vec2 st=uv;
        float videoAspect=16./9.;
        float canvasAspect=plane.x;
        if(canvasAspect>videoAspect) st.x*=canvasAspect/videoAspect;
        else st.y*=videoAspect/canvasAspect;
        if(abs(st.x)>1.||abs(st.y)>1.) { gl_FragColor=vec4(.02,.04,.07,1.); return; }
        gl_FragColor=texture2D(movie,st*vec2(.5,-.5)+.5);
        return;
    }
    vec3 d=normalize(vec3(uv*plane,-1.));
    d.yz=mat2(camera.z,camera.w,-camera.w,camera.z)*d.yz;
    d.xz=mat2(camera.x,camera.y,-camera.y,camera.x)*d.xz;
    vec2 sampleAt=vec2(0.5+atan(d.x,-d.z)/6.2831853,0.5-asin(clamp(d.y,-1.,1.))/3.14159265);
    gl_FragColor=texture2D(movie,sampleAt);
}`;

function program(gl, vs, fs, uniforms) {
    const id = gl.createProgram();
    for (const [type, source] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]) {
        const shader = gl.createShader(type);
        gl.shaderSource(shader,source); gl.compileShader(shader);
        if (!gl.getShaderParameter(shader,gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(shader));
        gl.attachShader(id,shader);
        gl.deleteShader(shader);
    }
    gl.bindAttribLocation(id,0,"p"); gl.bindAttribLocation(id,1,"rgb");
    gl.linkProgram(id);
    if (!gl.getProgramParameter(id,gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(id));
    const bindings = {id};
    for (const name of uniforms) bindings[name] = gl.getUniformLocation(id,name);
    return bindings;
}

// Painted models: how.js says which painting belongs to each scene and each moving piece. The painting was made over a
// front view of the model, so it is projected back onto the real 3D shape. What the painting does not show (sides,
// backs, things behind a post) gets a patch of the same material, taken from the painting itself.
const paintVertex = `
attribute vec3 p, view;
attribute vec4 patchAt;
attribute vec4 more;
attribute vec3 mean;
uniform vec4 model, camera, projection, box;
uniform mat4 part;
uniform vec2 tilt, offset, lean;
uniform float flat2, zoom;
varying vec3 seenAt;
varying vec4 swatch;
varying vec4 extra;
varying vec3 middle;
void main(){
    vec3 a;
    if(flat2>.5) a=vec3(mix(box.xy,box.zw,p.xy),0.)*model.x;
    else {
        a=(part*vec4(p,1.)).xyz*model.x;
        a.yz=mat2(tilt.x,tilt.y,-tilt.y,tilt.x)*a.yz;
    }
    a.xz=mat2(model.y,-model.z,model.z,model.y)*a.xz;
    a.yz=mat2(lean.x,lean.y,-lean.y,lean.x)*a.yz;
    a+=vec3(0.,model.w,projection.w);
    a.x-=projection.z;
    float depth=-a.z;
    gl_Position=vec4(a.xy*projection.xy*zoom+depth*offset,depth*1.00308-.20031,depth);
    seenAt=flat2>.5?vec3(p.xy,1.):view; swatch=patchAt; extra=more; middle=mean;
}`;
const paintFragment = `
precision highp float;
varying vec3 seenAt;
varying vec4 swatch;
varying vec4 extra;
varying vec3 middle;
uniform sampler2D art, front;
uniform float clear, flat2, lit, hidden;
uniform vec2 range;
vec4 at(vec2 uv){ return texture2D(art,vec2(uv.x,1.-uv.y)); }
void main(){
    vec2 uv=seenAt.xy/seenAt.z;
    vec4 c=at(uv);
    if(flat2>.5){ gl_FragColor=c*clear; return; }
    float shown=smoothstep(.04,.3,extra.w)*step(.6,c.a);
    if(hidden>.5){
        vec4 d=texture2D(front,uv);
        float nearest=range.x+(d.r+d.g/255.)*range.y;
        float slack=.04+.012/max(extra.w,.05); shown*=1.-smoothstep(slack,slack*1.6,seenAt.z-nearest);
    }
    vec2 wave=abs(fract(extra.xy*.5)*2.-1.)*2.-1.;
    vec2 spot=swatch.xy+swatch.zw*wave;
    // Only the grain of the material; its colour is even, or the patch would show as stripes.
    vec4 m=at(spot), soft=texture2D(art,vec2(spot.x,1.-spot.y),2.);
    vec3 other=middle*extra.z+(m.rgb-soft.rgb)*.6*smoothstep(.012,.045,swatch.z), painted=c.rgb/max(c.a,.05);
    if(lit>.5) { painted*=extra.z; other=painted; }
    vec3 rgb=min(mix(other,painted,shown),1.);
    gl_FragColor=vec4(rgb,1.)*clear;
}`;
// Water comes last and lets the things in it shine through.
const WATER = new Map([["sea",.72],["tank",.45],["lock0",.85],["lock1",.85]]);
// These float, swim or fly: no shadow under them.
const ROUND = new Set(["moon","mars","sun","saturn"]);      // the far side looks like the near side
const AFLOAT = new Set("saturn sun earth moon mars continents oceans africa asia americas turtle clownfish reef_shark sloth story_reef story_bee story_day".split(" "));
const cutImages = new Map(), painted = new Map();
/** One painting, or null when it cannot be loaded. */
function cutImage(name) {
    if (!cutImages.has(name)) {
        const img = new Image();
        img.src = "how/" + name + ".webp";
        cutImages.set(name, img.decode().then(() => img, () => { cutImages.delete(name); return null; }));
    }
    return cutImages.get(name);
}
/**
 * Prepare a model for its painting. toView gives the place of a point in the view that was painted: across, up (both
 * 0 to 1 after division by the third number) and distance; facing is towards the third axis of `turn`.
 * Seventeen numbers for each corner: point, view, patch middle and size, place in the patch, light, how much it faces
 * us, colour of the material.
 */
function paintedMesh(key, mesh, image, toView, normalView, own) {
    if (painted.has(key)) { const hit = painted.get(key); painted.delete(key); painted.set(key,hit); return hit; }
    const N = own ? 224 : 112, n = mesh.length/6, view = new Float32Array(n*3);
    let near = 1e9, far = -1e9;
    for (let i=0;i<n;i++) {
        const v = toView(mesh[i*6],mesh[i*6+1],mesh[i*6+2]);
        view.set(v,i*3);
        if (v[2]<near) near=v[2]; if (v[2]>far) far=v[2];
    }
    // What the painter saw: the nearest triangle in every small square of the view.
    const depth = new Float32Array(N*N).fill(1e9), who = new Int32Array(N*N).fill(-1), A=[0,0,0], B=[0,0,0], C=[0,0,0];
    for (let t=0;t<n;t+=3) {
        const o=t*3, w0=own?view[o+2]:1, w1=own?view[o+5]:1, w2=own?view[o+8]:1;
        A[0]=view[o]/w0*N; A[1]=view[o+1]/w0*N; A[2]=view[o+2]; B[0]=view[o+3]/w1*N; B[1]=view[o+4]/w1*N; B[2]=view[o+5]; C[0]=view[o+6]/w2*N; C[1]=view[o+7]/w2*N; C[2]=view[o+8];
        const area=(B[0]-A[0])*(C[1]-A[1])-(C[0]-A[0])*(B[1]-A[1]);
        if (Math.abs(area)<1e-6) continue;
        const x0=Math.max(0,Math.floor(Math.min(A[0],B[0],C[0])-.5)), x1=Math.min(N-1,Math.ceil(Math.max(A[0],B[0],C[0]))),
              y0=Math.max(0,Math.floor(Math.min(A[1],B[1],C[1])-.5)), y1=Math.min(N-1,Math.ceil(Math.max(A[1],B[1],C[1])));
        for (let y=y0;y<=y1;y++) for (let x=x0;x<=x1;x++) {
            const X=x+.5,Y=y+.5, b=((X-A[0])*(C[1]-A[1])-(C[0]-A[0])*(Y-A[1]))/area, c=((B[0]-A[0])*(Y-A[1])-(X-A[0])*(B[1]-A[1]))/area;
            if (b<-.001||c<-.001||b+c>1.001) continue;
            const d=A[2]+(B[2]-A[2])*b+(C[2]-A[2])*c;
            if (d<depth[y*N+x]) { depth[y*N+x]=d; who[y*N+x]=t; }
        }
    }
    // The materials of the plain model: triangles of about one colour.
    const colour = t => { const o=t*6; let r=mesh[o+3],g=mesh[o+4],b=mesh[o+5]; const sum=r+g+b+.02; return [r/sum,g/sum,sum/3]; };
    const kind = t => { const c=colour(t); return (Math.round(c[0]*18)*64+Math.round(c[1]*18))*16+Math.round(c[2]*7); };
    const pen = document.createElement("canvas"); pen.width=pen.height=N;
    const ink = pen.getContext("2d",{willReadFrequently:true}); ink.drawImage(image,0,0,N,N);
    const seen = ink.getImageData(0,0,N,N).data;
    const label = new Int32Array(N*N);
    for (let i=0;i<N*N;i++) { const y=N-1-(i/N|0); label[i] = who[i]<0 || seen[(y*N+i%N)*4+3]<250 ? -1 : kind(who[i]); }
    const room = new Uint16Array(N*N);
    for (let y=1;y<N-1;y++) for (let x=1;x<N-1;x++) { const i=y*N+x, l=label[i];
        if (l>=0 && label[i-1]===l && label[i-N]===l && label[i-N-1]===l && label[i-N+1]===l) room[i]=Math.min(room[i-1],room[i-N],room[i-N-1],room[i-N+1])+1; }
    for (let y=N-2;y>0;y--) for (let x=N-2;x>0;x--) { const i=y*N+x, l=label[i];
        if (!room[i]) continue;
        room[i] = label[i+1]===l&&label[i+N]===l&&label[i+N+1]===l&&label[i+N-1]===l ? Math.min(room[i],Math.min(room[i+1],room[i+N],room[i+N+1],room[i+N-1])+1) : 1; }
    const swatches = new Map();
    for (let i=0;i<N*N;i++) if (label[i]>=0) {
        let m = swatches.get(label[i]); const c = colour(who[i]);
        if (!m) swatches.set(label[i], m={room:-1,at:0,light:0,n:0,c,ink:[0,0,0]});
        const o=((N-1-(i/N|0))*N+i%N)*4; for (let j=0;j<3;j++) m.ink[j]+=seen[o+j]/255;
        m.light+=c[2]; m.n++;
        if (room[i]>m.room) { m.room=room[i]; m.at=i; }
    }
    const list = [...swatches.values()];
    // The painted colour for any plain colour: a mix of what the painter made of the plain colours most like it.
    const mixed = c => {
        let all=0, light=0, near2=1; const ink=[0,0,0];
        for (const m of list) { const d=Math.hypot(m.c[0]-c[0],m.c[1]-c[1]), w=(Math.exp(-(d*d)/.0009)+1e-7)*m.n; all+=w; light+=w*m.light/m.n; near2=Math.min(near2,d); for (let j=0;j<3;j++) ink[j]+=w*m.ink[j]/m.light; }
        return {ink:ink.map(v=>v/all), light:light/all, known:Math.exp(-near2*near2/.004)};
    };
    // Rounded parts: the corners share one direction, so that light and paint run on smoothly.
    const flat = new Float32Array(n), slant = new Float32Array(n), spot = new Int32Array(n), first = new Map(), next = new Int32Array(n).fill(-1);
    for (let t=0;t<n;t+=3) {
        const o=t*6, ax=mesh[o+6]-mesh[o], ay=mesh[o+7]-mesh[o+1], az=mesh[o+8]-mesh[o+2], bx=mesh[o+12]-mesh[o], by=mesh[o+13]-mesh[o+1], bz=mesh[o+14]-mesh[o+2];
        const x=ay*bz-az*by, y=az*bx-ax*bz, z=ax*by-ay*bx, len=Math.sqrt(x*x+y*y+z*z)||1;
        flat[t]=x/len; flat[t+1]=y/len; flat[t+2]=z/len;
        for (let i=t;i<t+3;i++) {
            const k=(Math.round(mesh[i*6]*500)*73856093 ^ Math.round(mesh[i*6+1]*500)*19349663 ^ Math.round(mesh[i*6+2]*500)*83492791)|0, f=first.get(k);
            if (f===undefined) { first.set(k,i); spot[i]=i; } else { spot[i]=f; next[i]=next[f]; next[f]=i; }
        }
    }
    for (let i=0;i<n;i++) {
        const t=i-i%3, vx=flat[t], vy=flat[t+1], vz=flat[t+2]; let sx=0,sy=0,sz=0,other=0;
        for (let k=spot[i];k>=0;k=next[k]) {
            const u=k-k%3, same=flat[u]*vx+flat[u+1]*vy+flat[u+2]*vz, g=same<0?-1:1;
            if (same*g>.7) { sx+=flat[u]*g; sy+=flat[u+1]*g; sz+=flat[u+2]*g; if (same*g<.9995) other=1; }
        }
        const len=Math.sqrt(sx*sx+sy*sy+sz*sz)||1, a=Math.abs(normalView(sx/len,sy/len,sz/len,mesh[i*6],mesh[i*6+1],mesh[i*6+2]));
        slant[i] = other ? a : a>.05 ? Math.max(.3,a) : 0;
    }
    const out = new Float32Array(n*17), known = new Map();
    let wide=1, high=1;
    { const a=toView(0,0,0), b=toView(1,0,0), c=toView(0,1,0); const w=own?a[2]:1; wide=Math.abs(b[0]-a[0])/w||1; high=Math.abs(c[1]-a[1])/w||1; }
    for (let t=0;t<n;t+=3) {
        const o=t*6, nx=flat[t], ny=flat[t+1], nz=flat[t+2];
        let faces = 1;
        const same = Math.round(mesh[o+3]*60)*4096+Math.round(mesh[o+4]*60)*64+Math.round(mesh[o+5]*60);
        let found = known.get(same);
        if (!found) {
            const c = colour(t); let best=null, score=1e9;
            for (const m of list) { const k=Math.hypot(m.c[0]-c[0],m.c[1]-c[1])*4+Math.abs(m.c[2]-c[2])*.3+.5/(m.room+1); if (k<score) { score=k; best=m; } }
            known.set(same, found = [best?(best.at%N+.5)/N:.5, best?((best.at/N|0)+.5)/N:.5, best?Math.max(.4,best.room*.7)/N:.002, list.length ? mixed(c) : null]);
        }
        const [cx,cy,r,tint] = found;
        if (!own) {
            // A piece hides parts of itself too: judge every triangle by its middle.
            const mx=(view[t*3]+view[t*3+3]+view[t*3+6])/3*N|0, my=(view[t*3+1]+view[t*3+4]+view[t*3+7])/3*N|0, mz=(view[t*3+2]+view[t*3+5]+view[t*3+8])/3;
            if (mx>=0&&my>=0&&mx<N&&my<N&&nz>0&&mz-depth[my*N+mx]>.06*(far-near)+.02) faces=0;
        }
        const ax=Math.abs(nx), ay=Math.abs(ny), az=Math.abs(nz);
        for (let j=0;j<3;j++) {
            const i=o+j*6, x=mesh[i],y=mesh[i+1],z=mesh[i+2];
            const ta = ax>ay&&ax>az ? z : x, tb = ax>ay&&ax>az ? y : ay>az ? z : y, k=(t+j)*17;
            out[k]=x; out[k+1]=y; out[k+2]=z; out[k+3]=view[(t+j)*3]; out[k+4]=view[(t+j)*3+1]; out[k+5]=own?view[(t+j)*3+2]:1;
            out[k+6]=cx; out[k+7]=cy; out[k+8]=out[k+9]=r; out[k+10]=ta*wide/r; out[k+11]=tb*high/r; out[k+12]=1; out[k+13]=faces*slant[t+j];
            // Bright and dark come from each corner, colour from the painting.
            const at=(t+j)*17+14, sum=(mesh[i+3]+mesh[i+4]+mesh[i+5]+.02)/3;
            for (let q=0;q<3;q++) out[at+q] = tint ? Math.min(1,tint.known*tint.ink[q]*Math.pow(sum,.5)*Math.pow(tint.light,.5)+(1-tint.known)*Math.min(1,mesh[i+3+q]*1.15)) : mesh[i+3+q];
        }
    }
    const made = {data:out, depth, N, near, far, mesh};
    painted.set(key,made);
    while (painted.size>150) painted.delete(painted.keys().next().value);
    return made;
}
/** For the Moon: its own light and dark side matters more than the painter's light. */
function ownLight(made) {
    const out = made.data.slice(), m = made.mesh;
    for (let i=0;i<m.length/6;i++) { out[i*17+12]=(m[i*6+3]+m[i*6+4]+m[i*6+5])*.4/.86; out[i*17+13]=1; }
    return {...made, data:out};
}

/** A soft round spot: the shadow under a scene, or the light over a town. */
function soft(colour, strength) {
    const c = document.createElement("canvas"), n = 128;
    c.width = c.height = n; c.naturalWidth = c.naturalHeight = n;
    const pen = c.getContext("2d"), spot = pen.createRadialGradient(n/2,n/2,n*.12,n/2,n/2,n/2);
    spot.addColorStop(0,`rgba(${colour},${strength})`); spot.addColorStop(.55,`rgba(${colour},${strength*.62})`); spot.addColorStop(1,`rgba(${colour},0)`);
    pen.fillStyle = spot; pen.fillRect(0,0,n,n);
    return c;
}

class Renderer {
    constructor(el, thumbnail=false) {
        this.el = el;
        this.thumbnail = thumbnail;
        this.requestId = 0;
        const gl = this.gl = el.getContext("webgl",{antialias:true,alpha:true,preserveDrawingBuffer:thumbnail});
        if (!gl) throw Error("WebGL is unavailable. Enable browser graphics acceleration to view the 3D scenes.");
        this.solid = program(gl,solidVertex,solidFragment,["model","camera","projection","offset","tilt","haze","part","sunlight"]);
        this.land = gl.createBuffer(); this.object = gl.createBuffer();
        this.pieces = [];
        this.cutouts = null;
        this.textures = new Map();
        gl.enableVertexAttribArray(0);
        if (!thumbnail) {
            this.video = program(gl,filmVertex,filmFragment,["plane","camera","movie","cinemaEye"]);
            this.flat = gl.createBuffer();
            this.upload(this.flat,new Float32Array([-1,-1, 3,-1, -1,3]));
            this.tex = gl.createTexture();
            gl.bindTexture(gl.TEXTURE_2D,this.tex);
            for (const name of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D,name,gl.CLAMP_TO_EDGE);
            for (const name of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D,name,gl.LINEAR);
        }
    }
    upload(buffer, arr) {
        const gl = this.gl;
        gl.bindBuffer(gl.ARRAY_BUFFER,buffer); gl.bufferData(gl.ARRAY_BUFFER,arr,gl.STATIC_DRAW);
        return arr.length/6;
    }
    /** Get the painted model ready; the plain model is shown if a painting is missing. */
    async loadCutouts(id) {
        const names = id.startsWith("learn_") && id.endsWith("_both") ? [id.slice(0,-4)+"0",id.slice(0,-4)+"1"] : [id];
        if (typeof HOW === "undefined" || names.some(n => !HOW.scenes[n])) return null;
        const half = async name => {
            const [art,x0,y0,x1,y1,parts] = HOW.scenes[name], s = data.models[name];
            const wanted = [art, ...parts.filter(Boolean).map(p=>p[0])].filter(n=>n!=="haze");
            const [model,track,images,...pieces] = await Promise.all([getGeometry(name), s.fps ? getGeometry(name+"_track") : null,
                Promise.all(wanted.map(cutImage)), ...(s.parts||[]).map(p=>getGeometry(p.id))]);
            if (images.some(i=>!i)) return null;
            const picture = new Map(wanted.map((n,i)=>[n,images[i]]));
            const D=s.depth||4.35, S=s.scale, L=s.lift, t=s.pitch*Math.PI/180, q=s.yaw*Math.PI/180, ct=Math.cos(t),st=Math.sin(t),cq=Math.cos(q),sq=Math.sin(q);
            const turn = (x,y,z) => { const b=ct*y-st*z, c=st*y+ct*z; return [cq*x+sq*z,b,cq*z-sq*x]; };
            const base = paintedMesh(name+art, model, picture.get(art), (x,y,z) => {
                const [a,b,c]=turn(x*S,y*S,z*S), d=D-c; return [((a*D)/S-x0*d)/(x1-x0), (((b+L)*D-L*d)/S-y0*d)/(y1-y0), d];
            }, (nx,ny,nz,x,y,z) => {
                const n=turn(nx,ny,nz), at=turn(x*S,y*S,z*S), e=[-at[0],-at[1]-L,D-at[2]]; return (n[0]*e[0]+n[1]*e[1]+n[2]*e[2])/Math.hypot(...e);
            }, true);
            // The Earth of "Day and night" keeps its own light; only its sea and land get softer, natural colours.
            if (s.day) { const m = pieces[0] = pieces[0].slice(); for (let i=0;i<m.length;i+=6) {
                const land = m[i+4]>m[i+5], [x,y,z]=[m[i],m[i+1],m[i+2]], v = .5+.25*Math.sin(x*5+z*3)+.25*Math.sin(y*7-x*4+z*6);
                m.set(land ? [.36+.26*v,.58+.08*v,.26+.08*v] : [.10+.05*v,.40+.09*v,.66+.09*v], i+3); } }
            const poses = i => track ? track.subarray(i*16,i*16+16) : null;
            const made = pieces.map((mesh,i) => {
                const p = parts[i];
                if (!p || p[0]==="haze") return null;
                const [n,way,a0,b0,a1,b1] = p;
                let R = null;
                if (way==="flat") for (let f=i;f<track.length/16&&!R;f+=pieces.length) { const m=poses(f), k=Math.hypot(m[0],m[1],m[2]); if (k>.02) R=Array.from(m,v=>v/k); }
                // Wings and flippers were painted from above, the bee from its side.
                if (way==="top") R=[1,0,0,0, 0,0,1,0, 0,-1,0,0]; else if (way==="side") R=[0,0,1,0, 0,1,0,0, -1,0,0,0];
                const spin = (x,y,z) => R ? [R[0]*x+R[4]*y+R[8]*z,R[1]*x+R[5]*y+R[9]*z,R[2]*x+R[6]*y+R[10]*z] : [x,y,z];
                const mesh3 = paintedMesh(s.parts[i].id+n, mesh, picture.get(n), (x,y,z) => { const v=spin(x,y,z); return [(v[0]-a0)/(a1-a0),(v[1]-b0)/(b1-b0),-v[2]]; },
                    (x,y,z) => spin(x,y,z)[2], false);
                return way==="moon" ? ownLight(mesh3) : mesh3;
            });
            return {name, art, box:[x0,y0,x1,y1], parts, spec:s, track, base, made, pieces, images:picture, buffers:[]};
        };
        const halves = await Promise.all(names.map(half));
        return halves.some(h=>!h) ? null : halves;
    }
    texture(name, image) {
        const gl = this.gl;
        if (this.textures.has(name)) { const t=this.textures.get(name); this.textures.delete(name); this.textures.set(name,t); return t; }
        // Smooth when small: the picture gets smaller copies, and those need sides that are powers of two.
        const c = document.createElement("canvas"), up = n => Math.min(1024, 2**Math.ceil(Math.log2(n)));
        c.width = up(image.naturalWidth); c.height = up(image.naturalHeight);
        c.getContext("2d").drawImage(image,0,0,c.width,c.height);
        const t = gl.createTexture();
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D,t);
        gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
        gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);
        gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
        gl.generateMipmap(gl.TEXTURE_2D);
        for (const side of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D,side,gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
        gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
        const sharp = this.sharp === undefined ? (this.sharp = gl.getExtension("EXT_texture_filter_anisotropic")) : this.sharp;
        if (sharp) gl.texParameteri(gl.TEXTURE_2D,sharp.TEXTURE_MAX_ANISOTROPY_EXT,4);
        this.textures.set(name,t);
        while (this.textures.size > 40) { const [old,gone]=this.textures.entries().next().value; gl.deleteTexture(gone); this.textures.delete(old); }
        return t;
    }
    /** How far away the painter saw each spot of a scene, so that hidden things do not get the paint of what hides them. */
    frontMap({depth,N,near,far}) {
        const gl = this.gl, bytes = new Uint8Array(N*N*4), size = (far-near)*1.05||1;
        for (let i=0;i<N*N;i++) {
            // Something nearer right beside this spot: its painted edge may have spilled over, so count the spot as hidden.
            let d = depth[i]; if (d>1e8) { d=-1e9; for (const k of [1,-1,N,-N]) { const v=depth[i+k]; if (v<1e8 && v>d) d=v; } }
            else for (const k of [1,-1,N,-N]) for (const far2 of [1,2]) {
                const v=depth[i+k*far2], back=depth[i-k]; if (v<1e8 && d-v>.05+(back<1e8?2.5*far2*Math.max(0,back-depth[i]):0)) { d=v; break; }
            }
            const v = d<-1e8 ? 1 : Math.min(.9999,Math.max(0,(d-near)/size)); const hi=Math.floor(v*255);
            bytes[i*4]=hi; bytes[i*4+1]=Math.floor((v*255-hi)*255); bytes[i*4+3]=255;
        }
        const t = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D,t);
        gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,N,N,0,gl.RGBA,gl.UNSIGNED_BYTE,bytes);
        for (const side of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D,side,gl.CLAMP_TO_EDGE);
        for (const f of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D,f,gl.NEAREST);
        return {t, range:[near,size]};
    }
    useCutouts(halves) {
        const gl = this.gl;
        if (this.cutouts) for (const h of this.cutouts) { for (const b of [h.buffer,...h.buffers]) gl.deleteBuffer(b); gl.deleteTexture(h.front.t); }
        this.cutouts = halves;
        if (!halves) return;
        const fill = array => { const b=gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER,b); gl.bufferData(gl.ARRAY_BUFFER,array,gl.STATIC_DRAW); return b; };
        if (!this.paint) {
            this.paint = program(gl,paintVertex,paintFragment,["model","camera","projection","box","part","tilt","offset","lean","flat2","zoom","art","front","clear","lit","hidden","range"]);
            for (const name of ["p","view","patchAt","more","mean"]) this.paint["a_"+name] = gl.getAttribLocation(this.paint.id,name);
            const q = new Float32Array(6*17); [[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]].forEach((c,i)=>q.set(c,i*17));
            this.quad = fill(q);
        }
        for (const h of halves) {
            h.images.set("shadow",soft("24,34,60",.42)); h.images.set("haze",soft("255,214,130",.8));
            h.front = this.frontMap(h.base);
            h.buffer = fill(h.base.data);
            h.buffers = h.pieces.map((p,i)=>fill(h.made[i] ? h.made[i].data : p));
            for (const [name,image] of h.images) this.texture(name,image);
        }
    }
    drawCutouts(f, aspect, shiftX, shiftY, spin, tip, eye, time, scenes=this.cutouts) {
        const gl = this.gl, c = this.paint, solid = this.solid, two = scenes.length === 2;
        const straight = [1,0,1,0];
        const fields = on => { for (const [name,size,from] of [["p",3,0],["view",3,3],["patchAt",4,6],["more",4,10],["mean",3,14]]) {
            const at = c["a_"+name]; if (on) { gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at,size,gl.FLOAT,false,68,from*4); } else if (at>1) gl.disableVertexAttribArray(at); } };
        gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
        scenes.forEach((h,k) => {
            const s = h.spec, depth = s.depth || 4.35, zoom = two ? .68 : 1, n = h.pieces.length;
            const offset = [shiftX + (two ? (k?1.3:-1.3)*s.scale*f/aspect/depth : 0), shiftY + (1-zoom)*s.lift*f/depth];
            const angle = s.pitch*Math.PI/180, tilt = [Math.cos(angle),Math.sin(angle)], turn = s.yaw*Math.PI/180+spin;
            const paint = (name,buffer,count,pose,{box,clear=1,lit=0,own=0}={}) => {
                gl.useProgram(c.id); gl.bindBuffer(gl.ARRAY_BUFFER,buffer); fields(true);
                gl.uniform2fv(c.offset,offset); gl.uniform2fv(c.tilt,tilt); gl.uniform2f(c.lean,Math.cos(tip),Math.sin(tip));
                gl.uniform4f(c.projection,f/aspect,f,eye,-depth); gl.uniform1f(c.zoom,zoom);
                gl.uniform4f(c.model,s.scale,Math.cos(box?0:turn),Math.sin(box?0:turn),s.lift);
                gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D,h.front.t); gl.activeTexture(gl.TEXTURE0);
                gl.bindTexture(gl.TEXTURE_2D,this.texture(name,h.images.get(name)));
                gl.uniform1i(c.art,0); gl.uniform1i(c.front,1); gl.uniform2fv(c.range,h.front.range);
                gl.uniform4fv(c.box,box||[0,0,1,1]); gl.uniform1f(c.flat2,box?1:0); gl.uniform1f(c.clear,clear);
                gl.uniform1f(c.lit,lit); gl.uniform1f(c.hidden,own); gl.uniformMatrix4fv(c.part,false,pose);
                gl.drawArrays(gl.TRIANGLES,0,count);
                fields(false);
            };
            const plain = (buffer,count,pose,sun) => {
                gl.useProgram(solid.id); gl.bindBuffer(gl.ARRAY_BUFFER,buffer); gl.enableVertexAttribArray(1);
                gl.vertexAttribPointer(0,3,gl.FLOAT,false,24,0); gl.vertexAttribPointer(1,3,gl.FLOAT,false,24,12);
                gl.uniform4fv(solid.camera,straight); gl.uniform2fv(solid.offset,offset);
                // The plain program knows no tip; add it to the tilt, which is the same as long as the turn is small.
                gl.uniform2f(solid.tilt,Math.cos(angle+tip),Math.sin(angle+tip));
                gl.uniform4f(solid.projection,f/aspect*zoom,f*zoom,eye,-depth); gl.uniform4f(solid.model,s.scale,Math.cos(turn),Math.sin(turn),s.lift);
                if (sun) gl.uniform3f(solid.sunlight,-pose[0],-pose[4],-pose[8]);
                gl.uniformMatrix4fv(solid.part,false,pose);
                gl.drawArrays(gl.TRIANGLES,0,count);
                gl.uniform3f(solid.sunlight,0,0,0);
            };
            gl.clear(gl.DEPTH_BUFFER_BIT);
            gl.enable(gl.BLEND); gl.depthMask(false); gl.disable(gl.DEPTH_TEST);
            const [left,low,right] = h.box, wide = (right-left)*.06;
            if (!AFLOAT.has(h.name)) paint("shadow",this.quad,6,identity,{box:[left-wide,low-.13,right+wide,low+.2]});
            gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.disable(gl.BLEND);
            paint(h.art,h.buffer,h.base.data.length/17,identity,{own:ROUND.has(h.name)?0:1});
            const last = [];
            h.parts.forEach((art,i) => {
                const list = s.parts[i].poses, m = h.track ? h.track.subarray((Math.round(Math.min(time,s.duration)*s.fps)*n+i)*16).subarray(0,16)
                    : list[Math.round(Math.min(1,time/(s.duration||1))*(list.length-1))];
                if (Math.hypot(m[0],m[1],m[2])<.004 || Math.hypot(m[4],m[5],m[6])<.004) return;
                if (!art) return plain(h.buffers[i],h.pieces[i].length/6,m,s.day&&i===0);
                if (art[0]==="haze" || WATER.has(art[0])) return last.push([art,i,m]);
                paint(art[0],h.buffers[i],h.made[i].data.length/17,m,{lit:art[1]==="moon"?1:0});
            });
            for (const [art,i,m] of last) {
                if (art[0]==="haze") {
                    const [,,x0,y0,x1,y1] = art, sx=Math.hypot(m[0],m[1],m[2]), sy=Math.hypot(m[4],m[5],m[6]);
                    gl.enable(gl.BLEND); gl.depthMask(false); gl.disable(gl.DEPTH_TEST);
                    paint("haze",this.quad,6,identity,{box:[m[12]+x0*sx,m[13]+y0*sy,m[12]+x1*sx,m[13]+y1*sy]});
                } else {
                    // Only the nearest side of the water: first its depth, then its colour.
                    gl.colorMask(false,false,false,false); paint(art[0],h.buffers[i],h.made[i].data.length/17,m);
                    gl.colorMask(true,true,true,true); gl.enable(gl.BLEND);
                    paint(art[0],h.buffers[i],h.made[i].data.length/17,m,{clear:WATER.get(art[0])});
                }
                gl.disable(gl.BLEND); gl.depthMask(true); gl.enable(gl.DEPTH_TEST);
            }
        });
        gl.enableVertexAttribArray(0); gl.enableVertexAttribArray(1);
    }
    async loadPhoto(id) {
        const img = new Image();
        this.panorama = img;
        this.photoReady=false;
        const gl=this.gl;
        try {
            img.src = "photos/"+id+".jpg";
            // Chromium can expose naturalWidth while the JPEG is still
            // arriving. Do not cache a partially decoded WebGL texture.
            await img.decode();
            if (this.panorama!==img) return;
            const width=Math.min(gl.getParameter(gl.MAX_TEXTURE_SIZE),img.naturalWidth);
            const bitmap=await createImageBitmap(img,{resizeWidth:width,resizeHeight:width/2});
            try {
                if(this.panorama!==img) return;
                gl.bindTexture(gl.TEXTURE_2D,this.tex);
                gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,bitmap);
                if(gl.getError()!==gl.NO_ERROR) throw Error("Panorama upload failed");
                this.videoURL=null;
                this.photoReady=true;
            } finally { bitmap.close(); }
        } catch (error) {
            if (this.panorama === img && mode === "photo") report("This photo is unavailable. Try another place.");
        }
    }
    async set(theme, id, choices=null) {
        const request = ++this.requestId;
        const spec = data.models[id];
        const components = choices || (spec.parts || []).map(p=>p.id);
        const [model,land,track,...parts] = await Promise.all([
            getGeometry(id),theme===null||this.thumbnail?null:getGeometry("habitat_"+theme),
            spec.fps ? getGeometry(id+"_track") : null,...components.map(getGeometry)
        ]);
        const all = choices && typeof HOW !== "undefined" ? await Promise.all(choices.map(c=>this.loadCutouts(c))) : null;
        const halves = !choices && typeof HOW !== "undefined" ? await this.loadCutouts(id) : null;
        if (request!==this.requestId) return false;
        this.useCutouts(halves || (all && all.every(Boolean) ? all.flat() : null));
        this.spec = spec;
        this.track = track;
        this.modelId = id;
        this.selection = choices;
        while(this.pieces.length < parts.length) this.pieces.push(this.gl.createBuffer());
        this.partCounts = parts.map((p,i)=>this.upload(this.pieces[i],p));
        this.count = this.upload(this.object,model);
        if (land && theme !== this.theme) this.ground = this.upload(this.land,land);
        this.theme = theme;
        return true;
    }
    draw(now, isSplit=false, previewFilm=false) {
        const gl = this.gl, el = this.el, small = this.thumbnail;
        if (!small) {
            const ratio = Math.min(1.65,devicePixelRatio);
            const w = Math.round(el.clientWidth*ratio), h = Math.round(el.clientHeight*ratio);
            if (w !== el.width || h !== el.height) { el.width = w; el.height = h; }
        }
        const w = isSplit ? Math.floor(el.width/2) : el.width, h = el.height;
        const photo = !small && mode === "photo";
        const a = small ? 0 : yaw + (photo ? data.photos[place].bearing*Math.PI/180 : 0), b = small ? 0 : pitch;
        const camera = [Math.cos(a),Math.sin(a),Math.cos(b),Math.sin(b)];
        gl.viewport(0,0,w,h);
        gl.clearColor(.03,.09,.16,small||this.theme===null?0:1); gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
        if (photo || previewFilm) {
            if (photo ? !this.photoReady : film.readyState < 2) return;
            const p = this.video;
            gl.useProgram(p.id); gl.disable(gl.DEPTH_TEST); gl.disableVertexAttribArray(1);
            gl.bindBuffer(gl.ARRAY_BUFFER,this.flat); gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
            gl.bindTexture(gl.TEXTURE_2D,this.tex);
            if (!photo && (this.lastTime !== film.currentTime || this.videoURL !== film.currentSrc)) {
                gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,film);
                this.lastTime = film.currentTime; this.videoURL = film.currentSrc;
            }
            gl.uniform1i(p.movie,0);
            if (previewFilm && littleFilm >= 0) {
                gl.viewport(0,0,w,h);
                gl.uniform1f(p.cinemaEye,-2);
                gl.uniform2f(p.plane,w/h,1);
                gl.drawArrays(gl.TRIANGLES,0,3);
                return;
            }
            if (previewFilm && data.films[movie].stereo) {
                // Fit each anamorphic half to its original 16:9 frame. Leave
                // the film fully visible between the navigation and player.
                const ratio=h/el.clientHeight;
                const top=isSplit ? .15*h : document.querySelector("header").offsetHeight*ratio;
                const bottom=isSplit ? .18*h : h-$("watchControls").getBoundingClientRect().top*ratio;
                const cw=Math.max(1,Math.min(w*.96,(h-top-bottom)*.94*16/9));
                const ch=cw*9/16;
                for(let i=0; i<(isSplit?2:1); i++) {
                    gl.viewport(i*w+(w-cw)/2,(h-top+bottom-ch)/2,cw,ch);
                    gl.uniform1f(p.cinemaEye,i);
                    gl.drawArrays(gl.TRIANGLES,0,3);
                }
                return;
            }
            gl.uniform1f(p.cinemaEye,-1);
            gl.uniform4fv(p.camera,camera);
            gl.uniform2f(p.plane,w/h*.74,.74);
            gl.drawArrays(gl.TRIANGLES,0,3);
            return;
        }
        if (!this.spec) return;
        const s = this.spec, p = this.solid, tall = portrait.matches && !small && !isSplit;
        const compact = tall && el.clientHeight < 740;
        let f = small ? 3.0 : isSplit ? Math.min(1.92,2.1*w/h) :
                  tall ? Math.min(compact ? .82 : 1.29,1.95*w/h) : Math.min(1.97,1.34*w/h);
        const inquiry=!small && mode==="learn";
        const comparison=inquiry && this.modelId.endsWith("_both");
        if(inquiry) {
            // Both trials must share one scale even when their widths differ.
            // MotionCheck verifies these angular bounds for all their poses.
            const halfWidth=comparison ? .68 : .50;
            const room=tall || isSplit ? .94 : .52;
            f=Math.min(f,room*w/h/halfWidth);
        }
        const shiftX = small || isSplit || tall ? 0 : inquiry ? .46 : .365;
        const shiftY = small ? -.05 : isSplit ? -.03 : compact ? .27 : tall ? .31 : .015;
        gl.useProgram(p.id); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.enableVertexAttribArray(1);
        gl.uniform4fv(p.camera,camera); gl.uniform2f(p.offset,shiftX,shiftY);
        gl.uniform3f(p.sunlight,0,0,0);
        if (this.theme===2 || this.theme===6 || this.theme==="story_day") gl.uniform3f(p.haze,.16,.18,.4);
        else if (this.theme===1 || this.theme==="story_reef") gl.uniform3f(p.haze,.13,.71,.75);
        else gl.uniform3f(p.haze,.8,.82,.72);
        const draw = (buffer,n,scale,yRot,xRot,dy,dz,eye,transform=identity,fx=f*h/w,fy=f) => {
            gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
            gl.vertexAttribPointer(0,3,gl.FLOAT,false,24,0); gl.vertexAttribPointer(1,3,gl.FLOAT,false,24,12);
            gl.uniformMatrix4fv(p.part,false,transform);
            gl.uniform4f(p.projection,fx,fy,eye,dz);
            gl.uniform4f(p.model,scale,Math.cos(yRot),Math.sin(yRot),dy);
            gl.uniform2f(p.tilt,Math.cos(xRot),Math.sin(xRot));
            gl.drawArrays(gl.TRIANGLES,0,n);
        };
        for (let i=0;i<(isSplit?2:1);i++) {
            const eye = isSplit ? (i? .032:-.032) : 0;
            gl.viewport(i*w,0,w,h);
            if (!small && this.theme !== null) draw(this.land,this.ground,1,0,0,0,0,eye);
            if (this.selection) {
                gl.uniform2f(p.offset,0,-.05);
                gl.uniform4f(p.camera,1,0,1,0);
                const ratio=el.width/el.clientWidth;
                this.selection.forEach((id,k)=>{
                    const button=$("objects").children[k];
                    if(!button || button.hidden) return;
                    const r=button.getBoundingClientRect();
                    const obj=data.models[id], h=Math.max(1,r.height-58), lens=Math.min(3.1,2.1*r.width/h);
                    gl.viewport(Math.round(r.x*ratio),Math.round(el.height-(r.y+h)*ratio),
                                Math.round(r.width*ratio),Math.round(h*ratio));
                    if (this.cutouts) {
                        const turn = reduced.matches || comfort.motion ? 0 : Math.sin(now*.0006+k)*.3;
                        return this.drawCutouts(lens,r.width/h,0,-.16*lens/4.35,turn,0,0,0,[this.cutouts[k]]);
                    }
                    draw(this.pieces[k],this.partCounts[k],obj.scale,obj.yaw*Math.PI/180,
                         obj.pitch*Math.PI/180,obj.lift-.16,-4.35,0,identity,lens*h/r.width,lens);
                });
                return;
            }
            const sway = small ? 0 : timed() ? turnAngle :
                         s.still || reduced.matches || comfort.motion || paused ? 0 : Math.sin(now*.00038)*.122;
            if (this.cutouts) {
                // A card shows the experiment half-way, when there is something to see.
                const time = this.modelId.startsWith("learn_") ? lessonTime : this.modelId.startsWith("lab_") ? labTime : storyTime;
                // Dragging turns the model itself. It also turns a little by itself, to show that it is solid.
                const own = timed() ? turnAngle : paused&&!split || s.still || reduced.matches || comfort.motion ? 0 : Math.sin(now*.00045)*.24;
                if (small) this.drawCutouts(Math.min(2.4,2.1*w/h),w/h,0,-.04,-.22,0,0,(s.duration||0)*.45);
                else this.drawCutouts(f,w/h,shiftX,shiftY,own-yaw*1.6,Math.max(-.5,Math.min(.9,-pitch)),eye,Math.max(0,time));
                continue;
            }
            const depth=s.depth || 4.35;
            draw(this.object,this.count,s.scale,s.yaw*Math.PI/180+sway,s.pitch*Math.PI/180,
                 small&&!this.track?s.lift-.17:s.lift,-depth,eye);
            if (s.parts) s.parts.forEach((part,k)=>{
                if(this.track) {
                    const time=this.modelId.startsWith("learn_") ? lessonTime :
                               this.modelId.startsWith("w2_") ? studioTime : storyTime;
                    const frame=Math.round((small?0:Math.min(time,s.duration))*s.fps);
                    const index=(frame*s.parts.length+k)*16;
                    const pose=this.track.subarray(index,index+16);
                    if(s.day && k===0) gl.uniform3f(p.sunlight,-pose[0],-pose[4],-pose[8]);
                    draw(this.pieces[k],this.partCounts[k],s.scale,0,s.pitch*Math.PI/180,s.lift,-depth,eye,pose);
                    if(s.day && k===0) gl.uniform3f(p.sunlight,0,0,0);
                    return;
                }
                const i=Math.round(Math.min(1,labTime/s.duration)*(part.poses.length-1));
                draw(this.pieces[k],this.partCounts[k],1,0,0,s.lift,-4.35,eye,part.poses[i]);
            });
        }
    }
}

/** The model alone, without the empty space around it, so that it fills its button. */
function trimmed(canvas) {
    const w = canvas.width, h = canvas.height, flat = document.createElement("canvas");
    flat.width = w; flat.height = h;
    const pen = flat.getContext("2d", {willReadFrequently: true});
    pen.drawImage(canvas, 0, 0);
    const alpha = pen.getImageData(0, 0, w, h).data;
    let l = w, r = 0, t = h, b = 0;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (alpha[(y * w + x) * 4 + 3] > 8) {
        if (x < l) l = x; if (x > r) r = x; if (y < t) t = y; if (y > b) b = y;
    }
    if (r <= l || b <= t) return canvas.toDataURL();
    const cut = document.createElement("canvas");
    cut.width = r - l + 5; cut.height = b - t + 5;
    cut.getContext("2d").drawImage(flat, l - 2, t - 2, cut.width, cut.height, 0, 0, cut.width, cut.height);
    return cut.toDataURL();
}
async function makeThumbnail(id) {
    if (thumbnails.has(id)) return thumbnails.get(id);
    // A model without moving pieces: its painting is the picture.
    const still = typeof HOW !== "undefined" && HOW.scenes[id];
    if (still && !still[5].length) { thumbnails.set(id,"how/"+still[0]+".webp"); return thumbnails.get(id); }
    if (await cards.set(0,id)) {
        cards.draw(0);
        const url = trimmed(cards.el);
        thumbnails.set(id,url);
        return url;
    }
}
let busy = null;
async function fillCards(entries, token) {
    // Ask for all painted pieces at once; the cards themselves are drawn one after the other.
    if (typeof HOW !== "undefined") for (const [,id] of entries) {
        const scene = HOW.scenes[id];
        if (scene && !thumbnails.has(id)) for (const name of [scene[0], ...scene[5].filter(Boolean).map(p=>p[0])]) if (name!=="haze") cutImage(name);
    }
    // The big scene first: wait until it stands there.
    await new Promise(done => setTimeout(done,20));
    await busy;
    for (const [img,id] of entries) {
        if (token !== generation) return;
        await new Promise(done => setTimeout(done));
        const source = await makeThumbnail(id);
        if (source && token === generation) img.src = source;
    }
}

function button(parent,text,handler,primary=false,glyph="") {
    const b = document.createElement("button");
    b.className = primary ? "primary" : "secondary";
    if (glyph) b.innerHTML = icon(glyph);
    b.append(document.createTextNode(text));
    b.onclick = handler;
    parent.append(b);
    return b;
}

function uiText(key, fallback, code=lang) {
    if (data && data.locales && data.locales[code] && data.locales[code].ui && data.locales[code].ui[key]) {
        return data.locales[code].ui[key];
    }
    return fallback;
}

function playSynthTone(freqHz, durationSec=0.35, gainLevel=0.14) {
    try {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return;
        if (!audioCtx) audioCtx = new Ctx();
        const now = audioCtx.currentTime;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freqHz, now);
        const cap = comfort.calmAudio ? gainLevel * 0.5 : gainLevel;
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.exponentialRampToValueAtTime(Math.max(0.002, cap), now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0005, now + durationSec);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + durationSec + 0.02);
    } catch (_) {}
}

function playSunsetHarp() {
    // Calm descending pentatonic harp notes (C5 -> A4 -> G4 -> E4 -> D4 -> C4).
    const notes = [523.25, 440.0, 392.0, 329.63, 293.66, 261.63];
    notes.forEach((hz, idx) => setTimeout(() => playSynthTone(hz, 0.7, 0.11), idx * 240));
}

function applyLanguage() {
    document.documentElement.lang = lang;
    if ($("langQuick")) $("langQuick").value = lang;
    if ($("langSelect")) $("langSelect").value = lang;
    if ($("secondaryLang")) $("secondaryLang").value = secondaryLang;
    if ($("bilingualToggle")) $("bilingualToggle").checked = bilingual;
    const navMap = {
        learn: ["how_it_works", "How it works"],
        little: ["ages_4_7", "Ages 4–7"],
        worlds: ["all_worlds", "Worlds"],
        stories: ["stories_3d", "Stories"],
        lab: ["experiments", "Lab"],
        guide: ["field_guide", "Field guide"],
        films: ["films_3d", "Films"],
    };
    for (const [navKey, [uiKey, fallback]] of Object.entries(navMap)) {
        const btn = document.querySelector(`[data-nav="${navKey}"]`);
        if (!btn) continue;
        const full = btn.querySelector(".fullLabel");
        const label = lang === "en" ? fallback : uiText(uiKey, fallback);
        if (full) full.textContent = label;
        else btn.textContent = label;
    }
    if ($("sunsetEyebrow")) $("sunsetEyebrow").textContent = uiText("sunset_heading", "Golden sunset").toUpperCase();
    if ($("sunsetCueText")) $("sunsetCueText").textContent = uiText("sunset_cue",
        "Sunset is here. Let's take a cozy break and look at the farthest window in your room.");
}

function applyComfort() {
    Play.calm(comfort.motion || reduced.matches);
    document.body.classList.toggle("comfort-spaced", comfort.spaced);
    document.body.classList.toggle("comfort-contrast", comfort.contrast);
    document.body.classList.toggle("comfort-calm", comfort.motion);
    voice.volume = comfort.calmAudio ? 0.5 : 1.0;
    voice.playbackRate = comfort.calmAudio ? 0.88 : 1.0;
    if ($("comfortSpaced")) $("comfortSpaced").checked = comfort.spaced;
    if ($("comfortContrast")) $("comfortContrast").checked = comfort.contrast;
    if ($("comfortMotion")) $("comfortMotion").checked = comfort.motion;
    if ($("comfortCalm")) $("comfortCalm").checked = comfort.calmAudio;
    if ($("comfortDwell")) $("comfortDwell").value = comfort.dwellSec.toFixed(2);
    if ($("comfortDwellValue")) $("comfortDwellValue").textContent = comfort.dwellSec.toFixed(2) + " s";
    const active = comfort.spaced || comfort.contrast || comfort.motion || comfort.calmAudio
        || Math.abs(comfort.dwellSec - 1.15) > 0.01 || sunsetPreview || lang !== "en" || bilingual;
    if ($("atelier")) $("atelier").setAttribute("aria-pressed", String(active));
}

function initFireflies() {
    const host = $("fireflies");
    if (!host || host.children.length) return;
    for (let i = 0; i < 18; i++) {
        const dot = document.createElement("span");
        dot.className = "firefly";
        dot.style.left = ((i * 37 + 11) % 94 + 3) + "%";
        dot.style.top = ((i * 53 + 17) % 74 + 12) + "%";
        dot.style.animationDelay = ((i % 7) * 0.7) + "s";
        host.append(dot);
    }
}

function applySunset() {
    initFireflies();
    const overlay = $("sunsetOverlay");
    const visible = sunsetPreview && sunsetProgress > 0;
    if (overlay) {
        overlay.hidden = !visible;
        overlay.style.setProperty("--sunset", sunsetProgress.toFixed(3));
    }
    if ($("sunsetBanner")) $("sunsetBanner").hidden = !(visible && sunsetProgress >= 0.15);
    if ($("sunsetActive")) $("sunsetActive").checked = sunsetPreview;
    if ($("sunsetProgress")) $("sunsetProgress").value = String(Math.round(sunsetProgress * 100));
    if ($("sunsetProgressValue")) $("sunsetProgressValue").textContent = Math.round(sunsetProgress * 100) + "%";
    applyComfort();
}

function narrate(id) {
    selectedVoice = id;
    voice.pause();
    if (!spoken || !id || !data.hasVoice || document.hidden || split || paused) return;
    const prefix = (lang !== "en" && data.voicePacks && data.voicePacks[lang]) ? "voice-" + lang : "voice";
    voice.src = prefix + "/" + id + ".ogg";
    voice.volume = comfort.calmAudio ? 0.5 : 1.0;
    voice.playbackRate = comfort.calmAudio ? 0.88 : 1.0;
    voice.play().catch(e => {
        // Browsers wait for a first tap before they let a page speak.
        if (e.name === "NotAllowedError") waiting = id;
        else if (e.name !== "AbortError") report("Narration is unavailable. You can still read every lesson.");
    });
}

function mediaState(state) {
    const movieData = littleFilm >= 0 ? data.little.films[littleFilm] : data.films[movie];
    if (!state) {
        film.pause();
        playing = false;
        return;
    }
    const url = littleFilm >= 0 ? movieData.video
        : (movieData.stereo?"stereo/":"films/")+movieData.id+".mp4";
    if (film.getAttribute("src") !== url) {
        film.src = url;
        film.preload = "auto";
        film.load();
    }
    film.currentTime=0;
    playFilm();
}

function playFilm() {
    playing=true;
    film.play().catch(e=>{
        if (e.name !== "AbortError" && mode==="watch") {
            playing=false;
            watchControls();
            report("Press Play to start the film.");
        }
    });
}

function timecode(t) {
    return Math.floor((t||0)/60)+":"+two(Math.floor((t||0)%60));
}
function watchControls() {
    const row = $("watchControls");
    row.replaceChildren();
    button(row,littleFilm>=0?"All films":lessonTrip?"Lesson":"Films",
        littleFilm>=0?()=>{littleFilm=-1;go("littleFilms");}:lessonTrip?returnToLesson:()=>go("films"),false,"back");
    button(row,playing?"Pause":"Play",()=>{
        if (film.paused) { report(""); playFilm(); }
        else { film.pause(); playing=false; }
        watchControls();
    },true,playing?"pause":"play");
    const duration=document.createElement("span");
    duration.id="duration";
    duration.textContent = timecode(film.currentTime)+" / "+timecode(film.duration);
    row.append(duration);
}

function showText(kicker,title,text,audio,echoKey=null) {
    $("kicker").textContent=kicker;
    $("name").textContent=title;
    $("name").className=title.length>18?"small":title.length>9?"long":"";
    $("description").textContent=text;
    $("description").hidden=!text;
    const echoEl = $("bilingualLine");
    if (echoEl) {
        let echo = "";
        if (bilingual && secondaryLang !== lang) {
            const label = echoKey ? uiText(echoKey, title, secondaryLang) : title;
            const secName = (data && data.locales && data.locales[secondaryLang]) ? data.locales[secondaryLang].name : secondaryLang.toUpperCase();
            echo = secName + " · " + label;
        }
        echoEl.textContent = echo;
        echoEl.hidden = !echo;
    }
    narrate(audio);
}

function shelf(label,entries,selected,change,wide=false) {
    $("shelfLabel").textContent=label;
    const strip=$("choices");
    strip.replaceChildren();
    const images = [];
    entries.forEach((entry,i)=>{
        const b = document.createElement("button");
        b.className="choice"+(wide?" wide":"");
        b.style.setProperty("--card",palette[entry.theme]);
        b.setAttribute("aria-current",String(i===selected));
        b.onclick=()=>change(i);
        if(entry.art) {
            const pic=document.createElement("img");
            pic.alt="";
            pic.draggable=false;
            pic.src=entry.art;
            b.classList.add(entry.art.startsWith("icons/") ? "iconCard" : "artCard");
            b.append(pic);
        } else if(entry.id) {
            const pic=document.createElement("img");
            pic.alt="";
            pic.draggable=false;
            b.append(pic);
            if(typeof HOW!=="undefined" && HOW.scenes[entry.id]) b.classList.add("lessonCard");
            images.push([pic,entry.id]);
        } else if(entry.number !== undefined) {
            const big=document.createElement("span");
            big.className="number";
            big.textContent=entry.number;
            b.append(big);
        }
        if(entry.id || entry.number === undefined) {
            const label=document.createElement("span");
            label.textContent=entry.title;
            b.append(label);
        }
        strip.append(b);
    });
    const active=strip.children[selected];
    if(active) {
        const left=active.offsetLeft, right=left+active.offsetWidth;
        if(left < strip.scrollLeft || right > strip.scrollLeft+strip.clientWidth)
            strip.scrollLeft = left-(strip.clientWidth-active.offsetWidth)/2;
    }
    fillCards(images,generation).catch(e=>report(e.message));
    $("prev").onclick=()=>change(wrap(selected-1,entries.length));
    $("next").onclick=()=>change(wrap(selected+1,entries.length));
}

function go(next, keepView=false) {
    if(split) showPair(false);
    // Keep an outing only while its original destination is open. An ordinary
    // navigation action must never carry a stale lesson clue to another place.
    if(lessonTrip && !continuesTrip(next)) lessonTrip=null;
    mode=next;
    if(next!=="learn") together=false;
    turning=false; turnAngle=0;
    if (!keepView) faceFront();
    paused=false;
    remaining=14;
    drawPage();
}
function resetTimer() {
    remaining=14;
    $("clock").firstElementChild.style.transform="scaleX(1)";
}
function togglePause() {
    if (!timed()) return;
    paused=!paused;
    if (paused) { turning=false; $("turn").textContent="Turn"; }
    if (paused) voice.pause();
    else if (spoken && selectedVoice && !voice.ended) voice.play().catch(()=>{});
    const b=$("toggle");
    b.innerHTML=icon(paused?"play":"pause")+(paused?"Play":"Pause");
}
function startQuiz(mixed) {
    stop=0; correct=0; lastChoice=null;
    const length=mixed ? data.mixed.length : currentWorld().stops.length;
    quizOrder=Array.from({length},()=>Math.random()>.5);
    go(mixed ? "mixed" : "quiz");
}
function startDiscovery() {
    stop=0; correct=0; lastChoice=null;
    choiceSlots=currentWorld().stops.map(()=>Math.floor(Math.random()*3));
    go("find");
}
function openLab(index, variant=-1) {
    stop=index;
    labChoice=variant;
    labTime=0;
    go("lab");
}
function finish(from) { completed=from; go("end"); }
function advance() {
    if (mode==="page") {
        if(detail+1<currentPage().details.length) detail++;
        else if(page+1<data.chapters[chapter].pages.length) { page++;detail=0; }
        else { finish("page");return; }
        go("page");
    } else if (mode==="tour") {
        if (stop+1===currentWorld().stops.length) { finish("tour");return; }
        stop++; go("tour");
    } else if (mode==="reply" || mode==="mixedReply") {
        const mixed=mode==="mixedReply";
        if (stop+1===quizOrder.length) { finish(mixed?"mixed":"quiz");return; }
        stop++; go(mixed?"mixed":"quiz");
    }
}
function openStudio(group, index=0) {
    studioGroup = STUDIO_GROUPS.includes(group) ? group : "sound";
    studioIndex = Math.max(0, index);
    studioVariant = 0;
    studioCase = false;
    studioTime = 0;
    shadowBeat = 0;
    shadowAsk = false;
    go("studios");
}

function selectTab(tab) {
    if (!data) return;
    stop=page=detail=0;
    littleStoryReturn=false;
    littleFilm=-1;
    if (tab==="play") return go("play");
    if (tab==="learn") return openLesson(lesson);
    if (tab==="studios") return openStudio(studioGroup, studioIndex);
    if (tab==="lab") return openLab(0);
    if (tab==="films" && !data.hasFilms) return go("places");
    go(tab);
}

function openLesson(index) {
    lessonTrip=null;
    lesson=wrap(index,data.lessons.length);
    variant=seen=lessonTime=0;
    together=false; lessonSpeed=1;
    guess=application=-1;
    phase="predict";
    go("learn");
}

function stepLesson(next, keepTogether=false) {
    if(!keepTogether) together=false;
    if (next==="why") variant=data.lessons[lesson].right;
    if (next==="apply" || next==="answer") lessonTime=0;
    phase=next;
    if (next==="notice" || next==="why" || next==="result") lessonTime=data.models[lessonModel()].duration;
    go("learn",true);
}

function lessonModel() {
    const example=phase==="apply" || phase==="answer" || phase==="notice";
    return data.lessons[lesson].id+"_"+(example?"case":together?"both":variant);
}

function runTest(setting) {
    if (phase==="predict") guess=setting;
    variant=setting;
    lessonTime=0;
    stepLesson("watch");
}

function runTogether() {
    if(seen!==3 || !data.lessons[lesson].together) return;
    together=true;
    lessonTime=0;
    faceFront();
    stepLesson("watch",true);
}

function lessonDuration() { return data.models[lessonModel()].duration; }
function lessonClock() {
    const duration=lessonDuration();
    $("clock").firstElementChild.style.transform="scaleX("+lessonTime/duration+")";
    $("lessonTime").textContent=lessonTime.toFixed(2)+" / "+duration.toFixed(0)+"s";
    $("clock").setAttribute("aria-valuenow",lessonTime.toFixed(2));
}
function finishTest() {
    if(together) { stepLesson("discuss",true); return; }
    const previous=seen;
    seen|=1<<variant;
    stepLesson(previous!==3 && seen===3 ? "discuss" : "result");
}
function stepTest() {
    if(mode!=="learn" || phase!=="watch" || !data.lessons[lesson].together) return;
    if(!paused) toggleStory();
    lessonTime=Math.min(lessonDuration(),lessonTime+.25);
    lessonClock();
    if(lessonTime>=lessonDuration()) finishTest();
}

function lessonFromHash() {
    const hash=location.hash.slice(1).toLowerCase();
    if(hash==="motion") return data.lessons.findIndex(q=>q.id==="learn_bounce");
    if(hash.startsWith("learn_")) return data.lessons.findIndex(q=>q.id.toLowerCase()===hash);
    return -1;
}

// Links from the website can open any part of the app: #play, #exhibits-4, #build, #little, #films ...
function openHash() {
    const [name, number] = location.hash.slice(1).toLowerCase().split("-");
    const place = {play:"park", exhibits:"wonder", build:"yard"}[name];
    if (place) { Play.open(place, number === undefined ? undefined : Math.max(0, Math.min(5, number|0))); go("play"); return true; }
    if (name && document.querySelector(`[data-nav="${CSS.escape(name)}"]`)) { selectTab(name); return true; }
    if (name === "places" && data.hasPhotos) { go("places"); return true; }
    return false;
}

function availableTrip(q) {
    const trip=q.trip;
    if(!trip || !trip.id || !trip.label) return null;
    let index=-1;
    if(trip.kind==="photo" && data.hasPhotos)
        index=data.photos.findIndex(p=>p.id===trip.id);
    else if(trip.kind==="story")
        index=data.stories.findIndex(s=>s.id==="story_"+trip.id && data.models[s.id]);
    else if(trip.kind==="film" && data.hasFilms)
        index=data.films.findIndex(f=>f.id===trip.id);
    return index<0?null:{...trip,index,lessonId:q.id};
}

function continuesTrip(next) {
    if(!lessonTrip) return false;
    if(lessonTrip.kind==="photo")
        return next==="photo" && data.photos[place] && data.photos[place].id===lessonTrip.id;
    if(lessonTrip.kind==="story")
        return ["story","storyAsk","storyAnswer"].includes(next) && data.stories[story].id==="story_"+lessonTrip.id;
    if(lessonTrip.kind==="film")
        return ["watch","filmEnd"].includes(next) && data.films[movie].id===lessonTrip.id;
    return false;
}

function openLessonTrip(trip) {
    lessonTrip=trip;
    if(trip.kind==="photo") visit(trip.index);
    else if(trip.kind==="story") { story=trip.index; startStory(); }
    else if(trip.kind==="film") { movie=trip.index; go("watch"); }
}

function returnToLesson() {
    lessonTrip=null;
    // Media visits never change the learner's completed tests, prediction or
    // application answer. Reset the camera, not the investigation.
    phase="notice";
    lessonTime=data.models[lessonModel()].duration;
    go("learn");
}

function describeLesson(act) {
    const q=data.lessons[lesson], other=1-variant, tested=seen===3;
    const group=$("lessonGroups");
    const topics=[...new Set(data.lessons.map(l=>l.group))];
    group.replaceChildren();
    topics.forEach(name=>{
        const b=button(group,name,()=>openLesson(data.lessons.findIndex(l=>l.group===name)));
        addPicture(b, GROUP_ICONS[name]);
        b.setAttribute("aria-pressed",String(name===q.group));
    });
    const entries=data.lessons.filter(l=>l.group===q.group);
    const first=data.lessons.indexOf(entries[0]);
    shelf(q.group,entries.map(l=>({id:l.id+"_"+l.right,title:l.title,theme:l.theme})),
          lesson-first,i=>openLesson(first+i),true);
    $("prev").onclick=()=>openLesson(lesson-1);
    $("next").onclick=()=>openLesson(lesson+1);
    function choose(options,action) {
        $("actions").classList.add("answers");
        options.forEach((text,i)=>act(text,()=>action(i)));
    }
    if (phase==="predict") {
        showText(q.group+"   /   Predict",q.title,q.prediction,q.id+"-question");
        choose(q.options,runTest);
    } else if (phase==="watch" || phase==="result" || phase==="discuss") {
        const reflect=phase==="discuss";
        const watching=phase==="watch";
        const id=q.id+(watching?"_watch-clue":reflect?"_talk-question":"_"+variant+"-fact");
        const label=together?"Side by side":tested?"Compare results":seen && !(seen & (1<<variant))?"Test 2 of 2":"Test 1 of 2";
        const line=label+"   /   "+q.title;
        showText(line,together?(watching?"Watch both":"What changed?"):q.options[variant],watching?q.watch:reflect?q.discuss:q.observations[variant],id);
        if (watching) {
            $("clock").hidden=false;
            $("lessonTime").hidden=!q.together;
            $("clock").setAttribute("role","progressbar");
            $("clock").setAttribute("aria-label","Test progress in seconds");
            $("clock").setAttribute("aria-valuemax",lessonDuration());
            lessonClock();
            if(q.together) {
                $("actions").classList.add("physicsActions");
                const speed=act(lessonSpeed===1?"Half speed":"Normal speed",()=>{
                    lessonSpeed=lessonSpeed===1 ? .5 : 1;
                    speed.textContent=lessonSpeed===1?"Half speed":"Normal speed";
                    speed.setAttribute("aria-pressed",String(lessonSpeed===.5));
                    speed.title=lessonSpeed===1?"Switch to half speed":"Half speed active. Switch to normal speed";
                });
                speed.setAttribute("aria-pressed",String(lessonSpeed===.5));
                speed.title=lessonSpeed===1?"Switch to half speed":"Half speed active. Switch to normal speed";
            }
            // Keep the same left-to-right controls as the headset so an
            // adult looking at the preview can direct a learner by position.
            act(paused?"Play":"Pause",toggleStory,true,paused?"play":"pause").id="toggle";
            if(q.together) act("Step +0.25s",stepTest);
            else act("Replay",()=>runTest(variant),false,"replay");
        } else if (tested) {
            act("Why?",()=>stepLesson("why"),true,"arrow");
            if(q.together) {
                $("actions").classList.add("physicsActions");
                act(together?"Replay both":"Run both",runTogether,false,"replay");
            } else act("Replay",()=>runTest(variant),false,"replay");
            act("See "+q.options[other],()=>{ variant=other; stepLesson("result"); });
        } else {
            act("Try "+q.options[other],()=>runTest(other),true,"arrow");
            act("Replay",()=>runTest(variant),false,"replay");
        }
    } else if (phase==="why") {
        showText(guess===q.right?"Your prediction fits":"You predicted "+q.options[guess],
            q.options[q.right],q.why,q.id+"-answer");
        act("Try a new case",()=>stepLesson("apply"),true,"arrow");
        act("Compare again",()=>stepLesson("result"),false,"back");
    } else if (phase==="apply") {
        showText("Use what you saw",q.title,q.transfer,q.id+"_apply-question");
        choose(q.answers,i=>{ application=i; stepLesson("answer"); });
    } else if (phase==="answer") {
        showText(application===q.correctAnswer?"You worked it out":"Look at the evidence",
            q.answers[q.correctAnswer],q.explanation,q.id+"_apply-answer");
        act("In real life",()=>stepLesson("notice"),true,"find");
        act("Try again",()=>stepLesson("apply"),false,"replay");
        act("Replay",()=>stepLesson("answer"),false,"replay");
    } else {
        showText("Notice it in real life",q.title,q.notice,q.id+"-clue");
        act("Next lesson",()=>openLesson(lesson+1),true,"arrow");
        act("Start over",()=>openLesson(lesson),false,"replay");
        const trip=availableTrip(q);
        if(trip) {
            $("actions").classList.add("tripActions");
            act(trip.label,()=>openLessonTrip(trip),false,"find");
        }
    }
}

function visit(index) {
    place=wrap(index,data.photos.length);
    revealed=false;
    go("photo");
}
function hideNotes(hide) {
    document.body.classList.toggle("clearView",hide);
    $("showNotes").hidden=!hide;
    if(hide) $("showNotes").focus({preventScroll:true});
}
function describePlace() {
    const p=data.photos[place];
    if(lessonTrip && lessonTrip.clue && lessonTrip.answer) {
        showText(revealed?p.credit:"Look around",p.title,revealed?lessonTrip.answer:lessonTrip.clue,
                 lessonTrip.lessonId+"_trip-"+(revealed?"answer":"clue"));
        return;
    }
    showText(revealed?p.credit:"Look around   /   "+fraction(place,data.photos.length),
             p.title,revealed?p.fact:p.hint,p.id+(revealed?"-answer":"-intro"));
}
function startStory() {
    storyTime=beat=0;
    lastChoice=null;
    go("story");
}
function describeBeat() {
    const s=data.stories[story];
    showText("3D story   /   "+fraction(beat,s.lines.length),s.title,s.lines[beat],s.id+"_"+beat+"-fact");
    $("name").className="small";
}
function seekStory(index) {
    const s=data.stories[story];
    beat=Math.max(0,index);
    storyTime=beat*s.beatSeconds;
    if(beat>=s.lines.length) return go("storyAsk");
    paused=false;
    $("toggle").innerHTML=icon("pause")+"Pause";
    describeBeat();
}
function toggleStory() {
    paused=!paused;
    if(paused) {
        voice.pause();
        hideNotes(false);
    } else if(spoken && selectedVoice && !voice.ended) {
        voice.play().catch(()=>{});
    }
    $("toggle").innerHTML=icon(paused?"play":"pause")+(paused?"Play":"Pause");
}

function artFor(m) {
    if (m === "little") return "little_home";
    if (m === "littleTasks") return "age" + (littleAge + 4);
    if (m === "littleTask")
        return littlePhase === "done" ? "celebrate" : "age" + (littleAge + 4);
    if (m === "littleMake") return "make_gallery";
    if (m === "littleFilms") return "watch";
    if (["stories", "story", "storyAsk", "storyAnswer"].includes(m)) {
        const s = data.stories[story];
        return s ? storyArt(s.id) : null;
    }
    if (m === "littleFilmEnd") return littleFilm >= 0 ? "watch" : null;
    if (["worlds", "tour", "quiz", "reply", "find", "found"].includes(m))
        return "world_" + currentWorld().id;
    if (m === "lab") return "world_science_lab";
    if (m === "learn") {
        const q = data.lessons[lesson];
        return q ? MATERIAL_ART[q.id] || q.id : null;
    }
    if (m === "studios") return studioGroup === "making2" ? "make_" + data.wave2.making2[studioIndex].id : "studio_" + studioGroup;
    if (m === "films") return "cinema";
    if (m === "places") return "trips_360";
    if (m === "mixed" || m === "mixedReply") {
        const s = data.mixed[stop];
        return s ? worldArtName(s.theme) : null;
    }
    if (m === "guide") {
        const c = data.chapters[chapter];
        return c ? chapterArt(c) : null;
    }
    if (m === "page") {
        const c = data.chapters[chapter], e = currentPage();
        return CHAPTER_ART[c.title] || (e ? worldArtName(e.theme) : null);
    }
    if (m === "end") {
        if (completed === "mixed") {
            const s = data.mixed[Math.min(stop, data.mixed.length - 1)];
            return s ? worldArtName(s.theme) : null;
        }
        if (completed === "page") {
            const e = currentPage();
            return e ? worldArtName(e.theme) : null;
        }
        return "world_" + currentWorld().id;
    }
    return null;
}
const littleTaskList = age => data.little.tasks.filter(t => t.age === age);
const MATERIAL_ART = { learn_heat: "materials_heat", learn_buoyancy: "materials_float",
                       learn_magnet: "materials_magnet", learn_sieve: "materials_sieve" };
function storyArt(id) {
    return ["story_reef", "story_bee", "story_day"].includes(id) ? id : "make_" + id.replace(/^story_/, "");
}
function worldArtName(theme) {
    const w = data.worlds[theme];
    return w ? "world_" + w.id : null;
}
const LAB_ICONS = ["gravity", "orbit", "friction", "triangle", "lever"];
const CHAPTER_ART = { Oceans: "guide_oceans", Forests: "guide_forests", Deserts: "guide_deserts", Landmarks: "guide_landmarks" };
function chapterArt(c) { return CHAPTER_ART[c.title] || worldArtName(c.pages[0].theme); }
const GROUP_ICONS = { sound: "sound_string", optics: "optics_prism", making2: "making2_clay", botanist: "botanist_sunflower",
    shadow: "shadow_north_wind", loom: "loom_beads", fossil: "fossil_cretaceous", microscope: "micro_paramecium", atlas: "tab_worlds",
    Earth: "how_6", Life: "how_0", Machines: "how_12", Town: "tab_town", Space: "lab_orbit", Materials: "how_15", Motion: "how_13" };
function addPicture(b, name) {
    if (!name) return;
    const pic = document.createElement("img");
    pic.alt = ""; pic.draggable = false; pic.src = iconUrl(name);
    b.prepend(pic);
}
function iconUrl(id) { return "icons/" + id + ".webp"; }
function artUrl(id) { return id ? "art/" + id + ".jpg" : undefined; }
function visibleLittleOptions(task) {
    const out = [];
    for (let i = 0; i < task.labels.length; i++) if (i !== littleRemoved) out.push(i);
    return out;
}
function openLittleTask(age, index) {
    littleAge = age; littleTask = index;
    const task = littleTaskList(age)[index];
    littlePhase = task.memory ? "look" : (littleAgency === 0 ? "hint" : "ask");
    littleRemoved = -1; littleHinted = false; littleTries = 0; littleTime = 0;
    littleAsked = performance.now();
    go("littleTask");
}
function littleAnswer(option) {
    const task = littleTaskList(littleAge)[littleTask];
    if (littlePhase !== "ask") return;
    if (option === task.correct) {
        littlePhase = "done";
        if (littleTries === 0 && !littleHinted) {
            littleStreak++;
            if (littleStreak >= 2 && littleAgency < 2) { littleAgency++; littleStreak = 0; }
        } else littleStreak = 0;
    } else {
        littleTries++;
        littleStreak = 0;
        const fast = !littleHinted && (performance.now() - littleAsked) / 1000 < 1.6;
        if (fast || littleTries >= 2) littleAgency = Math.max(0, littleAgency - 1);
        littleHinted = true;
        littlePhase = "hint";
    }
    drawPage();
}
function littleShowMe() {
    if (littlePhase !== "ask" || littleAgency === 2 || littleHinted) return;
    littleAgency = Math.max(0, littleAgency - 1);
    littleStreak = 0; littleHinted = true; littlePhase = "hint";
    drawPage();
}
function littleTryAgain() {
    const task = littleTaskList(littleAge)[littleTask];
    if (task.labels.length > 2 && littleRemoved < 0) {
        for (let i = 0; i < task.labels.length; i++) if (i !== task.correct) { littleRemoved = i; break; }
    }
    littlePhase = "ask"; littleAsked = performance.now();
    drawPage();
}

/** Slide a row of buttons so that the chosen one can be seen. */
function reveal(row, chosen) {
    if (row && chosen && (chosen.offsetLeft < row.scrollLeft || chosen.offsetLeft + chosen.offsetWidth > row.scrollLeft + row.clientWidth))
        row.scrollLeft = chosen.offsetLeft - (row.clientWidth - chosen.offsetWidth) / 2;
}
const revealTab = () => reveal(document.querySelector("nav"), document.querySelector("nav [aria-current=true]"));

function drawPage() {
    const toys = mode === "play";
    Play.show(toys);
    if (toys) {
        generation++; cancelDwell(); report(""); hideNotes(false);
        if (!film.paused) film.pause();
        document.body.classList.remove("artBackdrop","finding","experiment","inquiry","studio","runTogether","storyPlay","task","photo","watching","cinema","lessonTrip");
        for (const id of ["story","shelf","viewTools","objects","watchControls","conditionLabels","stereo"]) $(id).hidden = true;
        for (const b of document.querySelectorAll("[data-nav]")) b.setAttribute("aria-current",String(b.dataset.nav==="play"));
        revealTab();
        return;
    }
    generation++;
    const token=generation;
    cancelDwell(); report("");
    const w=currentWorld(), c=data.chapters[chapter],
          video=littleFilm>=0?data.little.films[littleFilm]:data.films[movie];
    const artName=artFor(mode);
    document.body.classList.toggle("artBackdrop",!!artName);
    $("art").style.backgroundImage=artName?'url("art/'+artName+'.jpg")':"none";
    const actions=$("actions"), shelfEl=$("shelf"), objects=$("objects"), studioPanel=$("studioPanel");
    actions.replaceChildren();
    objects.replaceChildren();
    if (studioPanel) { studioPanel.replaceChildren(); studioPanel.hidden = true; }
    objects.hidden=mode!=="find";
    document.body.classList.toggle("finding",mode==="find");
    document.body.classList.toggle("experiment",mode==="lab");
    document.body.classList.toggle("inquiry",mode==="learn");
    document.body.classList.toggle("studio",mode==="studios");
    const sideBySide=mode==="learn" && together;
    document.body.classList.toggle("runTogether",sideBySide);
    $("conditionLabels").hidden=!sideBySide;
    if(sideBySide) {
        const settings=phase==="watch" ? data.lessons[lesson].options : data.lessons[lesson].readings;
        $("leftSetting").textContent=settings[0];
        $("rightSetting").textContent=settings[1];
    }
    $("lessonGroups").hidden=mode!=="learn" && mode!=="studios";
    $("shelfLabel").hidden=mode==="learn" || mode==="studios";
    document.querySelector(".stepper").style.visibility="";
    document.body.classList.toggle("storyPlay",mode==="story");
    document.body.classList.toggle("task",["quiz","mixed","reply","mixedReply","found","filmEnd","end",
                                          "story","storyAsk","storyAnswer"].includes(mode));
    actions.classList.remove("answers","tripActions","physicsActions");
    document.body.classList.toggle("lessonTrip",!!lessonTrip);
    const act=(...args)=>button(actions,...args);
    let nav=mode==="end"?completed:mode;
    if (nav==="studios") nav="studios";
    else if (["little","littleTasks","littleTask","littleMake","littleFilms","littleFilmEnd"].includes(nav)
            || (littleFilm>=0 && (mode==="watch" || mode==="littleFilmEnd"))) nav="little";
    else nav=nav==="learn"?"learn":["stories","story","storyAsk","storyAnswer"].includes(nav)?"stories":
        ["guide","page","mixed","mixedReply"].includes(nav)?"guide":
        ["films","watch","filmEnd","places","photo"].includes(nav)?"films":nav==="lab"?"lab":"worlds";
    for (const b of document.querySelectorAll("[data-nav]")) b.setAttribute("aria-current",String(b.dataset.nav===nav));
    revealTab();
    const watching=mode==="watch";
    const cinema=watching && video.stereo;
    hideNotes(false);
    document.body.classList.toggle("photo",mode==="photo");
    if(mode!=="photo") renderer.panorama=null;
    document.body.classList.toggle("watching",watching);
    document.body.classList.toggle("cinema",cinema);
    $("story").hidden=watching;
    $("watchControls").hidden=!watching;
    $("clock").hidden=!timed();
    $("lessonTime").hidden=true;
    $("clock").removeAttribute("role");
    $("clock").removeAttribute("aria-label");
    $("clock").removeAttribute("aria-valuenow");
    $("clock").removeAttribute("aria-valuemax");
    $("stereo").hidden=(watching && !cinema) || mode==="photo" || mode==="find";
    $("viewTools").hidden=mode==="find" || cinema || sideBySide;
    $("turn").hidden=!timed();
    $("turn").textContent=turning?"Hold":"Turn";
    shelfEl.hidden=false;
    let theme=world, id=w.hero, objects3d=null;
    const worldEntry=(s,i)=>({title:s.title,art:"art/world_"+s.id+".jpg",theme:i});
    const stops=w.stops.map(s=>({title:s.title,id:s.id,theme:world}));
    switch(mode) {
        case "learn":
            theme=id=lessonModel();
            describeLesson(act);
            break;
        case "studios": {
            const pick = describeStudio(act, studioPanel);
            theme = pick.theme;
            id = pick.id;
            break;
        }
        case "worlds":
            showText("Field trip  "+fraction(world,data.worlds.length),w.title,descriptions[world],w.id+"-intro");
            act("Start tour",()=>{stop=0;go("tour")},true,"play");
            act("Find it",startDiscovery,false,"find");
            act("Quiz",()=>startQuiz(false),false,"quiz");
            shelf("Choose a world",data.worlds.map(worldEntry),world,i=>{ world=i;go("worlds"); });
            break;
        case "stories": case "story": case "storyAsk": case "storyAnswer": {
            const s=data.stories[story];
            theme=id=s.id;
            shelfEl.hidden=mode!=="stories";
            if(mode==="stories") {
                storyTime=0;
                showText("3D story   /   40 seconds",s.title,s.intro,s.id+"-intro");
                act("Play story",startStory,true,"play");
                shelf("Choose a 3D story",data.stories.map(s=>({title:s.title,id:s.id,theme:s.theme,art:"art/"+storyArt(s.id)+".jpg"})),
                      story,i=>{story=i;go("stories")},true);
            } else if(mode==="story") {
                describeBeat();
                $("clock").hidden=false;
                $("clock").firstElementChild.style.transform="scaleX(0)";
                act("Back",()=>seekStory(beat-1),false,"left");
                act("Pause",toggleStory,true,"pause").id="toggle";
                if(littleStoryReturn) act("Making",()=>{littleStoryReturn=false;go("littleMake");},false,"back");
                else if(lessonTrip) act("Lesson",returnToLesson,false,"back");
                else act("Hide",()=>hideNotes(true));
                act("Next",()=>seekStory(beat+1),false,"right");
            } else if(mode==="storyAsk") {
                showText("Think back   /   "+s.title,s.question,"",s.id+"-question");
                $("name").className="small";
                actions.classList.add("answers");
                s.options.forEach((value,i)=>act(value,()=>{lastChoice=i;go("storyAnswer",true)}));
                if(littleStoryReturn) act("Making",()=>{littleStoryReturn=false;go("littleMake");},false,"back");
                else if(lessonTrip) act("Lesson",returnToLesson,false,"back");
            } else {
                showText(lastChoice===s.right?"You got it!":"Now you know",s.title,s.answer,s.id+"-answer");
                act("Replay",startStory,false,"replay");
                if(littleStoryReturn) act("More making",()=>{littleStoryReturn=false;go("littleMake");},true,"arrow");
                else if(lessonTrip) act("Lesson",returnToLesson,true,"back");
                else act("More stories",()=>{story=wrap(story+1,data.stories.length);go("stories")},true,"arrow");
            }
            break;
        }
        case "find": {
            const s=w.stops[stop], right=choiceSlots[stop];
            shelfEl.hidden=true;
            theme="gallery";
            showText("Find it   /   "+w.title+"   /   "+fraction(stop,w.stops.length),s.clue,"",s.id+"-clue");
            objects3d=[];
            for(let i=0;i<3;i++) {
                const item=w.stops[(stop+wrap(i-right,3)*2)%w.stops.length];
                objects3d.push(item.id);
                const button=document.createElement("button"), letter=document.createElement("span");
                letter.textContent=String.fromCharCode(65+i);
                button.setAttribute("aria-label","Object "+letter.textContent);
                button.append(letter);
                button.onclick=()=>{
                    if(i===right) correct++;
                    lastChoice=i;
                    go("found");
                };
                objects.append(button);
            }
            break;
        }
        case "found": {
            const s=w.stops[stop]; id=s.id;
            shelfEl.hidden=true;
            showText(lastChoice===choiceSlots[stop]?"You found it!":"Look for this one",s.title,s.fact,s.id+"-fact");
            act(stop+1===w.stops.length?"See results":"Next clue",()=>{
                if(++stop===w.stops.length) finish("find");
                else go("find");
            },true,"arrow");
            break;
        }
        case "lab": {
            const lab=data.labs[stop], start=labChoice<0;
            const item=lab.variants[start?0:labChoice], lessons=data.worlds[7].stops;
            theme=7; id=item.id;
            showText("Experiment   /   "+fraction(stop,data.labs.length),lessons[stop].title,
                     start ? lab.prompt : item.detail,start?"lab_"+stop+"_prompt":item.id);
            lab.variants.forEach((v,i)=>act(v.label,()=>openLab(stop,i),i===labChoice,start?"play":"replay"));
            if (!start) {
                $("clock").hidden=false;
                $("clock").firstElementChild.style.transform="scaleX(0)";
                const b=act("Pause",()=>{
                    paused=!paused;
                    if (paused) voice.pause();
                    else if (spoken && !voice.ended) voice.play().catch(()=>{});
                    b.innerHTML=icon(paused?"play":"pause")+(paused?"Play":"Pause");
                },false,"pause");
                b.id="toggle";
            }
            shelf("Choose an experiment",lessons.map((s,i)=>({title:s.title,art:iconUrl("lab_"+LAB_ICONS[i]),theme:7})),stop,i=>openLab(i),true);
            break;
        }
        case "tour": {
            const s=w.stops[stop]; id=s.id;
            showText(w.title+"   /   "+fraction(stop,w.stops.length),s.title,s.fact,s.id+"-fact");
            act("Pause",togglePause,false,"pause").id="toggle";
            act(stop+1===w.stops.length?"Finish tour":"Next stop",advance,true,"arrow");
            resetTimer();
            shelf("Stops on this trip",stops,stop,i=>{stop=i;go("tour")},true);
            break;
        }
        case "guide":
            theme=c.pages[0].theme; id=c.pages[0].model;
            showText("Field guide   /   "+fraction(chapter,data.chapters.length),c.title,
                    "Explore "+c.pages.length+" subjects, from "+c.pages[0].title+" to "+c.pages[c.pages.length-1].title+".",null);
            act("Explore",()=>{page=detail=0;go("page")},true,"book");
            act("Mixed quiz",()=>startQuiz(true),false,"quiz");
            shelf("Choose a chapter",data.chapters.map(item=>{const a=chapterArt(item);
                return {title:item.title,theme:item.pages[0].theme,art:artUrl(a)};}),
                    chapter,i=>{chapter=i;page=detail=0;go("guide")});
            break;
        case "page": {
            const e=currentPage(); theme=e.theme; id=e.model;
            showText(c.title+"   /   "+fraction(page,c.pages.length),e.title,e.details[detail],e.voice+"_"+detail);
            act("Pause",togglePause,false,"pause").id="toggle";
            const more=detail+1<e.details.length;
            act(more?"Next fact":(page+1===c.pages.length?"Finish":"Next subject"),advance,true,"arrow");
            resetTimer();
            shelf("In this chapter",c.pages.map(item=>({title:item.title,theme:item.theme,id:item.model})),
                    page,i=>{page=i;detail=0;go("page")},c.pages.length<=5);
            break;
        }
        case "quiz": case "mixed": case "reply": case "mixedReply": {
            const mixed=mode==="mixed"||mode==="mixedReply";
            const answer=mode==="reply" || mode==="mixedReply";
            const s=mixed?data.mixed[stop]:w.stops[stop];
            const options=mixed?s.options:quizOrder[stop]?[s.answer,s.distractor]:[s.distractor,s.answer];
            const right=mixed?s.right:options.indexOf(s.answer);
            const voiceId=mixed?"mixed_"+stop:s.id;
            theme=mixed?s.theme:world; id=mixed?s.model:s.id;
            const label=(mixed?"Mixed quiz":w.title+" quiz")+"   /   "+fraction(stop,quizOrder.length);
            shelfEl.hidden=true;
            if (answer) {
                showText(label,lastChoice===right?"You got it!":"Now you know",
                        options[right]+". "+s.why,voiceId+"-answer");
                act(stop+1===quizOrder.length?"See results":"Next question",advance,true,"arrow");
            } else {
                showText(label,s.question,"",voiceId+"-question");
                $("name").className="small";
                actions.classList.add("answers");
                options.forEach((value,i)=>act(value,()=>{
                    lastChoice=i;
                    if(i===right) correct++;
                    go(mixed?"mixedReply":"reply",true);
                }));
            }
            break;
        }
        case "films": {
            theme=2; id="film_"+video.id;
            const group=data.films.filter(f=>f.stereo===video.stereo);
            const current=group.indexOf(video);
            const kind=video.stereo?"3D film":"360° film";
            showText(kind+"  "+fraction(current,group.length),video.title,video.hint,video.voice+"-intro");
            act(video.stereo?"Play 3D film":"Watch in 360°",()=>go("watch"),true,"play");
            if(data.hasStereo && data.hasSpheres) act(video.stereo?"360° films":"3D films",()=>{
                movie=data.films.findIndex(f=>f.stereo!==video.stereo);go("films");
            },false,"arrow");
            if(data.hasPhotos) act("Visit places",()=>go("places"),false,"arrow");
            shelf(video.stereo?"3D films from NASA":"360° films",
                  group.map(f=>({title:f.title,theme:2,art:iconUrl("film_"+f.id)})),
                  current,i=>{movie=data.films.indexOf(group[i]);go("films")},true);
            break;
        }
        case "places": {
            const p=data.photos[place];
            theme=6; id="photo_"+p.id;
            showText("360° place   /   "+fraction(place,data.photos.length),p.title,p.hint,p.id+"-intro");
            act("Visit in 360°",()=>visit(place),true,"find");
            if(data.hasFilms) act("Films",()=>go("films"),false,"play");
            shelf("Choose a place",data.photos.map((v,i)=>({title:v.title.split(",")[0],
                theme:[3,0,7,5,1][i],art:iconUrl("photo_"+v.id)})),place,i=>{place=i;go("places")},true);
            break;
        }
        case "photo": {
            shelfEl.hidden=true;
            renderer.loadPhoto(data.photos[place].id);
            describePlace();
            act(lessonTrip?"Lesson":"Places",lessonTrip?returnToLesson:()=>go("places"),false,"back");
            const reveal=act(revealed?"Clue":"Reveal",()=>{
                revealed=!revealed;
                reveal.textContent=revealed?"Clue":"Reveal";
                describePlace();
            },true);
            if(!lessonTrip) {
                act("Hide",()=>hideNotes(true));
                act("Next",()=>visit(place+1),false,"arrow");
            }
            break;
        }
        case "little": {
            theme=5; id=data.little.ages[littleAge].model;
            showText("Start here   /   Ages 4–7","Little Learners",
                     "Choose an age. Look, think, then choose.",data.little.home);
            act("How things are made",()=>go("littleMake"),true,"book");
            if(data.hasLittleFilms) act("Watch",()=>go("littleFilms"),false,"play");
            shelf("Choose an age",data.little.ages.map((a,i)=>({title:a.title,art:"art/age"+(i+4)+".jpg",theme:a.theme})),
                  littleAge,i=>{littleAge=i;go("littleTasks");});
            break;
        }
        case "littleTasks": {
            const tasks=littleTaskList(littleAge), age=data.little.ages[littleAge];
            theme=age.theme; id=tasks[littleTask].model;
            showText("Little learners",age.title,
                     "Pick a picture. Listen, look, then choose.",age.intro);
            act("Start",()=>openLittleTask(littleAge,littleTask),true,"play");
            shelf("Choose a task",tasks.map(t=>({title:t.title,id:t.model,theme:t.theme})),
                  littleTask,i=>{littleTask=i;go("littleTasks");});
            break;
        }
        case "littleTask": {
            const tasks=littleTaskList(littleAge), task=tasks[littleTask], age=data.little.ages[littleAge];
            theme=task.theme; id=task.memory && littlePhase!=="look" ? "little_hide" : task.model;
            const label=age.title+"   /   "+task.domain+"   /   "+(littleTask+1)+" of "+tasks.length;
            const voiceBase="little_"+task.id;
            if(littlePhase==="look") {
                shelfEl.hidden=true;
                showText(label,task.title,task.fact,voiceBase+"-fact");
                $("clock").hidden=false;
                $("clock").firstElementChild.style.transform="scaleX("+Math.max(0,1-littleTime/4)+")";
            } else if(littlePhase==="ask") {
                showText(label,task.title,task.question,voiceBase+"-question");
                const options=visibleLittleOptions(task);
                const entries=options.map(o=>task.icons[o]
                    ? {title:task.labels[o],id:task.icons[o],theme:task.theme}
                    : {title:task.labels[o],number:task.labels[o],theme:task.theme});
                shelf("Choose one",entries,-1,slot=>littleAnswer(options[slot]),options.length<=2);
                $("prev").onclick=$("next").onclick=()=>{};
                document.querySelector(".stepper").style.visibility="hidden";
                if(littleAgency!==2 && !littleHinted) act("Show me",littleShowMe,false,"help");
                act("Tasks",()=>go("littleTasks"),false,"back");
            } else if(littlePhase==="hint") {
                shelfEl.hidden=true;
                showText(label,task.title,task.hint,voiceBase+"-clue");
                act("Try again",littleTryAgain,true,"replay");
                act("Tasks",()=>go("littleTasks"),false,"back");
            } else {
                shelfEl.hidden=true;
                showText("You did it!   /   "+label,task.title,task.answer,voiceBase+"-answer");
                act("Next",()=>{
                    if(littleTask+1<tasks.length) openLittleTask(littleAge,littleTask+1);
                    else go("littleTasks");
                },true,"arrow");
                act("Again",()=>openLittleTask(littleAge,littleTask),false,"replay");
            }
            break;
        }
        case "littleMake": {
            theme=5; id=data.little.making[0].icon;
            showText("Make and grow   /   5 things","How things are made",
                     "Watch how everyday things are made. Then answer a question.",data.little.makeVoice);
            shelf("Choose a thing",data.little.making.map(m=>({title:m.title,art:"art/make_"+m.id+".jpg",theme:m.theme})),
                  -1,i=>{
                      const entry=data.little.making[i];
                      story=data.stories.findIndex(s=>s.id===entry.story);
                      littleStoryReturn=true;
                      startStory();
                  },true);
            act("Season II: Heritage crafts",()=>openStudio("making2",0),false,"arrow");
            act("Little Learners",()=>go("little"),false,"back");
            break;
        }
        case "littleFilms": {
            if(!data.hasLittleFilms) { go("little"); break; }
            theme=2; id=data.little.films[0].icon;
            showText("Little films   /   5 films","Watch how things are made",
                     "Short real films. Watch closely for the clue.",data.little.filmsVoice);
            shelf("Choose a film",data.little.films.map(f=>({title:f.title,id:f.icon,theme:2})),
                  -1,i=>{littleFilm=i;go("watch");},true);
            act("Little Learners",()=>go("little"),false,"back");
            break;
        }
        case "littleFilmEnd": {
            const f=data.little.films[littleFilm];
            theme=2; id=f.icon;
            shelfEl.hidden=true;
            showText(f.credit,f.title,f.lesson,f.voice+"-answer");
            act("All films",()=>{littleFilm=-1;go("littleFilms");},true,"back");
            act("Replay",()=>go("watch"),false,"replay");
            break;
        }
        case "watch":
            shelfEl.hidden=true;
            narrate(null);
            break;
        case "filmEnd":
            theme=2; id="film_"+video.id; shelfEl.hidden=true;
            showText(video.credit,video.title,video.lesson,video.voice+"-answer");
            if(lessonTrip) act("Lesson",returnToLesson,true,"back");
            else act("More films",()=>{movie=wrap(movie+1,data.films.length);go("films")},true,"arrow");
            act("Replay",()=>go("watch"),false,"replay");
            break;
        case "end": {
            shelfEl.hidden=true;
            const quiz=completed==="mixed"||completed==="quiz"||completed==="find", guide=completed==="page"||completed==="mixed";
            if(guide){theme=c.pages[0].theme;id=c.pages[0].model;}
            showText(completed==="find"?"Find it complete":quiz?"Quiz complete":"Tour complete",
                quiz?correct+" out of "+(completed==="find"?choiceSlots.length:quizOrder.length):"Nice exploring!",
                quiz?"Take a short break, then explore another topic.":"You explored "+(guide?c.title:w.title)+". Take a moment to rest your eyes.",null);
            if(!quiz) act(guide?"Mixed quiz":"Try the quiz",()=>startQuiz(guide),true,"quiz");
            act(guide?"Field guide":"All worlds",()=>selectTab(guide?"guide":"worlds"),quiz,"back");
            break;
        }
    }
    mediaState(watching);
    if(watching) watchControls();
    if(mode!=="photo" && !watching)
        busy = renderer.set(artName?null:theme,id,objects3d).catch(e=>{if(token===generation) report(e.message)});
}

function describeStudio(act, panel) {
    const w2 = data && data.wave2;
    const groupBar = $("lessonGroups");
    groupBar.replaceChildren();
    const short = (key, name) => lang === "en" ? name : uiText(key, name);
    const labels = {
        sound: short("sound_lab", "Sound"),
        optics: short("optics_lab", "Light"),
        making2: short("making_s2", "Crafts"),
        botanist: short("botanist_lab", "Plants"),
        shadow: short("shadow_theatre", "Shadows"),
        loom: short("pattern_loom", "Beads"),
        fossil: short("fossil_dig", "Fossils"),
        microscope: short("microscope_lab", "Tiny things"),
        atlas: short("living_atlas", "Seasons"),
    };
    STUDIO_GROUPS.forEach(g => {
        const b = button(groupBar, labels[g], () => openStudio(g, 0));
        addPicture(b, GROUP_ICONS[g]);
        b.setAttribute("aria-pressed", String(g === studioGroup));
    });
    if (!w2) {
        showText("STUDIOS", "Studios unavailable", "Run scripts/kids_preview.py --export-only to export Wave 2 scenes.", null);
        return { theme: 7, id: data.worlds[7].hero };
    }
    const addMeta = text => {
        const d = document.createElement("div");
        d.className = "studioMeta";
        d.textContent = text;
        panel.append(d);
    };
    const addReadout = text => {
        const d = document.createElement("div");
        d.className = "studioReadout";
        d.textContent = text;
        panel.append(d);
    };
    if (studioGroup === "sound") {
        const items = w2.sound.topics;
        studioIndex = wrap(studioIndex, items.length);
        const q = items[studioIndex];
        const modelIdx = studioCase ? 2 : studioVariant;
        const modelId = q.models[modelIdx];
        showText("Sound and music", q.title,
            studioCase ? q.explanation : q.observations[studioVariant], null, "sound_lab");
        panel.hidden = false;
        const baseHz = q.freqHz[studioVariant] || 220;
        if (q.id === "string" || q.id === "tension") addMeta("How many bumps? More bumps sing higher.");
        addReadout(studioCase ? q.notice : q.why);
        if (q.id === "string" || q.id === "tension") {
            const row = document.createElement("div");
            row.className = "studioRow";
            for (let n = 1; n <= 4; n++) {
                const chip = document.createElement("button");
                chip.className = "chip";
                chip.textContent = n; chip.setAttribute("aria-label", n + (n === 1 ? " bump" : " bumps"));
                chip.setAttribute("aria-pressed", String(n === soundHarmonic));
                chip.onclick = () => { soundHarmonic = n; playSynthTone(baseHz * n, 0.45); drawPage(); };
                row.append(chip);
            }
            panel.append(row);
        }
        act(q.options[0], () => { studioCase = false; studioVariant = 0; studioTime = 0; playSynthTone(q.freqHz[0] || 220); drawPage(); }, !studioCase && studioVariant === 0);
        act(q.options[1], () => { studioCase = false; studioVariant = 1; studioTime = 0; playSynthTone(q.freqHz[1] || 440); drawPage(); }, !studioCase && studioVariant === 1);
        act("Real-life case", () => { studioCase = !studioCase; studioTime = 0; drawPage(); }, studioCase);
        shelf("Sound & Music Lab", items.map(t => ({ art: iconUrl("sound_" + t.id), title: t.title, theme: t.theme })), studioIndex, i => openStudio("sound", i), true);
        return { theme: modelId, id: modelId };
    }
    if (studioGroup === "optics") {
        const items = w2.optics.topics;
        studioIndex = wrap(studioIndex, items.length);
        const q = items[studioIndex];
        const modelIdx = studioCase ? 2 : studioVariant;
        const modelId = q.models[modelIdx];
        showText("Light", q.title,
            studioCase ? q.explanation : q.observations[studioVariant], null, "optics_lab");
        panel.hidden = false;
        addReadout(studioCase ? q.notice : q.why);
        const strip = document.createElement("div");
        strip.className = "studioRow";
        w2.optics.spectrum.forEach(band => {
            const chip = document.createElement("span");
            chip.className = "chip";
            chip.style.background = band.rgb;
            chip.style.color = "#081422";
            chip.style.borderColor = "transparent";
            chip.textContent = band.name;
            strip.append(chip);
        });
        panel.append(strip);
        act(q.options[0], () => { studioCase = false; studioVariant = 0; studioTime = 0; drawPage(); }, !studioCase && studioVariant === 0);
        act(q.options[1], () => { studioCase = false; studioVariant = 1; studioTime = 0; drawPage(); }, !studioCase && studioVariant === 1);
        act("Real-life case", () => { studioCase = !studioCase; studioTime = 0; drawPage(); }, studioCase);
        shelf("Light & Optics Lab", items.map(t => ({ art: iconUrl("optics_" + t.id), title: t.title, theme: t.theme })), studioIndex, i => openStudio("optics", i), true);
        return { theme: modelId, id: modelId };
    }
    if (studioGroup === "making2") {
        const items = w2.making2;
        studioIndex = wrap(studioIndex, items.length);
        const s = items[studioIndex];
        const b = Math.min(3, Math.floor(studioTime / s.beatSeconds));
        showText("How it is made   /   Step " + (b + 1) + " of 4", s.title, s.lines[b], null, "making_s2");
        panel.hidden = false;
        const steps = document.createElement("div");
        steps.className = "studioRow";
        s.stepOrder.forEach((text, i) => {
            const chip = document.createElement("button");
            chip.className = "chip"; chip.textContent = (i + 1) + ". " + text;
            chip.setAttribute("aria-pressed", String(i === b));
            chip.onclick = () => { studioTime = i * s.beatSeconds; drawPage(); };
            steps.append(chip);
        });
        panel.append(steps);
        if (studioCase) { addMeta(s.question); addReadout(s.answer); }
        act("Back", () => { studioTime = Math.max(0, (b - 1) * s.beatSeconds); drawPage(); }, false, "left");
        act("Next step", () => { studioTime = Math.min(39.9, (b + 1) * s.beatSeconds); drawPage(); }, true, "right");
        act(studioCase ? "Hide the question" : "A question", () => { studioCase = !studioCase; drawPage(); });
        shelf("How Things Are Made — Season II", items.map(m => ({ art: iconUrl("making2_" + m.id), title: m.shortTitle, theme: m.theme })), studioIndex, i => openStudio("making2", i), true);
        return { theme: s.model, id: s.model };
    }
    if (studioGroup === "botanist") {
        const items = w2.botanist;
        studioIndex = wrap(studioIndex, items.length);
        const sp = items[studioIndex];
        const stageIdx = Math.min(sp.stages.length - 1, Math.floor((botanistDay / 30) * sp.stages.length));
        studioTime = (botanistDay / 30) * (data.models[sp.model].duration || 10);
        showText("Greenhouse   /   Day " + botanistDay, sp.name, sp.observation, null, "botanist_lab");
        panel.hidden = false;
        addMeta(sp.stages[stageIdx] + ", " + sp.seasons[botanistSeason].toLowerCase());
        const sliderRow = document.createElement("label");
        sliderRow.className = "studioSlider";
        sliderRow.textContent = "Day " + botanistDay;
        const input = document.createElement("input");
        input.type = "range"; input.min = "0"; input.max = "30"; input.value = String(botanistDay);
        input.oninput = () => { botanistDay = Number(input.value); drawPage(); };
        sliderRow.append(input);
        panel.append(sliderRow);
        const seasonRow = document.createElement("div");
        seasonRow.className = "studioRow";
        sp.seasons.forEach((sname, si) => {
            const c = document.createElement("button");
            c.className = "chip"; c.textContent = sname;
            c.setAttribute("aria-pressed", String(si === botanistSeason));
            c.onclick = () => { botanistSeason = si; drawPage(); };
            seasonRow.append(c);
        });
        panel.append(seasonRow);
        act("Water (+3 days)", () => { botanistDay = Math.min(30, botanistDay + 3); drawPage(); }, true);
        act("Day 0 (Seed)", () => { botanistDay = 0; drawPage(); });
        shelf("Greenhouse species", items.map(b => ({ art: iconUrl("botanist_" + b.id), title: b.name, theme: 5 })), studioIndex, i => openStudio("botanist", i), true);
        return { theme: sp.model, id: sp.model };
    }
    if (studioGroup === "shadow") {
        const items = w2.shadow;
        studioIndex = wrap(studioIndex, items.length);
        const tale = items[studioIndex];
        studioTime = shadowBeat * 4 + 1;
        showText("Shadow theatre   /   Part " + (shadowBeat + 1) + " of 4", tale.title, tale.lines[shadowBeat], null, "shadow_theatre");
        panel.hidden = false;
        addMeta("Talk about it");
        addReadout(tale.prompts[shadowBeat]);
        const cueRow = document.createElement("div");
        cueRow.className = "studioRow";
        [["Bigger shadow", () => { shadowLightDist = Math.max(0.35, +(shadowLightDist - 0.1).toFixed(2)); }],
         ["Smaller shadow", () => { shadowLightDist = Math.min(1.05, +(shadowLightDist + 0.1).toFixed(2)); }]
        ].forEach(([lbl, fn]) => {
            const c = document.createElement("button");
            c.className = "chip"; c.textContent = lbl;
            c.onclick = () => { fn(); drawPage(); };
            cueRow.append(c);
        });
        panel.append(cueRow);
        act("Next part", () => { shadowBeat = (shadowBeat + 1) % 4; drawPage(); }, true, "right");
        act("Reset", () => { shadowBeat = 0; shadowLightDist = tale.defaultLightDist; drawPage(); }, false, "replay");
        shelf("Shadow-Puppet folk tales", items.map(t => ({ art: iconUrl("shadow_" + t.id), title: t.title, theme: 3 })), studioIndex, i => openStudio("shadow", i), true);
        return { theme: tale.model, id: tale.model };
    }
    if (studioGroup === "loom") {
        const modes = w2.loom.modes, beads = w2.loom.beads;
        studioIndex = wrap(studioIndex, modes.length);
        const m = modes[studioIndex];
        const unit = m.targetUnit;
        const matches = loomRow.every((val, idx) => val === unit[idx % unit.length]);
        showText("Bead patterns", m.name + " pattern",
            "Tap a bead to change its color. Then play your pattern as a tune.", null, "pattern_loom");
        panel.hidden = false;
        addMeta(matches ? "You made the pattern!" : "Can you make " + m.name + " repeat?");
        const grid = document.createElement("div");
        grid.className = "loomSlots";
        loomRow.forEach((colorIdx, slot) => {
            const b = beads[colorIdx % beads.length];
            const btn = document.createElement("button");
            btn.className = "loomBead";
            btn.style.background = b.rgb;
            btn.setAttribute("aria-label", b.name);
            btn.title = b.name + " · " + b.timbre;
            btn.onclick = () => {
                loomRow[slot] = (loomRow[slot] + 1) % beads.length;
                playSynthTone(beads[loomRow[slot]].hz, 0.25);
                drawPage();
            };
            grid.append(btn);
        });
        panel.append(grid);
        act("Play the tune", () => {
            loomRow.forEach((cIdx, sIdx) => setTimeout(() => playSynthTone(beads[cIdx % beads.length].hz, 0.26), sIdx * 240));
        }, true, "play");
        act("Show me", () => {
            loomRow = Array.from({ length: w2.loom.slots }, (_, idx) => unit[idx % unit.length]);
            drawPage();
        });
        shelf("Pattern rules", modes.map(item => ({ art: iconUrl("loom_beads"), title: item.name, theme: 5 })), studioIndex, i => openStudio("loom", i), true);
        return { theme: m.model, id: m.model };
    }
    if (studioGroup === "fossil") {
        const strata = w2.fossil.strata;
        studioIndex = wrap(studioIndex, strata.length);
        const st = strata[studioIndex];
        showText("Fossil dig   /   " + (st.mya < 1 ? "Less than a million" : Math.round(st.mya) + " million") + " years old", st.fossilName, st.prompt, null, "fossil_dig");
        panel.hidden = false;
        const dugCount = fossilDug.filter(Boolean).length;
        addMeta("You found " + dugCount + " of " + strata.length);
        const grid = document.createElement("div");
        grid.className = "strataGrid";
        strata.forEach((layer, idx) => {
            const btn = document.createElement("button");
            btn.className = "strataBtn" + (fossilDug[idx] ? " dug" : "");
            btn.textContent = layer.name;
            btn.onclick = () => { fossilDug[idx] = true; studioIndex = idx; drawPage(); };
            grid.append(btn);
        });
        panel.append(grid);
        act(studioCase ? "Back to the cliff" : fossilDug[studioIndex] ? "Look at it" : "Brush the dust away", () => {
            fossilDug[studioIndex] = true;
            studioCase = !studioCase;
            drawPage();
        }, true);
        shelf("Geological strata", strata.map(s => ({ art: iconUrl("fossil_" + s.id), title: s.fossilName, theme: 3 })), studioIndex, i => openStudio("fossil", i), true);
        return { theme: studioCase ? 3 : w2.fossil.model, id: studioCase ? st.pedestal : w2.fossil.model };
    }
    if (studioGroup === "microscope") {
        const specs = w2.microscope.specimens;
        studioIndex = wrap(studioIndex, specs.length);
        const sp = specs[studioIndex];
        showText("Under the microscope   /   " + sp.scaleLabel + " wide", sp.name, sp.homePrompt, null, "microscope_lab");
        panel.hidden = false;
        addMeta("Slide to look closer and closer");
        const sliderRow = document.createElement("label");
        sliderRow.className = "studioSlider";
        sliderRow.textContent = "Closer";
        const input = document.createElement("input");
        input.type = "range"; input.min = "0"; input.max = "1"; input.step = "0.01"; input.value = microSlider.toFixed(2);
        input.oninput = () => {
            microSlider = Number(input.value);
            const targetLog = w2.microscope.maxLog10 + (w2.microscope.minLog10 - w2.microscope.maxLog10) * microSlider;
            let best = 0, bestDist = 99;
            specs.forEach((item, idx) => {
                const dist = Math.abs(item.log10 - targetLog);
                if (dist < bestDist) { bestDist = dist; best = idx; }
            });
            studioIndex = best;
            drawPage();
        };
        sliderRow.append(input);
        panel.append(sliderRow);
        shelf("Microscope specimens", specs.map(s => ({ art: iconUrl("micro_" + s.id), title: s.name, theme: 7 })), studioIndex, i => {
            studioIndex = i;
            microSlider = (specs[i].log10 - w2.microscope.maxLog10) / (w2.microscope.minLog10 - w2.microscope.maxLog10);
            drawPage();
        }, true);
        return { theme: sp.model, id: sp.model };
    }
    // 038 Living Paper-Cut Atlas
    const seasons = w2.atlas.seasons;
    studioIndex = wrap(studioIndex, seasons.length);
    const season = seasons[studioIndex];
    showText("The living globe", season.label + " on Earth",
        "See where the snow lies and how far animals travel. Then visit a real place.", null, "living_atlas");
    panel.hidden = false;
    addMeta("Long journeys");
    const migRow = document.createElement("div");
    migRow.className = "studioRow";
    w2.atlas.migrations.forEach(m => {
        const tag = document.createElement("span");
        tag.className = "chip";
        tag.style.borderColor = m.color;
        tag.textContent = m.label + " · " + m.km.toLocaleString() + " km";
        migRow.append(tag);
    });
    panel.append(migRow);
    if (data.hasPhotos) {
        addMeta("Real places, all around you");
        const portalRow = document.createElement("div");
        portalRow.className = "studioRow";
        w2.atlas.portals.forEach(pin => {
            const pbtn = document.createElement("button");
            pbtn.className = "chip";
            pbtn.textContent = pin.label.split(",")[0];
            pbtn.onclick = () => visit(pin.photoStopIndex);
            portalRow.append(pbtn);
        });
        panel.append(portalRow);
    }
    shelf("Seasons", seasons.map(s => ({ art: iconUrl("atlas_" + s.id), title: s.label, theme: 6 })), studioIndex, i => openStudio("atlas", i), true);
    return { theme: 6, id: season.model };
}

function showPair(active) {
    split = active;
    $("pair").hidden = !active;
    document.body.classList.toggle("split",active);
    if(active) {
        faceFront();
        if (mode!=="learn") voice.pause();
        $("closePair").focus();
    } else {
        $("stereo").focus();
        if (spoken && selectedVoice && !paused && !voice.ended) voice.play().catch(()=>{});
    }
}

function cancelDwell() {
    if (dwell) {
        dwell.target.classList.remove("pending");
        dwell.target.style.removeProperty("--until");
    }
    dwell=null;
}

function hookControls() {
    for(const b of document.querySelectorAll("[data-nav]")) b.onclick=()=>selectTab(b.dataset.nav);
    document.querySelector(".brand").onclick=e=>{e.preventDefault();go("play")};
    window.addEventListener("hashchange",()=>{
        const index=lessonFromHash();
        if(index>=0) openLesson(index); else openHash();
    });
    document.addEventListener("pointerup",()=>{
        Play.mute(!spoken);
        if(waiting) { const id=waiting; waiting=""; if(id===selectedVoice) narrate(id); }
    },true);
    $("sound").hidden=!data.hasVoice;
    document.querySelector('[data-nav="films"]').hidden=!data.hasFilms && !data.hasPhotos;
    $("showNotes").onclick=()=>hideNotes(false);
    const showSound=()=>{
        $("sound").innerHTML=icon(spoken?"volume":"silent");
        $("sound").setAttribute("aria-pressed",spoken);
        $("sound").setAttribute("aria-label",spoken?"Turn the sound off":"Turn the sound on");
        $("sound").title=spoken?"Sound is on":"Sound is off";
    };
    showSound();
    $("sound").onclick=()=>{
        spoken=!spoken; showSound();
        Play.mute(!spoken);
        narrate(selectedVoice);
    };
    $("help").onclick=()=>{ $("guide").showModal(); voice.pause(); if(!film.paused) film.pause(); };
    $("closeHelp").onclick=()=>$("guide").close();
    $("guide").onclose=()=>{
        if (mode==="watch" && playing) film.play().catch(()=>{playing=false;watchControls()});
        else if (selectedVoice && spoken && !paused) narrate(selectedVoice);
    };
    if ($("atelier") && $("atelierDialog")) {
        $("atelier").onclick = () => { applyLanguage(); applySunset(); $("atelierDialog").showModal(); };
        $("closeAtelier").onclick = () => $("atelierDialog").close();
    }
    const syncLang = code => {
        if (!["en", "es", "fr", "de", "ja"].includes(code)) return;
        lang = code;
        applyLanguage();
        applyComfort();
        drawPage();
    };
    if ($("langQuick")) $("langQuick").onchange = e => syncLang(e.target.value);
    if ($("langSelect")) $("langSelect").onchange = e => syncLang(e.target.value);
    if ($("bilingualToggle")) $("bilingualToggle").onchange = e => { bilingual = e.target.checked; applyComfort(); drawPage(); };
    if ($("secondaryLang")) $("secondaryLang").onchange = e => { secondaryLang = e.target.value; drawPage(); };
    if ($("comfortSpaced")) $("comfortSpaced").onchange = e => { comfort.spaced = e.target.checked; applyComfort(); };
    if ($("comfortContrast")) $("comfortContrast").onchange = e => { comfort.contrast = e.target.checked; applyComfort(); };
    if ($("comfortMotion")) $("comfortMotion").onchange = e => { comfort.motion = e.target.checked; applyComfort(); };
    if ($("comfortCalm")) $("comfortCalm").onchange = e => { comfort.calmAudio = e.target.checked; applyComfort(); };
    if ($("comfortDwell")) $("comfortDwell").oninput = e => {
        comfort.dwellSec = Math.max(0.7, Math.min(2.0, Number(e.target.value) || 1.15));
        applyComfort();
    };
    if ($("presetDefault")) $("presetDefault").onclick = () => {
        comfort = { spaced: false, contrast: false, motion: false, calmAudio: false, dwellSec: 1.15 };
        applyComfort();
    };
    if ($("presetCalm")) $("presetCalm").onclick = () => {
        comfort = { spaced: true, contrast: false, motion: true, calmAudio: true, dwellSec: 1.50 };
        applyComfort();
    };
    if ($("presetContrast")) $("presetContrast").onclick = () => {
        comfort = { spaced: true, contrast: true, motion: true, calmAudio: false, dwellSec: 1.40 };
        applyComfort();
    };
    if ($("sunsetActive")) $("sunsetActive").onchange = e => {
        sunsetPreview = e.target.checked;
        if (sunsetPreview && sunsetProgress === 0) sunsetProgress = 0.65;
        if (!sunsetPreview) sunsetAnimating = false;
        applySunset();
    };
    if ($("sunsetProgress")) $("sunsetProgress").oninput = e => {
        sunsetProgress = Math.max(0, Math.min(1, Number(e.target.value) / 100));
        sunsetPreview = sunsetProgress > 0;
        sunsetAnimating = false;
        applySunset();
    };
    if ($("sunsetAnimate")) $("sunsetAnimate").onclick = () => {
        sunsetPreview = true;
        sunsetProgress = 0.02;
        sunsetAnimating = true;
        playSunsetHarp();
        applySunset();
    };
    if ($("sunsetReset")) $("sunsetReset").onclick = () => {
        sunsetPreview = false;
        sunsetProgress = 0;
        sunsetAnimating = false;
        applySunset();
    };
    $("stereo").onclick=()=>showPair(true);
    $("closePair").onclick=()=>showPair(false);
    $("reset").onclick=canvas.ondblclick=()=>{
        faceFront();
        turnAngle=0;
        turning=false;
        $("turn").textContent="Turn";
    };
    $("turn").onclick=()=>{
        if(!timed()) return;
        if(turning) togglePause();
        else {
            if(paused) togglePause();
            turning=true;
            $("turn").textContent="Hold";
        }
    };
    canvas.onpointerdown=e=>{
        if(e.button!==0 || mode==="find" || (mode==="learn" && together)) return;
        canvas.setPointerCapture(e.pointerId);
        drag={x:e.clientX,y:e.clientY,yaw,pitch};
    };
    canvas.onpointermove=e=>{
        if(!drag) return;
        yaw=drag.yaw+(drag.x-e.clientX)/canvas.clientHeight*1.7;
        pitch=Math.max(-1.48,Math.min(1.48,drag.pitch+(e.clientY-drag.y)/canvas.clientHeight*1.7));
    };
    canvas.onlostpointercapture=canvas.onpointerup=canvas.onpointercancel=()=>{drag=null};
    film.onended=()=>{if(mode==="watch")go(littleFilm>=0?"littleFilmEnd":"filmEnd")};
    film.onerror=()=>{if (mode==="films"||mode==="watch") report("This browser could not decode the local film. The other lessons still work.")};
    film.ontimeupdate=()=>{if ($("duration")) $("duration").textContent=timecode(film.currentTime)+" / "+timecode(film.duration)};
    document.addEventListener("keydown",event=>{
        if ($("guide").open) return;
        if (event.key==="Escape") {
            if(split) showPair(false);
            else if(lessonTrip) returnToLesson();
            else if(mode==="watch") { if(littleFilm>=0){littleFilm=-1;go("littleFilms");} else go("films"); }
            else if(mode==="photo" || mode==="story") {
                if(!$("showNotes").hidden) hideNotes(false);
                else go(mode==="photo"?"places":"stories");
            }
            else if(!["worlds","guide","films","play"].includes(mode)) selectTab(document.querySelector("nav [aria-current=true]").dataset.nav);
        } else if(mode==="story" && !split && event.key==="ArrowRight") seekStory(beat+1);
        else if(mode==="story" && !split && event.key==="ArrowLeft") seekStory(beat-1);
        else if(mode==="photo" && !lessonTrip && event.key==="ArrowRight") visit(place+1);
        else if(mode==="photo" && !lessonTrip && event.key==="ArrowLeft") visit(place-1);
        else if(!split && !$("shelf").hidden && event.key==="ArrowRight") $("next").click();
        else if(!split && !$("shelf").hidden && event.key==="ArrowLeft") $("prev").click();
        else if(event.key==="Home") faceFront();
    });
    // Replacing a button under a stationary pointer fires pointerover.
    // Require motion beyond the previous selection before re-arming.
    document.addEventListener("pointermove",e=>{
        if (!$("dwell").checked || e.pointerType==="touch" || $("guide").open) return;
        if (dwellLock && Math.hypot(e.clientX-dwellLock.x,e.clientY-dwellLock.y)<18) return;
        dwellLock=null;
        const b=e.target.closest("button");
        if(!b || !b.isConnected) return;
        if(dwell && b===dwell.target) { dwell.x=e.clientX; dwell.y=e.clientY; return; }
        cancelDwell();
        b.style.setProperty("--until","100%");
        b.classList.add("pending");
        dwell={target:b,time:performance.now(),x:e.clientX,y:e.clientY};
    });
    document.addEventListener("pointerout",e=>{
        if(dwell && dwell.target.contains(e.target) && !dwell.target.contains(e.relatedTarget)) cancelDwell();
    });
    document.addEventListener("pointerdown",e=>{
        dwellLock={x:e.clientX,y:e.clientY};
        cancelDwell();
    });
    document.addEventListener("visibilitychange",()=>{
        cancelDwell(); last=performance.now();
        if(document.hidden) {
            voice.pause(); film.pause();
            if(timed() && !paused) togglePause();
            if((mode==="story" || (mode==="learn" && phase==="watch")) && !paused) toggleStory();
            if(mode==="watch"){playing=false;watchControls();}
        }
    });
    canvas.addEventListener("webglcontextlost",e=>{e.preventDefault();report("Graphics paused. Restoring this world…")});
    canvas.addEventListener("webglcontextrestored",()=>{renderer=new Renderer(canvas);drawPage()});
}

function frame(now) {
    const dt=(now-last)/1000;
    last=now;
    if(dwell) {
        const f=(now-dwell.time)/(comfort.dwellSec*1000);
        if (dt>.28 || !dwell.target.isConnected) cancelDwell();
        else if(f>=1) { const b=dwell.target;dwellLock={x:dwell.x,y:dwell.y};cancelDwell();b.click(); }
        else dwell.target.style.setProperty("--until",(1-f)*100+"%");
    }
    if (sunsetAnimating && !document.hidden && dt < .4) {
        sunsetProgress = Math.min(1, sunsetProgress + dt / 30);
        applySunset();
        if (sunsetProgress >= 1) sunsetAnimating = false;
    }
    if (!document.hidden && !$("guide").open && !paused && mode==="studios"
            && renderer.track && renderer.spec && studioGroup !== "botanist" && studioGroup !== "shadow" && dt < .4) {
        const duration = renderer.spec.duration || 8;
        studioTime = (studioTime + dt) % duration;
    }
    if (!document.hidden && !$("guide").open && !paused && mode==="learn"
            && (phase==="watch" || phase==="answer") && renderer.modelId===lessonModel() && dt<.4) {
        const duration=renderer.spec.duration;
        lessonTime=Math.min(duration,lessonTime+dt*(phase==="watch"?lessonSpeed:1));
        if (phase==="watch") {
            lessonClock();
            if (lessonTime>=duration && !split) finishTest();
        }
    }
    if (!document.hidden && !$("guide").open && !paused && mode==="lab" && labChoice>=0 &&
            renderer.modelId===data.labs[stop].variants[labChoice].id) {
        const duration=renderer.spec.duration;
        labTime=Math.min(duration,labTime+Math.min(.1,dt));
        $("clock").firstElementChild.style.transform="scaleX("+labTime/duration+")";
        if (labTime>=duration && $("toggle")) $("toggle").hidden=true;
    }
    if(!document.hidden && !$("guide").open && !split && !paused && mode==="littleTask"
            && littlePhase==="look" && dt<.4) {
        littleTime+=dt;
        $("clock").firstElementChild.style.transform="scaleX("+Math.max(0,1-littleTime/4)+")";
        if(littleTime>=4) { littlePhase="ask"; littleAsked=performance.now(); drawPage(); }
    }
    if(!document.hidden && !$("guide").open && !split && !paused && mode==="story"
            && renderer.modelId===data.stories[story].id && dt<.4) {
        const s=data.stories[story], duration=s.beatSeconds*s.lines.length;
        storyTime=Math.min(duration,storyTime+dt);
        $("clock").firstElementChild.style.transform="scaleX("+storyTime/duration+")";
        const current=Math.floor(storyTime/s.beatSeconds);
        if(storyTime>=duration) go("storyAsk");
        else if(current!==beat) { beat=current; describeBeat(); }
    }
    if (!document.hidden && !$("guide").open && timed() && !paused && dt<.4) {
        if (turning) turnAngle=(turnAngle+dt*Math.PI/7.5)%(Math.PI*2);
        else if (!split && !dwell) remaining-=dt;
        $("clock").firstElementChild.style.transform="scaleX("+Math.max(0,remaining/14)+")";
        if (remaining<=0) advance();
    }
    if (!document.hidden && mode!=="play") renderer.draw(now,split,mode==="watch");
    requestAnimationFrame(frame);
}

async function start() {
    data=await fetch("data/worlds.json").then(r=>r.json());
    renderer=new Renderer(canvas);
    const small=document.createElement("canvas");
    small.width=460; small.height=284;
    cards=new Renderer(small,true);
    hookControls();
    applyLanguage();
    applyComfort();
    applySunset();
    Play.start({talk: narrate, calm: reduced.matches});
    Play.mute(!spoken);
    const initial=lessonFromHash();
    if(initial>=0) openLesson(initial); else if(!openHash()) drawPage();
    requestAnimationFrame(frame);
}
start().catch(e=>report(e.message));
