const TMDB_API_KEY = '31e2bce43c60207e9fa4d3b86d722f6e';

const BASE_API = 'https://' + 'api.themoviedb.org' + '/3';
const IMG_BASE = 'https://' + 'image.tmdb.org' + '/t/p/w500';
const IMDB_BASE = 'https://' + 'imdb.com' + '/title/';

// --- WEB AUDIO API SİNEMATİK SES MOTORU ---
let soundEnabled = true;
let audioCtx = null;

function initAudio() {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
}

document.getElementById('soundToggleBtn').addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    const btn = document.getElementById('soundToggleBtn');
    btn.textContent = soundEnabled ? '🔊 Ses Açık' : '🔇 Sessiz';
    if (soundEnabled) playUiClick();
});

function playUiClick() {
    if (!soundEnabled) return;
    initAudio();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(520, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(180, audioCtx.currentTime + 0.08);
    gain.gain.setValueAtTime(0.12, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.08);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.09);
}

function playMoodSound(moodId) {
    if (!soundEnabled) return;
    initAudio();
    const now = audioCtx.currentTime;

    if (moodId === 'comedy') {
        [523.25, 659.25, 783.99, 1046.50].forEach((freq, i) => {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(freq, now + i * 0.07);
            gain.gain.setValueAtTime(0.15, now + i * 0.07);
            gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.07 + 0.35);
            osc.connect(gain); gain.connect(audioCtx.destination);
            osc.start(now + i * 0.07); osc.stop(now + i * 0.07 + 0.36);
        });
    } else if (moodId === 'twist') {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(140, now);
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.35);
        osc.frequency.exponentialRampToValueAtTime(95, now + 0.7);
        gain.gain.setValueAtTime(0.18, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.72);
        osc.connect(gain); gain.connect(audioCtx.destination);
        osc.start(now); osc.stop(now + 0.75);
    } else if (moodId === 'thriller') {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(110, now);
        osc.frequency.exponentialRampToValueAtTime(32, now + 0.85);
        gain.gain.setValueAtTime(0.45, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.9);
        osc.connect(gain); gain.connect(audioCtx.destination);
        osc.start(now); osc.stop(now + 0.92);
    } else if (moodId === 'philosophy') {
        [220, 330, 440].forEach((freq) => {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, now);
            gain.gain.setValueAtTime(0.12, now);
            gain.gain.exponentialRampToValueAtTime(0.0008, now + 1.1);
            osc.connect(gain); gain.connect(audioCtx.destination);
            osc.start(now); osc.stop(now + 1.15);
        });
    } else if (moodId === 'documentary') {
        [440, 554.37, 659.25, 880].forEach((freq, i) => {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, now + i * 0.09);
            gain.gain.setValueAtTime(0.12, now + i * 0.09);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.95);
            osc.connect(gain); gain.connect(audioCtx.destination);
            osc.start(now + i * 0.09); osc.stop(now + 1.0);
        });
    } else if (moodId === 'mystery') {
        [146.83, 174.61, 220].forEach((freq) => {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(freq, now);
            gain.gain.setValueAtTime(0.16, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.85);
            osc.connect(gain); gain.connect(audioCtx.destination);
            osc.start(now); osc.stop(now + 0.9);
        });
    } else if (moodId === 'gourmet') {
        for (let i = 0; i < 8; i++) {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = 'square';
            osc.frequency.setValueAtTime(160, now + i * 0.08);
            gain.gain.setValueAtTime(0.08, now + i * 0.08);
            gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.03);
            osc.connect(gain); gain.connect(audioCtx.destination);
            osc.start(now + i * 0.08); osc.stop(now + i * 0.08 + 0.035);
        }
    } else if (moodId === 'action') {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(320, now);
        osc.frequency.exponentialRampToValueAtTime(45, now + 0.45);
        gain.gain.setValueAtTime(0.32, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.48);
        osc.connect(gain); gain.connect(audioCtx.destination);
        osc.start(now); osc.stop(now + 0.5);
    } else if (moodId === 'drama') {
        [261.63, 311.13, 392.00].forEach((freq) => {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, now);
            gain.gain.setValueAtTime(0.14, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 1.0);
            osc.connect(gain); gain.connect(audioCtx.destination);
            osc.start(now); osc.stop(now + 1.05);
        });
    } else if (moodId === 'scifi_fantasy') {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(900, now);
        osc.frequency.exponentialRampToValueAtTime(190, now + 0.65);
        gain.gain.setValueAtTime(0.16, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.7);
        osc.connect(gain); gain.connect(audioCtx.destination);
        osc.start(now); osc.stop(now + 0.72);
    } else if (moodId === 'literature') {
        const bufferSize = audioCtx.sampleRate * 0.55;
        const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            data[i] = Math.random() * 2 - 1;
        }
        const noise = audioCtx.createBufferSource();
        noise.buffer = buffer;
        const filter = audioCtx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(1400, now);
        const gain = audioCtx.createGain();
        gain.gain.setValueAtTime(0.01, now);
        gain.gain.linearRampToValueAtTime(0.22, now + 0.15);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
        noise.connect(filter); filter.connect(gain); gain.connect(audioCtx.destination);
        noise.start(now);
    } else {
        playUiClick();
    }
}

