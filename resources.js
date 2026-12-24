window.JAMIN_RESOURCES = [
  {
    badge: "SoundFonts (.sf2)",
    title: "General MIDI & Instrument Banks",
    text: "Jamin uses standard SoundFont 2 (.sf2) banks for Voice 1, Voice 2, and MIDI/Hybrid .KST accompaniment. You can load open-source GM banks such as FluidR3_GM, GeneralUser GS, or MuseScore General via Import or VOICES/.",
    tip: "Large banks can also be split into chunked part_00, part_01 folders for reliable browser storage and band transfers."
  },
  {
    badge: "Ketron Styles (.KST)",
    title: "Audio, MIDI & Hybrid Accompaniment",
    text: "Jamin natively parses all three Ketron .KST formats: Audio-Only (LiveDrum, RealBass, RealChord), MIDI-Only SMF pattern tables, and Hybrid styles where audio stems automatically take priority over MIDI.",
    tip: "Use your own legally owned Ketron style libraries or build custom variations in Jamin's built-in Style Editor."
  },
  {
    badge: "ZIP Asset Packaging",
    title: "How to Structure an Import Archive",
    text: "Bundle your files into a single .zip archive using Jamin's folder names: USER_STYLE/ (.KST), USER_MODELING/ (drum/bass/chord loops), VOICES/ (.sf2), USER_IR/ (cabinet impulse responses), and STRUMSEQ/ (.strumseq XML).",
    tip: "Jamin can automatically transcode imported WAV loops to FLAC or Ogg Vorbis in Settings → General → Imports to save space."
  }
];
