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
        Schema::create('accounting', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('commodity_id');
            $table->foreign('commodity_id')->references('id')->on('commodity');
            $table->unsignedBigInteger('inquiry_id');
            $table->foreign('inquiry_id')->references('id')->on('inquiry');
            $table->unsignedBigInteger('amount');
            $table->unsignedBigInteger('doller_price');
            $table->unsignedBigInteger('percent');
            $table->unsignedBigInteger('price_transmission');
            $table->unsignedBigInteger('company_price_transmission');
            $table->string("tax_percent");
            $table->bigInteger('sana_price')->nullable();
            $table->unsignedBigInteger('final_price');
            $table->text('description')->nullable();
            $table->timestamp('created_at')->useCurrent();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('accounting');
    }
};