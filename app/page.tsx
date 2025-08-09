import Link from 'next/link'
export default function Page(){
  return (<div className="space-y-6">
    <div className="card">
      <h1 className="text-2xl font-bold mb-2">心理でぴったり、お見合い提案。</h1>
      <p className="opacity-80">MBTIベースの生活質問に答えるだけで、毎朝3件まで厳選した「お見合いカード」をお届けします。</p>
      <div className="mt-6 flex gap-3">
        <Link className="btn btn-primary" href="/onboarding">はじめる</Link>
        <Link className="btn" href="/quiz">診断から試す</Link>
      </div>
    </div>
    <div className="card">
      <h2 className="text-xl font-semibold mb-2">β版について</h2>
      <ul className="list-disc ml-5 space-y-1 opacity-80">
        <li>18歳以上の方のみ対象です。</li>
        <li>少人数・招待制でのテスト運用です。</li>
        <li>チャット機能は後日追加予定です。</li>
      </ul>
    </div>
  </div>)
}
