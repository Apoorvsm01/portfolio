/* ---------- drawing helpers ---------- */
const PHI = (1 + Math.sqrt(5)) / 2, GOLDEN = 360 * (1 - 1 / PHI);
const rad = d => d * Math.PI / 180, n1 = x => (+x).toFixed(1);
let order = 0;
const at = () => `pathLength="1" style="--i:${order++}"`;
const path = (d, c = "l") => `<path class="${c}" ${at()} d="${d}"/>`;
const line = (x1, y1, x2, y2, c) => path(`M${n1(x1)} ${n1(y1)}L${n1(x2)} ${n1(y2)}`, c);
const circ = (x, y, r, c = "l") => `<circle class="${c}" ${at()} cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}"/>`;
const label = (x, y, t, a = "middle") => `<text x="${n1(x)}" y="${n1(y)}" text-anchor="${a}">${t}</text>`;
const solid = (d, c = "b") => `<path class="f" d="${d}"/>` + path(d, c);
const polar = (cx, cy, r, deg) => [cx + r * Math.sin(rad(deg)), cy - r * Math.cos(rad(deg))];
const arc = (cx, cy, r, a, b, c) => { const p = polar(cx, cy, r, a), q = polar(cx, cy, r, b); return path(`M${p.map(n1)}A${n1(r)} ${n1(r)} 0 ${b - a > 180 ? 1 : 0} 1 ${q.map(n1)}`, c); };
const curve = (fn, from, to, step, c) => { let d = ""; for (let t = from; t <= to + 1e-6; t += step) d += (d ? "L" : "M") + fn(t).map(n1).join(" "); return path(d, c); };

