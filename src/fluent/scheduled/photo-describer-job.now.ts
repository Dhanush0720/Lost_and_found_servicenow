import { ScheduledScript } from '@servicenow/sdk/core'
import { describeNewPhotos } from '../../server/ai/photo-describer'

// Picks up photos the desk adds with the paperclip after a record is saved (the insert rule only sees
// photos that came in with the catalog form). At most 20 AI Lens calls per run.
export const PhotoDescriberJob = ScheduledScript({
    $id: Now.ID['job_photo_describer'],
    name: 'Lost & Found - Describe New Item Photos',
    active: true,
    frequency: 'periodically',
    executionInterval: { minutes: 10 },
    script: describeNewPhotos,
})
