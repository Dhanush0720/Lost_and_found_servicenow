import '@servicenow/sdk/global'
import {
    Record,
    CatalogItemRecordProducer,
    CatalogClientScript,
    CatalogUiPolicy,
    AttachmentVariable,
    SingleLineTextVariable,
    MultiLineTextVariable,
    SelectBoxVariable,
    ReferenceVariable,
    DateTimeVariable,
} from '@servicenow/sdk/core'
import { prepareLostReport, prepareFoundHandIn, prepareClaim, confirmClaim, confirmLostReport, confirmFoundHandIn } from '../../server/catalog/record-producers'

// The app's own catalog, so the Lost & Found portal shows only these forms and not the instance's demo items.
// The forms are also listed in the out-of-box Service Catalog, which is the catalog Virtual Agent searches,
// so a student can report by chat ("I lost my water bottle") as well as through the portal.
const SERVICE_CATALOG = 'e0d08b13c3330100c8b837659bba8fb4'

export const catalogLostFound = Record({
    $id: Now.ID['sc_catalog_lost_found'],
    table: 'sc_catalog',
    data: {
        title: 'Lost & Found',
        description: 'Report something you lost on campus, hand in something you found, or claim an item.',
        active: true,
    },
})

const CATEGORY_CHOICES = {
    id_card: { label: 'ID Card', sequence: 1 },
    laptop: { label: 'Laptop', sequence: 2 },
    wallet: { label: 'Wallet', sequence: 3 },
    book: { label: 'Book', sequence: 4 },
    accessory: { label: 'Accessory', sequence: 5 },
    phone: { label: 'Phone', sequence: 6 },
    keys: { label: 'Keys', sequence: 7 },
    bag: { label: 'Bag', sequence: 8 },
    other: { label: 'Other', sequence: 9 },
}

// Everyone with an app role except auditors: staff, security and admins all contain the student role
export const criteriaLostFoundUsers = Record({
    $id: Now.ID['uc_lost_found_users'],
    table: 'user_criteria',
    data: {
        name: 'Lost & Found users',
        active: true,
        role: Now.ref('sys_user_role', { name: 'x_2334487_lost_and.student' }),
    },
})

export const categoryLostFound = Record({
    $id: Now.ID['sc_category_lost_found'],
    table: 'sc_category',
    data: {
        title: 'Lost & Found',
        description: 'Report something you lost on campus, or hand in something you found.',
        sc_catalog: catalogLostFound,
        active: true,
    },
})

export const producerReportLost = CatalogItemRecordProducer({
    $id: Now.ID['rp_report_lost_item'],
    name: 'Report a lost item',
    shortDescription: 'Tell the Lost & Found desk what you lost and where you last saw it.',
    description:
        '<p>We compare your report with every item handed in at the desk and email you when a likely match turns up. Add the brand, colour and anything distinctive: those details decide the match.</p>',
    table: 'x_2334487_lost_and_lost_item',
    catalogs: [catalogLostFound, SERVICE_CATALOG],
    categories: [categoryLostFound],
    availableFor: [criteriaLostFoundUsers],
    meta: ['lost', 'missing', 'lost property'],
    order: 100,
    availability: 'both',
    hideAddToCart: true,
    hideQuantitySelector: true,
    hideDeliveryTime: true,
    hideSaveAsDraft: true,
    hideAddToWishList: true,
    redirectUrl: 'catalogHomePage',
    // Photos go in the form's own photo field; hide the catalog's separate "Add attachments" area
    hideAttachment: true,
    script: prepareLostReport,
    postInsertScript: confirmLostReport,
    variables: {
        lost_title: SingleLineTextVariable({
            question: 'What did you lose?',
            exampleText: 'Black Samsung Galaxy S23, cracked corner',
            mandatory: true,
            mapToField: true,
            field: 'item_title',
            order: 100,
        }),
        lost_category: SelectBoxVariable({
            question: 'Category',
            choices: CATEGORY_CHOICES,
            includeNone: true,
            mandatory: true,
            mapToField: true,
            field: 'category',
            order: 200,
        }),
        lost_other: SingleLineTextVariable({
            question: 'What kind of item is it?',
            exampleText: 'Umbrella, water bottle, calculator',
            mapToField: true,
            field: 'other_details',
            order: 250,
        }),
        lost_brand: SingleLineTextVariable({
            question: 'Brand',
            exampleText: 'Samsung',
            mapToField: true,
            field: 'brand',
            order: 300,
        }),
        lost_colour: SingleLineTextVariable({
            question: 'Colour',
            exampleText: 'Black',
            mapToField: true,
            field: 'colour',
            order: 400,
        }),
        lost_where: ReferenceVariable({
            question: 'Where did you last see it?',
            referenceTable: 'x_2334487_lost_and_location',
            mandatory: true,
            mapToField: true,
            field: 'last_seen_location',
            order: 500,
        }),
        lost_when: DateTimeVariable({
            question: 'When did you last see it?',
            mandatory: true,
            mapToField: true,
            field: 'last_seen_date',
            order: 600,
        }),
        lost_details: MultiLineTextVariable({
            question: 'Anything that would help us recognise it',
            exampleText: 'Stickers, scratches, what was inside, the case it was in',
            mapToField: true,
            field: 'description',
            order: 700,
        }),
        lost_photo: AttachmentVariable({
            question: 'Photo of the item',
            tooltip: 'A photo of the item, or of a similar one if you have no photo of your own',
            mandatory: true,
            order: 800,
        }),
    },
})

