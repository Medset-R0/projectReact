import { useEffect, useRef } from "react";

export default function Dialog({ project, onClose }) {
  const ref = useRef(null);
  useEffect(() => { if (!ref.current.open) ref.current.showModal(); }, []);

  return (
    <dialog ref={ref} onClose={onClose} className="project-dialog" style={{ borderColor: project.accent }}>
      <h2>{project.name}</h2>
      <p>{project.description}</p>
      <p>Developed: {project.year}</p>
      <button className="btn btn-light" onClick={onClose}>Close</button>
    </dialog>
  );
}