const themes = [
    { class: 'theme-crimson', label: '🎬 Sinema Perdesi Kızılı' },
    { class: 'theme-noir-blue', label: '🌌 Neo-Noir Gece Mavisi' },
    { class: 'theme-amber', label: '🎞️ Altın Çağ Kehribarı' },
    { class: 'theme-emerald', label: '🧪 Gizemli Zümrüt Yeşili' }
];
let currentThemeIndex = 0;

function cycleBackgroundTheme() {
    currentThemeIndex = (currentThemeIndex + 1) % themes.length;
    document.body.className = themes[currentThemeIndex].class;
    const label = document.getElementById('themeLabel');
    if (label) label.textContent = themes[currentThemeIndex].label;
}

function triggerTransition(fxType, callback, soundMoodId = null) {
    if (soundMoodId) playMoodSound(soundMoodId);
    else playUiClick();

    const fxMap = {
        curtain: 'fxCurtain',
        book: 'fxBook',
        cyber: 'fxCyber',
        shutter: 'fxShutter',
        iris: 'fxIris'
    };
    const el = document.getElementById(fxMap[fxType] || 'fxCurtain');
    el.classList.add('active');

    setTimeout(() => {
        cycleBackgroundTheme();
        callback();
        window.scrollTo(0, 0);
        setTimeout(() => {
            el.classList.remove('active');
        }, 250);
    }, 700);
}

