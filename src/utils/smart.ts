import type {
  Alternatif,
  Kriteria,
  MatriksNilai,
  MatriksUtilitas,
  HasilAkhir,
} from "../types";

/**
 * Menormalisasi bobot kriteria agar totalnya menjadi 1 (100%).
 * Rumus: wj = bobot_j / total_bobot
 */
export function normalisasiBobot(
  kriteria: Kriteria[]
): Record<string, number> {
  const total = kriteria.reduce((sum, k) => sum + (Number(k.bobot) || 0), 0);
  const hasil: Record<string, number> = {};
  kriteria.forEach((k) => {
    hasil[k.id] = total > 0 ? (Number(k.bobot) || 0) / total : 0;
  });
  return hasil;
}

/**
 * Menghitung nilai utility setiap alternatif pada setiap kriteria.
 * Benefit : ui = (nilai - min) / (max - min) * 100
 * Cost    : ui = (max - nilai) / (max - min) * 100
 */
export function hitungUtilitas(
  alternatif: Alternatif[],
  kriteria: Kriteria[],
  nilai: MatriksNilai
): MatriksUtilitas {
  const utilitas: MatriksUtilitas = {};
  alternatif.forEach((a) => (utilitas[a.id] = {}));

  kriteria.forEach((k) => {
    const semuaNilai = alternatif.map((a) => Number(nilai[a.id]?.[k.id]) || 0);
    const max = Math.max(...semuaNilai);
    const min = Math.min(...semuaNilai);

    alternatif.forEach((a) => {
      const v = Number(nilai[a.id]?.[k.id]) || 0;
      let u: number;

      if (max === min) {
        // Semua alternatif punya nilai sama pada kriteria ini
        u = 100;
      } else if (k.tipe === "benefit") {
        u = ((v - min) / (max - min)) * 100;
      } else {
        u = ((max - v) / (max - min)) * 100;
      }

      utilitas[a.id][k.id] = u;
    });
  });

  return utilitas;
}

/**
 * Menghitung nilai akhir setiap alternatif:
 * Nilai Akhir = Σ (bobot_normal_j * utility_j)
 * Kemudian diurutkan menurun untuk menentukan peringkat.
 */
export function hitungNilaiAkhir(
  alternatif: Alternatif[],
  kriteria: Kriteria[],
  utilitas: MatriksUtilitas,
  bobotNormal: Record<string, number>
): HasilAkhir[] {
  const hasil: HasilAkhir[] = alternatif.map((a) => {
    const nilaiAkhir = kriteria.reduce((sum, k) => {
      const u = utilitas[a.id]?.[k.id] || 0;
      const w = bobotNormal[k.id] || 0;
      return sum + u * w;
    }, 0);

    return {
      alternatifId: a.id,
      nama: a.nama,
      nilaiAkhir,
      peringkat: 0,
    };
  });

  hasil.sort((a, b) => b.nilaiAkhir - a.nilaiAkhir);
  hasil.forEach((h, idx) => {
    h.peringkat = idx + 1;
  });

  return hasil;
}

/** Membuat id unik sederhana untuk baris baru pada tabel */
export function buatId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random()
    .toString(36)
    .slice(2, 7)}`;
}
