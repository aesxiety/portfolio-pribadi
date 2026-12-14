import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <p>404 / HALAMAN TIDAK DITEMUKAN</p>
      <h1>HALAMAN INI<br />BELUM ADA.</h1>
      <Link className="button button-lime" href="/">Kembali ke beranda</Link>
    </main>
  );
}
