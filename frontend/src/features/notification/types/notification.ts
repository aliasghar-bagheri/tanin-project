export interface I_Notification {
  created_at: string;
  description: string;
  id: number;
  inquiry_id: number;
  type: "new_message" | "send_permission" | "create_inquiry";
  extra_notes: string | null;
  seen: number;
  user_id: number;
}
