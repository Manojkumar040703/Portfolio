function Skills() {

  const skills = [
    "Python",
    "JavaScript",
    "Django",
    "HTML",
    "CSS",
    "SQL",
    "Pandas",
    "Numpy",
    "Matplotlib",
    "SQLite",
    "Git",
    "GitHub",
    "Linux",
    "Supabase"
  ];

  return (
    <section id="skills" className="section dark">

      <h2>Technical Skills</h2>

      <div className="skills-grid">

        {skills.map((skill) => (
          <div className="skill-card" key={skill}>
            {skill}
          </div>
        ))}

      </div>

    </section>
  );
}

export default Skills;
