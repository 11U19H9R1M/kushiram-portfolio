import { useEffect, useMemo, useState } from 'react'
import { ArrowUpRight, CalendarDays, Code2, ExternalLink, GitFork, MapPin, RefreshCw, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageIntro } from '../components/PageIntro.jsx'
import { Reveal } from '../components/Reveal.jsx'
import { profile, projects } from '../data/portfolio.js'

function formatDate(date) {
  if (!date) return 'Date unavailable'
  const value = new Date(date)
  return Number.isNaN(value.getTime()) ? 'Date unavailable' : new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric' }).format(value)
}

export function GitHubPage() {
  const [snapshot, setSnapshot] = useState({ loading: true, error: '', user: null, repositories: [] })
  const [refreshToken, setRefreshToken] = useState(0)
  const repositoriesByLanguage = useMemo(() => {
    const counts = new Map()
    snapshot.repositories.forEach((repository) => {
      if (repository.language) counts.set(repository.language, (counts.get(repository.language) ?? 0) + 1)
    })
    return [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5)
  }, [snapshot.repositories])

  useEffect(() => {
    const controller = new AbortController()
    const headers = { Accept: 'application/vnd.github+json' }

    Promise.all([
      fetch(`https://api.github.com/users/${profile.githubUsername}`, { headers, signal: controller.signal }),
      fetch(`https://api.github.com/users/${profile.githubUsername}/repos?sort=updated&per_page=100`, { headers, signal: controller.signal }),
    ])
      .then(async ([userResponse, repositoriesResponse]) => {
        if (!userResponse.ok || !repositoriesResponse.ok) throw new Error('GitHub is temporarily unavailable or has limited this request.')
        const [user, repositories] = await Promise.all([userResponse.json(), repositoriesResponse.json()])
        const projects = Array.isArray(repositories) ? repositories.filter((repository) => !repository.fork && !repository.archived) : []
        setSnapshot({ loading: false, error: '', user, repositories: projects.slice(0, 6) })
      })
      .catch((error) => {
        if (error.name !== 'AbortError') setSnapshot({ loading: false, error: error.message, user: null, repositories: [] })
      })

    return () => controller.abort()
  }, [refreshToken])

  const shownProjects = snapshot.repositories.length ? snapshot.repositories.length : projects.length

  return (
    <>
      <PageIntro index="10" route="github" title={<>CODE<br /><span>PROFILE.</span></>} description="A live snapshot of public repositories and activity from Kushiram’s GitHub profile." />
      <section className="section-pad profile-showcase-section github-showcase-section" data-scroll-signal data-signal-name="github profile dashboard">
        <div className="page-shell">
          <Reveal className="github-profile-card">
            <div className="github-identity">
              {snapshot.user?.avatar_url
                ? <img className="github-avatar" src={snapshot.user.avatar_url} alt={`${snapshot.user.login} profile avatar`} />
                : <div className="github-avatar github-avatar-fallback" aria-hidden="true"><Code2 size={42} /></div>}
              <div>
                <p className="eyebrow-code">// GITHUB / PUBLIC PROFILE</p>
                <h2>{snapshot.user?.name || profile.name}</h2>
                <p className="github-handle">@{snapshot.user?.login || profile.githubUsername}</p>
                <p className="github-bio">{snapshot.user?.bio || profile.objective}</p>
                <div className="profile-meta-line">
                  <span><MapPin size={14} aria-hidden="true" />{snapshot.user?.location || 'India'}</span>
                  {snapshot.user?.created_at && <span><CalendarDays size={14} aria-hidden="true" />Member since {formatDate(snapshot.user.created_at)}</span>}
                </div>
              </div>
            </div>
            <div className="github-profile-actions">
              <span className={`profile-live-status${snapshot.loading ? ' is-loading' : snapshot.error ? ' has-error' : ''}`}><i />{snapshot.loading ? 'FETCHING PUBLIC DATA' : snapshot.error ? 'SNAPSHOT UNAVAILABLE' : 'PUBLIC PROFILE LOADED'}</span>
              <a className="button button-primary" href={profile.links.github} target="_blank" rel="noreferrer">Open GitHub <ExternalLink size={15} aria-hidden="true" /></a>
              {snapshot.error && <button className="profile-refresh-button" type="button" onClick={() => { setSnapshot((current) => ({ ...current, loading: true, error: '' })); setRefreshToken((value) => value + 1) }}><RefreshCw size={13} aria-hidden="true" /> Retry snapshot</button>}
            </div>
          </Reveal>

          <div className="github-metrics-grid" aria-label="GitHub profile statistics">
            <Reveal as="article" delay={50}><span>PUBLIC REPOSITORIES</span><b>{snapshot.loading ? '…' : snapshot.user ? snapshot.user.public_repos : '—'}</b><small>{snapshot.user ? 'From GitHub profile' : 'Live data unavailable'}</small></Reveal>
            <Reveal as="article" delay={100}><span>FOLLOWERS</span><b>{snapshot.loading ? '…' : snapshot.user ? snapshot.user.followers : '—'}</b><small>{snapshot.user ? 'From GitHub profile' : 'Live data unavailable'}</small></Reveal>
            <Reveal as="article" delay={150}><span>FOLLOWING</span><b>{snapshot.loading ? '…' : snapshot.user ? snapshot.user.following : '—'}</b><small>{snapshot.user ? 'From GitHub profile' : 'Live data unavailable'}</small></Reveal>
            <Reveal as="article" delay={200}><span>PORTFOLIO PROJECTS</span><b>{String(shownProjects).padStart(2, '0')}</b><small>Project case studies here</small></Reveal>
          </div>

          <div className="github-lower-grid">
            <section className="github-repo-section" aria-labelledby="github-repos-title" data-scroll-signal data-signal-name="public repositories">
              <div className="profile-section-heading"><div><p className="eyebrow-code">// RECENT PUBLIC WORK</p><h2 id="github-repos-title">Repository feed<span>.</span></h2></div><a href={`${profile.links.github}?tab=repositories`} target="_blank" rel="noreferrer">All repositories <ArrowUpRight size={14} /></a></div>
              {snapshot.loading && <p className="github-feed-message" role="status">Connecting to the public GitHub API…</p>}
              {snapshot.error && <p className="github-feed-message is-error" role="status">{snapshot.error} The external profile link remains available above.</p>}
              {!snapshot.loading && !snapshot.error && snapshot.repositories.length === 0 && <p className="github-feed-message">No public repositories were returned yet. Open GitHub to browse the profile directly.</p>}
              {snapshot.repositories.length > 0 && <div className="github-repo-grid">{snapshot.repositories.map((repository, index) => (
                <Reveal as="article" className="github-repo-card" delay={index * 45} key={repository.id}>
                  <header><Code2 size={17} aria-hidden="true" /><span>{repository.private ? 'PRIVATE' : 'PUBLIC'}</span><a href={repository.html_url} target="_blank" rel="noreferrer" aria-label={`Open ${repository.name} on GitHub`}><ArrowUpRight size={16} /></a></header>
                  <h3><a href={repository.html_url} target="_blank" rel="noreferrer">{repository.name}</a></h3>
                  <p>{repository.description || 'No repository description has been added yet.'}</p>
                  <footer><span>{repository.language && <><i className="language-dot" />{repository.language}</>}</span><span><Star size={13} aria-hidden="true" />{repository.stargazers_count}</span><span><GitFork size={13} aria-hidden="true" />{repository.forks_count}</span><small>UPDATED {formatDate(repository.updated_at).toUpperCase()}</small></footer>
                </Reveal>
              ))}</div>}
            </section>

            <aside className="github-language-panel">
              <p className="eyebrow-code">// PUBLIC REPOSITORY MIX</p>
              <h2>Languages<br />in the feed<span>.</span></h2>
              {snapshot.loading && <p>Language data loads with the repository feed.</p>}
              {!snapshot.loading && repositoriesByLanguage.length > 0 && <ul>{repositoriesByLanguage.map(([language, count]) => <li key={language}><span>{language}</span><b>{count} repo{count === 1 ? '' : 's'}</b></li>)}</ul>}
              {!snapshot.loading && repositoriesByLanguage.length === 0 && <p>Language data will appear here when public repositories are available.</p>}
              <Link to="/projects">Explore portfolio case studies <ArrowUpRight size={14} /></Link>
            </aside>
          </div>
          <div className="profile-route-footer"><Link to="/linkedin">Continue to the LinkedIn profile <ArrowUpRight size={15} /></Link><span>LIVE SNAPSHOT / PROVIDED BY GITHUB API</span></div>
        </div>
      </section>
    </>
  )
}
