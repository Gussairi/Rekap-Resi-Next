import Link from "next/link";
import {
  FaArrowRight,
  FaChartLine,
  FaClock,
  FaDatabase,
  FaShieldAlt,
  FaUsersCog,
} from "react-icons/fa";
import { Badge } from "@/components/ui/badge";

const serviceOfferings = [
  {
    icon: FaUsersCog,
    title: "Digital Operations",
    description:
      "Perapihan proses operasional harian dengan automasi workflow yang terukur dan mudah diadopsi tim.",
    deliverables: [
      "Audit alur kerja end-to-end",
      "Dashboard eksekutif dan operasional",
      "SOP digital + panduan adopsi",
    ],
    timeline: "4 - 6 minggu",
  },
  {
    icon: FaDatabase,
    title: "System Integration",
    description:
      "Integrasi data antar sistem agar keputusan bisnis berbasis data realtime dan tidak terpecah di banyak tools.",
    deliverables: [
      "Mapping data antar platform",
      "API integration dan sinkronisasi",
      "Monitoring reliabilitas integrasi",
    ],
    timeline: "6 - 8 minggu",
  },
  {
    icon: FaShieldAlt,
    title: "Support & Maintenance",
    description:
      "Pendampingan pasca-rilis untuk memastikan sistem stabil, aman, dan berkembang sesuai kebutuhan bisnis.",
    deliverables: [
      "SLA support prioritas",
      "Perawatan keamanan berkala",
      "Roadmap peningkatan fitur",
    ],
    timeline: "Kontrak bulanan",
  },
];

const collaborationSteps = [
  {
    title: "Discovery Sprint",
    description:
      "Kami wawancara stakeholder utama untuk memetakan bottleneck dan dampak bisnis paling kritis.",
  },
  {
    title: "Blueprint Solusi",
    description:
      "Menyusun arsitektur implementasi bertahap dengan prioritas quick wins dan mitigasi risiko.",
  },
  {
    title: "Build & Validate",
    description:
      "Eksekusi iteratif dengan validasi mingguan agar hasil tetap relevan terhadap kebutuhan lapangan.",
  },
  {
    title: "Scale & Optimize",
    description:
      "Setelah stabil, kami fokus ke optimasi performa, reliability, dan perluasan cakupan sistem.",
  },
];

const impactMetrics = [
  {
    label: "Efisiensi Proses",
    value: "2.4x",
    progress: 82,
    detail: "Rata-rata kenaikan output operasional setelah implementasi.",
  },
  {
    label: "Waktu Respons",
    value: "-62%",
    progress: 76,
    detail: "Pemangkasan lead time proses kritis dibanding baseline manual.",
  },
  {
    label: "SLA Dukungan",
    value: "99.5%",
    progress: 95,
    detail: "Monitoring aktif dengan alur eskalasi yang lebih terstruktur.",
  },
];

const commitmentBadges = [
  "Discovery 7 hari",
  "Validasi mingguan",
  "Roadmap 90 hari",
];

const firstSprintFocus = [
  "Mapping bottleneck inbound-outbound process.",
  "Integrasi data utama ke satu dashboard operasional.",
  "SOP digital dan onboarding untuk user inti.",
];

const faqItems = [
  {
    question: "Apakah layanan bisa dimulai dari skala kecil?",
    answer:
      "Bisa. Kami biasanya mulai dari 1 proses prioritas agar value terlihat cepat sebelum rollout lebih luas.",
  },
  {
    question: "Apakah tim non-teknis akan ikut didampingi?",
    answer:
      "Ya. Setiap implementasi mencakup onboarding pengguna, SOP, dan sesi handover agar adopsi berjalan mulus.",
  },
  {
    question: "Bagaimana model kolaborasi proyeknya?",
    answer:
      "Ritme kerja kami berbasis sprint mingguan dengan update progres, blocker, dan next action yang transparan.",
  },
];

export const metadata = {
  title: "Layanan | Rekap Resi",
  description:
    "Layanan Rekap Resi untuk digital operations, system integration, dan support berkelanjutan yang berfokus pada dampak bisnis.",
};

