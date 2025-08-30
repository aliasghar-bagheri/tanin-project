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
        Schema::create('answers', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('user_id');
            $table->foreign('user_id')->references('id')->on('users');
            $table->unsignedBigInteger('commodity_id');
            $table->foreign('commodity_id')->references('id')->on('commodity');
            $table->string('offer_name_persian');
            $table->string('offer_name_english');
            $table->string('currency_unit');
            $table->string('offer_brand');
            $table->string('builder_contry');
            $table->integer('count');
            $table->string('builder_price');
            $table->string('duration_receipt');
            $table->string('commodity_code');
            $table->string('purchase_country');
            $table->string('match');
            $table->string('company_order');
            $table->string('attached');
            $table->text('description');
            $table->boolean('approved')->default(false);
            $table->timestamp('created_at')->useCurrent();
            $table->timestamp('updated_at')->useCurrent()->useCurrentOnUpdate();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('answers');
    }
};
