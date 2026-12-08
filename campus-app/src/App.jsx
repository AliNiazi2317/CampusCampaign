import "./App.css";

const announcements = [
  {
    category: "ACADEMIC",
    date: "27 Oct 2026",
    title: "Fall Semester Registration",
    description:
      "Registration for Fall 2026 is now open. Check your student portal for complete schedule and guidelines.",
    image:
      "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=420&q=85",
  },
  {
    category: "STUDENT AFFAIRS",
    date: "26 Oct 2026",
    title: "Student Society Membership",
    description:
      "Join student societies and become part of a vibrant campus community. Explore your interests and meet new people.",
    image:
      "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=420&q=85",
  },
  {
    category: "WORKSHOP",
    date: "25 Oct 2026",
    title: "Technology Workshop Series",
    description:
      "Register for upcoming technology workshops and enhance your skills with industry experts.",
    image:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=420&q=85",
  },
];

const events = [
  {
    day: "29",
    month: "OCT",
    type: "UNIVERSITY EVENT",
    title: "Student Orientation",
    place: "Main Campus Auditorium",
    time: "10:00 AM – 12:00 PM",
    image:
      "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=420&q=85",
    color: "blue",
  },
  {
    day: "02",
    month: "NOV",
    type: "WORKSHOP",
    title: "Technology Workshop",
    place: "Innovation Center",
    time: "11:30 AM – 01:00 PM",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=420&q=85",
    color: "purple",
  },
  {
    day: "08",
    month: "NOV",
    type: "STUDENT LIFE",
    title: "Campus Sports Day",
    place: "University Sports Ground",
    time: "09:00 AM – 04:00 PM",
    image:
      "https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=420&q=85",
    color: "orange",
  },
];

const societies = [
  {
    icon: "💻",
    title: "Computing Society",
    detail: "Technology, coding and innovation.",
    tone: "society-blue",
  },
  {
    icon: "🎨",
    title: "Arts & Media Society",
    detail: "Creativity, design and media.",
    tone: "society-pink",
  },
  {
    icon: "🌱",
    title: "Environment Society",
    detail: "Sustainability and a greener campus.",
    tone: "society-green",
  },
];

const navigation = [
  { icon: "⌂", label: "Dashboard", active: true },
  { icon: "♧", label: "Announcements" },
  { icon: "▦", label: "Campus Events" },
  { icon: "♧", label: "Student Societies" },
  { icon: "▤", label: "Study Resources" },
];

function SectionHeading({ icon, title, subtitle }) {
  return (
    <div className="section-heading">
      <div className="section-icon">{icon}</div>
      <div>
        <h2>{title}</h2>
        <p>{subtitle}</p>
      </div>
    </div>
  );
}

