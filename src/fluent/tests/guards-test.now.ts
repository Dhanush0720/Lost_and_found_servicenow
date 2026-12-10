import '@servicenow/sdk/global'
import { Test } from '@servicenow/sdk/core'

// The business rules that keep the records trustworthy. ATF rolls every record back when the test ends.
// (Disposal review itself is not moved here: it starts the Disposal Approval flow, which runs after the
// test and would outlive the rollback.)
export const testGuards = Test(
    {
        $id: Now.ID['atf_guards'],
        name: 'Lost & Found: data guards and custody trail',
        description:
            'Checks the guards: a future last-seen date is never saved, a desk intake writes Received and Stored custody entries, custody entries cannot be edited, a match cannot be created as Accepted, a claim needs at least 20 characters of proof, and a stored item cannot skip disposal review.',
        active: true,
        failOnServerError: true,
    },
    (atf) => {
        atf.server.runServerSideScript({
            $id: Now.ID['atf_guards_script'],
            script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var results = [], allOk = true;
    function check(ok, name) { results.push((ok ? 'PASS ' : 'FAIL ') + name); if (!ok) allOk = false; }

    // 1. A future "last seen" date is never saved: an interactive save is refused, an automatic channel
    //    (email, WhatsApp) gets the time set to now
    var future = new GlideDateTime(); future.addDaysUTC(3);
    var fut = new GlideRecord('x_2334487_lost_and_lost_item');
    fut.initialize();
    fut.setValue('item_title', 'Future date check (ATF guards)');
    fut.setValue('category', 'other');
    fut.setValue('last_seen_date', future);
    var futId = fut.insert();
    var futOk = !futId;
    if (futId) { fut.get(futId); futOk = new GlideDateTime(fut.getValue('last_seen_date')).getNumericValue() <= new GlideDateTime().getNumericValue() + 600000; }
    check(futOk, 'future last-seen date never saved' + (futId ? ' (set to now)' : ' (save refused)'));

    var lost = new GlideRecord('x_2334487_lost_and_lost_item');
    lost.initialize();
    lost.setValue('item_title', 'Red umbrella (ATF guards)');
    lost.setValue('category', 'other');
    lost.setValue('colour', 'Red');
    lost.setValue('description', 'red folding umbrella with a black handle');
    var lostId = lost.insert();
    check(!!lostId, 'lost report saved');

    // 2. Desk intake writes Received and Stored custody entries
    var found = new GlideRecord('x_2334487_lost_and_found_item');
    found.initialize();
    found.setValue('item_title', 'Red umbrella (ATF guards)');
    found.setValue('category', 'other');
    found.setValue('colour', 'Red');
    found.setValue('description', 'red umbrella, folding, black handle');
    found.setValue('state', 'stored');
    found.setValue('storage_location', 'ATF shelf');
    var foundId = found.insert();
    var log = new GlideRecord('x_2334487_lost_and_custody_log');
    log.addQuery('found_item', foundId);
    log.addQuery('event', 'IN', 'received,stored');
    log.query();
    check(log.getRowCount() === 2, 'Received and Stored custody entries written');

    // 3. Custody entries are create-only
    log.query(); log.next();
    var logId = log.getUniqueValue(), notes = String(log.getValue('notes'));
    log.setValue('notes', 'edited by ATF');
    log.update();
    var again = new GlideRecord('x_2334487_lost_and_custody_log'); again.get(logId);
    check(String(again.getValue('notes')) === notes, 'custody entry cannot be edited');

    // 4. A match cannot start as Accepted
    var m = new GlideRecord('x_2334487_lost_and_match');
    m.initialize();
    m.setValue('lost_item', lostId);
    m.setValue('found_item', foundId);
    m.setValue('status', 'accepted');
    check(!m.insert(), 'match cannot be created as Accepted');

    // 5. A claim needs at least 20 characters of proof
    var c = new GlideRecord('x_2334487_lost_and_claim');
    c.initialize();
    c.setValue('lost_item', lostId);
    c.setValue('found_item', foundId);
    c.setValue('proof_of_ownership', 'its mine');
    check(!c.insert(), 'claim with short proof refused');

    // 6. A stored item cannot be disposed without disposal review
    found.get(foundId);
    found.setValue('state', 'disposed');
    found.update();
    found.get(foundId);
    check(String(found.getValue('state')) === 'stored', 'disposal without review refused');

    stepResult.setOutputMessage(results.join('\\n'));
    return allOk;
})(outputs, steps, params, stepResult, assertEqual);`,
        })
    }
)
