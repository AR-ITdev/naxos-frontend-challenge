export type PostOrigin = 'remote' | 'session'

export type Post = {
  key: string
  id: number
  title: string
  body: string
  origin: PostOrigin
}
