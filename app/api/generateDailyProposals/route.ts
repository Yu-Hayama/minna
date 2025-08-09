import { NextResponse } from 'next/server'
export async function GET(){return NextResponse.json({ ok:true, generated:3, at:new Date().toISOString() })}