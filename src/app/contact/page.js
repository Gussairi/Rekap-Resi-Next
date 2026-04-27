import {
  FaArrowRight,
  FaEnvelope,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaWhatsapp,
} from "react-icons/fa";

const contactChannels = [
  {
    icon: FaEnvelope,
    title: "Email Bisnis",
    value: "admin@rekapresi.id",
    note: "Terbaik untuk kebutuhan detail, lampiran dokumen, dan scope proyek.",
  },
  {
    icon: FaWhatsapp,
    title: "WhatsApp",
    value: "+62 812-3456-7890",
    note: "Ideal untuk follow-up cepat dan koordinasi harian.",
  },
  {
    icon: FaPhoneAlt,
    title: "Telepon",
    value: "+62 31 2345 6789",
    note: "Diskusi langsung untuk kebutuhan yang butuh keputusan cepat.",
  },
  {
    icon: FaMapMarkerAlt,
    title: "Lokasi",
    value: "Surabaya, Indonesia",
    note: "Pertemuan offline tersedia dengan penjadwalan terlebih dahulu.",
  },
];


export const metadata = {
  title: "Kontak | Rekap Resi",
  description:
    "Hubungi tim Rekap Resi untuk konsultasi digital operations, integrasi sistem, dan pendampingan implementasi.",
};

function getQueryValue(value) {
  if (Array.isArray(value)) {
    return value[0] ?? "";
  }

  return value ?? "";
}

export default async function ContactPage({ searchParams }) {
  const query = await searchParams;
  const submitted = getQueryValue(query.sent) === "1";
  const senderName = getQueryValue(query.nama) || "Tim Anda";

  return (
    <section
      className="min-h-screen-minus-header bg-white py-16 sm:py-20"
      aria-labelledby="contact-channel-title"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-2">
        <header className="max-w-xl lg:col-span-2">
          <h2
            id="contact-channel-title"
            className="mt-4 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl"
          >
            Pilih cara paling nyaman untuk menghubungi kami
          </h2>
        </header>
        <article>

          <div className="mt-8 grid gap-4">
            {contactChannels.map((channel) => {
              const Icon = channel.icon;

              return (
                <article
                  key={channel.title}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-5"
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex rounded-xl bg-sky-100 p-3 text-sky-700">
                      <Icon aria-hidden="true" className="text-base" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-slate-700">{channel.title}</p>
                      <p className="text-base font-bold text-slate-900">{channel.value}</p>
                    </div>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{channel.note}</p>
                </article>
              );
            })}
          </div>
        </article>

        <article className="flex flex-col gap-6 justify-center rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm sm:p-7">
          <header>
            <h3 className="text-2xl font-black tracking-tight text-slate-900">
              Form Konsultasi Gratis
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Isi informasi berikut agar tim kami dapat menyiapkan arahan
              konsultasi yang tepat.
            </p>
          </header>

          <form className="grid gap-4" method="GET">
            <input type="hidden" name="sent" value="1" />

            <label className="grid gap-2 text-sm font-medium text-slate-700">
              Nama lengkap
              <input
                type="text"
                name="nama"
                placeholder="Contoh: Adit Rahman"
                required
                className="h-11 rounded-xl border border-slate-300 bg-white px-4 text-sm text-slate-800 outline-none transition focus:border-sky-500 focus:ring-3 focus:ring-sky-100"
              />
            </label>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-medium text-slate-700">
                Email
                <input
                  type="email"
                  name="email"
                  placeholder="nama@perusahaan.com"
                  required
                  className="h-11 rounded-xl border border-slate-300 bg-white px-4 text-sm text-slate-800 outline-none transition focus:border-sky-500 focus:ring-3 focus:ring-sky-100"
                />
              </label>

              <label className="grid gap-2 text-sm font-medium text-slate-700">
                Nomor WhatsApp
                <input
                  type="tel"
                  name="telepon"
                  placeholder="08xx xxxx xxxx"
                  required
                  className="h-11 rounded-xl border border-slate-300 bg-white px-4 text-sm text-slate-800 outline-none transition focus:border-sky-500 focus:ring-3 focus:ring-sky-100"
                />
              </label>
            </div>

            <label className="grid gap-2 text-sm font-medium text-slate-700">
              Topik konsultasi
              <select
                name="topik"
                defaultValue=""
                required
                className="h-11 rounded-xl border border-slate-300 bg-white px-4 text-sm text-slate-800 outline-none transition focus:border-sky-500 focus:ring-3 focus:ring-sky-100"
              >
                <option value="" disabled>
                  Pilih topik
                </option>
                <option value="digital-operations">Digital Operations</option>
                <option value="system-integration">System Integration</option>
                <option value="support-maintenance">Support & Maintenance</option>
                <option value="other">Topik lain</option>
              </select>
            </label>

            <label className="grid gap-2 text-sm font-medium text-slate-700">
              Cerita singkat kebutuhan
              <textarea
                name="pesan"
                rows={5}
                placeholder="Jelaskan proses yang ingin diperbaiki, kendala utama, dan target hasil yang diharapkan."
                required
                className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-sky-500 focus:ring-3 focus:ring-sky-100"
              />
            </label>

            <button
              type="submit"
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-900 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
            >
              Kirim Detail Kebutuhan
              <FaArrowRight aria-hidden="true" className="text-xs" />
            </button>
          </form>
        </article>
      </div>
    </section>
  );
}