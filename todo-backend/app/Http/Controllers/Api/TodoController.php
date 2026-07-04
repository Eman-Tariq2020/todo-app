<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Todo;
use Illuminate\Http\Request;

class TodoController extends Controller
{
    public function index()
    {
        return Todo::latest()->get();
    }

    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required'
        ]);

        return Todo::create([
            'title' => $request->title
        ]);
    }

    public function update(Request $request, $id)
    {
        $todo = Todo::findOrFail($id);

        $todo->update([
            'title' => $request->title,
            'completed' => $request->completed
        ]);

        return $todo;
    }

    public function destroy($id)
    {
        Todo::findOrFail($id)->delete();

        return response()->json([
            'message' => 'Deleted'
        ]);
    }
}