import { UserRoles } from '@/shared/types';
import {
  Building2Icon,
  FilePenLineIcon,
  LogsIcon,
  MessageCircleMoreIcon,
  Rows2Icon,
  ScrollText,
  UsersRoundIcon,
} from 'lucide-react';
import { ComponentType } from 'react';

export interface NavLink {
  href: string;
  icon: ComponentType;
  label: string;
  allowedRoles: UserRoles[];
  items?: Omit<NavLink, 'items'>[];
}

export const SIDEBAR_LINKS: NavLink[] = [
  {
    href: '/',
    icon: Rows2Icon,
    label: 'داشبورد',
    allowedRoles: [
      'general_manager',
      'accounting_expert',
      'accounting_manager',
      'business_expert',
      'business_manager',
      'inquiry_expert',
    ],
  },
  {
    href: '/users',
    icon: UsersRoundIcon,
    label: 'لیست کاربران',
    allowedRoles: ['general_manager', 'business_manager', 'accounting_manager'],
  },
  {
    href: '/companies',
    icon: Building2Icon,
    label: 'شرکت ها',
    allowedRoles: ['general_manager', 'business_manager', 'inquiry_expert', 'accounting_manager'],
  },
  {
    href: '/inquiries',
    icon: FilePenLineIcon,
    label: 'استعلام ها',
    allowedRoles: [
      'general_manager',
      'business_manager',
      'accounting_expert',
      'accounting_manager',
      'inquiry_expert',
      'business_expert',
    ],
  },
  {
    href: '/chat',
    icon: MessageCircleMoreIcon,
    label: 'پیام ها',
    allowedRoles: [
      'general_manager',
      'accounting_manager',
      'accounting_expert',
      'inquiry_expert',
      'business_expert',
      'business_manager',
    ],
  },
  {
    href: '/system-logs',
    icon: LogsIcon,
    label: 'لاگ های کل سیستم',
    allowedRoles: ['general_manager', 'business_manager', 'accounting_manager'],
  },
  {
    href: '/system-reports',
    icon: ScrollText,
    label: 'گزارشات سیستم',
    allowedRoles: ['general_manager', 'business_manager', 'accounting_manager'],
  },
];
