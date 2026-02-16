import { useEffect, useMemo, useState } from 'react'
import './App.css'

type MediaType = 'movie' | 'tv'

type MediaItem = {
  id: string
  title: string
  year: number
  rating: number
  runtime: string
  genre: string
  type: MediaType
  poster: string
  backdrop: string
  summary: string
  tag: string
}

type StoreState = {
  watchlist: string[]
  watched: string[]
  favorites: string[]
  ratings: Record<string, number>
  theme: 'dark' | 'light'
  hasSeenOnboarding: boolean
}

const STORAGE_KEY = 'cinetrack:v1'

const seedState: StoreState = {
  watchlist: [],
  watched: [],
  favorites: [],
  ratings: {},
  theme: 'dark',
  hasSeenOnboarding: false,
}

const data: MediaItem[] = [
  {
    id: 'm-1',
    title: 'Magellan',
    year: 2025,
    rating: 7.6,
    runtime: '1h 48m',
    genre: 'Adventure / Drama',
    type: 'movie',
    poster: 'https://image.tmdb.org/t/p/w500/s7xMGyQK1gqg1rO5hIZ5mQpy9k6.jpg',
    backdrop: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1600&auto=format&fit=crop',
    summary: 'A voyage to the ends of the known world spirals into obsession and myth.',
    tag: 'Trending',
  },
  {
    id: 'm-2',
    title: 'In Cold Light',
    year: 2026,
    rating: 6.9,
    runtime: '1h 36m',
    genre: 'Thriller / Mystery',
    type: 'movie',
    poster: 'https://image.tmdb.org/t/p/w500/oLc4UUnlj3lZcW8F6c3xHj7S8We.jpg',
    backdrop: 'https://images.unsplash.com/photo-1489515217757-5fd1be406fef?q=80&w=1600&auto=format&fit=crop',
    summary: 'A forensic photographer uncovers a pattern hidden in the city`s coldest nights.',
    tag: 'New',
  },
  {
    id: 'm-3',
    title: 'Royalty Screwed',
    year: 2026,
    rating: 7.1,
    runtime: '1h 50m',
    genre: 'Romance / Comedy',
    type: 'movie',
    poster: 'https://image.tmdb.org/t/p/w500/6RYbY8ZndKyGKoU9pYNCXS6J3t4.jpg',
    backdrop: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600&auto=format&fit=crop',
    summary: 'A disgraced royal and a relentless journalist fall into a scandalous alliance.',
    tag: 'Top 10',
  },
  {
    id: 'm-4',
    title: 'Because of Cupid',
    year: 2026,
    rating: 6.5,
    runtime: '1h 31m',
    genre: 'Romance',
    type: 'movie',
    poster: 'https://image.tmdb.org/t/p/w500/aXHqV2eG1y9HkpR9Zg1tS4tD3wR.jpg',
    backdrop: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600&auto=format&fit=crop',
    summary: 'Two rivals in a wedding agency are forced to co-write the perfect love story.',
    tag: 'Popular',
  },
  {
    id: 'm-5',
    title: 'Suffer',
    year: 2025,
    rating: 7.8,
    runtime: '1h 59m',
    genre: 'Action / Crime',
    type: 'movie',
    poster: 'https://image.tmdb.org/t/p/w500/m0lW0NQFvq5Rr9B04j7UTdTznua.jpg',
    backdrop: 'https://images.unsplash.com/photo-1489515217757-5fd1be406fef?q=80&w=1600&auto=format&fit=crop',
    summary: 'A former fixer returns to the underworld to save the only family he has left.',
    tag: 'Hollywood',
  },
  {
    id: 'm-6',
    title: 'The Perfect Killer',
    year: 2025,
    rating: 7.2,
    runtime: '1h 45m',
    genre: 'Crime / Drama',
    type: 'movie',
    poster: 'https://image.tmdb.org/t/p/w500/mX1xUQ8AsiJw3xP5qSxha0J8cLF.jpg',
    backdrop: 'https://images.unsplash.com/photo-1489515217757-5fd1be406fef?q=80&w=1600&auto=format&fit=crop',
    summary: 'A meticulous assassin meets the one target that refuses to disappear.',
    tag: 'Top Rated',
  },
  {
    id: 'm-7',
    title: 'Acts of Love',
    year: 2024,
    rating: 7.4,
    runtime: '2h 4m',
    genre: 'Drama',
    type: 'movie',
    poster: 'https://image.tmdb.org/t/p/w500/8pni3I4d4GX8PSG3c8Gr8jz4C3i.jpg',
    backdrop: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=1600&auto=format&fit=crop',
    summary: 'An interwoven portrait of devotion across three continents.',
    tag: 'Festival',
  },
  {
    id: 'm-8',
    title: 'Commandos: Nightfall',
    year: 2025,
    rating: 6.8,
    runtime: '1h 37m',
    genre: 'Action',
    type: 'movie',
    poster: 'https://image.tmdb.org/t/p/w500/buP1VXL9H8W7oixfrkX3Vd3gQSe.jpg',
    backdrop: 'https://images.unsplash.com/photo-1452626038306-9aae5e071dd3?q=80&w=1600&auto=format&fit=crop',
    summary: 'An elite unit races against time to stop a blackout in the capital.',
    tag: 'Popular',
  },
  {
    id: 'tv-1',
    title: 'Arcadia: Ashes',
    year: 2025,
    rating: 8.2,
    runtime: '8 eps',
    genre: 'Sci-Fi / Mystery',
    type: 'tv',
    poster: 'https://image.tmdb.org/t/p/w500/5Nq4lF9RrFf2p6KJfdQ0YW2r39Z.jpg',
    backdrop: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=1600&auto=format&fit=crop',
    summary: 'A quantum city resets every sunrise, and one detective remembers it all.',
    tag: 'Series',
  },
  {
    id: 'tv-2',
    title: 'Neon District',
    year: 2024,
    rating: 7.9,
    runtime: '10 eps',
    genre: 'Crime / Thriller',
    type: 'tv',
    poster: 'https://image.tmdb.org/t/p/w500/1G9k1D1tqWlG5o03xS3FJmZVq1I.jpg',
    backdrop: 'https://images.unsplash.com/photo-1489515217757-5fd1be406fef?q=80&w=1600&auto=format&fit=crop',
    summary: 'A prosecutor and a fixer unwind a conspiracy that built a city on neon.',
    tag: 'Series',
  },
  {
    id: 'tv-3',
    title: 'Polar Bloom',
    year: 2026,
    rating: 8.4,
    runtime: '6 eps',
    genre: 'Drama / Adventure',
    type: 'tv',
    poster: 'https://image.tmdb.org/t/p/w500/xYw6B9SgYBq2vE5L7nmmZZn8h2y.jpg',
    backdrop: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=1600&auto=format&fit=crop',
    summary: 'An Arctic research crew uncovers a bloom that should not exist.',
    tag: 'Series',
  },
  {
    id: 'tv-4',
    title: 'Mythos: Bloodline',
    year: 2025,
    rating: 7.5,
    runtime: '12 eps',
    genre: 'Fantasy / Epic',
    type: 'tv',
    poster: 'https://image.tmdb.org/t/p/w500/6QyQlrJm5s9Xxy0wCqWwz4n1F5s.jpg',
    backdrop: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=1600&auto=format&fit=crop',
    summary: 'A royal heir must restore a kingdom that only exists in myth.',
    tag: 'Series',
  },
]