export const producerClaimFound = CatalogItemRecordProducer({
    $id: Now.ID['rp_claim_found_item'],
    name: 'Claim a found item',
    shortDescription: 'The desk matched a found item to your report: claim it here.',
    description:
        '<p>Choose your lost report that the desk has matched. Then describe something only the owner would know. The desk checks your answer, and at collection it checks your photo ID and asks you to confirm the item in person.</p>',
    table: 'x_2334487_lost_and_claim',
    catalogs: [catalogLostFound, SERVICE_CATALOG],
    categories: [categoryLostFound],
    availableFor: [criteriaLostFoundUsers],
    meta: ['claim', 'collect', 'lost property'],
    order: 150,
    availability: 'both',
    hideAddToCart: true,
    hideQuantitySelector: true,
    hideDeliveryTime: true,
    hideSaveAsDraft: true,
    hideAddToWishList: true,
    redirectUrl: 'catalogHomePage',
    // Photos go in the form's own photo field; hide the catalog's separate "Add attachments" area
    hideAttachment: true,
    script: prepareClaim,
    postInsertScript: confirmClaim,
    variables: {
        claim_lost: ReferenceVariable({
            question: 'Your matched lost report',
            referenceTable: 'x_2334487_lost_and_lost_item',
            useReferenceQualifier: 'advanced',
            // My matched reports that do not already have a claim waiting (Submitted or Approved)
            referenceQual: 'javascript:new x_2334487_lost_and.ClaimQualifier().claimableReports()',
            mandatory: true,
            mapToField: true,
            field: 'lost_item',
            order: 100,
        }),
        claim_proof: MultiLineTextVariable({
            question: 'Proof of ownership',
            exampleText: 'What is inside, the lock screen picture, a scratch only you know about, where you bought it',
            tooltip: 'At least 20 characters. Do not repeat what the match email told you.',
            mandatory: true,
            mapToField: true,
            field: 'proof_of_ownership',
            order: 200,
        }),
    },
})

export const producerHandInFound = CatalogItemRecordProducer({
    $id: Now.ID['rp_hand_in_found_item'],
    name: 'Hand in a found item',
    shortDescription: 'Record something you found so its owner can get it back.',
    description:
        '<p>Bring the item to the Lost &amp; Found desk after you submit this. The desk confirms it has the item before anyone can claim it.</p>',
    table: 'x_2334487_lost_and_found_item',
    catalogs: [catalogLostFound, SERVICE_CATALOG],
    categories: [categoryLostFound],
    availableFor: [criteriaLostFoundUsers],
    meta: ['found', 'hand in', 'lost property'],
    order: 200,
    availability: 'both',
    hideAddToCart: true,
    hideQuantitySelector: true,
    hideDeliveryTime: true,
    hideSaveAsDraft: true,
    hideAddToWishList: true,
    redirectUrl: 'catalogHomePage',
    // Photos go in the form's own photo field; hide the catalog's separate "Add attachments" area
    hideAttachment: true,
    script: prepareFoundHandIn,
    postInsertScript: confirmFoundHandIn,
    variables: {
        found_title: SingleLineTextVariable({
            question: 'What did you find?',
            exampleText: 'Blue Wildcraft backpack with a steel bottle',
            mandatory: true,
            mapToField: true,
            field: 'item_title',
            order: 100,
        }),
        found_category: SelectBoxVariable({
            question: 'Category',
            choices: CATEGORY_CHOICES,
            includeNone: true,
            mandatory: true,
            mapToField: true,
            field: 'category',
            order: 200,
        }),
        found_other: SingleLineTextVariable({
            question: 'What kind of item is it?',
            exampleText: 'Umbrella, water bottle, calculator',
            mapToField: true,
            field: 'other_details',
            order: 250,
        }),
        found_brand: SingleLineTextVariable({
            question: 'Brand',
            mapToField: true,
            field: 'brand',
            order: 300,
        }),
        found_colour: SingleLineTextVariable({
            question: 'Colour',
            mapToField: true,
            field: 'colour',
            order: 400,
        }),
        found_where: ReferenceVariable({
            question: 'Where did you find it?',
            referenceTable: 'x_2334487_lost_and_location',
            mandatory: true,
            mapToField: true,
            field: 'found_location',
            order: 500,
        }),
        found_when: DateTimeVariable({
            question: 'When did you find it?',
            mandatory: true,
            mapToField: true,
            field: 'found_date',
            order: 600,
        }),
        found_details: MultiLineTextVariable({
            question: 'Description',
            exampleText: 'Visible marks, contents. Leave out anything only the owner should know.',
            mapToField: true,
            field: 'description',
            order: 700,
        }),
        found_photo: AttachmentVariable({
            question: 'Photo of the item',
            mandatory: true,
            order: 800,
        }),
    },
})

