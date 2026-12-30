(function () {
  const tabs = [
    { id: "console", label: "Main Console", img: "assets/jamin-console.png", caption: "Style variations ARRA–ARRD, fills, breaks, chord detection, Webaudio Module support (WAM) and dual SoundFont voice controls." },
    { id: "mixer", label: "Mixer & FX", img: "assets/jamin-mixer.png", caption: "Isolated Drums, Bass, Chord, Voice 1, Voice 2, and Master sliders with insertion FX and GS EQ." },
    { id: "editor", label: "Style Editor", img: "assets/jamin-editor.png", caption: "Swap LiveDrum parts, audition tempo-compatible RealBass/RealChord variations, and save custom styles." },
    { id: "band", label: "Band & MoQ", img: "assets/jamin-band.png", caption: "Peer-to-peer WebRTC band rooms with role assignment and Media over QUIC live audience broadcasting." },
    { id: "mobile", label: "Mobile View", img: "assets/jamin-mobile.png", caption: "Responsive touch layout with Browse, Setup, Sound, Mixer, and Play views on phones and tablets." }
  ];

  const tabBar = document.getElementById("gallery-tabs");
  const viewBox = document.getElementById("gallery-view");
  if (!tabBar || !viewBox) return;

  function selectTab(index) {
    const item = tabs[index];
    tabBar.querySelectorAll("button").forEach((btn, i) => btn.classList.toggle("active", i === index));
    viewBox.innerHTML = `<p class="gallery-caption">${item.caption}</p><div class="screenshot-box" id="gal-media"><strong>${item.label} Screenshot</strong><p>Upload <code>${item.img}</code> to display this view.</p></div>`;

    const img = new Image();
    img.src = item.img;
    img.alt = item.label;
    img.onload = () => {
      const box = document.getElementById("gal-media");
      if (!box) return;
      box.innerHTML = "";
      box.style.padding = "0";
      box.style.border = "none";
      box.appendChild(img);
    };
  }

  tabBar.innerHTML = tabs.map((t, i) => `<button type="button" class="tab-btn" data-idx="${i}">${t.label}</button>`).join("");
  tabBar.addEventListener("click", (e) => {
    if (e.target.dataset.idx !== undefined) selectTab(Number(e.target.dataset.idx));
  });
  selectTab(0);
})();
