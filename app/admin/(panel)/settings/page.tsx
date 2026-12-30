import { Head } from '@/components/admin/ui'
import { requireUser } from '@/lib/auth'
import { settings } from '@/lib/content'
import { mediaList } from '@/lib/media'
import { SettingsForm } from './form'

export const metadata = { title: 'Site settings' }
export default async function SettingsPage() {
  await requireUser()
  return <><Head title="Site settings" text="The main heading, home and about page photos, company figures, contact details and how the site appears in search results." /><SettingsForm value={await settings()} media={await mediaList()} /></>
}
