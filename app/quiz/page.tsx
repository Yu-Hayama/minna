'use client'
import { useState } from 'react'
import Link from 'next/link'
type Q = { q: string, a: string, b: string, pos: string, neg: string }
const QUESTIONS: Q[] = [{"q": "休日は…", "a": "人と会う予定を入れると充実する", "b": "自宅や静かな場所で過ごすと落ち着く", "pos": "E", "neg": "I"}, {"q": "予定のない平日夜…", "a": "同僚や友人と食事に行きたくなる", "b": "ひとりで趣味や家事をして終えたい", "pos": "E", "neg": "I"}, {"q": "新しい場所に行くときは…", "a": "全体の雰囲気や特徴をざっくり知れば十分", "b": "道順や施設の詳細を事前にしっかり確認", "pos": "N", "neg": "S"}, {"q": "本を読むとき…", "a": "テーマやメッセージに惹かれる", "b": "事実や具体的な情報が頭に残る", "pos": "N", "neg": "S"}, {"q": "友人が悩みを打ち明けたら…", "a": "気持ちに寄り添って話を聞く", "b": "解決のための方法を一緒に考える", "pos": "F", "neg": "T"}, {"q": "グループの決め事…", "a": "皆が納得できる雰囲気を大事にする", "b": "効率や合理性を優先する", "pos": "F", "neg": "T"}, {"q": "旅行の準備は…", "a": "数日前から計画と荷造りを整える", "b": "前日や当日にまとめて動くことが多い", "pos": "J", "neg": "P"}, {"q": "やるべきことが急に変わったら…", "a": "計画通りに進めたくなる", "b": "流れに合わせて対応できる", "pos": "J", "neg": "P"}, {"q": "部屋の片付け…", "a": "使ったらすぐ元の場所に戻す", "b": "気づいたときにまとめて片付ける", "pos": "J", "neg": "P"}, {"q": "食事の予定…", "a": "事前にお店や時間を決めたい", "b": "その日の気分で決めたい", "pos": "J", "neg": "P"}, {"q": "長い人生で大事にしたいのは…", "a": "日々の安心感や安定", "b": "変化や新しい挑戦", "pos": "J", "neg": "P"}, {"q": "大切な人との時間…", "a": "穏やかで落ち着いた空間で過ごす", "b": "活動的に一緒に色々体験する", "pos": "E", "neg": "I"}]
export default function QuizPage(){
  const [answers,setAnswers]=useState<( 'A' | 'B' | null)[]>(Array(QUESTIONS.length).fill(null))
  const set=(i:number,v:'A'|'B')=>{ const arr=[...answers]; arr[i]=v; setAnswers(arr) }
  const score=()=>{
    const counts={E:0,I:0,N:0,S:0,F:0,T:0,J:0,P:0}
    QUESTIONS.forEach((q,i)=>{ if(answers[i]==='A') counts[q.pos as keyof typeof counts]++; if(answers[i]==='B') counts[q.neg as keyof typeof counts]++ })
    const type = `${counts.E>=counts.I?'E':'I'}${counts.N>=counts.S?'N':'S'}${counts.F>=counts.T?'F':'T'}${counts.J>=counts.P?'J':'P'}`
    return {counts,type}
  }
  const done=answers.every(a=>a!==null); const result=done?score():null
  return (<div className="space-y-6">
    <div className="card">
      <h1 className="text-xl font-semibold mb-2">生活スタイル診断（12問）</h1>
      <p className="opacity-80 mb-4">直感でお選びください。どちらを選んでも正解です。</p>
      <div className="space-y-4">
        {QUESTIONS.map((q,i)=>(
          <div key={i} className="border border-white/10 rounded-xl p-4">
            <div className="mb-2">{i+1}. {q.q}</div>
            <div className="flex flex-col sm:flex-row gap-2">
              <button className={"btn "+(answers[i]==='A'?'btn-primary':'')} onClick={()=>set(i,'A')}>A：{q.a}</button>
              <button className={"btn "+(answers[i]==='B'?'btn-primary':'')} onClick={()=>set(i,'B')}>B：{q.b}</button>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 flex gap-3">
        <Link className="btn" href="/profile">戻る</Link>
        <button className="btn btn-primary disabled:opacity-50" disabled={!done} onClick={()=>alert('結果を保存する処理をこの後つなぎます。')}>結果を保存</button>
      </div>
    </div>
    {result && (<div className="card">
      <h2 className="text-lg font-semibold">あなたの傾向（暫定）</h2>
      <p className="mt-2">推定タイプ：<strong>{result.type}</strong></p>
      <p className="opacity-80 text-sm mt-2">※ β版では簡易ロジックです。本番ではより精密になります。</p>
      <div className="mt-4"><Link className="btn btn-primary" href="/proposals">お見合い提案へ</Link></div>
    </div>)}
  </div>)
}
