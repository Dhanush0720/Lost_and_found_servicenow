import { DB, PROPS, LOG, ROLES, EVENTS, ATT_B64, HTTP, GlideRecord } from './glide-mock.ts'
import { guardMatchTransition, onMatchUnaccepted } from '../src/server/business-rules/match-transition-guard.ts'
import { guardRegistrationDecision, onRegistrationDecision, linkWhatsAppReports } from '../src/server/business-rules/registration.ts'
import { guardFoundLifecycle, onFoundLifecycleChange, suggestDisposalMethod } from '../src/server/business-rules/found-item-lifecycle.ts'
import { onClaimStateChange } from '../src/server/business-rules/claim-state-change.ts'
import { validateClaimBeforeSave } from '../src/server/business-rules/claim-validation.ts'
import { readFileSync } from 'node:fs'
import { guardLostItemDate, guardFoundItemDate } from '../src/server/business-rules/future-date-guard.ts'
import { FLAGS } from './glide-mock.ts'
import { gs } from './glide-mock.ts'
import { prepareClaim, confirmClaim, confirmLostReport, confirmFoundHandIn } from '../src/server/catalog/record-producers.ts'
import { sendPickupReminders } from '../src/server/scheduled/pickup-reminder.ts'
import { onMatchBecameHigh } from '../src/server/business-rules/match-high-event.ts'
import { createLostReportFromEmail } from '../src/server/email/lost-report-email.ts'
import { routeToDeskGroup } from '../src/server/business-rules/desk-routing.ts'
let pass = 0, fail = 0
const ok = (c: boolean, n: string) => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n) }
const L = 'x_2334487_lost_and_lost_item', F = 'x_2334487_lost_and_found_item', M = 'x_2334487_lost_and_match', C = 'x_2334487_lost_and_claim', R = 'x_2334487_lost_and_registration', CL = 'x_2334487_lost_and_custody_log'
const reset = () => { for (const k of Object.keys(DB)) DB[k] = []; LOG.length = 0; ROLES.length = 0; EVENTS.length = 0; HTTP.calls.length = 0; for (const k of Object.keys(PROPS)) delete PROPS[k] }
const pair = (cur: any, prev: any, t: string) => [GlideRecord.wrap(t, cur), GlideRecord.wrap(t, prev)] as const

// ---- LF-11 superseded transitions ----
reset()
let [c, p] = pair({ sys_id: 'm1', status: 'superseded' }, { status: 'suggested' }, M); guardMatchTransition(c, p); ok(!c.aborted, 'suggested -> superseded allowed')
;[c, p] = pair({ sys_id: 'm1', status: 'suggested' }, { status: 'superseded' }, M); guardMatchTransition(c, p); ok(!c.aborted, 'superseded -> suggested allowed (restore)')
;[c, p] = pair({ sys_id: 'm1', status: 'accepted', lost_item: 'L1', found_item: 'F1' }, { status: 'superseded' }, M); guardMatchTransition(c, p); ok(c.aborted, 'superseded -> accepted blocked')
// restore after undo
reset()
DB[L] = [{ sys_id: 'L1', state: 'matched', category: 'bag', item_title: 'blue bag', colour: 'blue' }, { sys_id: 'L2', state: 'open', category: 'bag', item_title: 'blue bag', colour: 'blue' }]
DB[F] = [{ sys_id: 'F1', state: 'matched', category: 'bag', item_title: 'blue bag', colour: 'blue' }]
DB[M] = [{ sys_id: 'mA', lost_item: 'L1', found_item: 'F1', status: 'rejected' }, { sys_id: 'mB', lost_item: 'L2', found_item: 'F1', status: 'superseded' }]
onMatchUnaccepted(GlideRecord.wrap(M, DB[M][0]), null as any)
ok(DB[L][0].state === 'open' && DB[F][0].state === 'stored', 'undo resets items')
ok(DB[M][1].status === 'suggested' && DB[M][1].confidence_score >= 30, 'superseded sibling restored and rescored')

