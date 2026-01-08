
InputDaftarUlang

import { useState, useEffect } from "react";
import { db } from "../firebase/config";
import { collection, getDocs, doc, updateDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

export default function InputDaftarUlang() {
    const [data, setData] = useState([]);
    const [selected, setSelected] = useState(null);

    const [tanggalDatang, setTanggalDatang] = useState("");
    const [dokumen, setDokumen] = useState({
        ktp: false,
        kk: false,
        ijazah: false,
        akte: false
    });

    const [keperluan, setKeperluan] = useState("");

    const navigate = useNavigate();

    useEffect(() => {
        const loadData = async () => {
            const snap = await getDocs(collection(db, "pendaftar"));
            setData(snap.docs.map((d) => ({ idDB: d.id, ...d.data() })));
        };
        loadData();
    }, []);

    const simpan = async () => {
        if (!selected) return alert("Pilih nomor daftar dulu!");

        const valid = selected.tanggalHarusDatang === tanggalDatang;
        const keterangan = valid ? "valid" : "invalid";

        await updateDoc(doc(db, "pendaftar", selected.idDB), {
            tanggalDatang,
            statusDokumen: dokumen,
            keperluan,
            keterangan
        });

        if (valid) {
            alert("Daftar valid!");
        } else {
            alert("Daftar invalid! Silahkan daftar ulang.");
            navigate("/ InputDaftarUlang");
        }
    };

    return (
        <div className="max-w-3xl mx-auto p-6 bg-white shadow rounded">
            <h1 className="text-2xl font-bold mb-6 text-green-600">Daftar Ulang</h1>

            {/* pilih data */}
            <select
                className="w-full p-3 border rounded mb-4"
                onChange={(e) => {
                    const found = data.find((x) => x.idDaftar === e.target.value);
                    setSelected(found);
                }}
            >
                <option value="">Pilih Nomor Daftar</option>
                {data.map((d) => (
                    <option key={d.idDB} value={d.idDaftar}>
                        {d.idDaftar} - {d.nama}
                    </option>
                ))}
            </select>

            {selected && (
                <>
                    <div className="bg-gray-50 p-4 rounded mb-4">
                        <p><strong>No Daftar:</strong> {selected.idDaftar}</p>
                        <p><strong>Nama:</strong> {selected.nama}</p>
                        <p><strong>Tanggal Harus Datang:</strong> {selected.tanggalHarusDatang}</p>
                    </div>

                    <label className="font-semibold">Tanggal Datang</label>
                    <input
                        type="date"
                        className="w-full p-3 border rounded mb-4"
                        value={tanggalDatang}
                        onChange={(e) => setTanggalDatang(e.target.value)}
                    />

                    {/* dokumen */}
                    <div className="mb-4">
                        <p className="font-semibold mb-2">Berkas:</p>
                        {["ktp", "kk", "ijazah", "akte"].map((item) => (
                            <label key={item} className="flex gap-2 items-center mb-1">
                                <input
                                    type="checkbox"
                                    onChange={() =>
                                        setDokumen({ ...dokumen, [item]: !dokumen[item] })
                                    }
                                />
                                {item.toUpperCase()}
                            </label>
                        ))}
                    </div>

                    <label className="font-semibold">Keperluan</label>
                    <select
                        className="w-full p-3 border rounded mb-4"
                        onChange={(e) => setKeperluan(e.target.value)}
                    >
                        <option value="">Pilih</option>
                        <option>Wisata</option>
                        <option>Kerja</option>
                        <option>Sekolah</option>
                    </select>

                    <button
                        onClick={simpan}
                        className="w-full bg-green-600 text-white py-3 rounded font-bold"
                    >
                        Simpan
                    </button>
                </>
            )}
        </div>
    );
}

