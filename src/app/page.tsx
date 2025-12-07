import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[url('/coffee.jpg')] bg-cover bg-center font-sans relative">
      <div className="absolute inset-0 bg-black/60" />

      <main className="relative z-10 flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 text-white sm:items-start">
        <h1 className="text-4xl font-extrabold tracking-wide mb-8 sm:text-left text-center">
          Welcome to My Coffee Shop
        </h1>

        <div className="flex flex-col items-center gap-4 sm:items-start text-center">
          <p className="text-lg max-w-md text-zinc-200">
            Fresh brews and warm vibes.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mt-6">
            <Link
              href="/login"
              className="flex h-12 w-40 items-center justify-center rounded-full bg-[#a5815a] hover:bg-[#8e6b48] text-white font-semibold shadow-lg transition-transform hover:scale-105"
            >
              Login
            </Link>

            <Link
              href="/register"
              className="flex h-12 w-40 items-center justify-center rounded-full bg-white text-[#3b2a1c] font-semibold shadow-lg hover:bg-zinc-200 transition-transform hover:scale-105"
            >
              Register
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
