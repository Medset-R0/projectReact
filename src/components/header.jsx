const tabs = [["home", "Home"], ["projects", "Projects"], ["newsletter", "Newsletter"], ["contact", "Contact"]];
const socials = [["linkedin", "https://www.linkedin.com"], ["github", "https://github.com"]];

export default function Header({ view }) {
  return (
    <header className="d-flex flex-column gap-3 w-100">
      <section className="info d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2">
        <div className="identity text-center text-sm-start">
          <span className="d-flex flex-column">
            <b>Richard Exposito</b>
            <p>Web developer at DigitalEvolution S.A.</p>
          </span>
        </div>
        <aside className="socials d-flex gap-2 p-2">
          {socials.map(([name, url]) => (
            <a key={name} href={url} target="_blank" rel="noreferrer" aria-label={name} data-variant={name} className="d-flex justify-content-center align-items-center">
              <i className={"masked-icon icon-" + name}></i>
            </a>
          ))}
        </aside>
      </section>

      <section className="chips d-flex flex-column flex-md-row gap-3">
        <a className="d-flex justify-content-between align-items-center gap-2 w-100" href="mailto:richardexposito04@gmail.com">
          <span className="d-flex align-items-center gap-1"><i className="masked-icon icon-mail"></i>E-mail</span>
          <p>richardexposito04@gmail.com</p>
        </a>
        <a className="d-flex justify-content-between align-items-center gap-2 w-100">
          <span className="d-flex align-items-center gap-1"><i className="masked-icon icon-clock"></i>Timezone</span>
          <p>UTC+1</p>
        </a>
      </section>

      <nav className="tabs nav nav-pills nav-fill gap-1 p-1">
        {tabs.map(([id, label]) => (
          <a key={id} href={"#" + id} className={"nav-link" + (view === id ? " active" : "")} aria-current={view === id ? "page" : undefined}>{label}</a>
        ))}
      </nav>
    </header>
  );
}
