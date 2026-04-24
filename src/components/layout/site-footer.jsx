import Link from "next/link";
import { MdLocationPin, MdMail } from "react-icons/md";

const companyLinks = [
  { href: "/", label: "Beranda" },
  { href: "/about", label: "Tentang Kami" },
  { href: "/services", label: "Layanan" },
  { href: "/contact", label: "Kontak" },
];

const serviceList = [
  "Digital Operations",
  "System Integration",
  "Support & Maintenance",
];

export default function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-2 lg:grid-cols-4">
        <section className="lg:col-span-2">
          <h2 className="text-lg font-bold text-slate-900">Rekap Resi</h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600">
            Mitra transformasi digital untuk membantu bisnis menyederhanakan
            proses operasional dan membangun sistem yang siap berkembang.
          </p>
          <div className="flex flex-col gap-2 mt-5 text-slate-600">
            <div className="flex items-center gap-2">
              <MdMail className="text-lg"/>
              <p>admin@rekapresi.id</p>
            </div>
            <div className="flex items-center gap-2">
              <MdLocationPin className="text-lg"/>
              <p>Surabaya, Indonesia</p>
            </div>
          </div>
        </section>

        <section>
          <h3 className="text-sm font-semibold text-slate-900">Perusahaan</h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            {companyLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition-colors hover:text-slate-900">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h3 className="text-sm font-semibold text-slate-900">Layanan Utama</h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            {serviceList.map((service) => (
              <li key={service}>{service}</li>
            ))}
          </ul>

          <Link
            href="/contact"
            className="mt-6 inline-flex rounded-xl bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sky-500"
          >
            Mulai Konsultasi
          </Link>
        </section>
      </div>

      <div className="border-t border-slate-200">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 px-5 py-4 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© {new Date().getFullYear()} Rekap Resi. All rights reserved.</p>
          <p>Konten pada website ini menggunakan data simulasi untuk kebutuhan pembelajaran.</p>
        </div>
      </div>
    </footer>
  );
}