const ART = {
  /* Steering wheel; the coach's voice spreads in gaps of 1, 2, 3, 5 and 8 units. */
  coach() {
    const x = 445, y = 590, u = 17; let o = "";
    o += line(x, 60, x, 860, "g") + line(120, y, 770, y, "g");
    let r = 13; [1, 2, 3, 5, 8].forEach((gap, i) => { r += gap; const w = 44 - i * 3.5; o += arc(x, y, r * u * .86 + 30, -w, w, i % 2 ? "l" : "b"); const p = polar(x, y, r * u * .86 + 30, w + 3.6); o += label(p[0], p[1] + 6, gap); });
    o += circ(x, y, 13 * u, "b") + circ(x, y, 11.2 * u, "b");
    const R = 11.2 * u;
    o += solid(`M${x - R + 2} ${y - 26}C${x - 120} ${y - 40} ${x - 95} ${y - 62} ${x - 60} ${y - 66}H${x + 60}C${x + 95} ${y - 62} ${x + 120} ${y - 40} ${x + R - 2} ${y - 26}L${x + R - 3} ${y + 26}C${x + 130} ${y + 22} ${x + 92} ${y + 44} ${x + 66} ${y + 84}L${x + 40} ${y + R - 5}H${x - 40}L${x - 66} ${y + 84}C${x - 92} ${y + 44} ${x - 130} ${y + 22} ${x - R + 3} ${y + 26}Z`);
    o += circ(x, y, 3 * u, "b") + circ(x, y, 2 * u);
    o += path(`M${x - 8} ${y - 14}a8 8 0 0 1 16 0v14a8 8 0 0 1 -16 0ZM${x - 15} ${y - 2}a15 15 0 0 0 30 0M${x} ${y + 13}v9`, "l");
    [-1, 1].forEach(s => { for (let k = 0; k < 3; k++) o += circ(x + s * (96 + k * 24), y + 2, 7); });
    return o;
  },
  /* Eight test cars parked along a golden spiral, each step out by the same ratio, around one incident. */
  fleet() {
    const cx = 412, cy = 480, r0 = 58, spiral = t => { const r = r0 * PHI ** (t / 90 * .5); return [cx + r * Math.cos(rad(t - 60)), cy + r * Math.sin(rad(t - 60))]; };
    let o = "", cars = "";
    [2, 3, 5, 8].forEach(f => o += circ(cx, cy, f * 46, "g"));
    o += curve(spiral, 0, 655, 4, "l");
    for (let k = 0; k < 8; k++) {
      const t = 90 + k * 78, p = spiral(t), q = spiral(t + 1), a = Math.atan2(q[1] - p[1], q[0] - p[0]) * 180 / Math.PI, s = .44 * PHI ** (k * .272);
      o += line(cx, cy, ...p, "g");
      const w = 1 / s, st = (d, c) => solid(d, c);
      cars += `<g transform="translate(${n1(p[0])} ${n1(p[1])}) rotate(${n1(a)}) scale(${s.toFixed(2)})">${solid("M-88 -26C-90 -40 -78 -44 -62 -45H40C70 -45 90 -34 94 -14V14C90 34 70 45 40 45H-62C-78 44 -90 40 -88 26Z")}${path("M22 -36C34 -20 34 20 22 36L-2 30C6 14 6 -14 -2 -30ZM-52 -34C-60 -16 -60 16 -52 34L-34 28C-39 12 -39 -12 -34 -28ZM-34 -34H8M-34 34H8M30 -45l7 -11h9l-4 11M30 45l7 11h9l-4 -11M84 -30l-14 -6M84 30l-14 6")}</g>`;
    }
    o += cars + solid(`M${cx} ${cy - 30}L${cx + 29} ${cy + 21}H${cx - 29}Z`) + line(cx, cy - 10, cx, cy + 6, "b") + `<circle class="dot" cx="${cx}" cy="${cy + 14}" r="2.8"/>`;
    return o;
  },
  /* A car 21 units long on a turntable 26, 16 and 10 units across, inside a floating window 13 by 8. */
  showroom() {
    const u = 33, ox = 445 - 10.5 * u, gy = 610, X = v => n1(ox + v * u), Y = v => n1(gy - v * u);
    const P = s => s.replace(/(-?[\d.]+),(-?[\d.]+)/g, (_, a, b) => `${X(+a)} ${Y(+b)}`);
    let o = "";
    o += `<rect class="l" ${at()} x="${n1(445 - 8 * u)}" y="${Y(13.4)}" width="${16 * u}" height="${n1(16 * u / PHI)}" rx="38"/>`;
    [13, 8, 5].forEach((r, i) => o += `<ellipse class="${i ? "g" : "l"}" ${at()} cx="445" cy="${gy}" rx="${r * u * .98}" ry="${r * u * .19}"/>`);
    o += path(`M${n1(445 - 13 * u * .98)} ${gy}v20A${13 * u * .98} ${13 * u * .19} 0 0 0 ${n1(445 + 13 * u * .98)} ${gy + 20}v-20`, "l");
    o += solid(P("M0.5,1.5C0.1,2.6 0.1,3.6 0.9,4.15C2.2,4.75 3.2,5.05 4.3,5.45C6.2,6.75 8,7.15 9.9,7.15C12.4,7.15 14,6 15.5,4.8C17.8,4.55 19.8,4.05 20.5,3.1C21,2.4 20.95,1.6 20.4,1.25L18.75,1.05A2.12 2.12 0 0 0 14.5,1.05L6.35,1.05A2.12 2.12 0 0 0 2.1,1.05Z").replace(/A2\.12 2\.12/g, `A${2.125 * u} ${2.125 * u}`));
    o += path(P("M4.9,5.1C6.5,6.25 8.2,6.65 9.9,6.65C11.9,6.65 13.2,5.75 14.4,4.85C11,4.95 8,5.05 4.9,5.1Z"), "b") + path(P("M9.6,6.65C9.35,6 9.3,5.5 9.3,5"), "b");
    o += path(P("M9.3,5C9.1,3.8 9.2,2.6 9.6,1.3M14,4.85C14.5,3.9 14.4,3 13.9,1.9M5.3,5.05C5.2,4.2 5.6,3.4 6.3,2.7M6.8,1.75C9,1.55 12,1.55 14,1.75"), "l") + path(P("M8.1,4.25L8.9,4.25M12.4,4.15L13.2,4.15M1,3.9C1.8,3.9 2.4,3.8 2.9,3.6M20.3,3.2C19.3,3.5 18.5,3.6 17.9,3.6"), "l");
    [4.22, 16.62].forEach(w => { const x = +X(w), y = +Y(1.05); o += `<circle class="f" cx="${x}" cy="${y}" r="${1.78 * u}"/>` + circ(x, y, 1.78 * u, "b") + circ(x, y, 1.32 * u) + circ(x, y, .3 * u, "b"); for (let k = 0; k < 5; k++) { const p = polar(x, y, .34 * u, k * 72), q = polar(x, y, 1.3 * u, k * 72 - 9), s = polar(x, y, 1.3 * u, k * 72 + 9); o += line(...p, ...q) + line(...p, ...s); } });
    const dy = 742; o += line(+X(0), dy, +X(21), dy, "g") + line(+X(0), dy - 7, +X(0), dy + 7, "g") + line(+X(21), dy - 7, +X(21), dy + 7, "g") + line(+X(13), dy - 7, +X(13), dy + 7, "g") + label(+X(6.5), dy + 28, 13) + label(+X(17), dy + 28, 8);
    return o;
  },
  /* A heart from two mirrored golden spirals; the pulse peaks at 5, 8 and 3 units. */
  syncare() {
    const cy = 350, dx = 77, R = 360, tip = 102; let o = "";
    const half = s => t => { const r = R * PHI ** (-t / 90); return [445 + s * (dx + r * Math.cos(rad(tip - t))), cy + r * Math.sin(rad(tip - t))]; };
    [1, -1].forEach(s => { const c = 445 + s * dx; [0, 90, 180].forEach(k => o += circ(c, cy, R * PHI ** (-(tip + k) / 90), "g")); });
    o += line(445, 130, 445, 770, "g");
    [1, -1].forEach(s => { const h = half(s), p = h(62), q = h(61), k = 9, end = [445, 772];
      let d = `M${end.join(" ")}Q${n1(p[0] + (q[0] - p[0]) * k * 2.6)} ${n1(p[1] + (q[1] - p[1]) * k * 2.6)} ${p.map(n1).join(" ")}`; for (let t = 65; t <= 610; t += 3) d += "L" + h(t).map(n1).join(" "); o += path(d, "b"); });
    const y = 548, u = 14;
    o += path(`M60 ${y}H330l14 ${-2 * u}l14 ${2 * u}h20l12 ${2 * u}l22 ${-10 * u}l26 ${13 * u}l18 ${-5 * u}h24q16 ${-3 * u} 32 0H830`, "b");
    [60, 830].forEach(x => o += `<circle class="dot" cx="${x}" cy="${y}" r="5"/>`);
    return o;
  },
  /* Agents hand files along 3, 5 and 8 units of line. Nothing passes the gate until a person says so. */
  ai() {
    const y = 445, u = 24, x0 = 61, gate = x0 + 13.5 * u + 40, end = 829; let o = "";
    o += line(x0, y, end, y, "g") + circ(gate, y, 8 * u, "g") + line(gate, 130, gate, 760, "g");
    [-1, 0, 1].forEach(k => { const cy = y + k * 8 * u; o += path(`M${x0 + 4 * u} ${cy}C${x0 + 8 * u} ${cy} ${gate - 9 * u} ${y} ${gate - 5 * u} ${y}`, k ? "l" : "b"); o += solid(`M${x0} ${cy - 2.5 * u}H${x0 + 3 * u}l${u} ${u}V${cy + 2.5 * u}H${x0}Z`) + path(`M${x0 + 3 * u} ${cy - 2.5 * u}v${u}h${u}M${x0 + 18} ${cy}h${2 * u}M${x0 + 18} ${cy + u}h${1.4 * u}`, "l"); });
    o += solid(`M${gate} ${y - 5 * u}L${gate + 5 * u} ${y}L${gate} ${y + 5 * u}L${gate - 5 * u} ${y}Z`);
    o += circ(gate, y - 1.1 * u, 1.05 * u, "b") + path(`M${gate - 2 * u} ${y + 2.1 * u}a${2 * u} ${2 * u} 0 0 1 ${4 * u} 0`, "b");
    o += line(gate + 5 * u, y, end - 6 * u, y, "b") + circ(end - 3 * u, y, 3 * u, "b") + path(`M${end - 4.3 * u} ${y}l${u} ${u}l${1.7 * u} ${-2 * u}`, "b");
    return o;
  },
};
const art = slug => { order = 0; return `<svg class="bp" viewBox="0 0 890 890" aria-hidden="true">${ART[slug]()}</svg>`; };

