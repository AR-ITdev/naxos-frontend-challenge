import type { Post } from '../types/post'

const POSTS_URL = 'https://jsonplaceholder.typicode.com/posts'

export type PostDraft = {
  title: string
  body: string
}

type PostContent = Pick<Post, 'id' | 'title' | 'body'>

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isPositiveSafeInteger(value: unknown): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value > 0
}

export function mapApiPost(value: unknown): PostContent {
  if (
    !isRecord(value) ||
    !isPositiveSafeInteger(value.id) ||
    !isPositiveSafeInteger(value.userId) ||
    typeof value.title !== 'string' ||
    typeof value.body !== 'string'
  ) {
    throw new Error('JSONPlaceholder ha restituito un post con formato non valido.')
  }

  return { id: value.id, title: value.title, body: value.body }
}

export function mapApiPosts(value: unknown): PostContent[] {
  if (!Array.isArray(value)) {
    throw new Error('JSONPlaceholder ha restituito un elenco con formato non valido.')
  }

  return value.map(mapApiPost)
}

async function readJson(response: Response): Promise<unknown> {
  try {
    return await response.json()
  } catch {
    throw new Error('JSONPlaceholder ha restituito una risposta JSON non valida.')
  }
}

function getHttpError(status: number): Error {
  return new Error(`JSONPlaceholder ha risposto con un errore HTTP ${status}.`)
}

export async function fetchPosts(signal?: AbortSignal): Promise<Post[]> {
  const response = await fetch(POSTS_URL, { signal })
  if (!response.ok) throw getHttpError(response.status)

  const posts = mapApiPosts(await readJson(response))
  return posts.map((post) => ({
    ...post,
    key: `remote-${post.id}`,
    origin: 'remote',
  }))
}

export async function createPost(draft: PostDraft): Promise<Post> {
  const response = await fetch(POSTS_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=UTF-8' },
    body: JSON.stringify({ ...draft, userId: 1 }),
  })

  if (!response.ok) throw getHttpError(response.status)

  const post = mapApiPost(await readJson(response))
  return {
    ...post,
    key: `session-${crypto.randomUUID()}`,
    origin: 'session',
  }
}
