import type { Kriteria, TipeKriteria } from "../types";
import EmptyState from "./EmptyState";

interface KriteriaTableProps {
  data: Kriteria[];
  bobotNormal: Record<string, number>;
  onAdd: () => void;
  onChange: (id: string, patch: Partial<Kriteria>) => void;
  onRemove: (id: string) => void;
}

export default function KriteriaTable({
  data,
  bobotNormal,
  onAdd,
  onChange,
  onRemove,
}: KriteriaTableProps) {
  const totalBobot = data.reduce((s, k) => s + (Number(k.bobot) || 0), 0);

  return (
    <>
      {data.length === 0 ? (
        <EmptyState
          title="Belum ada kriteria"
          description='Tambahkan kriteria penilaian beserta bobot kepentingannya, misalnya "Harga", "Kualitas", atau "Jarak". Tentukan juga apakah kriteria bersifat benefit (semakin besar semakin baik) atau cost (semakin kecil semakin baik).'
        />
      ) : (
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th style={{ width: 48 }}>No</th>
                <th>Nama Kriteria</th>
                <th className="is-numeric" style={{ width: 110 }}>
                  Bobot
                </th>
                <th style={{ width: 140 }}>Atribut</th>
                <th className="is-numeric" style={{ width: 110 }}>
                  Bobot Normal
                </th>
                <th style={{ width: 56 }} aria-label="Aksi" />
              </tr>
            </thead>
            <tbody>
              {data.map((k, idx) => (
                <tr key={k.id}>
                  <td className="cell-readonly">{idx + 1}</td>
                  <td>
                    <input
                      className="cell-input"
                      type="text"
                      value={k.nama}
                      placeholder={`Kriteria ${idx + 1}`}
                      onChange={(e) =>
                        onChange(k.id, { nama: e.target.value })
                      }
                    />
                  </td>
                  <td className="is-numeric">
                    <input
                      className="cell-input is-number"
                      type="number"
                      min={0}
                      step="any"
                      value={k.bobot}
                      onChange={(e) =>
                        onChange(k.id, { bobot: Number(e.target.value) })
                      }
                    />
                  </td>
                  <td>
                    <select
                      className="cell-select"
                      value={k.tipe}
                      onChange={(e) =>
                        onChange(k.id, {
                          tipe: e.target.value as TipeKriteria,
                        })
                      }
                    >
                      <option value="benefit">Benefit (maks)</option>
                      <option value="cost">Cost (min)</option>
                    </select>
                  </td>
                  <td className="is-numeric cell-readonly">
                    {((bobotNormal[k.id] || 0) * 100).toFixed(1)}%
                  </td>
                  <td>
                    <button
                      type="button"
                      className="btn btn-icon"
                      title="Hapus kriteria"
                      aria-label="Hapus kriteria"
                      onClick={() => onRemove(k.id)}
                    >
                      ✕
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td colSpan={2}>Total bobot mentah</td>
                <td className="is-numeric">{totalBobot}</td>
                <td />
                <td className="is-numeric">100%</td>
                <td />
              </tr>
            </tfoot>
          </table>
        </div>
      )}
      <div style={{ marginTop: 12 }}>
        <button type="button" className="btn btn-sm" onClick={onAdd}>
          + Tambah kriteria
        </button>
      </div>
    </>
  );
}
