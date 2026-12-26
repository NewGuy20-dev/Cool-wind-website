import { redirect } from 'next/navigation'

/** Old address. Reviews are now part of the main dashboard. */
export default function OldTestimonialsPage() {
	redirect('/dashboard-wind-ops#reviews')
}
