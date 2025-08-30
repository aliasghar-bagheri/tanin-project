
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('inquiry_file', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('inquiry_id');
            // $table->foreign('commodity_id')->references('id')->on('commodity')->cascadeOnDelete();
            $table->text('path');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('inquiry_file');
    }
};
