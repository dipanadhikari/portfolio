import React from 'react';

const experiences = [
  {
    role: 'Placement Engineer',
    company: 'Costain Engineering & Construction Limited, SCS JV — HS2 project',
    period: 'October 2026 – Present',
    highlights: [
      'Use Total Station 16 and Amberg to check excavation profiles, faces and sections, primary and secondary linings, and waterproofing work.',
      'Inspect the VRCB site at east and west up-line and down-line tunnels, and update the shift manager.',
      'Prepare daily reports and upload ongoing work updates to the team through TPC software.',
      'Conduct 3D scanning of tunnel sections using Multi Station 16.',
      'Update check sheets in Zutuc software by uploading evidence of testing and inspection.',
      'Coordinate with the line manager, shift manager, shift engineer and section engineer to complete allocated tasks on time.',
    ],
  },
  {
    role: 'Site Engineer',
    company: 'AVIC KDN Airport Engineering Pvt. Ltd., Kathmandu',
    period: 'October 2024 – August 2025',
    highlights: [
      'Supervised the workflow on the site as per the site conditions.',
      'Coordinate with supervising engineers and team leaders regarding the workflow of the work.',
      'Coordinate with survey engineers and site supervisors and manage the working environment.',
      'Collaborated with the technical department engineering regarding the work progress and executed the work as per the drawings, specifications and terms and conditions.',
      'Cooperated with the Chinese site supervisor during the NOTAM duration at nighttime.',
      'Boosted the daily work progress by 10% by implementing different techniques and assigning the work to the team members.',
      'Evaluated and assisted the HSE experts during work by following safety precautions.',
    ],
  },
  {
    role: 'Team Leader',
    company: 'Entegra Sources Engineering Service, Kathmandu',
    period: 'March 2023 – June 2024',
    highlights: [
      'Managed the work and allocated the task to the team.',
      'Modelled the AutoCAD drawing and conducted the simulation of the structural drawings in civil analysis software.',
      'Attended different meetings with managers to provide the work progress of the team.',
      'Arranged meetings with team members to collect the daily work progress.',
      'Deal with clients and different departments for smooth workflows.',
      'Improved team productivity by 5% after handling the position.',
      'Assisted the Project Manager during several meetings and changed the system with the team to increase productivity.',
    ],
  },
  {
    role: 'Supervisor/Assistant Leader',
    company: 'Entegra Sources Engineering Service, Kathmandu',
    period: 'November 2021-October 2022',
    highlights: [
      'Coordinated with the project manager to fulfil client requirements.',
      'Facilitated juniors to prepare different types of documents.',
      'Documented the daily task and updated the team leader.',
      'Supported all the members and supervised the work of the designer.',
      'Collaborated with the team leader and planned the work.',
      'Prepared the daily worksheet of the team and updated the leaders.',
    ],
  },
  {
    category: 'OTHER EXPERIENCE',
    role: 'Trial',
    company: 'AVIC KDN Airport Engineering Pvt. Ltd., Kathmandu',
    period: 'February 2023—February 2023 (20 Days)',
    highlights: [
      'Self-learned new software and presented the sectional drawing of the hangar project of Tribhuvan International Airport.',
      'Exceeded the provided work by the Team Leader in AutoCAD Civil 3D software.',
    ],
  },
];

const siteWork = [
  {
    role: 'Placement Engineer',
    company: 'Costain Engineering & Construction Limited, SCS JV — HS2 project',
    images: [
      {
        src: '/images/tunnel-site.jpg',
        caption: 'Tunnel excavation and survey equipment on the HS2 site.',
      },
    ],
  },
  {
    role: 'Site Engineer',
    company: 'AVIC KDN Airport Engineering Pvt. Ltd., Kathmandu',
    images: [],
  },
  {
    role: 'Team Leader',
    company: 'Entegra Sources Engineering Service, Kathmandu',
    images: [],
  },
  {
    role: 'Supervisor/Assistant Leader',
    company: 'Entegra Sources Engineering Service, Kathmandu',
    images: [],
  },
];

