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
        Schema::create('attached_file', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('answer_id');
            // $table->foreign('answer_id')->references('id')->on('answers');
            $table->unsignedBigInteger('information_commodity_id');
            // $table->foreign('information_commodity_id')->references('id')->on('commodity');
            $table->unsignedBigInteger('online_chat_id');
            // $table->foreign('online_chat_id')->references('id')->on('online_chat');
            $table->unsignedBigInteger('proforma_invoice_id');
            // $table->foreign('proforma_invoice_id')->references('id')->on('proforma_invoice');
            $table->text('path');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('attached_answers');
    }
};