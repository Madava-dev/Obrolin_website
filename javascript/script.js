/* =========================================================
   1. KONFIGURASI DECK (Edit warna/ikon/nama deck di sini)
   ========================================================= */
const DECKS = [
  {
    id: "icebreaker",
    name: "Ice Breaking",
    emoji: "🔥",
    tagline: "Pecah canggung bareng teman baru, sekelas, atau kelompok acara.",
    c1: "#ff6b4a",
    c2: "#ffb347",
    glow: "rgba(255, 107, 74, 0.34)",
  },
  {
    id: "tongkrongan",
    name: "Tongkrongan Ngakak",
    emoji: "😂",
    tagline:
      "Pertanyaan receh, debat ringan, dan nostalgia kocak bareng circle.",
    c1: "#10b981",
    c2: "#38ef7d",
    glow: "rgba(16, 185, 129, 0.32)",
  },
  {
    id: "deeptalk",
    name: "Deep Talk Malam",
    emoji: "🌙",
    tagline: "Obrolan jujur soal mimpi, luka kecil, dan cara memandang hidup.",
    c1: "#6366f1",
    c2: "#a855f7",
    glow: "rgba(129, 140, 248, 0.35)",
  },
  {
    id: "couple",
    name: "PDKT & Pasangan",
    emoji: "💛",
    tagline: "Manis tapi nggak kaku, cocok buat saling mengenal lebih dekat.",
    c1: "#ec4899",
    c2: "#fb7185",
    glow: "rgba(236, 72, 153, 0.34)",
  },
  {
    id: "tantangan",
    name: "Kartu Aksi & Seru",
    emoji: "⚡",
    tagline:
      "Mini challenge cepat, hot seat, dan jawaban spontan tanpa mikir lama.",
    c1: "#06b6d4",
    c2: "#3b82f6",
    glow: "rgba(6, 182, 212, 0.34)",
  },
];

/* =========================================================
   2. DATA KARTU BAWAAN (Tambahkan pertanyaanmu di sini!)
      Format: { id, deck, level: "santai"|"seru"|"dalam", text, bonus }
   ========================================================= */
