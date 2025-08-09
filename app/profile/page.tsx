'use client'
import { useState } from 'react'; import Link from 'next/link'
export default function ProfilePage(){
  const [name,setName]=useState(''); const [age,setAge]=useState<number|''>(''); const [location,setLocation]=useState('')
  return (<div className="card space-y-4">
    <h1 className="text-xl font-semibold">プロフィール</h1>
    <div><label>表示名</label><input value={name} onChange={e=>setName(e.target.value)} placeholder="例）ゆうじ"/></div>
    <div><label>年齢</label><input type="number" value={age} onChange={e=>setAge(e.target.value?Number(e.target.value):'')} placeholder="例）52"/></div>
    <div><label>地域</label><input value={location} onChange={e=>setLocation(e.target.value)} placeholder="例）東京都"/></div>
    <div className="flex gap-3 pt-2">
      <Link className="btn" href="/onboarding">戻る</Link>
      <Link className="btn btn-primary" href="/quiz">次へ（診断）</Link>
    </div>
  </div>)
}
