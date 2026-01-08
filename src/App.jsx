import { BrowserRouter, Routes, Route } from "react-router-dom";


import InputDaftar from "./components/InputDaftar";
import InputDaftarUlang from "./components/InputDaftarUlang";
import PengurusanBerkas from "./components/PengurusanBerkas";
import AdminPage from "./pages/AdminPage";
import Navbar from "./components/Navbar";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div className="p-6">
        <Routes>
          <Route path="/" element={<InputDaftar />} />
          <Route path="/daftar-ulang" element={<InputDaftarUlang />} />
          <Route path="/pengurusan" element={<PengurusanBerkas />} />
          <Route path="/admin" element={<AdminPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