const moods = [
    { id: 'comedy', fx: 'curtain', title: 'Kafam dağılsın, bolca güleyim', desc: 'Günün yorgunluğunu unutturacak absürt durumlar ve keskin mizah.', img: 'img/komedi.png.png', genres: '35' },
    { id: 'twist', fx: 'shutter', title: 'Beynim yansın, ters köşe olayım', desc: 'Finalinde koltuktan fırlatacak, kurgusu zekice örülmüş şok edici hikâyeler.', img: 'img/terskose.png.png', genres: '53,9648' },
    { id: 'thriller', fx: 'shutter', title: 'Gerilimden koltuğa yapışayım', desc: 'Her sahnesinde nabzını yükselten, tekinsiz ve nefes kesen bir atmosfer.', img: 'img/gerilim.png.png', genres: '53,27' },
    { id: 'philosophy', fx: 'iris', title: 'Zihnim açılsın, sorgulayayım', desc: 'Varoluş, ahlak, gerçeklik ve insan doğası üzerine derin felsefi anlatılar.', img: 'img/platon.png.png', genres: '18' },
    { id: 'documentary', fx: 'iris', title: 'Yeni şeyler öğreneyim, ufkum genişlesin', desc: 'Bilim, tarih, doğa ve gerçek insan hikâyeleriyle dolu ufuk açıcı yapımlar.', img: 'img/belgesel.png.png', genres: '99' },
    { id: 'mystery', fx: 'shutter', title: 'İpuçlarını birleştireyim, bulmaca çözeyim', desc: 'Katil kim sorusunun peşinde, adım adım çözülen karanlık gizemler.', img: 'img/gizem.png.png', genres: '9648,80' },
    { id: 'gourmet', fx: 'iris', title: 'Sinema gurmesiyim, klasik & sanat arıyorum', desc: 'Sürreal anlatımlar, tek mekân başyapıtları ve sinema tarihine damga vurmuş kült eserler.', img: 'img/lynch.png.png', genres: '18' },
    { id: 'action', fx: 'curtain', title: 'Nabzım yükselsin, saf aksiyon olsun', desc: 'Yüksek tempo, kusursuz koreografiler ve bir an bile düşmeyen adrenalin.', img: 'img/aksiyon.png.png', genres: '28,12' },
    { id: 'drama', fx: 'iris', title: 'İçime işlesin, biraz duygusallaşayım', desc: 'Kalbe dokunan insan hikâyeleri, melankoli ve unutulmaz duygusal derinlik.', img: 'img/dram.png.png', genres: '18,10749' },
    { id: 'scifi_fantasy', fx: 'cyber', title: 'Gerçeklikten kopayım, başka evrene gideyim', desc: 'Büyülü dünyalar, orta çağ efsaneleri veya uzak galaksilerle kusursuz bir kaçış.', img: 'img/distopik.png.png', genres: '14,878' },
    { id: 'literature', fx: 'book', title: 'Sayfalardan beyaz perdeye: Kitap uyarlamaları', desc: 'Usta yazarların kaleminden sinemaya aktarılan, edebi gücü yüksek hikâyeler.', img: 'img/camus.png.png', genres: '18' }
];

