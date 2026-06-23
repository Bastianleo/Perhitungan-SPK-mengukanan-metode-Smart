import { useMemo, useState } from "react";
import "./App.css";

import type { Alternatif, Kriteria, MatriksNilai } from "./types";
import {
  buatId,
  hitungNilaiAkhir,
  hitungUtilitas,
  normalisasiBobot,
} from "./utils/smart";

import SectionCard from "./components/SectionCard";
import Stepper from "./components/Stepper";
import AlternatifTable from "./components/AlternatifTable";
import KriteriaTable from "./components/KriteriaTable";
import NilaiTable from "./components/NilaiTable";
import UtilitasTable from "./components/UtilitasTable";
import HasilTable from "./components/HasilTable";

export default function App() {
  const [alternatif, setAlternatif] = useState<Alternatif[]>([]);
  const [kriteria, setKriteria] = useState<Kriteria[]>([]);
  const [nilai, setNilai] = useState<MatriksNilai>({});

  // ---------- handler: alternatif ----------
  const tambahAlternatif = () =>
    setAlternatif((prev) => [...prev, { id: buatId("alt"), nama: "" }]);

  const ubahNamaAlternatif = (id: string, nama: string) =>
    setAlternatif((prev) =>
      prev.map((a) => (a.id === id ? { ...a, nama } : a))
    );

  const hapusAlternatif = (id: string) =>
    setAlternatif((prev) => prev.filter((a) => a.id !== id));

  // ---------- handler: kriteria ----------
  const tambahKriteria = () =>
    setKriteria((prev) => [
      ...prev,
      { id: buatId("kri"), nama: "", bobot: 1, tipe: "benefit" },
    ]);

  const ubahKriteria = (id: string, patch: Partial<Kriteria>) =>
    setKriteria((prev) =>
      prev.map((k) => (k.id === id ? { ...k, ...patch } : k))
    );

  const hapusKriteria = (id: string) =>
    setKriteria((prev) => prev.filter((k) => k.id !== id));

  // ---------- handler: nilai ----------
  const ubahNilai = (alternatifId: string, kriteriaId: string, value: number) =>
    setNilai((prev) => ({
      ...prev,
      [alternatifId]: { ...prev[alternatifId], [kriteriaId]: value },
    }));

  // ---------- reset ----------
  const resetSemua = () => {
    const yakin = window.confirm(
      "Hapus semua data alternatif, kriteria, dan penilaian yang sudah diisi?"
    );
    if (yakin) {
      setAlternatif([]);
      setKriteria([]);
      setNilai({});
    }
  };

  // ---------- perhitungan (reaktif) ----------
  const bobotNormal = useMemo(() => normalisasiBobot(kriteria), [kriteria]);

  const utilitas = useMemo(
    () => hitungUtilitas(alternatif, kriteria, nilai),
    [alternatif, kriteria, nilai]
  );

  const hasilAkhir = useMemo(
    () => hitungNilaiAkhir(alternatif, kriteria, utilitas, bobotNormal),
    [alternatif, kriteria, utilitas, bobotNormal]
  );

  const penilaianLengkap =
    alternatif.length > 0 &&
    kriteria.length > 0 &&
    alternatif.every((a) =>
      kriteria.every((k) => nilai[a.id]?.[k.id] !== undefined)
    );

  const steps = [
    { id: "sec-alternatif", label: "Alternatif", done: alternatif.length > 0 },
    { id: "sec-kriteria", label: "Kriteria & Bobot", done: kriteria.length > 0 },
    { id: "sec-nilai", label: "Penilaian", done: penilaianLengkap },
    { id: "sec-utilitas", label: "Nilai Utilitas", done: penilaianLengkap },
    {
      id: "sec-hasil",
      label: "Hasil & Peringkat",
      done: penilaianLengkap && hasilAkhir.length > 0,
    },
  ];

  return (
    <div className="page">
      <header className="header">
        <div className="shell">
          <div className="header-eyebrow">Sistem Pendukung Keputusan</div>
          <h1 className="header-title">Metode SMART</h1>
          <p className="header-subtitle">
            Simple Multi-Attribute Rating Technique. Isi data alternatif dan
            kriteria secara manual pada tabel di bawah — nilai utilitas dan
            peringkat akhir akan terhitung otomatis setiap kali data diubah.
          </p>
          <Stepper steps={steps} />
        </div>
      </header>

      <main className="shell">
        <SectionCard
          id="sec-alternatif"
          number={1}
          title="Tabel Alternatif"
          description="Daftar pilihan yang akan dibandingkan dan diberi peringkat."
        >
          <AlternatifTable
            data={alternatif}
            onAdd={tambahAlternatif}
            onRename={ubahNamaAlternatif}
            onRemove={hapusAlternatif}
          />
        </SectionCard>

        <SectionCard
          id="sec-kriteria"
          number={2}
          title="Tabel Kriteria & Bobot"
          description="Tentukan kriteria penilaian, bobot kepentingan, dan jenis atributnya."
          footer={
            <span className="section-hint">
              Bobot tidak harus berjumlah 100 — sistem akan menormalisasi
              otomatis menjadi persentase pada kolom "Bobot Normal".
            </span>
          }
        >
          <KriteriaTable
            data={kriteria}
            bobotNormal={bobotNormal}
            onAdd={tambahKriteria}
            onChange={ubahKriteria}
            onRemove={hapusKriteria}
          />
        </SectionCard>

        <SectionCard
          id="sec-nilai"
          number={3}
          title="Tabel Penilaian Alternatif per Kriteria"
          description="Masukkan nilai/skor setiap alternatif pada masing-masing kriteria."
        >
          <NilaiTable
            alternatif={alternatif}
            kriteria={kriteria}
            nilai={nilai}
            onChange={ubahNilai}
          />
        </SectionCard>

        <SectionCard
          id="sec-utilitas"
          number={4}
          title="Tabel Nilai Utilitas"
          description="Nilai dikonversi ke skala 0–100 agar dapat dibandingkan antar kriteria."
          footer={
            <span className="section-hint">
              Benefit: (nilai − min) / (maks − min) × 100 · Cost: (maks −
              nilai) / (maks − min) × 100
            </span>
          }
        >
          <UtilitasTable
            alternatif={alternatif}
            kriteria={kriteria}
            utilitas={utilitas}
          />
        </SectionCard>

        <SectionCard
          id="sec-hasil"
          number={5}
          title="Tabel Nilai Akhir & Peringkat"
          description="Hasil akhir tiap alternatif berdasarkan akumulasi utilitas terbobot, diurutkan dari yang terbaik."
          footer={
            <span className="section-hint">
              Nilai akhir = Σ (bobot normal kriteria × nilai utilitas)
            </span>
          }
        >
          <HasilTable data={hasilAkhir} />
        </SectionCard>

        <div style={{ textAlign: "center", marginTop: 24 }}>
          <button type="button" className="btn btn-sm" onClick={resetSemua}>
            Hapus semua data
          </button>
        </div>

        <p className="page-footer">
          Perhitungan menggunakan metode SMART (Simple Multi-Attribute Rating
          Technique).
        </p>
      </main>
    </div>
  );
}
