/* ============================================================
   SHIKI COFFEE — main.js
   ============================================================

   担当機能
   ──────────────────────────────
   1. AOS（スクロールアニメーション）初期化
   2. ナビゲーション スクロール縮小
   3. モバイルドロワー 開閉
   ============================================================ */


/* ============================================================
   1. AOS 初期化
   ============================================================ */
AOS.init({
  duration : 1000,        // アニメーション時間（ms）
  once     : true,        // 一度だけ発火
  easing   : 'ease-out-cubic',
  offset   : 60,          // 要素が画面に入るオフセット
});


/* ============================================================
   2. ナビゲーション — スクロールで縮小
   ============================================================ */
(function initNavScroll() {
  const nav      = document.getElementById('nav');
  const THRESHOLD = 80;  // px スクロールしたら縮む

  function onScroll() {
    if (window.scrollY > THRESHOLD) {
      nav.classList.add('nav--scrolled');
    } else {
      nav.classList.remove('nav--scrolled');
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // 初期状態も適用
})();


/* ============================================================
   3. モバイルドロワー — 開閉
   ============================================================ */
(function initDrawer() {
  const hamburger  = document.getElementById('hamburger');
  const drawer     = document.getElementById('drawer');
  const drawerClose = document.getElementById('drawerClose');

  // ドロワーを開く
  function openDrawer() {
    drawer.classList.add('is-open');
    hamburger.classList.add('is-open');
    hamburger.setAttribute('aria-expanded', 'true');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';  // 背面スクロール防止
  }

  // ドロワーを閉じる
  function closeDrawer() {
    drawer.classList.remove('is-open');
    hamburger.classList.remove('is-open');
    hamburger.setAttribute('aria-expanded', 'false');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  // ハンバーガーボタン クリック
  hamburger.addEventListener('click', function () {
    drawer.classList.contains('is-open') ? closeDrawer() : openDrawer();
  });

  // × ボタン クリック
  drawerClose.addEventListener('click', closeDrawer);

  // ドロワー内のリンク クリックで閉じる
  drawer.querySelectorAll('.nav__drawer-link').forEach(function (link) {
    link.addEventListener('click', closeDrawer);
  });

  // ESC キーで閉じる
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeDrawer();
  });

  // ドロワー外（背景）クリックで閉じる
  drawer.addEventListener('click', function (e) {
    if (e.target === drawer) closeDrawer();
  });

  // グローバル公開（HTML の onclick 属性からも呼べるように）
  window.closeDrawer = closeDrawer;
})();
