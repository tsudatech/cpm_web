"use strict";

// ── Translations ─────────────────────────────────────────────────────────────

const translations = {
  ja: {
    page_title: "Chord Progression Manager - コード進行管理アプリ",
    meta_description:
      "Chord Progression Managerは、コード進行を自在に組み立て、シンセサイザーで試聴し、AIと一緒に音楽制作を楽しめるiOSアプリです。",
    app_name: "Chord Progression Manager",
    nav_features: "機能",
    nav_screenshots: "スクリーンショット",
    nav_download: "ダウンロード",
    nav_privacy: "プライバシー",
    nav_contact: "お問い合わせ",
    hero_title_line1: "コード進行を、",
    hero_title_line2: "自由に奏でる",
    hero_description:
      "Chord Progression Managerは、コード進行を直感的に組み立て、シンセサイザーで試聴し、AIと一緒に音楽制作を楽しめるiOSアプリです。",
    hero_download_button: "App Storeでダウンロード",
    hero_features_button: "機能を見る",
    features_title: "主な機能",
    feature_builder_title: "コード進行ビルダー",
    feature_builder_text:
      "ルート音・コードタイプ・テンションを選ぶだけでコードを生成。直感的な操作でコード進行を組み立てられます。",
    feature_synth_title: "シンセサイザー再生",
    feature_synth_text:
      "タップ一つでコードをリアルタイム試聴。テンポを自由に設定して、実際の演奏感覚でサウンドを確認できます。",
    feature_save_title: "進行の保存・管理",
    feature_save_text:
      "作成したコード進行を名前を付けて保存。複数の進行をライブラリとして整理し、いつでも呼び出せます。",
    feature_ai_title: "AIチャット",
    feature_ai_text:
      "音楽AIアシスタントとチャットして、コード進行のアイデアや音楽理論のアドバイスをもらえます。提案されたコード進行はワンタップで取り込み可能。",
    feature_voicing_title: "ボイシングエディタ",
    feature_voicing_text:
      "ピアノロールで各ノートをドラッグして、コードのボイシングを自由にカスタマイズ。理想のサウンドを追求できます。",
    feature_transpose_title: "キートランスポーズ",
    feature_transpose_text:
      "コード進行全体を半音単位でキー変更。異なるキーでの演奏や移調も瞬時に対応できます。",
    screenshots_title: "スクリーンショット",
    screenshots_chord_title: "コード画面",
    screenshots_chord_text: "コードを追加・並び替え・再生",
    screenshots_panel_title: "コードパネル",
    screenshots_panel_text: "直感的なコード生成UI",
    screenshots_list_title: "進行一覧",
    screenshots_list_text: "保存した進行をライブラリで管理",
    screenshots_chat_title: "AIチャット",
    screenshots_chat_text: "AIと音楽について話し合う",
    download_title: "ダウンロード",
    download_heading: "App Storeで今すぐダウンロード",
    download_subheading: "iOS 26.0以降に対応しています。",
    download_button: "App Storeでダウンロード",
    download_requirements_title: "システム要件",
    download_requirements_ios: "iOS 26.0以降",
    download_requirements_devices: "iPhone対応",
    download_requirements_price: "無料ダウンロード",
    privacy_title: "プライバシーポリシー",
    privacy_handling_heading: "個人情報の取り扱いについて",
    privacy_handling_text:
      "Chord Progression Managerは、ユーザーのプライバシーを尊重し、個人情報の保護に努めています。",
    privacy_collect_heading: "収集する情報",
    privacy_collect_text:
      "アプリ自体が個人情報を収集することはありません。AIチャット機能をご利用の場合、入力したメッセージはOpenAI等の外部サービスに送信されます。",
    privacy_storage_heading: "情報の保存",
    privacy_storage_text:
      "コード進行・お気に入りコード・各種設定はすべてデバイス内にローカル保存され、当方のサーバーには送信されません。",
    privacy_ai_heading: "AIチャットについて",
    privacy_ai_text:
      "AIチャット機能の利用にはOpenAIのAPIキーが必要です。メッセージはOpenAIのサーバーに送信されます。詳しくはOpenAIのプライバシーポリシーをご参照ください。",
    privacy_sharing_heading: "第三者との共有",
    privacy_sharing_text:
      "当方がユーザーの情報を第三者と共有することはありません。",
    privacy_contact_heading: "お問い合わせ",
    privacy_contact_text_before: "プライバシーポリシーに関するご質問は、",
    privacy_contact_link: "お問い合わせ",
    privacy_contact_text_after: "までご連絡ください。",
    privacy_update: "最終更新: 2026年4月",
    contact_title: "お問い合わせ",
    contact_intro:
      "アプリに関するご質問、バグ報告、機能要望などがございましたら、お気軽にお問い合わせください。",
    contact_email_heading: "📧 メール",
    contact_bug_heading: "🐛 バグ報告",
    contact_bug_text:
      "アプリ内の不具合や問題を発見された場合は、上記メールアドレスまで詳細をお送りください。",
    contact_feature_heading: "💡 機能要望",
    contact_feature_text:
      "新しい機能のご要望もお待ちしています。ユーザーの皆様の声を大切にしています。",
    footer_copyright: "© 2026 Chord Progression Manager. All rights reserved.",
  },
  en: {
    page_title: "Chord Progression Manager",
    meta_description:
      "Chord Progression Manager is an iOS app to build chord progressions, audition them with a synthesizer, and create music with AI assistance.",
    app_name: "Chord Progression Manager",
    nav_features: "Features",
    nav_screenshots: "Screenshots",
    nav_download: "Download",
    nav_privacy: "Privacy",
    nav_contact: "Contact",
    hero_title_line1: "Build chord progressions",
    hero_title_line2: "freely and intuitively",
    hero_description:
      "Chord Progression Manager is an iOS app that lets you build chord progressions intuitively, audition them with a synthesizer, and create music with AI assistance.",
    hero_download_button: "Download on the App Store",
    hero_features_button: "View features",
    features_title: "Main features",
    feature_builder_title: "Chord Progression Builder",
    feature_builder_text:
      "Generate any chord by selecting root note, chord type, and tension. Build your progression with an intuitive, tap-based interface.",
    feature_synth_title: "Synthesizer Playback",
    feature_synth_text:
      "Audition chords in real time with a single tap. Set the tempo freely to feel the progression exactly as it will be played.",
    feature_save_title: "Save & Manage Progressions",
    feature_save_text:
      "Save your progressions with a name and organize them in a library. Load any saved progression instantly.",
    feature_ai_title: "AI Chat",
    feature_ai_text:
      "Chat with a music AI assistant to get chord progression ideas and music theory advice. Add suggested progressions with one tap.",
    feature_voicing_title: "Voicing Editor",
    feature_voicing_text:
      "Drag notes on a piano roll to freely customize chord voicings. Craft the exact sound you're looking for.",
    feature_transpose_title: "Key Transposition",
    feature_transpose_text:
      "Transpose the entire progression in semitone steps. Instantly adapt to any key or modulation.",
    screenshots_title: "Screenshots",
    screenshots_chord_title: "Chord View",
    screenshots_chord_text: "Add, reorder, and play chords",
    screenshots_panel_title: "Chord Panel",
    screenshots_panel_text: "Intuitive chord generation UI",
    screenshots_list_title: "Progression List",
    screenshots_list_text: "Manage your saved progressions",
    screenshots_chat_title: "AI Chat",
    screenshots_chat_text: "Discuss music ideas with AI",
    download_title: "Download",
    download_heading: "Download now on the App Store",
    download_subheading: "Supports iOS 26.0 and later.",
    download_button: "Download on the App Store",
    download_requirements_title: "System requirements",
    download_requirements_ios: "iOS 26.0 or later",
    download_requirements_devices: "iPhone compatible",
    download_requirements_price: "Free download",
    privacy_title: "Privacy Policy",
    privacy_handling_heading: "Handling of personal information",
    privacy_handling_text:
      "Chord Progression Manager respects your privacy and strives to protect personal information.",
    privacy_collect_heading: "Information we collect",
    privacy_collect_text:
      "The app itself collects no personal information. When using the AI chat feature, your messages are sent to OpenAI or another external service.",
    privacy_storage_heading: "Data storage",
    privacy_storage_text:
      "Chord progressions, favorite chords, and settings are stored locally on your device only and are never sent to our servers.",
    privacy_ai_heading: "About AI Chat",
    privacy_ai_text:
      "Using the AI chat feature requires an OpenAI API key. Messages are sent to OpenAI's servers. Please refer to OpenAI's privacy policy for details.",
    privacy_sharing_heading: "Sharing with third parties",
    privacy_sharing_text: "We never share your information with third parties.",
    privacy_contact_heading: "Contact",
    privacy_contact_text_before:
      "For questions about this privacy policy, please ",
    privacy_contact_link: "contact us",
    privacy_contact_text_after: ".",
    privacy_update: "Last updated: April 2026",
    contact_title: "Contact",
    contact_intro:
      "If you have questions, bug reports, or feature requests, please feel free to reach out.",
    contact_email_heading: "📧 Email",
    contact_bug_heading: "🐛 Bug Reports",
    contact_bug_text:
      "If you find a bug or issue in the app, please send the details to the email address above.",
    contact_feature_heading: "💡 Feature Requests",
    contact_feature_text:
      "We welcome new feature ideas from all users. Your feedback shapes the app.",
    footer_copyright: "© 2026 Chord Progression Manager. All rights reserved.",
  },
};

