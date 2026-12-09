import '@servicenow/sdk/global'
import { Flow, wfa, trigger, action } from '@servicenow/sdk/automation'

export const DailyPickupReminderFlow = Flow(
    {
        $id: Now.ID['flow_daily_pickup_reminder'],
        name: 'Daily Pickup Reminder',
        description: 'Every morning, remind claimants whose approved claim has waited more than 3 days for collection',
        runAs: 'system',
    },
    wfa.trigger(trigger.scheduled.daily, { $id: Now.ID['trig_daily_pickup_reminder'] }, { time: Time({ hours: 9, minutes: 30, seconds: 0 }) }),
    () => {
        const waiting = wfa.action(
            action.core.lookUpRecords,
            { $id: Now.ID['act_lookup_waiting_claims'] },
            {
                table: 'x_2334487_lost_and_claim',
                conditions: 'verification_state=approved^reviewed_on<javascript:gs.daysAgoStart(3)',
                sort_column: 'reviewed_on',
                sort_type: 'sort_asc',
            }
        )
        wfa.flowLogic.forEach(wfa.dataPill(waiting.Records, 'records'), { $id: Now.ID['each_waiting_claim'] }, (claim) => {
            wfa.action(
                action.core.fireEvent,
                { $id: Now.ID['act_fire_pickup_reminder'] },
                {
                    event_name: 'x_2334487_lost_and.claim.pickup_reminder',
                    table: 'x_2334487_lost_and_claim',
                    record: `${wfa.dataPill(claim, 'reference')}`,
                }
            )
        })
    }
)