// ---- registration ----
reset(); DB[R] = []
let reg: any = { sys_id: 'r1', number: 'REG1', state: 'approved', user_type: 'student', user: 'U1', email: 'a@college.edu', phone: '+919876543210' }
;[c, p] = pair(reg, { state: 'pending' }, R); guardRegistrationDecision(c, p); ok(c.aborted, 'non-desk user cannot approve')
ROLES.push('x_2334487_lost_and.staff')
;[c, p] = pair({ ...reg }, { state: 'pending' }, R); guardRegistrationDecision(c, p); ok(!c.aborted && c.cur.reviewed_by === 'ME', 'staff approves student; reviewer stamped')
;[c, p] = pair({ ...reg, user_type: 'staff' }, { state: 'pending' }, R); guardRegistrationDecision(c, p); ok(c.aborted, 'staff cannot approve staff account')
ROLES.push('x_2334487_lost_and.lost_found_admin')
;[c, p] = pair({ ...reg, user_type: 'staff' }, { state: 'pending' }, R); guardRegistrationDecision(c, p); ok(!c.aborted, 'L&F admin approves staff account')
;[c, p] = pair({ ...reg, state: 'pending' }, { state: 'approved' }, R); guardRegistrationDecision(c, p); ok(c.aborted, 'approved cannot go back to pending')
;[c, p] = pair({ ...reg, state: 'rejected' }, { state: 'pending' }, R); guardRegistrationDecision(c, p); ok(!c.aborted && !!c.cur.rejection_reason, 'rejection gets default reason')
// apply
DB['sys_user'] = [{ sys_id: 'U1', active: false, mobile_phone: '+919876543210' }, { sys_id: 'GUEST', user_name: 'guest' }]
DB['sys_user_group'] = [{ sys_id: 'G1', name: 'Lost & Found - Students' }, { sys_id: 'G2', name: 'Lost & Found - Desk Staff' }]
DB['sys_user_grmember'] = []
DB[L] = [{ sys_id: 'W1', wa_phone: '919876543210', reporter: '', state: 'open' }, { sys_id: 'W2', wa_phone: '919876543210', reporter: 'GUEST', state: 'matched' },
  { sys_id: 'W3', wa_phone: '911111111111', reporter: '', state: 'open' }, { sys_id: 'W4', wa_phone: '919876543210', reporter: '', state: 'returned' }]
const regRow = { ...reg }
onRegistrationDecision(GlideRecord.wrap(R, regRow), null as any)
ok(DB['sys_user'][0].active === true, 'approval activates the account')
ok(DB['sys_user_grmember'].length === 1 && DB['sys_user_grmember'][0].group === 'G1', 'student added to Students group')
ok(DB[L][0].reporter === 'U1' && DB[L][1].reporter === 'U1' && DB[L][2].reporter === '' && DB[L][3].reporter === '', 'WhatsApp reports from this number linked (open/matched only)')
ok(regRow.linked_reports === '2' && EVENTS.length === 1 && EVENTS[0].p1 === 'a@college.edu', 'linked count saved; decision event carries applicant email')
onRegistrationDecision(GlideRecord.wrap(R, regRow), null as any); ok(DB['sys_user_grmember'].length === 1, 'group membership not duplicated')
onRegistrationDecision(GlideRecord.wrap(R, { ...reg, state: 'rejected' }), null as any); ok(DB['sys_user'][0].active === false, 'rejection keeps account inactive'); ok(DB['sys_user'][0].email === '' && DB['sys_user'][0].mobile_phone === '', 'rejection clears placeholder contact details so the email is delivered')

