export interface IGroup {
  id: number;
  image: string;
  name: string;
  description: string;
  users_count: number;
}

export interface IChatGroupHeader {
  creator_id: number;
  description?: string;
  id: number;
  image?: string;
  name: string;
  created_at: string;
  updated_at: string;
  users: {
    email: string;
    id: number;
    name: string;
    pivot: { group_id: number; user_id: number };
  }[];
  users_count: number;
}

// export interface IChatGroupHeader {

export interface IGroupInfoSheetResponse {
  id: number | string;
  created_at: string;
  creator_id: number | string;
  description?: string;
  image?: string;
  profile?: string;
  image_url?: string;
  name: string;
  updated_at: string;
  files: {
    id: number | string;
    from_id: number | string;
    to_id: number | string;
    message: 'http://127.0.0.1:8000/storage/messages/UcDdDeTg42wcunrqKSEbEToUW6lW0FAQTnwBtrmm.png,';
    seen: boolean;
    message_type: 'image';
    user_type: 'group' | 'private';
    type: 'public' | 'private';
    reply_id: string | number | null;
    created_at: string;
    updated_at: string;
  }[];
  users: {
    id: number | string;
    email: string;
    name: string;
    profile?: string;
    pivot: { group_id: number | string; user_id: number | string };
  }[];
  users_count: number;
}
