<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Readnote;

class ReadnoteController extends Controller
{
    public function store(Request $request)
    {
        Readnote::create([
            'text' => $request->text,
        ]);

        return response()->json(['message' => 'OK']);
    }
}
