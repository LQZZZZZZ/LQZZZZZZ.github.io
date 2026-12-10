import { sortedNewsItems } from "./news-data";
import NewsList from "./NewsList";
import ResearchTimeline from "./ResearchTimeline";
import ContactCard from "./ContactCard";
import EducationExperience from "./EducationExperience";
import ServiceHonors from "./ServiceHonors";
import "./home.css";

export default function Home() {
  return (
    <main className="home-page">
      <h1 className="visually-hidden">Qizhe Li — Academic Homepage</h1>
      <section className="home-about" id="about" aria-label="About me">
        <dl className="home-intro">
          <div className="intro-row">
            <dt><span aria-hidden="true">🎓</span> Education:</dt>
            <dd>
              <p>I am a Ph.D. student in Computer and Information Engineering at The Chinese University of Hong Kong,
                Shenzhen, advised by <a href="https://sites.google.com/view/guangxuzhu/home" target="_blank" rel="noreferrer">Prof. Guangxu Zhu</a>.{' '}
                My Ph.D. training is jointly provided by CUHK-Shenzhen, the Shenzhen Research Institute of Big Data (SRIBD),
                and the Shenzhen International Center for Industrial and Applied Mathematics (SICIAM).</p>
            </dd>
          </div>
          <div className="intro-row">
            <dt><span aria-hidden="true">🔬</span> Research:</dt>
            <dd>
              <p>I work on <span className="intro-keyword">intelligent networks and AI-RAN</span>, exploring how machine learning,{' '}
                <span className="intro-keyword">large language models and agents</span> can advance wireless network intelligence.{' '}
                My earlier work focused on uncertainty quantification, sensitivity analysis, and surrogate-based optimization.
                I also review for communications conferences and journals. <a href="/service/">Service details →</a></p>
            </dd>
          </div>
          <div className="intro-row">
            <dt><span aria-hidden="true">🎾</span> Beyond Research:</dt>
            <dd><p>Outside research, I enjoy playing tennis and photography.</p></dd>
          </div>
          <div className="intro-row">
            <dt><span aria-hidden="true">🤝</span> Contact:</dt>
            <dd><p>I am happy to connect, exchange ideas, and collaborate on intelligent networks and AI-driven systems.{' '}
              <a className="intro-contact" href="#contact">Get in touch <span aria-hidden="true">→</span></a></p></dd>
          </div>
        </dl>
      </section>

      <section className="home-section" id="news" aria-labelledby="news-title">
        <div className="section-title-row">
          <h2 id="news-title">🔥 News</h2>
          <a href="/news/">All news</a>
        </div>
        <NewsList items={sortedNewsItems.slice(0, 10)} />
      </section>

      <section className="home-section home-publications" id="publications" aria-labelledby="publications-title">
        <div className="section-title-row">
          <h2 id="publications-title">📝 Publications</h2>
          <a href="/publications/">All publications →</a>
        </div>
        <ResearchTimeline />
      </section>

      <EducationExperience />

      <ServiceHonors />

      <ContactCard />

      <details className="research-taste">
        <summary>Research Taste</summary>
        <p>Which problems are merely technically feasible—and which ones truly matter?</p>
        <p>Which incremental change actually alters the nature of the problem?</p>
        <p>Which question could allow a reviewer to puncture the whole argument?</p>
        <p>So what? · Why now? · Why is the existing solution insufficient? · What changes after your method succeeds?</p>
      </details>
      <footer><span>© 2026 Qizhe Li</span><a href="/interesting/">Something Interesting →</a></footer>
    </main>
  );
}
