import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import Link from "next/link";

const heroHighlights = [
  { label: "Proyek Terselesaikan", value: "120+" },
  { label: "Klien Aktif", value: "80+" },
  { label: "Kepuasan Klien", value: "98%" },
];

const servicePreview = [
  {
    title: "Digital Operations",
    description:
      "Automasi alur operasional harian agar tim bekerja lebih cepat dan minim human error.",
  },
  {
    title: "System Integration",
    description:
      "Integrasi data antar platform internal dan eksternal untuk meningkatkan visibilitas bisnis.",
  },
  {
    title: "Support & Maintenance",
    description:
      "Pendampingan teknis berkelanjutan agar sistem tetap stabil, aman, dan siap berkembang.",
  },
];

const valuePoints = [
  "Tim berpengalaman di implementasi web app dan sistem internal.",
  "Pendekatan berbasis kebutuhan bisnis, bukan sekadar fitur.",
  "Dokumentasi rapi dan proses handover yang mudah dipahami.",
  "Komunikasi transparan dari fase perencanaan hingga rilis.",
];

const trustMetrics = [
  {
    label: "Klien Aktif",
    value: "40+",
  },
  {
    label: "Jam Dukungan / Minggu",
    value: "120",
  },
  {
    label: "Pertumbuhan Efisiensi",
    value: "2.4x",
  },
];

