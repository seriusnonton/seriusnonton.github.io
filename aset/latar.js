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

  /* ---------- HOROR (Danur dsb): bulan pucat, kabut, rumah tua jendela kedip, lima anak nongol, sosok rambut panjang melayang ---------- */
  function horor() {
    const PUCAT = "190,214,205", MERAH = "178,44,44", LILIN = "255,170,80";
    const kabut = Array.from({ length: 12 }, (_, i) => ({ x: acak(-.1, 1.1), y: acak(.6, 1), r: acak(.28, .5), v: acak(.006, .018) * (i % 2 ? 1 : -1), a: acak(.05, .1) }));
    const abu = Array.from({ length: 36 }, () => ({ x: acak(0, 1), y: acak(0, 1), v: acak(.0002, .0006), r: acak(.6, 1.6), f: acak(0, 6), m: Math.random() < .25 }));
    const jendela = Array.from({ length: 6 }, () => ({ nyala: Math.random() < .6, t: acak(.5, 5), a: 0 }));
    // lima anak: tinggi, rambut/topi (0 pendek, 1 topi, 2 poni), jeda munculnya beda dikit
    const anak = [[.92, 0], [1.06, 1], [.74, 2], [1.12, 0], [.98, 1]].map(([s, m], i) => ({ s, m, i }));
    let sosok = null, tunggu = .6, fase = 1;

    function rumah(cx, dasar, s, dt) {
      const R = (a, b, w, h) => x.fillRect(cx + a * s, dasar + b * s, w * s, h * s);
      const poli = (...p) => { x.beginPath(); p.forEach(([a, b], i) => x[i ? "lineTo" : "moveTo"](cx + a * s, dasar + b * s)); x.fill(); };
      x.fillStyle = rgba(GELAP, .92);
      R(-120, -92, 240, 100);                                                 // badan
      poli([-142, -90], [-92, -150], [92, -150], [142, -90]);                 // atap limas
      R(-34, -150, 68, 26); poli([-44, -148], [0, -188], [44, -148]);        // loteng depan
      R(62, -178, 14, 40);                                                    // cerobong
      R(-138, -4, 276, 14);                                                   // teras
      [[-88, -66], [-50, -66], [28, -66], [66, -66], [-9, -158], [-9, -44]].forEach(([a, b], i) => {
        const j = jendela[i], pintu = i === 5, w = pintu ? 20 : i === 4 ? 18 : 22, h = pintu ? 40 : i === 4 ? 20 : 32;
        j.t -= dt;
        if (j.t <= 0) { j.nyala = !j.nyala; j.t = j.nyala ? acak(2, 7) : acak(.08, 2.5); }
        j.a += ((j.nyala ? 1 : .08) - j.a) * Math.min(1, dt * 14);
        cahaya(cx + (a + w / 2) * s, dasar + (b + h / 2) * s, 34 * s, LILIN, .2 * j.a);
        x.fillStyle = rgba(LILIN, .1 + .6 * j.a); R(a, b, w, h);
        x.fillStyle = rgba(GELAP, .9);
        if (!pintu) { R(a + w / 2 - 1, b, 2, h); R(a, b + h / 2 - 1, w, 2); }
      });
    }

    function gambarAnak(px, dasar, s, m, a, nengok) {
      x.save(); x.translate(px, dasar); x.scale(s, s);
      x.fillStyle = rgba("3,9,10", .95 * a);
      x.beginPath(); x.moveTo(-9, -44); x.lineTo(9, -44); x.lineTo(13, -16); x.lineTo(-13, -16); x.fill();   // baju
      x.fillRect(-8, -18, 6, 20); x.fillRect(2, -18, 6, 20);                                              // kaki
      x.fillRect(-14, -42, 5, 24); x.fillRect(9, -42, 5, 24);                                             // tangan
      x.rotate(nengok);
      x.beginPath(); x.arc(0, -54, 11, 0, Math.PI * 2); x.fill();
      if (m === 1) { x.fillRect(-14, -62, 28, 4); x.beginPath(); x.arc(0, -61, 10, Math.PI, 0); x.fill(); }
      if (m === 2) { x.beginPath(); x.arc(0, -56, 13, Math.PI * .95, Math.PI * .05); x.fill(); }
      x.fillStyle = rgba(PUCAT, .9 * a);
      x.beginPath(); x.arc(-4, -54, 1.5, 0, Math.PI * 2); x.arc(4, -54, 1.5, 0, Math.PI * 2); x.fill();
      x.restore();
    }

    function gambarSosok(px, py, s, kanan, a, t) {
      x.save(); x.translate(px, py); x.scale(kanan ? s : -s, s); x.rotate(.1);
      cahaya(0, 10, 95, PUCAT, .13 * a);
      const o = i => Math.sin(t * 2.2 + i) * 6;
      x.fillStyle = rgba(PUCAT, .42 * a);                                     // gaun panjang sobek di bawah
      x.beginPath(); x.moveTo(-9, -24); x.quadraticCurveTo(-20, 20, -44 + o(0), 84);
      x.lineTo(-30 + o(1), 74); x.lineTo(-22 + o(2), 94); x.lineTo(-10 + o(3), 76); x.lineTo(2 + o(4), 90); x.lineTo(10, 66);
      x.quadraticCurveTo(14, 16, 9, -24); x.fill();
      x.strokeStyle = rgba(PUCAT, .42 * a); x.lineWidth = 5; x.lineCap = "round"; // tangan ngejulur
      x.beginPath(); x.moveTo(7, -16); x.quadraticCurveTo(24, -8, 38, -12 + o(1) * .5); x.stroke();
      x.fillStyle = rgba(PUCAT, .6 * a); x.beginPath(); x.ellipse(1, -36, 8, 10, 0, 0, Math.PI * 2); x.fill();
      x.fillStyle = rgba("3,9,10", .92 * a);                                  // rambut panjang nutup setengah muka
      x.beginPath(); x.moveTo(6, -46); x.quadraticCurveTo(-6, -54, -12, -40);
      x.quadraticCurveTo(-18, -8, -30 + o(2), 26); x.lineTo(-18 + o(3) * .6, 18); x.lineTo(-12 + o(4) * .5, 30);
      x.quadraticCurveTo(-4, 0, 0, -30); x.quadraticCurveTo(0, -42, 6, -46); x.fill();
      x.beginPath(); x.arc(5, -36, 1.5, 0, Math.PI * 2); x.fill();
      x.restore();
    }

    return (dt, t) => {
      const lebar = W > 900, s = Math.max(.95, Math.min(1.7, W / 560)), dasar = H - 34;
      const bx = W * .82, by = H * .13, br = Math.max(34, Math.min(W, H) * .08);
      x.fillStyle = rgba("2,8,10", .34); x.fillRect(0, 0, W, H);              // malam lebih pekat
      cahaya(bx, by, br * 3.6, PUCAT, .16);
      x.fillStyle = rgba(PUCAT, W > 900 ? .26 : .15); x.beginPath(); x.arc(bx, by, br, 0, Math.PI * 2); x.fill();
      x.fillStyle = rgba(GELAP, .14); x.beginPath(); x.arc(bx - br * .3, by - br * .2, br * .22, 0, Math.PI * 2); x.arc(bx + br * .3, by + br * .32, br * .15, 0, Math.PI * 2); x.fill();

      for (const p of abu) {
        p.y -= p.v * dt * 60; p.x += Math.sin(t * .8 + p.f) * .0003;
        if (p.y < -.02) { p.y = 1.02; p.x = acak(0, 1); }
        x.fillStyle = rgba(p.m ? MERAH : PUCAT, .2 + .3 * Math.abs(Math.sin(t + p.f)));
        x.beginPath(); x.arc(p.x * W, p.y * H, p.r, 0, Math.PI * 2); x.fill();
      }

      if (!sosok) {
        tunggu -= dt;
        if (tunggu <= 0) sosok = { t: 0, dur: acak(9, 13), kanan: Math.random() < .5, y: H * acak(.14, .34) };
      } else {
        sosok.t += dt;
        const u = sosok.t / sosok.dur, px = sosok.kanan ? -70 + u * (W + 140) : W + 70 - u * (W + 140);
        const samar = .55 + .45 * Math.sin(t * 1.9) * Math.sin(t * .7 + 1);  // muncul-ilang
        gambarSosok(px, sosok.y + Math.sin(t * 1.1) * 14, s * .85, sosok.kanan, Math.max(.12, samar), t);
        if (u >= 1) { sosok = null; tunggu = acak(4, 8); }
      }

      rumah(lebar ? W * .18 : W * .5, dasar - 6, lebar ? Math.min(1.7, W / 1000) : Math.max(1.05, W / 430), dt);  // layar lebar: di samping kolom tombol
      x.fillStyle = rgba("3,10,12", .96);                                     // tanah
      x.beginPath(); x.moveTo(0, H); for (let px = 0; px <= W + 10; px += 10) x.lineTo(px, dasar - Math.sin(px / 90) * 5 - Math.sin(px / 31) * 2); x.lineTo(W, H); x.fill();

      fase = (fase + dt) % 16;                                                // lima anak: muncul satu-satu, diem, ilang bareng
      for (const n of anak) {
        const a = Math.max(0, Math.min(1, (fase - 1.5 - n.i * .7) / .9)) * Math.max(0, Math.min(1, (14 - fase) / .5));
        if (a > 0) gambarAnak((lebar ? W * .82 : W / 2) + (n.i - 2) * Math.min(62, W * .15), dasar + 8, s * n.s, n.m, a, Math.sin(t * .6 + n.i * 1.7) * .09);
      }

      for (const k of kabut) {
        k.x += k.v * dt; if (k.x > 1.3) k.x = -.3; if (k.x < -.3) k.x = 1.3;
        cahaya(k.x * W, k.y * H, k.r * Math.max(320, Math.min(W, H)), PUCAT, k.a);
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

  const gambar = ({ sihir, energi, gurun, horor, bioskop }[tema] || bioskop)();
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
