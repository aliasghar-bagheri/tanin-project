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
        Schema::create('commodity', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('inquiry_id');
            $table->foreign('inquiry_id')->references('id')->on('inquiry');
            $table->string('persian_name');
            $table->string('english_name');
            $table->string('brand');
            $table->string('tecnical_code');
            $table->string('type');
            $table->bigInteger('count')->nullable();
            $table->string('accept_technical');
            $table->string('technical_description')->nullable();
            $table->string('description')->nullable();
            $table->date('created_at');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('commodity');
    }
};