const DEFAULT_CARDS = [
  // --- ICE BREAKING ---
  {
    id: "ice-1",
    deck: "icebreaker",
    level: "santai",
    text: "Kalau kamu cuma boleh makan satu jenis makanan selama sebulan penuh, kamu pilih apa?",
    bonus: "Kenapa nggak bakal bosan?",
  },
  {
    id: "ice-2",
    deck: "icebreaker",
    level: "santai",
    text: "Aplikasi apa yang paling sering kamu buka padahal nggak ada notifikasi?",
    bonus: "Cek screen time kalau berani!",
  },
  {
    id: "ice-3",
    deck: "icebreaker",
    level: "santai",
    text: "Lebih pilih bisa teleportasi atau bisa menghentikan waktu selama 10 menit sehari?",
    bonus: "Hal pertama yang mau kamu lakukan pakai kekuatan itu?",
  },
  {
    id: "ice-4",
    deck: "icebreaker",
    level: "santai",
    text: "Lagu apa yang kalau diputar otomatis bikin mood kamu naik?",
    bonus: "Putar 5 detik kalau hafal bagian reff-nya.",
  },
  {
    id: "ice-5",
    deck: "icebreaker",
    level: "seru",
    text: "Apa impresi pertamamu ke orang di sebelah kananmu, dan apakah ternyata benar?",
    bonus: "Jangan terlalu baik, jujur dikit!",
  },
  {
    id: "ice-6",
    deck: "icebreaker",
    level: "seru",
    text: "Kalau besok tiba-tiba libur seminggu dan budget bebas, kamu bakal ke mana?",
    bonus: "Mau pergi sendiri atau ngajak orang?",
  },
  {
    id: "ice-7",
    deck: "icebreaker",
    level: "seru",
    text: "Kebiasaan aneh apa yang kamu punya tapi baru sadar pas orang lain bilang?",
    bonus: "Apakah sampai sekarang masih dilakuin?",
  },
  {
    id: "ice-8",
    deck: "icebreaker",
    level: "seru",
    text: "Kalau hidupmu punya tombol undo untuk satu kejadian sepele minggu ini, momen apa yang mau diulang?",
    bonus: "Biar apa hasilnya beda?",
  },
  {
    id: "ice-9",
    deck: "icebreaker",
    level: "seru",
    text: "Kamu tipe yang membalas chat dalam 2 detik atau 2 hari baru inget?",
    bonus: "Alasan klasik paling sering kamu pakai apa?",
  },
  {
    id: "ice-10",
    deck: "icebreaker",
    level: "dalam",
    text: "Hal kecil apa dari orang asing yang pernah bikin harimu jadi jauh lebih baik?",
    bonus: "Apa kamu tipe yang suka membalas kebaikan itu?",
  },
  {
    id: "ice-11",
    deck: "icebreaker",
    level: "dalam",
    text: "Skill apa yang diam-diam paling ingin kamu kuasai tapi belum sempat dimulai?",
    bonus: "Apa penghalang terbesarnya sekarang?",
  },
  {
    id: "ice-12",
    deck: "icebreaker",
    level: "dalam",
    text: "Di situasi seperti apa kamu merasa paling menjadi diri sendiri?",
    bonus: "Siapa yang biasanya ada di dekatmu saat itu?",
  },

  // --- TONGKRONGAN NGAKAK ---
  {
    id: "tng-1",
    deck: "tongkrongan",
    level: "santai",
    text: "Bubur diaduk atau nggak diaduk? Tolong beri satu argumen paling ngotot!",
    bonus: "Yang satu suara boleh membentuk kubu.",
  },
  {
    id: "tng-2",
    deck: "tongkrongan",
    level: "santai",
    text: "Apa kebohongan paling polos yang dulu waktu kecil kamu percaya 100%?",
    bonus: "Kapan akhirnya kamu sadar kena tipu?",
  },
  {
    id: "tng-3",
    deck: "tongkrongan",
    level: "santai",
    text: "Kalau di tongkrongan ini ada yang tiba-tiba jadi seleb viral karena hal konyol, siapa orangnya?",
    bonus: "Kira-kira konten viralnya apa?",
  },
  {
    id: "tng-4",
    deck: "tongkrongan",
    level: "santai",
    text: "Benda paling nggak berguna apa yang pernah kamu beli gara-gara lapar mata?",
    bonus: "Berapa kali kepakai sampai hari ini?",
  },
  {
    id: "tng-5",
    deck: "tongkrongan",
    level: "seru",
    text: "Siapa di sini yang paling mungkin salah naik kendaraan umum atau nyasar padahal pakai GPS?",
    bonus: "Tunjuk bareng-bareng dalam hitungan 3!",
  },
  {
    id: "tng-6",
    deck: "tongkrongan",
    level: "seru",
    text: "Ceritakan satu kejadian salah kirim chat atau salah panggil yang masih bikin kamu cringe kalau diingat.",
    bonus: "Waktu itu kamu langsung kabur atau sok santai?",
  },
  {
    id: "tng-7",
    deck: "tongkrongan",
    level: "seru",
    text: "Kalau ada film horor dan kita semua jadi pemainnya, siapa yang paling dulu kena masalah gara-gara penasaran?",
    bonus: "Siapa yang malah selamat sampai akhir?",
  },
  {
    id: "tng-8",
    deck: "tongkrongan",
    level: "seru",
    text: "Password HP atau gaya foto apa yang pernah kamu pakai dulu dan sekarang bikin malu banget?",
    bonus: "Kasih lihat gaya fotonya kalau berani!",
  },
  {
    id: "tng-9",
    deck: "tongkrongan",
    level: "seru",
    text: "Debat ringan: lebih menyiksa baterai HP 1% tanpa charger atau Wi-Fi lemot pas lagi buru-buru?",
    bonus: "Ceritain momen terparahmu!",
  },
  {
    id: "tng-10",
    deck: "tongkrongan",
    level: "seru",
    text: "Apa panggilan masa kecil atau nama kontak aneh temanmu di HP-mu?",
    bonus: "Spill maksimal 1 nama saja!",
  },
  {
    id: "tng-11",
    deck: "tongkrongan",
    level: "dalam",
    text: "Momen konyol apa bareng teman-teman yang ternyata paling bikin kamu kangen kalau diingat?",
    bonus: "Kalau bisa diulang sekali lagi, mau diulang?",
  },
  {
    id: "tng-12",
    deck: "tongkrongan",
    level: "dalam",
    text: "Siapa di ruangan ini yang paling sering bikin suasana rame walau nggak banyak ngomong?",
    bonus: "Kasih apresiasi 1 kalimat buat dia!",
  },

  // --- DEEP TALK MALAM ---
  {
    id: "dp-1",
    deck: "deeptalk",
    level: "santai",
    text: "Hal sederhana apa yang diam-diam sering kamu syukuri akhir-akhir ini?",
    bonus: "Biasanya itu muncul kapan?",
  },
  {
    id: "dp-2",
    deck: "deeptalk",
    level: "santai",
    text: "Kalau kamu bisa mengirim pesan suara 30 detik ke dirimu 3 tahun lalu, kamu mau bilang apa?",
    bonus: "Kira-kira dirimu yang dulu bakal percaya nggak?",
  },
  {
    id: "dp-3",
    deck: "deeptalk",
    level: "santai",
    text: "Definisi 'hari yang sempurna' menurut versi sederhana kamu sekarang itu seperti apa?",
    bonus: "Kapan terakhir kali merasakannya?",
  },
  {
    id: "dp-4",
    deck: "deeptalk",
    level: "seru",
    text: "Keputusan apa yang awalnya terasa menakutkan tapi justru paling kamu syukuri sekarang?",
    bonus: "Apa yang bikin kamu berani ambil keputusan itu?",
  },
  {
    id: "dp-5",
    deck: "deeptalk",
    level: "seru",
    text: "Menurutmu, apa tanda seseorang sudah benar-benar dewasa?",
    bonus: "Kamu sudah sampai di tahap mana?",
  },
  {
    id: "dp-6",
    deck: "deeptalk",
    level: "seru",
    text: "Nasihat terbaik apa yang pernah kamu dengar, tapi baru terasa benar belakangan ini?",
    bonus: "Dari siapa nasihat itu datang?",
  },
  {
    id: "dp-7",
    deck: "deeptalk",
    level: "seru",
    text: "Kalau uang dan gengsi nggak jadi masalah, pekerjaan atau kehidupan seperti apa yang pengin kamu jalani?",
    bonus: "Langkah paling kecil apa yang bisa mulai dicoba?",
  },
  {
    id: "dp-8",
    deck: "deeptalk",
    level: "dalam",
    text: "Apa hal yang paling sering bikin kamu overthinking di malam hari?",
    bonus: "Apa biasanya cara kamu menenangkan pikiran?",
  },
  {
    id: "dp-9",
    deck: "deeptalk",
    level: "dalam",
    text: "Kapan terakhir kali kamu merasa benar-benar didengarkan tanpa dihakimi?",
    bonus: "Hal seperti itu penting banget nggak buatmu?",
  },
  {
    id: "dp-10",
    deck: "deeptalk",
    level: "dalam",
    text: "Sifat apa dari dirimu sendiri yang paling lama butuh proses untuk kamu terima?",
    bonus: "Apa yang membantumu berdamai dengan itu?",
  },
  {
    id: "dp-11",
    deck: "deeptalk",
    level: "dalam",
    text: "Jika suatu hari orang-orang mengingatmu karena satu hal, kamu ingin diingat sebagai sosok yang seperti apa?",
    bonus: "Sudah tercermin di keseharianmu belum?",
  },
  {
    id: "dp-12",
    deck: "deeptalk",
    level: "dalam",
    text: "Ada nggak satu hal yang belum sempat kamu ucapkan 'terima kasih' atau 'maaf' sampai sekarang?",
    bonus: "Nggak wajib sebut nama.",
  },

  // --- PDKT & PASANGAN ---
  {
    id: "cp-1",
    deck: "couple",
    level: "santai",
    text: "Momen atau tempat kencan impianmu itu yang mewah dan rame, atau santai dan tenang?",
    bonus: "Contoh ide tempat versi kamu?",
  },
  {
    id: "cp-2",
    deck: "couple",
    level: "santai",
    text: "Love language apa yang paling gampang bikin kamu merasa disayang?",
    bonus: "Hal sepele apa contohnya?",
  },
  {
    id: "cp-3",
    deck: "couple",
    level: "santai",
    text: "Kalau lagi capek banget, kamu lebih suka dihibur pakai candaan, ditemani diam, atau dibeliin makanan?",
    bonus: "Makanan penyelamat mood kamu apa?",
  },
  {
    id: "cp-4",
    deck: "couple",
    level: "santai",
    text: "Lagu apa yang menurutmu paling pas menggambarkan vibe kalian atau hubungan ideal?",
    bonus: "Apa ada lirik favoritnya?",
  },
  {
    id: "cp-5",
    deck: "couple",
    level: "seru",
    text: "Green flag paling kecil apa dari seseorang yang langsung bikin nilainya naik drastis di matamu?",
    bonus: "Kebalikannya, red flag paling ganggu apa?",
  },
  {
    id: "cp-6",
    deck: "couple",
    level: "seru",
    text: "Hal pertama apa yang biasanya kamu perhatikan saat pertama kali ketemu orang yang kamu suka?",
    bonus: "Jujur, kamu tipe gampang salting nggak?",
  },
  {
    id: "cp-7",
    deck: "couple",
    level: "seru",
    text: "Menurutmu, siapa di antara kalian yang paling mungkin ngambek duluan tapi sebenarnya nunggu dibujuk?",
    bonus: "Gimana cara paling ampuh membujuknya?",
  },
  {
    id: "cp-8",
    deck: "couple",
    level: "seru",
    text: "Lebih nyaman dikasih kejutan besar setahun sekali, atau perhatian konsisten tiap hari?",
    bonus: "Ceritain satu kejutan paling berkesan!",
  },
  {
    id: "cp-9",
    deck: "couple",
    level: "dalam",
    text: "Apa hal yang paling bikin kamu merasa aman secara emosional saat dekat dengan seseorang?",
    bonus: "Ada pengalaman lalu yang membentuk itu?",
  },
  {
    id: "cp-10",
    deck: "couple",
    level: "dalam",
    text: "Kalau suatu saat ada perbedaan pendapat, cara komunikasi seperti apa yang paling kamu harapkan?",
    bonus: "Apa yang sebaiknya dihindari saat lagi emosi?",
  },
  {
    id: "cp-11",
    deck: "couple",
    level: "dalam",
    text: "Ekspektasi apa tentang hubungan yang menurutmu paling penting disamakan sejak awal?",
    bonus: "Apakah soal waktu, prioritas, atau kepercayaan?",
  },
  {
    id: "cp-12",
    deck: "couple",
    level: "dalam",
    text: "Satu hal apa dari orang di hadapanmu yang diam-diam paling kamu kagumi?",
    bonus: "Ucapkan langsung sambil lihat matanya.",
  },

  // --- KARTU AKSI & SERU ---
  {
    id: "act-1",
    deck: "tantangan",
    level: "santai",
    text: "Sebutkan 3 hal yang paling kamu suka dari orang di sebelah kirimu dalam 10 detik!",
    bonus: "Pakai timer 10d di atas biar makin tegang!",
  },
  {
    id: "act-2",
    deck: "tantangan",
    level: "santai",
    text: "Tiru gaya tertawa atau kalimat andalan salah satu teman di ruangan ini. Biar yang lain menebak siapa!",
    bonus: "Kalau ketebak dalam 5 detik, lanjut!",
  },
  {
    id: "act-3",
    deck: "tantangan",
    level: "santai",
    text: "Sebutkan 5 merek mie instan atau snack warung dalam 10 detik tanpa berhenti!",
    bonus: "Nggak boleh ngulang merek yang sama.",
  },
  {
    id: "act-4",
    deck: "tantangan",
    level: "santai",
    text: "Tunjukkan foto terakhir di galerimu (asal aman dan sopan!) lalu ceritakan konteks di baliknya.",
    bonus: "Kalau screenshot meme, jelaskan kenapa disimpan!",
  },
  {
    id: "act-5",
    deck: "tantangan",
    level: "seru",
    text: "Hot Seat! Selama 30 detik, semua orang boleh melempar pertanyaan cepat dan kamu harus menjawab 'Ini atau Itu'!",
    bonus: "Tanpa alasan, wajib langsung pilih!",
  },
  {
    id: "act-6",
    deck: "tantangan",
    level: "seru",
    text: "Bacakan isi chat atau catatan HP paling random buatanmu dengan gaya pembawa berita TV!",
    bonus: "Pakai nada se-serius mungkin.",
  },
  {
    id: "act-7",
    deck: "tantangan",
    level: "seru",
    text: "Gambarkan dirimu sekarang hanya pakai 3 emoji. Teman-teman harus menebak maksudnya!",
    bonus: "Jelasin setelah semua selesai menebak.",
  },
  {
    id: "act-8",
    deck: "tantangan",
    level: "seru",
    text: "Tahan jangan senyum selama 15 detik sementara teman-teman berusaha bikin kamu ketawa!",
    bonus: "Tanpa menyentuh fisik, cukup ekspresi dan suara.",
  },
  {
    id: "act-9",
    deck: "tantangan",
    level: "seru",
    text: "Lakukan pose paling dramatis ala poster film dalam 5 detik. Yang lain wajib kasih judul filmnya!",
    bonus: "Makin lebay makin bagus!",
  },
  {
    id: "act-10",
    deck: "tantangan",
    level: "seru",
    text: "Ngomong satu cerita 20 detik tapi dilarang pakai kata 'aku', 'gue', atau 'saya'!",
    bonus: "Salah sebut = ulang dari awal!",
  },
  {
    id: "act-11",
    deck: "tantangan",
    level: "dalam",
    text: "Berikan satu ucapan terima kasih yang jujur untuk seseorang di sini atas hal yang mungkin jarang dibahas.",
    bonus: "Simpan kartu ini kalau berkesan!",
  },
  {
    id: "act-12",
    deck: "tantangan",
    level: "dalam",
    text: "Semua orang tutup mata 3 detik, lalu bilang satu kata harapan terbaik untuk satu sama lain tahun ini.",
    bonus: "Momen penutup yang hangat!",
  },
];

