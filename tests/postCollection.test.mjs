import assert from 'node:assert/strict'
import test from 'node:test'
import { getPage, getVisiblePosts } from '../src/lib/postCollection.ts'
import { mapApiPosts } from '../src/services/postsApi.ts'

const posts = [
  { key: 'remote-2', id: 2, title: 'Zebra', body: 'A quiet note', origin: 'remote' },
  { key: 'remote-1', id: 1, title: 'alpha', body: 'The Sample text', origin: 'remote' },
  { key: 'session-x', id: 3, title: 'Beta', body: 'Another note', origin: 'session' },
]

test('search matches title and body without case sensitivity and leaves source intact', () => {
  const originalOrder = posts.map((post) => post.key)

  assert.deepEqual(
    getVisiblePosts(posts, 'SAMPLE', 'source-original').map((post) => post.id),
    [1],
  )
  assert.deepEqual(
    getVisiblePosts(posts, 'zEb', 'source-original').map((post) => post.id),
    [2],
  )
  assert.deepEqual(posts.map((post) => post.key), originalOrder)
})

test('sorts by title in either direction', () => {
  assert.deepEqual(
    getVisiblePosts(posts, '', 'title-asc').map((post) => post.title),
    ['alpha', 'Beta', 'Zebra'],
  )
  assert.deepEqual(
    getVisiblePosts(posts, '', 'title-desc').map((post) => post.title),
    ['Zebra', 'Beta', 'alpha'],
  )
})

test('clamps pages to the available range and represents an empty list as one page', () => {
  const twentyOnePosts = Array.from({ length: 21 }, (_, index) => ({
    ...posts[0],
    id: index + 1,
  }))

  assert.equal(getPage(twentyOnePosts, 99).currentPage, 3)
  assert.equal(getPage(twentyOnePosts, 3).items.length, 1)
  assert.deepEqual(getPage([], 4), {
    items: [],
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
  })
})

test('rejects malformed API collections instead of silently accepting partial data', () => {
  assert.throws(() => mapApiPosts({ id: 1 }), /elenco con formato non valido/)
  assert.throws(
    () => mapApiPosts([{ id: 1, userId: 1, title: 'Titolo', body: 4 }]),
    /post con formato non valido/,
  )
})
