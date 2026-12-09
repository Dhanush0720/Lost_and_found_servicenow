import { ScheduledScript } from '@servicenow/sdk/core'
import { sendPickupReminders } from '../../server/scheduled/pickup-reminder'

export const DailyPickupReminderJob = ScheduledScript({
    $id: Now.ID['job_daily_pickup_reminder'],
    name: 'Lost & Found - Daily Pickup Reminder',
    active: true,
    frequency: 'daily',
    executionTime: { hours: 9, minutes: 30, seconds: 0 },
    script: sendPickupReminders,
})
