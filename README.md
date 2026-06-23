# SPK Metode SMART

Aplikasi Sistem Pendukung Keputusan (SPK) dengan metode **SMART**
(*Simple Multi-Attribute Rating Technique*), dibangun dengan **Vite + React + TypeScript (TSX)**.

Seluruh data (alternatif, kriteria, bobot, dan penilaian) **diinput secara manual**
melalui form pada tampilan web. Tidak ada data contoh/dummy yang tersimpan permanen —
semua perhitungan berjalan otomatis di sisi klien (browser) setiap kali data diubah.

## Tahapan yang tersedia

1. **Tabel Alternatif** — daftar pilihan yang akan dinilai.
2. **Tabel Kriteria & Bobot** — nama kriteria, bobot kepentingan, dan jenis atribut
   (*benefit*/*cost*). Bobot dinormalisasi otomatis menjadi persentase.
3. **Tabel Penilaian** — skor setiap alternatif pada setiap kriteria (input manual).
4. **Tabel Nilai Utilitas** — konversi skor mentah ke skala 0–100:
   - Benefit: `(nilai − min) / (maks − min) × 100`
   - Cost: `(maks − nilai) / (maks − min) × 100`
5. **Tabel Nilai Akhir & Peringkat** — `Σ (bobot normal × utilitas)`, diurutkan menurun.

## Menjalankan secara lokal

```bash
npm install
npm run dev
```

Buka alamat yang ditampilkan di terminal (biasanya `http://localhost:5173`).

## Build untuk produksi

```bash
npm run build
npm run preview
```

Hasil build statis akan tersedia di folder `dist/` dan dapat diunggah ke hosting statis
apa pun (Vercel, Netlify, GitHub Pages, dll).

## Struktur proyek

```
src/
  types/index.ts          tipe data (Alternatif, Kriteria, MatriksNilai, dll)
  utils/smart.ts          logika inti metode SMART (normalisasi, utilitas, ranking)
  components/
    SectionCard.tsx       wrapper kartu tiap tahap
    Stepper.tsx           indikator alur 5 tahap
    EmptyState.tsx        tampilan saat tabel masih kosong
    AlternatifTable.tsx
    KriteriaTable.tsx
    NilaiTable.tsx
    UtilitasTable.tsx
    HasilTable.tsx
  App.tsx                 state management & komposisi halaman
  App.css                 layout, tabel, tombol, stepper
  index.css               design tokens (warna, tipografi, radius)
```
