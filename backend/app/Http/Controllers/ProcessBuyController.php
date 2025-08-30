<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Http\Requests\CraeteProcessBuyRequest;
use App\Models\ProcessBuy;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Auth;

class ProcessBuyController extends Controller
{

    public function index(Request $request)
    {
        $processBuys = ProcessBuy::with('user')->where('inquiry_id', $request->inquiry_id)->get();

        return response()->json([
            'message' => 'Process buys fetched successfully',
            'data' => $processBuys
        ], 200);
    }

    public function store(CraeteProcessBuyRequest $request)
    {
        try {
            $user = Auth::user();
            if (!$user) {
                return response()->json([
                    'message' => 'Unauthorized'
                ], 401);
            }

            $validatedData = $request->validated();
            $validatedData['assigned_user_id'] = $user->id;

            // Handle multiple file uploads if present
            $filePaths = [];
            if ($request->hasFile('files')) {
                $files = $request->file('files');
                foreach ($files as $file) {
                    $fileName = time() . '_' . uniqid() . '_' . $file->getClientOriginalName();
                    // Save directly to public/files/process_buy/
                    $file->move(public_path('files/process_buy'), $fileName);
                    $filePaths[] = 'files/process_buy/' . $fileName;
                }
                $validatedData['file_urls'] = $filePaths;
            }

            // Remove the 'files' key as it's not a database field
            unset($validatedData['files']);

            $processBuy = ProcessBuy::create($validatedData);

            // Load the user relationship
            $processBuy->load('user');

            return response()->json([
                'message' => 'Process buy created successfully',
                'data' => $processBuy
            ], 201);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Error creating process buy',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    public function updateProcessBuy(Request $request, $id)
    {
        $processBuy = ProcessBuy::find($id);
        if (!$processBuy) {
            return response()->json(['message' => 'Process buy not found'], 404);
        }

        $updateData = $request->except('files');

        // Handle multiple file uploads
        if ($request->hasFile('files')) {
            $existingFiles = $processBuy->file_urls ?? [];

            $files = $request->file("files");

            foreach ($files as $file) {
                $fileName = time() . '_' . uniqid() . '_' .  $file->getClientOriginalName();
                $file->move(public_path('files/process_buy'), $fileName);
                array_unshift($existingFiles, 'files/process_buy/' . $fileName);
            }

            $updateData['file_urls'] = $existingFiles;
        }

        // Assign current user
        $updateData['assigned_user_id'] = Auth::id();

        // Update model
        $processBuy->update($updateData);

        // Refresh the model to get the latest data from database
        $processBuy->refresh();

        // Load the user relationship
        $processBuy->load('user');

        return response()->json([
            'message' => 'Process buy updated successfully',
            'data' => $processBuy
        ]);
    }



    public function show($id)
    {
        $processBuy = ProcessBuy::with('user')->find($id);

        if (!$processBuy) {
            return response()->json([
                'message' => 'Process buy not found'
            ], 404);
        }

        return response()->json([
            'message' => 'Process buy fetched successfully',
            'data' => $processBuy
        ], 200);
    }

    /**
     * Delete a specific file from ProcessBuy
     */
    public function deleteFile(Request $request, $id, $filename)
    {
        try {
            $processBuy = ProcessBuy::find($id);
            if (!$processBuy) {
                return response()->json(['message' => 'Process buy not found'], 404);
            }

            // Check if file exists in the file_urls array
            $fileUrls = $processBuy->file_urls ?? [];
            $fileToDelete = 'files/process_buy/' . $filename;

            if (!in_array($fileToDelete, $fileUrls)) {
                return response()->json(['message' => 'File not found in record'], 404);
            }

            // Delete file from filesystem
            $filePath = public_path($fileToDelete);
            if (file_exists($filePath)) {
                unlink($filePath);
            }

            // Remove file from file_urls array
            $updatedFileUrls = array_values(array_filter($fileUrls, function ($url) use ($fileToDelete) {
                return $url !== $fileToDelete;
            }));

            // Update the database
            $processBuy->update(['file_urls' => $updatedFileUrls]);
            $processBuy->refresh();
            $processBuy->load('user');

            return response()->json([
                'message' => 'File deleted successfully',
                'data' => $processBuy
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Error deleting file',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Download a specific file from ProcessBuy
     */
    public function downloadFile(Request $request, $id, $filename)
    {
        try {
            $processBuy = ProcessBuy::find($id);
            if (!$processBuy) {
                return response()->json(['message' => 'Process buy not found'], 404);
            }

            // Check if file exists in the file_urls array
            $fileUrls = $processBuy->file_urls ?? [];
            $fileToDownload = 'files/process_buy/' . $filename;

            if (!in_array($fileToDownload, $fileUrls)) {
                return response()->json(['message' => 'File not found in record'], 404);
            }

            // Check if file exists on filesystem
            $filePath = public_path($fileToDownload);
            if (!file_exists($filePath)) {
                return response()->json(['message' => 'File not found on server'], 404);
            }

            // Get original filename without timestamp and unique ID
            $originalName = preg_replace('/^\d+_[a-f0-9]+_/', '', $filename);

            // Return file download response
            return response()->download($filePath, $originalName);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Error downloading file',
                'error' => $e->getMessage()
            ], 500);
        }
    }
}
