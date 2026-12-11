# Teori Bahasa Formal & Automata — CFL & Pemanfaatan TBFA

Website edukasi interaktif untuk mahasiswa S1 Informatika (mata kuliah **Teori Bahasa Formal & Automata**) dengan dua modul terpisah: **Materi 1: Context-Free Language (CFL)** (termasuk CFG sebagai pembangkit, PDA sebagai pengenal, Pumping Lemma, Derivation Stepper, Simulator PDA, Uji String, dan Kuis) serta **Materi 2: Pemanfaatan Pengetahuan TBFA** (peta kelas bahasa ke domain industri, 7 studi aplikasi terfilter, dan Alur Pipeline Compiler interaktif).

## Tech Stack

- **Next.js (App Router, TypeScript, Turbopack)** dengan static export (`output: 'export'`)
- **React & Tailwind CSS v4** (mode gelap default + toggle mode terang/gelap)
- **GSAP + @gsap/react + ScrollTrigger** untuk animasi transisi dan diagram SVG
- **KaTeX** untuk rendering notasi matematika formal
- **Inline SVG** untuk seluruh diagram dan ikon tanpa aset eksternal

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:3000` di browser.

Untuk verifikasi build statis, lint, dan unit test:

```bash
npm test
npm run lint
npm run build
```

Hasil build statis berada di direktori `out/`.

## Deploy ke GitHub Pages

1. Push repository ini ke GitHub pada branch `main`.
2. Buka **Settings → Pages** di repository GitHub Anda, lalu pilih **Source: GitHub Actions**.
3. Workflow `.github/workflows/deploy.yml` akan otomatis menjalankan `npm install`, `npm run build` dengan `NEXT_PUBLIC_BASE_PATH=/<nama-repo>`, menambahkan `out/.nojekyll`, dan mempublikasikan folder `out/` ke GitHub Pages.
4. Anda juga dapat memicu deployment secara manual melalui tab **Actions → workflow_dispatch**.
