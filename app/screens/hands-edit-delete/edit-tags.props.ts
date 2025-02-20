export interface UserTagsResponse {
  data: Tag[]
}

export interface EditTagResponse {
  kind: string
  data: string[]
}

export interface Tag {
  id: number
  tag: string
  tag_id: string
  hands_count: number
}
