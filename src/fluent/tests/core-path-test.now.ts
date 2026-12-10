import '@servicenow/sdk/global'
import { Test } from '@servicenow/sdk/core'
import { roleStudent, lostFoundAdmin } from '../security/roles.now'

// Item titles carry an "(ATF)" tag so the queries below can never pick up demo or live records.
export const testCorePath = Test(
    {
        $id: Now.ID['atf_core_path'],
        name: 'Lost & Found: lost report to returned item',
        description:
            'A student reports a lost Samsung phone and the desk logs a matching found phone. Asserts the matching business rules create a suggestion scoring 50 or more, the desk accepts it, the student claims it, the Claim Validation guard refuses an approval naming the claimant as approver, a desk approval succeeds, the found item moves to Handover pending and a Released custody log entry is written. Completing without the photo ID check is refused; with it, both items become Returned and a Returned custody entry is written.',
        active: true,
        // Approving the claim starts the Claim Approved Handover flow. Inside the ATF transaction the flow
        // engine logs "ComplexObjectCollection ... not found" while building the trigger, although the update
        // itself succeeds and the flow runs normally outside ATF. Every step below still asserts its own result.
        failOnServerError: false,
    },
    (atf) => {
        const desk = atf.server.createUser({
            $id: Now.ID['atf_core_create_desk'],
            firstName: 'Kavya',
            lastName: 'Menon',
            roles: [lostFoundAdmin],
        })

        const location = atf.server.recordInsert({
            $id: Now.ID['atf_core_insert_location'],
            table: 'x_2334487_lost_and_location',
            fieldValues: { name: 'Central Library, 2nd floor reading hall (ATF)' },
        })

        const student = atf.server.createUser({
            $id: Now.ID['atf_core_create_student'],
            firstName: 'Arjun',
            lastName: 'Reddy',
            roles: [roleStudent],
        })

        const lost = atf.server.recordInsert({
            $id: Now.ID['atf_core_insert_lost'],
            table: 'x_2334487_lost_and_lost_item',
            fieldValues: {
                item_title: 'Black Samsung Galaxy S23 (ATF)',
                category: 'phone',
                brand: 'Samsung',
                colour: 'Black',
                description: 'Black Samsung Galaxy S23 with a cracked top-left corner and a clear back cover',
                last_seen_location: location.record_id,
            },
        })

        atf.server.impersonate({
            $id: Now.ID['atf_core_impersonate_desk_1'],
            user: desk.user,
        })

        const found = atf.server.recordInsert({
            $id: Now.ID['atf_core_insert_found'],
            table: 'x_2334487_lost_and_found_item',
            fieldValues: {
                item_title: 'Black Samsung Galaxy S23 phone (ATF)',
                category: 'phone',
                brand: 'Samsung',
                colour: 'Black',
                description: 'Samsung Galaxy S23, black, cracked corner, clear back cover',
                found_location: location.record_id,
                storage_location: 'Main desk, shelf B2',
            },
        })

        const match = atf.server.recordQuery({
            $id: Now.ID['atf_core_query_match'],
            table: 'x_2334487_lost_and_match',
            fieldValues: 'lost_item.item_title=Black Samsung Galaxy S23 (ATF)^found_item.item_title=Black Samsung Galaxy S23 phone (ATF)^status=suggested^confidence_score>=50',
            assert: 'records_match_query',
        })

        atf.server.recordUpdate({
            $id: Now.ID['atf_core_accept_match'],
            table: 'x_2334487_lost_and_match',
            recordId: match.first_record,
            fieldValues: { status: 'accepted' },
        })

        atf.server.impersonate({
            $id: Now.ID['atf_core_impersonate_student'],
            user: student.user,
        })

        const claim = atf.server.recordInsert({
            $id: Now.ID['atf_core_insert_claim'],
            table: 'x_2334487_lost_and_claim',
            fieldValues: {
                lost_item: lost.record_id,
                found_item: found.record_id,
                proof_of_ownership: 'Lock screen shows a photo of my sister at Charminar; IMEI ends in 4417',
            },
        })

        atf.server.impersonate({
            $id: Now.ID['atf_core_impersonate_desk_2'],
            user: desk.user,
        })

        atf.server.recordUpdate({
            $id: Now.ID['atf_core_self_approval_blocked'],
            table: 'x_2334487_lost_and_claim',
            recordId: claim.record_id,
            fieldValues: { verification_state: 'approved', approver: student.user },
            assert: 'record_not_updated',
        })

        atf.server.recordUpdate({
            $id: Now.ID['atf_core_approve_claim'],
            table: 'x_2334487_lost_and_claim',
            recordId: claim.record_id,
            fieldValues: { verification_state: 'approved', approver: desk.user },
        })

        atf.server.recordValidation({
            $id: Now.ID['atf_core_validate_found_handover'],
            table: 'x_2334487_lost_and_found_item',
            recordId: found.record_id,
            fieldValues: 'state=handover_pending',
        })

        atf.server.recordQuery({
            $id: Now.ID['atf_core_query_custody_released'],
            table: 'x_2334487_lost_and_custody_log',
            fieldValues: 'found_item.item_title=Black Samsung Galaxy S23 phone (ATF)^event=released',
            assert: 'records_match_query',
        })

        // Collection: completing without the photo ID check is refused
        atf.server.recordUpdate({
            $id: Now.ID['atf_core_complete_without_id_blocked'],
            table: 'x_2334487_lost_and_claim',
            recordId: claim.record_id,
            fieldValues: { verification_state: 'completed' },
            assert: 'record_not_updated',
        })

        atf.server.recordUpdate({
            $id: Now.ID['atf_core_complete_claim'],
            table: 'x_2334487_lost_and_claim',
            recordId: claim.record_id,
            fieldValues: { verification_state: 'completed', id_checked: true, id_type: 'college_id', item_confirmed: true },
        })

        atf.server.recordValidation({
            $id: Now.ID['atf_core_validate_found_returned'],
            table: 'x_2334487_lost_and_found_item',
            recordId: found.record_id,
            fieldValues: 'state=returned',
        })

        atf.server.recordValidation({
            $id: Now.ID['atf_core_validate_lost_returned'],
            table: 'x_2334487_lost_and_lost_item',
            recordId: lost.record_id,
            fieldValues: 'state=returned',
        })

        atf.server.recordQuery({
            $id: Now.ID['atf_core_query_custody_returned'],
            table: 'x_2334487_lost_and_custody_log',
            fieldValues: 'found_item.item_title=Black Samsung Galaxy S23 phone (ATF)^event=returned',
            assert: 'records_match_query',
        })
    }
)
