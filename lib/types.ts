export type Diary = {
  id: string;
  user_id: string;
  title: string | null;
  content: string;
  created_at: string;
  updated_at: string;
};

export type DiaryInput = {
  title: string;
  content: string;
};
