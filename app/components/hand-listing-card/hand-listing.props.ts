export interface Tag {
  tag_id: string
  tag: string
  is_selected: boolean
  is_internal?: boolean
}
export interface TagsResponse {
  data: Tag[]
}
