function Certifications() {
  const certs = [
    "Full Stack Development with Django",
    "Python Fundamentals",
    "Data Structures in C",
    "Advanced C Programming",
    "Java Internship Certification",
  ];

  return (
    <section className="section">
      <h2>Certifications</h2>

      <div className="skills-grid">
        {certs.map((cert) => (
          <div className="skill-card" key={cert}>
            {cert}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Certifications;
