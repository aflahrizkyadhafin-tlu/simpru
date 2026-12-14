import Sidebar from '../assets/Sidebar';
import member1Photo from '../assets/members/member-1.webp';
import member2Photo from '../assets/members/member-2.webp';
import member3Photo from '../assets/members/member-3.webp';
import member4Photo from '../assets/members/member-4.webp';

const MEMBERS = [
  { name: 'Muhammad Rizqi Ar Rafi', nim: '103112400218', photo: member1Photo },
  { name: 'Aflah Rizkyadhafin Nurfikri', nim: '103112400223', photo: member2Photo },
  { name: 'Nadhif Ahnaf Fauzan', nim: '103112400236', photo: member3Photo },
  { name: 'Gilar Saputra', nim: '103112400253', photo: member4Photo },
];

function MemberCard({ name, nim, photo }: { name: string; nim: string; photo: string }) {
  return (
    <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm flex items-center gap-gutter-lg">
      <div className="w-28 h-36 shrink-0 rounded-md bg-light-surface-container-low border border-light-outline-variant overflow-hidden">
        <img src={photo} alt={`Foto ${name}`} className="w-full h-full object-cover" />
      </div>
      <div className="flex flex-col gap-gutter-xs min-w-0">
        <h2 className="font-title text-title-lg text-light-on-surface">{name}</h2>
        <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">NIM {nim}</span>
      </div>
    </article>
  );
}

export default function MembersPage() {
  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row bg-light-surface text-light-on-surface font-body antialiased">
      <Sidebar />

      <div className="flex-1 min-w-0 flex flex-col items-center justify-between p-gutter-lg xl:p-gutter-xl gap-gutter-xl">
        <header className="w-full max-w-4xl flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-md">
            <div className="w-10 h-10 rounded-[8px] bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-title-lg!" aria-hidden="true">domain</span>
            </div>
            <div className="flex flex-col">
              <span className="font-title text-title-lg text-light-secondary">SIMPRU Kampus</span>
              <span className="font-label text-label-md text-light-on-surface-variant">Sistem Peminjaman Ruangan</span>
            </div>
          </div>
        </header>

        <main className="w-full max-w-4xl flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md text-light-secondary">Tugas 12 • PaaS</span>
            <h1 className="font-headline text-headline-lg text-light-on-surface text-balance">Anggota Kelompok</h1>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-prose">
              Daftar anggota kelompok yang merancang dan membangun prototipe antarmuka portal peminjaman ruangan kampus untuk pihak Sarana dan Prasarana.
            </p>
          </div>

          <section aria-label="Daftar Anggota Kelompok" className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
            {MEMBERS.map((member) => (
              <MemberCard key={member.nim} name={member.name} nim={member.nim} photo={member.photo} />
            ))}
          </section>
        </main>

        <footer className="w-full max-w-4xl bg-light-surface-container-low border border-light-outline-variant rounded-lg px-gutter-lg py-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
          <span className="font-label text-label-md text-light-on-surface">
            SIMPRU Kampus — Portal Peminjaman Ruangan Sarpras
          </span>
          <span className="font-body text-label-md text-light-on-surface-variant">
            Komputasi Awan dan Terdistribusi • IF-12-04 
          </span>
        </footer>
      </div>
    </div>
  );
}