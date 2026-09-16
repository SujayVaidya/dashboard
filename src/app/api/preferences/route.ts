import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { connectDB } from '@/lib/mongodb'
import UserSetting from '@/models/UserSetting'
import { requireUser } from '@/lib/apiAuth'

const updateSchema = z
  .object({
    showChecklist: z.boolean().optional(),
    showMatchPill: z.boolean().optional(),
    showWeatherPill: z.boolean().optional(),
  })
  .refine((data) => Object.keys(data).length > 0, { message: 'no fields to update' })

export async function GET() {
  const { user, error } = await requireUser()
  if (error) return error

  await connectDB()
  const settings = await UserSetting.findOneAndUpdate(
    { userId: user.id },
    { $setOnInsert: { userId: user.id } },
    { upsert: true, new: true, setDefaultsOnInsert: true },
  )
  return NextResponse.json(settings.preferences)
}

export async function PUT(request: NextRequest) {
  const { user, error } = await requireUser()
  if (error) return error

  const parsed = updateSchema.safeParse(await request.json())
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 })
  }

  await connectDB()
  const update = Object.fromEntries(Object.entries(parsed.data).map(([key, value]) => [`preferences.${key}`, value]))
  const settings = await UserSetting.findOneAndUpdate(
    { userId: user.id },
    { $set: update, $setOnInsert: { userId: user.id } },
    { upsert: true, new: true, setDefaultsOnInsert: true },
  )
  return NextResponse.json(settings.preferences)
}
