/* Latar animasi halaman link Serius Nonton. Tema dipilih bangun.py dari film video views #1 (body[data-tema]).
   Semua digambar sendiri pakai canvas (siluet generik, bukan aset/karakter resmi film). */
(() => {
  const c = document.getElementById("latar");
  if (!c || !c.getContext) return;
  const x = c.getContext("2d");
  const tema = document.body.dataset.tema || "bioskop";
  const diam = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const EMAS = "246,185,59", KREM = "255,246,229", KORAL = "255,107,107", GELAP = "6,18,20";
  let W = 0, H = 0;
  const acak = (a, b) => a + Math.random() * (b - a);
  const rgba = (rgb, a) => `rgba(${rgb},${a})`;

  function ukur() {
    const d = Math.min(2, devicePixelRatio || 1);
    W = innerWidth; H = innerHeight;
    c.width = W * d; c.height = H * d;
    x.setTransform(d, 0, 0, d, 0, 0);
  }

  function cahaya(px, py, r, rgb, a) {
    const g = x.createRadialGradient(px, py, 0, px, py, r);
    g.addColorStop(0, rgba(rgb, a)); g.addColorStop(1, rgba(rgb, 0));
    x.fillStyle = g; x.fillRect(px - r, py - r, r * 2, r * 2);
  }

  function bintang(px, py, r, a, rgb) {  // kilau 4 sudut
    x.fillStyle = rgba(rgb, a);
    x.beginPath();
    x.moveTo(px, py - r * 2.2); x.quadraticCurveTo(px, py, px + r * 2.2, py);
    x.quadraticCurveTo(px, py, px, py + r * 2.2); x.quadraticCurveTo(px, py, px - r * 2.2, py);
    x.quadraticCurveTo(px, py, px, py - r * 2.2); x.fill();
  }

  /* ---------- SIHIR: bulan, lilin melayang, percikan emas, penyihir naik sapu ---------- */
  function sihir() {
    const kilau = Array.from({ length: 55 }, () => ({ x: acak(0, 1), y: acak(0, 1), v: acak(.00025, .0008), r: acak(.6, 1.8), f: acak(0, 6) }));
    const lilin = Array.from({ length: 9 }, (_, i) => ({ x: (i + .5) / 9 + acak(-.03, .03), y: acak(.06, .42), s: acak(.7, 1.15), f: acak(0, 6) }));
    const jejak = [];
    let sapu = null, tunggu = 1.2;

    function terbangBaru() {
      const kanan = Math.random() < .5;
      sapu = { t: 0, dur: acak(6.5, 9), kanan, y: H * acak(.1, .3), amp: acak(18, 42), s: Math.min(1.25, Math.max(.75, W / 700)) };
    }

    function gambarSapu(px, py, miring, kanan, s, t) {
      x.save(); x.translate(px, py); x.scale(kanan ? s : -s, s); x.rotate(miring);
      x.fillStyle = x.strokeStyle = rgba(GELAP, .9);
      x.lineWidth = 3; x.lineCap = "round";
      x.beginPath(); x.moveTo(-44, 2); x.lineTo(40, -3); x.stroke();                       // gagang
      x.beginPath(); x.moveTo(-42, -2); x.lineTo(-72, -12); x.lineTo(-76, 2); x.lineTo(-70, 14); x.lineTo(-42, 6); x.fill(); // ijuk
      const k = Math.sin(t * 9) * 4;                                                           // jubah berkibar
      x.beginPath(); x.moveTo(-2, -24); x.quadraticCurveTo(-30, -20 + k, -40, -6 + k); x.lineTo(-16, 0); x.lineTo(6, 0); x.lineTo(2, -24); x.fill();
      x.beginPath(); x.arc(-1, -31, 6.5, 0, Math.PI * 2); x.fill();                          // kepala
      x.lineWidth = 3.2;                                                                       // kaki
      x.beginPath(); x.moveTo(2, -2); x.lineTo(10, 8); x.lineTo(16, 8); x.stroke();
      for (let j = 0; j < 2; j++) {                                                            // syal belang ngibar
        x.strokeStyle = rgba(j ? EMAS : KORAL, .85); x.lineWidth = 2.6;
        x.beginPath(); x.moveTo(-3, -25);
        for (let i = 1; i <= 6; i++) x.lineTo(-3 - i * 5, -25 + j * 2 + Math.sin(t * 12 - i * .9) * (1 + i * .7));
        x.stroke();
      }
      x.restore();
    }

    return (dt, t) => {
      const bx = W * .8, by = H * .17, br = Math.max(38, Math.min(W, H) * .085);
      cahaya(bx, by, br * 3.2, KREM, .1);
      x.fillStyle = rgba(KREM, .16); x.beginPath(); x.arc(bx, by, br, 0, Math.PI * 2); x.fill();
      x.fillStyle = rgba(KREM, .06); x.beginPath(); x.arc(bx - br * .3, by - br * .2, br * .22, 0, Math.PI * 2); x.arc(bx + br * .35, by + br * .3, br * .14, 0, Math.PI * 2); x.fill();

      for (const p of kilau) {
        p.y -= p.v * dt * 60; p.x += Math.sin(t + p.f) * .0002;
        if (p.y < -.02) { p.y = 1.02; p.x = acak(0, 1); }
        bintang(p.x * W, p.y * H, p.r, .25 + .45 * Math.abs(Math.sin(t * 1.7 + p.f)), EMAS);
      }

      for (const l of lilin) {
        const px = l.x * W, py = l.y * H + Math.sin(t * .9 + l.f) * 7, s = l.s;
        cahaya(px, py - 16 * s, 26 * s, EMAS, .2 + .06 * Math.sin(t * 11 + l.f));
        x.fillStyle = rgba(KREM, .5); x.fillRect(px - 3 * s, py - 12 * s, 6 * s, 26 * s);
        x.fillStyle = rgba(EMAS, .95);
        x.beginPath(); x.ellipse(px + Math.sin(t * 13 + l.f) * .8, py - 17 * s, 2.4 * s, (4.6 + Math.sin(t * 15 + l.f) * .7) * s, 0, 0, Math.PI * 2); x.fill();
      }

      if (!sapu) { tunggu -= dt; if (tunggu <= 0) terbangBaru(); }
      else {
        sapu.t += dt;
        const u = sapu.t / sapu.dur, jalan = W + 260;
        const px = sapu.kanan ? -130 + u * jalan : W + 130 - u * jalan;
        const py = sapu.y + Math.sin(u * Math.PI * 2.4) * sapu.amp;
        const miring = -Math.cos(u * Math.PI * 2.4) * sapu.amp * .006;
        for (let i = 0; i < 2; i++) jejak.push({ x: px + (sapu.kanan ? -1 : 1) * 70 * sapu.s, y: py + acak(-6, 8), a: 1, r: acak(.6, 1.6) });
        gambarSapu(px, py, miring, sapu.kanan, sapu.s, t);
        if (u >= 1) { sapu = null; tunggu = acak(3, 7); }
      }
      for (let i = jejak.length - 1; i >= 0; i--) {
        const p = jejak[i]; p.a -= dt * .9; p.y += dt * 8;
        if (p.a <= 0) { jejak.splice(i, 1); continue; }
        bintang(p.x, p.y, p.r, p.a * .8, EMAS);
      }
    };
  }

  /* ---------- ENERGI (superhero/Marvel): bara hijau naik, kilat nyamber, denyut cahaya ---------- */
  function energi() {
    const HIJAU = "92,255,140", BIRU = "110,200,255";
    const bara = Array.from({ length: 60 }, () => ({ x: acak(0, 1), y: acak(0, 1), v: acak(.0004, .0012), r: acak(.8, 2.4), f: acak(0, 6), b: Math.random() < .2 }));
    const kilat = [];
    let tunggu = .8;

    function zigzag(ax, ay, bx, by, kasar) {
      let p = [[ax, ay], [bx, by]];
      for (let n = 0; n < 6; n++) {
        const q = [p[0]];
        for (let i = 1; i < p.length; i++) {
          const [x1, y1] = p[i - 1], [x2, y2] = p[i];
          q.push([(x1 + x2) / 2 + acak(-kasar, kasar), (y1 + y2) / 2 + acak(-kasar, kasar)], p[i]);
        }
        p = q; kasar *= .55;
      }
      return p;
    }

    return (dt, t) => {
      cahaya(W / 2, H * .12, Math.max(W, H) * .5, HIJAU, .06 + .03 * Math.sin(t * 1.3));
      for (const p of bara) {
        p.y -= p.v * dt * 60; p.x += Math.sin(t * 1.4 + p.f) * .0004;
        if (p.y < -.02) { p.y = 1.02; p.x = acak(0, 1); }
        const a = .35 + .4 * Math.abs(Math.sin(t * 2 + p.f)), rgb = p.b ? BIRU : HIJAU;
        cahaya(p.x * W, p.y * H, p.r * 5, rgb, a * .35);
        x.fillStyle = rgba(rgb, a); x.beginPath(); x.arc(p.x * W, p.y * H, p.r * .7, 0, Math.PI * 2); x.fill();
      }
      tunggu -= dt;
      if (tunggu <= 0) {
        tunggu = acak(1.4, 3.6);
        const kiri = Math.random() < .5, ay = acak(.05, .6) * H, by = ay + acak(-.25, .35) * H;
        kilat.push({ p: zigzag(kiri ? 0 : W, ay, acak(.25, .75) * W, by, Math.min(W, H) * .18), a: 1 });
      }
      for (let i = kilat.length - 1; i >= 0; i--) {
        const k = kilat[i]; k.a -= dt * 2.4;
        if (k.a <= 0) { kilat.splice(i, 1); continue; }
        const [mx, my] = k.p[k.p.length >> 1];
        cahaya(mx, my, Math.max(W, H) * .35, HIJAU, .1 * k.a);
        x.save(); x.shadowColor = rgba(HIJAU, 1); x.shadowBlur = 14; x.lineJoin = "round";
        x.strokeStyle = rgba(HIJAU, .75 * k.a); x.lineWidth = 2.4;
        x.beginPath(); k.p.forEach(([px, py], j) => j ? x.lineTo(px, py) : x.moveTo(px, py)); x.stroke();
        x.strokeStyle = rgba(KREM, .8 * k.a); x.lineWidth = .9; x.stroke();
        x.restore();
      }
    };
  }

  /* ---------- GURUN (Dune dsb): matahari kabur, pasir ketiup, bukit pasir, cacing raksasa lewat ---------- */
  function gurun() {
    const PASIR = "242,196,141";
    const butir = Array.from({ length: 140 }, () => ({ x: acak(0, 1), y: acak(.2, 1), v: acak(.6, 1.6), r: acak(.5, 1.5) }));
    const semprot = [];
    let cacing = null, tunggu = 2;
    const bukit = (i, px, t) => H * (.8 + i * .07) - Math.sin(px / (180 - i * 30) + t * (.05 + i * .03) + i * 2) * (22 - i * 4) - Math.sin(px / 67 + i) * 6;

    return (dt, t) => {
      cahaya(W * .3, H * .2, Math.max(W, H) * .45, PASIR, .13);
      x.fillStyle = rgba(PASIR, .18); x.beginPath(); x.arc(W * .3, H * .2, Math.max(34, Math.min(W, H) * .08), 0, Math.PI * 2); x.fill();
      const angin = 1 + .8 * Math.max(0, Math.sin(t * .5));
      for (const p of butir) {
        p.x += p.v * angin * dt * .12; p.y += Math.sin(t * 2 + p.x * 20) * .0003;
        if (p.x > 1.02) { p.x = -.02; p.y = acak(.2, 1); }
        x.fillStyle = rgba(PASIR, .35); x.fillRect(p.x * W, p.y * H, p.r * (1 + angin), p.r * .7);
      }
      for (let i = 0; i < 3; i++) {
        if (i === 2 && cacing) {  // cacing nongol di antara bukit tengah & depan
          cacing.x += dt * cacing.v;
          const panjang = 320, tebal = 13;
          x.strokeStyle = rgba(GELAP, .85); x.lineWidth = tebal * 2; x.lineCap = "round"; x.beginPath();
          let mulai = false;
          for (let px = cacing.x - panjang; px <= cacing.x; px += 4) {
            const naik = Math.sin((px - cacing.x) / 52) * 30 * Math.min(1, (px - (cacing.x - panjang)) / 80);
            const py = bukit(2, px, t) + 10 - Math.max(0, naik);
            mulai ? x.lineTo(px, py) : (x.moveTo(px, py), mulai = true);
          }
          x.stroke();
          for (let n = 0; n < 3; n++) semprot.push({ x: cacing.x + acak(-10, 10), y: bukit(2, cacing.x, t), vx: acak(-40, 60), vy: acak(-90, -30), a: 1 });
          if (cacing.x - panjang > W + 20) { cacing = null; tunggu = acak(5, 9); }
        }
        x.fillStyle = i === 2 ? rgba(GELAP, .92) : rgba(i ? "40,30,24" : "70,52,38", i ? .55 : .35);
        x.beginPath(); x.moveTo(0, H);
        for (let px = 0; px <= W + 8; px += 8) x.lineTo(px, bukit(i, px, t));
        x.lineTo(W, H); x.fill();
      }
      if (!cacing) { tunggu -= dt; if (tunggu <= 0) cacing = { x: -20, v: Math.max(110, W * .16) }; }
      for (let i = semprot.length - 1; i >= 0; i--) {
        const s = semprot[i]; s.a -= dt * 1.3; s.vy += 120 * dt; s.x += s.vx * dt; s.y += s.vy * dt;
        if (s.a <= 0) { semprot.splice(i, 1); continue; }
        x.fillStyle = rgba(PASIR, .5 * s.a); x.fillRect(s.x, s.y, 2, 2);
      }
    };
  }

  /* ---------- BIOSKOP (default): sorot proyektor, debu melayang, popcorn jatuh ---------- */
  function bioskop() {
    const debu = Array.from({ length: 70 }, () => ({ x: acak(0, 1), y: acak(0, 1), vx: acak(-.0003, .0003), vy: acak(-.0003, .0003), r: acak(.5, 1.6) }));
    const jagung = Array.from({ length: 9 }, () => ({ x: acak(0, 1), y: acak(-1, 1), v: acak(.0006, .0014), rot: acak(0, 6), vr: acak(-.02, .02), s: acak(.7, 1.3) }));
    return (dt, t) => {
      const kedip = .09 + .02 * Math.sin(t * 23) * Math.sin(t * 3.1);
      const g = x.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, rgba(KREM, kedip * 1.6)); g.addColorStop(1, rgba(KREM, 0));
      x.fillStyle = g; x.beginPath(); x.moveTo(W * .46, 0); x.lineTo(W * .54, 0); x.lineTo(W * .95, H); x.lineTo(W * .05, H); x.fill();
      for (const p of debu) {
        p.x = (p.x + p.vx * dt * 60 + 1) % 1; p.y = (p.y + p.vy * dt * 60 + 1) % 1;
        x.fillStyle = rgba(KREM, .35); x.beginPath(); x.arc(p.x * W, p.y * H, p.r, 0, Math.PI * 2); x.fill();
      }
      for (const j of jagung) {
        j.y += j.v * dt * 60; j.rot += j.vr * dt * 60;
        if (j.y > 1.05) { j.y = -.05; j.x = acak(0, 1); }
        x.save(); x.translate(j.x * W, j.y * H); x.rotate(j.rot); x.scale(j.s, j.s);
        x.fillStyle = rgba(KREM, .55);
        [[0, 0, 6], [6, -3, 5], [5, 5, 5], [-5, 4, 4.5], [-4, -5, 4.5]].forEach(([a, b, r]) => { x.beginPath(); x.arc(a, b, r, 0, Math.PI * 2); x.fill(); });
        x.fillStyle = rgba(EMAS, .6); x.beginPath(); x.arc(1, 1, 2.4, 0, Math.PI * 2); x.fill();
        x.restore();
      }
    };
  }

  const gambar = ({ sihir, energi, gurun, bioskop }[tema] || bioskop)();
  ukur(); addEventListener("resize", ukur);
  let lalu = performance.now() / 1000, t = 0;
  function frame(now) {
    const s = now / 1000, dt = Math.min(.05, s - lalu); lalu = s; t += dt;
    x.clearRect(0, 0, W, H);
    gambar(dt, t);
    if (!diam) requestAnimationFrame(frame);
  }
  if (diam) { for (let i = 0; i < 90; i++) { x.clearRect(0, 0, W, H); gambar(1 / 30, (t += 1 / 30)); } }
  else requestAnimationFrame(frame);
})();
