'use client';

import dynamic from 'next/dynamic';
import { useCallback, useMemo } from 'react';
import { Categories, EmojiClickData, PickerProps } from 'emoji-picker-react';

const EmojiPicker = dynamic(() => import('emoji-picker-react'), {
  ssr: false,
});

interface ICustomEmojiPickerProps extends PickerProps {
  onChange: (emoji: string) => void;
}

export default function CustomEmojiPicker({ onChange, ...props }: ICustomEmojiPickerProps) {
  const configuringCategoryLables = useMemo(
    () => [
      { category: Categories.SUGGESTED, name: 'اخیراً استفاده‌شده' },
      { category: Categories.SMILEYS_PEOPLE, name: 'چهره‌ها و افراد' },
      { category: Categories.ANIMALS_NATURE, name: 'حیوانات و طبیعت' },
      { category: Categories.FOOD_DRINK, name: 'غذا و نوشیدنی' },
      { category: Categories.TRAVEL_PLACES, name: 'سفر و مکان‌ها' },
      { category: Categories.ACTIVITIES, name: 'فعالیت‌ها' },
      { category: Categories.OBJECTS, name: 'اشیاء' },
      { category: Categories.SYMBOLS, name: 'نمادها' },
      { category: Categories.FLAGS, name: 'پرچم‌ها' },
    ],
    []
  );

  const onSelectEmoji = useCallback(
    (emojiData: EmojiClickData) => onChange(emojiData.emoji),
    [onChange]
  );

  return (
    <EmojiPicker
      {...props}
      onEmojiClick={onSelectEmoji}
      searchPlaceholder="جستجو"
      categories={configuringCategoryLables}
      lazyLoadEmojis
      autoFocusSearch
    />
  );
}
