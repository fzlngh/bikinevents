const waktunyaURL =
  process.env.NEXT_PUBLIC_WAKTUNYA_URL ?? "https://waktunya.bikinevents.com";

const plannedComponents = [
  {
    number: "01",
    name: "Undangan & halaman event",
    description:
      "Halaman acara yang merangkum cerita, detail, lokasi, dan informasi penting dalam satu tempat.",
    tag: "PLATFORM UTAMA",
  },
  {
    number: "02",
    name: "RSVP & daftar tamu",
    description:
      "Cara praktis untuk mengumpulkan konfirmasi kehadiran dan mengelola respons undangan.",
    tag: "DALAM RENCANA",
  },
  {
    number: "03",
    name: "Galeri & informasi acara",
    description:
      "Bagian tambahan untuk membagikan momen, agenda, lokasi, dan hal yang perlu diketahui tamu.",
    tag: "DALAM RENCANA",
  },
];

function LeafBranch({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 120 170"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M60 164C58 120 60 72 67 16"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="3"
      />
      <path
        d="M62 139C45 132 28 135 15 148C34 155 50 151 62 139Z"
        fill="currentColor"
      />
      <path
        d="M62 139C75 125 93 123 108 130C95 144 79 149 62 139Z"
        fill="currentColor"
      />
      <path
        d="M59 109C42 102 25 105 12 118C31 125 47 121 59 109Z"
        fill="currentColor"
      />
      <path
        d="M59 109C71 95 89 93 104 100C91 114 75 119 59 109Z"
        fill="currentColor"
      />
      <path
        d="M60 79C43 72 27 75 14 88C33 95 48 91 60 79Z"
        fill="currentColor"
      />
      <path
        d="M60 79C72 65 90 63 105 70C92 84 76 89 60 79Z"
        fill="currentColor"
      />
      <path
        d="M61 50C46 43 31 46 20 57C36 64 50 60 61 50Z"
        fill="currentColor"
      />
      <path
        d="M61 50C71 38 86 35 100 41C88 54 74 59 61 50Z"
        fill="currentColor"
      />
      <path
        d="M65 24C57 11 63 1 76 2C83 15 78 24 65 24Z"
        fill="currentColor"
      />
    </svg>
  );
}

function Brand() {
  return (
    <a aria-label="bikinevents.com, beranda" className="brand" href="#home">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt="bikinevents — Custom Websites, Components, Invitations"
        height={220}
        src="/logo.svg"
        width={760}
      />
    </a>
  );
}

