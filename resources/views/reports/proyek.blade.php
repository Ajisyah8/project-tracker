<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Laporan Proyek</title>
    <style>
        body { font-family: Arial, sans-serif; font-size: 12px; }
        table { width: 100%; border-collapse: collapse; margin-top: 20px; }
        th, td { border: 1px solid #333; padding: 4px 8px; text-align: left; }
        th { background: #eee; }
    </style>
</head>
<body>
    <h2>Laporan Proyek</h2>
    <p>Tanggal: {{ $now }}</p>
    <table>
        <thead>
            <tr>
                <th>Nama</th>
                <th>Klien</th>
                <th>Jenis</th>
                <th>Mulai</th>
                <th>Selesai</th>
                <th>Status</th>
            </tr>
        </thead>
        <tbody>
            @foreach($items as $p)
            <tr>
                <td>{{ $p->nama_proyek }}</td>
                <td>{{ $p->klien }}</td>
                <td>{{ $p->jenis_proyek }}</td>
                <td>{{ $p->tanggal_mulai }}</td>
                <td>{{ $p->tanggal_selesai }}</td>
                <td>{{ $p->status_proyek }}</td>
            </tr>
            @endforeach
        </tbody>
    </table>
</body>
</html>
