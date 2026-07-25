import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

// GET — return all properties ordered by newest first
export async function GET() {
  const { data, error } = await supabase
    .from('properties')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json(data)
}

// POST — add a new property
export async function POST(req: Request) {
  const body = await req.json()

  const { data, error } = await supabase
    .from('properties')
    .insert([body])
    .select()
    .single()

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json(data, { status: 201 })
}

// PUT — update an existing property by id
export async function PUT(req: Request) {
  const body = await req.json()
  const { id, ...fields } = body

  const { data, error } = await supabase
    .from('properties')
    .update(fields)
    .eq('id', id)
    .select()
    .single()

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json(data)
}

// DELETE — remove a property by id
export async function DELETE(req: Request) {
  const { id } = await req.json()

  const { error } = await supabase
    .from('properties')
    .delete()
    .eq('id', id)

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ success: true })
}
