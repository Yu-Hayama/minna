'use client'
import { useState } from 'react'; import { Purpose } from '@/lib/types'; import Link from 'next/link'
const PURPOSES:Purpose[]=['独身','既婚','友達','結婚相手','お付き合い相手','共存したい']
export default function OnboardingPage(){
  const [selected,setSelected]=useState<Purpose[]>([])
  const toggle=(p:Purpose)=>setSelected(prev=>prev.includes(p)?prev.filter(x=>x!==p):[...prev,p])
  return (<div className="card">
    <h1 className="text-xl font-semibold mb-4">目的を選んでください（複数可）</h1>
    <div className="flex flex-wrap gap-2">
      {PURPOSES.map(p=>(<button key={p} onClick={()=>toggle(p)} className={"btn "+(selected.includes(p)?"btn-primary":"")}>{p}</button>))}
    </div>
    <p className="text-sm opacity-70 mt-4">※ マッチングは双方の目的が一致する人だけに限定されます。</p>
    <div className="mt-6"><Link className="btn btn-primary" href="/profile">次へ（プロフィール）</Link></div>
  </div>)
}
