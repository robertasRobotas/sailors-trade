/*
  Renderer: cl-gift ("The unrolling ribbon", fashion and gifts).
  A roll of satin ribbon unrolls towards a gift box as the cart fills. The box
  opens when the top tier is reached. Closed, the same scene is the badge.
  Drawn by the shared art host in dw-core.js (DiscountWidgets.art).
*/
(function () {
  const INK = "#3A1A16";
  const RED = "#A3182D";
  const SERIF = "'Newsreader',Georgia,serif";

  // The pictures are backgrounds, so redrawing a frame never reloads them.
  const PICTURES = `
.dwa-cl-gift .dwa-ribbon i{background-image:url(data:image/webp;base64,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)}
.dwa-cl-gift .is-mini .dwa-ribbon i{background-image:url(data:image/webp;base64,UklGRkIGAABXRUJQVlA4WAoAAAAQAAAAwwAAMwAAQUxQSKkCAAARGTIBi+HUv/FCRPR/AqK7OSjRtm1qj+5nxGy5ZdtOz7btpGnbtpOe0SrbdjVtuz687/f/v+iUq/a9577zIiZgAlT8eZ/gRxkTF+NFwLAJE86jABwA1gB0DoI0kJIlkiFirSONrRVmbfkWhVVUjkkynknwY5hZvIgo5qAABXkA5CAImrNSrE5jhxVYLXl+I2miYS2ztcza/iqPS+VUkGQMykMcTAUVVRETkRDHbCpKMFHKnZr2G5/9X1j5mfmJ/lGKFhFrffODasKK3NQf7njOEi15coI0EOJFKB5HMJR7ZsYNRWp7W3l33L29h9qKYIldSDccig14WkeEe4YuDg28JoZsKS2g5FXWIttKG5Qi7BVNEe1VbTlKgXaeE0AyR2fPU0q910Ik48VQ+qQ31UewDzT0qzKgn/sEkCtPPw9Bmc+aiFznTIKyV/WOmoj1hUa+4QKGu4hYw1wBV68biFQ8DNyt7W3lEeo7zXzEJcxxCKFmOg6uP64bMj2qF/wOeERv7s1yBOg83Ulu1fGW8gj1nSY+4dJ1AymUvmw4d+xFoPUwV7hR1btqINZnGvmOC6dNplDbTFW2fu4TQK48fT2sLAlvqwf0fk8jvynDLkuA4nstVrp2FlJI7ujkBaUJOSGEZnhdG1mlWKo5UH2lDUpqYAWQPaWFEgIuiKEbXqSLm6MthfJzFFPHViD9D2opckB5dyfHL372Ey8nS0Ee/lVahjiKCXEoCEBQWFSEBzZsRBhgBhiMO+VD1xUZJCmGmRMi2DDEiEDgQeDFsWE2RgAjSg7yIACQHB2kIVpLFpAnw6GtFrFI+Y3/iwxrbZr9mf7Fr4z8RGtfuQOjImBCEBakgJEDeJ7EeJ6IiBfhiUhAnix25GgoGXBYSUGar63PYwQUyfMzkJ7xb+oAVlA4IHIDAAAQGACdASrEADQAPlUkjkUjoiEV2o4MOAVEpuA15lyoV7xw0KZwD9Vf1J9+rTFOfU9kTFoDvcZUDPhzBLQgcJWLewvBQo/+SuluxYLvh8fNhgVv5SV8E+mD2TNB3bQpzvfwUDEBx+0ZFutYKiRW5ht75NYMrRLPGv4GWjTE6OiqnOmH7ggTq932PVWHXS5DXjBi8d2VoOjsjrplNCSgAweUfTn5B4xoS26A8hsVZu6jucAP1793lp6xMq7YlkmWtIyUHRm4i1MxFQAA/tEnc6lUBrMZxHKuTDBw+FCXnhvTDadm7odwiTblE6BVLv/vi6Vv9p4/X/Bt54FG/Xnmmz/OGDKNHv5O/ow91W0A20y2paU7veXD8jbYdeinJXpsFeFC8I6e53M8JpsKJPmtJzX6lq/ULwQMf/NwYfYP0IFwoAIygPPgNksTlMyPVmp0k5KGNARa1l5R1uI8bpe7p/1Ts75o7Ty+UFdVmU5erWBG3j41vy3Dimu6D/8Zto4yb9MUe/CxUCJeOJVkEZZ4PA0uw+pn1TUz9UA/PD8B12C2yrRM6JFOkbPdAAwmez4ysCZjDK7pmu1Rlqq4R3l4l0JGKh23wLVckCmbSHMVqGkF/X16Wq/uADgGZkaj2f75nw91W/68I//+018jNHG7jdXs+eUyU/kcl9BOfun/49MKjn9eQ3GdVOSHqO1TVb9d/sKutmBXZTTOfo/9H28sVCxyFRlCK5apxl0GH0z96NX6gIEwsRQwNf5GWE8VtRMC8zFtN7IUVGgxwVUe5MNwEyBhRWGEtmndom52Zozwrv2xPLZ7OmoQqZdwMbAX8F/8LnHVW/oXkhIi6g3x3qK+Hap6QKSX0HMM+JA8umZPhdR5M56XSUp9zp2/jJ9EpJ2RdQ6f9PLXxCFLD5NpJ3e/gld9p2XP5rFU8C2gzWu8hG9TfhtzCE06xrbL/ICJ6eVznS9lCenA+XNC2KDNP3489AcpeJRKIQuBOuBNzgHjdTYhBzSnBPErbp1I6W+6kffDONO4SyV9xvO0TrPZzuv+j7iMPWy8Eu2WAy8RA7urtiuQymw6W2eYu44gyVEFsa1leA8hQQAhOGOiwWZu7kAPNYuUZIPPLRySZa+fmqf94+r3ymj5yHg2bLUTAtQgG+WhZhCC+05g+t1u7iYUAAAAAAAAAAA=)}
.dwa-cl-gift .dwa-box{background-image:url(data:image/webp;base64,UklGRu4KAABXRUJQVlA4WAoAAAAQAAAAxwAAswAAQUxQSCwFAAARoMf8//sk+vzShsYGmwa3IiHFPQnuiexc3LNxr8a6dyGk51ZWUvfgQhyMnBt7g3NjFtYtsY6Ce3CNqYzcL9CQX/P9/MH69je+/e+MiAmAn/7/6f+f/v/frZxhovV3J1+auzGuHbO1i12T4+CxuRX/pBl7q5gqeOgS23U3Uq57lLN6jI591L1n7bK/I+h38tG+Y1oExyhh41PyS70o6pq7h0xDtSwREr0qu6QGpepznU4dH6p4rQYtyrpcgXL4o9i2MDJIkVQ9pm8rLPOhvAov8iwJ7RQkNMmS+7QO5fvfyxmz+6hkTj9mxZE7VaiI3ifH10Tr5UgTOT+z6AtBhSWf7Ttmdufkgus+bct5l4AKzt8/Yh4eLK2OCRuPP+KRDUnZeeuErhLQjTQfuOVB9qwq3rckSiOSoP5z0v78SJBlBWeBJbG9PzjDZOtpp4AMzN/OmNaZUrvYdTkOHlnY58wx9VcBfcNpJMi+FZdSxgUDcJHLsl9ZaYEVEQkR2IW/nTU9FABCjWklPCLiFr8gok+oF5iDOI8vG6ACaJ2U8pcbm7ZSS26sIS9U+Zih4lJKbGsAbsiK42U+bD69jc1BxPrvNRVE6fjbWTPDACB8TpajFimmUlvfgobuL+8qlIo4j5ujVAD68dbLHqRtobaaAiJ6S1/d9yiN225N0AGoR6wueEfQn/RW0Gn44XrxdV4h6u7ajOGg6r9q4f4nXvQ7PRM9RKy9fjbvdr28kdcnV0SpobMx644XRbqR2lK/NHz32/4DT4k8uf+0JuggOM5a6EExr6O20G+IyBdtsRwtl5e6EpsxHFQDVue4CIqd3mwxNCyzmUy532SBuHJXRKmhszHrrhcluYaaUSyIyBeZE1cVVknKU2RN0ANoYy2FKF0ztWkiQkTyOitpRMrlWil4HfuMBgAu0pTjFFDSi6hFi6shbzdHRO8oEUREXLmrhqgBuhozS3iU/kJqw8WHiMSZERsy3lZKROAp2pIUAqBLTPnTjTJppDZUEg1rCk2h7WZlv/OD17F/TgSAesiK4y6CMkovUjKISJxp0aqwJQXulpGy/DVD1QARc2wP61Bu6fWRUsPq80s6cf3W2aub+lG07ZcQgJDxv172oCxPo9ZLaohISndHq1TDU2/UOA7M6w4QNHxNQTlB2Z5CzSADDavPLuwIANBr4aEn9Sjv9MJkAhHJ0wPXq1ABJ1PrKB+KmUStfcCgZ65EalrmGkdNEzBwAQMQ1hpJz8taw+nVBgzVrBVF7ztrRdJzBwyfWWsAvQ+s1YueK2B4FTA8Zy0DvYesFU7PETDcZq3O9IpZqyO9ywFDEWu1p3eJtfT0zgYMpwOGXNbS0jvOWhp62QHDEdbi6O1jLaCfyVLlOfPC/JDBSOTFEWNH8O8OBvI9sU1rA/5vNf7IB5YRHJnjdSDePpZigUW8t3fEaUH0uunH3UzBX7WO0YBUuUFbSnxMUP2XZbgapN5mTsEPZfMUro/iQCZVI3c/JcrkOW3uw4HMdjYV/qcwwqMdkzUgz0FxNpdS1N/ZkqgGeTesueyVu7rL1mgOFFE7IfuzbPH25KEcKGq/5GJBbuqrz24cAIqsm37cLRt1t3bEaUHJuUFbHERy/NXUkUHAgu3mn66STpV90xA1MKRqdFopEd/382siOWDQ0GV2XkTfCsx9gGE1CfvLxfDh+CIDMHD3dZe9fiCvs+eEAjtrJ2R/pkFKD8xsD+zdL/m20BzhkW1yCDC7flauGxHrS9KSWgPrc0Ossa3g/+YCVlA4IJwFAAAwKACdASrIALQAPlUqkkYjoqGhJFSaEHAKiWdu4W8g4Zu8qNDjy62p/GfQb55Gm5c+L7UOQoYALl+NF8PVDn53gj/j625ond3egB+sxEuWdCebV5oHF+0+vNq80Di/afXm1eaBxftPrzZysh9e4vXln2f3npasUpP9rAj3Fs3hOuJV6PS1JI9nxo0oYEPlQBYtfbUSC+Ql2tuD1pKhHbSeN1Blzs3vwwVfw/eTPSJRtnNo/HZiGufPfSIqelyY/wDSU+GqjzbJ57nW1kl6J/+FewFBJU4t6O+HZYlj/L8fXystK+gZffYnDeexBzQup3CjkC4ZTgdZTeJKtME5mI+O1pEU9Vc2LLAbewsYKn9rXAKKb3oxCpnUM2uhmdF8VN9Xc1vQ1tQENDLn7bh9kt2Br/HLFbt5LdwvYwBPmSemGuqngHF+0+vNqqAA/v9SkAAAAAAAAlP6p4snYRMHhzGLnFfdkTWS8MzyNB5k6FC9SJ1hVFM/BDWxTkBXhp6YfcNpEBXL+emW6ngxzqKOh6CNSK7WAaTkZtvxAGHRLGV89GjK7if2UqQCVcUSwSK5zoh1yBiLRrTyHNl2y2z9JgmYRofCEpBIVZ3zf6ObsEHPAbxIOX+qk/zoPKO9yNlKfvWRE7wQd438qEAzu2lzHyeHNXc9Jpg0g+Pd2ptYA5+8Tbkpw2Mt1j/FrVVjSnXGAt0KvIL37PfRGhFfrxCZgrj0YAiAqvtR1u6hnkMulopR2h4TTwE1jHxQ3jWYn3b9JZam+O9LHncrEeuFO9A/rUu4H0GegFRMAZgjgz9BxPFDKvbe2TexsZeehMO1ocbtD1QeWQAnJ/m+TNyMz0C/SSp1x0Rb6ECvKB6wkzqNSYADE4aqwl5K/22tXpcurIK+keoJ7oP1+MLVziyYgGGb7We7ptAT60LThHixSt9WiFThyzeMW+0eQAdqYny5oJ68cofeZEruUh4ICDgqxpsQWTp5rK9CHe3Y/uaGRWDGniVXMl/uJVxE1wPhHeukWpK8/Y03F0lX1tcQ46KOyvIrPnN47JgeLmB5+8TbGqWModuUxAAibpNwHvPVpXCydHnq/pDhMSBrBZUOSFgIVnzjsx+z9q7W5I0lkFpnDCVQoTYrRQtFOwDK42PJLg1EFyfnkkswG5ljVhiKfhFn6usNNPYT+2MWJv5NUBDPQBjQCuo5N/yfmT0mhNlrvpH23DYMKyLFo3XBh3AHzNxD4zFBkFfCWV8nxI266xoll56On0804ssmTD2XvVHgbeek42Nk3xcjxYI/2z5ssfrVWA7EmWOF6NB/mcahuPA7ji0f0sH9XPf/7cPmt8NP6//k3/VzL1cVofgd8N4+yAKrsr3XONOgEy5P2rfZ7eANWoZxlBcjpbofln99a5/X/n7NLBd+mHW80VjX9NV4fE8JHB/Hc0bFC1PQUpWGYgMIVouVp6GOUoy6MZOakKDl2KhEyV2w/OLKdVaddtTBgTbvwTTDE2kR3/MjDvk8jNjUfp4YFdXhnIQ15jPknXHUkH8OZV5nDFB3FcdCrpATlp7h6WwzYCUr1hZLXHsDiC8AvxHxXqmLM8LWpED9MMkp5A8ojAweyJEbXTTVAmWpQ6MfidyZV629ytIXo5/c2f077UvI+9i4WxxXRcxWC/HmHV1nR8xHHfVj2DJCTEEO1hSG4+dxre2CIgdH/2df6Y72A3GvlOrMUIHWLrmARMebtihj3c5NDTZTP9T1z8vTffhmNHqZsp/TdJF3zftc6fJa391lHgYrdcq5Nv+kB7GNVY8mAfdUEbHajqOvnmmNXzH6QvjeIn2Lz9t/UBflGU30vqVRh0rS24xLq1/8zJxjSOu4v3yAAb1SBhq6zniVxP+4M0lPo1DZh2VOXo8bTJiRUSb/86e2D2UK3LAAAAAAAAAAAA==)}
.dwa-cl-gift .dwa-lid{background-image:url(data:image/webp;base64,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)}
`;
  const CSS = `
.dwa-cl-gift .dwa-card{position:relative;box-sizing:border-box;width:468px;padding:20px 16px 14px;background:#FDF6ED;color:${INK};box-shadow:0 3px 18px rgba(58,26,22,.12);font-family:${SERIF};font-weight:400}
.dwa-cl-gift .dwa-x{position:absolute;right:4px;top:4px;width:34px;height:34px;display:flex;align-items:center;justify-content:center;z-index:2}
.dwa-cl-gift .dwa-x:hover{opacity:.6}
.dwa-cl-gift .dwa-title{display:flex;align-items:center;justify-content:center;height:38px;margin:0 14px 4px;text-align:center;letter-spacing:-.5px;white-space:nowrap;font-variant-numeric:lining-nums tabular-nums}
.dwa-cl-gift .dwa-title em{font-style:italic;color:${RED}}
.dwa-cl-gift .dwa-scene{display:block;position:relative;width:436px;height:88px}
.dwa-cl-gift .dwa-scene.is-mini{width:150px;height:50px}
.dwa-cl-gift .dwa-scene>*{position:absolute;display:block;background-repeat:no-repeat;background-size:100% 100%}
.dwa-cl-gift .dwa-rail{height:2px;background:linear-gradient(#E6DED5,#C9C0B7)}
.dwa-cl-gift .dwa-ribbon{left:2px;overflow:hidden}
.dwa-cl-gift .dwa-ribbon i{position:absolute;left:0;top:0;display:block;background-repeat:no-repeat;background-size:100% 100%}
.dwa-cl-gift .dwa-lid{transform-origin:90% 50%}
.dwa-cl-gift .dwa-roll{left:0;top:0;overflow:visible}
.dwa-cl-gift .dwa-scale{position:relative;height:20px;font-size:15px;line-height:20px;font-variant-numeric:lining-nums tabular-nums}
.dwa-cl-gift .dwa-scale span{position:absolute;white-space:nowrap}
@media (max-width:540px){.dwa-cl-gift .dwa-body{zoom:.68}}
@media (max-width:350px){.dwa-cl-gift .dwa-body{zoom:.58}}
${PICTURES}`;

  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));

  // Sizes of the two scenes: the roll goes from x0 to x1 and shrinks from r0 to
  // r1. `top` and `h` place the ribbon, `img` is its picture, `lift` the lid's.
  const BIG = { id: "dwaGiftB", w: 436, H: 88, x0: 38, x1: 336, r0: 18, r1: 3, top: 34, h: 36, crop: 42, img: [348, 42.0], box: 80, boxTop: 6, lift: 9, line: 1.1 };
  const SMALL = { id: "dwaGiftS", w: 150, H: 50, x0: 20, x1: 91, r0: 9, r1: 1.8, top: 20, h: 20, crop: 26, img: [98, 26.0], box: 52, boxTop: 0, lift: 5, line: 0.8 };
  const STOPS = [[0, "#5A0713"], [0.16, "#8E1127"], [0.38, "#C5334A"], [0.6, "#A0152B"], [0.86, "#6D0A1A"], [1, "#480510"]]
    .map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`)
    .join("");

  function mount(root, ctx) {
    let speed = 0; // share of the way per ms

    // The ribbon unrolls at a steady pace instead of gliding to the new total.
    function step(shown, target, dt, max) {
      const goal = Math.min(target, max) / max;
      let at = Math.min(shown, max) / max;
      const want = clamp((goal - at) / 420, -0.00023, 0.00023);
      speed += (want - speed) * Math.min(1, dt / 170);
      at = clamp(at + speed * dt);
      if (Math.abs(goal - at) < 0.0008 && Math.abs(speed) < 0.00002) {
        speed = 0;
        return target;
      }
      // Never past a tier the cart has not reached.
      return Math.min(at * max, Math.max(shown, target));
    }

    // The roll seen a little from above: its side, its top and the wound edge.
    function roll(g, f, x, p, opacity) {
      const K = 0.3, r = Math.sqrt(g.r0 * g.r0 - (g.r0 * g.r0 - g.r1 * g.r1) * p);
      const y = g.top + 2 + r * K, yb = y + g.h - 2, x1 = Math.max(4, x - r - g.h * 0.35);
      const oval = (cy, a, b) => `M${f(x - a)} ${f(cy)} a${f(a)} ${f(b)} 0 1 0 ${f(2 * a)} 0 a${f(a)} ${f(b)} 0 1 0 ${f(-2 * a)} 0 Z`;
      const pitch = (g.r0 * g.r0 - g.r1 * g.r1) / (g.x1 - g.x0) / 2;
      let wound = "";
      for (let t = 0; t < 90; t += 0.35) {
        const q = r - 0.4 - pitch * t;
        if (q < 0.7) break;
        wound += `${t ? "L" : "M"}${f(x + q * Math.sin(t))} ${f(y - q * K * Math.cos(t))}`;
      }
      return `<svg class="dwa-roll" width="${g.w}" height="${g.H}" viewBox="0 0 ${g.w} ${g.H}" aria-hidden="true" style="opacity:${f(opacity)}"><defs><linearGradient id="${g.id}">${STOPS}</linearGradient><linearGradient id="${g.id}s"><stop offset="0" stop-color="#2A0007" stop-opacity="0"/><stop offset="1" stop-color="#2A0007" stop-opacity=".5"/></linearGradient></defs>
