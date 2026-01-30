import React from 'react'

export default function Projects() {
  const demoProjects = [
    { id: 1, title: 'Portfolio Site', desc: 'This site built with React + Vite.' },
    { id: 2, title: 'Todo App', desc: "A minimal todo app with local state." }
  ]

  return (
    <section className="projects container">
      <h2>Projects</h2>
      <div className="project-list">
        {demoProjects.map(p => (
          <article key={p.id} className="project-card">
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
