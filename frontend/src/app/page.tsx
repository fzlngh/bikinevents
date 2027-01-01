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

export default function Home() {
  return (
    <main>
      <header className="topbar wrap">
        <a aria-label="bikinevents.com, beranda" className="brand" href="#home">
          <span aria-hidden="true" className="brand-mark">
            b
          </span>
          <span>bikinevents<span className="brand-dot">.com</span></span>
        </a>
        <nav aria-label="Navigasi utama" className="nav-links">
          <a href="#ekosistem">Ekosistem</a>
          <a href="#komponen">Komponen</a>
          <a className="nav-cta" href={waktunyaURL} rel="noreferrer" target="_blank">
            Coba Waktunya
          </a>
        </nav>
      </header>

      <section aria-labelledby="hero-title" className="hero wrap" id="home">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> SATU RUANG UNTUK WEBSITE EVENT</p>
          <h1 id="hero-title">
            Event kamu,
            <br />
            <em>punya rumah</em>
            <br />
            sendiri di web.
          </h1>
          <p className="hero-description">
            Kami sedang membangun cara yang lebih sederhana untuk membuat website,
            terutama website event. Mulai dari satu halaman acara, lalu tambahkan
            komponen yang benar-benar kamu perlukan.
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href="#ekosistem">Lihat yang sedang kami bangun <span aria-hidden="true">↘</span></a>
            <a className="button button-quiet" href={waktunyaURL} rel="noreferrer" target="_blank">
              Buka Waktunya
            </a>
          </div>
          <p className="hero-footnote"><span aria-hidden="true">✳</span> Part of bikinevents.com — dibuat untuk momen yang berarti.</p>
        </div>

        <div aria-label="Ilustrasi website acara dan komponen countdown" className="hero-art">
          <div aria-hidden="true" className="art-sun" />
          <div aria-hidden="true" className="art-note">A LITTLE<br />SOMETHING<br />TO CELEBRATE</div>
          <div className="event-preview">
            <div className="event-preview-top"><span>THE GARDEN CEREMONY</span><span>NO. 01</span></div>
            <div className="event-photo">
              <span className="photo-caption">a day to remember</span>
            </div>
            <div className="event-preview-bottom">
              <div><span className="tiny-label">SAVE OUR DATE</span><strong>Rani <i>&</i> Arga</strong></div>
              <span className="event-date">12.08.27</span>
            </div>
          </div>
          <div className="countdown-chip">
            <div className="chip-icon" aria-hidden="true">◷</div>
            <div className="chip-copy"><span>SEBUAH KOMPONEN</span><strong>Countdown, siap dipasang.</strong></div>
            <a aria-label="Buka Waktunya" href={waktunyaURL} rel="noreferrer" target="_blank">↗</a>
          </div>
          <span aria-hidden="true" className="art-stamp">BUILT<br />AROUND<br />YOUR DAY</span>
        </div>
      </section>

      <section className="manifesto" id="ekosistem">
        <div className="wrap manifesto-inner">
          <p className="eyebrow">01 — VISI KAMI</p>
          <div className="manifesto-copy">
            <h2>Bukan cuma halaman.<br /><em>Tempat semua detail bertemu.</em></h2>
            <p>
              Setiap acara punya ceritanya sendiri. Bikinevent.site dirancang sebagai
              platform untuk membuat website event yang terasa personal, sekaligus
              memberi kebebasan memilih komponen digital secara terpisah—tanpa
              harus memakai semuanya sekaligus.
            </p>
          </div>
        </div>
      </section>

      <section className="ecosystem wrap" id="komponen">
        <div className="section-heading">
          <div>
            <p className="eyebrow">02 — EKOSISTEM BIKINEVENT</p>
            <h2>Mulai dari yang kamu<br /><em>butuhkan hari ini.</em></h2>
          </div>
          <p className="section-intro">
            Website utama dan komponen mandiri berjalan berdampingan. Pakai alat
            yang dibutuhkan sekarang; tambah yang lain saat waktunya tiba.
          </p>
        </div>

        <div className="product-grid">
          <article className="product-card main-product">
            <div className="product-top"><span className="product-number">A / PLATFORM</span><span className="status-pill">SEDANG DIBANGUN</span></div>
            <div className="product-illustration builder-illustration" aria-hidden="true">
              <div className="builder-window"><div className="window-bar"><i /><i /><i /></div><div className="window-content"><span>THE WEDDING OF</span><b>Alana <em>&</em> Bima</b><div className="window-line" /></div></div>
              <span className="builder-side">YOUR EVENT, YOUR WAY</span>
            </div>
            <h3>Website event yang terasa milikmu.</h3>
            <p>Rencananya, kamu bisa menyusun website acara dengan informasi, cerita, dan tampilan yang sesuai dengan momenmu.</p>
            <span className="product-link product-link-muted">Platform utama <span aria-hidden="true">↗</span></span>
          </article>
          <article className="product-card timer-product">
            <div className="product-top"><span className="product-number">B / KOMPONEN TERPISAH</span><span className="status-pill status-live">SUDAH BISA DICOBA</span></div>
            <div className="product-illustration timer-illustration" aria-hidden="true">
              <div className="timer-window"><span>MENUJU HARI BAHAGIA</span><div className="timer-digits"><b>18</b><i>:</i><b>07</b><i>:</i><b>42</b></div><div className="timer-labels"><span>HARI</span><span>JAM</span><span>MENIT</span></div></div>
              <span className="timer-badge">BISA DI-EMBED</span>
            </div>
            <h3>Waktunya, countdown di mana saja.</h3>
            <p>Buat countdown untuk acara, lalu bagikan tautannya atau pasang sebagai popup dan iframe di website lain.</p>
            <a className="product-link" href={waktunyaURL} rel="noreferrer" target="_blank">Kunjungi waktunya.bikinevents.com <span aria-hidden="true">↗</span></a>
          </article>
        </div>

        <div className="components-heading">
          <p className="eyebrow">KOMPONEN YANG KAMI BAYANGKAN</p>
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

      <section className="closing">
        <div className="wrap closing-inner">
          <div>
            <p className="eyebrow">03 — MULAI DARI SATU MOMEN</p>
            <h2>Countdown-mu sudah<br /><em>bisa mulai sekarang.</em></h2>
          </div>
          <div className="closing-action">
            <p>Waktunya adalah salah satu komponen mandiri pertama di ekosistem ini. Coba buat countdown untuk event-mu.</p>
            <a className="button button-lime" href={waktunyaURL} rel="noreferrer" target="_blank">Buka Waktunya <span aria-hidden="true">↗</span></a>
          </div>
          <span aria-hidden="true" className="closing-star">✳</span>
        </div>
      </section>

      <footer className="footer wrap">
        <a aria-label="bikinevents.com, kembali ke atas" className="brand" href="#home">
          <span aria-hidden="true" className="brand-mark">b</span>
          <span>bikinevents<span className="brand-dot">.com</span></span>
        </a>
        <p>Lebih banyak ruang untuk cerita sebuah acara.</p>
        <a className="footer-link" href={waktunyaURL} rel="noreferrer" target="_blank">waktunya.bikinevents.com <span aria-hidden="true">↗</span></a>
      </footer>
    </main>
  );
}
