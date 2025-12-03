<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Proyek;
use PDF;
use Illuminate\Http\Request;

class ReportController extends Controller
{
    public function proyekpdf(Request $r){
        $data = Proyek::when($r->status, function($q,$r){ $q-where('status_proyek',$s); })-> get();
        $pdf = PDF::loadView('reports.proyek', ['items'=>$data,'now'=>now()]);
        return $pdf->download('laporan_proyek.pdf');
    }
}
