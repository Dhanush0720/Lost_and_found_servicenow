import '@servicenow/sdk/global'
import { Flow, wfa, trigger, action } from '@servicenow/sdk/automation'

export const DailyAgeingAlertFlow = Flow(
    {
        $id: Now.ID['flow_daily_ageing_alert'],
        name: 'Daily Ageing Found Items Desk Alert',
        description: 'Scheduled daily check alerting the Lost & Found desk when stored found items exceed 30 days',
        runAs: 'system',
    },
    wfa.trigger(
        trigger.scheduled.daily,
        { $id: Now.ID['trig_daily_ageing'] },
        {
            time: Time({ hours: 9, minutes: 0, seconds: 0 }),
        }
    ),
    () => {
        const ageingFound = wfa.action(
            action.core.lookUpRecords,
            { $id: Now.ID['act_lookup_ageing_items'] },
            {
                table: 'x_2334487_lost_and_found_item',
                conditions:
                    'state=stored^found_date<javascript:gs.daysAgoStart(30)^NQstate=stored^found_dateISEMPTY^sys_created_on<javascript:gs.daysAgoStart(30)',
                sort_column: 'found_date',
                sort_type: 'sort_asc',
            }
        )

        wfa.flowLogic.if(
            {
                $id: Now.ID['if_has_ageing_items'],
                label: 'When stored items > 30 days exist',
                condition: `${wfa.dataPill(ageingFound.Count, 'integer')}>0`,
            },
            () => {
                wfa.action(
                    action.core.log,
                    { $id: Now.ID['act_log_ageing_alert'] },
                    {
                        log_level: 'warn',
                        log_message: `Lost & Found Daily Ageing Alert: ${wfa.dataPill(ageingFound.Count, 'integer')} stored found item(s) exceed 30 days in custody.`,
                    }
                )

                wfa.action(
                    action.core.sendEmail,
                    { $id: Now.ID['act_email_ageing_alert'] },
                    {
                        ah_to: 'lostandfound-desk@ramachandra.edu.in',
                        ah_subject: `Lost & Found Daily Alert: ${wfa.dataPill(ageingFound.Count, 'integer')} found item(s) stored over 30 days`,
                        ah_body: '<p>Daily Custody Audit: One or more found items have remained in <b>Stored</b> status for over 30 days.</p><p>Please review the <b>Ageing Items</b> section on the Lost &amp; Found Desk Dashboard.</p>',
                    }
                )
            }
        )
    }
)