const miniScreens = [
  <article className="mini-screen tone-cream" key="home">
    <LeafBranch className="mini-bg-leaf" />
    <div className="mini-logo">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt=""
        aria-hidden="true"
        className="mini-logo-img"
        height={200}
        src="/logo-mark.svg"
        width={180}
      />
      <span className="mini-brand">bikinevents</span>
      <span className="mini-tagline">Custom Websites | Components | Invitations</span>
    </div>
    <div className="mini-auth">
      <span className="mini-btn gold">Mulai</span>
      <span className="mini-btn outline">Masuk</span>
    </div>
  </article>,

  <article className="mini-screen tone-light mini-flush" key="event">
    <div className="mini-photo">
      <LeafBranch className="mini-photo-leaf" />
      <span className="mini-photo-label">THE GARDEN CEREMONY</span>
    </div>
    <div className="mini-pad">
      <span className="mini-kicker">SAVE THE DATE</span>
      <div className="mini-title">Rani &amp; Arga</div>
      <div className="mini-row">
        <span className="mini-date">12.08.27</span>
        <span className="mini-chip">RSVP</span>
      </div>
      <div className="mini-lines">
        <i />
        <i />
        <i />
      </div>
    </div>
  </article>,

  <article className="mini-screen tone-dark" key="countdown">
    <div className="mini-pad mini-center">
      <span className="mini-kicker">WAKTUNYA</span>
      <div className="mini-title">Menuju hari bahagia</div>
      <div className="mini-count">
        <b>18</b>
        <i>:</i>
        <b>07</b>
        <i>:</i>
        <b>42</b>
      </div>
      <div className="mini-count-labels">
        <span>HARI</span>
        <span>JAM</span>
        <span>MENIT</span>
      </div>
      <div className="mini-hourglass">
        <LeafBranch />
      </div>
      <span className="mini-btn gold">Buka Countdown</span>
    </div>
  </article>,

  <article className="mini-screen tone-cream" key="rsvp">
    <div className="mini-pad">
      <span className="mini-kicker">RSVP &amp; TAMU</span>
      <div className="mini-title">Konfirmasi hadir</div>
      <div className="mini-rows">
        <div className="mini-row-card">
          <i />
          <span>
            <b>Keluarga Rani</b>
            <em>Hadir · 4 orang</em>
          </span>
        </div>
        <div className="mini-row-card">
          <i />
          <span>
            <b>Dimas &amp; Nadia</b>
            <em>Hadir · 2 orang</em>
          </span>
        </div>
        <div className="mini-row-card">
          <i />
          <span>
            <b>Tim Waktunya</b>
            <em>Menunggu jawaban</em>
          </span>
        </div>
      </div>
      <span className="mini-btn dark">Tambah Tamu</span>
    </div>
  </article>,

  <article className="mini-screen tone-gold" key="builder">
    <LeafBranch className="mini-bg-leaf right" />
    <div className="mini-pad">
      <span className="mini-kicker">SUSUN HALAMAN</span>
      <div className="mini-title">Website event</div>
      <div className="mini-blocks">
        <div className="mini-block">
          <b>01</b>
          <span>Hero &amp; nama</span>
          <i>↕</i>
        </div>
        <div className="mini-block">
          <b>02</b>
          <span>Cerita kami</span>
          <i>↕</i>
        </div>
        <div className="mini-block">
          <b>03</b>
          <span>Lokasi &amp; peta</span>
          <i>↕</i>
        </div>
      </div>
      <span className="mini-btn dark">Pratinjau</span>
    </div>
  </article>,

  <article className="mini-screen tone-light" key="story">
    <div className="mini-pad mini-center">
      <div className="mini-avatar">
        <LeafBranch />
      </div>
      <span className="mini-kicker">CERITA KAMI</span>
      <div className="mini-title">Rani &amp; Arga</div>
      <p className="mini-quote">
        “Dari obrolan panjang di kedai kopi sampai hari yang kami tunggu.”
      </p>
      <div className="mini-lines">
        <i />
        <i />
        <i />
        <i />
      </div>
      <span className="mini-btn outline">Baca Cerita</span>
    </div>
  </article>,

  <article className="mini-screen tone-cream mini-flush" key="details">
    <div className="mini-header-art">
      <LeafBranch />
      <span>DETAIL ACARA</span>
    </div>
    <div className="mini-pad">
      <div className="mini-detail">
        <b>12 AGUSTUS 2027</b>
        <span>Pukul 10.00 WIB</span>
      </div>
      <div className="mini-detail">
        <b>THE GARDEN</b>
        <span>Bandung, Jawa Barat</span>
      </div>
      <div className="mini-map">
        <i />
        <span>Lihat lokasi ↗</span>
      </div>
    </div>
  </article>,

  <article className="mini-screen tone-light" key="gallery">
    <div className="mini-pad">
      <span className="mini-kicker">GALERI</span>
      <div className="mini-title">Momen kami</div>
      <div className="mini-gallery">
        <div className="mini-gallery-cell a">
          <LeafBranch />
        </div>
        <div className="mini-gallery-cell b">
          <LeafBranch />
        </div>
        <div className="mini-gallery-cell c">
          <LeafBranch />
        </div>
        <div className="mini-gallery-cell d">
          <LeafBranch />
        </div>
      </div>
      <span className="mini-btn outline">Lihat Semua</span>
    </div>
  </article>,

  <article className="mini-screen tone-gold mini-flush" key="component">
    <LeafBranch className="mini-bg-leaf right" />
    <div className="mini-pad">
      <span className="mini-kicker">KOMPONEN MANDIRI</span>
      <div className="mini-card mini-price-card">
        <span>COUNTDOWN</span>
        <b>GRATIS</b>
        <em>siap dipasang</em>
      </div>
      <div className="mini-check">
        <i>✓</i>
        <span>Link siap dibagikan</span>
      </div>
      <div className="mini-check">
        <i>✓</i>
        <span>Popup &amp; iframe</span>
      </div>
      <div className="mini-check">
        <i>✓</i>
        <span>Tema sesuai acara</span>
      </div>
      <span className="mini-btn dark">Coba Sekarang</span>
    </div>
  </article>,

  <article className="mini-screen tone-dark mini-flush" key="start">
    <LeafBranch className="mini-bg-leaf right" />
    <div className="mini-pad mini-center">
      <div className="mini-avatar dark">
        <LeafBranch />
      </div>
      <span className="mini-kicker">MULAI DARI SATU MOMEN</span>
      <div className="mini-title">Punya rumah di web</div>
      <p className="mini-quote">
        Satu halaman acara, lalu tambah komponen saat dibutuhkan.
      </p>
      <span className="mini-btn gold">Buka Waktunya</span>
      <span className="mini-btn outline">Lihat Ekosistem</span>
    </div>
  </article>,
];

