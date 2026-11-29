export default function AboutMe() {
  const tools = [
    'React & Vite',
    'Tailwind CSS',
    'Word & Excel',
    'PowerPoint',
    'Vector & Design',
    'Video & Motion',
  ];

  const abilities = [
    {
      title: 'Web & UI Praktis',
      desc: 'Landing page, profil usaha, dan antarmuka rapi yang nyaman dipakai.',
    },
    {
      title: 'Data & Dokumen',
      desc: 'Rekap data, tabel rapi, serta dokumen Word, Excel & PowerPoint.',
    },
    {
      title: 'Visual & Konten',
      desc: 'Ilustrasi, aset grafis, dan video pendek untuk kebutuhan promosi.',
    },
    {
      title: 'Komunikasi Jelas',
      desc: 'Alur kerja terarah, responsif, dan menyesuaikan kebutuhan usaha.',
    },
  ];

  const experiences = [
    {
      role: 'Web & Digital Solutions',
      period: 'Fokus Aktif',
      org: 'Arda.dev • Trenggalek & Remote',
      desc: 'Pembuatan website, antarmuka aplikasi ringan, serta penataan sistem digital untuk usaha dan kebutuhan proyek.',
    },
    {
      role: 'Graphic Design & Content Creation',
      period: 'Berjalan',
      org: 'Ilustrasi, Aset Visual & Video',
      desc: 'Penyusunan ilustrasi, desain grafis, serta konten video pendek dan template siap pakai.',
    },
    {
      role: 'Office Data & Lab Support',
      period: 'Sejak 2010 / Kantoran 2015',
      org: 'Administrasi & Laboratorium Komputer',
      desc: 'Pengolahan dokumen dan spreadsheet (Word, Excel, PowerPoint) serta dukungan teknis perangkat dan lab.',
    },
  ];

  const quickInfo = [
    { label: 'Domisili', value: 'Trenggalek, Jatim' },
    { label: 'Layanan', value: 'Lokal & Remote' },
    { label: 'Pendidikan', value: 'SMKN 1 Pogalan (TKJ)' },
  ];

  return (
    <section
      id='about'
      className='scroll-mt-20 border-t border-neutral-900/15 bg-[#F2EFE9]/70 py-16 sm:py-20'
    >
      <div className='mx-auto max-w-6xl px-4 sm:px-6'>
        {/* Header Section */}
        <div className='mb-10 flex flex-col justify-between gap-4 border-b border-neutral-900/15 pb-6 md:flex-row md:items-end'>
          <div>
            <div className='inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-[#C8431D] uppercase'>
              <span className='h-2 w-2 bg-[#C8431D]' />
              About Me — Profil Singkat
            </div>
            <h2 className='mt-2 text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl'>
              Di Balik Arda.dev
            </h2>
          </div>
          <p className='max-w-md text-sm text-neutral-600'>
            Menggabungkan pengerjaan web, desain visual, dan kerapian data
            administrasi untuk membantu bisnis berjalan lebih teratur.
          </p>
        </div>

        {/* Grid 3 Kolom Ala Lembar Profil Terstruktur */}
        <div className='grid gap-6 lg:grid-cols-12'>
          {/* Kolom Kiri: Foto Arch + Shadow Sampai Bawah + Bio + Kontak */}
          <div className='rounded-xl border border-neutral-900/15 bg-white p-5 lg:col-span-4'>
            <div className='relative mx-auto max-w-[270px] pt-4'>
              {/* Bunderan & simbol kutip */}
              <div className='absolute top-5 left-7 z-30 flex h-16 w-16 items-center justify-center rounded-full bg-white font-serif text-5xl leading-none font-black text-[#E85D4A] shadow-xs'>
                <span className='mt-2'>“</span>
              </div>
              <div className='absolute top-21 left-20 z-30 h-4 w-4 rounded-full bg-white' />

              {/* Lapisan 1: Arch Oranye */}
              <div className='h-[300px] w-full rounded-t-[135px] bg-[#E85D4A]' />

              {/* Lapisan 2: Foto Utama (tangan utuh kelihatan, berhenti sebelum tulisan nama) */}
              <img
                src='/foto-arda.png'
                alt='Arda Dwi Setyono'
                style={{
                  clipPath:
                    'polygon(-25% -25%, 135% -25%, 135% 68%, 85% 72%, 50% 74%, 15% 72%, -25% 68%)',
                }}
                className='pointer-events-none relative z-20 -mt-[304px] h-[300px] w-full origin-top scale-135 object-contain object-top pt-3'
              />

              {/* Lapisan 3: Shadow Kuning (ngikutin potongan + nongol ke kanan & atas) */}
              <img
                src='/foto-arda.png'
                alt=''
                aria-hidden='true'
                style={{
                  clipPath:
                    'polygon(-25% -25%, 145% -25%, 145% 70%, 85% 74%, 50% 76%, 15% 74%, -25% 70%)',
                  filter:
                    'drop-shadow(10px 6px 0px #F59E0B) drop-shadow(6px 2px 0px #F59E0B)',
                }}
                className='pointer-events-none relative z-10 -mt-[304px] h-[300px] w-full origin-top scale-135 object-contain object-top pt-3'
              />
            </div>

            <div className='mt-5 border-b border-neutral-900/10 pb-4'>
              <h3 className='text-2xl font-extrabold tracking-tight text-[#E85D4A] uppercase'>
                Arda Dwi Setyono
              </h3>
              <p className='mt-0.5 font-mono text-[11px] font-semibold tracking-[0.18em] text-neutral-500 uppercase'>
                Web • Design • Data & Content
              </p>
              <div className='my-2.5 h-1 w-6 bg-[#E85D4A]' />
              <p className='text-sm leading-relaxed text-neutral-600'>
                Berbasis di Trenggalek, Jawa Timur. Terbiasa membantu usaha dan
                proyek lewat pembuatan website, aset visual, serta pengelolaan
                data dan dokumen yang rapi.
              </p>
            </div>

            <div className='mt-4'>
              <div className='flex items-center gap-3'>
                <h4 className='shrink-0 font-mono text-xs font-extrabold tracking-wider text-[#E85D4A] uppercase'>
                  Contact
                </h4>
                <div className='h-[1.5px] flex-1 bg-[#E85D4A]/40' />
              </div>

              <div className='mt-3 space-y-2 text-xs text-neutral-700'>
                {quickInfo.map((info) => (
                  <div
                    key={info.label}
                    className='flex items-center justify-between rounded-md px-2 py-1.5 transition duration-150 hover:-translate-y-0.5 hover:bg-[#F7F6F2] hover:shadow-[2px_2px_0px_#171717]'
                  >
                    <span className='text-neutral-500'>{info.label}</span>
                    <span className='font-semibold text-neutral-900'>
                      {info.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Kolom Tengah: Tools & Abilities */}
          <div className='space-y-6 lg:col-span-4'>
            <div className='rounded-xl border border-neutral-900/15 bg-white p-5'>
              <h3 className='border-b border-neutral-900/10 pb-2 font-mono text-xs font-bold tracking-wider text-neutral-950 uppercase'>
                Tools & Stack
              </h3>
              <div className='mt-3.5 flex flex-wrap gap-2'>
                {tools.map((tool) => (
                  <span
                    key={tool}
                    className='cursor-default rounded-md border border-neutral-900/15 bg-[#F7F6F2] px-2.5 py-1 text-xs font-medium text-neutral-800 transition duration-150 hover:-translate-y-0.5 hover:border-neutral-950 hover:bg-white hover:shadow-[2px_2px_0px_#171717]'
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            <div className='rounded-xl border border-neutral-900/15 bg-white p-5'>
              <h3 className='border-b border-neutral-900/10 pb-2 font-mono text-xs font-bold tracking-wider text-neutral-950 uppercase'>
                Kekuatan & Pendekatan
              </h3>
              <div className='mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1'>
                {abilities.map((item) => (
                  <div
                    key={item.title}
                    className='rounded-lg border border-neutral-900/10 bg-[#F7F6F2]/70 p-3 transition duration-150 hover:-translate-y-0.5 hover:border-neutral-950 hover:bg-white hover:shadow-[3px_3px_0px_#171717]'
                  >
                    <div className='text-xs font-bold text-neutral-950'>
                      {item.title}
                    </div>
                    <p className='mt-0.5 text-xs leading-relaxed text-neutral-600'>
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Kolom Kanan: Experiences */}
          <div className='rounded-xl border border-neutral-900/15 bg-white p-5 lg:col-span-4'>
            <h3 className='border-b border-neutral-900/10 pb-2 font-mono text-xs font-bold tracking-wider text-neutral-950 uppercase'>
              Pengalaman & Fokus Kerja
            </h3>

            <div className='mt-4 space-y-3'>
              {experiences.map((exp) => (
                <div
                  key={exp.role}
                  className='rounded-lg border border-transparent p-3 transition duration-150 hover:-translate-y-0.5 hover:border-neutral-900/20 hover:bg-[#F7F6F2]/70 hover:shadow-[3px_3px_0px_#171717]'
                >
                  <div className='flex items-start justify-between gap-2'>
                    <h4 className='text-sm font-bold text-neutral-950'>
                      {exp.role}
                    </h4>
                    <span className='shrink-0 rounded bg-neutral-100 px-2 py-0.5 font-mono text-[10px] font-semibold text-neutral-700'>
                      {exp.period}
                    </span>
                  </div>
                  <div className='mt-0.5 text-xs font-medium text-[#C8431D]'>
                    {exp.org}
                  </div>
                  <p className='mt-1.5 text-xs leading-relaxed text-neutral-600'>
                    {exp.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
