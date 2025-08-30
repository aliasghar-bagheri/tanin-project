import { AxiosRequestConfig } from 'axios';
import { http } from '@/config/axios/index';
import { IPagination, IUser } from '@/shared/types';
import { UserFormData, UserProfileFormData } from '../types/user.schema';

export async function signInApi({ email, password }: { email: string; password: string }) {
  return http.post('/login', { email, password }).then(({ data }) => data);
}

export async function signOutApi() {
  return http.post('/logout').then(({ data }) => data);
}

export async function editUserProfileApi({ profileData }: { profileData: UserProfileFormData }) {
  return http
    .post(`/users/update_my_info`, profileData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
    .then(({ data }) => data);
}

export async function getUserApi(props?: { options?: AxiosRequestConfig }): Promise<IUser | null> {
  try {
    const { data } = await http.get('/profile', props?.options);

    return data.data;
  } catch (error) {
    console.log(error);
    return null;
  }
}

export async function getAllUsersApi(props?: {
  queries?: string;
  options?: AxiosRequestConfig;
}): Promise<{ data: IUser[]; pagination: IPagination } | null> {
  try {
    const { data: usersData } = await http.get(`/users?${props?.queries}`, props?.options);

    const { data, pagination } = usersData || {};

    return { data, pagination };
  } catch (error) {
    console.log(error);
    return null;
  }
}

export async function getUserByIdApi(userId: string, options?: AxiosRequestConfig) {
  try {
    const { data } = await http.get(`/users/${userId}`, options);

    const userData = data.data;

    return userData;
  } catch (error) {
    console.log(error);
    return null;
  }
}

export async function createNewUserApi(userData: UserFormData, options?: AxiosRequestConfig) {
  return http
    .post('/users/store', userData, {
      ...options,
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
    .then(({ data }) => data);
}

export async function editUserApi({
  userData,
  userId,
}: {
  userData: UserFormData;
  userId: string | number;
}) {
  return http
    .post(`users/${userId}/update`, userData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
    .then(({ data }) => data);
}

export async function deleteUserApi(userId: string | number) {
  return http.delete(`/users/${userId}`).then(({ data }) => data);
}
