'use server'

import { redirect } from 'next/navigation'
import { PrismaClient, ProfileType, TechLevel } from '@prisma/client'

const prisma = new PrismaClient()

export async function createUserAction(formData: FormData) {
  const email = formData.get('email') as string
  const profileType = formData.get('profileType') as ProfileType
  const techLevel = formData.get('techLevel') as TechLevel
  const focus = formData.get('focus') as string

  if (!email) {
    throw new Error('Email is required')
  }

  try {
    // If the user already exists, update their profile. Otherwise, create a new one.
    await prisma.user.upsert({
      where: { email },
      update: {
        profileType: profileType || 'OTHER',
        techLevel: techLevel || 'BEGINNER',
        focus: focus || '',
      },
      create: {
        email,
        profileType: profileType || 'OTHER',
        techLevel: techLevel || 'BEGINNER',
        focus: focus || '',
      },
    })
  } catch (error) {
    console.error('Failed to create/update user:', error)
    throw new Error('Failed to save user data')
  }

  // Redirect to dashboard after successful creation
  redirect('/dashboard')
}
