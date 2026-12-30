(function () {
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.getElementById('year').textContent = new Date().getFullYear();

  /* Sticky nav state */
  var nav = document.getElementById('nav');
  function onScroll() { nav.classList.toggle('scrolled', window.scrollY > 24); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Mobile menu */
  var btn = document.getElementById('menuBtn');
  var links = document.getElementById('navLinks');
  function setMenu(open) {
    links.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  btn.addEventListener('click', function () {
    setMenu(!links.classList.contains('open'));
  });
  links.addEventListener('click', function (e) {
    if (e.target.closest('a')) setMenu(false);
  });
  document.addEventListener('click', function (e) {
    if (links.classList.contains('open') && !e.target.closest('#nav')) setMenu(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && links.classList.contains('open')) { setMenu(false); btn.focus(); }
  });

  /* Scroll reveals */
  var revealEls = document.querySelectorAll('.reveal');
  if (reduced || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('in'); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  /* Active nav link */
  var navAnchors = links.querySelectorAll('a[href^="#"]');
  var sections = Array.prototype.map.call(navAnchors, function (a) {
    return document.querySelector(a.getAttribute('href'));
  }).filter(Boolean);
  if ('IntersectionObserver' in window) {
    var sio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          navAnchors.forEach(function (a) {
            a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id);
          });
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    sections.forEach(function (s) { sio.observe(s); });
  }

  /* Animated counters */
  var counters = document.querySelectorAll('[data-count]');
  function animateCount(el) {
    var target = parseInt(el.getAttribute('data-count'), 10);
    if (reduced) { el.textContent = target; return; }
    var start = null, dur = 1200;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if ('IntersectionObserver' in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { animateCount(entry.target); cio.unobserve(entry.target); }
      });
    }, { threshold: 0.4 });
    counters.forEach(function (el) { cio.observe(el); });
  } else {
    counters.forEach(animateCount);
  }

  /* Experience accordion */
  document.querySelectorAll('.acc-item').forEach(function (item) {
    var button = item.querySelector('.acc-btn');
    button.addEventListener('click', function () {
      var open = item.classList.toggle('open');
      button.setAttribute('aria-expanded', String(open));
    });
  });

  /* Sage Haze moving gradient, hero and contact only.
     Mesh pattern, light, matte, per gradient-recipes.md.
     Palette base 0.92,0.93,0.88 / mid 0.70,0.78,0.66 /
     peak 0.48,0.60,0.46, angle -8 degrees, speed 0.6.
     Peak softened (0.38 mix, final blend toward base 0.62 hero, 0.45 contact) so the
     white minimalist site stays dominant. */
  var VERT = 'attribute vec2 a_pos;void main(){gl_Position=vec4(a_pos,0.0,1.0);}';
  var FRAG = [
    'precision highp float;',
    'uniform vec2 u_res; uniform float u_time; uniform vec2 u_mouse;',
    'uniform vec3 u_c0; uniform vec3 u_c1; uniform vec3 u_c2;',
    'uniform float u_angle; uniform float u_speed; uniform float u_light;',
    'uniform float u_seed; uniform float u_blend;',
    'float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}',
    'float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);',
    '  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),',
    '             mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}',
    'float fbm(vec2 p){float v=0.0,a=0.6;',
    '  for(int i=0;i<4;i++){v+=a*noise(p);p=p*1.9+vec2(13.7,7.9);a*=0.48;}return v;}',
    'void main(){',
    '  vec2 uv=gl_FragCoord.xy/u_res; vec2 p=uv-0.5; p.x*=u_res.x/u_res.y;',
    '  float ca=cos(u_angle),sa=sin(u_angle);',
    '  vec2 d=vec2(ca*p.x-sa*p.y,sa*p.x+ca*p.y);',
    '  float t=u_time*0.035*u_speed;',
    '  vec2 base=vec2(d.x*0.75-t*0.9,d.y*1.15)+u_seed;',
    '  vec2 warp=vec2(fbm(base*0.85+vec2(t*0.5,0.0)),',
    '                 fbm(base*0.85+vec2(4.7,2.9)-t*0.4));',
    '  float f=fbm(base*0.8+warp*1.6+(u_mouse-0.5)*0.85);',
    '  float g=fbm(base*0.55-warp*1.2+vec2(8.1,3.3)+t*0.3);',
    '  float v=f*0.68+g*0.42;',
    '  vec3 col=mix(u_c0,u_c1,smoothstep(0.05,0.85,v));',
    '  col=mix(col,u_c2,smoothstep(0.45,1.05,v)*0.38);',
    '  col=mix(col,u_c0,u_blend);',
    '  float lum=dot(col,vec3(0.299,0.587,0.114));',
    '  col=mix(col,vec3(lum),0.16);',
    '  float vig=smoothstep(1.35,0.25,length(uv-vec2(0.5,0.45)));',
    '  col*=mix(0.62+0.5*vig,0.94+0.08*vig,u_light);',
    '  col+=(hash(gl_FragCoord.xy)-0.5)*mix(0.045,0.03,u_light);',
    '  gl_FragColor=vec4(col,1.0);',
    '}'
  ].join('\n');

  function initGradient(section, seed, blend) {
    var canvas = document.createElement('canvas');
    canvas.className = 'gradient-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    var gl = null;
    try {
      gl = canvas.getContext('webgl', { antialias: false, depth: false, stencil: false }) ||
           canvas.getContext('experimental-webgl');
    } catch (e) { gl = null; }
    if (!gl) { section.classList.add('gradient-fallback'); return null; }

    function compile(type, src) {
      var sh = gl.createShader(type);
      gl.shaderSource(sh, src); gl.compileShader(sh);
      return gl.getShaderParameter(sh, gl.COMPILE_STATUS) ? sh : null;
    }
    var vs = compile(gl.VERTEX_SHADER, VERT);
    var fs = compile(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) { section.classList.add('gradient-fallback'); return null; }
    var prog = gl.createProgram();
    gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      section.classList.add('gradient-fallback'); return null;
    }
    gl.useProgram(prog);
    var buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(prog, 'a_pos');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    var U = {};
    ['u_res', 'u_time', 'u_mouse', 'u_c0', 'u_c1', 'u_c2', 'u_angle', 'u_speed', 'u_light', 'u_seed', 'u_blend']
      .forEach(function (name) { U[name] = gl.getUniformLocation(prog, name); });
    gl.uniform3f(U.u_c0, 0.92, 0.93, 0.88);
    gl.uniform3f(U.u_c1, 0.70, 0.78, 0.66);
    gl.uniform3f(U.u_c2, 0.48, 0.60, 0.46);
    gl.uniform1f(U.u_angle, -8 * Math.PI / 180);
    gl.uniform1f(U.u_speed, 0.6);
    gl.uniform1f(U.u_light, 1.0);
    gl.uniform1f(U.u_seed, seed);
    gl.uniform1f(U.u_blend, blend);

    section.insertBefore(canvas, section.firstChild);

    var mouse = { x: 0.5, y: 0.5 }, target = { x: 0.5, y: 0.5 };
    var visible = false, raf = null, start = performance.now();

    function resize() {
      var scale = Math.min(window.devicePixelRatio || 1, 1.5) * 0.66;
      var w = Math.max(2, Math.round(section.clientWidth * scale));
      var h = Math.max(2, Math.round(section.clientHeight * scale));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w; canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    }
    function draw(now) {
      resize();
      mouse.x += (target.x - mouse.x) * 0.04;
      mouse.y += (target.y - mouse.y) * 0.04;
      gl.uniform2f(U.u_res, canvas.width, canvas.height);
      gl.uniform1f(U.u_time, reduced ? 14.0 : (now - start) / 1000);
      gl.uniform2f(U.u_mouse, mouse.x, mouse.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    function loop(now) {
      draw(now);
      raf = (visible && !document.hidden) ? requestAnimationFrame(loop) : null;
    }
    function startLoop() {
      if (!reduced && raf === null && visible && !document.hidden) {
        raf = requestAnimationFrame(loop);
      }
    }
    if (reduced) {
      draw(performance.now());
      window.addEventListener('resize', function () { draw(performance.now()); });
    } else {
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (entries) {
          visible = entries[0].isIntersecting;
          if (visible) startLoop();
        }, { rootMargin: '120px 0px' }).observe(section);
      } else { visible = true; startLoop(); }
      document.addEventListener('visibilitychange', startLoop);
      window.addEventListener('resize', function () { if (visible) draw(performance.now()); });
      section.addEventListener('pointermove', function (e) {
        if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
        var r = section.getBoundingClientRect();
        target.x = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
        target.y = Math.min(1, Math.max(0, 1 - (e.clientY - r.top) / r.height));
      }, { passive: true });
      section.addEventListener('pointerleave', function () {
        target.x = 0.5; target.y = 0.5;
      });
    }
    return { section: section, canvas: canvas, mouse: mouse, target: target };
  }

  var gradientSections = document.querySelectorAll('.sage-haze');
  window.__sageHaze = [];
  gradientSections.forEach(function (section, i) {
    var inst = initGradient(section, i * 3.7, section.classList.contains('hero') ? 0.62 : 0.45);
    if (inst) window.__sageHaze.push(inst);
  });
})();
