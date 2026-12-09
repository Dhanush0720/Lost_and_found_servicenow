import '@servicenow/sdk/global'
import { BusinessRule } from '@servicenow/sdk/core'
import { describePhotoOnInsert } from '../../server/ai/photo-describer'

export const DescribeLostItemPhoto = BusinessRule({
    $id: Now.ID['br_describe_lost_item_photo'],
    name: 'Describe Lost Item Photo (AI Lens)',
    table: 'x_2334487_lost_and_lost_item',
    when: 'async',
    action: ['insert'],
    order: 400,
    description: 'Ask ServiceNow AI Lens to describe the photo sent with a new lost report and store the description and tags',
    script: describePhotoOnInsert,
})

export const DescribeFoundItemPhoto = BusinessRule({
    $id: Now.ID['br_describe_found_item_photo'],
    name: 'Describe Found Item Photo (AI Lens)',
    table: 'x_2334487_lost_and_found_item',
    when: 'async',
    action: ['insert'],
    order: 400,
    description: 'Ask ServiceNow AI Lens to describe the photo sent with a new found item and store the description and tags',
    script: describePhotoOnInsert,
})
