import '@servicenow/sdk/global'
import { Flow, wfa, trigger, action } from '@servicenow/sdk/automation'

/**
 * Self-registration uses the platform's User Registration Request plugin (com.snc.user_registration):
 * a public form at /user_registration_request.do, then an admin reviews it under
 * User Administration > Pending User Registrations and clicks Create User or Reject.
 * Create User makes the account and emails a temporary password. This flow then adds the new account to
 * the Lost & Found - Students group, which gives it the student role. Staff accounts stay a manual decision.
 */

export const SelfRegistrationStudentFlow = Flow(
    {
        $id: Now.ID['flow_self_registration_student'],
        name: 'Lost & Found - Add Approved Registrations to Students',
        description:
            'When an admin approves a self-registration (Create User), add the new account to the Lost & Found - Students group',
        runAs: 'system',
    },
    wfa.trigger(
        trigger.record.updated,
        { $id: Now.ID['trig_self_registration_processed'] },
        {
            table: 'user_registration_request',
            condition: 'stateCHANGESTOprocessed^userISNOTEMPTY',
            trigger_strategy: 'unique_changes',
        }
    ),
    (params) => {
        // Lost & Found - Students (security/groups.now.ts). Written inline: the build drops ${constant} values from flow inputs.
        const studentsGroup = wfa.action(
            action.core.lookUpRecord,
            { $id: Now.ID['act_self_registration_find_students_group'] },
            {
                table: 'sys_user_group',
                conditions: 'name=Lost & Found - Students',
            }
        )
        wfa.action(
            action.core.createRecord,
            { $id: Now.ID['act_self_registration_add_student'] },
            {
                table_name: 'sys_user_grmember',
                // @ts-ignore Fluent populates table types into $$GENERATED$$_common_table.ts after initial parse
                values: `user=${wfa.dataPill(params.trigger.current.user, 'reference')}^group=${wfa.dataPill(studentsGroup.Record, 'reference')}`,
            }
        )
    }
)
