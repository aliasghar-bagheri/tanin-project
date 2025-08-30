'use client';

import { QUERY_KEYS } from '@/shared/lib/tanstack-query/QueryKeys';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  createPurchaseProcessApi,
  deleteFilePurchaseProcess,
  getPurchaseProcess,
  updatePurchaseProcess,
} from '../services/purchase-process.service';
import { useCallback, useEffect, useMemo, useReducer, useState } from 'react';
import { toast } from 'sonner';
import { handleError } from '@/shared/lib/utils';
import { IStepData, IStepItemState, StepItemAction } from '../types/purchase-process.schema';
import { groupPurchaseProcessByStep } from '../utils';

export function usePurchaseProcessSteps(inquiryId: string) {
  const {
    data: groupSteps = [],
    isPending,
    error,
  } = useQuery({
    queryKey: [QUERY_KEYS.GET_PURCHASE_PROCESS, inquiryId],
    queryFn: async ({ queryKey }) => await getPurchaseProcess(queryKey[1]),
    select: (data) => groupPurchaseProcessByStep(data),
  });

  const [currentStep, setCurrentStep] = useState(groupSteps?.[0]?.step || 1);

  const currentStepData = groupSteps?.find((group) => group.step === currentStep)?.data || [];

  const nextStep = () => {
    if (currentStep < groupSteps.length - 1) {
      setCurrentStep(groupSteps[currentStep + 1].step);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(groupSteps[currentStep - 1].step);
    }
  };

  const goToStep = (step: number) => {
    setCurrentStep(step);
  };

  return {
    groupSteps,
    isPending,
    error,
    currentStep,
    currentStepData,
    nextStep,
    prevStep,
    goToStep,
  };
}

export function useStepUpdate() {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending } = useMutation({
    mutationFn: updatePurchaseProcess,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.GET_PURCHASE_PROCESS],
      });
    },
  });

  return { mutateAsync, isPending };
}

export function useDeleteFile() {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending } = useMutation({
    mutationFn: deleteFilePurchaseProcess,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.GET_PURCHASE_PROCESS],
      });
    },
  });

  return { mutateAsync, isPending };
}

export function useCreatePurchaseProcess() {
  const queryClient = useQueryClient();
  const { mutateAsync, isPending } = useMutation({
    mutationFn: createPurchaseProcessApi,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.GET_PURCHASE_PROCESS],
      });
    },
  });

  return { mutateAsync, isPending };
}

const stepItemReducer = (state: IStepItemState[], action: StepItemAction) => {
  switch (action.type) {
    case 'INITIAL_ITEMS':
      return action.items.map((item) => {
        const existingState = state.find((stateItem) => stateItem.id === item.id);
        return {
          id: item.id,
          isEditingDescription: existingState?.isEditingDescription || false,
          tempDescription: existingState?.tempDescription || item.description,
          is_complete: existingState?.is_complete || item.is_complete,
        };
      });
    case 'TOGGLE_CHECKBOX':
      return state.map((item) =>
        item.id === action.itemId
          ? {
              ...item,
              is_complete: action.is_complete,
              isEditingDescription: action.is_complete === 'true',
            }
          : item
      );
    case 'TOGGLE_EDITING':
      return state.map((item) =>
        item.id === action.itemId ? { ...item, isEditingDescription: action.isEditing } : item
      );
    case 'UPDATE_TEMP_DESCRIPTION':
      return state.map((item) =>
        item.id === action.itemId ? { ...item, tempDescription: action.tempDescription } : item
      );
    case 'CANCEL_EDITING':
      return state.map((item) =>
        item.id === action.itemId
          ? {
              ...item,
              isEditingDescription: false,
              tempDescription: action.originalDescription,
            }
          : item
      );
    default:
      return state;
  }
};

export function useStepItemManger(items: IStepData[]) {
  const initialItemStep = useMemo(
    () =>
      items.map((item) => ({
        id: item.id,
        isEditingDescription: false,
        tempDescription: item.description,
        is_complete: item.is_complete,
      })),
    []
  );

  const [state, dispatch] = useReducer(stepItemReducer, initialItemStep);

  useEffect(() => {
    dispatch({ type: 'INITIAL_ITEMS', items });
  }, [items]);

  const { mutateAsync: updateStepItem, isPending: isUpdating } = useStepUpdate();
  const { mutateAsync: deleteFile, isPending: isDeleting } = useDeleteFile();

  const toggleCheckbox = useCallback(async (itemId: number, is_complete: 'true' | 'false') => {
    dispatch({ type: 'TOGGLE_CHECKBOX', itemId, is_complete });
    const item = items.find((item) => item.id === itemId);
    if (item) {
      try {
        await updateStepItem({
          id: itemId,
          step: item.step,
          inquiry_id: item.inquiry_id,
          name: item.name,
          is_complete,
          description: is_complete ? item.description : null,
        });
        console.log('update');
      } catch (error) {
        const message = handleError(error);
        toast.error(message);
        dispatch({
          type: 'TOGGLE_CHECKBOX',
          itemId,
          is_complete: is_complete === 'true' ? 'false' : 'true',
        });
      }
    }
  }, []);

  const updateTempDescription = useCallback((itemId: number, tempDescription: string | null) => {
    dispatch({ type: 'UPDATE_TEMP_DESCRIPTION', itemId, tempDescription });
  }, []);

  const cancelChange = useCallback((itemId: number) => {
    const item = items.find((item) => item.id === itemId);
    if (item) {
      dispatch({
        type: 'CANCEL_EDITING',
        itemId,
        originalDescription: item.description,
      });
    }
  }, []);

  const handleFileUpload = useCallback(async (uploadedFiles: File[], stepExistFileIdex: number) => {
    const filesObject: Record<string, File> = {};

    uploadedFiles.forEach((file, index) => {
      filesObject[`files[${index}]`] = file;
    });

    await updateStepItem({
      id: items[stepExistFileIdex].id,
      step: items[stepExistFileIdex].step,
      inquiry_id: items[stepExistFileIdex].inquiry_id,
      name: items[stepExistFileIdex].name,
      is_complete: items[stepExistFileIdex].is_complete,
      description: items[stepExistFileIdex].description,
      ...filesObject,
    });
  }, []);

  const handleFileDelete = useCallback(async (fileUrl: string, processBuysId: number) => {
    const extractFileName = fileUrl.split('/').at(-1) || '';

    await deleteFile({ fileName: extractFileName, purchaseProcessId: processBuysId });
  }, []);

  const saveChanges = useCallback(
    async (itemId: number) => {
      const itemState = state.find((itemData) => itemData.id === itemId);
      const item = items.find((item) => item.id === itemId);

      if (itemState && item) {
        try {
          const { message } = await updateStepItem({
            id: itemId,
            step: item.step,
            inquiry_id: item.inquiry_id,
            name: item.name,
            is_complete: itemState.is_complete,
            description: itemState.tempDescription,
          });
          dispatch({ type: 'TOGGLE_EDITING', itemId, isEditing: false });
          toast.success(message);
        } catch (error) {
          const message = handleError(error);
          toast.error(message);
        }
      }
    },
    [updateStepItem, state, items]
  );

  const toggleEditingDescription = useCallback((itemId: number, isEditing: boolean) => {
    dispatch({ type: 'TOGGLE_EDITING', itemId, isEditing });
  }, []);

  const isUploading = false;

  return {
    state,
    toggleCheckbox,
    updateTempDescription,
    toggleEditingDescription,
    cancelChange,
    saveChanges,
    isUpdating,
    handleFileUpload,
    handleFileDelete,
    isUploading,
    isDeleting,
  };
}
