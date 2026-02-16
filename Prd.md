product:
  name: CineTrack
  version: "1.0"
  type: OTT-style Movie & TV Catalog + Tracker
  platform: Web
  responsive: true
  target_audience: Film enthusiasts (16+)
  storage: Local-only (no login required)
  theme:
    default: dark
    supports_light_mode: true

vision:
  description: >
    OTT-inspired movie discovery and tracking platform that combines
    cinematic browsing, personal tracking, and discovery.
  combines:
    - Cinematic browsing (like Netflix)
    - Personal tracking (like Letterboxd)
    - Discovery engine (like IMDb)
  excludes:
    - Streaming
    - Accounts
    - Social feeds
    - Backend complexity
  positioning:
    imdb: Information
    letterboxd: Logging
    netflix: Streaming
    cinetrack: Interactive Cinematic Tracking Platform

value_proposition:
  capabilities:
    - Discover trending movies and TV shows
    - Track watchlist
    - Mark watched content
    - Build favorites
    - View personal statistics
    - Receive lightweight recommendations
  friction: None (no signup required)
  storage_method: Local browser storage

content_scope:
  included:
    - Movies (Hollywood prioritized)
    - International cinema
    - TV series (entire series tracking only)
    - Documentaries
    - Award-winning films
  data_source:
    provider: TMDB
    multi_search: true

routes:
  - path: "/"
    description: Homepage (OTT layout)
  - path: "/movie/[id]"
    description: Movie detail page
  - path: "/tv/[id]"
    description: TV detail page
  - path: "/my-space"
    description: Dashboard
  - path: "/help"
    description: Help and onboarding

components:
  layout:
    - Navbar
    - HeroBanner
    - ContentRow
    - MovieCard
    - DetailModal
    - Footer
  functional:
    - AddToListButton
    - MarkWatchedButton
    - FavoriteButton
    - RatingSelector
    - ThemeToggle
    - OnboardingModal
    - TooltipGuide
  dashboard:
    - StatsOverview
    - WatchlistGrid
    - WatchedTimeline
    - GenreChart
    - EmptyStateCard

state_management:
  library: Zustand
  storage_model:
    version: "1.0"
    watchlist: []
    watched: []
    favorites: []
    ratings: {}
    hasSeenOnboarding: true
    theme: dark
  rules:
    - Persist after every state update
    - Use version-controlled schema
    - Reset gracefully if storage corrupted
    - Prevent duplicate entries
    - Moving to watched removes from watchlist

features:
  homepage:
    hero_banner: Trending spotlight
    sections:
      - Trending
      - Hollywood Spotlight
      - Top Rated
      - Popular Series
      - Recommended (basic logic)
    responsive: true
    transitions: Smooth animations

  search:
    type: Multi-type (movie + TV)
    debounced: true
    live_dropdown: true
    keyboard_accessible: true

  tracking_actions:
    actions:
      - Add to My List
      - Mark as Watched
      - Favorite
      - Rate (1–10)
    logic:
      - No duplicates
      - Instant UI feedback
      - Persist after refresh

  dashboard:
    overview:
      - Total Watched
      - Total In Watchlist
      - Favorite Genre
      - Average Rating
    sections:
      - Watchlist (grid)
      - Watched (timeline)
      - Favorites (grid)

  theme_system:
    default: dark
    light_toggle: true
    persistent: true
    no_flash_on_reload: true

  onboarding:
    first_visit:
      - Welcome modal
      - Optional guided tour
    accessible_anytime:
      - Help page
      - Replay tour button
    storage_flag: hasSeenOnboarding

responsive_strategy:
  desktop:
    - Hover interactions
    - Expanded hero banner
    - Horizontal scroll rows
  mobile:
    - Swipeable rows
    - Tap interactions
    - Condensed hero
    - Optional bottom navigation
  breakpoints:
    - 640px
    - 768px
    - 1024px
    - 1280px

performance_requirements:
  lighthouse_score_minimum: 85
  requirements:
    - Lazy-loaded images
    - Optimized poster sizes
    - No blocking animations
    - No console errors
    - Fast first contentful paint

ux_rules:
  - Every button provides feedback
  - No dead clicks
  - No modal stacking
  - Onboarding does not repeat automatically
  - No data loss on refresh
  - Intentional empty states

out_of_scope:
  - User accounts
  - Backend database
  - Social feeds
  - Reviews or comments
  - Public profiles
  - Cross-device sync
  - Streaming links

launch_criteria:
  - Mobile works flawlessly
  - Desktop hover interactions smooth
  - Add/remove logic stable
  - Dashboard stats accurate
  - Theme persists correctly
  - Onboarding triggers only once
  - No console warnings
  - No layout breakpoints fail

document:
  title: CineTrack PRD
  version: "1.0"
  status: Production Ready

VITE_TMDB_API_KEY=0431f0cff720c4dd6df18d42e25c3acb