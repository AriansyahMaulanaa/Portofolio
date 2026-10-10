import { useState, type ReactNode } from 'react'
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Bot,
  BriefcaseBusiness,
  Check,
  Code2,
  Database,
  Download,
  Github,
  Linkedin,
  Mail,
  Menu,
  Server,
  ShieldCheck,
  Smartphone,
  X,
  type LucideIcon,
} from 'lucide-react'
import { Starfield } from '@/components/Starfield'
import { portfolioLinks, projectLinks } from '@/data/portfolio'

type NavItem = { href: string; label: string }

const NAV_ITEMS: NavItem[] = [
  { href: '#about', label: 'Tentang' },
  { href: '#projects', label: 'Proyek' },
  { href: '#skills', label: 'Keahlian' },
  { href: '#experience', label: 'Pengalaman' },
  { href: '#contact', label: 'Kontak' },
]

const SKILL_GROUPS: { title: string; icon: LucideIcon; items: string[] }[] = [
  { title: 'Bahasa pemrograman', icon: Code2, items: ['Java', 'Kotlin', 'Dart', 'PHP', 'JavaScript'] },
  { title: 'Web & styling', icon: Smartphone, items: ['HTML', 'CSS', 'Tailwind CSS'] },
  { title: 'Framework & library', icon: Server, items: ['Laravel', 'Flutter', 'React'] },
  { title: 'Database', icon: Database, items: ['MySQL', 'PostgreSQL', 'SQLite'] },
  { title: 'Tools & lingkungan', icon: BriefcaseBusiness, items: ['Git / GitHub', 'Docker', 'Linux', 'Windows', 'SSH'] },
  {
    title: 'Pengembangan sistem',
    icon: ShieldCheck,
    items: ['REST API', 'Integrasi backend & aplikasi', 'Penyimpanan lokal', 'Sinkronisasi data', 'Hak akses pengguna'],
  },
  {
    title: 'AI & otomasi',
    icon: Bot,
    items: ['Mengikuti perkembangan AI', 'Pemanfaatan AI dalam pengembangan', 'Eksplorasi AI agent untuk efisiensi operasional'],
  },
]

const SYSTEM_MODULES = [
  { title: 'SDM', detail: 'Kepegawaian, presensi, shift, cuti, dan penggajian.' },
  { title: 'Pengadaan & persediaan', detail: 'Pemasok, purchase order, penerimaan, perpindahan stok, dan stock opname.' },
  { title: 'Penjualan', detail: 'Transaksi POS dan pelaporan penjualan.' },
  { title: 'Keuangan', detail: 'Pencatatan keuangan, alur persetujuan, dan laporan.' },
  { title: 'Pemantauan', detail: 'Dashboard operasional, KPI, dan pemantauan aktivitas.' },
  { title: 'Akses & integrasi', detail: 'Hak akses pengguna, penyimpanan lokal, dan sinkronisasi dengan server.' },
]

const SOCIAL_LINKS = [
  { label: 'GitHub', href: portfolioLinks.github, icon: Github },
  { label: 'LinkedIn', href: portfolioLinks.linkedin, icon: Linkedin },
].filter(link => isAvailableHref(link.href))

function isAvailableHref(href: string) {
  return Boolean(href.trim()) && href !== '#'
}

function SectionHeading({
  number,
  eyebrow,
  title,
  titleId,
  children,
}: {
  number: string
  eyebrow: string
  title: string
  titleId: string
  children?: ReactNode
}) {
  return (
    <div className="section-heading">
      <div className="section-heading-label">
        <span className="section-number">{number}</span>
        <span className="eyebrow">{eyebrow}</span>
      </div>
      <div className="section-heading-content">
        <h2 id={titleId}>{title}</h2>
        {children && <div className="section-intro">{children}</div>}
      </div>
    </div>
  )
}

