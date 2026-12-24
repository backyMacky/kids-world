/* Draws the play park, the building yard and the exhibits with the same code as the headset.
   kids-core.js is made from the app's Java by scripts/kids_web.py. Nothing here is loaded from elsewhere. */
"use strict";

const Toys = (() => {
    const VS = "uniform mat4 mvp;attribute vec3 p;attribute vec3 c;varying vec3 v;void main(){v=c;gl_Position=mvp*vec4(p,1.);}";
    const FS = "precision mediump float;uniform vec3 grade;varying vec3 v;void main(){gl_FragColor=vec4(v*grade,1.);}";
    // The painted surroundings and the lawn. The picture is a wall right round the seat, the lawn repeats a tile.
    const PICTURE_VS = "uniform mat4 mvp;attribute vec3 p;attribute vec2 c;varying vec2 v;void main(){v=vec2(c.x,1.-c.y);gl_Position=mvp*vec4(p,1.);}";
    const PICTURE_FS = "precision mediump float;uniform vec3 grade;uniform sampler2D picture;varying vec2 v;void main(){gl_FragColor=vec4(texture2D(picture,v).rgb*grade,1.);}";
    const {KidsToys} = KidsCore;

    // ------------------------------------------------------------ sound
    // Each toy asks for: start Hz, end Hz, seconds, noise, gain, wobble Hz, delay, buzz.
    let audio = null, master = null;
    const ready = new Map();
    function wake() {
        if (!audio) {
            const Audio = window.AudioContext || window.webkitAudioContext;
            if (!Audio) return;
            audio = new Audio();
            master = audio.createGain();
            master.gain.value = .5;
            const soft = audio.createDynamicsCompressor();
            master.connect(soft); soft.connect(audio.destination);
        }
        if (audio.state === "suspended") audio.resume();
    }
    function volume(v) { if (master) master.gain.value = v; }
    function effect(e) {
        if (!audio || !(e[2] > 0)) return;
        const key = Array.from(e, x => Math.round(x * 100)).join();
        let sound = ready.get(key);
        if (!sound) {
            const rate = 22050, n = Math.ceil(e[2] * rate);
            sound = audio.createBuffer(1, n, rate);
            const out = sound.getChannelData(0);
            let phase = 0, low = 0;
            for (let i = 0; i < n; i++) {
                const t = i / rate, u = i / n, hz = e[0] + (e[1] - e[0]) * u;
                phase = (phase + hz / rate) % 1;
                let tone = Math.sin(6.28318 * phase);
                tone += (2 * phase - 1 - tone) * e[7] * .6;
                low += (Math.random() * 2 - 1 - low) * Math.min(.8, 2 * (.05 + hz * .0006));
                let s = tone * (1 - e[3]) + low * 1.9 * e[3];
                if (e[5] > 0) s *= .62 + .38 * Math.sin(6.28318 * e[5] * t);
                out[i] = s * Math.min(1, t * 180) * (1 - u) * (1 - u * .5) * e[4];
            }
            if (ready.size > 160) ready.clear();
            ready.set(key, sound);
        }
        const play = audio.createBufferSource();
        play.buffer = sound; play.connect(master);
        play.start(audio.currentTime + Math.max(0, e[6]));
    }

    // ---------------------------------------------------------- drawing
    function multiply(out, a, b) {
        for (let c = 0; c < 16; c += 4) for (let r = 0; r < 4; r++)
            out[c + r] = a[r] * b[c] + a[4 + r] * b[c + 1] + a[8 + r] * b[c + 2] + a[12 + r] * b[c + 3];
        return out;
    }

    class View {
        /** options: world(name), onSay(view), calm, wide (1 = as in the headset), turn, tip, still */
        constructor(canvas, options = {}) {
            this.el = canvas; this.options = options;
            const gl = this.gl = canvas.getContext("webgl", {antialias: true, alpha: false, powerPreference: "low-power"});
            if (!gl) throw new Error("This browser cannot show 3D pictures right now.");
            this.worlds = {}; this.muted = true;
            this.yaw = options.turn || 0; this.pitch = options.tip === undefined ? -.10 : options.tip;
            this.pointer = null; this.drag = null; this.press = false; this.said = -1; this.near = 1; this.nearGoal = 1; this.touching = -1;
            this.view = new Float32Array(16); this.lens = new Float32Array(16); this.vp = new Float32Array(16); this.mvp = new Float32Array(16);
            this.setup();
            canvas.addEventListener("webglcontextlost", e => { e.preventDefault(); this.lost = true; });
            canvas.addEventListener("webglcontextrestored", () => { this.lost = false; this.setup(); });
            this.listen();
            const seen = new IntersectionObserver(list => { this.seen = list[list.length - 1].isIntersecting; this.go(); });
            seen.observe(canvas);
            document.addEventListener("visibilitychange", () => this.go());
            this.tick = this.tick.bind(this);
        }

        setup() {
            const gl = this.gl;
            const make = (vs, fs) => {
                const program = gl.createProgram();
                for (const [type, text] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
                    const shader = gl.createShader(type);
                    gl.shaderSource(shader, text); gl.compileShader(shader); gl.attachShader(program, shader);
                }
                gl.bindAttribLocation(program, 0, "p"); gl.bindAttribLocation(program, 1, "c");
                gl.linkProgram(program);
                return {program, mvp: gl.getUniformLocation(program, "mvp"), grade: gl.getUniformLocation(program, "grade")};
            };
            this.paint = make(PICTURE_VS, PICTURE_FS); this.plain = make(VS, FS);
            this.atMvp = this.plain.mvp; this.atGrade = this.plain.grade;
            this.pictures = {}; this.around = this.under = null;
            this.wall = this.keepArray(KidsToys.wall(), 5); this.floor = this.keepArray(KidsToys.floor(), 5); this.lid = this.keep(KidsToys.lid());
            gl.enableVertexAttribArray(0); gl.enableVertexAttribArray(1);
            gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL);
            this.shapes = []; this.grounds = {}; this.fars = {};
        }

        /** "park", "yard" or "wonder". Each place keeps its state while the page is open. */
        open(name) {
            if (!this.worlds[name]) this.worlds[name] = name === "park" ? KidsToys.park() : name === "yard" ? KidsToys.yard() : KidsToys.wonder();
            this.name = name; this.world = this.worlds[name]; this.said = -1;
            this.world._calm = !!this.options.calm;
            this.go();
            return this.world;
        }

        size() {
            const el = this.el, sharp = Math.min(this.options.sharp || 1.75, window.devicePixelRatio || 1);
            const w = Math.max(1, Math.round(el.clientWidth * sharp)), h = Math.max(1, Math.round(el.clientHeight * sharp));
            if (el.width !== w || el.height !== h) { el.width = w; el.height = h; }
            // Show about the same width of the park on a phone and on a wide screen.
            const shape = w / h, up = shape > 1.35 ? .62 : Math.min(1.05, .84 / shape);
            this.up = up / (this.options.zoom || 1) / this.near; this.across = this.up * shape;
        }

        /** The direction under a point of the canvas, as the headset's pointer would give it. */
        ray(x, y) {
            // "lift" and "side" move the middle of the picture up and to the right, to leave room for words.
            const {lift = 0, side = 0} = this.options;
            const u = (2 * x / this.el.clientWidth - 1 - side) * this.across, v = (1 - 2 * y / this.el.clientHeight - lift) * this.up;
            const c = Math.cos(this.pitch), s = Math.sin(this.pitch), a = Math.cos(this.yaw), b = Math.sin(this.yaw);
            const ry = v * c + s, rz = v * s - c, n = 1 / Math.hypot(u, ry, rz);
            return [(u * a - rz * b) * n, ry * n, (u * b + rz * a) * n];
        }

        listen() {
            const el = this.el, at = e => { const r = el.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
            el.addEventListener("pointerdown", e => {
                if (e.button) return;
                wake();
                const [x, y] = at(e);
                this.drag = {x, y, yaw: this.yaw, pitch: this.pitch, far: 0, id: e.pointerId};
                this.pointer = [x, y];
                if (this.options.capture !== false) el.setPointerCapture(e.pointerId);
                this.touched = true;
            });
            el.addEventListener("pointermove", e => {
                const [x, y] = at(e);
                if (e.pointerType === "mouse" || this.drag) this.pointer = [x, y];
                if (!this.drag || this.drag.id !== e.pointerId) return;
                const dx = x - this.drag.x, dy = y - this.drag.y;
                this.drag.far = Math.max(this.drag.far, Math.hypot(dx, dy));
                if (this.drag.far < 9) return;
                this.yaw = this.drag.yaw - dx / el.clientWidth * 2 * Math.atan(this.across);
                if (!this.options.level) this.pitch = Math.max(-.75, Math.min(.7, this.drag.pitch + dy / el.clientHeight * 2 * Math.atan(this.up)));
            });
            const end = (e, tapped) => {
                if (!this.drag || this.drag.id !== e.pointerId) return;
                if (tapped && this.drag.far < 9) this.press = true;
                else if (e.pointerType !== "mouse") this.pointer = null;
                this.lift = e.pointerType !== "mouse";
                this.drag = null;
            };
            el.addEventListener("pointerup", e => end(e, true));
            el.addEventListener("pointercancel", e => end(e, false));
            el.addEventListener("pointerleave", e => { if (!this.drag && e.pointerType === "mouse") this.pointer = null; });
            el.addEventListener("keydown", e => {
                const step = {ArrowLeft: [-.16, 0], ArrowRight: [.16, 0], ArrowUp: [0, .1], ArrowDown: [0, -.1]}[e.key];
                if (step) { this.yaw += step[0]; if (!this.options.level) this.pitch = Math.max(-.75, Math.min(.7, this.pitch + step[1])); }
                else if (e.key === "Enter" || e.key === " ") { wake(); this.pointer = [el.clientWidth * (.5 + (this.options.side || 0) / 2), el.clientHeight * (.5 + (this.options.lift || 0) / 2)]; this.press = true; this.touched = true; }
                else return;
                e.preventDefault();
            });
        }

        /** Turn smoothly towards a place, the short way round. */
        face(yaw, pitch) { this.goal = {yaw: this.yaw + Math.atan2(Math.sin(yaw - this.yaw), Math.cos(yaw - this.yaw)), pitch}; }

        /** 1 shows the whole place, more brings one thing closer. */
        closer(value) { this.nearGoal = value; if (this.options.calm) this.near = value; }

        /** Set off a toy or exhibit by name, the same way an adult's phone does. */
        set(name, x = 0, z = -5) { return KidsToys.press(this.world, name, x, z); }

        go() {
            if (this.running || !this.world || !(this.seen || this.options.stay) || document.hidden || this.stopped) return;
            this.running = true; this.last = 0;
            requestAnimationFrame(this.tick);
        }
        stop(value) { this.stopped = value; if (!value) this.go(); }

        tick(now) {
            if (!(this.seen || this.options.stay) || document.hidden || this.stopped) { this.running = false; return; }
            requestAnimationFrame(this.tick);
            const dt = this.last ? Math.min(.1, (now - this.last) / 1000) : .016;
            this.last = now;
            if (this.lost) return;
            this.frame(dt);
        }

        frame(dt) {
            this.size();
            if (this.goal && !this.drag) {
                const k = Math.min(1, dt * 3.2);
                this.yaw += (this.goal.yaw - this.yaw) * k; this.pitch += (this.goal.pitch - this.pitch) * k;
                if (Math.abs(this.goal.yaw - this.yaw) < .004) this.goal = null;
            } else this.goal = this.drag ? null : this.goal;
            this.near += (this.nearGoal - this.near) * Math.min(1, dt * 3.2);
            const w = this.world, moving = this.drag && this.drag.far >= 9;
            const d = this.pointer && !moving ? this.ray(...this.pointer) : null;
            KidsToys.frame(w, dt, !!d, !!d && this.press, d ? d[0] : 0, d ? d[1] : 0, d ? d[2] : -1);
            this.touching = this.press ? w._target : -1;
            if (this.press) { this.press = false; if (this.lift) { this.pointer = null; this.lift = false; } }
            this.el.style.cursor = moving ? "grabbing" : w._target >= 0 ? "pointer" : "grab";
            while (!w._sounds.isEmpty()) { const e = w._sounds.poll(); if (!this.muted) effect(e); }
            if (w._messages !== this.said) { this.said = w._messages; if (this.options.onSay) this.options.onSay(this); }
            this.draw();
        }

        draw() {
            const gl = this.gl, w = this.world, vp = this.vp;
            const a = Math.cos(this.yaw), b = Math.sin(this.yaw), c = Math.cos(this.pitch), s = Math.sin(this.pitch);
            // Camera at the seat: right, up and back as rows.
            this.view.set([a, b * s, -b * c, 0, 0, c, s, 0, b, -a * s, a * c, 0, 0, 0, 0, 1]);
            const near = .1, far = 70;
            this.lens.set([1 / this.across, 0, 0, 0, 0, 1 / this.up, 0, 0, -(this.options.side || 0), -(this.options.lift || 0), -(far + near) / (far - near), -1, 0, 0, -2 * far * near / (far - near), 0]);
            multiply(vp, this.lens, this.view);
            gl.viewport(0, 0, this.el.width, this.el.height);
            gl.clearColor(.35, .65, .88, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
            const n = w._night, r = 1 - .72 * n, g = 1 - .64 * n, u = 1 - .36 * n;
            if (!this.grounds[this.name]) this.grounds[this.name] = this.keep(w._scenery);
            this.landscape([r, g, u]);
            this.bind(this.grounds[this.name]);
            gl.drawArrays(gl.TRIANGLES, 0, this.grounds[this.name].count);
            let bound = -1;
            const end = this.options.cursor === false ? w._solid : w._count;
            for (let i = 0; i < end; i++) {
                if (i === w._solid) gl.disable(gl.DEPTH_TEST);
                const id = w._shape[i];
                const shape = this.shapes[id] || (this.shapes[id] = this.keep(KidsToys.model(id)));
                if (id !== bound) { this.bind(shape); bound = id; }
                const t = w._tint[i], lit = w._glow[i];
                gl.uniform3f(this.atGrade, (t >> 16 & 255) / 255 * (lit ? 1 : r), (t >> 8 & 255) / 255 * (lit ? 1 : g), (t & 255) / 255 * (lit ? 1 : u));
                gl.uniformMatrix4fv(this.atMvp, false, multiply(this.mvp, vp, w._pose[i]));
                gl.drawArrays(gl.TRIANGLES, 0, shape.count);
            }
            gl.enable(gl.DEPTH_TEST);
        }

        /** The picture with this name when it is there. Until then, and without it, the plain landscape shows. */
        picture(name) {
            if (!this.options.pictures) return null;
            const known = this.pictures[name];
            if (known) return known.texture;
            const entry = this.pictures[name] = {texture: null}, image = new Image(), gl = this.gl;
            image.onload = () => {
                if (this.lost) return;
                const texture = gl.createTexture();
                gl.bindTexture(gl.TEXTURE_2D, texture);
                gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
                gl.generateMipmap(gl.TEXTURE_2D);
                gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
                entry.texture = texture;
            };
            image.src = this.options.pictures + name + ".jpg";
            return null;
        }

        /** Sky, landscape and lawn. The last picture stays until the next one has arrived. */
        landscape(grade) {
            const gl = this.gl, w = this.world;
            this.around = this.picture(KidsToys.surroundings(w)) || (this.aroundOf === this.name ? this.around : null);
            this.under = this.picture(KidsToys.lawn(w)) || (this.aroundOf === this.name ? this.under : null);
            this.aroundOf = this.name;
            if (!this.around || !this.under) {
                const far = this.fars[this.name] || (this.fars[this.name] = this.keep(w._far));
                gl.useProgram(this.plain.program);
                gl.uniform3f(this.atGrade, ...grade); gl.uniformMatrix4fv(this.atMvp, false, this.vp);
                this.bind(far); gl.drawArrays(gl.TRIANGLES, 0, far.count);
                return;
            }
            gl.useProgram(this.paint.program);
            gl.uniform3f(this.paint.grade, ...grade); gl.uniformMatrix4fv(this.paint.mvp, false, this.vp);
            for (const [shape, texture] of [[this.wall, this.around], [this.floor, this.under]]) {
                gl.bindTexture(gl.TEXTURE_2D, texture);
                gl.bindBuffer(gl.ARRAY_BUFFER, shape.buffer);
                gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 20, 0); gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 20, 12);
                gl.drawArrays(gl.TRIANGLES, 0, shape.count);
            }
            gl.useProgram(this.plain.program);
            gl.uniform3f(this.atGrade, ...grade); gl.uniformMatrix4fv(this.atMvp, false, this.vp);
            this.bind(this.lid); gl.drawArrays(gl.TRIANGLES, 0, this.lid.count);
        }

        keepArray(data, floats) {
            const gl = this.gl, buffer = gl.createBuffer();
            gl.bindBuffer(gl.ARRAY_BUFFER, buffer); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
            return {buffer, count: data.length / floats};
        }
        keep(mesh) {
            const gl = this.gl, buffer = gl.createBuffer();
            gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
            gl.bufferData(gl.ARRAY_BUFFER, mesh._data.subarray(0, mesh._size), gl.STATIC_DRAW);
            return {buffer, count: mesh._size / 6};
        }
        bind(shape) {
            const gl = this.gl;
            gl.bindBuffer(gl.ARRAY_BUFFER, shape.buffer);
            gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 24, 0); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 24, 12);
        }
    }

    return {View, wake, volume, effect};
})();