export default function Home() {
  return (
    <main>
      <div className="hero-shell" id="home">
        <LeafBranch className="hero-leaf hero-leaf-left" />
        <LeafBranch className="hero-leaf hero-leaf-bottom" />
        <LeafBranch className="hero-leaf hero-leaf-top" />

        <header className="topbar wrap">
          <Brand />
          <nav aria-label="Navigasi utama" className="nav-links">
            <a href="#ekosistem">Ekosistem</a>
            <a href="#komponen">Komponen</a>
            <a
              className="nav-cta"
              href={waktunyaURL}
              rel="noreferrer"
              target="_blank"
            >
              Coba Waktunya
            </a>
          </nav>
        </header>

        <section aria-labelledby="hero-title" className="hero wrap">
          <div className="hero-grid">
            <div className="hero-heading">
              <p className="eyebrow light">
                <span className="eyebrow-dot" /> SATU RUANG UNTUK WEBSITE EVENT
              </p>
              <h1 id="hero-title">
                Event &amp; Website
                <br />
                Builder
                <br />
                Untuk Momenmu
              </h1>
              <p className="hero-description">
                Kami sedang membangun cara yang lebih sederhana untuk membuat
                website, terutama website event. Mulai dari satu halaman acara,
                lalu tambahkan komponen yang benar-benar kamu perlukan.
              </p>
              <div className="hero-actions">
                <a
                  className="button button-gold"
                  href={waktunyaURL}
                  rel="noreferrer"
                  target="_blank"
                >
                  Coba Waktunya <span aria-hidden="true">↗</span>
                </a>
                <a className="button button-outline" href="#ekosistem">
                  Lihat Ekosistem
                </a>
              </div>
            </div>

            <div className="hero-phone-column">
              <div
                aria-label="Pratinjau layar beranda bikinevents.com"
                className="hero-phone"
              >
                <div aria-hidden="true" className="phone-notch" />
                <div className="hero-phone-screen">
                  <LeafBranch className="phone-leaf phone-leaf-a" />
                  <LeafBranch className="phone-leaf phone-leaf-b" />

                  <div aria-hidden="true" className="phone-status">
                    <span>9:41</span>
                    <span>● ● ▰</span>
                  </div>

                  <div className="phone-brand">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      alt=""
                      aria-hidden="true"
                      className="phone-brand-mark"
                      height={200}
                      src="/logo-mark.svg"
                      width={180}
                    />
                    <strong>bikinevents</strong>
                    <span>Custom Websites | Components | Invitations</span>
                  </div>

                  <div className="phone-actions">
                    <a
                      className="phone-button primary"
                      href={waktunyaURL}
                      rel="noreferrer"
                      target="_blank"
                    >
                      Mulai Sekarang
                    </a>
                    <a className="phone-button ghost" href="#komponen">
                      Lihat Komponen
                    </a>
                  </div>
                </div>
              </div>
              <p className="hero-footnote">
                <span aria-hidden="true">✳</span> Part of bikinevents.com —
                dibuat untuk momen yang berarti.
              </p>
            </div>

            <div
              aria-label="Ilustrasi sepuluh tampilan antarmuka ekosistem bikinevents"
              className="mini-grid"
            >
              {miniScreens}
            </div>
          </div>
        </section>
      </div>

      <section className="manifesto" id="ekosistem">
        <div className="wrap">
          <div className="manifesto-card">
            <LeafBranch className="manifesto-bg-leaf" />
            <div className="manifesto-label">
              <p className="eyebrow dark">01 — VISI KAMI</p>
              <div className="manifesto-seal">
                <LeafBranch />
                <span>BUILT AROUND YOUR DAY</span>
              </div>
            </div>
            <div className="manifesto-copy">
              <h2>
                Bukan cuma halaman.
                <br />
                <em>Tempat semua detail bertemu.</em>
              </h2>
              <p>
                Setiap acara punya ceritanya sendiri. Bikinevent.site dirancang
                sebagai platform untuk membuat website event yang terasa
                personal, sekaligus memberi kebebasan memilih komponen digital
                secara terpisah—tanpa harus memakai semuanya sekaligus.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="ecosystem wrap" id="komponen">
        <div className="section-heading">
          <div>
            <p className="eyebrow light">02 — EKOSISTEM BIKINEVENT</p>
            <h2>
              Mulai dari yang kamu
              <br />
              <em>butuhkan hari ini.</em>
            </h2>
          </div>
          <p className="section-intro">
            Website utama dan komponen mandiri berjalan berdampingan. Pakai alat
            yang dibutuhkan sekarang; tambah yang lain saat waktunya tiba.
          </p>
        </div>

        <div className="product-grid">
          <article className="product-card main-product">
            <div className="product-top">
              <span className="product-number">A / PLATFORM</span>
              <span className="status-pill">SEDANG DIBANGUN</span>
            </div>
            <div
              aria-hidden="true"
              className="product-illustration builder-illustration"
            >
              <LeafBranch className="product-bg-leaf" />
              <div className="builder-window">
                <div className="window-bar">
                  <i />
                  <i />
                  <i />
                </div>
                <div className="window-content">
                  <span>THE WEDDING OF</span>
                  <b>
                    Alana <em>&amp;</em> Bima
                  </b>
                  <div className="window-line" />
                  <div className="window-pills">
                    <i>12.08.27</i>
                    <i>RSVP</i>
                  </div>
                </div>
              </div>
              <span className="builder-side">YOUR EVENT, YOUR WAY</span>
            </div>
            <h3>Website event yang terasa milikmu.</h3>
            <p>
              Rencananya, kamu bisa menyusun website acara dengan informasi,
              cerita, dan tampilan yang sesuai dengan momenmu.
            </p>
            <span className="product-link product-link-muted">
              Platform utama <span aria-hidden="true">↗</span>
            </span>
          </article>

          <article className="product-card timer-product">
            <div className="product-top">
              <span className="product-number">B / KOMPONEN TERPISAH</span>
              <span className="status-pill status-live">SUDAH BISA DICOBA</span>
            </div>
            <div
              aria-hidden="true"
              className="product-illustration timer-illustration"
            >
              <LeafBranch className="timer-bg-leaf" />
              <div className="timer-window">
                <span>MENUJU HARI BAHAGIA</span>
                <div className="timer-digits">
                  <b>18</b>
                  <i>:</i>
                  <b>07</b>
                  <i>:</i>
                  <b>42</b>
                </div>
                <div className="timer-labels">
                  <span>HARI</span>
                  <span>JAM</span>
                  <span>MENIT</span>
                </div>
                <div className="timer-progress">
                  <i />
                </div>
              </div>
              <span className="timer-badge">BISA DI-EMBED</span>
            </div>
            <h3>Waktunya, countdown di mana saja.</h3>
            <p>
              Buat countdown untuk acara, lalu bagikan tautannya atau pasang
              sebagai popup dan iframe di website lain.
            </p>
            <a
              className="product-link"
              href={waktunyaURL}
              rel="noreferrer"
              target="_blank"
            >
              Kunjungi waktunya.bikinevents.com{" "}
              <span aria-hidden="true">↗</span>
            </a>
          </article>
        </div>

        <div className="components-heading">
          <p className="eyebrow light">KOMPONEN YANG KAMI BAYANGKAN</p>
          <p>Ini adalah arah pengembangan, bukan fitur yang sudah tersedia.</p>
        </div>
        <div className="component-list">
          {plannedComponents.map((component) => (
            <article className="component-row" key={component.number}>
              <span className="component-number">{component.number}</span>
              <h3>{component.name}</h3>
              <p>{component.description}</p>
              <span className="component-tag">{component.tag}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="closing wrap">
        <div className="closing-inner">
          <LeafBranch className="closing-leaf" />
          <div className="closing-copy">
            <p className="eyebrow dark-cream">03 — MULAI DARI SATU MOMEN</p>
            <h2>
              Countdown-mu sudah
              <br />
              <em>bisa mulai sekarang.</em>
            </h2>
          </div>
          <div className="closing-action">
            <p>
              Waktunya adalah salah satu komponen mandiri pertama di ekosistem
              ini. Coba buat countdown untuk event-mu.
            </p>
            <a
              className="button button-gold"
              href={waktunyaURL}
              rel="noreferrer"
              target="_blank"
            >
              Buka Waktunya <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>

      <footer className="footer wrap">
        <Brand />
        <p>Lebih banyak ruang untuk cerita sebuah acara.</p>
        <a
          className="footer-link"
          href={waktunyaURL}
          rel="noreferrer"
          target="_blank"
        >
          waktunya.bikinevents.com <span aria-hidden="true">↗</span>
        </a>
      </footer>
    </main>
  );
}
