<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\ProyekController;
use App\Http\Controllers\Api\ReportController;

Route::apiResource('proyek', ProyekController::class);
Route::get('laporan/proyek', [ReportController::class, 'proyekPdf']);