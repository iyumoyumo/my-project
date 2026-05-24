<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ReadnoteController;
use App\Http\Controllers\EmployeeController;

Route::get('/employees', [EmployeeController::class, 'index']);
Route::post('/readnote', [ReadnoteController::class, 'store']);
Route::post('/employees', [EmployeeController::class, 'store']);
