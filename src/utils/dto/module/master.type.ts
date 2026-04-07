export interface CommentItem {
  id: number;
  comment_name: string;
  checklist_type: string;
  created_by: number;
  updated_by: number;
  created_at: string;
  updated_at: string;
}
export interface CommentResponse {
  message: string;
  Status_code: number;
  data: CommentItem[];     
  filter_count: number;    
  total_count: number;
}

