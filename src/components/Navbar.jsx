import { Link } from "react-router-dom";

export default function Navbar() {
    return (
        <nav className="bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 shadow-lg py-4">
            <div className="container mx-auto flex justify-between items-center px-6">
                <h1 className="text-white text-2xl font-bold tracking-wide">Sunset Ticketing</h1>

                <div className="flex gap-6">
                    <Link className="text-white font-semibold hover:text-yellow-300 transition" to="/">
                        Daftar
                    </Link>
                    <Link className="text-white font-semibold hover:text-yellow-300 transition" to="/daftar-ulang">
                        Daftar Ulang
                    </Link>
                    <Link className="text-white font-semibold hover:text-yellow-300 transition" to="/pengurusan">
                        Pengurusan
                    </Link>
                    <Link className="text-white font-semibold hover:text-yellow-300 transition" to="/admin">
                        Admin
                    </Link>
                </div>
            </div>
        </nav>
    );
}