const LEVEL_LABELS = {
  santai: "Santai",
  seru: "Seru",
  dalam: "Dalam",
};

const MASCOT_LINES = [
  "Halo! Siap pecah suasana?",
  "Ayo pilih deck favoritmu!",
  "Coba klik tumpukan kartu kanan deh~",
  "Lagi pengin receh atau deep talk?",
  "Jangan lupa bikin kartu inside joke-mu!",
];

/* =========================================================
   3. STATE & STORAGE (Otomatis tersimpan di browser)
   ========================================================= */
const STORAGE_KEYS = {
  theme: "obrolin_theme",
  sound: "obrolin_sound",
  favorites: "obrolin_favorites",
  customCards: "obrolin_custom_cards",
  players: "obrolin_players",
};

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Abaikan jika browser membatasi storage
  }
}

const state = {
  theme: readStorage(STORAGE_KEYS.theme, "dark"),
  soundOn: readStorage(STORAGE_KEYS.sound, true),
  favorites: readStorage(STORAGE_KEYS.favorites, []),
  customCards: readStorage(STORAGE_KEYS.customCards, []),
  players: readStorage(STORAGE_KEYS.players, []),

  activeDeckId: "icebreaker",
  levelFilter: "all",
  deckCards: [],
  currentIndex: 0,
  isFlipped: false,
  openedIds: new Set(),
  currentPlayerIndex: 0,

  timerInterval: null,
  timerTotal: 0,
  timerLeft: 0,
  previewOrder: [0, 1, 2],
  mascotLineIndex: 0,
};

/* =========================================================
   4. EFEK SUARA (Web Audio API — tanpa file .mp3 eksternal!)
   ========================================================= */
let audioCtx = null;

