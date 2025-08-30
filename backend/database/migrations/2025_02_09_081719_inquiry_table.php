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
       Schema::create('inquiry', function (Blueprint $table) {
    $table->id();
    $table->string('number');
    $table->unsignedBigInteger('company_id');
    $table->unsignedBigInteger('category_id'); // ✅ Added
    $table->foreign('company_id')->references('id')->on('companies');
    $table->foreign('category_id')->references('id')->on('inquiry_categories');
    $table->text('description')->nullable();
    $table->string('expire_date_time');
    $table->enum('status', ['under_review', 'rejected', 'confirmed', 'purchased'])->default("under_review");
    $table->string('create_date', 11);
    $table->timestamp('created_at')->useCurrent();
    $table->timestamp('updated_at')->useCurrent()->useCurrentOnUpdate();
});
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('inquiry');
    }
};