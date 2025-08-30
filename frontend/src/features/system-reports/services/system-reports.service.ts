import { http } from '@/config/axios';
import {
  ISystemReports,
  ITechnicalCode,
  IUserRegisteredInquiry,
} from '../types/system-reports.schema';

export async function getAllUsersRegisteredInquiry(): Promise<IUserRegisteredInquiry[]> {
  try {
    const { data } = await http.get('/list_data', { params: { step: 'user' } });

    return data;
  } catch (error) {
    console.log(error);
    return [];
  }
}

export async function getAllTechnicalCode(): Promise<ITechnicalCode[]> {
  try {
    const { data } = await http.get('/list_data');

    return data;
  } catch (error) {
    console.log(error);
    return [];
  }
}

export async function getSystemReportsApi(queries: string): Promise<ISystemReports[]> {
  try {
    const { data } = await http.get(`/graph?${queries}`);

    return data;
  } catch (error) {
    console.log(error);
    return [];
  }
}