function ensureAudio() {
  if (!state.soundOn) return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    audioCtx = new Ctx();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  freq,
  duration = 0.08,
  type = "sine",
  volume = 0.06,
  delay = 0,
) {
  const ctx = ensureAudio();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

function playSound(kind) {
  if (!state.soundOn) return;
  switch (kind) {
    case "flip":
      playTone(460, 0.09, "triangle", 0.07);
      playTone(690, 0.08, "sine", 0.04, 0.04);
      break;
    case "next":
      playTone(360, 0.06, "sine", 0.045);
      break;
    case "shuffle":
      [300, 380, 440, 520].forEach((f, i) =>
        playTone(f, 0.05, "triangle", 0.04, i * 0.045),
      );
      break;
    case "fav":
      playTone(587, 0.09, "sine", 0.06);
      playTone(880, 0.14, "sine", 0.05, 0.07);
      break;
    case "tick":
      playTone(900, 0.04, "square", 0.02);
      break;
    case "alarm":
      [780, 620, 780].forEach((f, i) =>
        playTone(f, 0.12, "triangle", 0.08, i * 0.16),
      );
      break;
    case "win":
      [523, 659, 784, 1046].forEach((f, i) =>
        playTone(f, 0.2, "triangle", 0.07, i * 0.09),
      );
      break;
    default:
      break;
  }
}

/* =========================================================
   5. HELPER & ELEMEN DOM
   ========================================================= */
const $ = (id) => document.getElementById(id);

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function getAllCards() {
  return [...DEFAULT_CARDS, ...state.customCards];
}

function getDeckMeta(deckId) {
  if (deckId === "all") {
    return {
      id: "all",
      name: "Acak Semua Deck",
      emoji: "🎲",
      tagline: "Campuran semua kategori untuk sesi paling tak terduga!",
      c1: "#f97316",
      c2: "#ec4899",
      glow: "rgba(249, 115, 22, 0.34)",
    };
  }
  return DECKS.find((d) => d.id === deckId) || DECKS[0];
}

function applyAccent(meta) {
  const root = document.documentElement.style;
  root.setProperty("--accent", meta.c1);
  root.setProperty("--accent-2", meta.c2);
  root.setProperty("--accent-glow", meta.glow);
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

let toastTimer = null;
function showToast(message) {
  const toast = $("toast");
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2200);
}

/* =========================================================
   6. ANIMASI INTRO MASKOT BERLARI & HERO INTERAKTIF
   ========================================================= */
let introRunToken = 0;
let dustTimer = null;
let speechTimer = null;
const introTimers = [];

function clearIntroTimers() {
  while (introTimers.length) {
    clearTimeout(introTimers.pop());
  }
  if (dustTimer) {
    clearInterval(dustTimer);
    dustTimer = null;
  }
}

function spawnDust(mode = "run") {
  const track = $("introTrack");
  const runner = $("mascotRunner");
  const dustLayer = $("dustLayer");
  if (!track || !runner || !dustLayer) return;

  const trackRect = track.getBoundingClientRect();
  const runnerRect = runner.getBoundingClientRect();

  const count = mode === "brake" ? 6 : 1;
  for (let i = 0; i < count; i++) {
    const puff = document.createElement("span");
    puff.className = "dust-puff";

    const size =
      mode === "brake" ? 18 + Math.random() * 20 : 12 + Math.random() * 14;
    const baseLeft =
      mode === "brake"
        ? runnerRect.left -
          trackRect.left +
          runnerRect.width * (0.48 + Math.random() * 0.36)
        : runnerRect.left -
          trackRect.left +
          runnerRect.width * (0.24 + Math.random() * 0.16);
    const baseBottom = 10 + Math.random() * 10;

    puff.style.width = `${size}px`;
    puff.style.height = `${size}px`;
    puff.style.left = `${baseLeft}px`;
    puff.style.bottom = `${baseBottom}px`;
    puff.style.setProperty(
      "--dx",
      `${mode === "brake" ? 28 + Math.random() * 54 : -34 - Math.random() * 42}px`,
    );
    puff.style.setProperty("--dy", `${-14 - Math.random() * 34}px`);

    dustLayer.appendChild(puff);
    setTimeout(() => puff.remove(), 620);
  }
}

function showMascotSpeech(text) {
  const bubble = $("mascotDockBubble");
  if (!bubble) return;
  bubble.textContent = text;
  bubble.classList.remove("hidden");
  clearTimeout(speechTimer);
  speechTimer = setTimeout(() => bubble.classList.add("hidden"), 2900);
}

function revealHero() {
  const hero = $("heroSection");
  const visual = $("heroVisual");
  hero.classList.remove("hero-pre-reveal");
  hero.classList.add("hero-revealed");
  updatePreviewSlots();

  introTimers.push(
    setTimeout(() => {
      visual.classList.add("is-ready");
    }, 900),
  );
}

function finishIntro() {
  const overlay = $("introOverlay");
  clearIntroTimers();
  overlay.classList.add("is-fading");
  overlay.classList.remove(
    "is-running",
    "is-braking",
    "is-stopped",
    "is-revealing",
  );
  revealHero();

  if ($("gameView").classList.contains("hidden")) {
    $("mascotDock").classList.remove("hidden");
    showMascotSpeech(MASCOT_LINES[0]);
  }
}

function runIntroSequence() {
  introRunToken += 1;
  const token = introRunToken;
  clearIntroTimers();

  const overlay = $("introOverlay");
  const runner = $("mascotRunner");
  const skid = $("skidMark");
  const hero = $("heroSection");
  const visual = $("heroVisual");

  $("mascotDock").classList.add("hidden");
  $("dustLayer").innerHTML = "";
  skid.classList.remove("is-active");
  visual.classList.remove("is-ready");
  hero.classList.remove("hero-revealed");
  hero.classList.add("hero-pre-reveal");

  overlay.classList.remove(
    "is-fading",
    "is-running",
    "is-braking",
    "is-stopped",
    "is-revealing",
  );
  runner.style.transition = "none";
  runner.style.transform = "translate3d(calc(-50vw - 160px), 0, 0)";
  void runner.offsetWidth;

  // FASE 1: Lari Sprint dari Kiri menuju Tengah
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      if (token !== introRunToken) return;
      overlay.classList.add("is-running");
      runner.style.transition =
        "transform 1.48s cubic-bezier(0.32, 0.05, 0.62, 0.94)";
      runner.style.transform = "translate3d(-44px, 0, 0)";

      dustTimer = setInterval(() => {
        if (token !== introRunToken) return;
        spawnDust("run");
      }, 90);
    });
  });

  // FASE 2: Mengerem Mendadak di Tengah
  introTimers.push(
    setTimeout(() => {
      if (token !== introRunToken) return;
      if (dustTimer) {
        clearInterval(dustTimer);
        dustTimer = null;
      }
      overlay.classList.remove("is-running");
      overlay.classList.add("is-braking");

      runner.style.transition = "transform 0.42s cubic-bezier(0.16, 1, 0.3, 1)";
      runner.style.transform = "translate3d(0, 0, 0)";

      skid.classList.remove("is-active");
      void skid.offsetWidth;
      skid.classList.add("is-active");
      spawnDust("brake");
    }, 1480),
  );

  // FASE 3: Berhenti, Melompat Ceria & Melambai
  introTimers.push(
    setTimeout(() => {
      if (token !== introRunToken) return;
      overlay.classList.remove("is-braking");
      overlay.classList.add("is-stopped");
    }, 1900),
  );

  // FASE 4: Munculkan Judul & Tumpukan Kartu Kanan
  introTimers.push(
    setTimeout(() => {
      if (token !== introRunToken) return;
      overlay.classList.add("is-revealing");
      revealHero();
    }, 2200),
  );

  // FASE 5: Tutup Overlay & Pindahkan Maskot ke Pojok Interaktif
  introTimers.push(
    setTimeout(() => {
      if (token !== introRunToken) return;
      finishIntro();
    }, 3050),
  );
}

