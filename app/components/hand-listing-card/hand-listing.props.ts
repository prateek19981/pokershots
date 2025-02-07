export interface Tag {
  tag_id: string
  tag: string
  is_selected: boolean
}
export interface TagsResponse {
  data: Tag[]
}