// ---- retention lifecycle ----
reset(); DB[C] = []; DB[M] = []; DB[CL] = []
;[c, p] = pair({ sys_id: 'F9', state: 'disposal_review', category: 'id_card' }, { state: 'stored' }, F); guardFoundLifecycle(c, p)
ok(!c.aborted && c.cur.disposal_method === 'institution' && !!c.cur.disposal_flagged_on, 'flag: method suggested by category, date stamped')
DB[C] = [{ found_item: 'F8', verification_state: 'submitted' }]
;[c, p] = pair({ sys_id: 'F8', state: 'disposal_review' }, { state: 'stored' }, F); guardFoundLifecycle(c, p); ok(c.aborted, 'item with active claim cannot be flagged')
;[c, p] = pair({ sys_id: 'F7', state: 'disposed' }, { state: 'stored' }, F); guardFoundLifecycle(c, p); ok(c.aborted, 'cannot dispose without review')
;[c, p] = pair({ sys_id: 'F7', state: 'disposed', category: 'book' }, { state: 'disposal_review' }, F); guardFoundLifecycle(c, p); ok(!c.aborted && !!c.cur.disposed_on, 'review -> disposed stamps date')
;[c, p] = pair({ sys_id: 'F7', state: 'stored' }, { state: 'disposed' }, F); guardFoundLifecycle(c, p); ok(c.aborted, 'disposed is final')
;[c, p] = pair({ sys_id: 'F6', state: 'stored' }, { state: 'disposal_review' }, F); guardFoundLifecycle(c, p); ok(!c.aborted && !!c.cur.retention_extended_until, 'rejected disposal extends retention')
DB[M] = [{ sys_id: 'x', found_item: 'F7', status: 'suggested' }]
onFoundLifecycleChange(GlideRecord.wrap(F, { sys_id: 'F7', state: 'disposed' }), GlideRecord.wrap(F, { state: 'disposal_review' }))
ok(DB[CL].length === 1 && DB[CL][0].event === 'disposed' && DB[M][0].status === 'superseded', 'disposal logged in custody; suggestions closed')
ok(suggestDisposalMethod('phone') === 'police' && suggestDisposalMethod('book') === 'donate', 'valuables to police, books donated')
EVENTS.length = 0
onFoundLifecycleChange(GlideRecord.wrap(F, { sys_id: 'F9', state: 'disposal_review', disposal_method: 'institution' }), GlideRecord.wrap(F, { state: 'stored' }))
ok(EVENTS.length === 1 && EVENTS[0].n === 'x_2334487_lost_and.item.disposal_review' && EVENTS[0].p1 === 'institution', 'disposal review fires its event with the suggested method')

// ---- physical verification at collection ----
reset(); ROLES.push('x_2334487_lost_and.staff')
DB[L] = [{ sys_id: 'L1', reporter: 'U1', state: 'matched' }]; DB[F] = [{ sys_id: 'F1', state: 'handover_pending' }]; DB[C] = []
const approvedClaim = { sys_id: 'c5', number: 'CLM5', verification_state: 'approved', found_item: 'F1', lost_item: 'L1', claimant: 'U1', approver: 'U2' }
let done = GlideRecord.wrap(C, { ...approvedClaim, verification_state: 'completed' })
validateClaimBeforeSave(done, GlideRecord.wrap(C, { ...approvedClaim }))
ok(done.aborted && LOG.some(l => l.includes('photo ID')), 'completing without the collection check is blocked')
done = GlideRecord.wrap(C, { ...approvedClaim, verification_state: 'completed', id_checked: 'true', item_confirmed: 'true' })
validateClaimBeforeSave(done, GlideRecord.wrap(C, { ...approvedClaim }))
ok(done.aborted, 'completing without recording the ID shown is blocked')
done = GlideRecord.wrap(C, { ...approvedClaim, verification_state: 'completed', id_checked: 'true', id_type: 'college_id', item_confirmed: 'true' })
validateClaimBeforeSave(done, GlideRecord.wrap(C, { ...approvedClaim }))
ok(!done.aborted, 'completing with ID checked, ID type and item confirmed is allowed')
DB[CL] = []
onClaimStateChange(done, GlideRecord.wrap(C, { ...approvedClaim }))
ok(DB[CL].some(e => e.event === 'returned' && e.notes.includes('Photo ID checked (COLLEGE_ID)')), 'custody log records the collection check')

