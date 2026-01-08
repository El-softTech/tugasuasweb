import { useState } from "react";
import { db } from "../firebase/config";
import { addDoc, collection } from "firebase/firestore";

export default function PengurusanBerkas() {
    const [data, setData] = useState({
        ktp: "Tidak",
        kk: "Tidak",
        ijazah: "Tidak",
    });

    const proses = async () => {
        const lengkap =
            data.ktp === "Ada" && data.kk === "Ada" && data.ijazah === "Ada";

        await addDoc(collection(db, "pengurusan"), {
            ...data,
            lengkap,
            status: lengkap ? "Diterima" : "Ditolak",
            keterangan: lengkap ? "OK" : "Tidak",
            pembayaran: lengkap ? 355000 : 0,
        });

        alert("Pengurusan selesai!");
    };

    return (
        <div className="bg-white p-4 shadow rounded">
            <h1 className="text-xl font-bold mb-4">Pengurusan Berkas</h1>

            {["ktp", "kk", "ijazah"].map((field) => (
                <div key={field} className="mb-3">
                    <label>{field.toUpperCase()}</label>
                    <select
                        className="border p-2 w-full"
                        onChange={(e) => setData({ ...data, [field]: e.target.value })}
                    >
                        <option value="Tidak">Tidak</option>
                        <option value="Ada">Ada</option>
                    </select>
                </div>
            ))}

            <button
                onClick={proses}
                className="bg-purple-600 text-white px-4 py-2 rounded"
            >
                Proses
            </button>
        </div>
    );
}
