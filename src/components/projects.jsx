import { useState, useEffect } from "react";
import ProjectCard from "./projectCard.jsx";
import Dialog from "./dialog.jsx";

const dateKey = (year = "") => {
  const [start, end = start] = year.split("-");
  return [end === "Ongoing" ? 9999 : Number(end) || 0, Number(start) || 0];
};
const byName = (a, b) => a.name.localeCompare(b.name, undefined, { numeric: true });
const byDate = (a, b) => {
  const [endA, startA] = dateKey(a.year);
  const [endB, startB] = dateKey(b.year);
  return endA - endB || startA - startB;
};

const orders = {
  "date-desc": ["Newest first", (a, b) => byDate(b, a) || byName(a, b)],
  "date-asc": ["Oldest first", (a, b) => byDate(a, b) || byName(a, b)],
  "name-asc": ["Name A-Z", byName],
  "name-desc": ["Name Z-A", (a, b) => byName(b, a)],
};

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [selected, setSelected] = useState(null);
  const [year, setYear] = useState("all");
  const [order, setOrder] = useState("date-desc");

  useEffect(() => {
    fetch("data/projects.json")
      .then((res) => res.json())
      .then(setProjects)
      .catch((error) => console.error(error));
  }, []);

  const years = [...new Set(projects.map((p) => p.year).filter(Boolean))]
    .sort((a, b) => byDate({ year: b }, { year: a }));
  const visible = projects
    .filter((p) => year === "all" || p.year === year)
    .sort(orders[order][1]);

  return (
    <div>
      <div className="d-flex flex-wrap justify-content-center gap-3 mb-4">
        <label className="d-flex align-items-center gap-2">
          Year
          <select className="form-select w-auto" value={year} onChange={(e) => setYear(e.target.value)}>
            <option value="all">All years</option>
            {years.map((y) => <option key={y} value={y}>{y}</option>)}
          </select>
        </label>
        <label className="d-flex align-items-center gap-2">
          Sort by
          <select className="form-select w-auto" value={order} onChange={(e) => setOrder(e.target.value)}>
            {Object.entries(orders).map(([key, [label]]) => <option key={key} value={key}>{label}</option>)}
          </select>
        </label>
      </div>
      <section className="projects row row-cols-1 row-cols-md-2 gx-0">
        {visible.map((p) => <ProjectCard key={p.id} project={p} onOpen={() => setSelected(p)} />)}
      </section>
      {selected && <Dialog project={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
