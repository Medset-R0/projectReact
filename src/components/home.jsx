export default function Home() {
  return (
    <section className="editor">
      <div className="editor-bar"><i></i><i></i><i></i><span>richard.jsx</span></div>
      <div className="editor-body">
        <h1>Hi, I'm Richard.</h1>
        <p>I'm a web developer and one of the founders of DigitalEvolution S.A., a company I started with four friends from our CFGS studies.</p>
        <p>I build websites that are clear to use, from booking systems to small browser games.</p>
        <div className="actions d-flex flex-wrap gap-2">
          <a className="btn btn-portfolio" href="#projects">See my projects</a>
          <a className="btn btn-portfolio" href="#contact">Work with us</a>
        </div>
      </div>
    </section>
  );
}
