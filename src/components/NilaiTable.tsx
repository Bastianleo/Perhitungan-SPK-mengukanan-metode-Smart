import type { Alternatif, Kriteria, MatriksNilai } from "../types";
import EmptyState from "./EmptyState";

interface NilaiTableProps {
  alternatif: Alternatif[];
  kriteria: Kriteria[];
  nilai: MatriksNilai;
  onChange: (alternatifId: string, kriteriaId: string, value: number) => void;
}

export default function NilaiTable({
  alternatif,
  kriteria,
  nilai,
  onChange,
}: NilaiTableProps) {
  if (alternatif.length === 0 || kriteria.length === 0) {
    return (
      <EmptyState
        title="Lengkapi alternatif dan kriteria terlebih dahulu"
        description="Tabel ini akan menampilkan kolom sebanyak jumlah kriteria dan baris sebanyak jumlah alternatif yang sudah dibuat di atas."
      />
    );
  }

  return (
    <div className="table-wrap">
      <table className="data-table">
        <thead>
          <tr>
            <th>Alternatif</th>
            {kriteria.map((k) => (
              <th key={k.id} className="is-numeric">
                {k.nama || "Tanpa nama"}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {alternatif.map((a) => (
            <tr key={a.id}>
              <td>{a.nama || "Tanpa nama"}</td>
              {kriteria.map((k) => (
                <td key={k.id} className="is-numeric">
                  <input
                    className="cell-input is-number"
                    type="number"
                    step="any"
                    value={nilai[a.id]?.[k.id] ?? 0}
                    onChange={(e) =>
                      onChange(a.id, k.id, Number(e.target.value))
                    }
                  />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
