import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react'
import './App.css'
import { createPost, fetchPosts } from './services/postsApi'
import {
  getPage,
  getVisiblePosts,
  isPostSortOption,
  POSTS_PER_PAGE,
  type PostSortOption,
} from './lib/postCollection'
import type { Post } from './types/post'

type PostDraft = {
  title: string
  body: string
}

type FieldErrors = Partial<Record<keyof PostDraft, string>>

function getErrorMessage(error: unknown): string {
  if (error instanceof TypeError) {
    return 'Impossibile raggiungere JSONPlaceholder. Controlla la connessione e riprova.'
  }

  if (error instanceof Error) {
    return error.message
  }

  return 'Si è verificato un errore imprevisto. Riprova.'
}

function App() {
  const [posts, setPosts] = useState<Post[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [query, setQuery] = useState('')
  const [sortOption, setSortOption] = useState<PostSortOption>('source-reverse')
  const [currentPage, setCurrentPage] = useState(1)
  const [draft, setDraft] = useState<PostDraft>({ title: '', body: '' })
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const loadPosts = useCallback((signal?: AbortSignal) => fetchPosts(signal), [])

  const applyLoadedPosts = useCallback((loadedPosts: Post[]) => {
      setPosts((currentPosts) => [
        ...loadedPosts,
        ...currentPosts.filter((post) => post.origin === 'session'),
      ])
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    void loadPosts(controller.signal)
      .then((loadedPosts) => {
        if (!controller.signal.aborted) applyLoadedPosts(loadedPosts)
      })
      .catch((error: unknown) => {
        if (!controller.signal.aborted) setLoadError(getErrorMessage(error))
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false)
      })
    return () => controller.abort()
  }, [applyLoadedPosts, loadPosts])

  const visiblePosts = useMemo(
    () => getVisiblePosts(posts, query, sortOption),
    [posts, query, sortOption],
  )
  const page = useMemo(
    () => getPage(visiblePosts, currentPage, POSTS_PER_PAGE),
    [visiblePosts, currentPage],
  )

  function updateDraft(field: keyof PostDraft, value: string) {
    setDraft((currentDraft) => ({ ...currentDraft, [field]: value }))
    setFieldErrors((currentErrors) => ({ ...currentErrors, [field]: undefined }))
    setSubmitError(null)
    setSubmitSuccess(null)
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitError(null)
    setSubmitSuccess(null)

    const title = draft.title.trim()
    const body = draft.body.trim()
    const nextErrors: FieldErrors = {}
    if (!title) nextErrors.title = 'Inserisci il titolo del post.'
    if (!body) nextErrors.body = 'Inserisci il testo del post.'

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors)
      return
    }

    setFieldErrors({})
    setIsSubmitting(true)

    try {
      const newPost = await createPost({ title, body })
      setPosts((currentPosts) => [newPost, ...currentPosts])
      setDraft({ title: '', body: '' })
      setQuery('')
      setSortOption('source-reverse')
      setCurrentPage(1)
      setSubmitSuccess(
        'Post aggiunto alla sessione. JSONPlaceholder non lo conserverà dopo un ricaricamento.',
      )
    } catch (error) {
      setSubmitError(getErrorMessage(error))
    } finally {
      setIsSubmitting(false)
    }
  }

  function handleSortChange(value: string) {
    if (!isPostSortOption(value)) return
    setSortOption(value)
    setCurrentPage(1)
  }

  function retryLoadPosts() {
    setIsLoading(true)
    setLoadError(null)
    void loadPosts()
      .then(applyLoadedPosts)
      .catch((error: unknown) => setLoadError(getErrorMessage(error)))
      .finally(() => setIsLoading(false))
  }

  return (
    <>
      <header className="site-header">
        <div className="site-header-inner">
          <a className="brand" href="#" aria-label="Naxos Posts, pagina iniziale">
            <span className="brand-mark" aria-hidden="true">N</span>
            <span>Naxos <span className="brand-light">Posts</span></span>
          </a>
          <span className="api-indicator">
            <span className="api-indicator-dot" aria-hidden="true" />
            JSONPlaceholder · demo
          </span>
        </div>
      </header>

      <div className="app-shell">
      <main>
        <section className="hero" aria-labelledby="page-title">
          <div className="hero-copy">
            <p className="eyebrow">IL TUO SPAZIO DI LETTURA</p>
            <h1 id="page-title">Idee in ordine.<br /><span>Post in un attimo.</span></h1>
            <p className="hero-description">
              Esplora i post, trova quello che cerchi e aggiungi le tue idee
              alla sessione.
            </p>
          </div>
          <div className="hero-note">
            <span className="hero-note-icon" aria-hidden="true">↗</span>
            <span>Dati dimostrativi,<br />esperienza reale.</span>
          </div>
        </section>

        <section className="create-card" aria-labelledby="create-title">
          <div className="section-heading">
            <div className="section-icon create-icon" aria-hidden="true">+</div>
            <div>
              <p className="eyebrow">NUOVA IDEA</p>
              <h2 id="create-title">Crea un post</h2>
            </div>
          </div>
          <p className="section-description">
            Aggiungi un titolo e un testo. Il post resterà disponibile solo
            durante questa sessione.
          </p>

          <form className="post-form" onSubmit={handleSubmit} noValidate>
            <div className="form-grid">
              <div className="field-group">
                <label htmlFor="post-title">Titolo</label>
                <input
                  id="post-title"
                  name="title"
                  value={draft.title}
                  onChange={(event) => updateDraft('title', event.target.value)}
                  placeholder="Dai un titolo alla tua idea"
                  aria-invalid={Boolean(fieldErrors.title)}
                  aria-describedby={fieldErrors.title ? 'title-error' : undefined}
                  required
                />
                {fieldErrors.title && (
                  <span className="field-error" id="title-error">{fieldErrors.title}</span>
                )}
              </div>
              <div className="field-group">
                <label htmlFor="post-body">Testo</label>
                <textarea
                  id="post-body"
                  name="body"
                  value={draft.body}
                  onChange={(event) => updateDraft('body', event.target.value)}
                  placeholder="Scrivi qualcosa da ricordare..."
                  rows={3}
                  aria-invalid={Boolean(fieldErrors.body)}
                  aria-describedby={fieldErrors.body ? 'body-error' : undefined}
                  required
                />
                {fieldErrors.body && (
                  <span className="field-error" id="body-error">{fieldErrors.body}</span>
                )}
              </div>
              <button className="primary-button submit-button" type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Invio in corso…' : 'Aggiungi post'}
                {!isSubmitting && <span aria-hidden="true">→</span>}
              </button>
            </div>
            {submitError && <p className="form-feedback error-feedback" role="alert">{submitError}</p>}
            {submitSuccess && <p className="form-feedback success-feedback" role="status">{submitSuccess}</p>}
          </form>
        </section>

        <section className="posts-section" aria-labelledby="posts-title">
          <div className="posts-heading">
            <div>
              <p className="eyebrow">LA RACCOLTA</p>
              <h2 id="posts-title">Esplora i post</h2>
              <p className="results-count" aria-live="polite">
                {isLoading
                  ? 'Caricamento dei post…'
                  : `${visiblePosts.length} ${visiblePosts.length === 1 ? 'post trovato' : 'post trovati'}`}
              </p>
            </div>
            <div className="list-controls">
              <div className="search-field">
                <label className="visually-hidden" htmlFor="post-search">Cerca nei post</label>
                <span className="search-icon" aria-hidden="true">⌕</span>
                <input
                  id="post-search"
                  type="search"
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value)
                    setCurrentPage(1)
                  }}
                  placeholder="Cerca titolo o testo"
                />
              </div>
              <div className="sort-field">
                <label className="visually-hidden" htmlFor="post-sort">Ordina i post</label>
                <select
                  id="post-sort"
                  value={sortOption}
                  onChange={(event) => handleSortChange(event.target.value)}
                >
                  <option value="source-reverse">Decrescente</option>
                  <option value="source-original">Crescente</option>
                  <option value="title-asc">Titolo · A–Z</option>
                  <option value="title-desc">Titolo · Z–A</option>
                </select>
              </div>
            </div>
          </div>

          {isLoading && (
            <div className="state-card loading-state" role="status">
              <span className="loading-spinner" aria-hidden="true" />
              <span>Stiamo preparando i post…</span>
            </div>
          )}

          {!isLoading && loadError && (
            <div className="state-card error-state" role="alert">
              <span className="state-symbol" aria-hidden="true">!</span>
              <div>
                <h3>Non riusciamo a caricare i post</h3>
                <p>{loadError}</p>
                <button className="secondary-button" type="button" onClick={retryLoadPosts}>
                  Riprova
                </button>
              </div>
            </div>
          )}

          {!isLoading && !loadError && posts.length === 0 && (
            <div className="state-card empty-state">
              <span className="state-symbol" aria-hidden="true">—</span>
              <div>
                <h3>Nessun post disponibile</h3>
                <p>Riprova tra poco oppure crea un nuovo post.</p>
              </div>
            </div>
          )}

          {!isLoading && !loadError && posts.length > 0 && visiblePosts.length === 0 && (
            <div className="state-card empty-state">
              <span className="state-symbol" aria-hidden="true">⌕</span>
              <div>
                <h3>Nessuna corrispondenza</h3>
                <p>Prova con un altro termine di ricerca.</p>
              </div>
            </div>
          )}

          {!isLoading && !loadError && page.items.length > 0 && (
            <>
              <div className="post-grid" aria-live="polite">
                {page.items.map((post) => (
                  <article className="post-card" key={post.key}>
                    {post.origin === 'session' && (
                      <div className="post-card-meta">
                        <span className="session-tag">SESSIONE</span>
                      </div>
                    )}
                    <h3>{post.title}</h3>
                    <p>{post.body}</p>
                  </article>
                ))}
              </div>
              <nav className="pagination" aria-label="Paginazione dei post">
                <p>
                  <span className="pagination-range">
                    {(page.currentPage - 1) * POSTS_PER_PAGE + 1}–
                    {Math.min(page.currentPage * POSTS_PER_PAGE, page.totalItems)}
                  </span>
                  <span className="pagination-total"> di {page.totalItems}</span>
                </p>
                <div className="pagination-controls">
                  <button
                    className="page-button"
                    type="button"
                    onClick={() => setCurrentPage((current) => Math.max(1, current - 1))}
                    disabled={page.currentPage === 1}
                    aria-label="Pagina precedente"
                  >
                    ←
                  </button>
                  <span className="page-indicator">
                    Pagina <strong>{page.currentPage}</strong> di {page.totalPages}
                  </span>
                  <button
                    className="page-button"
                    type="button"
                    onClick={() => setCurrentPage((current) => Math.min(page.totalPages, current + 1))}
                    disabled={page.currentPage === page.totalPages}
                    aria-label="Pagina successiva"
                  >
                    →
                  </button>
                </div>
              </nav>
            </>
          )}
        </section>
      </main>

      <footer className="site-footer">
        <span>Naxos Posts</span>
        <span>I post creati non persistono dopo il ricaricamento.</span>
      </footer>
      </div>
    </>
  )
}

export default App
