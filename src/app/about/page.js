import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";

const coreValues = [
  {
    title: "Masalah Nyata Dulu",
    description:
      "Setiap backlog fitur harus berangkat dari bottleneck operasional rekap resi yang benar-benar terjadi di lapangan.",
  },
  {
    title: "Validasi Cepat",
    description:
      "Hipotesis fitur diuji lebih cepat lewat data simulasi dan feedback rutin agar risiko salah arah bisa ditekan.",
  },
  {
    title: "Kolaborasi Transparan",
    description:
      "Setiap progres, kendala, dan keputusan teknis didokumentasikan agar semua anggota kelompok punya konteks yang sama.",
  },
  {
    title: "Build for Real Usage",
    description:
      "Dashboard dirancang supaya alur scan, input manual, dan rekonsiliasi data tetap mudah dipakai oleh user non-teknis.",
  },
];

const collaborationFlow = [
  {
    step: "01",
    title: "Temukan Permasalahan Sekitar",
    description:
      "Kami mengamati proses operasional harian yang paling sering memunculkan keterlambatan, salah input, dan duplikasi data.",
  },
  {
    step: "02",
    title: "Analisa dan Wawancara",
    description:
      "Temuan lapangan dianalisa lalu divalidasi melalui wawancara agar solusi benar-benar menjawab kebutuhan pengguna.",
  },
  {
    step: "03",
    title: "Rancang Solusi dan Iterasi",
    description:
      "Fitur dibangun bertahap, diuji pada skenario nyata, kemudian diperbaiki berdasarkan feedback di setiap siklus.",
  },
];

const commitments = [
  "Kelompok kami terdiri dari 3 orang yang bekerja kolaboratif pada seluruh proses.",
  "Tidak ada sekat role frontend/backend; tugas dikerjakan bersama sesuai prioritas sprint.",
  "Setiap keputusan fitur harus menjawab masalah operasional yang terukur.",
  "Iterasi berbasis hasil analisa dan wawancara pengguna, bukan asumsi internal.",
];

const productJourney = [
  {
    title: "Permasalahan Sekitar",
    description:
      "Proses dimulai dari isu operasional yang kami temui di lingkungan sekitar, terutama pada alur retur dan rekap resi.",
  },
  {
    title: "Analisa Masalah",
    description:
      "Kami memetakan akar masalah, dampak terhadap proses harian, serta prioritas isu yang paling kritis untuk diselesaikan.",
  },
  {
    title: "Wawancara Pengguna",
    description:
      "Temuan awal kami validasi lewat sesi wawancara agar kebutuhan user benar-benar terwakili sebelum pengembangan fitur.",
  },
  {
    title: "Rancang Solusi",
    description:
      "Berdasarkan analisa dan wawancara, kami menyusun prioritas fitur dan alur dashboard yang paling berdampak.",
  },
  {
    title: "Build dan Uji",
    description:
      "Fitur dibangun bertahap lalu diuji dengan skenario operasional agar kualitas dan kegunaannya terjaga.",
  },
  {
    title: "Iterasi Lanjutan",
    description:
      "Masukan pengguna digunakan untuk iterasi berkelanjutan sampai solusi benar-benar stabil dan mudah diadopsi.",
  },
];

export const metadata = {
  title: "Tentang Kami | Rekap Resi",
  description:
    "Kenali kelompok pengembang Rekap Resi yang membangun product dashboard untuk rekap proses retur dan operasional.",
};

