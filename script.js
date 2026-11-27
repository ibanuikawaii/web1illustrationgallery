// サンプルアート生成用ヘルパー（実画像に差し替える場合は 'images/art1.png' のようにパスを書き換えてください）
function createSampleArt(bg1, bg2, accent, titleText) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
      <defs>
        <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${bg1}"/>
          <stop offset="100%" stop-color="${bg2}"/>
        </linearGradient>
      </defs>
      <rect width="800" height="600" fill="url(#g)"/>
      <circle cx="580" cy="180" r="110" fill="${accent}" opacity="0.35"/>
      <polygon points="120,520 340,260 540,520" fill="#ffffff" opacity="0.18"/>
      <polygon points="360,520 550,310 730,520" fill="#ffffff" opacity="0.28"/>
      <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle"
            fill="#ffffff" font-family="sans-serif" font-size="32" font-weight="bold" letter-spacing="4">
        ${titleText}
      </text>
    </svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

// 作品データ一覧（ここを編集するだけで作品を追加・変更できます）
const artworks = [
  {
    id: 1,
    title: '夜明けの街とシリウス',
    category: 'landscape',
    categoryLabel: '風景・背景',
    date: '2026.10',
    tool: 'CLIP STUDIO PAINT',
    description: '早朝の澄んだ空気感とグラデーションを意識して描いた背景イラストです。光の差し込む角度と影の青みのバランスにこだわりました。',
    image: createSampleArt('#1e1b4b', '#3b82f6', '#fde047', 'DAWN SKY')
  },
  {
    id: 2,
    title: '蒼い瞳の旅人',
    category: 'character',
    categoryLabel: 'キャラクター',
    date: '2026.09',
    tool: 'CLIP STUDIO PAINT',
    description: 'オリジナルキャラクターの立ち絵イラスト。衣装のシルエットと、逆光によるリムライト（輪郭光）の表現を工夫しました。',
    image: createSampleArt('#0f172a', '#0d9488', '#5eead4', 'BLUE TRAVELER')
  },
  {
    id: 3,
    title: '静寂のパレット',
    category: 'original',
    categoryLabel: 'オリジナル',
    date: '2026.08',
    tool: 'CLIP STUDIO PAINT',
    description: '色彩設計と構図のバランスをテーマに制作した一枚。余白を活かしつつ視線が中央に集まるよう明暗差を整理しています。',
    image: createSampleArt('#4c0519', '#e11d48', '#fda4af', 'SILENT PALETTE')
  },
  {
    id: 4,
    title: '黄昏の駅ホーム',
    category: 'landscape',
    categoryLabel: '風景・背景',
    date: '2026.07',
    tool: 'CLIP STUDIO PAINT',
    description: '夕暮れ時のノスタルジックな雰囲気を表現するため、オレンジと紫の補色関係をベースに配色しました。',
    image: createSampleArt('#431407', '#ea580c', '#fef08a', 'TWILIGHT STATION')
  },
  {
    id: 5,
    title: '星屑のメロディ',
    category: 'character',
    categoryLabel: 'キャラクター',
    date: '2026.06',
    tool: 'CLIP STUDIO PAINT',
    description: '音楽と星空をモチーフにしたキャラクターイラスト。透明感のある瞳の塗り込みとブラシの質感に力を入れました。',
    image: createSampleArt('#2e1065', '#7c3aed', '#e879f9', 'STARDUST MELODY')
  },
  {
    id: 6,
    title: '幾何学の庭園',
    category: 'original',
    categoryLabel: 'オリジナル',
    date: '2026.05',
    tool: 'CLIP STUDIO PAINT',
    description: 'グラフィックデザイン的なアプローチを取り入れ、シンプルな図形と色面の構成で奥行きを表現した作品です。',
    image: createSampleArt('#064e3b', '#10b981', '#a7f3d0', 'GEOMETRIC GARDEN')
  }
];

const galleryGrid = document.getElementById('galleryGrid');
const filterBtns = document.querySelectorAll('.filter-btn');
const modal = document.getElementById('artModal');
const modalBackdrop = document.getElementById('modalBackdrop');
const closeModalBtn = document.getElementById('closeModalBtn');

// ギャラリーの描画処理
function renderGallery(category = 'all') {
  galleryGrid.innerHTML = '';

  const filtered = category === 'all'
    ? artworks
    : artworks.filter(art => art.category === category);

  filtered.forEach(art => {
    const card = document.createElement('article');
    card.className = 'art-card';
    card.innerHTML = `
      <div class="art-thumb">
        <img src="${art.image}" alt="${art.title}" loading="lazy">
      </div>
      <div class="art-card-body">
        <span class="art-card-tag">${art.categoryLabel}</span>
        <h2 class="art-card-title">${art.title}</h2>
      </div>
    `;
    card.addEventListener('click', () => openModal(art));
    galleryGrid.appendChild(card);
  });
}

// モーダルを開く
function openModal(art) {
  document.getElementById('modalImage').src = art.image;
  document.getElementById('modalImage').alt = art.title;
  document.getElementById('modalCategory').textContent = art.categoryLabel;
  document.getElementById('modalTitle').textContent = art.title;
  document.getElementById('modalDate').textContent = `制作日: ${art.date}`;
  document.getElementById('modalDesc').textContent = art.description;
  document.getElementById('modalTool').textContent = art.tool;

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
}

// モーダルを閉じる
function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
}

// フィルターボタンのクリックイベント
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderGallery(btn.dataset.category);
  });
});

closeModalBtn.addEventListener('click', closeModal);
modalBackdrop.addEventListener('click', closeModal);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.classList.contains('open')) {
    closeModal();
  }
});

// 初期描画
renderGallery('all');