// Catalog UI Policies. Phone, Laptop and Bag: Brand and Colour appear and become mandatory.
// Other: "What kind of item is it?" appears and becomes mandatory. Reverse if false hides them again.
CatalogUiPolicy({
    $id: Now.ID['cuip_lost_brand_colour'],
    shortDescription: 'Lost item: Brand and Colour for Phone, Laptop or Bag',
    catalogItem: producerReportLost,
    appliesTo: 'item',
    catalogCondition: `${producerReportLost.variables.lost_category}INphone,laptop,bag^EQ`,
    onLoad: true,
    reverseIfFalse: true,
    appliesOnCatalogItemView: true,
    actions: [
        { variableName: producerReportLost.variables.lost_brand, visible: true, mandatory: true },
        { variableName: producerReportLost.variables.lost_colour, visible: true, mandatory: true },
    ],
})

CatalogUiPolicy({
    $id: Now.ID['cuip_lost_other'],
    shortDescription: 'Lost item: details for the Other category',
    catalogItem: producerReportLost,
    appliesTo: 'item',
    catalogCondition: `${producerReportLost.variables.lost_category}=other^EQ`,
    onLoad: true,
    reverseIfFalse: true,
    appliesOnCatalogItemView: true,
    actions: [{ variableName: producerReportLost.variables.lost_other, visible: true, mandatory: true }],
})

CatalogUiPolicy({
    $id: Now.ID['cuip_found_brand_colour'],
    shortDescription: 'Found item: Brand and Colour for Phone, Laptop or Bag',
    catalogItem: producerHandInFound,
    appliesTo: 'item',
    catalogCondition: `${producerHandInFound.variables.found_category}INphone,laptop,bag^EQ`,
    onLoad: true,
    reverseIfFalse: true,
    appliesOnCatalogItemView: true,
    actions: [
        { variableName: producerHandInFound.variables.found_brand, visible: true, mandatory: true },
        { variableName: producerHandInFound.variables.found_colour, visible: true, mandatory: true },
    ],
})

CatalogUiPolicy({
    $id: Now.ID['cuip_found_other'],
    shortDescription: 'Found item: details for the Other category',
    catalogItem: producerHandInFound,
    appliesTo: 'item',
    catalogCondition: `${producerHandInFound.variables.found_category}=other^EQ`,
    onLoad: true,
    reverseIfFalse: true,
    appliesOnCatalogItemView: true,
    actions: [{ variableName: producerHandInFound.variables.found_other, visible: true, mandatory: true }],
})

// Same rule as the portal: a report cannot be dated in the future (10 minutes of clock drift allowed)
CatalogClientScript({
    $id: Now.ID['ccs_lost_when_not_future'],
    name: 'Last seen date is not in the future',
    type: 'onChange',
    catalogItem: producerReportLost,
    variableName: producerReportLost.variables.lost_when,
    global: false,
    uiType: 'all',
    script: `function onChange(control, oldValue, newValue, isLoading) {
    if (isLoading || !newValue) return;
    var picked = getDateFromFormat(newValue, g_user_date_time_format);
    if (picked && picked > new Date().getTime() + 600000) {
        g_form.clearValue('lost_when');
        g_form.showFieldMsg('lost_when', 'This date is in the future. Pick when you last saw the item.', 'error');
    }
}`,
})

CatalogClientScript({
    $id: Now.ID['ccs_found_when_not_future'],
    name: 'Found date is not in the future',
    type: 'onChange',
    catalogItem: producerHandInFound,
    variableName: producerHandInFound.variables.found_when,
    global: false,
    uiType: 'all',
    script: `function onChange(control, oldValue, newValue, isLoading) {
    if (isLoading || !newValue) return;
    var picked = getDateFromFormat(newValue, g_user_date_time_format);
    if (picked && picked > new Date().getTime() + 600000) {
        g_form.clearValue('found_when');
        g_form.showFieldMsg('found_when', 'This date is in the future. Pick when you found the item.', 'error');
    }
}`,
})
