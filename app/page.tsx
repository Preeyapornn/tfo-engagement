export default function Home() {
  return (
    <div className="page-shell">
      <div className="mobile-hero" aria-hidden="true">
        <div className="mobile-cloud">
          <img
            src="/tfo-engagement-logo.png"
            alt="TFO Engagement Hub"
            className="mobile-brand-image"
          />
        </div>
      </div>

      <header className="top-header">
        <img
          src="/tfo-engagement-logo.png"
          alt="TFO Engagement Hub logo"
          className="brand-badge"
          aria-hidden="true"
        />

        <div className="title-wrap">
          <h1>TFO ENGAGEMENT HUB</h1>
          <p>ศูนย์รวมการซัพพอร์ต IG และ X ในที่เดียว</p>
        </div>
      </header>

      <div className="mission-pill">
        <span className="mission-icon" aria-hidden="true">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 32 32"
          >
            <path d="M0 0h32v32H0z" fill="none" />
            <path
              fill="#397244"
              d="M21 6.07C21 4.37 22.38 3 24.07 3s3.06 1.37 3.07 3.07v6.225a3.722 3.722 0 0 1 0 7.19v6.235a3.07 3.07 0 0 1-6.14 0v-.232l-5.93-2.918a7.7 7.7 0 0 0-1.931-.648a8 8 0 0 0-1.459-.132l-.004-.01H10v6.018c0 .67-.54 1.21-1.21 1.21H6.216c-.67 0-1.21-.54-1.21-1.21V21.78h-1.28C2.772 21.78 2 21.03 2 20.11v-8.43c0-.93.77-1.68 1.727-1.68h8.045a7.8 7.8 0 0 0 3.3-.78L21 6.303zM7.006 21.78v5.228H8V21.78zM19.55 9.303l-3.384 1.665l-.007.004c-.992.478-2.06.798-3.159.942v7.719l.098.257c1.066.15 2.106.47 3.074.945l3.378 1.662z"
            />
          </svg>
        </span>
        <span className="text-green-700">Current Mission :</span>
        <p>Support Today</p>
      </div>

      <main className="card-grid">
        <article className="social-card instagram-card">
          <div className="card-header">
            <img
              src="/ig-icon.png"
              alt="Instagram icon"
              className="brand-icon instagram-icon"
              aria-hidden="true"
            />

            <div className="card-title-wrap">
              <div className="title-row">
                <h2>Instagram</h2>
                <div className="status-tag">
                  <span className="status-dot" />
                  Active
                </div>
              </div>
              <h2 className="line-break">Engagement</h2>
              <div className="card-mini">
                <p className="card-subtitle">
                  ช่วยกัน Like Comment เพิ่ม engagement
                </p>
              </div>
            </div>
          </div>

          <a
            href="https://script.google.com/macros/s/AKfycbxCBKUo96NaotSQsocU0vUyNkbQ_Sm4OtRA4NvNZ8bnR7a6W3GloMoVcJVzdM3p_KWN3g/exec"
            className="primary-btn instagram-btn"
            target="_blank"
            rel="noreferrer"
          >
            เข้า IG Web App{" "}
            <span aria-hidden="true" className="icon-arrow-right">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="1em"
                height="1em"
                viewBox="0 0 24 24"
              >
                <path d="M0 0h24v24H0z" fill="none" />
                <path
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  stroke-width="2"
                  d="M4 12h16m-7-7l7 7l-7 7"
                />
              </svg>
            </span>
          </a>
        </article>

        <article className="social-card x-card">
          <div className="card-header">
            <img
              src="/x-icon.webp"
              alt="X icon"
              className="brand-icon x-icon"
              aria-hidden="true"
            />

            <div className="card-title-wrap">
              <div className="title-row">
                <h2>X</h2>
                <div className="status-tag">
                  <span className="status-dot" />
                  Active
                </div>
              </div>
              <h2 className="line-break">Engagement</h2>
              <div className="card-mini">
                <p className="card-subtitle">
                  ช่วยกัน Reply Repost ดัน Conversation
                </p>
              </div>
            </div>
          </div>

          <a
            href="https://script.google.com/macros/s/AKfycby-A-MGGmDW0Aw6q0JMH_MH4PdjElRqFcfWnyHYEEGXy-suzmo0aKFa9C-ARoVH71UL/exec"
            className="primary-btn x-btn"
            target="_blank"
            rel="noreferrer"
          >
            เข้า X Web App{" "}
            <span aria-hidden="true" className="icon-arrow-right">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="1em"
                height="1em"
                viewBox="0 0 24 24"
              >
                <path d="M0 0h24v24H0z" fill="none" />
                <path
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  stroke-width="2"
                  d="M4 12h16m-7-7l7 7l-7 7"
                />
              </svg>
            </span>
          </a>
        </article>
      </main>

      <footer className="site-footer">
        © 2026 Tidfon Support{" "}
        <span className="footer-name footer-name-green">Tle</span> &amp;{" "}
        <span className="footer-name footer-name-pink">Firstone</span> with love
      </footer>
    </div>
  );
}
