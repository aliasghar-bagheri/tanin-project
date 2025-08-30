import { IUser } from '@/shared/types';

interface IPurchaseData {
  id: number;
  assigned_user_id: number;
  assigned_user_name: string;
  description: string | null;
  file_links?: string[];
  file_urls?: string[];
  inquiry_id: number;
  is_complete: 'true' | 'false';
  name: string;
  step: number;
  user: IUser;
  created_at: string;
  updated_at: string;
}

interface IUpdatePurchaseProcess {
  id: number;
  inquiry_id: number;
  name: string;
  is_complete: 'true' | 'false';
  file_urls?: string[] | null | File;
  description: string | null;
  step: number;
}

interface IStepData {
  id: number;
  name: string;
  description: string | null;
  is_complete: 'true' | 'false';
  file_urls?: string[];
  file_links?: string[];
  step: number;
  inquiry_id: number;
  updated_at: string;
  user: Pick<IUser, 'name' | 'roles'>;
}

interface IStepGroup {
  step: number;
  data: IStepData[];
}

type StepItemAction =
  | { type: 'INITIAL_ITEMS'; items: IStepData[] }
  | { type: 'TOGGLE_CHECKBOX'; itemId: number; is_complete: 'true' | 'false' }
  | { type: 'TOGGLE_EDITING'; itemId: number; isEditing: boolean }
  | {
      type: 'UPDATE_TEMP_DESCRIPTION';
      itemId: number;
      tempDescription: string | null;
    }
  | {
      type: 'CANCEL_EDITING';
      itemId: number;
      originalDescription: string | null;
    };

interface IStepItemState {
  id: number;
  isEditingDescription: boolean;
  tempDescription: string | null;
  is_complete: 'true' | 'false';
}

export {
  type IPurchaseData,
  type IUpdatePurchaseProcess,
  type IStepData,
  type IStepGroup,
  type StepItemAction,
  type IStepItemState,
};
