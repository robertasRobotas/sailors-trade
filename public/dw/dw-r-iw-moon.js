/*
  Renderer: iw-moon ("Moon landing" icon widget).
  A cream rocket comes down tail first onto the moon as the cart grows. Each tier
  is a height on the scale at the right, the last one is the ground. Close to it
  the legs fold out and dust blows aside; at the top tier the rocket stands, its
  flame goes out and a white flag with the Earth on it goes up. Taking things out of the cart lifts it again.
  The mini badge is the same landing seen through a round window.
  Drawn by the shared art host in dw-core.js (DiscountWidgets.art).
*/
(function () {
  const NAME = "iw-moon";
  const INK = "#23243A", BG = "#FBF4E4";
  const SKY = "#1B2150", CORAL = "#E4553F", GOLD = "#F6B92B", CREAM = "#FFF6E3";
  const FR = "'Fraunces',Georgia,serif";
  const W = 212, H = 206;
  // The rocket's feet go from START to GROUND; the scale is a line at SCALE.
  const START = 66, GROUND = 166, SCALE = 146;
  const DOTS = [[22, 78, 1.1], [58, 22, 1.4], [112, 16, 1], [128, 70, 1.2], [18, 128, 1.3], [136, 124, 1], [194, 22, 1.3], [44, 104, 0.9], [120, 104, 0.9], [160, 12, 1]];
  const CRATERS = [[34, 188, 13, 4.5], [122, 184, 10, 3.2], [172, 199, 14, 4], [74, 199, 9, 2.6]];
  const CONFETTI = [CORAL, GOLD, INK, "#7FC8F8", "#B9C0E8"];

  const CSS = `
.dwa-${NAME} .dwa-card{position:relative;box-sizing:border-box;width:240px;padding:12px 14px;display:flex;flex-direction:column;gap:6px;border-radius:24px;box-shadow:0 2px 0 rgba(75,69,53,.06),0 22px 44px rgba(75,69,53,.16);color:${CREAM};font:500 14px/normal 'DM Sans',system-ui,sans-serif;text-align:left}
.dwa-${NAME} .dwa-conf{position:absolute;left:0;top:0;width:0;height:0;pointer-events:none;z-index:30}
.dwa-${NAME} .dwa-conf span{position:absolute}
.dwa-${NAME} .dwa-head{display:flex;align-items:flex-start;justify-content:space-between;padding:2px 2px 0;position:relative;z-index:2}
.dwa-${NAME} .dwa-now{font-family:${FR};font-weight:700;font-size:30px;line-height:1.08;transform-origin:left center;white-space:nowrap}
.dwa-${NAME} .dwa-now.is-zero{font-size:18.6px}
.dwa-${NAME} .dwa-sub{margin-top:3px;font-size:10px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;opacity:.75}
.dwa-${NAME} .dwa-x{width:26px;height:26px;margin:-2px -2px 0 0;display:flex;align-items:center;justify-content:center;flex:none}
.dwa-${NAME} .dwa-x:hover{opacity:.7}
.dwa-${NAME} .dwa-stage{position:relative;width:${W}px;height:${H}px;}
/* Background off: the land is cut to the drawing's own box, not the card. */
[data-dw-root][data-nobg] .dwa-${NAME} .dwa-land{clip-path:url(#dwa-${NAME}-land)}
[data-dw-root][data-nobg] .dwa-${NAME} .dwa-card{color:${INK}}
[data-dw-root][data-nobg] .dwa-${NAME} .dwa-foot :is(b,.dwa-max){color:#C23F2B}
.dwa-${NAME} .dwa-lbl{position:absolute;left:${SCALE + 10}px;padding:0 6px;border-radius:9px;white-space:nowrap;font-family:${FR};font-weight:700;font-size:12px;line-height:17px;background:#D5D9F2;color:${INK};transform-origin:left center}
.dwa-${NAME} .dwa-lbl.is-sm{font-size:10px;line-height:13px;padding:0 5px}
.dwa-${NAME} .dwa-lbl.is-on{background:${CREAM}}
.dwa-${NAME} .dwa-lbl.is-cur{background:${CORAL};color:#FFF}
.dwa-${NAME} .dwa-foot{position:relative;color:${INK};height:40px;display:flex;flex-direction:column;justify-content:center;padding:0 2px;font-size:11px;line-height:1.4}
.dwa-${NAME} .dwa-foot :is(b,.dwa-max){color:#8A2314}
.dwa-${NAME} .dwa-big{font-family:${FR};font-weight:700;font-size:19px;line-height:1.05;font-variant-numeric:tabular-nums}
.dwa-${NAME} .dwa-max{font-family:${FR};font-weight:700;font-size:16px;line-height:1.1}
.dwa-${NAME} .dwa-mbadge{position:relative;width:84px;height:88px;flex:none}
.dwa-${NAME} .dwa-mbadge>svg{position:absolute;left:0;top:0;overflow:visible}
.dwa-${NAME} .dwa-mlbl{position:absolute;left:50%;top:69px;min-width:34px;padding:2px 7px;box-sizing:border-box;border-radius:10px;background:${CORAL};color:#FFF;text-align:center;white-space:nowrap;font-family:${FR};font-weight:700;font-size:13px;line-height:15px;box-shadow:0 0 0 2px ${BG}}
`;

  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const smooth = (v) => v * v * (3 - 2 * v);

  // The rocket, 56 high, standing on its feet at 0,0. `legs` and `fire` are 0..1.
  function rocket(f, t, legs, fire) {
    const spread = 9 + 9 * legs, foot = -5 + 5 * legs;
    const long = fire * (17 + 3 * Math.sin(t * 0.031) + 2 * Math.sin(t * 0.053));
    const flame = (w, l, color) => `<path d="M${-w} -9 Q${f(-w * 0.9)} ${f(-9 + l * 0.55)} 0 ${f(-9 + l)} Q${f(w * 0.9)} ${f(-9 + l * 0.55)} ${w} -9 Z" fill="${color}"/>`;
    const leg = (d) => `<path d="M${6 * d} -15 L${f(spread * d)} ${f(foot - 1.5)} M${f((spread - 3) * d)} ${f(foot - 1)} H${f((spread + 3) * d)}" fill="none" stroke="#8D95C4" stroke-width="2.4" stroke-linecap="round"/>`;
    return `${long > 0.5 ? flame(6, long, GOLD) + flame(3.4, long * 0.6, "#FFF1C2") : ""}${leg(-1)}${leg(1)}
<path d="M-9 -30 Q-18 -24 -17 -11 L-8 -15 Z M9 -30 Q18 -24 17 -11 L8 -15 Z" fill="${CORAL}" stroke="${INK}" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M-5.5 -13 H5.5 L7 -8 H-7 Z" fill="#5C6494" stroke="${INK}" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M0 -58 C11 -48 13 -29 8 -12 H-8 C-13 -29 -11 -48 0 -58 Z" fill="${CREAM}"/>
<path d="M3 -55 C11 -46 13 -29 8 -12 H3 C7 -28 7 -44 3 -55 Z" fill="#E6D8BC"/>
<path d="M0 -58 C5 -53.5 8 -48 9.4 -42 Q0 -38.5 -9.4 -42 C-8 -48 -5 -53.5 0 -58 Z" fill="${CORAL}"/>
<path d="M0 -58 C11 -48 13 -29 8 -12 H-8 C-13 -29 -11 -48 0 -58 Z" fill="none" stroke="${INK}" stroke-width="1.4"/>
<circle cx="0" cy="-30" r="5.2" fill="#7FC8F8" stroke="${INK}" stroke-width="1.6"/><path d="M-2.6 -31 Q-1.8 -33 0.4 -33.2" fill="none" stroke="#FFF" stroke-width="1.3" stroke-linecap="round"/>`;
  }

  const earth = (f, x, y, r) => `<g transform="translate(${x} ${y}) scale(${f(r / 14)})"><circle r="14" fill="#4FA3E3"/><path d="M-9 -9 Q-2 -14 3 -9 Q1 -4 -4 -3 Q-6 2 -11 0 Q-13 -5 -9 -9 Z M2 1 Q9 -3 12 2 Q10 9 4 11 Q0 6 2 1 Z" fill="#6CC08B"/><path d="M4 -13.4 A14 14 0 0 1 -6 12.6 A17 17 0 0 0 4 -13.4 Z" fill="${INK}" opacity=".16"/></g>`;

  // A white flag with the Earth in the middle, that grows out of the ground at 0,0 as `up` goes from 0 to 1.
  function flag(f, t, up) {
    if (up <= 0) return "";
    const w = (n) => Math.sin(t * 0.004 + n) * 1.2;
    const top = `M0 -40 Q7 ${f(-43 + w(0))} 14 -40 T28 ${f(-40 + w(1))}`;
    return `<g transform="scale(1 ${f(up)})"><path d="M0 0 V-41" stroke="#8D95C4" stroke-width="2" stroke-linecap="round"/><path d="${top} V${f(-21 + w(1))} Q21 ${f(-18 + w(1))} 14 -21 T0 -21 Z" fill="#FFF" stroke="${INK}" stroke-width="1.2" stroke-linejoin="round"/>${earth(f, 14, f(-30.5 + w(0.5) * 0.4), 6.6)}</g>`;
  }

  // Dust blown aside under the flame, `power` 0..1.
  function dust(f, t, power) {
    let o = "";
    if (power <= 0.02) return o;
    for (let i = 0; i < 10; i++) {
      const q = (t / 900 + i * 0.37) % 1, d = i % 2 ? 1 : -1;
      o += `<circle cx="${f(d * (8 + q * (26 + (i % 3) * 6)))}" cy="${f(-1 - q * (3 + (i % 4) * 2.5))}" r="${f(2 + q * 3.4)}" fill="#C9CDE6" opacity="${f(power * 0.8 * (1 - q))}"/>`;
    }
    return o;
  }

  // The scene is painted to the card's edges and 22px past them, in stage units; it
  // hangs from the card's bottom edge. .dwa-bg parts go when the background is off.
  const layer = (art) => `<svg class="dwa-fill" viewBox="-36 -134 284 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${art}</svg>`;

  function confetti(s, k, x0, width, y0, n) {
    const age = s.burst ? s.burst.age : 1e9;
    if (!s.top || age > 2600 || s.reduceMotion) return "";
    let o = "";
    for (let i = 0; i < n; i++) {
      const r = (j) => k.rnd(i, j), a = Math.max(0, age - r(1) * 120);
      const x = x0 + r(2) * width + (r(3) - 0.5) * 0.26 * a, y = y0 - (0.2 + r(4) * 0.3) * a + 0.00028 * a * a;
      const size = 5 + r(5) * 4;
      o += `<span style="left:${x.toFixed(1)}px;top:${y.toFixed(1)}px;width:${size.toFixed(1)}px;height:${(size * (i % 3 ? 1.4 : 1)).toFixed(1)}px;border-radius:${i % 3 ? 2 : 9}px;background:${CONFETTI[i % CONFETTI.length]};opacity:${clamp((2600 - age) / 700).toFixed(2)};transform:rotate(${(r(6) * 360 + a * (r(7) - 0.5) * 0.7).toFixed(0)}deg) scaleX(${Math.cos(a * 0.008 + i).toFixed(2)})"></span>`;
    }
    return o;
  }

  const pop = (s, i, much) => (s.burst && s.burst.index === i && s.burst.age < 520 ? 1 + much * Math.sin((Math.PI * s.burst.age) / 520) : 1).toFixed(3);

  function mount(root, ctx) {
    const n = ctx.tiers.length, gap = Math.min(20, (GROUND - START) / n);

    // How far the rocket has settled: 0 flying, 1 standing with the flag up.
    let level = null, drawnAt = 0, busy = false;
    function landed(s) {
      const goal = s.maxed ? 1 : 0, dt = clamp(s.t - drawnAt, 0, 100);
      drawnAt = s.t;
      if (level === null || s.reduceMotion) level = goal;
      else level = goal ? Math.min(1, level + dt / 1300) : Math.max(0, level - dt / 300);
      busy = level !== goal;
      return level;
    }

    // Everything about the flight that the card and the badge share.
    function flight(s) {
      const down = clamp((s.y(s.shown) || 0) / (GROUND - START)), high = 1 - down, on = landed(s);
      const calm = Math.min(1, high * 5); // no drifting right above the ground
      return {
        down, on, high,
        drift: Math.sin(down * 7) * 13 * high,
        tilt: Math.cos(down * 7) * -7 * calm * high + Math.sin(s.t * 0.0016) * 1.6 * calm,
        bob: Math.sin(s.t * 0.0022) * 1.8 * calm,
        legs: smooth(clamp((down - 0.6) / 0.25)),
        fire: 1 - clamp(on * 5),
        dust: clamp(1 - high * 4) * (1 - clamp(on * 1.6)),
        flag: smooth(clamp((on - 0.35) / 0.65)),
      };
    }

    function render(s, k) {
      const { f, esc, out3 } = k, F = flight(s);
      const y = START + F.down * (GROUND - START), age = s.burst ? s.burst.age : 1e9;
      const sm = gap < 18, every = Math.ceil(14 / gap);
      let marks = "", labels = "";
      s.tiers.forEach((x, i) => {
        const ty = START + x.y;
        marks += `<path d="M${SCALE - 4} ${f(ty)} H${SCALE + 5}" stroke="${x.reached ? CORAL : "#8D95C4"}" stroke-width="2.2" stroke-linecap="round"/>`;
        if ((n - 1 - i) % every && !x.current && !x.next) return;
        labels += `<span class="dwa-lbl${sm ? " is-sm" : ""}${x.current ? " is-cur" : x.reached || x.next ? " is-on" : ""}" style="top:${f(ty - (sm ? 6.5 : 8.5))}px;transform:scale(${pop(s, i, 0.35)})">${esc(x.label)}</span>`;
      });
      const stars = DOTS.map(([a, b, r], i) => `<circle cx="${a}" cy="${b}" r="${r}" fill="#FFF" opacity="${f(0.65 + 0.35 * Math.sin(s.t * 0.002 + i * 2))}"/>`).join("");
      const craters = CRATERS.map(([a, b, w, h]) => `<ellipse cx="${a}" cy="${b}" rx="${w}" ry="${h}" fill="#9EA5CB"/><ellipse cx="${a}" cy="${b + 1.2}" rx="${w - 1.5}" ry="${h - 1.2}" fill="#AEB4D6"/>`).join("");
      const foot = s.next
        ? `<span class="dwa-big">${esc(s.money(s.remaining))} more</span><span>${s.index === n - 2 ? "touchdown at" : "closer at"} <b>${esc(s.next.label)}</b></span>`
        : `<span class="dwa-max">Touchdown! Best price</span><span>best price unlocked</span>`;
      const fade = s.burst ? clamp((age - 120) / 480) : 1;
      return `<div class="dwa-card dwa-clear">${layer(`<defs><clipPath id="dwa-${NAME}-land"><rect width="${W}" height="${H}" rx="22"/></clipPath></defs><g class="dwa-land"><rect class="dwa-bg" x="-40" y="-190" width="292" height="500" fill="${SKY}"/><g class="dwa-bg">${stars}</g><g class="dwa-bg" fill="#FFF"><circle cx="150" cy="-36" r="1.4"/><circle cx="176" cy="-16" r="1.1"/><circle cx="160" cy="-6" r="1"/><circle cx="-6" cy="44" r="1.3"/><circle cx="-9" cy="92" r="1"/><circle cx="219" cy="46" r="1.2"/><circle cx="222" cy="8" r="1"/></g>${earth(f, 30, 34, 15 - 4 * F.down)}
<circle cx="84" cy="366" r="200" fill="#C9CDE6"/><circle cx="84" cy="372" r="200" fill="#B9BEDD"/>${craters}<g class="dwa-bg" fill="#A7ADD0"><ellipse cx="196" cy="238" rx="16" ry="5"/><ellipse cx="-8" cy="207" rx="9" ry="3"/><ellipse cx="150" cy="258" rx="12" ry="3.4"/></g>
<path d="M${SCALE} ${START - 4} V${GROUND}" stroke="#8D95C4" stroke-width="1.6" stroke-dasharray="1 5" stroke-linecap="round"/>${marks}
<path d="M${SCALE - 4} ${f(y)} l-8 -4.6 v9.2 Z" fill="${GOLD}"/>
<ellipse cx="${f(84 + F.drift * 0.5)}" cy="${GROUND + 1.5}" rx="${f(10 + 10 * F.down)}" ry="2.6" fill="${INK}" opacity="${f(0.1 + 0.3 * F.down)}"/>
<g transform="translate(32 173)">${flag(f, s.t, F.flag)}</g>
<g transform="translate(${f(84 + F.drift)} ${f(y + F.bob)}) rotate(${f(F.tilt)})">${rocket(f, s.t, F.legs, F.fire)}</g>
<g transform="translate(84 ${GROUND})">${dust(f, s.t, F.dust)}</g></g>`)}
<div class="dwa-conf">${confetti(s, k, 20, 200, 90, 50)}</div>
<div class="dwa-head"><div><div class="dwa-now${s.current ? "" : " is-zero"}" style="transform:scale(${s.current ? pop(s, s.index, 0.18) : 1})">${s.current ? "" : "Unlock "}${esc((s.current || s.tiers[0]).label)} off</div><div class="dwa-sub">Closer to the moon</div></div>
<span class="dwa-x" data-dwa-close><svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M1.5 1.5 L10.5 10.5 M10.5 1.5 L1.5 10.5"/></svg></span></div>
<div class="dwa-stage">${labels}</div>
<div class="dwa-foot" style="opacity:${f(fade)};transform:translateY(${f(6 * (1 - out3(fade)))}px)">${foot}</div>
</div>`;
    }

    // Closed: the landing through a round window, the discount below.
    function mini(s, k) {
      const { f, esc } = k, F = flight(s), id = `dwa-${NAME}-w`;
      return `<span class="dwa-mbadge"><svg width="84" height="84" viewBox="0 0 84 84" aria-hidden="true"><defs><clipPath id="${id}"><circle cx="42" cy="40" r="36"/></clipPath></defs>
<circle cx="42" cy="40" r="38.5" fill="${CREAM}" stroke="${INK}" stroke-width="1.4"/>
<g clip-path="url(#${id})"><circle cx="42" cy="40" r="36" fill="${SKY}"/><g fill="#FFF"><circle cx="24" cy="38" r="1"/><circle cx="60" cy="20" r="1.2"/><circle cx="66" cy="42" r="1"/><circle cx="30" cy="13" r=".9"/></g>${earth(f, 20, 25, 7 - 2 * F.down)}
<circle cx="42" cy="137" r="76" fill="#C9CDE6"/><ellipse cx="24" cy="68" rx="6" ry="2" fill="#9EA5CB"/><ellipse cx="60" cy="67" rx="5" ry="1.6" fill="#9EA5CB"/>
<g transform="translate(17 65) scale(.56)">${flag(f, s.t, F.flag)}</g>
<g transform="translate(${f(42 + F.drift * 0.35)} ${f(38 + F.down * 23.5 + F.bob * 0.5)}) rotate(${f(F.tilt)}) scale(.6)">${rocket(f, s.t, F.legs, F.fire)}</g>
<g transform="translate(42 61.5) scale(.6)">${dust(f, s.t, F.dust)}</g></g></svg>
<span class="dwa-conf">${confetti(s, k, 14, 56, 40, 24)}</span>
<span class="dwa-mlbl" style="transform:translateX(-50%) scale(${s.current ? pop(s, s.index, 0.2) : 1})">${s.current ? esc(s.current.label) : "0%"} off</span></span>`;
    }

    window.DiscountWidgets.art.mount(root, ctx, {
      name: NAME,
      css: CSS,
      fonts: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=DM+Sans:wght@500;700&display=swap",
      base: 0,
      span: GROUND - START,
      minGap: gap,
      idleMs: 50,
      busy: () => busy,
      render,
      mini,
      pill: () => ({ fill: CORAL, text: INK }),
    });
  }

  window.DiscountWidgets.register(NAME, { mount });
})();