function getQuestionsForMood(moodId) {
    const customStep2 = {
        comedy: [
            { text: 'Ofis ve arkadaş ortamı durum komedisi (Sitcom)', genre: '35' },
            { text: 'Zekice işlenmiş kara mizah ve ironi', genre: '35,18' },
            { text: 'Absürt ve sınır tanımayan komedi', genre: '35' },
            { text: 'Suç ve aksiyonla harmanlanmış komedi', genre: '35,80' },
            { text: 'Romantik ve sıcak yol hikâyesi komedisi', genre: '35,10749' }
        ],
        twist: [
            { text: 'Psikolojik zihin oyunları ve paranoya', genre: '53,9648' },
            { text: 'Karanlık seri katil ve dedektiflik düğümü', genre: '80,53' },
            { text: 'Zaman yolculuğu ve paralel gerçeklik paradoksu', genre: '878,9648' },
            { text: 'İntikam planı üzerine kurulu şok edici final', genre: '53,80' },
            { text: 'Gerçeklik algısını yıkan sürreal kurgu', genre: '9648,18' }
        ],
        thriller: [
            { text: 'Psikolojik baskı ve tekinsiz atmosfer', genre: '53' },
            { text: 'Kapalı alan ve hayatta kalma mücadelesi', genre: '53,27' },
            { text: 'Doğaüstü ve tekinsiz korku ögeleri', genre: '27,9648' },
            { text: 'Politik komplo ve devlet sırları gerilimi', genre: '53,80' },
            { text: 'Distopik bir sistemde kaçış gerilimi', genre: '53,878' }
        ],
        philosophy: [
            { text: 'Varoluşçuluk ve hayatın anlamı sorgulaması', genre: '18' },
            { text: 'Vicdan, ahlak ve toplumsal sınıf çatışması', genre: '18' },
            { text: 'Bilinç, yapay zeka ve simülasyon teorisi', genre: '878,18' },
            { text: 'Adalet sistemi ve önyargıların sorgulanması', genre: '18,80' },
            { text: 'Ölüm, zaman ve insanın yalnızlığı', genre: '18' }
        ],
        documentary: [
            { text: 'Uzay, kozmos ve evrenin bilinmeyenleri', genre: '99' },
            { text: 'Tarihin kırılma anları ve biyografiler', genre: '99,36' },
            { text: 'Doğa, yaban hayat ve gezegenimiz', genre: '99' },
            { text: 'Gerçek suç dosyaları ve gizemli olaylar', genre: '99,80' },
            { text: 'Sanat, müzik ve insan hikâyeleri', genre: '99' }
        ],
        mystery: [
            { text: 'Karanlık ve ağır tempolu dedektiflik', genre: '80,9648' },
            { text: 'İpuçlarını birleştirmeli klasik bulmaca', genre: '9648' },
            { text: 'Küçük bir kasabanın gizli kalmış sırları', genre: '9648,18' },
            { text: 'Gerçek olaylardan esinlenen faili meçhul vakalar', genre: '80,9648' },
            { text: 'Felsefi derinliği olan varoluşsal gizem', genre: '9648,53' }
        ],
        gourmet: [
            { text: '1980 öncesi siyah-beyaz ve altın çağ klasikleri', genre: '18', era: '1930-01-01', eraEnd: '1980-01-01' },
            { text: 'David Lynch tarzı sürreal ve rüya gibi sanat filmleri', genre: '9648,18' },
            { text: 'Tek mekânda geçen yoğun diyaloglu başyapıtlar', genre: '18' },
            { text: 'Cannes & Venedik ödüllü festival sineması', genre: '18' },
            { text: 'İnsan ruhunun karanlığına inen auteur yapımlar', genre: '18,53' }
        ],
        action: [
            { text: 'Kusursuz koreografili yakın dövüş ve intikam', genre: '28,80' },
            { text: 'Orta Çağ, samuray ve tarihi meydan savaşları', genre: '28,36' },
            { text: 'Ajanlık, soygun ve taktiksel operasyon', genre: '28,53' },
            { text: 'Nefes kesen takip ve hayatta kalma', genre: '28,12' },
            { text: 'Bilim kurgu destekli yüksek adrenalin', genre: '28,878' }
        ],
        drama: [
            { text: 'Umut ve insanlık üzerine dokunaklı hikâye', genre: '18' },
            { text: 'Aile bağları, vicdan ve geçmişle yüzleşme', genre: '18' },
            { text: 'Melankolik ve romantik "ya şöyle olsaydı" dramı', genre: '18,10749' },
            { text: 'Ahlaki ikilemlerle dolu gerçekçi hayat kesiti', genre: '18' },
            { text: 'Müzik ve sanat tutkusuyla örülü dram', genre: '18,10402' }
        ],
        scifi_fantasy: [
            { text: 'Orta Çağ & Orta Dünya epik fantastik evrenler', genre: '14' },
            { text: 'Derin uzay ve kozmik bilinmezlikler', genre: '878' },
            { text: 'Siberpunk, neon ışıklar ve distopya', genre: '878' },
            { text: 'Zaman yolculuğu ve paralel evrenler', genre: '878,9648' },
            { text: 'Büyü, mitoloji ve kadim efsaneler', genre: '14,12' }
        ],
        literature: [
            { text: 'Dünya klasiklerinden uyarlanan dönem eserleri', genre: '18,36' },
            { text: 'Modern edebiyat ve psikolojik roman uyarlamaları', genre: '18,53' },
            { text: 'Varoluşçu ve felsefi roman uyarlamaları (Camus vb.)', genre: '18' },
            { text: 'Distopik ve bilim kurgu roman uyarlamaları', genre: '878,18' },
            { text: 'Suç, gizem ve polisiye roman uyarlamaları', genre: '80,9648' }
        ]
    };

    return [
        {
            q: '1. Bugün hangi formatta bir yapım izlemek istersin?',
            opts: [
                { text: 'Tek gecelik sağlam bir Film', type: 'format', val: 'movie' },
                { text: 'İçine dalacağım sürükleyici bir Dizi', type: 'format', val: 'tv' },
                { text: 'Kısa ve vurucu Mini Dizi', type: 'format', val: 'tv' },
                { text: 'Sinema tarihinden zamansız bir Film', type: 'format', val: 'movie' },
                { text: 'Fark etmez, ikisi de olur', type: 'format', val: 'movie' }
            ]
        },
        {
            q: '2. Seçtiğin ruh halinin hangi alt atmosferi sana daha yakın?',
            opts: (customStep2[moodId] || customStep2.gourmet).map(o => ({ ...o, type: 'sub' }))
        },
        {
            q: '3. Hangi coğrafyanın sinema dili seni daha çok çeker?',
            opts: [
                { text: 'Coğrafya fark etmez, gizli bir dünya hazinesi olsun', type: 'lang', val: '' },
                { text: 'Türk Sineması & nitelikli yerli yapımlar', type: 'lang', val: 'tr' },
                { text: 'İran Sinemasının şiirsel ve insani derinliği', type: 'lang', val: 'fa' },
                { text: 'Kore & Japon Sinemasının usta işi kurguları', type: 'lang', val: 'ko' },
                { text: 'Avrupa Sineması (Fransız, İtalyan, İskandinav)', type: 'lang', val: 'fr' }
            ]
        },
        {
            q: '4. Hangi dönemin yapımlarını tercih edersin?',
            opts: [
                { text: 'Modern başyapıtlar (2015 ve sonrası)', type: 'era', val: '2015-01-01', valEnd: '' },
                { text: '2000 - 2015 arası altın dönem', type: 'era', val: '2000-01-01', valEnd: '2015-01-01' },
                { text: '80\'ler ve 90\'ların kült klasikleri', type: 'era', val: '1980-01-01', valEnd: '2000-01-01' },
                { text: '1980 öncesi siyah-beyaz ve zamansız klasikler', type: 'era', val: '1930-01-01', valEnd: '1980-01-01' },
                { text: 'Yılı hiç fark etmez, kalitesi yüksek olsun', type: 'era', val: '', valEnd: '' }
            ]
        },
        {
            q: '5. Keşif tercihin nasıl olsun? (İstersen aşağıya kendi notunu da yaz)',
            opts: [
                { text: 'Az bilinen gizli hazineler ve festival filmleri', type: 'gem', val: 'hidden' },
                { text: 'Eleştirmenlerden tam not almış başyapıtlar', type: 'gem', val: 'top' },
                { text: 'İlk dakikadan içine çeken akıcı yapımlar', type: 'gem', val: 'fast' },
                { text: 'Yavaş yavaş demlenen ağır ve derin hikâyeler', type: 'gem', val: 'slow' },
                { text: 'Beni tamamen şaşırt!', type: 'gem', val: 'random' }
            ]
        }
    ];
}