export default function HomePage() {
  return (
    <div>
      <section className="min-h-screen-minus-header flex items-center bg-linear-to-b from-slate-950 via-slate-900 to-blue-950 py-20">
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:items-center">
          <article>
            <Badge className="inline-flex rounded-full border border-sky-300/30 bg-sky-400/10 px-4 py-4 text-xs font-semibold text-sky-100">
              Company Profile
            </Badge>
            <h1 className="mt-6 text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Solusi Digital Bisnis
              <span className="text-sky-300">
                {" "}
                yang Terukur
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Rekap Resi Nusantara membantu perusahaan membangun sistem digital
              yang stabil, efisien, dan siap scale lewat layanan konsultasi,
              pengembangan, serta pendampingan implementasi.
            </p>

            <ul className="mt-6 space-y-2.5 text-sm text-slate-200" aria-label="Keunggulan utama">
              {valuePoints.slice(0, 3).map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-emerald-300" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/service"
                className="inline-flex items-center rounded-2xl bg-sky-600 px-7 py-3.5 text-sm font-semibold text-white shadow-md shadow-slate-900/20 transition-colors hover:bg-sky-500"
              >
                Lihat Layanan
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center rounded-2xl border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-semibold text-slate-100"
              >
                Jadwalkan Konsultasi
              </Link>
            </div>

            <div className="mt-10 grid max-w-xl grid-cols-3 gap-4">
              {heroHighlights.map((item) => (
                <div key={item.label}>
                  <p className="text-2xl font-extrabold text-white">{item.value}</p>
                  <p className="text-xs text-slate-300">{item.label}</p>
                </div>
              ))}
            </div>
          </article>

          <aside className="rounded-3xl border border-white/15 bg-white/5 p-3 shadow-lg shadow-slate-950/20">
            <figure className="overflow-hidden rounded-2xl border border-white/10 bg-slate-900">
              <Image
                src="/images/team-business-meeting.jpg"
                alt="Tim bisnis sedang berdiskusi dalam meeting"
                width={1200}
                height={900}
                priority
                className="h-80 w-full object-cover lg:h-105"
              />
            </figure>
            <figcaption className="mt-2 text-center text-xs italic text-slate-300">
              sumber foto:{" "}
              <a
                href="https://www.freepik.com/premium-photo/marketing-analysis-sales-performance-team-business-meeting-concept_1287904.htm#from_element=cross_selling__photo"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sky-400 hover:text-sky-500"
              >
                Freepik
              </a>
            </figcaption>
          </aside>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white py-10" aria-label="Metrik kepercayaan">
        <div className="mx-auto flex flex-wrap justify-center w-full max-w-7xl gap-6 sm:gap-4  px-5 sm:px-8">
          {trustMetrics.map((metric) => {
            return (
              <article
                key={metric.label}
                className="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4"
              >
                <div className="flex items-center gap-4">
                  <p className="text-2xl font-black text-sky-700">{metric.value}</p>
                  <p className="text-sm text-wrap text-slate-500">{metric.label}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="bg-slate-100 py-20" aria-labelledby="service-preview-title">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <header className="mx-auto mb-12 max-w-3xl text-center">
            <p className="inline-flex rounded-full bg-sky-100 px-4 py-1.5 text-xs font-semibold text-sky-700">
              Layanan Utama
            </p>
            <h2 id="service-preview-title" className="mt-4 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
              Solusi praktis untuk tantangan operasional Anda
            </h2>
            <p className="mt-4 text-slate-600">
              Kami menggabungkan strategi bisnis, eksekusi teknis, dan
              pendampingan berkelanjutan untuk membantu tim Anda mencapai hasil
              yang terukur.
            </p>
          </header>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {servicePreview.map((service) => {
              return (
                <article
                  key={service.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <h3 className="mt-3 text-lg font-bold text-slate-900">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {service.description}
                  </p>
                </article>
              );
            })}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/service"
              className="inline-flex items-center rounded-2xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 hover:border-slate-400"
            >
              Lihat Semua Layanan
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-20" aria-labelledby="about-preview-title">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[1.2fr_1fr]">
          <article>
            <Badge className="inline-flex rounded-full bg-sky-100 px-4 py-3 text-xs font-semibold text-sky-700">
              Tentang Kami
            </Badge>
            <h2 id="about-preview-title" className="mt-4 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
              Tim yang fokus pada hasil bisnis, bukan hanya output teknis
            </h2>
            <p className="mt-5 max-w-2xl leading-relaxed text-slate-600">
              Sejak awal berdiri, kami membantu perusahaan mengurangi beban
              proses manual melalui pendekatan implementasi bertahap. Setiap
              inisiatif dimulai dari pemetaan masalah, validasi kebutuhan, lalu
              eksekusi sistem yang berkelanjutan.
            </p>
            <p className="mt-4 max-w-2xl leading-relaxed text-slate-600">
              Fokus kami adalah memastikan solusi yang dibangun mudah dipakai
              oleh tim operasional, bukan sekadar terlihat bagus saat demo.
            </p>

            <Link
              href="/about"
              className="mt-7 inline-flex items-center rounded-2xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-slate-900/20"
            >
              Kenal Lebih Dekat
            </Link>
          </article>

          <aside className="grid gap-4">
            <article className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <h3 className="text-sm font-semibold text-slate-700">
                Visi
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">
                Menjadi mitra transformasi digital paling terpercaya untuk bisnis
                menengah di Indonesia.
              </p>
            </article>

            <article className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <h3 className="text-sm font-semibold text-slate-700">
                Misi
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">
                Membangun solusi yang relevan, scalable, dan mudah dioperasikan
                oleh tim non-teknis.
              </p>
            </article>

            <article className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <h3 className="text-sm font-semibold text-slate-700">
                Nilai Kerja
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">
                Integritas, kecepatan eksekusi, dan kolaborasi yang sehat dalam
                setiap proyek.
              </p>
            </article>
          </aside>
        </div>
      </section>

      <section className="bg-slate-900 py-20" aria-labelledby="cta-title">
        <div className="mx-auto w-full max-w-5xl px-5 text-center sm:px-8">
          <h2 id="cta-title" className="mt-6 text-3xl font-black tracking-tight text-white sm:text-5xl">
            Siap membangun sistem yang benar-benar dipakai tim Anda?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-slate-300">
            Mulai dengan diskusi kebutuhan bisnis, lalu kami bantu petakan
            strategi implementasi paling realistis untuk fase awal.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex w-full items-center justify-center rounded-2xl bg-sky-600 px-8 py-4 text-sm font-semibold text-white shadow-md shadow-slate-900/20 sm:w-auto"
            >
              Hubungi Kami
            </Link>
            <Link
              href="/about"
              className="inline-flex w-full items-center justify-center rounded-2xl border border-white/20 bg-white/5 px-8 py-4 text-sm font-semibold text-slate-100 sm:w-auto"
            >
              Tentang Kami
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}