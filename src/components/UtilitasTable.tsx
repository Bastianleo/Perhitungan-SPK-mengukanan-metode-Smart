import type { Alternatif, Kriteria, MatriksUtilitas } from "../types";
import EmptyState from "./EmptyState";

interface UtilitasTableProps {
  alternatif: Alternatif[];
  kriteria: Kriteria[];
  utilitas: MatriksUtilitas;
}

export default function UtilitasTable({
  alternatif,
  kriteria,
  utilitas,
}: UtilitasTableProps) {
  if (alternatif.length === 0 || kriteria.length === 0) {
    return (
      <EmptyState
        title="Belum ada nilai utilitas"
        description="Nilai utilitas dihitung otomatis dari tabel penilaian di atas. Lengkapi data alternatif, kriteria, dan penilaian terlebih dahulu."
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
              {kriteria.map((k) => {
                const u = utilitas[a.id]?.[k.id] ?? 0;
                return (
                  <td key={k.id} className="utility-cell">
                    <span
                      className="utility-bar"
                      style={{ width: `${Math.max(0, Math.min(100, u))}%` }}
                    />
                    <span className="utility-value">{u.toFixed(1)}</span>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
