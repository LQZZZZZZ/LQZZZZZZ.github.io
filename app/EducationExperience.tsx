const experience = [
  {
    period: "2015–2019",
    institution: "East China Jiaotong University",
    label: "ECJTU",
    role: "B.Sc. · Information & Computing Science",
    logo: "/institutions/east-china-jiaotong-university.png",
    logoClass: "",
  },
  {
    period: "2020–2023",
    institution: "Sun Yat-sen University",
    label: "Sun Yat-sen University",
    role: "M.Sc. · Mathematics",
    logo: "/institutions/sun-yat-sen-university.png",
    logoClass: "",
  },
  {
    period: "2023–2024",
    institution: "ICBC Software Development Center, Guangzhou",
    label: "ICBC · Guangzhou",
    role: "Financial Technology Manager",
    logo: "https://upload.wikimedia.org/wikipedia/commons/3/3f/ICBC_China_logo.svg",
    logoClass: "experience-logo-icbc",
  },
  {
    period: "2024–Present",
    institution: "The Chinese University of Hong Kong, Shenzhen",
    label: "CUHK-Shenzhen",
    role: "Ph.D. · Computer & Information Engineering",
    logo: "/institutions/cuhk-shenzhen.png",
    logoClass: "experience-logo-cuhk",
  },
  {
    period: "Since 2024",
    institution: "Shenzhen Research Institute of Big Data",
    label: "SRIBD",
    role: "Joint Ph.D. Training · SRIBD & SICIAM",
    logo: "/institutions/sribd.png",
    logoClass: "experience-logo-sribd",
  },
  {
    period: "Nov. 2026–Present",
    institution: "Huawei",
    label: "Huawei",
    role: "Intern",
    logo: "/institutions/huawei.svg",
    logoClass: "experience-logo-huawei",
  },
];

export default function EducationExperience({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  return (
      <section className={standalone ? "section page-section" : "home-section"} id="education" aria-labelledby="education-title">
        <Heading id="education-title">🎓 Education &amp; Experience</Heading>
        <ol className="experience-list">
          {[...experience].reverse().map((item) => (
            <li key={item.institution}>
              <div className={`experience-logo ${item.logoClass}`}><img src={item.logo} alt="" loading="lazy" /></div>
              <div><h3>{item.institution}</h3><p>{item.role}</p></div>
              <time>{item.period}</time>
            </li>
          ))}
        </ol>
      </section>
  );
}
