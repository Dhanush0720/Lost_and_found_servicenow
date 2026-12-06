(function() {
    var T = 'x_2334487_lost_and_';
    var isAdmin = gs.hasRole('admin') || gs.hasRole('x_2334487_lost_and.admin') || gs.hasRole('x_2334487_lost_and.lost_found_admin');
    var isStaff = isAdmin || gs.hasRole('x_2334487_lost_and.staff');
    var isSecurity = gs.hasRole('x_2334487_lost_and.security');
    var isAuditor = gs.hasRole('x_2334487_lost_and.auditor');
    data.can = {
        desk: isStaff || isSecurity,
        reviewRegistrations: isStaff,
        approveStaff: isAdmin,
        view: isStaff || isSecurity || isAuditor
    };
    if (!data.can.view) { data.denied = true; return; }

    var targetHours = parseInt(gs.getProperty('x_2334487_lost_and.review.target_hours', '4'), 10) || 4;
    data.targetHours = targetHours;

    function errMsg(fallback) {
        var e = gs.getErrorMessages();
        return (e && e.length) ? String(e[0]) : fallback;
    }
    function hoursSince(dtValue) {
        if (!dtValue) return 0;
        return Math.floor((new GlideDateTime().getNumericValue() - new GlideDateTime(dtValue).getNumericValue()) / 3600000);
    }
    function count(table, query) {
        var ga = new GlideAggregate(table);
        if (query) ga.addEncodedQuery(query);
        ga.addAggregate('COUNT');
        ga.query();
        return ga.next() ? parseInt(ga.getAggregate('COUNT'), 10) : 0;
    }
    function itemCard(gr, kind) {
        return {
            kind: kind,
            sys_id: gr.getUniqueValue(),
            number: gr.getValue('number'),
            title: gr.getValue('item_title'),
            category: gr.getDisplayValue('category'),
            colour: gr.getValue('colour') || '',
            state: gr.getDisplayValue('state'),
            state_val: gr.getValue('state'),
            location: gr.getDisplayValue(kind === 'found' ? 'found_location' : 'last_seen_location'),
            date: gr.getDisplayValue(kind === 'found' ? 'found_date' : 'last_seen_date'),
            storage: kind === 'found' ? (gr.getValue('storage_location') || '') : ''
        };
    }

    // ---------------- actions ----------------
    if (input && input.action) {
        try {
            if ((input.action === 'approve_registration' || input.action === 'reject_registration') && data.can.reviewRegistrations) {
                var reg = new GlideRecord(T + 'registration');
                if (!reg.get(input.sys_id)) {
                    data.message = 'Registration not found.'; data.messageType = 'error';
                } else {
                    reg.setValue('state', input.action === 'approve_registration' ? 'approved' : 'rejected');
                    if (input.action === 'reject_registration') reg.setValue('rejection_reason', String(input.reason || '').substring(0, 200));
                    if (reg.update()) {
                        data.message = 'Registration ' + reg.getValue('number') + (input.action === 'approve_registration' ? ' approved; the account is active.' : ' rejected.');
                        data.messageType = 'success';
                    } else {
                        data.message = errMsg('The registration could not be updated.'); data.messageType = 'error';
                    }
                }
            }

            if (input.action === 'lookup') {
                var q = String(input.query || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
                data.lookup = null;
                if (/^\d{1,7}$/.test(q)) q = 'FOUND' + ('0000000' + q).slice(-7);
                var tables = [['found_item', 'found'], ['lost_item', 'lost']];
                for (var ti = 0; ti < tables.length && !data.lookup; ti++) {
                    var g = new GlideRecordSecure(T + tables[ti][0]);
                    if (g.get('number', q)) data.lookup = itemCard(g, tables[ti][1]);
                }
                if (!data.lookup) { data.message = 'No item with number ' + q + '.'; data.messageType = 'error'; }
            }

            if (input.action === 'confirm_dropoff' && data.can.desk) {
                var drop = new GlideRecord(T + 'found_item');
                if (drop.get(input.sys_id) && drop.getValue('state') === 'pending_dropoff') {
                    var stor = String(input.storage || '').trim().substring(0, 200);
                    if (stor) drop.setValue('storage_location', stor);
                    drop.setValue('state', 'stored');
                    drop.update();
                    data.message = 'Custody confirmed for ' + drop.getValue('number') + '.'; data.messageType = 'success';
                    data.lookup = itemCard(drop, 'found');
                } else {
                    data.message = 'This item is not awaiting drop-off.'; data.messageType = 'error';
                }
            }

            if (input.action === 'set_disposal_method' && data.can.desk) {
                var allowedMethods = ['donate', 'recycle', 'institution', 'police', 'destroy'];
                var dm = new GlideRecord(T + 'found_item');
                if (allowedMethods.indexOf(input.method) !== -1 && dm.get(input.sys_id) && dm.getValue('state') === 'disposal_review') {
                    dm.setValue('disposal_method', input.method);
                    dm.update();
                    data.message = 'Disposal method for ' + dm.getValue('number') + ' set to ' + dm.getDisplayValue('disposal_method') + '.'; data.messageType = 'success';
                }
            }

            if ((input.action === 'approve_disposal' || input.action === 'reject_disposal') && data.can.desk) {
                // Decide the caller's own pending approval for a found item; the approval flow then disposes or keeps it.
                var ap = new GlideRecord('sysapproval_approver');
                if (ap.get(input.sys_id) && ap.getValue('approver') === gs.getUserID() && ap.getValue('state') === 'requested' &&
                    ap.getValue('source_table') === T + 'found_item') {
                    ap.setValue('state', input.action === 'approve_disposal' ? 'approved' : 'rejected');
                    var note = String(input.comment || '').trim().substring(0, 200);
                    if (note) ap.comments = note;
                    if (ap.update()) {
                        data.message = input.action === 'approve_disposal' ? 'Disposal approved. The item will be marked as disposed.' : 'Disposal rejected. Retention is extended and the item stays stored.';
                        data.messageType = 'success';
                    } else {
                        data.message = errMsg('The approval could not be updated.'); data.messageType = 'error';
                    }
                } else {
                    data.message = 'This approval is no longer waiting for you.'; data.messageType = 'error';
                }
            }
        } catch (e) {
            data.message = 'The action could not be completed.'; data.messageType = 'error';
            gs.error('Desk console action failed: ' + e);
        }
    }

    // ---------------- registrations ----------------
    data.registrations = [];
    if (data.can.reviewRegistrations) {
        var r = new GlideRecord(T + 'registration');
        r.addQuery('state', 'pending');
        r.orderBy('sys_created_on');
        r.setLimit(50);
        r.query();
        while (r.next()) {
            data.registrations.push({
                sys_id: r.getUniqueValue(),
                number: r.getValue('number'),
                name: r.getValue('first_name') + ' ' + r.getValue('last_name'),
                email: r.getValue('email'),
                college_id: r.getValue('college_id'),
                department: r.getValue('department') || '',
                phone: r.getValue('phone') || '',
                type: r.getValue('user_type'),
                type_label: r.getDisplayValue('user_type'),
                created: r.getDisplayValue('sys_created_on'),
                can_decide: r.getValue('user_type') !== 'staff' || data.can.approveStaff
            });
        }
    }

    // ---------------- disposal queue ----------------
    data.disposal = [];
    var d = new GlideRecordSecure(T + 'found_item');
    d.addQuery('state', 'disposal_review');
    d.orderBy('disposal_flagged_on');
    d.setLimit(50);
    d.query();
    while (d.next()) {
        var dc = itemCard(d, 'found');
        dc.method = d.getValue('disposal_method') || '';
        dc.method_label = d.getDisplayValue('disposal_method') || '';
        dc.flagged = d.getDisplayValue('disposal_flagged_on');
        data.disposal.push(dc);
    }

    // ---------------- my pending disposal approvals ----------------
    data.approvals = [];
    if (data.can.desk) {
        var ap2 = new GlideRecord('sysapproval_approver');
        ap2.addQuery('approver', gs.getUserID());
        ap2.addQuery('state', 'requested');
        ap2.addQuery('source_table', T + 'found_item');
        ap2.orderBy('sys_created_on');
        ap2.setLimit(50);
        ap2.query();
        while (ap2.next()) {
            var fi = new GlideRecord(T + 'found_item');
            if (!fi.get(ap2.getValue('document_id'))) continue;
            var card = itemCard(fi, 'found');
            card.approval_id = ap2.getUniqueValue();
            card.method_label = fi.getDisplayValue('disposal_method') || 'not set';
            card.requested = ap2.getDisplayValue('sys_created_on');
            data.approvals.push(card);
        }
    }

    // ---------------- overdue reviews ----------------
    var cutoff = new GlideDateTime();
    cutoff.addSeconds(-targetHours * 3600);
    data.overdue = [];
    var om = new GlideRecordSecure(T + 'match');
    om.addQuery('status', 'suggested');
    om.addQuery('band', 'IN', 'high,medium');
    om.addQuery('sys_updated_on', '<', cutoff);
    om.orderBy('sys_updated_on');
    om.setLimit(20);
    om.query();
    while (om.next()) {
        data.overdue.push({ type: 'Match', ref: om.getDisplayValue('lost_item') + ' ↔ ' + om.getDisplayValue('found_item'),
            detail: om.getDisplayValue('band') + ' · ' + om.getValue('confidence_score'), hours: hoursSince(om.getValue('sys_updated_on')) });
    }
    var oc = new GlideRecordSecure(T + 'claim');
    oc.addQuery('verification_state', 'submitted');
    oc.addQuery('sys_created_on', '<', cutoff);
    oc.orderBy('sys_created_on');
    oc.setLimit(20);
    oc.query();
    while (oc.next()) {
        data.overdue.push({ type: 'Claim', ref: oc.getValue('number'), detail: 'for ' + oc.getDisplayValue('found_item'), hours: hoursSince(oc.getValue('sys_created_on')) });
    }

    // ---------------- KPIs (LF-32 definitions) ----------------
    var lostTotal = count(T + 'lost_item', 'state!=withdrawn');
    var lostReturned = count(T + 'lost_item', 'state=returned');
    var foundTotal = count(T + 'found_item', 'state!=pending_dropoff');
    var foundReturned = count(T + 'found_item', 'state=returned');

    // average hours from lost report to its first suggestion (earliest match per lost report)
    var firstByLost = {};
    var fm = new GlideRecord(T + 'match');
    fm.orderBy('sys_created_on');
    fm.setLimit(1000);
    fm.query();
    var fsSum = 0, fsN = 0;
    while (fm.next()) {
        var lid = fm.getValue('lost_item');
        if (firstByLost[lid]) continue;
        firstByLost[lid] = true;
        var lostCreated = fm.lost_item.sys_created_on.toString();
        if (!lostCreated) continue;
        fsSum += Math.max(0, new GlideDateTime(fm.getValue('sys_created_on')).getNumericValue() - new GlideDateTime(lostCreated).getNumericValue());
        fsN++;
    }
    // average hours from lost report to return
    var ret = new GlideRecord(T + 'lost_item');
    ret.addQuery('state', 'returned');
    ret.addNotNullQuery('returned_on');
    ret.setLimit(300);
    ret.query();
    var rtSum = 0, rtN = 0;
    while (ret.next()) {
        rtSum += Math.max(0, new GlideDateTime(ret.getValue('returned_on')).getNumericValue() - new GlideDateTime(ret.getValue('sys_created_on')).getNumericValue());
        rtN++;
    }
    function dur(ms) {
        if (ms === null) return 'No data yet';
        var h = ms / 3600000;
        if (h < 1) return Math.max(1, Math.round(h * 60)) + ' min';
        if (h < 48) return h.toFixed(1) + ' h';
        return (h / 24).toFixed(1) + ' days';
    }
    function precision(method) {
        var acc = count(T + 'match', 'status=accepted^scoring_method=' + method);
        var rej = count(T + 'match', 'status=rejected^scoring_method=' + method);
        return { accepted: acc, rejected: rej, pct: (acc + rej) ? Math.round(acc * 100 / (acc + rej)) : null };
    }
    data.kpi = {
        recoveryRate: lostTotal ? Math.round(lostReturned * 100 / lostTotal) : 0,
        lostReturned: lostReturned, lostTotal: lostTotal,
        foundReturnRate: foundTotal ? Math.round(foundReturned * 100 / foundTotal) : 0,
        timeToSuggestion: dur(fsN ? fsSum / fsN : null),
        timeToReturn: dur(rtN ? rtSum / rtN : null),
        precisionRules: precision('rules'),
        precisionAi: precision('rules_ai'),
        aiCoverage: (function() {
            var all = count(T + 'match', 'status!=superseded');
            return all ? Math.round(count(T + 'match', 'status!=superseded^scoring_method=rules_ai') * 100 / all) : 0;
        })(),
        awaitingDropoff: count(T + 'found_item', 'state=pending_dropoff'),
        inDisposalReview: data.disposal.length,
        disposed90: count(T + 'found_item', 'state=disposed^disposed_on>=javascript:gs.daysAgoStart(90)'),
        pendingRegistrations: data.registrations.length,
        overdue: data.overdue.length,
        whatsappUnlinked: count(T + 'lost_item', 'wa_phoneISNOTEMPTY^reporterISEMPTY^stateINopen,matched')
    };
})();
