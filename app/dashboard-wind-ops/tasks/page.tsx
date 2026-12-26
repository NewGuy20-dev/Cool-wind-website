import { redirect } from 'next/navigation'

/** Old address. Jobs are now part of the main dashboard. */
export default function OldTasksPage() {
	redirect('/dashboard-wind-ops#jobs')
}
