import '@servicenow/sdk/global'
import { Record, CrossScopePrivilege } from '@servicenow/sdk/core'
import { criteriaLostFoundUsers } from '../catalog/lost-found-catalog.now'

// Owner: the out-of-box admin user, already used for the demo desk member in security/groups.now.ts.
// Application: this app's scope (scopeId in now.config.json), so the KB belongs to Lost & Found.
// Publish/retire flows: the platform's instant flows, the same pair the out-of-box Knowledge base uses.
// Without them the "Validate Flow Engine selection" rule aborts the insert on install.
// Article numbers are set here because install writes records directly and the number default never runs;
// KB009xxxx sits far above this instance's counter.
export const kbLostFoundHelp = Record({
    $id: Now.ID['kb_lost_found_help'],
    table: 'kb_knowledge_base',
    data: {
        title: 'Lost & Found Help',
        description: 'How to report, hand in and claim items through the campus Lost & Found desk.',
        owner: '6816f79cc0a8016401c5a33be04be441',
        application: '617a22b7d02d4bcaa694484372eb3882',
        kb_version: '3',
        kb_publish_flow: '2222030614f75210f8779da9137d35b3',
        kb_retire_flow: 'ea32fac859c02210f877a8ba01addda2',
        active: true,
    },
})

Record({
    $id: Now.ID['kb_lost_found_help_can_read'],
    table: 'kb_uc_can_read_mtom',
    data: { kb_knowledge_base: kbLostFoundHelp, user_criteria: criteriaLostFoundUsers },
})

Record({
    $id: Now.ID['kb_article_report_lost'],
    table: 'kb_knowledge',
    data: {
        kb_knowledge_base: kbLostFoundHelp,
        number: 'KB0090001',
        short_description: 'How to report something you lost',
        workflow_state: 'published',
        text: `<p>Report it as soon as you notice. Every item handed in at the desk is checked against open reports, and the desk reviews likely matches before you hear about them.</p>
<h3>Four ways to report</h3>
<ul>
<li><b>Lost &amp; Found portal</b>: <i>I lost something</i> on the home page.</li>
<li><b>Service Catalog</b>: Lost &amp; Found &gt; <i>Report a lost item</i>.</li>
<li><b>Email</b>: send a message with the subject <code>Lost: &lt;item&gt;</code>, for example <code>Lost: Black Samsung Galaxy S23</code>. Describe it in the body. Use the email address on your Lost &amp; Found account.</li>
<li><b>WhatsApp</b>: message the desk number. Register with the same mobile number so the report is linked to you.</li>
</ul>
<h3>What helps the match</h3>
<p>Brand, colour, where and when you last saw it, and marks such as a cracked corner, stickers or a name inside. Keep one detail to yourself: you will need it to prove the item is yours.</p>`,
    },
})

Record({
    $id: Now.ID['kb_article_hand_in_found'],
    table: 'kb_knowledge',
    data: {
        kb_knowledge_base: kbLostFoundHelp,
        number: 'KB0090002',
        short_description: 'Handing in something you found',
        workflow_state: 'published',
        text: `<p>Thank you for handing it in. Record it first, then bring it to the Lost &amp; Found desk.</p>
<ol>
<li>Record it in the portal (<i>I found something</i>), in the Service Catalog (<i>Hand in a found item</i>) or by WhatsApp.</li>
<li>Bring it to the desk. Until the desk confirms it has the item, the report shows <i>Awaiting desk drop-off</i> and nobody can claim it.</li>
<li>The desk stores it and logs every movement in the custody log.</li>
</ol>
<p>In the description, mention what anyone can see. Leave out what only the owner would know, such as the lock screen photo or what is inside a wallet.</p>`,
    },
})

Record({
    $id: Now.ID['kb_article_claim_item'],
    table: 'kb_knowledge',
    data: {
        kb_knowledge_base: kbLostFoundHelp,
        number: 'KB0090003',
        short_description: 'Claiming your item and picking it up',
        workflow_state: 'published',
        text: `<ol>
<li>When the desk confirms a match, you get an email and the item appears under <i>My matches</i>.</li>
<li>Submit a claim with proof of ownership: at least 20 characters only the owner would know, such as the last digits of the IMEI or what is written inside.</li>
<li>The desk checks your proof. The item photo and the pickup desk are shown once your claim is approved.</li>
<li>Collect it with your college ID card. The desk records the handover and the claim moves to <i>Completed</i>.</li>
</ol>
<p>Unclaimed items are kept for 60 days. After that the desk decides whether to donate, recycle or hand them to the college office or the police.</p>`,
    },
})

// The portal home lists these articles; the widget reads them from the app scope
CrossScopePrivilege({
    $id: Now.ID['xsp_kb_knowledge_read'],
    status: 'allowed',
    operation: 'read',
    targetType: 'sys_db_object',
    targetScope: 'global',
    targetName: 'kb_knowledge',
})
