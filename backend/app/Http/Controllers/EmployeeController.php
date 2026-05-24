<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Employee;

class EmployeeController extends Controller
{
   public function index()
    {
        return Employee::all();
    }




    public function store(Request $request)
    {
        $request->validate([
            'emp_no' => 'required',
            'name' => 'required',
            'furigana' => 'required',
            'office' => 'required',
            'department' => 'required',
            'position' => 'required',
            'status' => 'required',
        ]);

        Employee::create($request->all());

        return response()->json(['message' => '登録完了'], 200);
    }
}

