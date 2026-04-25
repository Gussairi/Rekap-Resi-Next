import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";

const companyStats = [
  { label: "Tahun Pengalaman", value: "8+" },
  { label: "Proyek Terselesaikan", value: "120+" },
  { label: "Klien Aktif", value: "40+" },
  { label: "SLA Dukungan", value: "99.5%" },
];

const coreValues = [
  {
    title: "Outcome-Driven",
    description:
      "Setiap fitur harus berdampak langsung pada efisiensi operasional dan kualitas keputusan bisnis.",
  },
  {
    title: "Kolaborasi Transparan",
    description:
      "Kami menjaga ritme komunikasi yang jelas agar semua pihak memahami prioritas dan progres proyek.",
  },
  {
    title: "Build for Adoption",
    description:
      "Solusi dirancang agar mudah digunakan oleh tim non-teknis, bukan hanya terlihat baik saat demo.",
  },
  {
    title: "Sustainable Delivery",
    description:
      "Arsitektur dan dokumentasi dipersiapkan sejak awal supaya sistem tetap sehat seiring pertumbuhan bisnis.",
  },
];

const collaborationFlow = [
  {
    step: "01",
    title: "Audit Proses",
    description:
      "Kami memetakan bottleneck utama, alur kerja tim, serta prioritas dampak yang paling urgent.",
  },
  {
    step: "02",
    title: "Desain Solusi",
    description:
      "Rencana implementasi dibagi per fase agar risiko terkendali dan hasil bisa dilihat lebih cepat.",
  },
  {
    step: "03",
    title: "Implementasi Bertahap",
    description:
      "Eksekusi dilakukan iteratif dengan monitoring performa, feedback user, dan optimasi berkelanjutan.",
  },
];

const commitments = [
  "Pendampingan dari fase perencanaan sampai adopsi tim lapangan.",
  "Dokumentasi implementasi yang rapi dan mudah dipelajari.",
  "Standar keamanan, backup, dan reliability pada setiap rilis.",
  "Perbaikan berbasis data, bukan asumsi.",
];

export const metadata = {
  title: "Tentang Kami | Rekap Resi",
  description:
    "Kenali Rekap Resi, tim yang membantu bisnis membangun sistem digital yang stabil, efisien, dan mudah diadopsi.",
};

export default function AboutPage() {
  return (
    <div className="bg-slate-50">
      <section className="min-h-svh flex items-center bg-linear-to-b from-slate-950 via-slate-900 to-blue-950 pb-20 pt-28 sm:pb-24 sm:pt-32">
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <article>
            <Badge className="inline-flex rounded-full border border-sky-300/25 bg-sky-400/10 px-4 py-4 text-xs font-semibold text-sky-100">
              Tentang Rekap Resi
            </Badge>
            <h1 className="mt-6 text-5xl font-black leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Mitra implementasi digital yang fokus pada dampak nyata
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Kami membantu bisnis mengubah proses manual menjadi sistem yang
              lebih cepat, terukur, dan siap berkembang. Pendekatan kami
              menggabungkan strategi, eksekusi teknis, dan pendampingan tim
              operasional agar transformasi berjalan berkelanjutan.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center rounded-2xl bg-sky-600 px-7 py-3.5 text-sm font-semibold text-white shadow-md shadow-slate-900/20 transition-colors hover:bg-sky-500"
              >
                Hubungi Kami
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center rounded-2xl border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-semibold text-slate-100 hover:bg-white/10"
              >
                Jelajahi Layanan
              </Link>
            </div>
          </article>

          <aside className="grid grid-cols-2 gap-3 sm:gap-4">
            {companyStats.map((item) => (
              <article
                key={item.label}
                className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm"
              >
                <p className="text-5xl font-extrabold text-white">{item.value}</p>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  {item.label}
                </p>
              </article>
            ))}
          </aside>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:items-center">
          <figure className="overflow-hidden rounded-3xl border border-slate-200 shadow-lg shadow-slate-200/70">
            <Image
              src="/images/team-business-meeting.jpg"
              alt="Tim Rekap Resi berdiskusi menyusun strategi implementasi"
              width={1200}
              height={900}
              className="h-full w-full object-cover"
            />
          </figure>

          <article>
            <Badge className="inline-flex rounded-full bg-sky-100 px-4 py-3 text-xs font-semibold text-sky-700">
              Cerita Kami
            </Badge>
            <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
              Berangkat dari kebutuhan tim operasional di lapangan
            </h2>
            <p className="mt-5 leading-relaxed text-slate-600">
              Rekap Resi berdiri dengan keyakinan bahwa sistem yang
              baik harus mempermudah pekerjaan harian, bukan menambah
              kompleksitas. Karena itu, setiap proyek kami mulai dari pemetaan
              masalah nyata di operasional sebelum berbicara soal teknologi.
            </p>
            <p className="mt-4 leading-relaxed text-slate-600">
              Kami percaya transformasi digital bukan sprint sekali jadi.
              Implementasi dilakukan bertahap, tervalidasi, dan selalu
              mempertimbangkan kesiapan tim pengguna.
            </p>

            <ul className="mt-6 space-y-2.5 text-sm text-slate-700">
              {commitments.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-sky-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section className="bg-slate-100 py-20 sm:py-24" aria-labelledby="nilai-kerja-title">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <header className="mx-auto mb-12 max-w-3xl text-center">
            <p className="inline-flex rounded-full bg-sky-100 px-4 py-1.5 text-xs font-semibold text-sky-700">
              Nilai Kerja
            </p>
            <h2 id="nilai-kerja-title" className="mt-4 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
              Prinsip yang menjaga kualitas delivery kami
            </h2>
          </header>

          <div className="grid gap-5 sm:grid-cols-2">
            {coreValues.map((value) => (
              <article
                key={value.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <h3 className="text-lg font-bold text-slate-900">{value.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {value.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24" aria-labelledby="alur-kolaborasi-title">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <header className="mb-10 max-w-3xl">
            <Badge className="inline-flex rounded-full bg-sky-100 px-4 py-3 text-xs font-semibold text-sky-700">
              Cara Kami Bekerja
            </Badge>
            <h2 id="alur-kolaborasi-title" className="mt-4 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
              Alur kolaborasi dari analisis sampai optimasi
            </h2>
          </header>

          <div className="grid gap-5 lg:grid-cols-3">
            {collaborationFlow.map((item) => (
              <article
                key={item.step}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-6"
              >
                <p className="text-sm font-bold text-sky-700">Langkah {item.step}</p>
                <h3 className="mt-3 text-xl font-bold text-slate-900">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-900 py-20 sm:py-24" aria-labelledby="about-cta-title">
        <div className="mx-auto w-full max-w-5xl px-5 text-center sm:px-8">
          <h2 id="about-cta-title" className="text-3xl font-black tracking-tight text-white sm:text-5xl">
            Ingin audit proses digital tim Anda?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-slate-300">
            Kami siap membantu memetakan prioritas perbaikan paling kritis agar
            implementasi sistem berjalan efektif sejak fase awal.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex w-full items-center justify-center rounded-2xl bg-sky-600 px-8 py-4 text-sm font-semibold text-white shadow-md shadow-slate-900/20 hover:bg-sky-500 sm:w-auto"
            >
              Mulai Diskusi
            </Link>
            <Link
              href="/services"
              className="inline-flex w-full items-center justify-center rounded-2xl border border-white/20 bg-white/5 px-8 py-4 text-sm font-semibold text-slate-100 hover:bg-white/10 sm:w-auto"
            >
              Lihat Layanan
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}