// ---- Claim a found item (catalog) ----
reset(); DB[M] = [{ sys_id: 'm1', lost_item: 'L1', found_item: 'F7', status: 'rejected' }, { sys_id: 'm2', lost_item: 'L1', found_item: 'F1', status: 'accepted' }]
let claimRec = GlideRecord.wrap(C, { lost_item: 'L1', proof_of_ownership: 'blue sticker on the back' }); prepareClaim(null, claimRec)
ok(claimRec.cur.found_item === 'F1' && claimRec.cur.claimant === 'ME' && claimRec.cur.verification_state === 'submitted', 'catalog claim takes the found item from the accepted match')
claimRec = GlideRecord.wrap(C, { lost_item: 'L9' }); prepareClaim(null, claimRec)
ok(!claimRec.cur.found_item, 'no accepted match: no found item set, validation then refuses it')
LOG.length = 0; confirmClaim(null, GlideRecord.wrap(C, { number: 'CLM0000042' }))
ok(LOG.some(l => l.startsWith('INFO_MSG Claim CLM0000042 has been sent') && l.includes('photo ID')), 'claim confirmation names the claim and asks for photo ID')
LOG.length = 0; confirmLostReport(null, GlideRecord.wrap('x_2334487_lost_and_lost_item', { number: 'LOST0000042' }))
ok(LOG.some(l => l.startsWith('INFO_MSG Lost report LOST0000042 has been sent')), 'lost report confirmation names the report')
LOG.length = 0; confirmFoundHandIn(null, GlideRecord.wrap('x_2334487_lost_and_found_item', { number: 'FOUND0000042', state: 'pending_dropoff' }))
ok(LOG.some(l => l.includes('FOUND0000042') && l.includes('bring it to the Lost & Found desk')), 'student hand-in confirmation asks them to bring the item')
LOG.length = 0; confirmFoundHandIn(null, GlideRecord.wrap('x_2334487_lost_and_found_item', { number: 'FOUND0000043', state: 'stored' }))
ok(LOG.some(l => l.includes('FOUND0000043 is logged and stored')), 'desk hand-in confirmation says stored')
const ClaimQualifier = new Function('Class', 'GlideRecord', 'gs',
  readFileSync(new URL('../src/server/script-includes/ClaimQualifier.server.js', import.meta.url), 'utf8') + '\nreturn ClaimQualifier;'
)({ create: () => function (this: any) { this.initialize && this.initialize() } }, GlideRecord, gs)
const claimableReportsQuery = () => new ClaimQualifier().claimableReports()
reset()
DB['x_2334487_lost_and_lost_item'] = [{ sys_id: 'A', reporter: 'ME', state: 'matched' }, { sys_id: 'B', reporter: 'ME', state: 'matched' },
  { sys_id: 'D', reporter: 'ME', state: 'matched' }, { sys_id: 'E', reporter: 'ME', state: 'open' }, { sys_id: 'F', reporter: 'OTHER', state: 'matched' }]
DB[C] = [{ sys_id: 'c1', lost_item: 'B', verification_state: 'submitted' }, { sys_id: 'c2', lost_item: 'D', verification_state: 'rejected' }]
ok(claimableReportsQuery() === 'sys_idINA,D', 'claim form lists my matched reports without a waiting claim (rejected claim does not block)')
DB[C].push({ sys_id: 'c3', lost_item: 'A', verification_state: 'approved' }, { sys_id: 'c4', lost_item: 'D', verification_state: 'submitted' })
ok(claimableReportsQuery() === 'sys_idINnone', 'nothing claimable gives an empty list, not every record')
{
  const fmt = (ms: number) => new Date(ms).toISOString().slice(0, 19).replace('T', ' ')
  const past = GlideRecord.wrap(L, { number: 'LOST1', last_seen_date: fmt(Date.now() - 3 * 36e5) })
  LOG.length = 0; FLAGS.interactive = true; guardLostItemDate(past, null as any)
  ok(!past.aborted && !LOG.length, 'past last-seen time is accepted unchanged')
  const skew = GlideRecord.wrap(L, { number: 'LOST2', last_seen_date: fmt(Date.now() + 5 * 6e4) })
  guardLostItemDate(skew, null as any)
  ok(!skew.aborted, 'a few minutes ahead (device clock difference) is accepted')
  const future = GlideRecord.wrap(L, { number: 'LOST3', last_seen_date: fmt(Date.now() + 3 * 36e5) })
  guardLostItemDate(future, null as any)
  ok(future.aborted && LOG.some(l => l.includes('"When did you last see it?" cannot be in the future')), 'form: future last-seen time is blocked with a message')
  const foundF = GlideRecord.wrap(F, { number: 'FOUND1', found_date: fmt(Date.now() + 864e5) })
  guardFoundItemDate(foundF, null as any)
  ok(foundF.aborted && LOG.some(l => l.includes('"When did you find it?" cannot be in the future')), 'form: future found time is blocked with a message')
  FLAGS.interactive = false; LOG.length = 0
  const email = GlideRecord.wrap(L, { number: 'LOST4', last_seen_date: fmt(Date.now() + 3 * 36e5) })
  guardLostItemDate(email, null as any)
  const fixed = Date.parse(String(email.getValue('last_seen_date')).replace(' ', 'T') + 'Z')
  ok(!email.aborted && Math.abs(fixed - Date.now()) < 6e4 && LOG.some(l => l.startsWith('WARN Future last_seen_date')), 'email/WhatsApp: future time is set to now and logged, report kept')
  const empty = GlideRecord.wrap(L, { number: 'LOST5', last_seen_date: '' })
  guardLostItemDate(empty, null as any)
  ok(!empty.aborted, 'no date given is left alone')
  FLAGS.interactive = true
}

