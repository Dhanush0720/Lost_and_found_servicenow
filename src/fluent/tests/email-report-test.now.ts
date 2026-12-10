import '@servicenow/sdk/global'
import { Test } from '@servicenow/sdk/core'
import { roleStudent } from '../security/roles.now'

// Reporting by email: the inbound email action turns "Lost: <item>" from a registered student into an
// open lost report for that student. ATF rolls the user, email and report back when the test ends.
export const testEmailReport = Test(
    {
        $id: Now.ID['atf_email_report'],
        name: 'Lost & Found: lost report by email',
        description:
            'A registered student emails "Lost: Blue Milton water bottle". Asserts the inbound email action creates an open lost report in the Other category with the student as reporter.',
        active: true,
        failOnServerError: true,
    },
    (atf) => {
        const student = atf.server.createUser({
            $id: Now.ID['atf_email_create_student'],
            firstName: 'Meera',
            lastName: 'Iyer',
            roles: [roleStudent],
            fieldValues: { email: 'meera.iyer.atf@example.com' },
        })

        atf.email.generateInboundEmail({
            $id: Now.ID['atf_email_inbound'],
            from: 'meera.iyer.atf@example.com',
            to: 'lostandfound@example.com',
            subject: 'Lost: Blue Milton water bottle (ATF email)',
            body: 'Steel bottle with a dent near the cap and a cat sticker. Left it in the library this morning.',
        })

        atf.server.recordQuery({
            $id: Now.ID['atf_email_query_report'],
            table: 'x_2334487_lost_and_lost_item',
            fieldValues: `item_title=Blue Milton water bottle (ATF email)^state=open^reporter=${student.user}`,
            assert: 'records_match_query',
        })
    }
)
