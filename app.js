(function () {
  const data = window.JAMIN_CONTENT;
  if (!data) return;

  // 1. Load screenshot if assets/jamin-console.png exists
  const img = new Image();
  img.src = data.screenshot;
  img.alt = "Jamin Live Music Arranger Console";
  img.onload = () => {
    const box = document.getElementById("hero-media");
    box.innerHTML = "";
    box.style.padding = "0";
    box.style.border = "none";
    box.appendChild(img);
  };

  // 2. Render Steps
  document.getElementById("steps-grid").innerHTML = data.steps
    .map(s => `<div class="card"><span class="step-num">${s.num}</span><h3>${s.title}</h3><p>${s.text}</p></div>`)
    .join("");

  // 3. Render Comparison Table
  const thead = `<thead><tr>${data.compareHeaders.map((h, i) => `<th class="${i === 3 ? "hi" : ""}">${h}</th>`).join("")}</tr></thead>`;
  const tbody = `<tbody>${data.compareRows.map(row => `<tr>${row.map((cell, i) => `<td class="${i === 3 ? "hi" : ""}">${i === 0 ? `<strong>${cell}</strong>` : cell}</td>`).join("")}</tr>`).join("")}</tbody>`;
  document.getElementById("compare-table").innerHTML = thead + tbody;

  // 4. Render Features
  document.getElementById("features-grid").innerHTML = data.features
    .map(f => `<div class="card"><h3>${f.title}</h3><p>${f.text}</p></div>`)
    .join("");

  // 5. Render FAQs
  document.getElementById("faq-list").innerHTML = data.faqs
    .map(item => `<details><summary>${item.q}</summary><p>${item.a}</p></details>`)
    .join("");
})();