function updatePreviewSlots() {
  const cards = document.querySelectorAll("#heroCardStack .preview-card");
  cards.forEach((card) => {
    const id = Number(card.dataset.preview);
    const slot = state.previewOrder.indexOf(id);
    card.dataset.slot = String(slot);
  });
}

function setupInteractiveHero() {
  const hero = $("heroSection");
  const stack = $("heroCardStack");
  const visual = $("heroVisual");

  updatePreviewSlots();

  // 3D Tilt Parallax mengikuti posisi kursor
  hero.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse" || !visual.classList.contains("is-ready"))
      return;
    const rect = visual.getBoundingClientRect();
    const dx = Math.max(
      -1,
      Math.min(1, (e.clientX - (rect.left + rect.width / 2)) / 280),
    );
    const dy = Math.max(
      -1,
      Math.min(1, (e.clientY - (rect.top + rect.height / 2)) / 240),
    );
    stack.style.transform = `rotateY(${dx * 10}deg) rotateX(${-dy * 8}deg)`;
  });

  hero.addEventListener("pointerleave", () => {
    stack.style.transform = "";
  });

  // Klik tumpukan kartu kanan untuk mengganti pertanyaan preview
  visual.addEventListener("click", () => {
    const first = state.previewOrder.shift();
    state.previewOrder.push(first);
    updatePreviewSlots();
    playSound("next");
  });

  // Maskot Mini di pojok kanan bawah
  $("mascotDockBtn").addEventListener("click", () => {
    const btn = $("mascotDockBtn");
    btn.classList.remove("is-jumping");
    void btn.offsetWidth;
    btn.classList.add("is-jumping");
    state.mascotLineIndex = (state.mascotLineIndex + 1) % MASCOT_LINES.length;
    showMascotSpeech(MASCOT_LINES[state.mascotLineIndex]);
    playSound("flip");
  });

  $("replayIntroBtn").addEventListener("click", runIntroSequence);
  $("introSkipBtn").addEventListener("click", finishIntro);
}

/* =========================================================
   7. RENDER BERANDA & DECK
   ========================================================= */
function updateStatsAndBadges() {
  const allCards = getAllCards();
  const validFavs = state.favorites.filter((id) =>
    allCards.some((c) => c.id === id),
  );
  if (validFavs.length !== state.favorites.length) {
    state.favorites = validFavs;
    writeStorage(STORAGE_KEYS.favorites, validFavs);
  }
  $("totalDeckStat").textContent = DECKS.length;
  $("totalCardStat").textContent = `${allCards.length}+`;
  $("favCountBadge").textContent = validFavs.length;
  $("customCountLabel").textContent = state.customCards.length;
}

function renderDecks() {
  const allCards = getAllCards();
  const grid = $("deckGrid");
  const allItems = [
    ...DECKS,
    {
      id: "all",
      name: "Acak Semua Deck",
      emoji: "🎲",
      tagline:
        "Campuran seru dari semua kategori—cocok biar nggak bingung milih!",
      c1: "#f97316",
      c2: "#ec4899",
      glow: "rgba(249, 115, 22, 0.34)",
    },
  ];

  grid.innerHTML = allItems
    .map((deck) => {
      const count =
        deck.id === "all"
          ? allCards.length
          : allCards.filter((c) => c.deck === deck.id).length;
      return `
        <button
          type="button"
          class="deck-card"
          data-deck-id="${deck.id}"
          style="--deck-c1:${deck.c1}; --deck-c2:${deck.c2}; --deck-glow:${deck.glow};"
        >
          <div class="deck-card-top">
            <span class="deck-emoji">${deck.emoji}</span>
            <span class="deck-count-pill">${count} Kartu</span>
          </div>
          <h3>${escapeHtml(deck.name)}</h3>
          <p>${escapeHtml(deck.tagline)}</p>
          <div class="deck-card-footer">
            <span>Mulai Main</span>
            <span>→</span>
          </div>
        </button>
      `;
    })
    .join("");

  grid.querySelectorAll(".deck-card").forEach((btn) => {
    btn.addEventListener("click", () => startDeck(btn.dataset.deckId));
  });

  const select = $("customDeckSelect");
  select.innerHTML = DECKS.map(
    (d) => `<option value="${d.id}">${d.emoji} ${escapeHtml(d.name)}</option>`,
  ).join("");
}

/* =========================================================
   8. LOGIKA PERMAINAN & RENDER KARTU
   ========================================================= */
function buildActiveCards() {
  const all = getAllCards();
  const byDeck =
    state.activeDeckId === "all"
      ? all
      : all.filter((c) => c.deck === state.activeDeckId);
  const byLevel =
    state.levelFilter === "all"
      ? byDeck
      : byDeck.filter((c) => c.level === state.levelFilter);
  return byLevel;
}

function startDeck(deckId, keepOrder = false) {
  state.activeDeckId = deckId;
  state.levelFilter = "all";
  state.openedIds = new Set();
  state.currentIndex = 0;
  state.isFlipped = false;

  const meta = getDeckMeta(deckId);
  applyAccent(meta);

  const cards = buildActiveCards();
  state.deckCards = keepOrder ? cards : shuffleArray(cards);

  $("activeDeckEmoji").textContent = meta.emoji;
  $("activeDeckName").textContent = meta.name;

  document.querySelectorAll("#levelFilters .chip").forEach((chip) => {
    chip.classList.toggle("is-active", chip.dataset.level === "all");
  });

  $("mascotDock").classList.add("hidden");
  $("lobbyView").classList.add("hidden");
  $("gameView").classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });

  renderPlayers();
  renderCurrentCard("enter-next");
  playSound("shuffle");
}

function applyLevelFilter(level) {
  state.levelFilter = level;
  document.querySelectorAll("#levelFilters .chip").forEach((chip) => {
    chip.classList.toggle("is-active", chip.dataset.level === level);
  });

  const filtered = buildActiveCards();
  if (filtered.length === 0) {
    showToast("Belum ada kartu di level ini!");
    state.levelFilter = "all";
    document.querySelectorAll("#levelFilters .chip").forEach((chip) => {
      chip.classList.toggle("is-active", chip.dataset.level === "all");
    });
    return;
  }

  state.deckCards = shuffleArray(filtered);
  state.currentIndex = 0;
  state.isFlipped = false;
  renderCurrentCard("enter-next");
  playSound("shuffle");
  showToast(
    `Menampilkan ${filtered.length} kartu (${level === "all" ? "Semua" : LEVEL_LABELS[level]})`,
  );
}

