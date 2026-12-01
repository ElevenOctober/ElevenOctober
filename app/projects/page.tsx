import type { Metadata } from 'next'
import Link from 'next/link'
import DocumentHeader from '@/components/document-header'
import { contributions } from '@/content/contributions'
import { projects } from '@/content/projects'

export const metadata: Metadata = {
  title: 'Solutions',
  description: 'Open engineering projects and open-source contributions with published validation, limitations, and public records.',
}

export default function ProjectsIndex() {
  return (
    <main className="document-page">
      <DocumentHeader />
      <section className="document-shell">
        <span className="section-index">11 OCTOBER / SOLUTIONS</span>
        <h1>Builds with<br />a public record.</h1>
        <p className="document-lead">Solutions appear here after testing, with their source problem, failures, limitations, and code.</p>
        {projects.length ? (
          <ol className="publication-list">
            {projects.map((project) => <li key={project.id}><Link href={'/projects/' + project.slug}><span className="publication-meta">{project.id} / {project.status} / {project.date}</span><span className="publication-title">{project.title}</span><span className="publication-summary">Problem: {project.problemId}</span></Link></li>)}
          </ol>
        ) : (
          <div className="document-empty"><span className="status-point" aria-hidden="true" /><p>NO COMPLETED PROJECTS PUBLISHED YET</p><span>Completed project orbits are generated from published records.</span></div>
        )}
        <section className="contribution-section" aria-labelledby="contributions-title">
          <span className="section-index">11 OCTOBER / OPEN SOURCE</span>
          <h2 id="contributions-title" className="contribution-heading">Open source contributions</h2>
          <ol className="publication-list contribution-list">
            {contributions.map((contribution) => (
              <li key={contribution.articleId}>
                <article className="contribution-card">
                  <div className="contribution-heading-group">
                    <span className="publication-meta">{contribution.articleId} / {contribution.project.toUpperCase()}</span>
                    <h3 className="publication-title">{contribution.title}</h3>
                  </div>
                  <p className="publication-summary">{contribution.summary}</p>
                  <div className="contribution-facts">
                    <p><span>STATUS</span> {contribution.status}</p>
                    {contribution.articleDate && <p><span>ARTICLE</span> {contribution.articleDate}</p>}
                  </div>
                  <nav className="contribution-links" aria-label={`${contribution.articleId} contribution links`}>
                    {contribution.links.map((item) => (
                      <a className="text-action" href={item.href} target="_blank" rel="noreferrer" key={item.href}>{item.label} <span aria-hidden="true">↗</span></a>
                    ))}
                  </nav>
                </article>
              </li>
            ))}
          </ol>
        </section>
        <Link className="text-action document-back" href="/#solutions">Return to the orbit <span aria-hidden="true">↗</span></Link>
      </section>
      <footer className="document-footer"><span>11 OCTOBER</span><span>REAL PROBLEMS. OPEN ENGINEERING.</span></footer>
    </main>
  )
}
