import React, { useEffect, useState } from "react";
import ProjectForm from "./ProjectForm";

export default function ProjectList() {
  const [projects, setProjects] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [editing, setEditing] = useState(null);

  const load = async () => {
    try {
      const params = new URLSearchParams();
      if (search) params.append("search", search);
      if (status) params.append("status", status);

      const res = await fetch(`http://localhost:8000/api/proyek?${params}`, {
        credentials: "include",
        headers: { Accept: "application/json" },
      });

      if (!res.ok) {
        const text = await res.text();
        console.error("❌ Response error:", text);
        throw new Error(`HTTP ${res.status}`);
      }

      const data = await res.json();
      console.log("📦 Response data:", data);

      if (Array.isArray(data)) {
        setProjects(data);
      } else if (data.data && Array.isArray(data.data)) {
        setProjects(data.data);
      } else {
        console.warn("⚠️ Unexpected data:", data);
        setProjects([]);
      }
    } catch (err) {
      console.error("❌ Gagal memuat proyek:", err);
      setProjects([]);
    }
  };

  useEffect(() => { load(); }, []);

  const del = async (id) => {
    if (!confirm("Yakin hapus proyek ini?")) return;
    await fetch(`http://localhost:8000/api/proyek/${id}`, {
      method: "DELETE",
      credentials: "include",
      headers: { Accept: "application/json" },
    });
    load();
  };

  const pdf = () => window.open(`http://localhost:8000/api/laporan/proyek?status=${status}`, "_blank");

  return (
    <div className="bg-white p-6 rounded shadow">
      <div className="flex flex-wrap gap-2 mb-4">
        <input placeholder="Cari..." value={search} onChange={e=>setSearch(e.target.value)} className="border px-2 py-1 rounded"/>
        <select value={status} onChange={e=>setStatus(e.target.value)} className="border px-2 py-1 rounded">
          <option value="">Semua</option>
          <option>draft</option>
          <option>berlangsung</option>
          <option>selesai</option>
          <option>ditunda</option>
          <option>batal</option>
        </select>
        <button onClick={load} className="bg-blue-600 text-white px-3 py-1 rounded">Filter</button>
        <button onClick={pdf} className="bg-green-600 text-white px-3 py-1 rounded">PDF</button>
      </div>

      <ProjectForm existing={editing} onSaved={() => { setEditing(null); load(); }} />

      <table className="w-full border-collapse text-sm mt-4">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2">Nama</th>
            <th className="border p-2">Klien</th>
            <th className="border p-2">Jenis</th>
            <th className="border p-2">Mulai</th>
            <th className="border p-2">Selesai</th>
            <th className="border p-2">Durasi</th>
            <th className="border p-2">Status</th>
            <th className="border p-2">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {projects.map((p) => (
            <tr key={p.id_proyek}>
              <td className="border p-2">{p.nama_proyek}</td>
              <td className="border p-2">{p.klien}</td>
              <td className="border p-2">{p.jenis_proyek}</td>
              <td className="border p-2">{p.tanggal_mulai}</td>
              <td className="border p-2">{p.tanggal_selesai}</td>
              <td className="border p-2 text-center">{p.durasi_hari ?? "-"}</td>
              <td className="border p-2 text-center">{p.status_proyek}</td>
              <td className="border p-2 text-center">
                <button onClick={() => setEditing(p)} className="bg-yellow-400 px-2 py-1 rounded mr-2 text-white">Edit</button>
                <button onClick={() => del(p.id_proyek)} className="bg-red-500 px-2 py-1 rounded text-white">Hapus</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