function renderCurrentCard(animClass = "") {
  const total = state.deckCards.length;
  if (total === 0) return;

  const card = state.deckCards[state.currentIndex];
  const meta = getDeckMeta(card.deck);
  const deckMeta = getDeckMeta(state.activeDeckId);

  $("flipCard").classList.toggle("is-flipped", state.isFlipped);
  $("flipBtnLabel").textContent = state.isFlipped
    ? "Tutup Kartu"
    : "Buka Kartu";

  $("coverLevelBadge").textContent = LEVEL_LABELS[card.level].toUpperCase();
  $("coverIndexBadge").textContent =
    `#${String(state.currentIndex + 1).padStart(2, "0")}`;
  $("coverDeckEmoji").textContent =
    state.activeDeckId === "all" ? meta.emoji : deckMeta.emoji;
  $("coverDeckTitle").textContent =
    state.activeDeckId === "all" ? meta.name : deckMeta.name;

  $("cardLevelPill").textContent = LEVEL_LABELS[card.level];
  $("cardDeckMini").textContent = `${meta.emoji} ${meta.name}`;
  $("cardPromptText").textContent = card.text;

  if (card.bonus && card.bonus.trim()) {
    $("cardBonusBox").classList.remove("hidden");
    $("cardBonusText").textContent = card.bonus;
  } else {
    $("cardBonusBox").classList.add("hidden");
  }

  const isCustom = String(card.id).startsWith("custom-");
  $("customCardFlag").classList.toggle("hidden", !isCustom);
  $("deleteCurrentCustomBtn").classList.toggle("hidden", !isCustom);

  const pct = ((state.currentIndex + 1) / total) * 100;
  $("progressFill").style.width = `${pct}%`;
  $("progressLabel").textContent = `${state.currentIndex + 1} / ${total}`;

  const isFav = state.favorites.includes(card.id);
  $("favIcon").textContent = isFav ? "❤️" : "🤍";

  if (state.activeDeckId === "all") {
    applyAccent(meta);
  }

  if (animClass) {
    const wrap = $("activeCardWrap");
    wrap.classList.remove("enter-next", "enter-prev", "is-shuffling");
    void wrap.offsetWidth;
    wrap.classList.add(animClass);
  }
}

function flipCard() {
  if (!state.deckCards.length) return;
  state.isFlipped = !state.isFlipped;
  $("flipCard").classList.toggle("is-flipped", state.isFlipped);
  $("flipBtnLabel").textContent = state.isFlipped
    ? "Tutup Kartu"
    : "Buka Kartu";

  if (state.isFlipped) {
    state.openedIds.add(state.deckCards[state.currentIndex].id);
  }
  playSound("flip");
}

function nextCard() {
  if (!state.deckCards.length) return;
  stopTimer();

  if (state.currentIndex >= state.deckCards.length - 1) {
    openFinishModal();
    return;
  }

  state.currentIndex += 1;
  state.isFlipped = false;

  if (state.players.length > 0) {
    state.currentPlayerIndex =
      (state.currentPlayerIndex + 1) % state.players.length;
    renderPlayers();
  }

  renderCurrentCard("enter-next");
  playSound("next");
}

function prevCard() {
  if (!state.deckCards.length) return;
  stopTimer();

  if (state.currentIndex === 0) {
    showToast("Ini sudah kartu pertama!");
    return;
  }

  state.currentIndex -= 1;
  state.isFlipped = false;

  if (state.players.length > 0) {
    state.currentPlayerIndex =
      (state.currentPlayerIndex - 1 + state.players.length) %
      state.players.length;
    renderPlayers();
  }

  renderCurrentCard("enter-prev");
  playSound("next");
}

function shuffleCurrentDeck() {
  if (!state.deckCards.length) return;
  stopTimer();
  state.deckCards = shuffleArray(state.deckCards);
  state.currentIndex = 0;
  state.isFlipped = false;

  const wrap = $("activeCardWrap");
  wrap.classList.remove("is-shuffling", "enter-next", "enter-prev");
  void wrap.offsetWidth;
  wrap.classList.add("is-shuffling");

  setTimeout(() => renderCurrentCard(""), 180);
  playSound("shuffle");
  showToast("Urutan kartu sudah diacak!");
}

function toggleFavoriteCurrent() {
  if (!state.deckCards.length) return;
  const card = state.deckCards[state.currentIndex];
  const exists = state.favorites.includes(card.id);

  if (exists) {
    state.favorites = state.favorites.filter((id) => id !== card.id);
    showToast("Dihapus dari favorit");
  } else {
    state.favorites.push(card.id);
    showToast("Disimpan ke favorit ❤️");
    playSound("fav");
  }

  writeStorage(STORAGE_KEYS.favorites, state.favorites);
  updateStatsAndBadges();
  renderCurrentCard("");
}

function goHome() {
  stopTimer();
  $("gameView").classList.add("hidden");
  $("lobbyView").classList.remove("hidden");
  $("mascotDock").classList.remove("hidden");
  applyAccent(DECKS[0]);
  renderDecks();
  updateStatsAndBadges();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* =========================================================
   9. PEMAIN & GILIRAN
   ========================================================= */
function renderPlayers() {
  $("playerCountLabel").textContent = `(${state.players.length})`;
  const container = $("playerChips");

  if (state.players.length === 0) {
    container.innerHTML = `<span class="saved-item-meta">Belum ada pemain ditambahkan.</span>`;
    $("turnBanner").classList.add("hidden");
    return;
  }

  if (state.currentPlayerIndex >= state.players.length) {
    state.currentPlayerIndex = 0;
  }

  container.innerHTML = state.players
    .map(
      (name, idx) => `
      <span class="player-chip ${idx === state.currentPlayerIndex ? "is-current" : ""}">
        ${escapeHtml(name)}
        <button type="button" data-remove-player="${idx}" title="Hapus">✕</button>
      </span>
    `,
    )
    .join("");

  container.querySelectorAll("[data-remove-player]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const i = Number(btn.dataset.removePlayer);
      state.players.splice(i, 1);
      writeStorage(STORAGE_KEYS.players, state.players);
      renderPlayers();
    });
  });

  $("turnBanner").classList.remove("hidden");
  $("currentTurnName").textContent = state.players[state.currentPlayerIndex];
}

/* =========================================================
   10. TIMER CEPAT
   ========================================================= */
function startTimer(seconds) {
  stopTimer();
  state.timerTotal = seconds;
  state.timerLeft = seconds;

  $("timerWidget").classList.remove("hidden");
  $("timerDisplay").textContent = state.timerLeft;
  $("timerBarFill").style.width = "100%";

  document.querySelectorAll(".timer-chip").forEach((c) => {
    c.classList.toggle("is-active", Number(c.dataset.seconds) === seconds);
  });

  state.timerInterval = setInterval(() => {
    state.timerLeft -= 1;
    $("timerDisplay").textContent = Math.max(0, state.timerLeft);
    $("timerBarFill").style.width =
      `${(Math.max(0, state.timerLeft) / state.timerTotal) * 100}%`;

    if (state.timerLeft <= 3 && state.timerLeft > 0) {
      playSound("tick");
    }

    if (state.timerLeft <= 0) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
      playSound("alarm");
      showToast("⏰ Waktu habis! Langsung jawab sekarang!");
    }
  }, 1000);
}

