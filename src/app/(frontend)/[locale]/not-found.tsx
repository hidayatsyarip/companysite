import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="container-site flex min-h-[60vh] flex-col items-start justify-center py-24">
      <p className="font-mono text-sm text-accent">ERROR 404</p>
      <h1 className="mt-4 text-4xl font-extrabold sm:text-6xl">
        Halaman tidak ditemukan
        <span className="mt-2 block text-steel-400">Page not found</span>
      </h1>
      <Link href="/" className="btn btn-primary mt-10">
        Beranda / Home
      </Link>
    </section>
  )
}