<path d="M${f(x1)} ${g.top + 2} H${f(x)} V${g.top + g.h} H${f(x1)} Z" fill="url(#${g.id}s)"/>
<path d="${oval(yb + 1.5, r * 1.25, r * K * 1.25)}" fill="#5B3A28" opacity=".14"/>
<path d="M${f(x - r)} ${f(y)} V${f(yb)} A${f(r)} ${f(r * K)} 0 0 0 ${f(x + r)} ${f(yb)} V${f(y)} Z" fill="url(#${g.id})"/>
<path d="${oval(y, r, r * K)}" fill="#6A0A1A"/>
<path d="${wound}" fill="none" stroke="#D4596A" stroke-width="${g.line}"/></svg>`;
    }

    function scene(s, k, g, small) {
      const f = k.f, p = clamp(s.progress), x = g.x0 + (g.x1 - g.x0) * p;
      const o = s.maxed ? (s.top ? clamp(s.burst.age / 1500) : 1) : 0, open = o * o * (3 - 2 * o);
      // At the end the roll is used up: it fades and the ribbon's end shows.
      const width = x - 2 + open * (g.x1 - x + 20), rollOpacity = clamp(1 - open * 5);
      const box = `right:0;top:${g.boxTop}px;width:${g.box}px;height:${f(g.box * 0.9)}px`;
      return `<span class="dwa-scene${small ? " is-mini" : ""}">