const trending = data.slice(0, 5)
const hollywood = data.slice(4, 8)
const topRated = data.filter((item) => item.rating >= 7.4)
const popularSeries = data.filter((item) => item.type === 'tv')
const recommended = [data[0], data[2], data[6], data[8]]

const hero = {
  ...data[0],
  title: 'Magellan',
  tag: 'Trending Today',
  summary: 'An obsession-fueled voyage, a fractured crew, and the map that changes everything.',
}

function safeLoadState(): StoreState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return seedState
    const parsed = JSON.parse(raw) as Partial<StoreState>
    return {
      ...seedState,
      ...parsed,
      watchlist: Array.isArray(parsed.watchlist) ? parsed.watchlist : [],
      watched: Array.isArray(parsed.watched) ? parsed.watched : [],
      favorites: Array.isArray(parsed.favorites) ? parsed.favorites : [],
      ratings: typeof parsed.ratings === 'object' && parsed.ratings ? parsed.ratings : {},
      theme: parsed.theme === 'light' ? 'light' : 'dark',
      hasSeenOnboarding: Boolean(parsed.hasSeenOnboarding),
    }
  } catch {
    return seedState
  }
}

function App() {
  const [state, setState] = useState<StoreState>(() => seedState)
  const [query, setQuery] = useState('')
  const [activeItem, setActiveItem] = useState<MediaItem | null>(null)
  const [tourOpen, setTourOpen] = useState(false)

  useEffect(() => {
    const stored = safeLoadState()
    setState(stored)
  }, [])

  useEffect(() => {
    if (state === seedState) return
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [state])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.theme)
  }, [state.theme])

  const searchResults = useMemo(() => {
    const trimmed = query.trim().toLowerCase()
    if (!trimmed) return []
    return data
      .filter((item) => item.title.toLowerCase().includes(trimmed))
      .slice(0, 6)
  }, [query])

  const dataMap = useMemo(() => new Map(data.map((item) => [item.id, item])), [])

  const stats = useMemo(() => {
    const watchedItems = state.watched.map((id) => dataMap.get(id)).filter(Boolean) as MediaItem[]
    const totalWatched = watchedItems.length
    const totalWatchlist = state.watchlist.length
    const avgRating = watchedItems.length
      ? (
          watchedItems.reduce((sum, item) => sum + (state.ratings[item.id] ?? item.rating), 0) /
          watchedItems.length
        ).toFixed(1)
      : '0.0'
    const genreCounts = watchedItems.reduce<Record<string, number>>((acc, item) => {
      const main = item.genre.split('/')[0].trim()
      acc[main] = (acc[main] || 0) + 1
      return acc
    }, {})
    const favoriteGenre = Object.entries(genreCounts).sort((a, b) => b[1] - a[1])[0]?.[0] ?? '--'
    return { totalWatched, totalWatchlist, avgRating, favoriteGenre }
  }, [state, dataMap])

  const toggleWatchlist = (id: string) => {
    setState((prev) => {
      const set = new Set(prev.watchlist)
      if (set.has(id)) {
        set.delete(id)
      } else {
        set.add(id)
      }
      return { ...prev, watchlist: Array.from(set) }
    })
  }

  const toggleWatched = (id: string) => {
    setState((prev) => {
      const watched = new Set(prev.watched)
      const watchlist = new Set(prev.watchlist)
      if (watched.has(id)) {
        watched.delete(id)
      } else {
        watched.add(id)
        watchlist.delete(id)
      }
      return {
        ...prev,
        watched: Array.from(watched),
        watchlist: Array.from(watchlist),
      }
    })
  }

  const toggleFavorite = (id: string) => {
    setState((prev) => {
      const set = new Set(prev.favorites)
      if (set.has(id)) {
        set.delete(id)
      } else {
        set.add(id)
      }
      return { ...prev, favorites: Array.from(set) }
    })
  }

  const setRating = (id: string, rating: number) => {
    setState((prev) => ({
      ...prev,
      ratings: { ...prev.ratings, [id]: rating },
    }))
  }

  const toggleTheme = () => {
    setState((prev) => ({ ...prev, theme: prev.theme === 'dark' ? 'light' : 'dark' }))
  }

  const startTour = () => {
    setTourOpen(true)
    setState((prev) => ({ ...prev, hasSeenOnboarding: true }))
  }

  const stopTour = () => setTourOpen(false)

  const hasInWatchlist = (id: string) => state.watchlist.includes(id)
  const hasWatched = (id: string) => state.watched.includes(id)
  const hasFavorite = (id: string) => state.favorites.includes(id)

  return (
    <div className="app">
      {!state.hasSeenOnboarding && (
        <div className="onboarding">
          <div>
            <strong>Welcome to CineTrack.</strong> Build your cinematic universe in minutes.
          </div>
          <div className="onboarding-actions">
            <button className="btn ghost" onClick={startTour}>Take the tour</button>
            <button
              className="btn solid"
              onClick={() => setState((prev) => ({ ...prev, hasSeenOnboarding: true }))}
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

      <header className="nav">
        <div className="logo">CineTrack</div>
        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#trending">Trending</a>
          <a href="#top">Top Rated</a>
          <a href="#series">Series</a>
          <a href="#my-space">My Space</a>
          <a href="#help">Help</a>
        </nav>
        <div className="nav-actions">
          <div className="search">
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search movies, TV, actors"
              aria-label="Search"
            />
            {searchResults.length > 0 && (
              <div className="search-results">
                {searchResults.map((item) => (
                  <button
                    key={item.id}
                    className="search-item"
                    onClick={() => setActiveItem(item)}
                  >
                    <img src={item.poster} alt="" />
                    <div>
                      <div>{item.title}</div>
                      <span>
                        {item.year} - {item.type.toUpperCase()} - {item.genre}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
          <button className="btn ghost" onClick={toggleTheme}>
            {state.theme === 'dark' ? 'Light' : 'Dark'} Mode
          </button>
        </div>
      </header>

      <section id="home" className="hero">
        <div className="hero-backdrop" style={{ backgroundImage: `url(${hero.backdrop})` }} />
        <div className="hero-content">
          <div className="hero-tag">{hero.tag}</div>
          <h1>{hero.title}</h1>
          <p>{hero.summary}</p>
          <div className="hero-meta">
            <span>{hero.year}</span>
            <span>{hero.runtime}</span>
            <span>{hero.genre}</span>
            <span className="score">{hero.rating.toFixed(1)}</span>
          </div>
          <div className="hero-actions">
            <button className="btn solid" onClick={() => setActiveItem(hero)}>
              Watch Trailer
            </button>
            <button className="btn ghost" onClick={() => toggleWatchlist(hero.id)}>
              {hasInWatchlist(hero.id) ? 'In My List' : 'Add to My List'}
            </button>
          </div>
        </div>
        <div className="hero-stats">
          <div>
            <span>74%</span>
            Audience Match
          </div>
          <div>
            <span>Top 10</span>
            Global Today
          </div>
          <div>
            <span>4K</span>
            HDR Available
          </div>
        </div>
      </section>

      <section className="section" id="trending">
        <SectionHeader title="Trending Now" subtitle="Cinematic momentum, live on the edge." />
        <Row
          items={trending}
          onOpen={setActiveItem}
          onWatchlist={toggleWatchlist}
          onWatched={toggleWatched}
          onFavorite={toggleFavorite}
          onRate={setRating}
          hasInWatchlist={hasInWatchlist}
          hasWatched={hasWatched}
          hasFavorite={hasFavorite}
          ratings={state.ratings}
        />
      </section>

      <section className="section">
        <SectionHeader title="Hollywood Spotlight" subtitle="Big budget, bigger ambition." />
        <Row
          items={hollywood}
          onOpen={setActiveItem}
          onWatchlist={toggleWatchlist}
          onWatched={toggleWatched}
          onFavorite={toggleFavorite}
          onRate={setRating}
          hasInWatchlist={hasInWatchlist}
          hasWatched={hasWatched}
          hasFavorite={hasFavorite}
          ratings={state.ratings}
        />
      </section>

      <section className="section" id="top">
        <SectionHeader title="Top Rated" subtitle="Critically acclaimed and fiercely loved." />
        <Row
          items={topRated}
          onOpen={setActiveItem}
          onWatchlist={toggleWatchlist}
          onWatched={toggleWatched}
          onFavorite={toggleFavorite}
          onRate={setRating}
          hasInWatchlist={hasInWatchlist}
          hasWatched={hasWatched}
          hasFavorite={hasFavorite}
          ratings={state.ratings}
        />
      </section>

      <section className="section" id="series">
        <SectionHeader title="Popular Series" subtitle="Entire seasons, tracked as one." />
        <Row
          items={popularSeries}
          onOpen={setActiveItem}
          onWatchlist={toggleWatchlist}
          onWatched={toggleWatched}
          onFavorite={toggleFavorite}
          onRate={setRating}
          hasInWatchlist={hasInWatchlist}
          hasWatched={hasWatched}
          hasFavorite={hasFavorite}
          ratings={state.ratings}
        />
      </section>

      <section className="section">
        <SectionHeader title="Recommended for You" subtitle="Built from your watch energy." />
        <Row
          items={recommended}
          onOpen={setActiveItem}
          onWatchlist={toggleWatchlist}
          onWatched={toggleWatched}
          onFavorite={toggleFavorite}
          onRate={setRating}
          hasInWatchlist={hasInWatchlist}
          hasWatched={hasWatched}
          hasFavorite={hasFavorite}
          ratings={state.ratings}
        />
      </section>

      <section className="my-space" id="my-space">
        <div className="my-space-header">
          <div>
            <h2>My Space</h2>
            <p>Track every title that matters. Your data stays local, always.</p>
          </div>
          <button className="btn ghost" onClick={startTour}>
            Replay Tour
          </button>
        </div>
        <div className="stats-grid">
          <StatCard label="Total Watched" value={stats.totalWatched.toString()} />
          <StatCard label="In Watchlist" value={stats.totalWatchlist.toString()} />
          <StatCard label="Favorite Genre" value={stats.favoriteGenre} />
          <StatCard label="Average Rating" value={stats.avgRating} />
        </div>
        <div className="my-space-grid">
          <Shelf
            title="Watchlist"
            items={state.watchlist.map((id) => dataMap.get(id)).filter(Boolean) as MediaItem[]}
            empty="Queue up your next films."
            onOpen={setActiveItem}
            onWatchlist={toggleWatchlist}
            onWatched={toggleWatched}
            onFavorite={toggleFavorite}
            onRate={setRating}
            hasInWatchlist={hasInWatchlist}
            hasWatched={hasWatched}
            hasFavorite={hasFavorite}
            ratings={state.ratings}
          />
          <Shelf
            title="Watched"
            items={state.watched.map((id) => dataMap.get(id)).filter(Boolean) as MediaItem[]}
            empty="Mark a title as watched to build your timeline."
            onOpen={setActiveItem}
            onWatchlist={toggleWatchlist}
            onWatched={toggleWatched}
            onFavorite={toggleFavorite}
            onRate={setRating}
            hasInWatchlist={hasInWatchlist}
            hasWatched={hasWatched}
            hasFavorite={hasFavorite}
            ratings={state.ratings}
          />
          <Shelf
            title="Favorites"
            items={state.favorites.map((id) => dataMap.get(id)).filter(Boolean) as MediaItem[]}
            empty="Tap the heart to keep your forever favorites."
            onOpen={setActiveItem}
            onWatchlist={toggleWatchlist}
            onWatched={toggleWatched}
            onFavorite={toggleFavorite}
            onRate={setRating}
            hasInWatchlist={hasInWatchlist}
            hasWatched={hasWatched}
            hasFavorite={hasFavorite}
            ratings={state.ratings}
          />
        </div>
      </section>

      <section id="help" className="help">
        <div>
          <h2>Help & Onboarding</h2>
          <p>
            CineTrack is local-first. Everything you save stays in your browser. You can reset by
            clearing local storage.
          </p>
          <div className="help-actions">
            <button className="btn solid" onClick={startTour}>
              Start Guided Tour
            </button>
            <button
              className="btn ghost"
              onClick={() => {
                localStorage.removeItem(STORAGE_KEY)
                setState(seedState)
              }}
            >
              Reset Local Data
            </button>
          </div>
        </div>
        <div className="help-panel">
          <div>
            <h3>Quick Actions</h3>
            <ul>
              <li>Add titles to your watchlist.</li>
              <li>Mark watched to unlock stats.</li>
              <li>Rate anything 1-10.</li>
              <li>Favoriting curates recommendations.</li>
            </ul>
          </div>
          <div>
            <h3>Performance</h3>
            <p>Optimized posters, lazy-loading, and smooth animation cues.</p>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div>
          <strong>CineTrack</strong> - Cinematic tracking, no accounts required.
        </div>
        <span>TMDB data source ready - API key stored in .env</span>
      </footer>

      {activeItem && (
        <div className="modal" onClick={() => setActiveItem(null)}>
          <div className="modal-card" onClick={(event) => event.stopPropagation()}>
            <img src={activeItem.poster} alt={activeItem.title} />
            <div>
              <div className="modal-tag">{activeItem.tag}</div>
              <h3>{activeItem.title}</h3>
              <p>{activeItem.summary}</p>
              <div className="modal-meta">
                <span>{activeItem.year}</span>
                <span>{activeItem.runtime}</span>
                <span>{activeItem.genre}</span>
                <span className="score">{activeItem.rating.toFixed(1)}</span>
              </div>
              <div className="modal-actions">
                <button className="btn solid" onClick={() => toggleWatched(activeItem.id)}>
                  {hasWatched(activeItem.id) ? 'Watched' : 'Mark Watched'}
                </button>
                <button className="btn ghost" onClick={() => toggleWatchlist(activeItem.id)}>
                  {hasInWatchlist(activeItem.id) ? 'In My List' : 'Add to List'}
                </button>
                <button className="btn ghost" onClick={() => toggleFavorite(activeItem.id)}>
                  {hasFavorite(activeItem.id) ? 'Favorited' : 'Favorite'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {tourOpen && (
        <div className="tour" onClick={stopTour}>
          <div className="tour-card" onClick={(event) => event.stopPropagation()}>
            <h3>Quick Tour</h3>
            <ol>
              <li>Browse rows to discover new titles.</li>
              <li>Add to watchlist or mark watched instantly.</li>
              <li>Rate to personalize recommendations.</li>
              <li>Track everything in My Space.</li>
            </ol>
            <button className="btn solid" onClick={stopTour}>Finish</button>
          </div>
        </div>
      )}
    </div>
  )
}

type RowProps = {
  items: MediaItem[]
  onOpen: (item: MediaItem) => void
  onWatchlist: (id: string) => void
  onWatched: (id: string) => void
  onFavorite: (id: string) => void
  onRate: (id: string, rating: number) => void
  hasInWatchlist: (id: string) => boolean
  hasWatched: (id: string) => boolean
  hasFavorite: (id: string) => boolean
  ratings: Record<string, number>
}

function Row({
  items,
  onOpen,
  onWatchlist,
  onWatched,
  onFavorite,
  onRate,
  hasInWatchlist,
  hasWatched,
  hasFavorite,
  ratings,
}: RowProps) {
  return (
    <div className="row">
      {items.map((item) => (
        <MovieCard
          key={item.id}
          item={item}
          onOpen={onOpen}
          onWatchlist={onWatchlist}
          onWatched={onWatched}
          onFavorite={onFavorite}
          onRate={onRate}
          hasInWatchlist={hasInWatchlist(item.id)}
          hasWatched={hasWatched(item.id)}
          hasFavorite={hasFavorite(item.id)}
          rating={ratings[item.id]}
        />
      ))}
    </div>
  )
}

type MovieCardProps = {
  item: MediaItem
  onOpen: (item: MediaItem) => void
  onWatchlist: (id: string) => void
  onWatched: (id: string) => void
  onFavorite: (id: string) => void
  onRate: (id: string, rating: number) => void
  hasInWatchlist: boolean
  hasWatched: boolean
  hasFavorite: boolean
  rating?: number
}

function MovieCard({
  item,
  onOpen,
  onWatchlist,
  onWatched,
  onFavorite,
  onRate,
  hasInWatchlist,
  hasWatched,
  hasFavorite,
  rating,
}: MovieCardProps) {
  return (
    <article className="card">
      <button className="card-poster" onClick={() => onOpen(item)}>
        <img src={item.poster} alt={item.title} loading="lazy" />
        <div className="card-badges">
          <span>{item.tag}</span>
          <span>{item.type.toUpperCase()}</span>
        </div>
      </button>
      <div className="card-body">
        <div>
          <h3>{item.title}</h3>
          <p>
            {item.year} - {item.runtime}
          </p>
          <span>{item.genre}</span>
        </div>
        <div className="card-actions">
          <button className={hasInWatchlist ? 'pill active' : 'pill'} onClick={() => onWatchlist(item.id)}>
            {hasInWatchlist ? 'In List' : 'My List'}
          </button>
          <button className={hasWatched ? 'pill active' : 'pill'} onClick={() => onWatched(item.id)}>
            {hasWatched ? 'Watched' : 'Watch'}
          </button>
          <button className={hasFavorite ? 'pill active' : 'pill'} onClick={() => onFavorite(item.id)}>
            {hasFavorite ? 'Fav' : 'Fav'}
          </button>
        </div>
        <div className="rating">
          {[1, 2, 3, 4, 5].map((value) => (
            <button
              key={value}
              className={rating && rating / 2 >= value ? 'star on' : 'star'}
              onClick={() => onRate(item.id, value * 2)}
              aria-label={`Rate ${value * 2} out of 10`}
            >
              *
            </button>
          ))}
          <span>{rating ?? item.rating.toFixed(1)}</span>
        </div>
      </div>
    </article>
  )
}

function SectionHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="section-header">
      <div>
        <h2>{title}</h2>
        <p>{subtitle}</p>
      </div>
      <button className="btn ghost">See all</button>
    </div>
  )
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="stat">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  )
}

type ShelfProps = RowProps & {
  title: string
  empty: string
}

function Shelf({ title, empty, items, ...rest }: ShelfProps) {
  return (
    <div className="shelf">
      <div className="shelf-header">
        <h3>{title}</h3>
        <span>{items.length} items</span>
      </div>
      {items.length === 0 ? (
        <div className="empty">{empty}</div>
      ) : (
        <div className="row compact">
  {items.map((item) => (
    <MovieCard
      key={item.id}
      item={item}
      onOpen={rest.onOpen}
      onWatchlist={rest.onWatchlist}
      onWatched={rest.onWatched}
      onFavorite={rest.onFavorite}
      onRate={rest.onRate}
      hasInWatchlist={rest.hasInWatchlist(item.id)}
      hasWatched={rest.hasWatched(item.id)}
      hasFavorite={rest.hasFavorite(item.id)}
      rating={rest.ratings[item.id]}
    />
  ))}
</div>

      )}
    </div>
  )
}

export default App