let selectedMood = null;
let currentQuestions = [];
let currentStepIndex = 0;
let filters = { format: 'movie', subGenre: '', lang: '', era: '', eraEnd: '', gem: 'hidden' };

function showScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
}

document.getElementById('startBtn').addEventListener('click', () => {
    renderMoods();
    triggerTransition('curtain', () => showScreen('mood-screen'));
});

document.getElementById('logoBtn').addEventListener('click', () => {
    triggerTransition('curtain', () => showScreen('hero-screen'));
});

document.getElementById('backToMoodsBtn').addEventListener('click', () => {
    playUiClick();
    cycleBackgroundTheme();
    showScreen('mood-screen');
});

function renderMoods() {
    const grid = document.getElementById('mood-grid');
    grid.innerHTML = '';
    moods.forEach((mood, idx) => {
        const card = document.createElement('div');
        card.className = 'mood-card';
        card.innerHTML = `
            <span class="card-number">#${idx + 1}</span>
            <img src="${mood.img}" alt="${mood.title}">
            <div class="card-content">
                <h3>${mood.title}</h3>
                <p>${mood.desc}</p>
            </div>
        `;
        card.addEventListener('click', () => startWizard(mood));
        grid.appendChild(card);
    });
}

function startWizard(mood) {
    selectedMood = mood;
    currentQuestions = getQuestionsForMood(mood.id);
    currentStepIndex = 0;
    filters = { format: 'movie', subGenre: mood.genres, lang: '', era: '', eraEnd: '', gem: 'hidden' };

    triggerTransition(mood.fx, () => {
        showScreen('wizard-screen');
        renderWizardStep();
    }, mood.id);
}