${small ? "" : `<span class="dwa-rail" style="left:${f(width)}px;right:68px;top:71px;opacity:${f(rollOpacity)}"></span>`}
<span class="dwa-ribbon" style="top:${g.top}px;height:${g.crop}px;width:${f(width)}px"><i style="width:${g.img[0]}px;height:${g.img[1]}px"></i></span>
<span class="dwa-box" style="${box}"></span>
<span class="dwa-lid" style="${box};transform:translate(${f(open * g.lift * 0.55)}px,${f(-open * g.lift * 0.8)}px) rotate(${f(open * 15)}deg)"></span>
${rollOpacity ? roll(g, f, x, p, rollOpacity) : ""}
</span>`;
    }

    function render(s, k) {
      const { esc, f } = k;
      const p = clamp(s.progress), left = BIG.x0 + (BIG.x1 - BIG.x0) * p - 30;
      const more = s.next ? `${s.moneyShort(s.remaining)} more for ` : "";
      const reward = s.next ? s.next.label : s.current.label;
      // Free shipping and big currencies make a long line: shrink it to fit.
      const chars = more.length + (/\d/.test(reward) ? reward.length + 5 : 13) + (s.next ? 0 : 9);
      const size = Math.min(32, 405 / (chars * 0.47));
      const nowOpacity = clamp((p - 0.093) / 0.053) * clamp((0.98 - p) / 0.04);
      return `<div class="dwa-card">
<span class="dwa-x" data-dwa-close><svg width="12" height="12" viewBox="0 0 10 10" fill="none" stroke="${INK}" stroke-width=".9"><path d="M1 1 L9 9 M9 1 L1 9"/></svg></span>
<div class="dwa-title" style="font-size:${f(size)}px"><span>${esc(more)}<em>${esc(reward)} off</em>${s.next ? "" : " is yours"}</span></div>
${scene(s, k, BIG, false)}
<div class="dwa-scale"><span style="left:20px">${esc(s.moneyShort(0))}</span><span style="left:${f(left)}px;width:60px;display:flex;justify-content:center;opacity:${f(nowOpacity)}">${esc(s.moneyShort(Math.min(s.shown, s.max)))}</span><span style="right:24px">${esc(s.moneyShort(s.max))}</span></div>
</div>`;
    }

    window.DiscountWidgets.art.mount(root, ctx, {
      name: "cl-gift",
      css: CSS,
      fonts: "https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;1,6..72,400&display=swap",
      render, // nothing moves between cart changes, so no idleMs
      step,
      pill: () => ({ fill: RED, text: INK }),
      mini: (s, k) => scene(s, k, SMALL, true),
    });
  }

  window.DiscountWidgets.register("cl-gift", { mount });
})();
