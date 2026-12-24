window.JAMIN_CONTENT = {
  screenshot: "assets/jamin-console.png", // Automatically shows image if file exists

  steps: [
    { num: "1", title: "Open in your browser", text: "Launch Jamin over HTTPS or localhost and press OFF/ON to initialize Web Audio and local IndexedDB storage." },
    { num: "2", title: "Connect your instrument", text: "Use any USB/MIDI keyboard, a CRKD guitar controller, a Bluetooth NeoUke, or your computer's QWERTY keyboard." },
    { num: "3", title: "Load styles & perform", text: "Import .KST styles and .sf2 SoundFonts, trigger variations A–D, fills, and breaks, and save up to 20 registrations." }
  ],

  compareHeaders: ["Capability", "Arranger Keyboard", "Desktop Software", "Jamin (Web App)"],
  compareRows: [
    ["Price", "$1,000 – $4,000+", "~$99+ licence", "Free & Open Source"],
    ["Platform", "Proprietary hardware", "Windows PC only", "Windows, macOS, Linux, iOS & Android"],
    ["Setup", "Physical gear", "Installer + activation", "Instant browser launch + Offline PWA"],
    ["Style Engine", "Brand-specific", "Yamaha STY / PRS", "Ketron .KST (Audio, MIDI & Hybrid)"],
    ["Controllers", "Built-in keys", "MIDI keyboards", "MIDI, QWERTY, CRKD Guitar & NeoUke"],
    ["Live Jamming", "Local audio outs", "Local audio outs", "P2P WebRTC Band Mode & MoQ Broadcast"]
  ],

  features: [
    { title: "Full Ketron .KST Engine", text: "Plays Audio-Only (LiveDrum, RealBass, RealChord), MIDI-Only SMF tables, and Hybrid styles with bar-phase transitions." },
    { title: "Dual SoundFont Synth & FX", text: "Layer two independent .sf2 voices with Rotary, Phaser, Tremolo, Auto Wah, Symphonic XG, GS EQ, and a master limiter." },
    { title: "Guitar & .strumseq Engine", text: "Stage chord voicings with frets on CRKD guitar controllers or NeoUke, commit with the strum bar, and run cabinet IRs." },
    { title: "In-Browser Style Editor", text: "Swap drum parts from tempo-compatible LiveDrum folders, audition bass/chord loops live, and save copies to IndexedDB." },
    { title: "Peer-to-Peer Band Mode", text: "Share a private invitation link via WebRTC/Trystero to jam with bandmates, assign roles, sync assets, and chat over voice." },
    { title: "MoQ Broadcast & PPTX Stage", text: "Stream a 160 kbps Opus stereo mix with live chord/BPM metadata, or control second-screen ChordPro slides with your guitar." }
  ],

  faqs: [
    { q: "Do I need to install anything to use Jamin?", a: "No. Jamin is a static web app with no server runtime. Open the app URL in Chrome, Edge, or any Web Audio/MIDI browser and play immediately." },
    { q: "Can I use Jamin on stage without internet?", a: "Yes. Jamin installs as an offline PWA via a service worker, and all imported styles, loops, SoundFonts, and 20 registrations stay in local browser storage." },
    { q: "How do I load my own styles and SoundFonts?", a: "Use Import inside Jamin to load a ZIP archive containing USER_STYLE/ (.KST), USER_MODELING/ loops, VOICES/ (.sf2), USER_IR/, or STRUMSEQ/ files." },
    { q: "Does Jamin work on phones and tablets?", a: "Yes. On narrower screens, Jamin automatically switches to a mobile console with dedicated Browse, Setup, Sound, Mixer, and Play tabs." }
  ]
};
