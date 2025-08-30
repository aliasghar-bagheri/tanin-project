import { handleError, setCookieOnReq } from '@/shared/lib/utils';
import { IUser } from '@/shared/types';
import axios from 'axios';
import { cookies } from 'next/headers';

export async function middlewareAuth(): Promise<IUser | undefined> {
  const cookie = await cookies();
  const token = cookie.get('token');

  if (!token) return undefined;

  const options = setCookieOnReq(cookie);

  try {
    const { data } = await axios.get(`${process.env.NEXT_PUBLIC_BASE_URL}/profile`, options);

    return data.data;
  } catch (error) {
    const message = handleError(error);
    console.log(message);
    return undefined;
  }
}
