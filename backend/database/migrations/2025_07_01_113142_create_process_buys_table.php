<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('process_buys', function (Blueprint $table) {
            $table->id();
            
            // Foreign key to inquiry
            $table->unsignedBigInteger('inquiry_id');
            $table->foreign('inquiry_id')->references('id')->on('inquiry')->onDelete('CASCADE');
            
            // Process item details
            $table->string('name'); 
            $table->text('description')->nullable(); 
            $table->enum('is_complete',['true','false'])->default('false');
            $table->integer('step'); 
            $table->json('file_urls')->nullable();
            
            $table->unsignedBigInteger('assigned_user_id')->nullable(); // User assigned to this process item
            $table->foreign('assigned_user_id')->references('id')->on('users')->onDelete('SET NULL');
            
            // Timestamps
            $table->timestamps();
            

        });
    }

    public function down(): void
    {
        Schema::dropIfExists('process_buys');
    }
};
