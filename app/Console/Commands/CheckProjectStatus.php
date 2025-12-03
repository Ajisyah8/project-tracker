<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use App\Models\Proyek;
use Carbon\Carbon;

class CheckProjectStatus extends Command
{


    protected $signature = 'project:check-project-status';
    protected $description = 'Update status otomatis jika tanggal_selesai <= hari ini';


    public function handle()
    {
        $today = Carbon::today();
        $count = Proyek::where('status_proyek', "<>", "selesai")
             ->whereDate('tanggal_selesai','<=',$today)
             ->update(['status_proyek'=>'selesai']);
    }
}