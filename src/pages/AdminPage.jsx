import { useEffect, useState } from "react";
import { collection, onSnapshot, deleteDoc, doc, updateDoc } from "firebase/firestore";
import { db } from "../firebase/config";

export default function AdminPage() {
    const [data, setData] = useState([]);
    const [editItem, setEditItem] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [formEdit, setFormEdit] = useState({});

    useEffect(() => {
        const unsub = onSnapshot(collection(db, "pendaftar"), (snap) => {
            const result = snap.docs.map((d, index) => ({
                idDB: d.id,
                noAntrian: index + 1,
                ...d.data(),
            }));
            setData(result);
        });

        return () => unsub();
    }, []);

    const hapusData = async (id) => {
        await deleteDoc(doc(db, "pendaftar", id));
        alert("Data berhasil dihapus!");
    };

    const openEdit = (item) => {
        setEditItem(item);
        setFormEdit(item);
        setShowModal(true);
    };

    const simpanEdit = async () => {
        await updateDoc(doc(db, "pendaftar", editItem.idDB), {
            nama: formEdit.nama,
            keperluan: formEdit.keperluan,
            statusDokumen: formEdit.statusDokumen,
        });

        alert("Data berhasil diperbarui!");
        setShowModal(false);
    };

    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold mb-6">Halaman Admin</h1>

            {/* Tabel Daftar */}
            <h2 className="text-xl font-semibold mb-2">Data Daftar</h2>
            <table className="w-full border mb-10">
                <thead className="bg-ye-200">
                    <tr>
                        <th className="border p-2">No Daftar</th>
                        <th className="border p-2">Nama</th>
                        <th className="border p-2">Tanggal Daftar</th>
                        <th className="border p-2">Aksi</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((d) => (
                        <tr key={d.idDB}>
                            <td className="border p-2">{d.idDaftar}</td>
                            <td className="border p-2">{d.nama}</td>
                            <td className="border p-2">{d.tanggalDaftar}</td>
                            <td className="border p-2 flex gap-2">
                                <button
                                    className="bg-yellow-500 text-white px-3 py-1 rounded"
                                    onClick={() => openEdit(d)}
                                >
                                    Edit
                                </button>
                                <button
                                    className="bg-red-600 text-white px-3 py-1 rounded"
                                    onClick={() => hapusData(d.idDB)}
                                >
                                    Hapus
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {/* TABEL DAFTAR ULANG */}
            <h2 className="text-xl font-semibold mb-2">Data Daftar Ulang</h2>

            <table className="w-full border">
                <thead className="bg-ye-200">
                    <tr>
                        <th className="border p-2">No Daftar</th>
                        <th className="border p-2">Nama</th>
                        <th className="border p-2">Keperluan</th>
                        <th className="border p-2">KTP</th>
                        <th className="border p-2">KK</th>
                        <th className="border p-2">Ijazah</th>
                        <th className="border p-2">Akte</th>
                        <th className="border p-2">Keterangan</th>
                        <th className="border p-2">No Antrian</th>
                        <th className="border p-2">Aksi</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((d) => (
                        <tr key={d.idDB}>
                            <td className="border p-2">{d.idDaftar}</td>
                            <td className="border p-2">{d.nama}</td>
                            <td className="border p-2">{d.keperluan || "-"}</td>
                            <td className="border p-2">{d.statusDokumen?.ktp ? "✔" : "✘"}</td>
                            <td className="border p-2">{d.statusDokumen?.kk ? "✔" : "✘"}</td>
                            <td className="border p-2">{d.statusDokumen?.ijazah ? "✔" : "✘"}</td>
                            <td className="border p-2">{d.statusDokumen?.akte ? "✔" : "✘"}</td>
                            <td className="border p-2">{d.keterangan || "-"}</td>
                            <td className="border p-2">{d.noAntrian}</td>
                            <td className="border p-2 flex gap-2">
                                <button
                                    className="bg-yellow-500 text-white px-3 py-1 rounded"
                                    onClick={() => openEdit(d)}
                                >
                                    Edit
                                </button>

                                <button
                                    className="bg-red-600 text-white px-3 py-1 rounded"
                                    onClick={() => hapusData(d.idDB)}
                                >
                                    Hapus
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {/* MODAL EDIT */}
            {showModal && (
                <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
                    <div className="bg-white p-6 rounded shadow w-96">
                        <h2 className="text-xl font-bold mb-4">Edit Data</h2>

                        <label>No Daftar</label>
                        <input
                            disabled
                            value={formEdit.idDaftar}
                            className="w-full bg-ye-200 border p-2 rounded mb-3"
                        />

                        <label>Nama</label>
                        <input
                            value={formEdit.nama}
                            onChange={(e) =>
                                setFormEdit({ ...formEdit, nama: e.target.value })
                            }
                            className="w-full border p-2 rounded mb-3"
                        />

                        <label>Keperluan</label>
                        <select
                            value={formEdit.keperluan}
                            onChange={(e) =>
                                setFormEdit({ ...formEdit, keperluan: e.target.value })
                            }
                            className="w-full border p-2 rounded mb-3"
                        >
                            <option value="">Pilih</option>
                            <option>Wisata</option>
                            <option>Kerja</option>
                            <option>Sekolah</option>
                        </select>

                        {/* Edit status dokumen */}
                        <div className="mb-3">
                            <p className="font-semibold">Dokumen:</p>

                            {["ktp", "kk", "ijazah", "akte"].map((docKey) => (
                                <label className="flex items-center gap-2" key={docKey}>
                                    <input
                                        type="checkbox"
                                        checked={formEdit.statusDokumen?.[docKey] || false}
                                        onChange={() =>
                                            setFormEdit({
                                                ...formEdit,
                                                statusDokumen: {
                                                    ...formEdit.statusDokumen,
                                                    [docKey]: !formEdit.statusDokumen?.[docKey],
                                                },
                                            })
                                        }
                                    />
                                    {docKey.toUpperCase()}
                                </label>
                            ))}
                        </div>

                        <div className="flex justify-end gap-2">
                            <button
                                className="bg-yellow-500 text-white px-4 py-2 rounded"
                                onClick={() => setShowModal(false)}
                            >
                                Batal
                            </button>
                            <button
                                className="bg-blue-600 text-white px-4 py-2 rounded"
                                onClick={simpanEdit}
                            >
                                Simpan
                            </button>
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
}
