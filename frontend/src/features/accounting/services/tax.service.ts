import { http } from '@/config/axios';
import { TaxFormData } from '../types/accounting.schema';

export async function taxUpdateApi(data: TaxFormData) {
  return await http.post('/tax/update', data).then(({ data }) => data);
}

export async function getTaxApi(): Promise<TaxFormData | null> {
  try {
    const { data } = await http.get('/tax');

    const { tax } = data || {};

    return tax;
  } catch (err) {
    console.log(err);
    return null;
  }
}