// ---- daily pickup reminder (scheduled script) ----
reset(); EVENTS.length = 0
DB[C] = [{ sys_id: 'c1', verification_state: 'approved', reviewed_on: '2020-01-01 10:00:00' },
         { sys_id: 'c2', verification_state: 'approved', reviewed_on: new Date().toISOString().slice(0, 10) + ' 10:00:00' },
         { sys_id: 'c3', verification_state: 'completed', reviewed_on: '2020-01-01 10:00:00' }]
ok(sendPickupReminders() === 1 && EVENTS.filter(e => e.n === 'x_2334487_lost_and.claim.pickup_reminder').length === 1, 'pickup reminder only for claims approved over 3 days ago and not collected')

// ---- events behind the emails ----
reset(); DB[F] = [{ sys_id: 'F1', state: 'matched' }]; DB[CL] = []
onClaimStateChange(GlideRecord.wrap(C, { sys_id: 'c1', number: 'CLM1', verification_state: 'approved', found_item: 'F1', lost_item: 'L1', claimant: 'U1', approver: 'U2' }), GlideRecord.wrap(C, { verification_state: 'submitted' }))
ok(DB[F][0].state === 'handover_pending' && DB[CL][0].event === 'released', 'approval: item to handover pending, custody released')
ok(EVENTS.length === 1 && EVENTS[0].n === 'x_2334487_lost_and.claim.approved' && EVENTS[0].p1 === 'U1', 'approval fires claim.approved with the claimant')
EVENTS.length = 0
onClaimStateChange(GlideRecord.wrap(C, { sys_id: 'c1', number: 'CLM1', verification_state: 'rejected', found_item: 'F1' }), GlideRecord.wrap(C, { verification_state: 'submitted' }))
ok(EVENTS.length === 0, 'rejection fires no approval event')
reset(); DB[L] = []
onMatchBecameHigh(GlideRecord.wrap(M, { sys_id: 'm9', lost_item: 'L404', band: 'high', status: 'suggested', confidence_score: 82 }), null as any)
ok(EVENTS.length === 1 && EVENTS[0].n === 'x_2334487_lost_and.match.high' && EVENTS[0].p1 === '82', 'high match fires match.high with the score')

// ---- lost report by email ----
reset(); DB[L] = []
const mailLog: string[] = []; const logger = { log: (m: string) => mailLog.push(m) }
const newLost = () => { const g = new GlideRecord(L); g.initialize(); return g }
createLostReportFromEmail(newLost(), null, { subject: 'Lost: Black Samsung Galaxy S23', body_text: 'Cracked corner, my college ID card was in the back cover.', from_sys_id: 'U7' }, logger, null)
ok(DB[L].length === 1 && DB[L][0].item_title === 'Black Samsung Galaxy S23' && DB[L][0].category === 'phone' && DB[L][0].reporter === 'U7' && DB[L][0].state === 'open', 'email: title from subject, category from subject first, sender is reporter')
createLostReportFromEmail(newLost(), null, { subject: 'LOST:   ', body_text: 'x', from_sys_id: 'U7' }, logger, null)
createLostReportFromEmail(newLost(), null, { subject: 'Lost: blue umbrella', body_text: '', from_sys_id: '' }, logger, null)
ok(DB[L].length === 1, 'email: empty item name or unknown sender creates nothing')

// ---- desk routing ----
reset(); DB['sys_user_group'] = [{ sys_id: 'G2', name: 'Lost & Found - Desk Staff' }]
let routed = GlideRecord.wrap(F, { sys_id: 'F20' }); routeToDeskGroup(routed, null)
ok(routed.cur.assignment_group === 'G2', 'new found item routed to Desk Staff')
routed = GlideRecord.wrap(C, { sys_id: 'c20', assignment_group: 'G9' }); routeToDeskGroup(routed, null)
ok(routed.cur.assignment_group === 'G9', 'a group chosen on the form is kept')

console.log(`\n${pass} passed, ${fail} failed`)
if (fail) process.exitCode = 1
