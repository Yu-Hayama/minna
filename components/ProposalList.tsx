'use client'
import { useState, useEffect } from 'react'
type Proposal={id:string,name:string,age:number,location:string,type:string,tags:string[]}
const MOCK:Proposal[]=[
  {id:'1',name:'あささん',age:48,location:'東京都',type:'INFJ',tags:['静かな時間','読書','自然']},
  {id:'2',name:'恵理さん',age:45,location:'神奈川県',type:'ISFJ',tags:['カフェ','散歩','インテリア']},
  {id:'3',name:'サクさん',age:41,location:'千葉県',type:'ENFJ',tags:['音楽','美術館','旅行']},
]
export default function ProposalList(){
  const [items,setItems]=useState<Proposal[]>([]); useEffect(()=>{setItems(MOCK)},[])
  return (<div className="grid gap-4">
    {items.map(p=>(<div key={p.id} className="card">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-lg font-semibold">{p.name}（{p.age} / {p.location}）</div>
          <div className="opacity-80 text-sm mt-1">タイプ：{p.type}</div>
          <div className="flex gap-2 mt-2 flex-wrap">{p.tags.map(t=>(<span key={t} className="text-xs border border-white/20 rounded-lg px-2 py-1">{t}</span>))}</div>
        </div>
        <div className="flex gap-2">
          <button className="btn" onClick={()=>alert('保留しました（β）')}>保留</button>
          <button className="btn" onClick={()=>alert('No を記録しました（β）')}>No</button>
          <button className="btn btn-primary" onClick={()=>alert('Yes を記録しました（β）')}>Yes</button>
        </div>
      </div>
      <p className="opacity-80 text-sm mt-3">「落ち着いた雰囲気の中で、ゆっくりと会話を楽しめるお相手です。」</p>
    </div>))}
  </div>)
}
