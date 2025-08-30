'use client';

import type React from 'react';

import { useState, useRef } from 'react';
import { Button } from '@/shared/components/ui/button';
import { Textarea } from '@/shared/components/ui/textarea';
import { PaperclipIcon, Send, Smile, XIcon } from 'lucide-react';

import { Popover, PopoverContent, PopoverTrigger } from '@/shared/components/ui/popover';
import { cn } from '@/shared/lib/utils';
import dynamic from 'next/dynamic';

const CustomEmojiPicker = dynamic(() => import('@/shared/components/ui/custom-emoji-picker'), {
  ssr: false,
});
interface IMessageInputProps {
  onSendMessage: (text: string, files: File | null) => void;
  initialText?: string;
  placeholder?: string;
  isMobile?: boolean;
  disabled?: boolean;
}

export function MessageInput({
  onSendMessage,
  initialText = '',
  placeholder = 'پیامی بنویسید',
  isMobile = false,
  disabled = false,
}: IMessageInputProps) {
  const [text, setText] = useState(initialText);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [cursorPosition, setCursorPosition] = useState<number | null>(null);

  const handleSend = () => {
    if ((text.trim() || file) && !disabled) {
      onSendMessage(text.trim(), file ? file : null);
      setText('');
      setFile(null);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey && !disabled) {
      e.preventDefault();
      handleSend();
    }
  };

  // Track cursor position when textarea is focused or selection changes
  const handleTextareaSelect = () => {
    if (textareaRef.current) {
      setCursorPosition(textareaRef.current.selectionStart);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.length) {
      setFile(e.target.files[0]);
    }
  };

  const handleEmojiSelect = (emoji: string) => {
    if (textareaRef.current) {
      const start = cursorPosition !== null ? cursorPosition : text.length;
      const end = textareaRef.current.selectionEnd || start;
      const beforeText = text.substring(0, start);
      const afterText = text.substring(end);

      const newText = beforeText + emoji + afterText;
      setText(newText);

      //     // Calculate new cursor position after the inserted emoji
      const newPosition = start + emoji.length;

      //     // Set the new text and update cursor position after state update
      setTimeout(() => {
        if (textareaRef.current) {
          textareaRef.current.focus();
          textareaRef.current.setSelectionRange(newPosition, newPosition);
          setCursorPosition(newPosition);
        }
      }, 0);
    }
  };

  return (
    <div className="flex flex-col space-y-2">
      {file && (
        <div className="flex flex-wrap gap-2 p-2 bg-accent/50 rounded-md">
          <div className="flex items-center bg-background rounded-md p-1.5 text-xs">
            <span className="truncate max-w-[150px]">{file.name}</span>
            <Button
              variant="ghost"
              size="icon"
              className="h-5 w-5 mr-1"
              onClick={() => setFile(null)}
              disabled={disabled}>
              <XIcon className="h-3 w-3" />
            </Button>
          </div>
        </div>
      )}
      <div className="flex items-end gap-x-3">
        <div className="flex-1 relative">
          <Textarea
            ref={textareaRef}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onSelect={handleTextareaSelect}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            className={cn('min-h-[60px] md:min-h-[80px] resize-none pl-10', {
              'text-base': isMobile,
            })}
            disabled={disabled}
          />
          <div className="absolute bottom-2 left-2 flex space-x-1">
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 rounded-full"
                  disabled={disabled}>
                  <Smile className="h-5 w-5 text-muted-foreground" />
                </Button>
              </PopoverTrigger>
              <PopoverContent side="top" align="start" className="w-auto p-0 border-none">
                <CustomEmojiPicker onChange={handleEmojiSelect} />
                {/* <Picker
                  data={data}
                  onEmojiSelect={handleEmojiSelect}
                  theme="light"
                  set="native"
                  previewPosition="none"
                  skinTonePosition="none"
                  emojiSize={isMobile ? 24 : 20}
                /> */}
              </PopoverContent>
            </Popover>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 rounded-full"
              onClick={() => fileInputRef.current?.click()}
              disabled={disabled}>
              <PaperclipIcon className="h-5 w-5 text-muted-foreground" />
              <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                multiple={false}
                onChange={handleFileChange}
                disabled={disabled}
              />
            </Button>
          </div>
        </div>
        <Button
          onClick={handleSend}
          size="icon"
          className="rounded-full"
          disabled={disabled || (!text.trim() && !file)}>
          <Send className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