function stopTimer() {
  if (state.timerInterval) {
    clearInterval(state.timerInterval);
    state.timerInterval = null;
  }
  $("timerWidget").classList.add("hidden");
  document
    .querySelectorAll(".timer-chip")
    .forEach((c) => c.classList.remove("is-active"));
}

/* =========================================================
   11. MODALS: CUSTOM CARD, FAVORIT, ATURAN, SELESAI
   ========================================================= */
function openModal(id) {
  $(id).classList.remove("hidden");
}

function closeModal(id) {
  $(id).classList.add("hidden");
}

function renderCustomList() {
  const list = $("customCardsList");
  if (state.customCards.length === 0) {
    list.innerHTML = `<p class="empty-note">Belum ada kartu buatanmu. Yuk tambahkan <em>inside joke</em> circle kamu!</p>`;
    return;
  }

  list.innerHTML = [...state.customCards]
    .reverse()
    .map((card) => {
      const meta = getDeckMeta(card.deck);
      return `
        <div class="saved-item">
          <div class="saved-item-body">
            <p>${escapeHtml(card.text)}</p>
            <span class="saved-item-meta">${meta.emoji} ${escapeHtml(meta.name)} • ${LEVEL_LABELS[card.level]}</span>
          </div>
          <div class="saved-item-actions">
            <button type="button" class="mini-icon-btn" data-del-custom="${card.id}" title="Hapus">🗑️</button>
          </div>
        </div>
      `;
    })
    .join("");

  list.querySelectorAll("[data-del-custom]").forEach((btn) => {
    btn.addEventListener("click", () =>
      deleteCustomCard(btn.dataset.delCustom),
    );
  });
}

function deleteCustomCard(cardId) {
  state.customCards = state.customCards.filter((c) => c.id !== cardId);
  state.favorites = state.favorites.filter((id) => id !== cardId);
  writeStorage(STORAGE_KEYS.customCards, state.customCards);
  writeStorage(STORAGE_KEYS.favorites, state.favorites);

  renderCustomList();
  renderDecks();
  updateStatsAndBadges();

  if (!$("gameView").classList.contains("hidden")) {
    state.deckCards = state.deckCards.filter((c) => c.id !== cardId);
    if (state.deckCards.length === 0) {
      goHome();
    } else {
      state.currentIndex = Math.min(
        state.currentIndex,
        state.deckCards.length - 1,
      );
      state.isFlipped = false;
      renderCurrentCard("enter-next");
    }
  }
  showToast("Kartu buatan dihapus");
}

function renderFavoritesList() {
  const all = getAllCards();
  const favCards = state.favorites
    .map((id) => all.find((c) => c.id === id))
    .filter(Boolean);

  const list = $("favCardsList");
  const clearBtn = $("clearFavBtn");

  if (favCards.length === 0) {
    list.innerHTML = `<p class="empty-note">Belum ada kartu favorit. Ketuk tombol <strong>Simpan</strong> saat bermain!</p>`;
    clearBtn.classList.add("hidden");
    return;
  }

  clearBtn.classList.remove("hidden");
  list.innerHTML = favCards
    .map((card) => {
      const meta = getDeckMeta(card.deck);
      return `
        <div class="saved-item">
          <div class="saved-item-body">
            <p>${escapeHtml(card.text)}</p>
            <span class="saved-item-meta">${meta.emoji} ${escapeHtml(meta.name)} • ${LEVEL_LABELS[card.level]}</span>
          </div>
          <div class="saved-item-actions">
            <button type="button" class="mini-icon-btn" data-copy-fav="${card.id}" title="Salin teks">📋</button>
            <button type="button" class="mini-icon-btn" data-remove-fav="${card.id}" title="Hapus">✕</button>
          </div>
        </div>
      `;
    })
    .join("");

  list.querySelectorAll("[data-copy-fav]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const found = favCards.find((c) => c.id === btn.dataset.copyFav);
      if (found && navigator.clipboard) {
        navigator.clipboard
          .writeText(found.text)
          .then(() => showToast("Pertanyaan disalin!"));
      }
    });
  });

  list.querySelectorAll("[data-remove-fav]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.favorites = state.favorites.filter(
        (id) => id !== btn.dataset.removeFav,
      );
      writeStorage(STORAGE_KEYS.favorites, state.favorites);
      updateStatsAndBadges();
      renderFavoritesList();
      if (!$("gameView").classList.contains("hidden")) renderCurrentCard("");
    });
  });
}

function openFinishModal() {
  const meta = getDeckMeta(state.activeDeckId);
  $("finishDeckName").textContent = meta.name;
  $("finishOpenedCount").textContent =
    state.openedIds.size || state.deckCards.length;
  $("finishFavCount").textContent = state.favorites.length;
  openModal("finishModal");
  playSound("win");
  launchConfetti();
}

/* =========================================================
   12. KONFETI CANVAS
   ========================================================= */
function launchConfetti() {
  const canvas = $("confettiCanvas");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = [
    "#ff6b4a",
    "#ffb347",
    "#10b981",
    "#6366f1",
    "#ec4899",
    "#38bdf8",
  ];
  const pieces = Array.from({ length: 110 }, () => ({
    x: canvas.width / 2 + (Math.random() - 0.5) * 200,
    y: canvas.height / 2 - 60,
    vx: (Math.random() - 0.5) * 14,
    vy: Math.random() * -12 - 4,
    size: Math.random() * 7 + 5,
    color: colors[Math.floor(Math.random() * colors.length)],
    rot: Math.random() * Math.PI,
    vrot: (Math.random() - 0.5) * 0.25,
    life: 110 + Math.random() * 40,
  }));

  function frame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = 0;
    pieces.forEach((p) => {
      if (p.life <= 0) return;
      alive += 1;
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.35;
      p.rot += p.vrot;
      p.life -= 1;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = Math.max(0, Math.min(1, p.life / 40));
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
      ctx.restore();
    });

    if (alive > 0) {
      requestAnimationFrame(frame);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }
  requestAnimationFrame(frame);
}

/* =========================================================
   13. GESTUR SWIPE & TAP KARTU (HP + MOUSE)
   ========================================================= */
function setupCardGestures() {
  const wrap = $("activeCardWrap");
  let startX = 0;
  let startY = 0;
  let dragging = false;
  let moved = false;

  wrap.addEventListener("pointerdown", (e) => {
    if (e.target.closest("button")) return;
    if (e.pointerType === "mouse" && e.button !== 0) return;
    dragging = true;
    moved = false;
    startX = e.clientX;
    startY = e.clientY;
    wrap.style.transition = "none";
  });

  wrap.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    if (!moved && Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)) {
      moved = true;
    }
    if (moved) {
      wrap.style.transform = `translateX(${dx}px) rotate(${dx * 0.04}deg)`;
    }
  });

  const endDrag = (e, cancelled = false) => {
    if (!dragging) return;
    dragging = false;
    wrap.style.transition = "";
    const dx = e.clientX - startX;
    wrap.style.transform = "";

    if (cancelled) return;
    if (moved) {
      if (dx < -85) nextCard();
      else if (dx > 85) prevCard();
    } else {
      flipCard();
    }
  };

  wrap.addEventListener("pointerup", (e) => endDrag(e, false));
  wrap.addEventListener("pointercancel", (e) => endDrag(e, true));
  wrap.addEventListener("pointerleave", (e) => {
    if (dragging) endDrag(e, true);
  });
}

