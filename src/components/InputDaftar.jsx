
InputDaftarUlang

import { useState } from "react";
import { db } from "../firebase/config";
import { addDoc, collection } from "firebase/firestore";

function generateId() {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let code = "";
    for (let i = 0; i < 4; i++) {
        code += chars[Math.floor(Math.random() * chars.length)];
    }
    return `ID-${code}`;
}

export default function InputDaftarUlang() {
    const [nama, setNama] = useState("");
    const [tanggalDaftar, setTanggalDaftar] = useState("");
    const [idDaftar, setIdDaftar] = useState(generateId());

    const simpan = async () => {

        if (!nama || !tanggalDaftar) {
            alert("Semua field wajib diisi!");
            return;
        }

        // hitung H+3
        const tgl = new Date(tanggalDaftar);
        tgl.setDate(tgl.getDate() + 3);
        const tglHarus = tgl.toISOString().split("T")[0];

        await addDoc(collection(db, "pendaftar"), {
            idDaftar,
            nama,
            tanggalDaftar,
            tanggalHarusDatang: tglHarus,
            tanggalDatang: "",
            statusDokumen: {
                ktp: false,
                kk: false,
                ijazah: false,
                akte: false
            },
            keperluan: "",
            keterangan: ""
        });

        alert("Data tersimpan!");

        // generate ID baru untuk input berikutnya
        setIdDaftar(generateId());
        setNama("");
        setTanggalDaftar("");
    };

    return (
        <div className="max-w-xl mx-auto p-6 bg-white shadow rounded">
            <h1 className="text-2xl font-bold mb-4 text-blue-600">Daftar</h1>

            <label className="font-semibold">No Daftar</label>
            <input
                disabled
                value={idDaftar}
                className="w-full p-3 border bg-gray-100 rounded mb-3 font-bold"
            />

            <label className="font-semibold">Nama Pemohon</label>
            <input
                value={nama}
                onChange={(e) => setNama(e.target.value)}
                className="w-full p-3 border rounded mb-3"
            />

            <label className="font-semibold">Tanggal Daftar</label>
            <input
                type="date"
                value={tanggalDaftar}
                onChange={(e) => setTanggalDaftar(e.target.value)}
                className="w-full p-3 border rounded mb-3"
            />

            <button
                onClick={simpan}
                className="w-full bg-blue-600 text-white py-3 rounded font-bold"
            >
                Simpan
            </button>
        </div>
    );
}


