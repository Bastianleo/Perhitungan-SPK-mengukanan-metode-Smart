import type { HasilAkhir } from "../types";
import EmptyState from "./EmptyState";

interface HasilTableProps {
  data: HasilAkhir[];
}

export default function HasilTable({ data }: HasilTableProps) {
  if (data.length === 0) {
    return (
      <EmptyState
        title="Belum ada hasil"
        description="Hasil akhir dan peringkat akan muncul otomatis setelah alternatif, kriteria, dan penilaian dilengkapi."
      />
    );
  }

  return (
    <div className="table-wrap">
      <table className="data-table">
        <thead>
          <tr>
            <th style={{ width: 90 }}>Peringkat</th>
            <th>Alternatif</th>
            <th className="is-numeric" style={{ width: 140 }}>
              Nilai Akhir
            </th>
          </tr>
        </thead>
        <tbody>
          {data.map((h) => (
            <tr key={h.alternatifId} className={h.peringkat === 1 ? "is-best" : ""}>
              <td>
                <span
                  className={`rank-badge ${
                    h.peringkat === 1 ? "is-first" : ""
                  }`}
                >
                  {h.peringkat}
                </span>
              </td>
              <td>
                {h.nama || "Tanpa nama"}
                {h.peringkat === 1 ? (
                  <span className="best-tag">Terbaik</span>
                ) : null}
              </td>
              <td className="is-numeric cell-readonly">
                {h.nilaiAkhir.toFixed(2)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
