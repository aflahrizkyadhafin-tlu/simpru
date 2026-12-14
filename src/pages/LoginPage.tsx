import { useState, type ComponentProps } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';

type SubmitHandler = NonNullable<ComponentProps<'form'>['onSubmit']>;

const HERO_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrAgkO26F2b1kTCFrv6fvQ0U_GzWIbQncdQWRJ7prqzu-2BWQVfRCqIETtpsHgjhNv_RMzPQJ9tYhxe9F58bITN00IDNVdrk6-H9wV0-CS9g8ZaCRW_7Ex47devjY1H-11F7KX22d6UTvUYTikflfOls95MGZ4LnLiU46Wri64Z0RVvTXoZsq0c60C8igligksDCK17QwIUST_xH4Hs5CrFnJeZuTA65tvhZ7MpHNVUNlC1lBEt09JxD_5tM';

const INPUT_CLASS =
  'w-full pl-section py-gutter-sm rounded-[8px] bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface placeholder:text-light-on-surface-variant font-body text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-hidden transition-colors duration-120 ease-out';

const INPUT_ICON_CLASS =
  'material-symbols-outlined absolute left-gutter-md text-title-lg! text-light-on-surface-variant pointer-events-none';

function getAuthErrorMessage(message: string): string {
  const normalized = message.toLowerCase();
  if (normalized.includes('invalid login credentials')) {
    return 'Email atau kata sandi tidak valid.';
  }
  if (normalized.includes('email not confirmed')) {
    return 'Email belum dikonfirmasi. Silakan periksa kotak masuk Anda.';
  }
  return message;
}

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit: SubmitHandler = async (event) => {
    event.preventDefault();
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      setErrorMessage('Mohon lengkapi email dan kata sandi Anda.');
      return;
    }

    setErrorMessage(null);
    setIsLoading(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: trimmedEmail,
        password,
      });

      if (error) {
        setErrorMessage(getAuthErrorMessage(error.message));
        return;
      }

      navigate('/dashboard');
    } catch {
      setErrorMessage('Terjadi kesalahan saat menghubungkan ke server autentikasi.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen w-full flex items-center justify-center p-gutter-md md:p-gutter-xl bg-light-surface text-light-on-surface font-body antialiased">
      <section
        aria-label="Masuk ke Portal Sarpras"
        className="w-full max-w-5xl bg-light-surface-container-low border border-light-outline-variant rounded-lg shadow-md p-gutter-md md:p-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch"
      >
        {/* Kolom kiri: identitas sistem dan formulir login */}
        <div className="lg:col-span-5 flex flex-col justify-between p-gutter-md md:p-gutter-lg gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xl">
            <div className="flex items-center gap-gutter-md">
              <div className="w-10 h-10 rounded-[8px] bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-lg!" aria-hidden="true">
                  domain
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-title text-title-lg text-accent">SIMPRU Kampus</span>
                <span className="font-label text-label-md text-light-on-surface-variant">
                  Sistem Peminjaman Ruangan
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              <h1 className="font-headline text-headline-lg text-light-on-surface text-balance">
                Portal Staf Sarpras
              </h1>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Masuk untuk memverifikasi pengajuan ruang kuliah, aula, dan jadwal penggunaan
                fasilitas kampus.
              </p>
            </div>

            <form className="flex flex-col gap-gutter-lg" onSubmit={handleSubmit} noValidate>
              <label className="flex flex-col gap-gutter-xs w-full">
                <span className="font-label text-label-md text-light-on-surface">
                  Email Institusi
                </span>
                <div className="relative flex items-center">
                  <span aria-hidden="true" className={INPUT_ICON_CLASS}>
                    mail
                  </span>
                  <input
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="sarpras@kampus.ac.id"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errorMessage) setErrorMessage(null);
                    }}
                    className={`${INPUT_CLASS} pr-gutter-md`}
                  />
                </div>
              </label>

              <div className="flex flex-col gap-gutter-xs w-full">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <label htmlFor="password-input" className="font-label text-label-md text-light-on-surface">
                    Kata Sandi
                  </label>
                  <a
                    href="#bantuan-sandi"
                    className="font-label text-label-md text-light-primary hover:underline focus-visible:outline-2 focus-visible:outline-light-primary rounded-sm"
                  >
                    Lupa kata sandi?
                  </a>
                </div>
                <div className="relative flex items-center">
                  <span aria-hidden="true" className={INPUT_ICON_CLASS}>
                    lock
                  </span>
                  <input
                    id="password-input"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    placeholder="Masukkan kata sandi"
                    required
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (errorMessage) setErrorMessage(null);
                    }}
                    className={`${INPUT_CLASS} pr-section`}
                  />
                  <button
                    type="button"
                    aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-gutter-xs inline-flex items-center justify-center p-gutter-sm rounded-[8px] cursor-pointer text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface focus-visible:outline-2 focus-visible:outline-light-primary transition-colors duration-120 ease-out"
                  >
                    <span className="material-symbols-outlined text-title-lg!" aria-hidden="true">
                      {showPassword ? 'visibility_off' : 'visibility'}
                    </span>
                  </button>
                </div>
              </div>

              {errorMessage && (
                <div
                  role="alert"
                  className="px-gutter-md py-gutter-sm rounded-[8px] font-body text-body-md bg-light-error-container text-light-on-error-container"
                >
                  {errorMessage}
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-[8px] cursor-pointer bg-light-primary text-light-on-primary hover:bg-light-primary-container disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-120 ease-out"
              >
                <span className="material-symbols-outlined text-title-lg!" aria-hidden="true">
                  login
                </span>
                <span className="font-label text-label-lg">
                  {isLoading ? 'Memproses...' : 'Masuk ke Portal'}
                </span>
              </button>
            </form>
          </div>
        </div>

        {/* Kolom kanan: panel visual kampus */}
        <div className="lg:col-span-7 relative min-h-[320px] lg:min-h-[560px] rounded-md overflow-hidden bg-light-surface-container-low border border-light-outline-variant">
          <img
            src={HERO_IMAGE}
            alt="Ilustrasi arsitektur ruang kuliah dan atrium kampus yang terang"
            className="w-full h-full object-cover"
          />
        </div>
      </section>
    </main>
  );
}