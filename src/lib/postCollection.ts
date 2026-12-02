import type { Post } from '../types/post'

export const POSTS_PER_PAGE = 10

export const POST_SORT_OPTIONS = [
  'source-reverse',
  'source-original',
  'title-asc',
  'title-desc',
] as const

export type PostSortOption = (typeof POST_SORT_OPTIONS)[number]

export function isPostSortOption(value: string): value is PostSortOption {
  return POST_SORT_OPTIONS.some((option) => option === value)
}

function comparePosts(a: Post, b: Post, sort: PostSortOption): number {
  if (sort === 'source-original') return a.id - b.id || a.key.localeCompare(b.key)
  if (sort === 'source-reverse') return b.id - a.id || a.key.localeCompare(b.key)

  const titleOrder = a.title.localeCompare(b.title, 'it', { sensitivity: 'base' })
  const orderedTitle = sort === 'title-asc' ? titleOrder : -titleOrder
  return orderedTitle || a.id - b.id || a.key.localeCompare(b.key)
}

export function getVisiblePosts(
  posts: Post[],
  query: string,
  sort: PostSortOption,
): Post[] {
  const normalizedQuery = query.trim().toLocaleLowerCase()
  const matchingPosts = normalizedQuery
    ? posts.filter((post) => (
      post.title.toLocaleLowerCase().includes(normalizedQuery) ||
      post.body.toLocaleLowerCase().includes(normalizedQuery)
    ))
    : posts

  return [...matchingPosts].sort((a, b) => comparePosts(a, b, sort))
}

export type PostPage = {
  items: Post[]
  currentPage: number
  totalPages: number
  totalItems: number
}

export function getPage(
  posts: Post[],
  requestedPage: number,
  pageSize = POSTS_PER_PAGE,
): PostPage {
  const totalPages = Math.max(1, Math.ceil(posts.length / pageSize))
  const currentPage = Math.min(Math.max(1, requestedPage), totalPages)
  const start = (currentPage - 1) * pageSize

  return {
    items: posts.slice(start, start + pageSize),
    currentPage,
    totalPages,
    totalItems: posts.length,
  }
}