// ── Language ──────────────────────────────────────────────────────────────────

function detectLanguage() {
  const params = new URLSearchParams(window.location.search);
  if (params.has("lang")) return params.get("lang");
  const stored = localStorage.getItem("lang");
  if (stored) return stored;
  const browser = navigator.language || navigator.userLanguage || "ja";
  return browser.startsWith("ja") ? "ja" : "en";
}

function applyLanguage(lang) {
  const t = translations[lang] || translations["ja"];

  // <title> and <meta name="description">
  document.title = t["page_title"] || document.title;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", t["meta_description"] || "");

  // Update html lang attribute
  document.documentElement.lang = lang;

  // Text nodes
  document.querySelectorAll("[data-i18n-key]").forEach((el) => {
    const key = el.getAttribute("data-i18n-key");
    if (t[key] !== undefined) {
      el.textContent = t[key];
    }
  });

  // Screenshot images
  document.querySelectorAll("img[data-src-ja]").forEach((img) => {
    const src = lang === "ja" ? img.dataset.srcJa : img.dataset.srcEn;
    if (src) img.src = src;
  });

  // Active state on lang buttons
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  localStorage.setItem("lang", lang);
}

// ── Scroll & Header ───────────────────────────────────────────────────────────

function initHeader() {
  const header = document.querySelector(".header");
  if (!header) return;

  let lastScrollY = window.scrollY;

  window.addEventListener(
    "scroll",
    () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        header.style.transform = "translateY(-100%)";
      } else {
        header.style.transform = "translateY(0)";
      }
      lastScrollY = currentScrollY;
    },
    { passive: true },
  );

  header.style.transition = "transform 0.3s ease";
}

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const targetId = anchor.getAttribute("href");
      if (targetId === "#") return;
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      const headerHeight =
        document.querySelector(".header")?.offsetHeight ?? 70;
      const top =
        target.getBoundingClientRect().top + window.scrollY - headerHeight;
      window.scrollTo({ top, behavior: "smooth" });
    });
  });
}

