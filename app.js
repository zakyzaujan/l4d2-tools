(() => {
  const cfg = window.SITE_CONFIG;
  let lang = "id";
  let activeGuide = "crosshair";

  const I18N = {
    brand_sub: ["Utilitas Desktop Windows · Offline", "Windows Desktop Utilities · Offline"],
    nav_tools: ["Aplikasi", "Apps"],
    nav_guide: ["Cara Pakai", "How to Use"],
    nav_notes: ["Catatan", "Notes"],
    eyebrow: ["LEFT 4 DEAD 2 · STANDALONE WINDOWS .EXE", "LEFT 4 DEAD 2 · STANDALONE WINDOWS .EXE"],
    hero_title: [
      "UTILITAS DESKTOP <span>L4D2</span> RINGAN &amp; INSTAN",
      "LIGHTWEIGHT <span>L4D2</span> DESKTOP UTILITIES",
    ],
    hero_lead: [
      "Buat custom spray (gambar, GIF, 2-gambar) dan custom HUD crosshair untuk Left 4 Dead 2 langsung di PC kamu — tanpa install Python, tanpa upload ke server.",
      "Create custom sprays (images, GIFs, 2-image mipmap sprays) and custom HUD crosshairs for Left 4 Dead 2 locally on your PC — no Python setup, 100% offline.",
    ],
    sec_tools: ["UNDUH APLIKASI", "DOWNLOAD APPS"],
    sec_tools_sub: [
      "Windows 10 / 11 (64-bit) · File .exe mandiri, langsung klik jalan",
      "Windows 10 / 11 (64-bit) · Standalone .exe, double-click to run",
    ],
    spray_desc: [
      "Ubah gambar, GIF, APNG, atau WebP menjadi file spray .vtf/.vmt Left 4 Dead 2 lengkap dengan pengelola spray bawaan.",
      "Convert images, GIFs, APNGs, or WebPs into Left 4 Dead 2 .vtf/.vmt sprays with a built-in spray manager.",
    ],
    xhair_desc: [
      "Desain preset crosshair vektor atau ubah gambar jadi custom HUD crosshair .vpk lossless (256×256) dalam satu klik.",
      "Design vector crosshair presets or convert any image into a lossless 256×256 custom HUD crosshair .vpk in one click.",
    ],
    btn_download_spray: ["Download Spray Maker (.exe)", "Download Spray Maker (.exe)"],
    btn_download_xhair: ["Download Crosshair Maker (.exe)", "Download Crosshair Maker (.exe)"],
    btn_guide: ["Panduan", "Guide"],
    btn_copy: ["Salin", "Copy"],
    sec_guide: ["CARA PAKAI", "HOW TO USE"],
    sec_guide_sub: [
      "Langkah singkat memasang hasil ke Left 4 Dead 2",
      "Quick steps to install your creations in Left 4 Dead 2",
    ],
    note_title: ["CATATAN WINDOWS SMARTSCREEN", "WINDOWS SMARTSCREEN NOTE"],
    note_body: [
      'Karena file <code>.exe</code> ini adalah aplikasi pribadi tanpa sertifikat berbayar, Windows SmartScreen mungkin menampilkan peringatan <strong>"Windows protected your PC"</strong> saat pertama kali dibuka. Klik <strong>More info</strong> lalu <strong>Run anyway</strong> — kamu juga bisa mencocokkan hash <strong>SHA256</strong> di atas untuk memastikan file asli.',
      'Because these <code>.exe</code> files are personal unsigned builds, Windows SmartScreen may show <strong>"Windows protected your PC"</strong> on first launch. Click <strong>More info</strong> then <strong>Run anyway</strong> — you can also verify the <strong>SHA256</strong> hash above.',
    ],
    footer_left: [
      "Coldweaver's L4D2 Tools · Utilitas lokal untuk Left 4 Dead 2.",
      "Coldweaver's L4D2 Tools · Local desktop utilities for Left 4 Dead 2.",
    ],
    footer_releases: ["Semua Rilis di GitHub →", "All Releases on GitHub →"],
    copied_toast: ["Disalin ke clipboard!", "Copied to clipboard!"],
    hide_lbl: ["Sembunyikan crosshair asli:", "Hide vanilla crosshair:"],
    show_lbl: ["Aktifkan kembali crosshair asli:", "Restore vanilla crosshair:"],
  };

  const FEATURES = {
    spray: {
      id: [
        "Support PNG, JPG, GIF animasi, APNG, WebP, BMP, dan TGA",
        "Mode 2-Gambar (mipmap jarak dekat/jauh atau sudut miring)",
        "Kompresi DXT HQ + slider maksimal frame animasi",
        "Tab Kelola Spray untuk rename & hapus aman ke Recycle Bin",
      ],
      en: [
        "Supports PNG, JPG, animated GIF, APNG, WebP, BMP, and TGA",
        "2-Image mode (distance / angle mipmap switching)",
        "HQ DXT compression + max animation frames slider",
        "Built-in Manage Sprays tab with safe Recycle Bin deletion",
      ],
    },
    crosshair: {
      id: [
        "7 preset vektor (4-Petal, Dual-Arc, Tri-Angled, Cross, Ring, Chevron, Dot)",
        "Impor gambar + deteksi warna otomatis & Ganti per Warna (bisa buat transparan)",
        "Live preview instan di 3 background + simulasi skala asli 1080p",
        "Export VTF 256×256 lossless & 1-klik pack .vpk langsung ke folder addons",
      ],
      en: [
        "7 vector presets (4-Petal, Dual-Arc, Tri-Angled, Cross, Ring, Chevron, Dot)",
        "Import images with auto palette detection & Per-Color Edit (including transparency)",
        "Instant live preview on 3 backgrounds + native 1080p 1:1 simulation",
        "Lossless 256×256 VTF export & 1-click .vpk pack straight to addons",
      ],
    },
  };

  const GUIDES = {
    crosshair: {
      id: [
        {
          t: "1. Syarat HUD Custom Crosshair",
          b: "Custom crosshair di L4D2 berjalan lewat overlay HUD (<code>gfx\\vgui\\defaultweapon</code>). Pastikan kamu memakai <strong>HUD yang mendukung custom crosshair</strong> seperti <strong>SchismHUD</strong>, <strong>UrikHUD</strong>, atau <strong>avHUD</strong>.",
        },
        {
          t: "2. Desain atau Impor Gambar Crosshair",
          b: "Pilih <strong>Preset Vektor</strong> atau <strong>Dari Gambar</strong>. Untuk gambar multi-warna, mode <strong>Ganti per Warna</strong> otomatis mendeteksi warna dominan sehingga tiap warna bisa diubah atau dijadikan transparan.",
        },
        {
          t: "3. Klik Buat & Pasang VPK lalu Restart L4D2",
          b: "Isi nama addon, pastikan folder L4D2 benar, lalu klik <strong>BUAT &amp; PASANG VPK</strong>. Aktifkan <strong>hanya 1 addon crosshair</strong> di menu Add-ons L4D2, lalu <strong>restart game</strong>.",
        },
        {
          t: "4. Sembunyikan / Aktifkan Kembali Crosshair Bawaan",
          b: "Buka <strong>developer console (<code>~</code>)</strong> atau masukkan ke <code>left4dead2\\cfg\\autoexec.cfg</code>:",
          cmds: true,
        },
      ],
      en: [
        {
          t: "1. Custom Crosshair HUD Required",
          b: "Custom crosshairs in L4D2 render via a HUD overlay (<code>gfx\\vgui\\defaultweapon</code>). Make sure you use a <strong>custom-crosshair HUD</strong> such as <strong>SchismHUD</strong>, <strong>UrikHUD</strong>, or <strong>avHUD</strong>.",
        },
        {
          t: "2. Design or Import Your Crosshair",
          b: "Pick a <strong>Vector Preset</strong> or <strong>From Image</strong>. For multi-color graphics, <strong>Per-Color Edit</strong> detects dominant colors automatically so you can recolor or hide any color individually.",
        },
        {
          t: "3. Build & Install VPK, then Restart L4D2",
          b: "Enter an addon name, verify your L4D2 folder, and click <strong>BUILD &amp; INSTALL VPK</strong>. Keep <strong>only 1 crosshair addon</strong> checked in L4D2's Add-ons menu, then <strong>restart the game</strong>.",
        },
        {
          t: "4. Hide or Restore the Vanilla Crosshair",
          b: "Open the <strong>developer console (<code>~</code>)</strong> or add to <code>left4dead2\\cfg\\autoexec.cfg</code>:",
          cmds: true,
        },
      ],
    },
    spray: {
      id: [
        {
          t: "1. Pilih Gambar atau GIF",
          b: "Buka <strong>L4D2 Spray Maker</strong>, lalu pilih gambar (PNG/JPG/WebP) atau animasi (GIF/APNG). Kamu juga bisa memilih mode <strong>2 Gambar</strong> agar spray berubah saat dilihat dari jauh/miring.",
        },
        {
          t: "2. Buat & Pasang ke Folder L4D2",
          b: "Atur nama spray, bentuk, dan kualitas, klik <strong>Buat Spray</strong>, lalu klik <strong>Pasang ke L4D2</strong> (otomatis disalin ke folder spray Left 4 Dead 2).",
        },
        {
          t: "3. Pilih Spray di Dalam Game",
          b: "Buka <strong>Options → Multiplayer → Spraypaint Image → Custom Logo</strong>, pilih file <code>.vtf</code> spray kamu, lalu tekan <strong>T</strong> di dalam game untuk menyemprotkan spray.",
        },
      ],
      en: [
        {
          t: "1. Choose an Image or GIF",
          b: "Launch <strong>L4D2 Spray Maker</strong> and choose an image (PNG/JPG/WebP) or animation (GIF/APNG), or switch to <strong>2 Images</strong> mode for distance/angle mipmap sprays.",
        },
        {
          t: "2. Convert & Install to L4D2",
          b: "Pick your spray name, framing, and quality, click <strong>Make Spray</strong>, then click <strong>Install to L4D2</strong> to copy it directly into your Left 4 Dead 2 folder.",
        },
        {
          t: "3. Select the Spray In-Game",
          b: "Go to <strong>Options → Multiplayer → Spraypaint Image → Custom Logo</strong>, select your <code>.vtf</code> file, and press <strong>T</strong> in-game to spray.",
        },
      ],
    },
  };

  function t(key) {
    const pair = I18N[key];
    return pair ? pair[lang === "id" ? 0 : 1] : key;
  }

  function releaseUrl(tool) {
    return `https://github.com/${cfg.githubUser}/${cfg.githubRepo}/releases/download/${tool.tag}/${tool.filename}`;
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.remove("show"), 2000);
  }

  function copyText(text) {
    navigator.clipboard?.writeText(text).then(() => showToast(`${t("copied_toast")} (${text.slice(0, 28)})`));
  }

  function hydrateTools() {
    for (const key of ["spray", "crosshair"]) {
      const tool = cfg.tools[key];
      document.getElementById(`${key}-ver`).textContent = `v${tool.version}`;
      document.getElementById(`${key}-size`).textContent = tool.sizeMb;
      document.getElementById(`${key}-dl`).href = releaseUrl(tool);
      document.getElementById(`${key}-sha`).textContent = `SHA256: ${tool.sha256}`;
    }
    document.getElementById("github-releases-link").href =
      `https://github.com/${cfg.githubUser}/${cfg.githubRepo}/releases`;
  }

  function renderFeatures() {
    const sList = document.getElementById("spray-feats");
    const xList = document.getElementById("xhair-feats");
    sList.innerHTML = FEATURES.spray[lang].map((item) => `<li>${item}</li>`).join("");
    xList.innerHTML = FEATURES.crosshair[lang].map((item) => `<li>${item}</li>`).join("");
  }

  function renderGuide() {
    const host = document.getElementById("guide-steps");
    const steps = GUIDES[activeGuide][lang];
    host.innerHTML = steps
      .map((s) => {
        const cmdHtml = s.cmds
          ? `<div class="cmd-grid">
               <div class="cmd-row">
                 <div class="cmd-left"><span class="cmd-lbl">${t("hide_lbl")}</span><code>cl_crosshair_alpha 0</code></div>
                 <button class="mini-copy" type="button" data-copy-cmd="cl_crosshair_alpha 0">${t("btn_copy")}</button>
               </div>
               <div class="cmd-row">
                 <div class="cmd-left"><span class="cmd-lbl">${t("show_lbl")}</span><code>cl_crosshair_alpha 255</code></div>
                 <button class="mini-copy" type="button" data-copy-cmd="cl_crosshair_alpha 255">${t("btn_copy")}</button>
               </div>
             </div>`
          : "";
        return `<article class="step-card"><h3>${s.t}</h3><p>${s.b}</p>${cmdHtml}</article>`;
      })
      .join("");
  }

  function applyLang() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      el.innerHTML = t(el.dataset.i18nHtml);
    });
    document.querySelectorAll(".lang-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.lang === lang);
    });
    renderFeatures();
    renderGuide();
  }

  document.addEventListener("click", (e) => {
    const langBtn = e.target.closest(".lang-btn");
    if (langBtn) {
      lang = langBtn.dataset.lang;
      applyLang();
      return;
    }
    const tabBtn = e.target.closest("[data-guide-tab]");
    if (tabBtn) {
      activeGuide = tabBtn.dataset.guideTab;
      document.querySelectorAll("[data-guide-tab]").forEach((b) =>
        b.classList.toggle("active", b.dataset.guideTab === activeGuide)
      );
      renderGuide();
      return;
    }
    const jumpBtn = e.target.closest("[data-guide-jump]");
    if (jumpBtn) {
      activeGuide = jumpBtn.dataset.guideJump;
      document.querySelectorAll("[data-guide-tab]").forEach((b) =>
        b.classList.toggle("active", b.dataset.guideTab === activeGuide)
      );
      renderGuide();
      return;
    }
    const shaBtn = e.target.closest("[data-copy-sha]");
    if (shaBtn) {
      const key = shaBtn.dataset.copySha;
      copyText(cfg.tools[key].sha256);
      return;
    }
    const cmdBtn = e.target.closest("[data-copy-cmd]");
    if (cmdBtn) {
      copyText(cmdBtn.dataset.copyCmd);
    }
  });

  hydrateTools();
  applyLang();
})();
