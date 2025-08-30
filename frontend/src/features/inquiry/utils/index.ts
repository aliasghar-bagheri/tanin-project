import { IPurchaseData, IStepData, IStepGroup } from '../types/purchase-process.schema';

export function isFieldChecked(task: IPurchaseData): boolean {
  return task.is_complete === 'true';
}

export function calculateStepProgress(steps: IStepGroup | null | undefined): {
  completed: number;
  total: number;
  percentage: number;
} {
  if (!steps) {
    return { completed: 0, total: 0, percentage: 0 };
  }

  const total = steps.data.length;
  const completed = steps.data.filter((stepDatat) => stepDatat.is_complete).length;
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  return { completed, total, percentage };
}

export function groupPurchaseProcessByStep(purchaseProcessData: IPurchaseData[]): IStepGroup[] {
  if (!purchaseProcessData || !Array.isArray(purchaseProcessData)) return [];

  const transformedData: IStepGroup[] = [];

  const groupedData = purchaseProcessData.reduce((acc, item) => {
    if (!acc[item.step]) {
      acc[item.step] = [];
    }

    acc[item.step].push({
      id: item.id,
      name: item.name,
      description: item.description,
      is_complete: item.is_complete,
      file_urls: item.file_urls,
      file_links: item.file_links,
      step: item.step,
      inquiry_id: item.inquiry_id,
      updated_at: item.updated_at,
      user: {
        name: item.user.name,
        roles: item.user.roles,
      },
    });
    return acc;
  }, {} as { [key: string]: IStepData[] });

  Object.keys(groupedData).forEach((step) => {
    transformedData.push({
      step: Number(step),
      data: groupedData[Number(step)],
    });
  });

  transformedData.sort((a, b) => Number(a.step) - Number(b.step));

  return transformedData;
}