export default function AboutPage() {
  return (
    <div className="bg-slate-50">
      <section className="min-h-screen-minus-header flex items-center bg-linear-to-b from-slate-950 via-slate-900 to-blue-950 pb-20 pt-28 sm:pb-24 sm:pt-32">
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <article>
            <Badge className="inline-flex rounded-full border border-sky-300/25 bg-sky-400/10 px-4 py-4 text-xs font-semibold text-sky-100">
              Tentang Kelompok Rekap Resi
            </Badge>
            <h1 className="mt-6 text-5xl font-black leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Kelompok 32
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Kami adalah kelompok beranggotakan 3 orang yang membangun Rekap
              Resi secara kolaboratif tanpa pembagian role formal. Product ini
              dirancang untuk membantu proses retur dan rekap operasional jadi
              lebih rapi, cepat, dan mudah dipantau.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/service"
                className="inline-flex items-center rounded-2xl bg-sky-600 px-7 py-3.5 text-sm font-semibold text-white shadow-md shadow-slate-900/20 transition-colors hover:bg-sky-500"
              >
                Lihat Product
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center rounded-2xl border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-semibold text-slate-100 hover:bg-white/10"
              >
                Hubungi Tim
              </Link>
            </div>
          </article>

          <aside className="rounded-3xl border border-white/15 bg-white/5 p-3 shadow-lg shadow-slate-950/20">
            <figure>
              <Image
                src="/images/3-people.jpg"
                alt="Foto tim Rekap Resi"
                width={600}
                height={400}
                className="h-full w-full object-cover"
              />
            </figure>
            <figcaption className="mt-2 text-center text-xs italic text-slate-300">
              sumber foto:{" "}
              <a
                href="https://www.freepik.com/premium-vector/portrait-men-their-chitchat-flat-design-illustration_12089919.htm#fromView=search&page=1&position=18&uuid=916a6f4c-4ce1-4429-ad63-6171b3a33cab&query=teamwork+3+people"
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

      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:items-center">
          <aside>
            <figure className="overflow-hidden rounded-3xl border border-slate-200 shadow-lg shadow-slate-200/70">
              <Image
                src="/images/business-people-discussing-financial-plan.jpg"
                alt="Tim Rekap Resi berdiskusi menyusun strategi implementasi"
                width={1200}
                height={900}
                className="h-full w-full object-cover"
              />
            </figure>
            <figcaption className="mt-2 text-center text-xs italic text-slate-300">
              sumber foto:{" "}
              <a
                href="https://www.freepik.com/premium-photo/business-people-discussing-financial-plan_10205228.htm#from_element=cross_selling__photo"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sky-400 hover:text-sky-500"
              >
                Freepik
              </a>
            </figcaption>
          </aside>

          <article>
            <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
              Cerita Kami
            </h2>
            <p className="mt-5 leading-relaxed text-slate-600">
              Kelompok kami memulai proyek ini dari observasi proses operasional
              yang berulang, rentan salah input, dan sulit direkap lintas sumber
              data marketplace. Dari sana, kami menyusun product yang fokus pada
              penyederhanaan alur kerja harian.
            </p>
            <p className="mt-4 leading-relaxed text-slate-600">
              Fokus kami bukan sekadar membuat tampilan dashboard, tetapi
              membangun alur kerja yang benar-benar dipakai. Karena itu,
              pengembangan dilakukan iteratif dengan validasi rutin terhadap
              skenario operasional nyata.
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

      <section className="bg-slate-100 py-20 sm:py-24" aria-labelledby="team-structure-title">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <header className="mx-auto mb-12 max-w-3xl text-center">
            <Badge className="inline-flex rounded-full bg-sky-100 px-4 py-3 text-xs font-semibold text-sky-700">
              Proses Kelompok
            </Badge>
            <h2 id="team-structure-title" className="mt-4 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
              Tahapan pengembangan product dari masalah sampai iterasi
            </h2>
          </header>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {productJourney.map((stage, index) => (
              <article
                key={stage.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <p className="text-xs font-bold text-sky-700">Tahap 0{index + 1}</p>
                <h3 className="mt-2 text-lg font-bold text-slate-900">{stage.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {stage.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-100 py-20 sm:py-24" aria-labelledby="nilai-kerja-title">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <header className="mx-auto mb-12 max-w-3xl text-center">
            <p className="inline-flex rounded-full bg-sky-100 px-4 py-1.5 text-xs font-semibold text-sky-700">
              Nilai Kerja
            </p>
            <h2 id="nilai-kerja-title" className="mt-4 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
              Prinsip yang menjaga kualitas pengembangan product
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
              Alur kolaborasi kelompok dari riset sampai iterasi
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
            Ingin melihat bagaimana product ini bekerja?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-slate-300">
            Kami terbuka untuk diskusi, masukan fitur, dan validasi use case
            agar Rekap Resi terus relevan dengan kebutuhan operasional nyata.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/service"
              className="inline-flex w-full items-center justify-center rounded-2xl bg-sky-600 px-8 py-4 text-sm font-semibold text-white shadow-md shadow-slate-900/20 hover:bg-sky-500 sm:w-auto"
            >
              Lihat Product
            </Link>
            <Link
              href="/contact"
              className="inline-flex w-full items-center justify-center rounded-2xl border border-white/20 bg-white/5 px-8 py-4 text-sm font-semibold text-slate-100 hover:bg-white/10 sm:w-auto"
            >
              Hubungi Tim
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}