const skillGroups = [
  {
    title: 'Designing Software',
    skills: ['AutoCAD', 'SKETCHUP', 'Civil 3D', 'ETABS', 'SAP2000', 'STAAD Pro'],
  },
  {
    title: 'Rock Engineering Software',
    skills: ['Phase2', 'Dips', 'Slide', 'UnWedge', 'Rocscience software'],
  },
  {
    title: 'Office & Digital Tools',
    skills: ['Microsoft Office (Intermediate)', 'Google Calendar', 'Outlook', 'GIS', 'Communication', 'Team Leadership'],
  },
];

const certifications = [
  'Certified Civil Engineer from Nepal Engineering Association.',
  'AutoCAD Civil 3D 10-day online course: Nepal Engineering Academy',
  'Online GIS modelling and remote sensing using Google Earth Engine: Khwopa Engineering College',
  'AutoCAD training: Khwopa Engineering College',
  'SAP2000 training: Khwopa Engineering College',
  'Geographic Information System: S4W-Nepal',
];

const otherSkills = [
  'Good communication skills while working in an international company and with people while working in AVIC KDN Airport Engineering Pvt. Ltd.',
  'Used Google Calendar and Outlook to complete the project work on time.',
  'Flexible working during nighttime, which helped the company to make progress during the NOTAM period.',
  'Learned and used new software (Phase2, Gantt Chart) during dissertation work and led the project group to complete it on time.',
];

function ArrowIcon({ diagonal = false }) {
  return (
    <svg aria-hidden="true" className="arrow-icon" viewBox="0 0 20 20" fill="none">
      {diagonal ? (
        <path d="M5 15 15 5M6 5h9v9" />
      ) : (
        <path d="M3.5 10h12m-5-5 5 5-5 5" />
      )}
    </svg>
  );
}

function SectionHeading({ eyebrow, title, children }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </div>
  );
}

