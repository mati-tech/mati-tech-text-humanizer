export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-6 py-20">
      <p className="mb-4 text-sm font-semibold tracking-wide text-blue-600">
        MATI-TECH
      </p>
      <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">
        Multilingual text transformation.
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-8 text-neutral-500">
        A multilingual writing assistant is taking shape. Visitors will be able
        to try the service before creating an account; sign-up will be required
        after the free trial allowance is used.
      </p>
      <div className="mt-10 flex flex-wrap items-center gap-4">
        <a
          href="/auth"
          className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Create account / Sign in
        </a>
        <span className="text-sm text-neutral-500">
          Initial target: 10 languages
        </span>
      </div>
    </main>
  );
}
