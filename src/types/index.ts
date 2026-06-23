// Tipe atribut kriteria: benefit = semakin besar semakin baik, cost = semakin kecil semakin baik
export type TipeKriteria = "benefit" | "cost";

export interface Alternatif {
  id: string;
  nama: string;
}

export interface Kriteria {
  id: string;
  nama: string;
  bobot: number; // bobot mentah yang diinput pengguna (tidak harus berjumlah 100)
  tipe: TipeKriteria;
}

// nilai[alternatifId][kriteriaId] = angka penilaian mentah
export type MatriksNilai = Record<string, Record<string, number>>;

// utilitas[alternatifId][kriteriaId] = nilai utility 0-100
export type MatriksUtilitas = Record<string, Record<string, number>>;

export interface HasilAkhir {
  alternatifId: string;
  nama: string;
  nilaiAkhir: number;
  peringkat: number;
}
