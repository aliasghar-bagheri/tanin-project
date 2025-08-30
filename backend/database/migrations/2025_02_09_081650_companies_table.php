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
        Schema::create('companies', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('register_code',10)->nullable();
            $table->string('economic_code',12)->unique();
            $table->string('national_code',11)->nullable();
            $table->string('postal_code',10)->nullable();
            $table->string('phone',11);
            $table->string('state');
            $table->string('city');
            $table->text('address');
            $table->enum('type', ['customer', 'supplier'])->nullable();
            $table->string('image')->nullable();
            $table->text('description')->nullable();
            $table->timestamp('created_at')->useCurrent();
            $table->timestamp('updated_at')->useCurrent()->useCurrentOnUpdate();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('companies');
    }
};