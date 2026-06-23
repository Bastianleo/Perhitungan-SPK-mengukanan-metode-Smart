import type { Alternatif } from "../types";
import EmptyState from "./EmptyState";

interface AlternatifTableProps {
  data: Alternatif[];
  onAdd: () => void;
  onRename: (id: string, nama: string) => void;
  onRemove: (id: string) => void;
}

export default function AlternatifTable({
  data,
  onAdd,
  onRename,
  onRemove,
}: AlternatifTableProps) {
  return (
    <>
      {data.length === 0 ? (
        <EmptyState
          title="Belum ada alternatif"
          description='Tambahkan pilihan yang akan dibandingkan, misalnya nama kandidat, produk, atau lokasi. Klik "Tambah alternatif" di bawah.'
        />
      ) : (
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th style={{ width: 48 }}>No</th>
                <th>Nama Alternatif</th>
                <th style={{ width: 56 }} aria-label="Aksi" />
              </tr>
            </thead>
            <tbody>
              {data.map((alt, idx) => (
                <tr key={alt.id}>
                  <td className="cell-readonly">{idx + 1}</td>
                  <td>
                    <input
                      className="cell-input"
                      type="text"
                      value={alt.nama}
                      placeholder={`Alternatif ${idx + 1}`}
                      onChange={(e) => onRename(alt.id, e.target.value)}
                    />
                  </td>
                  <td>
                    <button
                      type="button"
                      className="btn btn-icon"
                      title="Hapus alternatif"
                      aria-label="Hapus alternatif"
                      onClick={() => onRemove(alt.id)}
                    >
                      ✕
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <div style={{ marginTop: 12 }}>
        <button type="button" className="btn btn-sm" onClick={onAdd}>
          + Tambah alternatif
        </button>
      </div>
    </>
  );
}
