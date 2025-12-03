<?php

namespace App\Console;

use Illuminate\Console\Scheduling\Schedule;
use Illuminate\Foundation\Console\Kernel as ConsoleKernel;

class Kernel extends ConsoleKernel
{
    //Daftar perintah artisan untuk diregistrasi

    protected $commands = [
        //
    ];

    protected function schedule(Schedule $schedule)
    {
        $schedule->command('projects:check-status')->daily();

    }

    protected function commands()
    {
        $this->load(__DIR__ .'/Commands');
        require base_path('routes/console.php');
    }
}