/* =========================================================
   14. TEMA, EVENT LISTENER & INISIALISASI
   ========================================================= */
function applyTheme(theme) {
  state.theme = theme;
  document.documentElement.setAttribute("data-theme", theme);
  $("themeToggleBtn").textContent = theme === "dark" ? "☀️" : "🌙";
  writeStorage(STORAGE_KEYS.theme, theme);
}

function init() {
  applyTheme(state.theme);
  $("soundToggleBtn").textContent = state.soundOn ? "🔊" : "🔇";

  updateStatsAndBadges();
  renderDecks();
  setupCardGestures();
  setupInteractiveHero();

  // Jalankan intro maskot kartu remi saat web dibuka
  runIntroSequence();

  // Navbar
  $("brandHomeBtn").addEventListener("click", goHome);
  $("backToLobbyBtn").addEventListener("click", goHome);

  $("themeToggleBtn").addEventListener("click", () => {
    applyTheme(state.theme === "dark" ? "light" : "dark");
  });

  $("soundToggleBtn").addEventListener("click", () => {
    state.soundOn = !state.soundOn;
    $("soundToggleBtn").textContent = state.soundOn ? "🔊" : "🔇";
    writeStorage(STORAGE_KEYS.sound, state.soundOn);
    showToast(state.soundOn ? "Efek suara aktif" : "Efek suara dimatikan");
  });

  $("openFavBtn").addEventListener("click", () => {
    renderFavoritesList();
    openModal("favModal");
  });

  $("openCustomBtn").addEventListener("click", () => {
    renderCustomList();
    openModal("customModal");
  });

  $("openRulesBtn").addEventListener("click", () => openModal("rulesModal"));

  // Close modals
  document.querySelectorAll("[data-close]").forEach((btn) => {
    btn.addEventListener("click", () => closeModal(btn.dataset.close));
  });
  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal(backdrop.id);
    });
  });

  // Hero buttons
  $("quickPlayBtn").addEventListener("click", () => startDeck("all"));
  $("scrollToDecksBtn").addEventListener("click", () => {
    $("decksSection").scrollIntoView({ behavior: "smooth" });
  });

  // Game controls
  $("flipCardBtn").addEventListener("click", flipCard);
  $("nextCardBtn").addEventListener("click", nextCard);
  $("prevCardBtn").addEventListener("click", prevCard);
  $("shuffleDeckBtn").addEventListener("click", shuffleCurrentDeck);
  $("favCardBtn").addEventListener("click", toggleFavoriteCurrent);

  $("deleteCurrentCustomBtn").addEventListener("click", (e) => {
    e.stopPropagation();
    const card = state.deckCards[state.currentIndex];
    if (card) deleteCustomCard(card.id);
  });

  // Level filters
  document.querySelectorAll("#levelFilters .chip").forEach((chip) => {
    chip.addEventListener("click", () => applyLevelFilter(chip.dataset.level));
  });

  // Timer chips
  document.querySelectorAll(".timer-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const sec = Number(chip.dataset.seconds);
      if (state.timerInterval && state.timerTotal === sec) stopTimer();
      else startTimer(sec);
    });
  });
  $("timerStopBtn").addEventListener("click", stopTimer);

  // Player controls
  $("togglePlayersBtn").addEventListener("click", () => {
    $("playerBar").classList.toggle("hidden");
  });

  $("addPlayerForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const input = $("playerNameInput");
    const name = input.value.trim();
    if (!name) return;
    if (state.players.length >= 16) {
      showToast("Maksimal 16 pemain ya!");
      return;
    }
    state.players.push(name);
    input.value = "";
    writeStorage(STORAGE_KEYS.players, state.players);
    renderPlayers();
  });

  $("randomTurnBtn").addEventListener("click", () => {
    if (state.players.length < 2) return;
    let nextIdx = state.currentPlayerIndex;
    while (nextIdx === state.currentPlayerIndex) {
      nextIdx = Math.floor(Math.random() * state.players.length);
    }
    state.currentPlayerIndex = nextIdx;
    renderPlayers();
    playSound("shuffle");
    showToast(`🎲 Giliran ${state.players[nextIdx]}!`);
  });

  // Form tambah kartu custom
  $("customCardForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const deck = $("customDeckSelect").value;
    const level = $("customLevelSelect").value;
    const text = $("customQuestionInput").value.trim();
    const bonus = $("customBonusInput").value.trim();
    if (!text) return;

    const newCard = {
      id: `custom-${Date.now()}-${Math.floor(Math.random() * 999)}`,
      deck,
      level,
      text,
      bonus,
    };

    state.customCards.push(newCard);
    writeStorage(STORAGE_KEYS.customCards, state.customCards);
    $("customQuestionInput").value = "";
    $("customBonusInput").value = "";

    renderCustomList();
    renderDecks();
    updateStatsAndBadges();

    if (
      !$("gameView").classList.contains("hidden") &&
      (state.activeDeckId === deck || state.activeDeckId === "all") &&
      (state.levelFilter === "all" || state.levelFilter === level)
    ) {
      state.deckCards.splice(state.currentIndex + 1, 0, newCard);
      renderCurrentCard("");
    }

    playSound("fav");
    showToast("Kartu baru berhasil ditambahkan! ✨");
  });

  $("clearFavBtn").addEventListener("click", () => {
    state.favorites = [];
    writeStorage(STORAGE_KEYS.favorites, []);
    updateStatsAndBadges();
    renderFavoritesList();
    if (!$("gameView").classList.contains("hidden")) renderCurrentCard("");
    showToast("Semua favorit dibersihkan");
  });

  // Finish modal actions
  $("replayDeckBtn").addEventListener("click", () => {
    closeModal("finishModal");
    startDeck(state.activeDeckId);
  });

  $("chooseOtherDeckBtn").addEventListener("click", () => {
    closeModal("finishModal");
    goHome();
  });

  // Keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!$("introOverlay").classList.contains("is-fading")) {
        finishIntro();
      }
      ["customModal", "favModal", "rulesModal", "finishModal"].forEach(
        closeModal,
      );
      return;
    }

    const isTyping = ["INPUT", "TEXTAREA", "SELECT"].includes(
      document.activeElement.tagName,
    );
    if (isTyping || $("gameView").classList.contains("hidden")) return;
    if (document.querySelector(".modal-backdrop:not(.hidden)")) return;

    if (e.code === "Space" || e.key === "Enter") {
      e.preventDefault();
      flipCard();
    } else if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") {
      nextCard();
    } else if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") {
      prevCard();
    } else if (e.key.toLowerCase() === "s") {
      shuffleCurrentDeck();
    } else if (e.key.toLowerCase() === "f") {
      toggleFavoriteCurrent();
    }
  });
}

init();
