/**
 * ONE-OFF CLEANUP (LF-03). Run manually in Scripts - Background, in scope x_2334487_lost_and.
 * NOT deployed with the app. Run with DRY_RUN = true first and read the log output.
 *
 * Moves the WhatsApp sender name/phone that older webhook versions embedded in the description
 * ("Received via WhatsApp from <name> (<phone>)\nFull Message:\n...") into wa_sender_name / wa_phone,
 * and leaves only the message text in description.
 */
(function () {
    var DRY_RUN = true;
    var tables = ['x_2334487_lost_and_found_item', 'x_2334487_lost_and_lost_item'];
    var headerRe = /^(?:Received|Reported) via WhatsApp from (.+?) \((\+?[0-9]{7,15})\)\s*\n(?:Full Message:[ \t]*\n)?/i;
    var changed = 0;

    for (var t = 0; t < tables.length; t++) {
        var gr = new GlideRecord(tables[t]);
        gr.addQuery('description', 'STARTSWITH', 'Re');
        gr.query();
        while (gr.next()) {
            var desc = String(gr.getValue('description') || '');
            var m = desc.match(headerRe);
            if (!m) continue;
            changed++;
            gs.info('[LF-03 cleanup] ' + tables[t] + ' ' + gr.getValue('number') + (DRY_RUN ? ' (dry run)' : ''));
            if (DRY_RUN) continue;
            if (!gr.getValue('wa_sender_name')) gr.setValue('wa_sender_name', m[1].substring(0, 100));
            if (!gr.getValue('wa_phone')) gr.setValue('wa_phone', m[2].replace(/[^0-9]/g, ''));
            gr.setValue('description', desc.replace(headerRe, ''));
            gr.setWorkflow(false); // do not re-trigger scoring / notifications
            gr.update();
        }
    }
    gs.info('[LF-03 cleanup] records ' + (DRY_RUN ? 'that would change: ' : 'updated: ') + changed);
})();