function App() {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">AU</div>
          <div>
            <strong>Air University</strong>
            <span>Campus Campaign</span>
          </div>
        </div>

        <div className="portal-pill">
          <span /> STUDENT PORTAL
        </div>

        <nav className="side-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <div
              className={`nav-item ${item.active ? "active" : ""}`}
              key={item.label}
            >
              <span className="nav-icon">{item.icon}</span>
              <span>{item.label}</span>
            </div>
          ))}
        </nav>

        <div className="nav-label">ACADEMIC</div>

        <div className="nav-item">
          <span className="nav-icon">◷</span>
          <span>Class Timetable</span>
        </div>

        <div className="nav-item">
          <span className="nav-icon">▥</span>
          <span>Campaign Reports</span>
        </div>

        <div className="nav-label support-label">SUPPORT</div>

        <div className="nav-item">
          <span className="nav-icon">ⓘ</span>
          <span>Help &amp; Support</span>
        </div>

        <div className="sidebar-promo">
          <img
            src="/kamra-campus1.jpg"
            alt="University campus building"
          />
          <div className="promo-shade" />
          <div className="promo-content">
            <h3>
              Your Campus,
              <br />
              Your Community
            </h3>
            <p>Explore. Participate. Grow.</p>
            <span className="promo-arrow">↗</span>
          </div>
        </div>

        <div className="sidebar-footer">
          <span className="online-dot" /> Made for student life
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="search-box">
            <span className="search-icon">⌕</span>
            <span>Search announcements, events, societies...</span>
          </div>

          <div className="topbar-right">
            <div className="notification">
              ♧<i />
            </div>
            <div className="profile-avatar">S</div>
            <div className="profile-copy">
              <strong>Student</strong>
              <span>Air University</span>
            </div>
            <span className="chevron">⌄</span>
          </div>
        </header>

        <section className="hero">
          <img
            className="hero-photo"
            src="/kamra-campus.jpg"
            alt="University campus"
          />
          <div className="hero-overlay" />

          <div className="hero-content">
            <span className="eyebrow">WELCOME TO AIR UNIVERSITY</span>
            <h1>
              Discover. Engage. <em>Belong.</em>
            </h1>
            <p>
              Stay updated with university news, explore exciting events,
              <br className="desktop-break" /> join vibrant societies and make
              the most of your university journey.
            </p>

            <div className="hero-actions">
              <div className="primary-action">
                Explore Campus Life <span>→</span>
              </div>
              <div className="secondary-action">
                <span className="play-icon">▶</span> Watch Video
              </div>
            </div>
          </div>

          <div className="hero-note">
            More than a
            <br />
            University
            <span>⌁</span>
          </div>
          <div className="hero-orbit" />
        </section>

        <section className="stats-grid">
          <div className="stat-card stat-blue">
            <div className="stat-icon">▦</div>
            <div className="stat-copy">
              <span>Upcoming Events</span>
              <strong>08</strong>
              <small>Campus activities this month</small>
            </div>
            <div className="stat-trend">↗</div>
          </div>

          <div className="stat-card stat-pink">
            <div className="stat-icon">♧</div>
            <div className="stat-copy">
              <span>Announcements</span>
              <strong>12</strong>
              <small>Important university notices</small>
            </div>
            <div className="stat-trend">↗</div>
          </div>

          <div className="stat-card stat-green">
            <div className="stat-icon">♧</div>
            <div className="stat-copy">
              <span>Student Societies</span>
              <strong>06</strong>
              <small>Active communities</small>
            </div>
            <div className="stat-trend">↗</div>
          </div>

          <div className="stat-card stat-yellow">
            <div className="stat-icon">◆</div>
            <div className="stat-copy">
              <span>Workshops &amp; Campaigns</span>
              <strong>04</strong>
              <small>Learning opportunities</small>
            </div>
            <div className="stat-trend">↗</div>
          </div>
        </section>

        <section className="content-grid">
          <div className="panel announcements-panel">
            <div className="panel-heading">
              <SectionHeading
                icon="♧"
                title="Latest Announcements"
                subtitle="Stay informed with important university updates"
              />
              <span className="view-all">View All →</span>
            </div>

            <div className="announcement-list">
              {announcements.map((item) => (
                <article className="announcement-row" key={item.title}>
                  <img src={item.image} alt="" />

                  <div className="announcement-body">
                    <span
                      className={`tag ${
                        item.category === "WORKSHOP"
                          ? "tag-orange"
                          : item.category === "STUDENT AFFAIRS"
                            ? "tag-purple"
                            : ""
                      }`}
                    >
                      {item.category}
                    </span>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>

                  <time>{item.date}</time>
                </article>
              ))}
            </div>
          </div>

          <div className="panel events-panel">
            <div className="panel-heading">
              <SectionHeading
                icon="▦"
                title="Upcoming Events"
                subtitle="Be part of exciting campus activities"
              />
              <span className="view-all">View All →</span>
            </div>

            <div className="event-list">
              {events.map((event) => (
                <article className="event-row" key={event.title}>
                  <div className={`event-date ${event.color}`}>
                    <strong>{event.day}</strong>
                    <span>{event.month}</span>
                  </div>

                  <img src={event.image} alt="" />

                  <div className="event-info">
                    <span
                      className={`tag ${
                        event.color === "purple"
                          ? "tag-purple"
                          : event.color === "orange"
                            ? "tag-orange"
                            : ""
                      }`}
                    >
                      {event.type}
                    </span>
                    <h3>{event.title}</h3>
                    <p>
                      <span>⌖</span> {event.place}
                    </p>
                    <p>
                      <span>◷</span> {event.time}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bottom-grid">
          <div className="panel societies-panel">
            <div className="panel-heading">
              <SectionHeading
                icon="♧"
                title="Explore Student Societies"
                subtitle="Find your interests, develop new skills and build lasting connections."
              />
              <span className="view-all">View All →</span>
            </div>

            <div className="society-grid">
              {societies.map((society) => (
                <article className="society-card" key={society.title}>
                  <div className={`society-icon ${society.tone}`}>
                    {society.icon}
                  </div>
                  <div>
                    <h3>{society.title}</h3>
                    <p>{society.detail}</p>
                  </div>
                  <span className="society-arrow">→</span>
                </article>
              ))}
            </div>
          </div>

          <div className="quote-card">
            <img
              src="/kamra-campus2.jpg"
              alt="Campus landscape"
            />
            <div className="quote-overlay" />
            <blockquote>
              “A University for
              <br />a Brighter Tomorrow”
            </blockquote>
            <span className="quote-line" />
          </div>
        </section>

        <footer className="page-footer">
          © 2026 Campus Campaign <span>•</span> Discover your campus. Make your
          mark.
        </footer>
      </main>
    </div>
  );
}

export default App;