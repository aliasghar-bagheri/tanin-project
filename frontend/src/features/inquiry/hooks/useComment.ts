import { useMutation } from "@tanstack/react-query";
import {
  createNewSubCommentApi,
  deleteSubCommentAnswerApi,
  editSubCommentApi,
} from "../services/comment.service";

export const useDeletSubAnswerComment = () => {
  const { mutateAsync, isPending } = useMutation({
    mutationFn: deleteSubCommentAnswerApi,
  });

  return { mutateAsync, isPending };
};

export const useCreateNewSubComment = () => {
  const { mutateAsync, isPending } = useMutation({
    mutationFn: createNewSubCommentApi,
  });

  return { mutateAsync, isPending };
};

export const useEditSubComment = () => {
  const { mutateAsync, isPending } = useMutation({
    mutationFn: editSubCommentApi,
  });

  return { mutateAsync, isPending };
};
