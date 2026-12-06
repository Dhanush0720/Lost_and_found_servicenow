import '@servicenow/sdk/global'
import { Flow, wfa, trigger, action } from '@servicenow/sdk/automation'

export const ClaimApprovedFlow = Flow(
    {
        $id: Now.ID['flow_claim_approved'],
        name: 'Claim Approved Handover and Notify',
        description: 'Notify the claimant and create a handover task when a claim verification state moves to Approved',
        runAs: 'system',
    },
    wfa.trigger(
        trigger.record.updated,
        { $id: Now.ID['trig_claim_approved'] },
        {
            table: 'x_2334487_lost_and_claim',
            condition: 'verification_stateCHANGESTOapproved', // LF-14: once per approval, not on every later update
            trigger_strategy: 'unique_changes',
        }
    ),
    (params) => {
        wfa.action(
            action.core.createRecord,
            { $id: Now.ID['act_claim_create_handover_task'] },
            {
                table_name: 'task',
                // @ts-ignore Fluent populates table types into $$GENERATED$$_common_table.ts after initial parse
                values: `short_description=Handover: ${wfa.dataPill(params.trigger.current.number, 'string')}^description=Hand over the found item to the claimant for Claim ${wfa.dataPill(params.trigger.current.number, 'string')}. Verify student ID before release.^assigned_to=${wfa.dataPill(params.trigger.current.approver, 'reference')}`,
            }
        )

        wfa.action(
            action.core.sendNotification,
            { $id: Now.ID['act_claim_notify_owner'] },
            {
                table_name: 'x_2334487_lost_and_claim',
                record: wfa.dataPill(params.trigger.current, 'reference'),
                notification: 'abab75ca06d84c55b5d9f5f3d06c723b',
            }
        )
    }
)
