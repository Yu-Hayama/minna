import './globals.css'; import Link from 'next/link'
export const metadata={ title:'みんなの出会い', description:'心理×お見合い提案のWebベータ' }
export default function RootLayout({children}:{children:React.ReactNode}){
  return (<html lang="ja"><body>
    <header className="border-b border-white/10">
      <div className="container py-4 flex items-center justify-between">
        <Link href="/" className="font-semibold">みんなの出会い</Link>
        <nav className="flex gap-4 text-sm opacity-90">
          <Link href="/proposals">お見合い提案</Link>
          <Link href="/matches">マッチ一覧</Link>
          <Link href="/profile">プロフィール</Link>
        </nav>
      </div>
    </header>
    <main className="container py-8">{children}</main>
    <footer className="container py-10 opacity-70 text-sm">© 2025 みんなの出会い（β）</footer>
  </body></html>)
}
