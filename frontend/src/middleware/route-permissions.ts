import { UserRoles } from '@/shared/types';

// Define which roles can access which routes
export const ROUTE_PERMISSIONS: Record<string, UserRoles[]> = {
  '/': [
    'general_manager',
    'accounting_expert',
    'accounting_manager',
    'business_expert',
    'business_manager',
    'inquiry_expert',
  ],
  '/companies': ['general_manager', 'business_manager', 'accounting_manager', 'inquiry_expert'],
  '/tender': [
    'general_manager',
    'accounting_manager',
    'business_manager',
    'inquiry_expert',
    'business_expert',
    'accounting_expert',
  ],
  '/users': ['general_manager', 'business_manager', 'accounting_manager'],
  '/notifications': [
    'general_manager',
    'accounting_expert',
    'accounting_manager',
    'business_expert',
    'business_manager',
    'inquiry_expert',
  ],
  '/profile': [
    'general_manager',
    'accounting_expert',
    'accounting_manager',
    'business_expert',
    'business_manager',
    'inquiry_expert',
  ],
  '/chat': [
    'general_manager',
    'accounting_expert',
    'accounting_manager',
    'business_expert',
    'business_manager',
    'inquiry_expert',
  ],
  '/system-logs': ['general_manager', 'business_manager', 'accounting_manager'],
};