function renderWizardStep() {
    cycleBackgroundTheme();
    const box = document.getElementById('wizard-box');
    const stepData = currentQuestions[currentStepIndex];
    const isLastStep = currentStepIndex === currentQuestions.length - 1;
    const progressPercent = ((currentStepIndex + 1) / 5) * 100;
    const letters = ['A', 'B', 'C', 'D', 'E'];

    box.innerHTML = `
        <div class="progress-track"><div class="progress-fill" style="width: ${progressPercent}%"></div></div>
        <div class="step-indicator">Sahne ${currentStepIndex + 1} / 5 • ${selectedMood.title}</div>
        <div class="wizard-question">${stepData.q}</div>
        <div class="options-list" id="opt-list"></div>
        ${isLastStep ? `
            <div class="custom-input-area">
                <label for="customPrompt">Aradığın özel bir kelime/konu varsa yaz (Örn: orta çağ, hapishane, uzay, dedektif - Zorunlu değil):</label>
                <textarea id="customPrompt" class="custom-textarea" rows="2" placeholder="Boş bırakırsan 5 sahnedeki seçimlerine göre en iyi 5 yapımı getirir..."></textarea>
            </div>
        ` : ''}
    `;

    const list = document.getElementById('opt-list');
    stepData.opts.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerHTML = `
            <div class="opt-left">
                <span class="opt-letter">${letters[idx]}</span>
                <span>${opt.text}</span>
            </div>
            <span>→</span>
        `;
        btn.addEventListener('click', () => {
            playUiClick();
            if (opt.type === 'format') filters.format = opt.val;
            if (opt.type === 'sub') {
                if (opt.genre) filters.subGenre = opt.genre;
                if (opt.era) filters.era = opt.era;
                if (opt.eraEnd) filters.eraEnd = opt.eraEnd;
            }
            if (opt.type === 'lang') filters.lang = opt.val;
            if (opt.type === 'era') {
                filters.era = opt.val;
                filters.eraEnd = opt.valEnd || '';
            }
            if (opt.type === 'gem') filters.gem = opt.val;

            if (!isLastStep) {
                currentStepIndex++;
                renderWizardStep();
            } else {
                const customInput = document.getElementById('customPrompt');
                const customText = customInput ? customInput.value.trim() : '';
                triggerTransition(selectedMood.fx, () => {
                    showScreen('results-screen');
                    fetchLiveMoviesFromTMDB(customText);
                }, selectedMood.id);
            }
        });
        list.appendChild(btn);
    });
}

async function getImdbId(format, id) {
    try {
        const res = await fetch(`${BASE_API}/${format}/${id}/external_ids?api_key=${TMDB_API_KEY}`);
        const data = await res.json();
        return data.imdb_id || '';
    } catch {
        return '';
    }
}

