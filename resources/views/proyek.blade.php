<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <style>table{border-collapse:collapse;width: 100%;}th, td{border: 1px solid #000;padding:5px;font: size 12px;}</style>
    <title>Document</title>
</head>
<body>
    <h3>Laporan Proyek</h3>
    <p>Generated: {{$now}}</p>
    <table>
        <tr>
            <th>
                No
            </th>
            <th>
                Nama
            </th>
            <th>
                Klien
            </th>
            <th>
                Jenis
            </th>
            <th>
                Mulai
            </th>
            <th>
                Selesai
            </th>
            <th>
                Status
            </th>
        </tr>
        @foreach(items as $i=>$p)
        <tr>
            <td>
                {{$i+1}}
            </td>
            <td>
                {{$p->nama_Proyek}}
            </td>
            <td>
                {{$p->klien}}
            </td>
            <td>
                {{$p->jenis_proyek}}
            </td>
            <td>
                {{$p->tanggal_mulai}}
            </td>
            <td>
                {{$p->tanggal_selesai}}
            </td>
            <td>
                {{$p->status_proyek}}
            </td>
        </tr>
        @endforeach
    </table>
    
</body>
</html>