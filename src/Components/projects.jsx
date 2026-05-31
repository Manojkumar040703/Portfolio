function Projects() {
  const projects = [
    {
      title: "AI Career Assistant",
      desc: "AI-powered platform that helps users identify career paths, required skills, and learning resources.",
      tech: "Python, Django, AI",
      github: "https://github.com/Manojkumar040703",
    },
    {
      title: "Expense Tracker",
      desc: "Track daily expenses, categorize spending, and monitor budgets efficiently.",
      tech: "Python, Django, SQLite,HTML,Css,JavaScript",
      github: "https://github.com/Manojkumar040703",
    },
   
    {
     title: "Online Voting System",
     desc: "A secure voting system developed using Python that allows users to cast     votes   digitally, manage candidates, and generate voting results efficiently.",
     tech: "Python",
     github: "https://github.com/Manojkumar040703",
    },

    {
  title: "Cyber Crime Reporting Platform",
  desc: "Secure platform that allows users to report cybercrime incidents and track complaint status.",
  tech: "Python, Django, MongoDB,Html,Css,Javascript",
  github: "https://github.com/Manojkumar040703",
},


  ];

  return (
    <section id="projects" className="section">
      <h2>Projects</h2>

      <div className="project-grid">
        {projects.map((project) => (
          <div className="project-card" key={project.title}>
            <h3>{project.title}</h3>

            <p>{project.desc}</p>

            <p>
              <strong>Tech:</strong> {project.tech}
            </p>

            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
            >
              <button className="btn-primary">
                GitHub
              </button>
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