export default function ServicePage() {
  return (
    <div className="bg-slate-50">
      <section className="min-h-screen-minus-header flex items-center bg-linear-to-b from-slate-950 via-slate-900 to-blue-950 pb-20 pt-28">
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <article className="relative z-10">
            <Badge className="inline-flex rounded-full border border-sky-300/30 bg-sky-400/10 px-4 py-4 text-xs font-semibold text-sky-100">
              Service Blueprint
            </Badge>
            <h1 className="mt-6 text-5xl font-black leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Layanan dengan pendekatan
              <span className="block text-sky-300">operational-first execution</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Dari audit proses hingga maintenance berkelanjutan, kami membantu
              tim Anda membangun sistem yang stabil, terukur, dan siap dipakai
              untuk keputusan harian yang lebih cepat.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center rounded-2xl bg-sky-600 px-7 py-3.5 text-sm font-semibold text-white shadow-md shadow-slate-900/20 transition-colors hover:bg-sky-500"
              >
                Konsultasi Sekarang
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center rounded-2xl border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-semibold text-slate-100 hover:bg-white/10"
              >
                Pelajari Cara Kerja Kami
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap gap-2.5">
              {commitmentBadges.map((item) => (
                <p
                  key={item}
                  className="rounded-full border border-sky-300/20 bg-sky-500/10 px-4 py-2 text-xs font-semibold text-sky-100"
                >
                  {item}
                </p>
              ))}
            </div>
          </article>

          <aside className="relative z-10">
            <article className="rounded-3xl border border-sky-200/20 bg-slate-900/80 p-6 shadow-[0_30px_80px_-35px_rgba(30,64,175,0.55)] backdrop-blur-md sm:p-7">
              <header className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-sky-200/80">
                    Operational Impact Snapshot
                  </p>
                  <h2 className="mt-2 text-xl font-bold text-white">
                    Target hasil dalam 90 hari
                  </h2>
                </div>
                <Badge className="rounded-xl border border-white/15 bg-white/5 px-3 py-3 text-xs font-semibold text-slate-100">
                  Klien Aktif 40+
                </Badge>
              </header>

              <div className="mt-6 space-y-4">
                {impactMetrics.map((metric) => (
                  <article
                    key={metric.label}
                    className="rounded-2xl border border-white/10 bg-slate-950/70 p-4"
                  >
                    <div className="flex items-end justify-between gap-3">
                      <p className="text-sm font-semibold text-slate-100">{metric.label}</p>
                      <p className="text-lg font-black text-sky-300">{metric.value}</p>
                    </div>
                    <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
                      <span
                        className="block h-full rounded-full bg-linear-to-r from-sky-400 to-blue-500"
                        style={{ width: `${metric.progress}%` }}
                      />
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-300">
                      {metric.detail}
                    </p>
                  </article>
                ))}
              </div>

              <article className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs font-semibold uppercase tracking-widest text-slate-300">
                  Prioritas sprint pertama
                </p>
                <ul className="mt-3 space-y-2.5 text-sm text-slate-100">
                  {firstSprintFocus.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-1.5 h-2 w-2 rounded-full bg-sky-300" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </article>
          </aside>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24" aria-labelledby="service-catalog-title">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <header className="mx-auto mb-12 max-w-3xl text-center">
            <Badge className="inline-flex rounded-full bg-sky-100 px-4 py-3 text-xs font-semibold text-sky-700">
              Paket Layanan
            </Badge>
            <h2 id="service-catalog-title" className="mt-4 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
              Tiga area layanan untuk mempercepat transformasi tim Anda
            </h2>
          </header>

          <div className="grid gap-5 lg:grid-cols-3">
            {serviceOfferings.map((service) => {
              const Icon = service.icon;

              return (
                <article
                  key={service.title}
                  className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm"
                >
                  <div className="inline-flex rounded-xl bg-sky-100 p-3 text-sky-700">
                    <Icon aria-hidden="true" className="text-lg" />
                  </div>

                  <h3 className="mt-5 text-xl font-bold text-slate-900">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {service.description}
                  </p>

                  <ul className="mt-5 space-y-2 text-sm text-slate-700">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-sky-600" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-xs font-semibold text-slate-700">
                    <FaClock aria-hidden="true" className="text-sky-700" />
                    Durasi estimasi: {service.timeline}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-slate-100 py-20 sm:py-24" aria-labelledby="collaboration-title">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <header className="mb-10 max-w-3xl">
            <Badge className="inline-flex rounded-full bg-sky-100 px-4 py-3 text-xs font-semibold text-sky-700">
              Framework Eksekusi
            </Badge>
            <h2 id="collaboration-title" className="mt-4 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
              Alur kolaborasi yang menjaga proyek tetap jelas dari awal
            </h2>
          </header>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {collaborationSteps.map((step, index) => (
              <article
                key={step.title}
                className="rounded-2xl border border-slate-200 bg-white p-6"
              >
                <p className="text-xs font-bold text-sky-700">Tahap 0{index + 1}</p>
                <h3 className="mt-3 text-lg font-bold text-slate-900">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-100 py-20 sm:py-24" aria-labelledby="faq-title">
        <div className="mx-auto w-full max-w-5xl px-5 sm:px-8">
          <header className="mx-auto mb-10 max-w-3xl text-center">
            <p className="inline-flex rounded-full bg-slate-100 px-4 py-1.5 text-xs font-semibold text-slate-700">
              FAQ
            </p>
            <h2 id="faq-title" className="mt-4 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
              Pertanyaan yang paling sering ditanyakan sebelum memulai proyek
            </h2>
          </header>

          <div className="grid gap-4">
            {faqItems.map((item) => (
              <article
                key={item.question}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-6"
              >
                <h3 className="text-base font-bold text-slate-900">{item.question}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {item.answer}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-900 py-20 sm:py-24" aria-labelledby="service-cta-title">
        <div className="mx-auto w-full max-w-5xl px-5 text-center sm:px-8">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-200">
            <FaChartLine aria-hidden="true" className="text-sky-300" />
            Fokus kami adalah dampak, bukan sekadar delivery fitur
          </p>
          <h2 id="service-cta-title" className="mt-6 text-3xl font-black tracking-tight text-white sm:text-5xl">
            Siap memprioritaskan proses bisnis yang paling perlu dibenahi?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-slate-300">
            Ceritakan konteks operasional Anda, lalu kami bantu petakan langkah
            implementasi paling realistis untuk 30-90 hari ke depan.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex w-full items-center justify-center rounded-2xl bg-sky-600 px-8 py-4 text-sm font-semibold text-white shadow-md shadow-slate-900/20 hover:bg-sky-500 sm:w-auto"
            >
              Mulai Diskusi
            </Link>
            <Link
              href="/about"
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/20 bg-white/5 px-8 py-4 text-sm font-semibold text-slate-100 hover:bg-white/10 sm:w-auto"
            >
              Lihat Profil Tim
              <FaArrowRight aria-hidden="true" className="text-xs" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}