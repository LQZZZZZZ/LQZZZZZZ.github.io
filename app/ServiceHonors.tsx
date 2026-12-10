export default function ServiceHonors({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  return (
      <section className={standalone ? "section page-section" : "home-section"} id="awards" aria-labelledby="awards-title">
        <Heading id="awards-title">🏅 Service &amp; Honors</Heading>
        <div className="service-honors-group">
          <h3>Academic Service</h3>
          <dl className="reviewing-details">
            <div><dt>Conference Reviewer</dt><dd><ul>
              <li>IEEE WCNC 2024</li>
              <li>IEEE PIMRC 2025</li>
              <li>IEEE ICC 2026</li>
              <li>AAAI 2027 Workshop AI4TS: AI for Time Series Analysis</li>
            </ul></dd></div>
            <div><dt>Journal Reviewer</dt><dd><ul>
              <li>Journal of Nanjing University of Posts and Telecommunications</li>
              <li>Journal of Electronics &amp; Information Technology</li>
              <li>IEEE Journal on Selected Areas in Communications (JSAC) — 2026 special issue on agentic AI</li>
            </ul></dd></div>
          </dl>
        </div>
        <div className="service-honors-group">
          <h3>Honors &amp; Awards</h3>
        <ul className="awards-list">
          <li><strong>Ph.D. Scholarship (Gold Award)</strong>, Shenzhen Research Institute of Big Data</li>
          <li><strong>First Prize</strong>, 2026 Greater Bay Area Graduate Research Forum <span className="award-year">(Oct. 2026)</span></li>
          <li><strong>First-Class Graduate Scholarship</strong>, Sun Yat-sen University <span className="award-year">(2021–2023, consecutive academic years)</span></li>
          <li><strong>Xu Zhongwei Scholarship</strong>, Sun Yat-sen University</li>
          <li><strong>Third Prize, Graduate Division</strong>, 12th MathorCup University Mathematical Modeling Challenge</li>
          <li><strong>Second Prize</strong>, 2nd National College Mathematics Ability Challenge</li>
        </ul>
        </div>
      </section>
  );
}
