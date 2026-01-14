export default function ProjectCard({ project }) {
  return (
    <div className="project-card">
      <h3>{project.title}</h3>
      <p>{project.description}</p>

      <div className="tags">
        {project.tags.map((tag, index) => (
          <span key={index} className="tag">
            {tag}
          </span>
        ))}
      </div>

      <a
        href={project.file}
        target="_blank"
        rel="noopener noreferrer"
        className="btn secondary"
      >
        View Report
      </a>
    </div>
  );
}
