import { useState, useEffect } from 'react';
import { getAllSiswa, createSiswa, updateSiswa, deleteSiswa } from './services/SiswaServices';

const DAFTAR_JURUSAN = ['Pengembangan Web', 'Junior Web', 'Digital Workspace'];

export default function App() {
    const [siswaList, setSiswaList] = useState([]);
    const [loading, setLoading] = useState(false);
    const [errorMsg, setErrorMsg] = useState('');
    const [editKode, setEditKode] = useState(null);

    const [formData, setFormData] = useState({
        nama_siswa: '',
        alamat_siswa: '',
        tanggal_lahir: '',
        jurusan_siswa: DAFTAR_JURUSAN[0],
    });

    // Ambil data siswa saat halaman pertama kali dibuka
    const fetchSiswa = async () => {
        setLoading(true);
        try {
            const response = await getAllSiswa();
            // Menyesuaikan jika backend mengembalikan array langsung atau { data: [...] }
            const data = Array.isArray(response.data) ? response.data : response.data.data || [];
            setSiswaList(data);
            setErrorMsg('');
        } catch (err) {
            setErrorMsg('Gagal memuat data dari server. Pastikan backend menyala.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSiswa();
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const resetForm = () => {
        setEditKode(null);
        setFormData({
            nama_siswa: '',
            alamat_siswa: '',
            tanggal_lahir: '',
            jurusan_siswa: DAFTAR_JURUSAN[0],
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMsg('');
        try {
            if (editKode) {
                await updateSiswa(editKode, formData);
            } else {
                await createSiswa(formData);
            }
            resetForm();
            fetchSiswa();
        } catch (err) {
            console.error('Detail Error:', err.response || err);
            setErrorMsg(
                err.response?.data?.message ||
                err.response?.data?.error ||
                'Terjadi kesalahan saat menyimpan data.'
            );
        }
    };

    const handleEdit = (siswa) => {
        setEditKode(siswa.kode_siswa);
        setFormData({
            nama_siswa: siswa.nama_siswa,
            alamat_siswa: siswa.alamat_siswa || '',
            tanggal_lahir: siswa.tanggal_lahir ? siswa.tanggal_lahir.split('T')[0] : '',
            jurusan_siswa: siswa.jurusan_siswa,
        });
    };

    const handleDelete = async (kode) => {
        if (!window.confirm('Yakin ingin menghapus data siswa ini?')) return;
        try {
            await deleteSiswa(kode);
            fetchSiswa();
        } catch (err) {
            setErrorMsg(err.response?.data?.message || 'Gagal menghapus data siswa.');
        }
    };

    return (
        <div className="min-h-screen bg-slate-100 py-10 px-4">
            <div className="max-w-5xl mx-auto space-y-8">
                {/* Header */}
                <div className="bg-blue-600 p-6 rounded-xl shadow-sm border border-slate-200">
                    <h1 className="text-2xl font-bold text-slate-800">Manajemen Data Siswa</h1>
                    <p className="text-slate-500 text-sm mt-1">CRUD React + Tailwind CSS + Axios</p>
                </div>

                {/* Alert Error */}
                {errorMsg && (
                    <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                        {errorMsg}
                    </div>
                )}

                {/* Form Input / Edit */}
                <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 space-y-4">
                    <h2 className="text-lg font-semibold text-slate-700">
                        {editKode ? `Edit Data Siswa (Kode: ${editKode})` : 'Tambah Siswa Baru'}
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Nama Siswa *</label>
                            <input
                                type="text"
                                name="nama_siswa"
                                value={formData.nama_siswa}
                                onChange={handleChange}
                                required
                                placeholder="Masukkan nama lengkap"
                                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Jurusan Siswa *</label>
                            <select
                                name="jurusan_siswa"
                                value={formData.jurusan_siswa}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                                {DAFTAR_JURUSAN.map((jur) => (
                                    <option key={jur} value={jur}>
                                        {jur}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Tanggal Lahir *</label>
                            <input
                                type="date"
                                name="tanggal_lahir"
                                value={formData.tanggal_lahir}
                                onChange={handleChange}
                                required
                                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Alamat Siswa</label>
                            <input
                                type="text"
                                name="alamat_siswa"
                                value={formData.alamat_siswa}
                                onChange={handleChange}
                                placeholder="Masukkan alamat lengkap"
                                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                    </div>

                    <div className="flex gap-2 pt-2">
                        <button
                            type="submit"
                            className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition cursor-pointer"
                        >
                            {editKode ? 'Simpan Perubahan' : 'Tambah Siswa'}
                        </button>
                        {editKode && (
                            <button
                                type="button"
                                onClick={resetForm}
                                className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 font-medium rounded-lg transition cursor-pointer"
                            >
                                Batal
                            </button>
                        )}
                    </div>
                </form>

                {/* Tabel Data Siswa */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 text-sm">
                                <tr>
                                    <th className="py-3 px-4 font-semibold">Kode</th>
                                    <th className="py-3 px-4 font-semibold">Nama Siswa</th>
                                    <th className="py-3 px-4 font-semibold">Jurusan</th>
                                    <th className="py-3 px-4 font-semibold">Tanggal Lahir</th>
                                    <th className="py-3 px-4 font-semibold">Alamat</th>
                                    <th className="py-3 px-4 font-semibold text-center">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200 text-sm text-slate-700">
                                {loading ? (
                                    <tr>
                                        <td colSpan="6" className="py-6 text-center text-slate-400">
                                            Memuat data...
                                        </td>
                                    </tr>
                                ) : siswaList.length === 0 ? (
                                    <tr>
                                        <td colSpan="6" className="py-6 text-center text-slate-400">
                                            Belum ada data siswa.
                                        </td>
                                    </tr>
                                ) : (
                                    siswaList.map((siswa) => (
                                        <tr key={siswa.kode_siswa} className="hover:bg-slate-50">
                                            <td className="py-3 px-4 font-medium text-slate-900">{siswa.kode_siswa}</td>
                                            <td className="py-3 px-4">{siswa.nama_siswa}</td>
                                            <td className="py-3 px-4">
                                                <span className="px-2.5 py-1 text-xs font-medium bg-blue-50 text-blue-700 rounded-full">
                                                    {siswa.jurusan_siswa}
                                                </span>
                                            </td>
                                            <td className="py-3 px-4">{siswa.tanggal_lahir}</td>
                                            <td className="py-3 px-4">{siswa.alamat_siswa || '-'}</td>
                                            <td className="py-3 px-4 text-center space-x-2">
                                                <button
                                                    onClick={() => handleEdit(siswa)}
                                                    className="px-3 py-1 bg-amber-500 hover:bg-amber-600 text-white rounded text-xs font-medium cursor-pointer"
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(siswa.kode_siswa)}
                                                    className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white rounded text-xs font-medium cursor-pointer"
                                                >
                                                    Hapus
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}