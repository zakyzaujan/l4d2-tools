(() => {
  const cfg = window.SITE_CONFIG;
  let lang = "id";
  let activeGuide = "crosshair";

  const I18N = {
    brand_sub: ["Utilitas Desktop Windows", "Windows Desktop Utilities"],
    nav_tools: ["Aplikasi", "Apps"],
    nav_guide: ["Cara Pakai", "How to Use"],
    nav_notes: ["Catatan", "Notes"],
    eyebrow: ["LEFT 4 DEAD 2 · STANDALONE WINDOWS .EXE", "LEFT 4 DEAD 2 · STANDALONE WINDOWS .EXE"],
    hero_title: [
      "UTILITAS DESKTOP <span>L4D2</span>",
      "<span>L4D2</span> DESKTOP UTILITIES",
    ],
    hero_lead: [
      "Buat custom spray, custom HUD crosshair, hingga kelola port mod lengkap (cover, portrait VTF, VMT, VPK, & WAV) untuk Left 4 Dead 2 langsung di PC.",
      "Create custom sprays, custom HUD crosshairs, and manage full Left 4 Dead 2 mod ports (covers, VTF portraits, VMTs, VPKs, & WAVs) right on your PC.",
    ],
    sec_tools: ["UNDUH APLIKASI", "DOWNLOAD APPS"],
    sec_tools_sub: [
      "Windows 10 / 11 (64-bit) · File .exe",
      "Windows 10 / 11 (64-bit) · .exe",
    ],
    spray_desc: [
      "Ubah gambar, GIF, APNG, atau WebP menjadi file spray .vtf/.vmt Left 4 Dead 2 lengkap dengan pengelola spray bawaan.",
      "Convert images, GIFs, APNGs, or WebPs into Left 4 Dead 2 .vtf/.vmt sprays with a built-in spray manager.",
    ],
    xhair_desc: [
      "Desain preset crosshair vektor atau ubah gambar jadi custom HUD crosshair .vpk lossless (256×256) dalam satu klik.",
      "Design vector crosshair presets or convert any image into a lossless 256×256 custom HUD crosshair .vpk in one click.",
    ],
    modstudio_desc: [
      "Studio modding L4D2 all-in-one: Cover & HUD/UI Showcase, Model Inspector, Texture & VMT, VPK & MDL Audit, dan Audio WAV Matcher.",
      "All-in-one L4D2 modding studio: Cover & HUD/UI Showcase, Model Inspector, Texture & VMT, VPK & MDL Audit, and Audio WAV Matcher.",
    ],
    btn_download_spray: ["Download Spray Maker (.exe)", "Download Spray Maker (.exe)"],
    btn_download_xhair: ["Download Crosshair Maker (.exe)", "Download Crosshair Maker (.exe)"],
    btn_download_modstudio: ["Download Mod Studio (.exe)", "Download Mod Studio (.exe)"],
    btn_guide: ["Panduan", "Guide"],
    btn_copy: ["Salin", "Copy"],
    sec_guide: ["CARA PAKAI", "HOW TO USE"],
    sec_guide_sub: [
      "Langkah singkat memasang hasil ke Left 4 Dead 2",
      "Quick steps to install your creations in Left 4 Dead 2",
    ],
    sec_notes: ["CATATAN", "NOTES"],
    sec_notes_sub: [
      "Informasi saat pertama kali menjalankan file .exe",
      "Info for running the .exe for the first time",
    ],
    note_title: ["WINDOWS SMARTSCREEN", "WINDOWS SMARTSCREEN"],
    note_body: [
      'Karena file <code>.exe</code> ini adalah aplikasi pribadi tanpa sertifikat berbayar, Windows SmartScreen mungkin menampilkan peringatan <strong>"Windows protected your PC"</strong> saat pertama kali dibuka. Klik <strong>More info</strong> lalu <strong>Run anyway</strong>, kamu juga bisa mencocokkan hash <strong>SHA256</strong> di atas untuk memastikan file asli.',
      'Because these <code>.exe</code> files are personal unsigned builds, Windows SmartScreen may show <strong>"Windows protected your PC"</strong> on first launch. Click <strong>More info</strong> then <strong>Run anyway</strong>, you can also verify the <strong>SHA256</strong> hash above.',
    ],
    footer_left: [
      "Coldweaver's L4D2 Tools · Utilitas untuk Left 4 Dead 2.",
      "Coldweaver's L4D2 Tools · Desktop utilities for Left 4 Dead 2.",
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
    modstudio: {
      id: [
        "Cover & HUD Maker (Workshop cover, portrait DXT5 VTF, & UI Showcase 1280×720)",
        "Model Inspector (cek cap 65k vert / 127 bone / 32 mat + render 3 sudut Blender & PMX/XPS)",
        "Texture & VMT Studio (Real-ESRGAN, full & cutout mipmaps, batch audit $nodecal & sv_consistency)",
        "VPK & Workshop (pack VPK, bump versi, deteksi konflik, & Compiled MDL Quick Audit)",
        "Audio / WAV Matcher untuk exact frame count sound.cache + preview audio langsung",
      ],
      en: [
        "Cover & HUD Maker (Workshop covers, DXT5 VTF portraits, & 1280×720 UI Showcase)",
        "Model Inspector (65k vert / 127 bone / 32 mat caps + Blender 3-angle renders & PMX/XPS)",
        "Texture & VMT Studio (Real-ESRGAN, full & cutout mipmaps, $nodecal & sv_consistency audits)",
        "VPK & Workshop (VPK pack, version bump, conflict scanner, & Compiled MDL Quick Audit)",
        "Audio / WAV Matcher for exact sound.cache frame counts with built-in audio playback",
      ],
    },
  };

  const GUIDES = {
    crosshair: {
      id: [
        {
          t: "1. SYARAT HUD CUSTOM CROSSHAIR",
          b: "Custom crosshair di L4D2 ditampilkan lewat overlay HUD (<code>gfx\\vgui\\defaultweapon</code>). Pastikan kamu memakai <strong>HUD yang mendukung custom crosshair</strong> seperti <strong>SchismHUD</strong>, <strong>UrikHUD</strong>, atau <strong>avHUD</strong>. Jika hanya memakai HUD bawaan, custom crosshair <strong>tidak akan muncul</strong>.",
        },
        {
          t: "2. DESAIN ATAU IMPOR GAMBAR",
          b: "Di tab <strong>Buat Crosshair</strong>, pilih <strong>Preset Vektor</strong> (4-Petal, Dual-Arc, Tri-Angled, Cross, dll.) atau <strong>Dari Gambar</strong> (PNG, JPG, WebP, BMP). Atur <strong>ukuran</strong>, <strong>warna</strong>, <strong>opacity</strong>, <strong>outline</strong>, dan <strong>dot tengah</strong> sambil melihat <strong>simulasi skala asli 1080p</strong> secara instan.",
        },
        {
          t: "3. BUAT & PASANG KE ADDONS",
          b: "Isi <strong>Nama Addon / VPK</strong>, pastikan <strong>Folder L4D2</strong> mengarah ke instalasi Left 4 Dead 2 (tempat <code>bin\\vpk.exe</code> berada), lalu klik <strong>BUAT &amp; PASANG VPK</strong>. Aplikasi otomatis merender <strong>VTF 256×256 lossless</strong> dan langsung menyalinnya ke <code>left4dead2\\addons\\</code>.",
        },
        {
          t: "4. AKTIFKAN 1 ADDON & RESTART GAME",
          b: "Buka menu <strong>Add-ons</strong> di L4D2 dan pastikan <strong>hanya 1 addon crosshair</strong> yang dicentang (matikan crosshair Workshop/lokal lain agar tidak bentrok). L4D2 hanya membaca addon saat startup, jadi <strong>wajib restart game</strong> setiap kali kamu memasang atau mengganti <code>.vpk</code>.",
        },
        {
          t: "5. MATIKAN ATAU AKTIFKAN KEMBALI CROSSHAIR BAWAAN",
          b: "Buka <strong>developer console (<code>~</code>)</strong> di game (atau simpan di <code>left4dead2\\cfg\\autoexec.cfg</code>) untuk menyembunyikan crosshair garis bawaan agar tidak dobel, atau untuk <strong>mengaktifkannya kembali</strong> kapan saja. <span class=\"step-note\">(Jika sebelumnya memakai <code>crosshair 0</code>, kembalikan dengan <code>crosshair 1</code>.)</span>",
          cmds: true,
        },
        {
          t: '6. TIPS MODE "DARI GAMBAR"',
          b: "• Gambar <strong>multi-warna</strong> otomatis mempertahankan warna aslinya tanpa tertimpa.<br>• Mode <strong>Ganti per Warna</strong> mendeteksi warna dominan sehingga tiap warna bisa diganti atau dibuat transparan.<br>• Ubah <strong>Hapus Background</strong> ke <code>white</code> jika ingin melubangi area putih di dalam gambar.<br>• Centang <strong>Dot Tengah</strong> kapan saja — titik tengah selalu tampil di <strong>layer paling atas</strong> di atas gambar.",
        },
      ],
      en: [
        {
          t: "1. CUSTOM CROSSHAIR HUD REQUIRED",
          b: "Custom crosshairs in L4D2 are rendered via a HUD overlay (<code>gfx\\vgui\\defaultweapon</code>). Make sure you use a <strong>HUD with custom crosshair support</strong> such as <strong>SchismHUD</strong>, <strong>UrikHUD</strong>, or <strong>avHUD</strong>. With the stock HUD alone, custom crosshairs <strong>will not appear</strong>.",
        },
        {
          t: "2. DESIGN OR IMPORT AN IMAGE",
          b: "In the <strong>Make Crosshair</strong> tab, choose <strong>Vector Preset</strong> (4-Petal, Dual-Arc, Tri-Angled, Cross, etc.) or <strong>From Image</strong> (PNG, JPG, WebP, BMP). Adjust <strong>size</strong>, <strong>color</strong>, <strong>opacity</strong>, <strong>outline</strong>, and <strong>center dot</strong> with instant <strong>native 1080p preview</strong>.",
        },
        {
          t: "3. BUILD & INSTALL TO ADDONS",
          b: "Enter an <strong>Addon / VPK Name</strong>, verify the <strong>L4D2 Folder</strong> points to your Left 4 Dead 2 install (containing <code>bin\\vpk.exe</code>), then click <strong>BUILD &amp; INSTALL VPK</strong>. The app renders a <strong>lossless 256×256 VTF</strong> and copies it straight to <code>left4dead2\\addons\\</code>.",
        },
        {
          t: "4. ENABLE 1 ADDON & RESTART GAME",
          b: "Open the <strong>Add-ons</strong> menu in L4D2 and keep <strong>only 1 crosshair addon</strong> enabled (disable other Workshop/local crosshairs to avoid conflicts). L4D2 loads addons only at startup, so <strong>always restart the game</strong> after installing or updating a <code>.vpk</code>.",
        },
        {
          t: "5. HIDE OR RESTORE THE VANILLA CROSSHAIR",
          b: "Open the <strong>developer console (<code>~</code>)</strong> in-game (or add to <code>left4dead2\\cfg\\autoexec.cfg</code>) to hide L4D2's default 4-line crosshair so it doesn't overlap, or to <strong>re-enable it</strong> anytime. <span class=\"step-note\">(If you used <code>crosshair 0</code>, restore it with <code>crosshair 1</code>.)</span>",
          cmds: true,
        },
        {
          t: '6. "FROM IMAGE" MODE TIPS',
          b: "• <strong>Multi-color</strong> images automatically keep their original colors without being tinted.<br>• <strong>Per-Color Edit</strong> detects dominant colors so you can recolor or hide any color individually.<br>• Set <strong>Remove Background</strong> to <code>white</code> if you want to punch out white areas inside the image.<br>• Enable <strong>Center Dot</strong> anytime — it always renders on the <strong>top layer</strong> above the image.",
        },
      ],
    },
    spray: {
      id: [
        {
          t: "1. BUKA OPTIONS",
          b: "Di menu utama Left 4 Dead 2, klik <strong>Options</strong>.",
          img: "assets/guide/step1.webp",
        },
        {
          t: "2. PILIH MULTIPLAYER",
          b: "Di submenu Options, pilih <strong>Multiplayer</strong>.",
          img: "assets/guide/step2.webp",
        },
        {
          t: "3. PILIH CUSTOM LOGO",
          b: "Pada <strong>Spraypaint Image</strong>, klik dropdown lalu pilih <strong>Custom Logo</strong>.",
          img: "assets/guide/step3.webp",
        },
        {
          t: "4. PILIH FILE SPRAY (.VTF)",
          b: "Di jendela <strong>Custom Logo</strong>, pilih file <strong>.vtf</strong> spray kamu lalu klik <strong>Open</strong>.",
          img: "assets/guide/step4.webp",
        },
        {
          t: "5. CEK PREVIEW & KLIK DONE",
          b: "Pastikan preview spray sudah muncul, lalu klik <strong>Done</strong> di bagian bawah.",
          img: "assets/guide/step5.webp",
        },
        {
          t: "6. PAKAI SAAT BERMAIN",
          b: "Arahkan ke tembok atau lantai lalu tekan tombol <strong>T</strong> (default).",
          img: "assets/guide/step6.webp",
        },
        {
          t: "CATATAN SINGKAT",
          b: "• Kalau spray baru belum muncul di daftar, <strong>tutup lalu buka ulang game</strong>.<br>• Untuk <strong>spray 2 gambar</strong>, lihat dari <strong>dekat/lurus</strong> untuk gambar 1, lalu <strong>mundur atau sudut miring</strong> untuk melihat gambar 2.",
        },
      ],
      en: [
        {
          t: "1. OPEN OPTIONS",
          b: "From the Left 4 Dead 2 main menu, click <strong>Options</strong>.",
          img: "assets/guide/step1.webp",
        },
        {
          t: "2. SELECT MULTIPLAYER",
          b: "In the Options submenu, pick <strong>Multiplayer</strong>.",
          img: "assets/guide/step2.webp",
        },
        {
          t: "3. CHOOSE CUSTOM LOGO",
          b: "Under <strong>Spraypaint Image</strong>, open the dropdown and select <strong>Custom Logo</strong>.",
          img: "assets/guide/step3.webp",
        },
        {
          t: "4. PICK YOUR SPRAY (.VTF)",
          b: "In the <strong>Custom Logo</strong> window, select your <strong>.vtf</strong> spray file and click <strong>Open</strong>.",
          img: "assets/guide/step4.webp",
        },
        {
          t: "5. CHECK PREVIEW & CLICK DONE",
          b: "Make sure the spray preview appears, then click <strong>Done</strong> at the bottom.",
          img: "assets/guide/step5.webp",
        },
        {
          t: "6. USE IT IN GAME",
          b: "Aim at a wall or floor and press <strong>T</strong> (default key).",
          img: "assets/guide/step6.webp",
        },
        {
          t: "QUICK NOTES",
          b: "• If a new spray doesn't appear in the list, <strong>restart the game</strong>.<br>• For <strong>2-image sprays</strong>, view <strong>close/straight</strong> for image 1, then <strong>step back or look from an angle</strong> to see image 2.",
        },
      ],
    },
    modstudio: {
      id: [
        {
          t: "1. ATUR FOLDER WORKSPACE, L4D2 & BLENDER",
          b: "Klik tombol <strong>Folder</strong> di pojok kanan atas untuk mengarahkan <strong>Workspace Modding</strong>, folder instalasi <strong>Left 4 Dead 2</strong> (berisi <code>bin\\vpk.exe</code> &amp; <code>addons\\</code>), dan <code>blender.exe</code>. Pengaturan disimpan otomatis di PC.",
        },
        {
          t: "2. COVER, PORTRAIT VTF & UI SHOWCASE",
          b: "Di tab <strong>Cover &amp; UI</strong>, muat gambar cutout (drag kiri untuk geser, scroll untuk zoom, klik kanan untuk Magic Wand hapus BG), lalu simpan sebagai <strong>Workshop Cover (&lt;980 KB)</strong> atau <strong>VTF Portrait (DXT5)</strong>. Pakai tombol <strong>UI Showcase</strong> untuk merakit <code>workshop_image05.jpg</code> (1280×720).",
        },
        {
          t: "3. SCREENING MODEL 3D SEBELUM PORTING",
          b: "Di tab <strong>Model Inspector</strong>, pilih arsip <code>.zip</code>/<code>.7z</code>/<code>.glb</code>/<code>.fbx</code>/<code>.blend</code>/<code>.pmx</code>/<code>.ascii</code> untuk mengecek semua batas keras engine L4D2 (<strong>65k verts</strong>, <strong>127 bones</strong>, <strong>32 materials</strong>, <strong>32.768 flexed indices</strong>) lengkap dengan render 3 sudut yang bisa di-zoom.",
        },
        {
          t: "4. TEXTURE MIPMAPS & BATCH VMT AUDIT",
          b: "Di tab <strong>Texture &amp; VMT</strong>, cek channel Alpha, upscale Real-ESRGAN, dan ekspor VTF dengan <strong>Full Mipmaps</strong> atau <strong>Cutout Alpha Mips</strong> untuk rambut/bulu. Jalankan <strong>Batch Audit</strong> untuk menambahkan <code>$nodecal 1</code> atau validasi <code>sv_consistency</code> Special Infected.",
        },
        {
          t: "5. PACK VPK, MDL AUDIT & DETEKSI KONFLIK",
          b: "Di tab <strong>VPK &amp; Workshop</strong>, bump <code>addonversion</code>, pack <code>.vpk</code>, jalankan <strong>Compiled MDL / VPK Quick Audit</strong>, lalu cek <strong>Deteksi Konflik Addon</strong> antara <code>addons\\</code> lokal dan <code>addons\\workshop\\</code> sebelum memasang atau membuka Workshop Manager.",
        },
        {
          t: "6. AUDIO / WAV SOUND.CACHE MATCHER",
          b: "Di tab <strong>Audio / WAV</strong>, cocokkan sample rate, channel, 16-bit PCM, dan <strong>exact frame count</strong> WAV pengganti terhadap WAV stock L4D2 (pad silence atau trim fade-out, satuan maupun batch folder) agar suara di game bebas kresek.",
        },
      ],
      en: [
        {
          t: "1. CONFIGURE WORKSPACE, L4D2 & BLENDER FOLDERS",
          b: "Click the <strong>Folders</strong> button in the top-right header to set your <strong>Modding Workspace</strong>, <strong>Left 4 Dead 2</strong> install directory (<code>bin\\vpk.exe</code> &amp; <code>addons\\</code>), and <code>blender.exe</code>. Paths are saved locally.",
        },
        {
          t: "2. COVERS, VTF PORTRAITS & UI SHOWCASE",
          b: "In <strong>Cover &amp; UI</strong>, load a cutout (left-drag to move, scroll to zoom, right-click Magic Wand to remove BG areas), then export as a <strong>Workshop Cover (&lt;980 KB)</strong> or <strong>DXT5 Portrait VTF</strong>. Use <strong>UI Showcase</strong> to build <code>workshop_image05.jpg</code> (1280×720).",
        },
        {
          t: "3. SCREEN 3D MODELS BEFORE PORTING",
          b: "In <strong>Model Inspector</strong>, inspect <code>.zip</code>/<code>.7z</code>/<code>.glb</code>/<code>.fbx</code>/<code>.blend</code>/<code>.pmx</code>/<code>.ascii</code> files against L4D2 hard caps (<strong>65k verts</strong>, <strong>127 bones</strong>, <strong>32 materials</strong>, <strong>32,768 flexed indices</strong>) with zoomable 3-angle Blender renders.",
        },
        {
          t: "4. TEXTURE MIPMAPS & BATCH VMT AUDITS",
          b: "In <strong>Texture &amp; VMT</strong>, inspect Alpha channels, upscale with Real-ESRGAN, and export VTFs with <strong>Full Mipmaps</strong> or <strong>Cutout Alpha Mips</strong> for hair/fur. Run <strong>Batch Audits</strong> to add <code>$nodecal 1</code> or check Special Infected <code>sv_consistency</code>.",
        },
        {
          t: "5. PACK VPK, MDL AUDIT & CONFLICT SCANNER",
          b: "In <strong>VPK &amp; Workshop</strong>, bump <code>addonversion</code>, pack <code>.vpk</code>, run <strong>Compiled MDL / VPK Quick Audit</strong>, and inspect <strong>Addon Conflict Scanner</strong> across local <code>addons\\</code> and <code>addons\\workshop\\</code> before installing or opening Workshop Manager.",
        },
        {
          t: "6. AUDIO / WAV SOUND.CACHE MATCHER",
          b: "In <strong>Audio / WAV</strong>, match sample rate, channels, 16-bit PCM, and <strong>exact frame count</strong> to stock L4D2 WAVs (silence padding or fade-out trim, single file or batch folder) to prevent in-game audio crackles.",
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
    for (const key of ["spray", "crosshair", "modstudio"]) {
      const tool = cfg.tools[key];
      if (!tool) continue;
      document.getElementById(`${key}-ver`).textContent = `v${tool.version}`;
      document.getElementById(`${key}-size`).textContent = tool.sizeMb;
      document.getElementById(`${key}-dl`).href = releaseUrl(tool);
      document.getElementById(`${key}-sha`).textContent = `SHA256: ${tool.sha256}`;
    }
    document.getElementById("github-releases-link").href =
      `https://github.com/${cfg.githubUser}/${cfg.githubRepo}/releases`;
  }

  function renderFeatures() {
    document.getElementById("spray-feats").innerHTML = FEATURES.spray[lang].map((item) => `<li>${item}</li>`).join("");
    document.getElementById("xhair-feats").innerHTML = FEATURES.crosshair[lang].map((item) => `<li>${item}</li>`).join("");
    document.getElementById("modstudio-feats").innerHTML = FEATURES.modstudio[lang].map((item) => `<li>${item}</li>`).join("");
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
        const imgHtml = s.img
          ? `<img class="step-shot" src="${s.img}" alt="${s.t}" loading="lazy" />`
          : "";
        return `<article class="step-card"><h3>${s.t}</h3><p>${s.b}</p>${cmdHtml}${imgHtml}</article>`;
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
