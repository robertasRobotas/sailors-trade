/*
  Renderer: thermometer ("liquid glass").
  Options: { theme: "default" | "light" | "dark", watermark: boolean }
*/
(function () {
  const HEAT = [
    [0, [47, 107, 255]],
    [0.35, [122, 75, 255]],
    [0.65, [240, 56, 154]],
    [0.85, [255, 74, 61]],
    [1, [240, 36, 36]],
  ];
  const toHex = (rgb) =>
    "#" + rgb.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("");
  const heat = (x) => {
    let i = 0;
    while (i < HEAT.length - 2 && x > HEAT[i + 1][0]) i++;
    const [a, ca] = HEAT[i];
    const [b, cb] = HEAT[i + 1];
    const k = Math.max(0, Math.min(1, (x - a) / (b - a)));
    return ca.map((v, j) => v + (cb[j] - v) * k);
  };
  const shade = (rgb, amt) =>
    rgb.map((c) => Math.max(0, Math.min(255, amt > 0 ? c + (255 - c) * amt : c * (1 + amt))));

  const FONTS =
    "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@600;700&display=swap";
  const MIN_KEY = "discount_thermometer_minimized";

  const markup = (theme, watermark) => `
    <div class="discount-thermometer-widget dtg dtg--${theme}">
      <div class="dtg-confetti" aria-hidden="true"></div>
      <div class="dtg-head">
        <button type="button" class="close-btn" aria-label="Close discount widget">
          <svg width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M2 2l8 8M10 2l-8 8"/></svg>
        </button>
      </div>
      <div class="dtg-scale">
        <div class="dtg-tube">
          <div class="dtg-fill">
            <svg class="dtg-wave" viewBox="0 0 160 10" preserveAspectRatio="none" aria-hidden="true"><path d="M0 5 Q10 0 20 5 T40 5 T60 5 T80 5 T100 5 T120 5 T140 5 T160 5 V10 H0 Z" fill="currentColor"/></svg>
            <div class="dtg-shine"></div>
          </div>
        </div>
        <div class="dtg-ticks"></div>
        <div class="dtg-bulb">
          <span class="dtg-bulb-pct dtg-num">0%</span>
          <span class="dtg-bulb-sub">OFF NOW</span>
        </div>
      </div>
      <div class="dtg-foot" aria-live="polite"><div class="dtg-foot-inner"></div></div>
      ${watermark ? '<div class="watermark">Powered by Discount Widgets</div>' : ""}
    </div>`;

  function mount(root, ctx) {
    const { tiers, money, reduceMotion } = ctx;
    const theme = ["default", "light", "dark"].includes(ctx.options.theme)
      ? ctx.options.theme
      : "default";

    if (!document.querySelector(`link[href="${FONTS}"]`)) {
      const l = document.createElement("link");
      l.rel = "stylesheet";
      l.href = FONTS;
      document.head.appendChild(l);
    }

    root.innerHTML = markup(theme, !!ctx.options.watermark);
    const widget = root.querySelector(".dtg");
    if (ctx.side === "left") widget.classList.add("dw-left");
    widget.style.setProperty("--dt-position-bottom", `${ctx.settings.position_bottom ?? 20}px`);
    widget.style.setProperty("--dt-position-right", `${ctx.settings.position_right ?? 20}px`);

    const scaleEl = widget.querySelector(".dtg-scale");
    const tubeEl = widget.querySelector(".dtg-tube");
    const fillEl = widget.querySelector(".dtg-fill");
    const ticksEl = widget.querySelector(".dtg-ticks");
    const bulbEl = widget.querySelector(".dtg-bulb");
    const currentEl = widget.querySelector(".dtg-bulb-pct");
    const subEl = widget.querySelector(".dtg-bulb-sub");
    let bulbKey = "";
    const textEl = widget.querySelector(".dtg-foot-inner");
    const confettiEl = widget.querySelector(".dtg-confetti");

    let accent = toHex(heat(0));
    let accentLight = toHex(shade(heat(0), 0.4));
    let accentDeep = toHex(shade(heat(0), -0.38));
    const pillColors = () => ({ fill: accent, text: accentDeep });

    // ---------- layout ----------
    const maxThreshold = tiers[tiers.length - 1].threshold;
    const ROW_GAP = 26;
    const BASE = 34;
    const span = Math.max(206, (tiers.length - 1) * ROW_GAP + 10);
    const topPos = BASE + span;
    const tubeH = topPos + 16;
    scaleEl.style.height = tubeH + 56 + "px";
    tubeEl.style.height = tubeH + "px";

    const positions = tiers.map((t) => BASE + (t.threshold / maxThreshold) * span);
    for (let i = 0; i < positions.length; i++) {
      positions[i] = Math.max(positions[i], i ? positions[i - 1] + ROW_GAP : BASE + 14);
    }
    for (let i = positions.length - 1; i >= 0; i--) {
      positions[i] = Math.min(positions[i], i === positions.length - 1 ? topPos : positions[i + 1] - ROW_GAP);
    }

    // Liquid reaches a mark exactly when that tier unlocks.
    const fillFor = (v) => {
      let x0 = 0;
      let y0 = BASE;
      for (let i = 0; i < tiers.length; i++) {
        const x1 = tiers[i].threshold;
        const y1 = positions[i];
        if (v <= x1) return y0 + ((v - x0) / (x1 - x0 || 1)) * (y1 - y0);
        x0 = x1;
        y0 = y1;
      }
      return topPos;
    };

    const rows = tiers.map((tier, i) => {
      const row = document.createElement("div");
      row.className = "dtg-row";
      row.style.bottom = 52 + positions[i] - 11 + "px";
      const label = document.createElement("span");
      label.className = "dtg-label";
      label.innerHTML = ctx.reward(tier.label);
      const mark = document.createElement("span");
      mark.className = "dtg-mark";
      const burst = document.createElement("div");
      burst.className = "dtg-burst";
      row.append(label, mark, burst);
      ticksEl.appendChild(row);
      return { row, burst };
    });

    // ---------- minimize ----------
    const pill = window.DiscountThermometerPill;
    function minimize() {
      widget.classList.add("is-minimized");
      widget.style.top = "auto";
      widget.style.left = "";
      // The admin preview keeps the pill where the card was, so it doesn't jump.
      widget.style.bottom = ctx.preview ? "" : "20px";
      widget.style.right = "";
      widget.style[ctx.side] = ctx.preview ? "" : "20px";
      ctx.storage.set(MIN_KEY, "1");
    }
    widget.querySelector(".close-btn").addEventListener("click", minimize);
    if (ctx.storage.get(MIN_KEY) === "1" && !ctx.preview) {
      minimize();
      if (pill) pill.updateMiniPill({ widget, progress: 0, label: "0%", colors: pillColors() });
    }
    ctx.addDismiss(widget);
    ctx.makeDraggable(widget, {
      canStart: (e) =>
        !widget.classList.contains("is-minimized") &&
        !e.target.closest(".discount-thermometer-minipill"),
    });

    // ---------- effects ----------
    const restart = (el, cls) => {
      el.classList.remove(cls);
      void el.offsetWidth;
      el.classList.add(cls);
    };

    function burstTier(i) {
      if (reduceMotion || !rows[i]) return;
      const { row, burst } = rows[i];
      const top = i === rows.length - 1;
      burst.textContent = "";
      row.classList.add("is-bursting");
      setTimeout(() => row.classList.remove("is-bursting"), 1200);

      const ring = document.createElement("span");
      Object.assign(ring.style, {
        left: "-20px", top: "-13px", width: "36px", height: "22px",
        borderRadius: "13px", border: `2px solid ${top ? "#FFB020" : accent}`,
      });
      burst.appendChild(ring);
      ring.animate(
        [{ opacity: 0.9, transform: "scale(1,1)" }, { opacity: 0, transform: "scale(1.45,1.75)" }],
        { duration: 650, easing: "cubic-bezier(0.33,1,0.68,1)", fill: "forwards" },
      );

      const n = top ? 18 : 12;
      const cols = top ? ["#FF3B3B", "#FFB020", "#FFD84D", "#FF6A3D"] : [accent, accentLight, accentDeep];
      for (let k = 0; k < n; k++) {
        const ang = (k * 360) / n + (k % 2 ? 8 : 0);
        const d = top ? (k % 2 ? 16 : 26) : k % 2 ? 10 : 17;
        const r0 = (ang % 180 === 90 ? 20 : 13) * 1.45;
        const h = top ? 9 : 7;
        const s = document.createElement("span");
        Object.assign(s.style, {
          left: "-1.5px", top: `-${h / 2}px`, width: "3px", height: `${h}px`,
          borderRadius: "2px", background: cols[k % cols.length], opacity: "0",
        });
        burst.appendChild(s);
        s.animate(
          [
            { opacity: 1, transform: `rotate(${ang}deg) translateY(${-r0}px) scaleY(1)` },
            { opacity: 0, transform: `rotate(${ang}deg) translateY(${-(r0 + d)}px) scaleY(0.3)` },
          ],
          { duration: top ? 760 : 600, delay: top ? (k % 3) * 50 : 0, easing: "cubic-bezier(0.33,1,0.68,1)", fill: "forwards" },
        );
      }
      setTimeout(() => (burst.textContent = ""), 1300);
    }

    function confetti() {
      if (reduceMotion) return;
      confettiEl.textContent = "";
      const wr = widget.getBoundingClientRect();
      const br = bulbEl.getBoundingClientRect();
      const ox = br.left - wr.left;
      const oy = br.top - wr.top + 20;
      const cols = ["#FF3B3B", "#FFB020", "#FFD84D", "#2EC4FF", "#7A4BFF", "#FF4FA3", "#22D39A"];
      const rnd = (i, k) => {
        const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
        return v - Math.floor(v);
      };
      for (let i = 0; i < 60; i++) {
        const x0 = ox + 4 + (i % 2 ? 0 : 40 + rnd(i, 1) * 24);
        const vx = (rnd(i, 2) - 0.5) * 0.34;
        const vy = -0.22 - rnd(i, 3) * 0.32;
        const g = 0.00055;
        const w = 4 + Math.round(rnd(i, 7) * 3);
        const h = i % 4 === 0 ? w : w + 4;
        const s = document.createElement("span");
        Object.assign(s.style, {
          left: "0", top: "0", width: `${w}px`, height: `${h}px`,
          borderRadius: i % 4 === 0 ? "50%" : "1.5px", background: cols[i % cols.length],
        });
        confettiEl.appendChild(s);
        const frames = [];
        for (let f = 0; f <= 16; f++) {
          const tt = (f / 16) * 2400;
          const drag = 1 - Math.min(0.55, tt / 3000);
          const x = x0 + vx * tt * drag + Math.sin(tt * 0.006 + i) * 6 * Math.min(1, tt / 400);
          const y = oy + vy * tt + 0.5 * g * tt * tt;
          const rot = rnd(i, 4) * 360 + tt * (0.25 + rnd(i, 5) * 0.4) * (i % 2 ? 1 : -1);
          const flip = Math.cos(tt * (0.008 + rnd(i, 6) * 0.01) + i);
          frames.push({
            offset: f / 16,
            opacity: tt < 1700 ? 1 : Math.max(0, 1 - (tt - 1700) / 700),
            transform: `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${rot.toFixed(0)}deg) scaleX(${flip.toFixed(3)})`,
          });
        }
        s.animate(frames, { duration: 2400, delay: rnd(i, 9) * 90, fill: "both" });
      }
      setTimeout(() => (confettiEl.textContent = ""), 2700);
    }

    // ---------- render ----------
    let target = 0;
    let shown = 0;
    let lastIdx = -1;
    let footKey = "";
    let raf = 0;
    let lastFrame = 0;

    function setFooter(p, animate) {
      const key = p.next ? `n${p.index}` : "max";
      if (p.next) {
        let leftEl = textEl.querySelector(".dtg-left");
        if (key !== footKey || !leftEl) {
          textEl.innerHTML = '<span class="dtg-left dtg-num"></span><span class="dtg-sub">to unlock <b></b></span>';
          textEl.querySelector("b").innerHTML = ctx.reward(`${p.next.label} off`);
          leftEl = textEl.querySelector(".dtg-left");
        }
        const left = money(p.remaining, 2);
        leftEl.textContent = left;
        leftEl.classList.toggle("is-long", left.length > 10);
      } else if (key !== footKey) {
        textEl.innerHTML = '<span class="dtg-max dtg-num">Maxed out</span>';
      }
      if (key !== footKey) {
        if (animate && !reduceMotion) restart(textEl, "is-swapping");
        footKey = key;
      }
    }

    function draw(animate) {
      const p = ctx.progressFor(shown);
      const base = heat(p.progress);
      accent = toHex(base);
      accentLight = toHex(shade(base, 0.4));
      accentDeep = toHex(shade(base, -0.38));
      widget.style.setProperty("--dtg-accent", accent);
      widget.style.setProperty("--dtg-accent-light", accentLight);
      widget.style.setProperty("--dtg-accent-deep", accentDeep);

      fillEl.style.height = Math.round(fillFor(shown)) + "px";
      const now = p.current ? p.current.label : "0%";
      if (now !== bulbKey) {
        bulbKey = now;
        currentEl.innerHTML = ctx.reward(now);
        // Only free shipping so far: a truck, and "SHIPPING" until it is reached.
        const isShipping = p.current ? !/\d/.test(now) : ctx.shippingOnly;
        subEl.innerHTML = !isShipping
          ? /%$/.test(now) ? "OFF NOW" : ctx.reward(`${now} off`).replace(/^[\d.]+% off/, "OFF")
          : p.current ? "FREE NOW" : "SHIPPING";
      }
      rows.forEach(({ row }, i) => {
        row.classList.toggle("is-reached", i <= p.index);
        row.classList.toggle("is-current", i === p.index);
        row.classList.toggle("is-next", i === p.index + 1);
      });
      setFooter(p, animate);

      if (animate && p.index > lastIdx) {
        if (!reduceMotion) {
          restart(rows[p.index].row, "is-popping");
          restart(bulbEl, "is-pulsing");
        }
        burstTier(p.index);
        if (p.index === tiers.length - 1) setTimeout(confetti, 120);
        if (pill && pill.animateMiniPill) pill.animateMiniPill(widget);
      }
      lastIdx = p.index;
    }

    function tick(now) {
      const dt = lastFrame ? Math.min(64, now - lastFrame) : 16;
      lastFrame = now;
      shown += (target - shown) * Math.min(1, dt / 220);
      if (Math.abs(target - shown) < 0.005 * maxThreshold) shown = target;
      draw(true);
      if (shown !== target) raf = requestAnimationFrame(tick);
      else {
        raf = 0;
        lastFrame = 0;
      }
    }

    ctx.onCart((total, info) => {
      target = total;
      if (info.initial || reduceMotion) {
        shown = total;
        draw(false);
      } else if (!raf) {
        raf = requestAnimationFrame(tick);
      }
      if (pill) {
        const p = ctx.progressFor(total);
        pill.updateMiniPill({
          widget,
          progress: Math.max(5, p.progress * 100),
          label: ctx.reward(p.current ? p.current.label : "0%"),
          colors: pillColors(),
          initial: info.initial,
        });
      }
      widget.classList.add("is-loaded");
    });
  }

  window.DiscountWidgets.register("thermometer", { mount });
})();
