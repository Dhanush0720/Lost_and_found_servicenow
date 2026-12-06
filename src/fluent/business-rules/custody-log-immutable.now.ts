import '@servicenow/sdk/global'
import { BusinessRule } from '@servicenow/sdk/core'
import { enforceCustodyLogImmutability } from '../../server/business-rules/custody-log-immutable'

export const CustodyLogImmutable = BusinessRule({
    $id: Now.ID['br_custody_log_immutable'],
    name: 'Custody Log Append-Only Guard',
    table: 'x_2334487_lost_and_custody_log',
    when: 'before',
    action: ['update', 'delete'],
    order: 10,
    description: 'Enforce strict append-only Custody Log: block update and delete for everyone including admin',
    script: enforceCustodyLogImmutability,
})
