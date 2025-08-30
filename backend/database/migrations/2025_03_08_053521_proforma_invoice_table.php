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
        Schema::create('proforma_invoice', function (Blueprint $table) {
    $table->id();
    $table->unsignedBigInteger('inquiry_id');
    $table->foreign('inquiry_id')->references('id')->on('inquiry');
    $table->unsignedBigInteger('commodity_code')->nullable();
    $table->string('code')->nullable();
    $table->string('count')->nullable();
    $table->string('unit')->nullable();
    $table->unsignedBigInteger('amount')->nullable();
    $table->unsignedBigInteger('total_amount')->nullable();
    $table->unsignedBigInteger('discount_amount')->nullable();
    $table->unsignedBigInteger('after_discount_amount')->nullable();
    $table->unsignedBigInteger('tax')->nullable();
    $table->foreign('tax')->references('id')->on('tax')->default(1);
    $table->unsignedBigInteger('final_amount')->nullable();
    $table->timestamp('created_at')->useCurrent();
    $table->timestamp('updated_at')->useCurrent();
    //$table->timestamps(); // only this
});
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('proforma_invoice');
    }
};
