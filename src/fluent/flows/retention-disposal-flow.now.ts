import '@servicenow/sdk/global'
import { Flow, wfa, trigger, action } from '@servicenow/sdk/automation'

/**
 * Daily: stored found items unclaimed for 60+ days (and not under an extension) go to Disposal review (LF-29).
 * Change the 60 days in Flow Designer if the college policy differs.
 */
export const RetentionReviewFlow = Flow(
    {
        $id: Now.ID['flow_retention_review'],
        name: 'Lost & Found - Flag Unclaimed Items for Disposal Review',
        description: 'Daily retention check: stored found items older than 60 days without an extension move to Disposal review',
        runAs: 'system',
    },
    wfa.trigger(trigger.scheduled.daily, { $id: Now.ID['trig_retention_daily'] }, { time: Time({ hours: 8, minutes: 0, seconds: 0 }) }),
    () => {
        const flagged = wfa.action(
            action.core.updateMultipleRecords,
            { $id: Now.ID['act_retention_flag'] },
            {
                table_name: 'x_2334487_lost_and_found_item',
                conditions:
                    'state=stored^found_date<javascript:gs.daysAgoStart(60)^retention_extended_untilISEMPTY^ORretention_extended_until<javascript:gs.beginningOfToday()',
                // @ts-ignore field template typing is generated after the first build
                field_values: 'state=disposal_review',
                dont_fail_flow_on_error: true,
            }
        )
        wfa.action(
            action.core.log,
            { $id: Now.ID['act_retention_log'] },
            {
                log_level: 'info',
                log_message: `Lost & Found retention check: ${wfa.dataPill(flagged.count, 'integer')} item(s) moved to Disposal review.`,
            }
        )
    }
)

/**
 * When an item enters Disposal review: the Lost & Found Desk Staff group approves (any member) or rejects.
 * Approved -> Disposed (method and date set by business rule, custody logged). Rejected -> back to Stored with
 * a 30-day extension.
 */
export const DisposalApprovalFlow = Flow(
    {
        $id: Now.ID['flow_disposal_approval'],
        name: 'Lost & Found - Disposal Approval',
        description: 'Desk approval before an unclaimed found item is donated, recycled, handed over or destroyed',
        runAs: 'system',
    },
    wfa.trigger(
        trigger.record.updated,
        { $id: Now.ID['trig_disposal_review'] },
        {
            table: 'x_2334487_lost_and_found_item',
            condition: 'stateCHANGESTOdisposal_review',
            trigger_strategy: 'unique_changes',
        }
    ),
    (params) => {
        const approval = wfa.action(
            action.core.askForApproval,
            { $id: Now.ID['act_disposal_ask_approval'] },
            {
                table: 'x_2334487_lost_and_found_item',
                record: wfa.dataPill(params.trigger.current, 'reference'),
                approval_reason: 'Unclaimed found item past the retention period: approve disposal using the method on the record?',
                approval_conditions: wfa.approvalRules({
                    conditionType: 'OR',
                    ruleSets: [
                        {
                            action: 'ApprovesRejects',
                            conditionType: 'AND',
                            rules: [[{ ruleType: 'Any', users: [], groups: ['e5c1041f152444339454053eb5fefd34'], manual: false }]],
                        },
                    ],
                }),
            }
        )

        wfa.flowLogic.if(
            {
                $id: Now.ID['if_disposal_approved'],
                label: 'Disposal approved',
                condition: `${wfa.dataPill(approval.approval_state, 'choice')}=approved`,
            },
            () => {
                wfa.action(
                    action.core.updateRecord,
                    { $id: Now.ID['act_disposal_mark_disposed'] },
                    {
                        table_name: 'x_2334487_lost_and_found_item',
                        record: wfa.dataPill(params.trigger.current, 'reference'),
                        // @ts-ignore field template typing is generated after the first build
                        values: 'state=disposed',
                    }
                )
            }
        )
        wfa.flowLogic.elseIf(
            {
                $id: Now.ID['elseif_disposal_rejected'],
                label: 'Disposal rejected',
                condition: `${wfa.dataPill(approval.approval_state, 'choice')}=rejected`,
            },
            () => {
                wfa.action(
                    action.core.updateRecord,
                    { $id: Now.ID['act_disposal_extend'] },
                    {
                        table_name: 'x_2334487_lost_and_found_item',
                        record: wfa.dataPill(params.trigger.current, 'reference'),
                        // @ts-ignore field template typing is generated after the first build
                        values: 'state=stored',
                    }
                )
            }
        )
    }
)
