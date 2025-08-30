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
        Schema::create('messages', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('from_id'); // Sender user ID
            $table->unsignedBigInteger('to_id'); // Recipient (user or group ID)
            $table->text('message');
            $table->boolean('seen')->default(false);
            $table->enum('message_type', ['text', 'file', 'image'])->default('text');
            $table->string('user_type'); // You might want to clarify what this field represents
            $table->enum('type', ['public', 'private']); // Whether message is public or private
            $table->unsignedBigInteger('reply_id')->nullable(); // ID of message being replied to
            $table->timestamps();
            
            $table->foreign('from_id')->references('id')->on('users');
            // Can't create foreign key for to_id as it could reference either users or groups
        });
    }

    public function down()
    {
        Schema::dropIfExists('messages');
    }
};
