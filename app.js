(function () {
  // Theme Switcher (runs on both index.html and quickstart.html)
  const toggle = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("jamin-site-theme") || "dark";
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    if (toggle) toggle.textContent = theme === "light" ? "🌙" : "☀️";
  }
  applyTheme(savedTheme);
  if (toggle) {
    toggle.addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
      localStorage.setItem("jamin-site-theme", next);
      applyTheme(next);
    });
  }

  // Hero Screenshot
  const heroBox = document.getElementById("hero-media");
  const data = window.JAMIN_CONTENT;
  if (heroBox && data) {
    const img = new Image();
    img.src = data.screenshot;
    img.alt = "Jamin Console";
    img.onload = () => {
      heroBox.innerHTML = "";
      heroBox.style.padding = "0";
      heroBox.style.border = "none";
      heroBox.appendChild(img);
    };
  }

  // Main Page Content
  if (data) {
    const stepsEl = document.getElementById("steps-grid");
    if (stepsEl) stepsEl.innerHTML = data.steps.map(s => `<div class="card"><span class="step-num">${s.num}</span><h3>${s.title}</h3><p>${s.text}</p></div>`).join("");

    const tableEl = document.getElementById("compare-table");
    if (tableEl) {
      const thead = `<thead><tr>${data.compareHeaders.map((h, i) => `<th class="${i === 3 ? "hi" : ""}">${h}</th>`).join("")}</tr></thead>`;
      const tbody = `<tbody>${data.compareRows.map(row => `<tr>${row.map((cell, i) => `<td class="${i === 3 ? "hi" : ""}">${i === 0 ? `<strong>${cell}</strong>` : cell}</td>`).join("")}</tr>`).join("")}</tbody>`;
      tableEl.innerHTML = thead + tbody;
    }

    const featEl = document.getElementById("features-grid");
    if (featEl) featEl.innerHTML = data.features.map(f => `<div class="card"><h3>${f.title}</h3><p>${f.text}</p></div>`).join("");

    const faqEl = document.getElementById("faq-list");
    if (faqEl) faqEl.innerHTML = data.faqs.map(item => `<details><summary>${item.q}</summary><p>${item.a}</p></details>`).join("");
  }

  // SoundFont & Style Resources
  const resEl = document.getElementById("resources-grid");
  if (resEl && window.JAMIN_RESOURCES) {
    resEl.innerHTML = window.JAMIN_RESOURCES.map(r => `
      <div class="card">
        <div class="badge" style="margin-bottom:0.75rem;">${r.badge}</div>
        <h3>${r.title}</h3>
        <p style="margin-bottom:0.75rem;">${r.text}</p>
        <p style="font-size:0.84rem; opacity:0.85;"><strong>Tip:</strong> ${r.tip}</p>
      </div>`).join("");
  }
})();
