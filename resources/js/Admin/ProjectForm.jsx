import React, { useState, useEffect } from "react";

export default function ProjectForm({ existing, onSaved }) {
  const [form, setForm] = useState({
    nama_proyek:"",klien:"",jenis_proyek:"",tanggal_mulai:"",tanggal_selesai:"",
    status_proyek:"draft",penanggung_jawab:"",gambar:null
  });

  useEffect(()=>{ if(existing) setForm(existing); },[existing]);
  const change=e=>{
    const{name,value,files}=e.target;
    setForm({...form,[name]:files?files[0]:value});
  };

  const submit=async e=>{
    e.preventDefault();
    const fd=new FormData();
    Object.entries(form).forEach(([k,v])=>v!==null&&fd.append(k,v));
    let url="/api/proyek",method="POST";
    if(existing){url+=`/${existing.id_proyek}`;fd.append("_method","PUT");}
    const res=await fetch(url,{method,body:fd,credentials:"include"});
    if(res.ok){alert("Disimpan!");onSaved();}
    else alert("Gagal simpan");
  };

  return(
    <form onSubmit={submit} encType="multipart/form-data" className="border p-4 bg-gray-50 rounded">
      <h3 className="font-semibold mb-2">{existing?"Edit Proyek":"Tambah Proyek"}</h3>
      <div className="grid md:grid-cols-2 gap-2">
        <input name="nama_proyek" value={form.nama_proyek} onChange={change} placeholder="Nama Proyek" className="border px-2 py-1 rounded" required/>
        <input name="klien" value={form.klien||""} onChange={change} placeholder="Klien" className="border px-2 py-1 rounded"/>
        <input name="jenis_proyek" value={form.jenis_proyek||""} onChange={change} placeholder="Jenis Proyek" className="border px-2 py-1 rounded"/>
        <input type="date" name="tanggal_mulai" value={form.tanggal_mulai||""} onChange={change} className="border px-2 py-1 rounded"/>
        <input type="date" name="tanggal_selesai" value={form.tanggal_selesai||""} onChange={change} className="border px-2 py-1 rounded"/>
        <select name="status_proyek" value={form.status_proyek} onChange={change} className="border px-2 py-1 rounded">
          <option>draft</option><option>berlangsung</option><option>selesai</option><option>ditunda</option><option>batal</option>
        </select>
        <input name="penanggung_jawab" value={form.penanggung_jawab||""} onChange={change} placeholder="Penanggung Jawab" className="border px-2 py-1 rounded"/>
        <input type="file" name="gambar" onChange={change} className="border px-2 py-1 rounded"/>
      </div>
      <button className="mt-2 bg-blue-600 text-white px-3 py-1 rounded">{existing?"Update":"Simpan"}</button>
    </form>
  );
}
