<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Carbon\Carbon;

class Proyek extends Model
{
    protected $table = 'proyek';
    protected $primarykey = 'id_proyek';
    protected $fillable = [
        'nama_proyek', 'gambar', 'klien', 'jenis_proyek', 'tanggal_mulai', 'tanggal_selesai', 'status_proyek', 'penanggung_jawab'
    ];
    protected $appends = ['durasi_hari'];

    public function getDurasiHariAttribute(){
        if ($this->tanggal_mulai && $this->tanggal_selesai){
            return Carbon::parse($this->tanggal_mulai)->diffInDays(Carbon::parse($this->tanggal_selesai));
        }
        return null;
    }
}