async function fetchLiveMoviesFromTMDB(customText) {
    const container = document.getElementById('results-container');
    container.innerHTML = `<div class="results-header"><h2>🎬 UckSine Arşivi Taranıyor...</h2><p>Yüz binlerce yapım arasından sana en uygun 5 başyapıt seçiliyor.</p></div>`;

    try {
        let safeGenre = filters.subGenre;
        if (filters.format === 'tv') {
            safeGenre = safeGenre.replace('14', '10765').replace('878', '10765').replace('28', '10759').replace('12', '10759').replace('53', '9648');
        }

        const dateGte = filters.format === 'movie' ? 'primary_release_date.gte' : 'first_air_date.gte';
        const dateLte = filters.format === 'movie' ? 'primary_release_date.lte' : 'first_air_date.lte';
        const minVotes = filters.lang ? 20 : 100;
        const pageNum = (filters.gem === 'hidden' || filters.gem === 'random') ? Math.floor(Math.random() * 3) + 1 : 1;

        let items = [];

        if (customText.length > 1) {
            const searchUrl = `${BASE_API}/search/${filters.format}?api_key=${TMDB_API_KEY}&language=tr-TR&query=${encodeURIComponent(customText)}&page=1`;
            const res = await fetch(searchUrl);
            const data = await res.json();
            items = data.results || [];
        } else {
            let url = `${BASE_API}/discover/${filters.format}?api_key=${TMDB_API_KEY}&language=tr-TR&sort_by=vote_average.desc&vote_count.gte=${minVotes}&page=${pageNum}`;
            if (safeGenre) url += `&with_genres=${safeGenre}`;
            if (filters.lang) url += `&with_original_language=${filters.lang}`;
            if (filters.era) url += `&${dateGte}=${filters.era}`;
            if (filters.eraEnd) url += `&${dateLte}=${filters.eraEnd}`;

            const res = await fetch(url);
            const data = await res.json();
            items = data.results || [];

            if (items.length < 5) {
                let fallbackUrl = `${BASE_API}/discover/${filters.format}?api_key=${TMDB_API_KEY}&language=tr-TR&sort_by=vote_average.desc&vote_count.gte=15&page=1`;
                if (safeGenre) fallbackUrl += `&with_genres=${safeGenre}`;
                if (filters.lang) fallbackUrl += `&with_original_language=${filters.lang}`;

                const res2 = await fetch(fallbackUrl);
                const data2 = await res2.json();
                items = data2.results || [];
            }

            if (items.length < 5 && safeGenre) {
                let broadUrl = `${BASE_API}/discover/${filters.format}?api_key=${TMDB_API_KEY}&language=tr-TR&sort_by=vote_average.desc&vote_count.gte=100&with_genres=${safeGenre}&page=1`;
                const res3 = await fetch(broadUrl);
                const data3 = await res3.json();
                items = data3.results || [];
            }
        }

        const topFive = items.slice(0, 5);

        if (topFive.length === 0) {
            renderGentleFallback();
            return;
        }

        const moviesWithImdb = await Promise.all(
            topFive.map(async m => {
                const imdbId = await getImdbId(filters.format, m.id);
                return { ...m, imdbId };
            })
        );

        renderFiveMovies(moviesWithImdb, customText);

    } catch (err) {
        console.error(err);
        renderGentleFallback();
    }
}

