'use client';

import { handleError } from '@/shared/lib/utils';
import { createContext, ReactNode, useCallback, useContext, useEffect, useReducer } from 'react';
import { getUserApi, signOutApi } from '../services/auth.service';
import { IUser } from '@/shared/types';
type AuthAction =
  | { type: 'PENDING' }
  | { type: 'ERROR'; payload: string }
  | { type: 'SIGN_OUT' }
  | { type: 'USER_LOADED'; payload: IUser };

type AuthContext = {
  user: IUser | null;
  setUser: (user: IUser) => void;
  isAuthenticated: boolean;
  error: string | null;
  isPending: boolean;
  signOut: () => Promise<void>;
};

const initialState: AuthContext = {
  user: null,
  isAuthenticated: false,
  error: null,
  isPending: true,
  setUser: () => {},
  signOut: async () => {},
};

const AuthContext = createContext<AuthContext>(initialState);

function authReducer(state: AuthContext, action: AuthAction): AuthContext {
  switch (action.type) {
    case 'PENDING':
      return {
        ...state,
        isPending: true,
      };
    case 'ERROR':
      return {
        ...state,
        isPending: false,
        error: action.payload,
      };
    case 'SIGN_OUT':
      return {
        ...state,
        user: null,
        isPending: false,
        isAuthenticated: false,
      };
    case 'USER_LOADED':
      return {
        ...state,
        user: action.payload,
        isPending: false,
        isAuthenticated: true,
      };
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // *********** Sign Out
  const signOut = useCallback(async () => {
    dispatch({ type: 'PENDING' });
    try {
      await signOutApi();
      dispatch({ type: 'SIGN_OUT' });
      window.location.href = '/';
    } catch (error: unknown) {
      const message = handleError(error);
      dispatch({ type: 'ERROR', payload: message });
    }
  }, []);

  // *********** Set user
  const setUser = useCallback((user: IUser) => {
    dispatch({ type: 'USER_LOADED', payload: user });
  }, []);

  // *********** Get User Data
  const getUserData = useCallback(async () => {
    dispatch({ type: 'PENDING' });
    try {
      const user = await getUserApi();
      if (!user || user === null) return;
      dispatch({ type: 'USER_LOADED', payload: user });
    } catch (error: unknown) {
      const message = handleError(error);
      dispatch({ type: 'ERROR', payload: message });
    }
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      await getUserData();
    };

    fetchData();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        ...state,
        signOut,
        setUser,
      }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth should be used within AuthProvider.');
  }

  return context;
}
