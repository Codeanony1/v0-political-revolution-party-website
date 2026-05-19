import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'
import { v4 as uuidv4 } from 'uuid'

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      )
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: 'Password must be at least 6 characters' },
        { status: 400 }
      )
    }

    const supabase = await createClient()

    // Check if email already exists
    const { data: existingAdmin } = await supabase
      .from('admins')
      .select('id')
      .eq('email', email)
      .single()

    if (existingAdmin) {
      return NextResponse.json(
        { error: 'Email already registered as admin' },
        { status: 409 }
      )
    }

    // Generate a temporary user ID (will be replaced when actual auth is set up)
    const tempUserId = uuidv4()
    const isMainAdmin = email === 'partyprp@zohomail.in'

    // Create admin record directly
    const { data: adminData, error: adminError } = await supabase
      .from('admins')
      .insert([
        {
          user_id: tempUserId,
          email,
          status: isMainAdmin ? 'approved' : 'pending',
          approved_at: isMainAdmin ? new Date().toISOString() : null,
          requested_at: new Date().toISOString(),
        },
      ])
      .select()

    if (adminError) {
      console.log('[v0] Admin record creation error:', adminError)
      return NextResponse.json(
        { error: 'Failed to create admin record: ' + adminError.message },
        { status: 500 }
      )
    }

    console.log('[v0] Admin successfully created:', email)

    return NextResponse.json(
      {
        success: true,
        message: isMainAdmin
          ? 'Main admin account created successfully'
          : 'Admin account created and pending approval',
        isMainAdmin,
        email,
      },
      { status: 201 }
    )
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error'
    console.log('[v0] Error creating admin:', errorMessage)

    return NextResponse.json(
      { error: errorMessage || 'Failed to create admin account' },
      { status: 500 }
    )
  }
}
