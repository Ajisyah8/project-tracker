<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Proyek;

class ProyekController extends Controller
{
    public function index(Request $request)
    {
        // Tambahkan filter opsional
        $query = Proyek::query();

        if ($request->has('search')) {
            $query->where('nama_proyek', 'like', '%' . $request->search . '%');
        }

        if ($request->has('status')) {
            $query->where('status_proyek', $request->status);
        }

        return response()->json($query->orderBy('id_proyek', 'desc')->get());
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'nama_proyek' => 'required|string',
            'klien' => 'nullable|string',
            'jenis_proyek' => 'nullable|string',
            'tanggal_mulai' => 'nullable|date',
            'tanggal_selesai' => 'nullable|date',
            'status_proyek' => 'nullable|string',
            'penanggung_jawab' => 'nullable|string',
        ]);

        $proyek = Proyek::create($data);

        return response()->json($proyek, 201);
    }

    public function destroy($id)
    {
        $proyek = Proyek::findOrFail($id);
        $proyek->delete();

        return response()->json(['message' => 'deleted']);
    }
}