function ProjectLink({ href, children }: { href: string; children: ReactNode }) {
  if (!isAvailableHref(href)) return null
  return (
    <a className="text-link" href={href} target="_blank" rel="noreferrer">
      {children}<ArrowUpRight size={15} aria-hidden="true" />
    </a>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const cvAvailable = isAvailableHref(portfolioLinks.cv)

  return (
    <div className="site-shell">
      <Starfield />
      <a className="skip-link" href="#main">Lewati ke konten</a>

      <header className="site-header">
        <div className="nav-wrap">
          <a className="brand" href="#top" aria-label="Ariansyah Maulana, ke beranda">
            <span className="brand-mark" aria-hidden="true"><span /></span>
            <span className="brand-name">arian<span>stars</span></span>
          </a>

          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Tutup navigasi' : 'Buka navigasi'}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen(open => !open)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          <nav id="primary-navigation" className={menuOpen ? 'primary-nav is-open' : 'primary-nav'} aria-label="Navigasi utama">
            {NAV_ITEMS.map(item => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>
            ))}
            <a className="nav-contact" href="#contact" onClick={() => setMenuOpen(false)}>
              Hubungi saya <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero section-wrap" id="top" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow"><span className="status-dot" /> Software development · web, mobile & sistem operasional</p>
            <h1 id="hero-title">Ariansyah<br /><span>Maulana</span></h1>
            <p className="hero-lead">Saya menghubungkan kebutuhan operasional dengan pengembangan website, aplikasi mobile, dan sistem bisnis.</p>
            <p className="hero-description">Mahasiswa S1 Teknik Informatika dengan pengalaman empat tahun di operasional Bandara Soekarno-Hatta. Saat ini merintis Aksara dan mengembangkan Arian System, platform manajemen operasional.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Lihat Proyek <ArrowDownRight size={17} aria-hidden="true" /></a>
              {cvAvailable ? (
                <a className="button button-secondary" href={portfolioLinks.cv} download>
                  Unduh CV <Download size={16} aria-hidden="true" />
                </a>
              ) : (
                <div className="cv-action">
                  <button className="button button-secondary" type="button" disabled aria-describedby="cv-hint">
                    Unduh CV <Download size={16} aria-hidden="true" />
                  </button>
                  <span id="cv-hint" className="cv-hint">CV belum tersedia</span>
                </div>
              )}
            </div>
            <a className="hero-scroll" href="#about"><span /> Gulir untuk mengenal lebih jauh</a>
          </div>

          <div className="hero-art" aria-hidden="true">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="orbit-core"><span className="core-star">✳</span></div>
            <span className="orbit-node node-one" />
            <span className="orbit-node node-two" />
            <span className="orbit-label label-top">OPERATIONS</span>
            <span className="orbit-label label-bottom">DIGITAL SYSTEMS</span>
            <div className="art-caption"><span className="caption-line" /> Memahami alur. Merancang sistem.</div>
          </div>
        </section>

        <section className="content-section section-wrap" id="about" aria-labelledby="about-title">
          <SectionHeading number="01" eyebrow="Tentang saya" title="Memahami proses, lalu membangunnya." titleId="about-title">
            Pengalaman operasional membentuk cara saya melihat produk: sistem harus membantu pekerjaan sehari-hari, menjaga data tetap tertata, dan memberi informasi yang mudah ditindaklanjuti.
          </SectionHeading>
          <div className="about-grid">
            <div className="about-copy">
              <p>Saya mahasiswa S1 Teknik Informatika yang telah bekerja selama empat tahun di Bandara Soekarno-Hatta. Tanggung jawab saya berkembang dari kasir, supervisor, hingga Area Koordinator.</p>
              <p>Pengalaman itu memberi saya pemahaman langsung tentang transaksi, pencatatan, koordinasi pekerjaan, pengawasan, dan pelaporan. Sekarang, saya menerapkan pemahaman tersebut saat merancang dan mengembangkan website serta aplikasi untuk kebutuhan bisnis.</p>
              <p>Melalui <strong>Aksara</strong>, saya merintis produk digital dan sedang mengembangkan Arian System sebagai platform SaaS manajemen operasional.</p>
            </div>
            <aside className="operational-card" aria-label="Fokus pemahaman operasional">
              <p className="card-overline">Sudut pandang operasional</p>
              <h3>Alur kerja nyata<br />sebagai titik awal.</h3>
              <ul>
                {['Transaksi & pencatatan data', 'Koordinasi pekerjaan', 'Pengawasan operasional', 'Informasi & pelaporan'].map(item => (
                  <li key={item}><Check size={15} aria-hidden="true" /> {item}</li>
                ))}
              </ul>
              <span className="card-orbit" aria-hidden="true" />
            </aside>
          </div>
        </section>

        <section className="content-section section-wrap" id="projects" aria-labelledby="projects-title">
          <SectionHeading number="02" eyebrow="Proyek pilihan" title="Dari produk operasional hingga website." titleId="projects-title">
            Saya membedakan produk yang saya kembangkan sendiri dari website yang dibuat untuk kebutuhan tertentu.
          </SectionHeading>

          <article className="featured-project" aria-labelledby="arian-title">
            <div className="featured-topline">
              <span className="project-kicker">Produk Aksara <span>·</span> Platform SaaS</span>
              <span className="project-status"><span /> Dalam pengembangan</span>
            </div>
            <div className="featured-layout">
              <div className="featured-copy">
                <h3 id="arian-title">Arian System</h3>
                <p className="project-subtitle">Platform manajemen operasional perusahaan</p>
                <p className="project-description">Saya mengembangkan Arian System untuk menyatukan proses kerja dan pencatatan lintas fungsi operasional dalam satu platform. Cakupannya meliputi SDM, pengadaan, persediaan, penjualan, keuangan, serta pemantauan kinerja.</p>
                <div className="project-meta">
                  <div>
                    <span className="meta-label">Peran & kontribusi</span>
                    <p>Perancangan dan pengembangan aplikasi Flutter, layanan Laravel, integrasi REST API, penyimpanan lokal, serta alur sinkronisasi data.</p>
                  </div>
                  <div>
                    <span className="meta-label">Pendekatan teknis</span>
                    <p>Flutter/Dart dengan SQLite melalui Drift, terhubung ke backend Laravel/PHP. Dukungan dan alur setiap modul masih dalam pengembangan.</p>
                  </div>
                </div>
                <div className="tech-list" aria-label="Teknologi Arian System">
                  {['Laravel / PHP', 'Flutter / Dart', 'REST API', 'SQLite / Drift'].map(tech => <span key={tech}>{tech}</span>)}
                </div>
                <p className="project-caveat">Platform sedang dikembangkan; ketersediaan tiap modul mengikuti tahap pengerjaan.</p>
                {(isAvailableHref(projectLinks.arianSystemDemo) || isAvailableHref(projectLinks.arianSystemRepository)) && (
                  <div className="project-links">
                    <ProjectLink href={projectLinks.arianSystemDemo}>Lihat demo</ProjectLink>
                    <ProjectLink href={projectLinks.arianSystemRepository}>Repository</ProjectLink>
                  </div>
                )}
              </div>

              <div className="system-screenshots" aria-label="Cuplikan antarmuka Arian System dari proyek">
                <figure className="screenshot screenshot-main">
                  <img src={`${import.meta.env.BASE_URL}images/arian-system/display-management.png`} alt="Tangkapan layar halaman pengelolaan perangkat display Arian System" loading="lazy" />
                  <figcaption>Antarmuka web · pengelolaan display</figcaption>
                </figure>
                <figure className="screenshot screenshot-mobile">
                  <img src={`${import.meta.env.BASE_URL}images/arian-system/pos-mobile.png`} alt="Tangkapan layar aplikasi kasir Arian System pada ponsel" loading="lazy" />
                  <figcaption>Aplikasi kasir · mobile</figcaption>
                </figure>
                <span className="screenshot-note"><span /> Tangkapan layar dari proyek</span>
              </div>
            </div>

            <div className="module-area">
              <div className="module-heading">
                <div><span className="meta-label">Cakupan modul</span><h4>Proses operasional yang dirancang</h4></div>
                <span className="module-count">6 area</span>
              </div>
              <div className="module-grid">
                {SYSTEM_MODULES.map((module, index) => (
                  <div className="module-item" key={module.title}>
                    <span className="module-index">0{index + 1}</span>
                    <div><h5>{module.title}</h5><p>{module.detail}</p></div>
                  </div>
                ))}
              </div>
            </div>
          </article>

          <div className="project-grid">
            <article className="project-card" aria-labelledby="travel-title">
              <div className="project-card-top"><span className="project-kicker">Website informasi</span><ArrowUpRight size={17} aria-hidden="true" /></div>
              <div className="image-placeholder" aria-label="Tempat untuk screenshot asli website travel">
                <span className="placeholder-orbit" aria-hidden="true" /><span>Screenshot asli<br />belum ditambahkan</span>
              </div>
              <div className="project-card-copy">
                <h3 id="travel-title">Website Layanan Travel</h3>
                <p>Website untuk menampilkan profil dan informasi layanan travel. Deskripsi ini tidak mengasumsikan fitur booking, pembayaran, atau integrasi API.</p>
                <div className="tech-list"><span>HTML</span><span>Tailwind CSS</span><span>JavaScript</span></div>
                {isAvailableHref(projectLinks.travelDemo) && <div className="project-links"><ProjectLink href={projectLinks.travelDemo}>Lihat website</ProjectLink></div>}
              </div>
            </article>

            <article className="project-card" aria-labelledby="portfolio-title">
              <div className="project-card-top"><span className="project-kicker">Proyek pribadi</span><ArrowUpRight size={17} aria-hidden="true" /></div>
              <div className="image-placeholder" aria-label="Tempat untuk screenshot portofolio">
                <span className="placeholder-orbit placeholder-orbit-two" aria-hidden="true" /><span>Screenshot portofolio<br />dapat ditambahkan di sini</span>
              </div>
              <div className="project-card-copy">
                <h3 id="portfolio-title">Website Portofolio</h3>
                <p>Portofolio pribadi yang merangkum profil, proyek, keahlian, pengalaman, dan kontak dengan tata letak responsif.</p>
                <div className="tech-list"><span>React</span><span>TypeScript</span><span>Tailwind CSS</span><span>Vite</span></div>
                {isAvailableHref(projectLinks.portfolioRepository) && <div className="project-links"><ProjectLink href={projectLinks.portfolioRepository}>Repository</ProjectLink></div>}
              </div>
            </article>
          </div>
          <p className="project-note">Screenshot untuk website travel dan portofolio belum tersedia. Tempat di atas adalah penanda, bukan gambar produk.</p>
        </section>

        <section className="content-section section-wrap" id="skills" aria-labelledby="skills-title">
          <SectionHeading number="03" eyebrow="Keahlian teknis" title="Perangkat untuk membangun sistem yang berguna." titleId="skills-title">
            Teknologi dan area kerja yang saya gunakan dalam pengembangan website dan aplikasi operasional.
          </SectionHeading>
          <div className="skills-grid">
            {SKILL_GROUPS.map(({ title, icon: Icon, items }, index) => (
              <article className="skill-card" key={title}>
                <div className="skill-card-head"><span className="skill-icon"><Icon size={18} aria-hidden="true" /></span><span className="skill-index">0{index + 1}</span></div>
                <h3>{title}</h3>
                <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section section-wrap" id="experience" aria-labelledby="experience-title">
          <SectionHeading number="04" eyebrow="Pengalaman" title="Berangkat dari lapangan, berkembang ke produk digital." titleId="experience-title">
            Perjalanan kerja yang menggabungkan pengalaman langsung di operasional dan pengembangan perangkat lunak.
          </SectionHeading>
          <div className="experience-list">
            <article className="experience-item">
              <div className="experience-date"><span>2026 — Sekarang</span><span className="experience-marker" /></div>
              <div className="experience-body">
                <div className="experience-title-row"><div><h3>Aksara</h3><p className="experience-role">Founder &amp; Software Developer</p></div><span className="experience-type">Produk digital</span></div>
                <p>Merintis pengembangan produk digital, termasuk website dan aplikasi untuk kebutuhan bisnis. Saat ini fokus mengembangkan Arian System, platform SaaS manajemen operasional.</p>
              </div>
            </article>
            <article className="experience-item">
              <div className="experience-date"><span>2025 — Sekarang</span><span className="experience-marker" /></div>
              <div className="experience-body">
                <div className="experience-title-row"><div><h3>Pengembang Website Independen</h3><p className="experience-role">Pekerjaan berdasarkan permintaan individu</p></div><span className="experience-type">Independen</span></div>
                <p>Mengerjakan website sesuai kebutuhan pemesan individu, kemudian melakukan penyesuaian dan revisi berdasarkan masukan yang diberikan.</p>
              </div>
            </article>
            <article className="experience-item">
              <div className="experience-date"><span>2021 — 2025</span><span className="experience-marker" /></div>
              <div className="experience-body">
                <div className="experience-title-row"><div><h3>CV Mandiri Sukses Pratama</h3><p className="experience-role">Bandara Soekarno-Hatta</p></div><span className="experience-type">Operasional</span></div>
                <div className="career-progression">
                  <div><span>2021 — 2023</span><p>Kasir</p></div>
                  <div><span>2023 — 2024</span><p>Supervisor</p></div>
                  <div><span>2024 — 2025</span><p>Area Koordinator</p></div>
                </div>
                <p className="experience-summary">Tanggung jawab berkembang dari transaksi harian hingga pengawasan dan koordinasi area operasional.</p>
              </div>
            </article>
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact" aria-labelledby="contact-title">
          <div className="contact-orbit" aria-hidden="true"><span /></div>
          <div className="contact-content">
            <div className="section-heading-label"><span className="section-number">05</span><span className="eyebrow">Kontak</span></div>
            <h2 id="contact-title">Mari berbicara tentang<br /><span>sistem yang lebih baik.</span></h2>
            <p>Terbuka untuk peluang kerja di bidang pengembangan website dan sistem operasional, serta percakapan profesional seputar produk digital.</p>
            <div className="contact-actions">
              {isAvailableHref(portfolioLinks.email) && (
                <a className="button button-primary" href={`mailto:${portfolioLinks.email}`}><Mail size={16} aria-hidden="true" /> {portfolioLinks.email}</a>
              )}
              {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
                <a className="button button-secondary" key={label} href={href} target="_blank" rel="noreferrer"><Icon size={16} aria-hidden="true" /> {label} <ArrowUpRight size={14} aria-hidden="true" /></a>
              ))}
            </div>
            <div className="contact-domain"><span className="status-dot" /> arianstars.web.id</div>
          </div>
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <a className="brand" href="#top"><span className="brand-mark" aria-hidden="true"><span /></span><span className="brand-name">arian<span>stars</span></span></a>
        <p>© {new Date().getFullYear()} Ariansyah Maulana. Dibuat dengan fokus pada kejelasan.</p>
        <a className="footer-top" href="#top">Kembali ke atas <ArrowRight size={15} aria-hidden="true" /></a>
      </footer>
    </div>
  )
}
