export default function ProjectCard({ project, onOpen }) {
  const links = [["Source", project.source, "code-xml"], ["Docs", project.docs, "book-open-text"]];
  return (
    <div style={{ "--accent": project.accent }}>
      <main role="button" tabIndex="0" onClick={onOpen} onKeyDown={(e) => e.key === "Enter" && onOpen()}>
        {project.image ? <img src={"img/" + project.image} alt="" /> : <span></span>}
        <small className="year">{project.year}</small>
        <span>
          <b>{project.name}</b>
          <p>{project.description}</p>
        </span>
      </main>
      <aside>
        {links.map(([label, url, icon]) => (
          <a key={label} href={url || undefined} target="_blank" rel="noreferrer">
            {label}<i className={"masked-icon icon-" + icon}></i>
          </a>
        ))}
      </aside>
    </div>
  );
}
