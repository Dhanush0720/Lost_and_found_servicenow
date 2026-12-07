/**
 * ONE-OFF BACKFILL. Run manually in Scripts - Background, in scope x_2334487_lost_and.
 * NOT deployed with the app. Run with DRY_RUN = true first and read the log output.
 *
 * New found items and claims get Assignment group = Lost & Found - Desk Staff on insert.
 * This fills the same group on open records created before that rule existed. Nothing else changes.
 */
(function () {
    var DRY_RUN = true;
    var group = new GlideRecord('sys_user_group');
    if (!group.get('name', 'Lost & Found - Desk Staff')) {
        gs.error('[desk backfill] group Lost & Found - Desk Staff not found');
        return;
    }
    var targets = [
        { table: 'x_2334487_lost_and_found_item', open: 'stateINpending_dropoff,stored,matched,handover_pending,disposal_review' },
        { table: 'x_2334487_lost_and_claim', open: 'verification_stateINsubmitted,approved' },
    ];
    for (var t = 0; t < targets.length; t++) {
        var gr = new GlideRecord(targets[t].table);
        gr.addEncodedQuery(targets[t].open + '^assignment_groupISEMPTY');
        gr.query();
        var count = 0;
        while (gr.next()) {
            count++;
            if (DRY_RUN) continue;
            gr.setValue('assignment_group', group.getUniqueValue());
            gr.setWorkflow(false); // do not re-trigger scoring or notifications
            gr.update();
        }
        gs.info('[desk backfill] ' + targets[t].table + ': ' + count + ' record(s)' + (DRY_RUN ? ' would be updated (dry run)' : ' updated'));
    }
})();