function App() {
  return (
    <>
      <header className="site-header">
        <nav className="nav-shell" aria-label="Main navigation">
          <a className="brand" href="#home" aria-label="Dipan Adhikari, home">
            <span className="brand-mark">DA</span>
            <span>Dipan Adhikari</span>
          </a>
          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#experience">Experience</a>
            <a href="#site-work">Site Work</a>
            <a href="#education">Education</a>
            <a href="#skills">Skills</a>
          </div>
          <a className="nav-contact" href="#contact">
            Let&apos;s talk <ArrowIcon diagonal />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="hero-profile">
              <img
                className="profile-photo"
                src="/images/dipan-adhikari-profile.jpg"
                alt="Dipan Adhikari wearing safety equipment at a construction site"
              />
              <div className="hero-identity">
                <p className="hero-kicker">Civil Engineer</p>
                <h1>Dipan Adhikari</h1>
              </div>
            </div>
            <p className="hero-intro">
              A highly skilled Civil Engineer with over three years of experience in site supervision, technical design, and team leadership. I am advancing my expertise through a postgraduate degree in Civil Engineering with Sustainability with Industrial Placement and undertaking my placement on HS2 with Costain (SCS JV).
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#contact">
                Get in touch <ArrowIcon />
              </a>
              <a className="button button-secondary" href="/cv.html">
                View printable CV <ArrowIcon diagonal />
              </a>
            </div>
            <div className="hero-meta">
              <span>dipanadhikari30@gmail.com</span>
              <span className="meta-divider" />
              <a href="https://dipanadhikari10.com.np" target="_blank" rel="noreferrer">Portfolio</a>
              <span className="meta-divider" />
              <a href="https://www.linkedin.com/in/dipan-adhikari-a17b29190" target="_blank" rel="noreferrer">LinkedIn</a>
              <span className="meta-divider" />
              <a href="tel:+447352129589">07352129589</a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="visual-topline">
              <span>TUNNEL WORKS / 001</span>
              <span>27° 41&apos; N — 85° 19&apos; E</span>
            </div>
            <div className="blueprint">
              <img
                className="structure-photo"
                src="/images/tunnel-site.jpg"
                alt="Tunnel excavation site with an excavator and surveying equipment"
              />
            </div>
            <div className="visual-footer">
              <span>TUNNEL EXCAVATION — SITE OPERATIONS</span>
              <span className="visual-index">01 — 04</span>
            </div>
          </div>
        </section>

        <section className="about-section section-wrap" id="about">
          <SectionHeading eyebrow="01 / PERSONAL STATEMENT" title="Profile.">
            Civil Engineer with practical site experience and sustainable design focus.
          </SectionHeading>
          <div className="about-content">
            <p>
              A highly skilled Civil Engineer with over three years of diverse experience in site supervision, technical design, and team leadership. My proven track record includes successfully coordinating international teams and translating complex drawings into real-world projects using various engineering software.
            </p>
            <p>
              I am currently advancing my expertise through a postgraduate degree in Civil Engineering with Sustainability with Industrial Placement. I am doing my industrial placement on HS2 under SCS JV with Costain.
            </p>
          </div>
        </section>

        <section className="experience-section" id="experience">
          <div className="section-wrap">
            <SectionHeading eyebrow="02 / WORK EXPERIENCE" title="Career experience.">
              Developed through site supervision, project coordination, and team leadership.
            </SectionHeading>
            <div className="experience-list">
              {experiences.map((job, index) => (
                <article className="experience-card" key={job.role}>
                  <div className="experience-index">0{index + 1}</div>
                  <div className="experience-main">
                    {job.category && <span className="trial-marker">{job.category}</span>}
                    <div className="experience-title-row">
                      <div>
                        <h3>{job.role}</h3>
                        <p className="company">{job.company}</p>
                      </div>
                      <span className="experience-period">{job.period}</span>
                    </div>
                    <ul>
                      {job.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="site-work-section section-wrap" id="site-work">
          <SectionHeading eyebrow="03 / PROJECT GALLERY" title="Site work.">
            Selected work, organized by professional experience.
          </SectionHeading>
          <div className="site-work-list">
            {siteWork.map((job, index) => (
              <section className="site-work-group" key={`${job.role}-${job.company}`}>
                <div className="site-work-heading">
                  <span className="site-work-index">0{index + 1}</span>
                  <div>
                    <h3>{job.role}</h3>
                    <p>{job.company}</p>
                  </div>
                </div>
                {job.images.length > 0 ? (
                  <div className="site-work-grid">
                    {job.images.map((image) => (
                      <figure className="site-work-item" key={`${image.src}-${image.caption}`}>
                        <img src={image.src} alt={image.caption} loading="lazy" />
                        <figcaption>{image.caption}</figcaption>
                      </figure>
                    ))}
                  </div>
                ) : (
                  <p className="site-work-empty">Project images coming soon.</p>
                )}
              </section>
            ))}
          </div>
        </section>

        <section className="education-section section-wrap" id="education">
          <SectionHeading eyebrow="04 / EDUCATION" title="Academic background." />
          <div className="education-grid">
            <article className="education-card current-education">
              <div className="education-topline"><span>2025–2026 · PLACEMENT ONGOING</span><span>POSTGRADUATE</span></div>
              <h3>MSc in Civil Engineering with Sustainability with Industrial Placement</h3>
              <p className="education-school">University of East London</p>
              <div className="module-block">
                <span className="module-label">MODULES</span>
                <p>Advanced Structural Analysis, Circular Economy and Sustainability, Environmental Impact Assessment, Mental Wealth Professional Life</p>
              </div>
              <div className="module-block">
                <span className="module-label">INDUSTRIAL PLACEMENT</span>
                <p>Junior Site Engineer at Costain (SCS JV — HS2)</p>
              </div>
              <div className="dissertation"><span>Dissertation</span><strong>Effect of Corrosion in RC Column</strong></div>
            </article>
            <article className="education-card">
              <div className="education-topline"><span>2016-2022</span><span>BACHELOR</span></div>
              <h3>Bachelor in Civil Engineering</h3>
              <p className="education-school">Khwopa Engineering College</p>
              <div className="module-block">
                <span className="module-label">MODULES</span>
                <p>Rock Engineering, Transportation Engineering, Estimation and Valuation, Design of Steel and Concrete Structure, Sanitary Engineering, Hydropower Engineering, Geographic Information Systems (GIS)</p>
              </div>
              <div className="dissertation"><span>Dissertation</span><strong>Design of Hydro Tunnel and Support System</strong></div>
            </article>
          </div>
        </section>

        <section className="skills-section" id="skills">
          <div className="section-wrap">
            <SectionHeading eyebrow="05 / TECHNICAL SKILLS" title="Core technical strengths." />
            <div className="skills-grid">
              {skillGroups.map((group) => (
                <article className="skill-card" key={group.title}>
                  <span className="skill-card-number">/ {String(skillGroups.indexOf(group) + 1).padStart(2, '0')}</span>
                  <h3>{group.title}</h3>
                  <div className="tag-list">
                    {group.skills.map((skill) => <span className="skill-tag" key={skill}>{skill}</span>)}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="credentials-section section-wrap">
          <div className="credentials-intro">
            <SectionHeading eyebrow="06 / CERTIFICATIONS" title="Key skills, certifications and achievements." />
          </div>
          <ul className="credential-list">
            {certifications.map((item) => (
              <li key={item}><span className="credential-check">↗</span>{item}</li>
            ))}
          </ul>
        </section>

        <section className="credentials-section section-wrap">
          <div className="credentials-intro">
            <SectionHeading eyebrow="07 / OTHER SKILLS" title="Professional strengths." />
          </div>
          <ul className="credential-list">
            {otherSkills.map((item) => (
              <li key={item}><span className="credential-check">↗</span>{item}</li>
            ))}
          </ul>
        </section>

        <section className="credentials-section section-wrap">
          <div className="credentials-intro">
            <SectionHeading eyebrow="08 / HOBBIES & INTERESTS" title="Teamwork beyond work." />
          </div>
          <p className="hobbies-copy">
            I play football and futsal regularly, competing in local events and informal matches with my community team. Participating in team sports has helped me develop excellent teamwork, communication, and leadership skills, which I utilise in my professional life.
          </p>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <div>
              <span className="eyebrow">09 / CONTACT</span>
              <h2>Let&apos;s build something that lasts.</h2>
              <p>I am doing my industrial placement on HS2 under SCS JV with Costain, bringing practical site experience and a focus on sustainable engineering.</p>
              <a className="button button-light" href="mailto:dipanadhikari30@gmail.com">
                Email me <ArrowIcon />
              </a>
            </div>
            <div className="contact-details">
              <div><span>EMAIL</span><a href="mailto:dipanadhikari30@gmail.com">dipanadhikari30@gmail.com</a></div>
              <div><span>PHONE</span><a href="tel:+447352129589">07352129589</a></div>
              <div><span>PORTFOLIO</span><a href="https://dipanadhikari10.com.np" target="_blank" rel="noreferrer">dipanadhikari10.com.np <ArrowIcon diagonal /></a></div>
              <div><span>LINKEDIN</span><a href="https://www.linkedin.com/in/dipan-adhikari-a17b29190" target="_blank" rel="noreferrer">linkedin.com/in/dipan-adhikari-a17b29190 <ArrowIcon diagonal /></a></div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <a className="brand footer-brand" href="#home"><span className="brand-mark">DA</span><span>Dipan Adhikari</span></a>
          <p>References Available upon request</p>
          <span>© {new Date().getFullYear()} Dipan Adhikari</span>
        </div>
      </footer>
    </>
  );
}

export default App;
