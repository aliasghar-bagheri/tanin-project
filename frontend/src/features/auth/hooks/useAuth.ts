import { useMutation } from "@tanstack/react-query";
import {
  createNewUserApi,
  deleteUserApi,
  editUserApi,
  editUserProfileApi,
  signInApi,
} from "../services/auth.service";

// --------------------- Sign in ---------------------
export const useSignIn = () => {
  const { mutateAsync, isPending } = useMutation({
    mutationFn: signInApi,
  });

  return { mutateAsync, isPending };
};

// --------------------- Edit user profile ---------------------
export const useEditUserProfile = () => {
  const { mutateAsync, isPending } = useMutation({
    mutationFn: editUserProfileApi,
  });

  return { mutateAsync, isPending };
};

// --------------------- Create new user by admin ---------------------
export const useCreateNewUser = () => {
  const { mutateAsync, isPending } = useMutation({
    mutationFn: createNewUserApi,
  });

  return { mutateAsync, isPending };
};

// --------------------- Edit user by admin  ---------------------
export const useEditUser = () => {
  const { mutateAsync, isPending } = useMutation({
    mutationFn: editUserApi,
  });

  return { mutateAsync, isPending };
};

// --------------------- Delete user by admin  ---------------------
export const useDeleteUser = () => {
  const { mutateAsync, isPending } = useMutation({
    mutationFn: deleteUserApi,
  });

  return { mutateAsync, isPending };
};
