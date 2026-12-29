window.DiscountThermometerPill = (function (existing) {
  const api = existing || {};

  function ensureMiniPill(widget, colors) {
    if (!widget) return null;

    let pill = widget.querySelector(".discount-thermometer-minipill");
    if (!pill) {
      pill = document.createElement("button");
      pill.type = "button";
      pill.className = "discount-thermometer-minipill";
      pill.setAttribute("aria-label", "Open discount widget");
      pill.style.display = "";

      // SVG Ring Structure
      // Same form as minipill (assumed circular or rounded pill)
      // If we want a circle around it, we can reuse the SVG logic from small-circle,
      // but adapted for this pill.

      const ns = "http://www.w3.org/2000/svg";
      const svg = document.createElementNS(ns, "svg");
      svg.setAttribute("class", "discount-thermometer-pill-ring");
      // Viewbox 0 0 100 100 for easy percentage calcs
      svg.setAttribute("viewBox", "0 0 100 100");

      const circleBg = document.createElementNS(ns, "circle");
      circleBg.setAttribute("class", "dt-pill-ring-bg");
      circleBg.setAttribute("cx", "50");
      circleBg.setAttribute("cy", "50");
      circleBg.setAttribute("r", "42.5");
      svg.appendChild(circleBg);

      const circleProg = document.createElementNS(ns, "circle");
      circleProg.setAttribute("class", "dt-pill-ring-progress");
      circleProg.setAttribute("cx", "50");
      circleProg.setAttribute("cy", "50");
      circleProg.setAttribute("r", "42.5");
      // Circumference = 2 * PI * 42.5 ≈ 267.04
      circleProg.setAttribute("stroke-dasharray", "267.04");
      circleProg.setAttribute("stroke-dashoffset", "267.04"); // Start empty
      svg.appendChild(circleProg);

      pill.appendChild(svg);

      const labelSpan = document.createElement("span");
      labelSpan.className = "discount-thermometer-minipill-label";
      labelSpan.textContent = "0%";

      pill.appendChild(labelSpan);
      widget.appendChild(pill);
    }

    if (!pill.__dtBoundClick) {
      pill.addEventListener("click", function (event) {
        event.stopPropagation();
        widget.classList.remove("is-minimized");
        // Back to the merchant's own distances.
        widget.style.top = widget.style.right = widget.style.bottom = widget.style.left = "";
        try {
          window.localStorage.setItem("discount_thermometer_minimized", "0");
        } catch (e) {
          // ignore
        }
      });
      pill.__dtBoundClick = true;
    }

    if (colors && colors.text) {
      pill.style.color = colors.text;
    }

    return pill;
  }

  api.updateMiniPill = function updateMiniPill(options) {
    if (!options || !options.widget) return;
    const widget = options.widget;
    const label = options.label || "0%";
    const colors = options.colors || {};
    const progress =
      typeof options.progress === "number" ? options.progress : 0;

    const pill = ensureMiniPill(widget, colors);
    if (!pill) return;

    const labelEl =
      pill.querySelector(".discount-thermometer-minipill-label") || pill;
    // "10%" with OFF under it, or a truck for free shipping
    const isPercent = /%$/.test(label);
    labelEl.classList.toggle("has-off", isPercent);
    labelEl.innerHTML = isPercent
      ? `${label}<span class="discount-thermometer-minipill-off">OFF</span>`
      : label;

    if (colors.text) {
      pill.style.color = colors.text;
    }

    // Update Progress Ring
    const circleProg = pill.querySelector(".dt-pill-ring-progress");
    if (circleProg) {
      const r = 42.5;
      const c = 2 * Math.PI * r;
      const p = Math.max(0, Math.min(progress, 100));
      const offset = c - (p / 100) * c;
      circleProg.style.strokeDashoffset = offset;

      if (colors.text) {
        circleProg.style.stroke = colors.text;
      }
    }
  };

  api.animateMiniPill = function animateMiniPill(widget) {
    if (!widget) return;
    const pill = widget.querySelector(".discount-thermometer-minipill");
    if (!pill) return;
    const labelEl =
      pill.querySelector(".discount-thermometer-minipill-label") || pill;

    pill.classList.remove("pill-shake");
    if (labelEl) labelEl.classList.remove("pill-bump");

    void pill.offsetWidth;

    pill.classList.add("pill-shake");
    if (labelEl) labelEl.classList.add("pill-bump");

    setTimeout(function () {
      pill.classList.remove("pill-shake");
      if (labelEl) labelEl.classList.remove("pill-bump");
    }, 100);
  };

  return api;
})(window.DiscountThermometerPill || {});