function renderFiveMovies(movies, customText) {
    const container = document.getElementById('results-container');
    container.innerHTML = `
        <div class="results-header">
            <h2>UckSine Senin İçin 5 Özel Yapım Seçti</h2>
            <p>5 sahnelik atmosfer analizine göre canlı veritabanından özenle filtrelendi.</p>
        </div>
        <div class="movies-grid">
            ${movies.map(m => {
                const title = m.title || m.name;
                const date = (m.release_date || m.first_air_date || '').split('-')[0] || 'Klasik';
                const rating = m.vote_average ? m.vote_average.toFixed(1) : '8.0';
                const poster = m.poster_path ? `${IMG_BASE}${m.poster_path}` : '';
                const overview = m.overview || 'Bu özel yapım seçtiğin atmosfer ve kategori kriterleriyle yüksek uyum gösteriyor.';
                const imdbLink = m.imdbId ? `${IMDB_BASE}${m.imdbId}/` : 'https://' + 'imdb.com' + '/find/?q=' + encodeURIComponent(title);

                return `
                    <div class="movie-card">
                        <div>
                            ${poster ? `<div class="poster-wrap"><img src="${poster}" alt="${title}"></div>` : ''}
                            <div class="movie-top">
                                <span class="movie-type">${filters.format === 'movie' ? '🎬 Film' : '📺 Dizi'}</span>
                                <span class="movie-rating">★ ${rating}</span>
                            </div>
                            <h3>${title}</h3>
                            <div class="movie-meta">${date} • Dil: ${(m.original_language || '').toUpperCase()}</div>
                            <p class="movie-desc">${overview}</p>
                        </div>
                        <a href="${imdbLink}" target="_blank" rel="noopener noreferrer" class="imdb-btn">IMDb'de İncele ↗</a>
                    </div>
                `;
            }).join('')}
        </div>
        <div style="text-align: center; margin-top: 48px; display: flex; gap: 16px; justify-content: center; flex-wrap: wrap;">
            <button class="cta-button" id="shuffleMoreBtn">🔄 Aynı Kriterlerle 5 Yeni Yapım Getir</button>
            <button class="cta-button" style="background: rgba(255,255,255,0.08); box-shadow: none;" id="newSearchBtn">Baştan Seçim Yap</button>
        </div>
    `;

    document.getElementById('shuffleMoreBtn').addEventListener('click', () => {
        playUiClick();
        cycleBackgroundTheme();
        fetchLiveMoviesFromTMDB(customText);
    });

    document.getElementById('newSearchBtn').addEventListener('click', () => {
        triggerTransition('curtain', () => showScreen('mood-screen'));
    });
}

function renderGentleFallback() {
    const container = document.getElementById('results-container');
    container.innerHTML = `
        <div class="gentle-fallback">
            <h3>Galiba aradığınızı bu yöntemle bulamadık...</h3>
            <p>
                Yazdığın özel detay çok niş kaldı sevgili dostum. İstersen aşağıdaki <strong>3 alternatif kategoriden</strong> birini seçerek hemen başka yöntemlerle 5 harika yapıma ulaşabiliriz!
            </p>
            <div class="fallback-categories">
                <button class="option-btn" id="fbMoodTop">
                    <div class="opt-left"><span class="opt-letter">1</span><span>"${selectedMood.title}" Ruh Halinin En Yüksek Puanlı 5 Yapımı</span></div>
                    <span>→</span>
                </button>
                <button class="option-btn" id="fbWorldCinema">
                    <div class="opt-left"><span class="opt-letter">2</span><span>Kore & Uzak Doğu Sinemasından 5 Seçkin Başyapıt</span></div>
                    <span>→</span>
                </button>
                <button class="option-btn" id="fbTurkishCinema">
                    <div class="opt-left"><span class="opt-letter">3</span><span>Türk Sinemasının En Beğenilen 5 Yapımı</span></div>
                    <span>→</span>
                </button>
            </div>
            <div class="back-link" style="margin-top: 30px;" id="fbBackHome">← Tüm ruh hallerine geri dön</div>
        </div>
    `;

    document.getElementById('fbMoodTop').addEventListener('click', () => {
        playUiClick();
        filters.lang = ''; filters.era = ''; filters.eraEnd = '';
        fetchLiveMoviesFromTMDB('');
    });

    document.getElementById('fbWorldCinema').addEventListener('click', () => {
        playUiClick();
        filters.lang = 'ko'; filters.era = ''; filters.eraEnd = '';
        fetchLiveMoviesFromTMDB('');
    });

    document.getElementById('fbTurkishCinema').addEventListener('click', () => {
        playUiClick();
        filters.lang = 'tr'; filters.era = ''; filters.eraEnd = '';
        fetchLiveMoviesFromTMDB('');
    });

    document.getElementById('fbBackHome').addEventListener('click', () => {
        playUiClick();
        showScreen('mood-screen');
    });
}
