import React from 'react'

const projects = [
  { title: 'Project One', description: 'A cool project', link: '#' },
  { title: 'Project Two', description: 'Another project', link: '#' },
]

export default function App() {
  return (
    <div className="container">
      <header className="header">
        <h1>Rehaan — Developer</h1>
        <nav>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section className="hero">
        <h2>Hi, I'm Rehaan</h2>
        <p>Frontend developer building accessible, responsive web apps.</p>
        <a className="cta" href="#contact">Get in touch</a>
      </section>

      <section id="about" className="about">
        <h3>About Me</h3>
        <p>I'm a developer who loves building web apps with React and modern tooling.</p>
      </section>

      <section id="projects" className="projects">
        <h3>Projects</h3>
        <div className="grid">
          {projects.map((p, i) => (
            <article key={i} className="card">
              <h4>{p.title}</h4>
              <p>{p.description}</p>
              <a href={p.link}>View</a>
            </article>
          ))}
        </div>
      </section>

      <section id="contact" className="contact">
        <h3>Contact</h3>
        <form onSubmit={(e) => { e.preventDefault(); alert('Message sent (demo)') }}>
          <input type="text" placeholder="Your name" required />
          <input type="email" placeholder="Your email" required />
          <textarea placeholder="Message" required></textarea>
          <button type="submit">Send</button>
        </form>
      </section>

      <footer className="footer">
        <p>© {new Date().getFullYear()} Rehaan</p>
      </footer>
    </div>
  )
}
