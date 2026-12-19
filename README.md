# Coldweaver's L4D2 Tools — Website Hub

Website statis ringan (100% HTML/CSS/JS tanpa build step) untuk halaman unduhan **L4D2 Spray Maker** & **L4D2 Crosshair Maker**, siap langsung di-deploy ke **GitHub Pages** (atau Vercel).

## Cara Deploy ke GitHub Pages + GitHub Releases

1. **Buat repository Public baru di GitHub** (misalnya `l4d2-tools`).
2. **Edit 2 baris di `site-config.js`** (dan URL di `downloads/*.json`):
   - Ganti `YOUR_GITHUB_USERNAME` dengan username GitHub kamu.
   - Ganti `l4d2-tools` jika nama repo-nya berbeda.
3. **Push isi folder ini ke branch `main`** di GitHub.
4. **Aktifkan GitHub Pages:**
   - Buka repo di GitHub → **Settings → Pages → Source: Deploy from a branch → `main` / `/ (root)` → Save**.
   - Website langsung online di `https://<username>.github.io/<repo>/`.
5. **Upload file `.exe` ke GitHub Releases:**
   - Buat Release dengan tag `spray-v1.5.0` → upload `Coldweaver-L4D2-Spray-Maker.exe`.
   - Buat Release dengan tag `crosshair-v1.5.0` → upload `Coldweaver-L4D2-Crosshair-Maker.exe`.
   - Semua tombol Download di website otomatis langsung mengarah ke kedua file tersebut!