// ── Intersection Observer (fade-in) ──────────────────────────────────────────

function initFadeIn() {
  const targets = document.querySelectorAll(
    ".feature-card, .screenshot-item, .download-content, .privacy-content, .contact-method",
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("fade-in-up");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );

  targets.forEach((el) => {
    el.style.opacity = "0";
    observer.observe(el);
  });

  // Once animation fires, remove opacity override so CSS takes over
  document.addEventListener("animationstart", (e) => {
    if (e.animationName === "fadeInUp") {
      e.target.style.opacity = "";
    }
  });
}

// ── Ripple on buttons ─────────────────────────────────────────────────────────

function initRipple() {
  document.querySelectorAll(".btn, .app-store-placeholder").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const rect = btn.getBoundingClientRect();
      const ripple = document.createElement("span");
      const size = Math.max(rect.width, rect.height);
      ripple.style.cssText = `
        position:absolute;width:${size}px;height:${size}px;
        left:${e.clientX - rect.left - size / 2}px;
        top:${e.clientY - rect.top - size / 2}px;
        background:rgba(255,255,255,0.25);border-radius:50%;
        transform:scale(0);animation:ripple 0.5s linear;pointer-events:none;
      `;
      btn.style.position = "relative";
      btn.style.overflow = "hidden";
      btn.appendChild(ripple);
      ripple.addEventListener("animationend", () => ripple.remove());
    });
  });

  const style = document.createElement("style");
  style.textContent = `@keyframes ripple{to{transform:scale(2.5);opacity:0}}`;
  document.head.appendChild(style);
}

// ── Lazy images ───────────────────────────────────────────────────────────────

function initLazyImages() {
  const images = document.querySelectorAll("img.lazy");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src || img.src;
          img.classList.remove("lazy");
          observer.unobserve(img);
        }
      });
    });
    images.forEach((img) => observer.observe(img));
  }
}

// ── Parallax (hero) ───────────────────────────────────────────────────────────

function initParallax() {
  const hero = document.querySelector(".hero");
  if (!hero) return;
  window.addEventListener(
    "scroll",
    () => {
      const offset = window.scrollY * 0.3;
      hero.style.backgroundPositionY = `${offset}px`;
    },
    { passive: true },
  );
}

// ── Init ──────────────────────────────────────────────────────────────────────

document.addEventListener("DOMContentLoaded", () => {
  // Language
  const lang = detectLanguage();
  applyLanguage(lang);

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  // UI
  initHeader();
  initSmoothScroll();
  initFadeIn();
  initRipple();
  initLazyImages();
  initParallax();
});
