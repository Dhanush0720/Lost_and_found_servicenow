import '@servicenow/sdk/global'
import { BusinessRule } from '@servicenow/sdk/core'
import { stampMatchReviewFields } from '../../server/business-rules/match-review-stamp'

export const MatchReviewStamp = BusinessRule({
    $id: Now.ID['br_match_review_stamp'],
    name: 'Stamp Match Reviewer and Timestamp',
    table: 'x_2334487_lost_and_match',
    when: 'before',
    action: ['update'],
    order: 50,
    filterCondition: 'statusVALCHANGES',
    description: 'Populate reviewed_by and reviewed_on when a match suggestion is accepted or rejected',
    script: stampMatchReviewFields,
})
