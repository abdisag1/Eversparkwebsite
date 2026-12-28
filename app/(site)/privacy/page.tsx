import type { Metadata } from 'next'
import { Body } from '@/components/body'
import { PageHead } from '@/components/sections'
import { settings } from '@/lib/content'

export const metadata: Metadata = { title: 'Privacy policy', alternates: { canonical: '/privacy' } }
export default async function Privacy() {
  const s = await settings()
  return (
    <>
      <PageHead title="Privacy policy" text="Last updated 24 December 2026" />
      <div className="wrap pb-900"><Body text={`## What we collect
When you send the contact form, we store your name, email address, message and, if you give them, your organisation, phone number and subject.

To stop automated abuse, we keep a scrambled code based on your network address together with a count of recent messages. It cannot be read back as your address.

## Why we use it
We use your details to answer your request and to prepare a quote. We do not sell them or use them for advertising.

## Who can see it
Members of our team who handle requests, and the hosting companies that run our website and database on our behalf.

## How long we keep it
We keep messages for as long as we need them to handle your request and any work that follows. You can ask us to delete them sooner.

## Cookies
This website does not use advertising or analytics cookies. Our own staff receive one cookie when they sign in to manage the website.

## Your choices
You can ask to see, correct or delete the information we hold about you. Write to ${s.email}.`} /></div>
    </>
  )
}
