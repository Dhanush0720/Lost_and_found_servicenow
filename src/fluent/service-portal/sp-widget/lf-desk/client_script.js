api.controller = function($window) {
    var c = this;
    c.lookupQuery = '';
    c.busy = false;
    c.methods = [
        { v: 'donate', l: 'Donate' }, { v: 'recycle', l: 'Recycle' }, { v: 'institution', l: 'College admin office' },
        { v: 'police', l: 'Hand to police' }, { v: 'destroy', l: 'Secure destruction' }
    ];
    function run(payload) {
        c.busy = true;
        return c.server.get(payload).then(function(r) {
            c.busy = false;
            c.data = r.data;
        }, function() { c.busy = false; });
    }
    c.approveReg = function(r) {
        if ($window.confirm('Approve ' + r.name + ' (' + r.college_id + ') as ' + r.type_label + '? Check their college ID first.')) {
            run({ action: 'approve_registration', sys_id: r.sys_id });
        }
    };
    c.rejectReg = function(r) {
        var reason = $window.prompt('Reason for rejecting ' + r.name + ' (sent to the applicant):', 'College ID could not be verified');
        if (reason !== null) run({ action: 'reject_registration', sys_id: r.sys_id, reason: reason });
    };
    c.lookup = function() {
        if (c.lookupQuery) run({ action: 'lookup', query: c.lookupQuery });
    };
    c.confirmDropoff = function(item) {
        var storage = $window.prompt('Storage location for ' + item.number + ' (shelf / bin):', item.storage || 'Lost and Found Office');
        if (storage !== null) run({ action: 'confirm_dropoff', sys_id: item.sys_id, storage: storage });
    };
    c.setMethod = function(item) {
        run({ action: 'set_disposal_method', sys_id: item.sys_id, method: item.method });
    };
    c.decideDisposal = function(item, approve) {
        if (approve) {
            if ($window.confirm('Approve disposal of ' + item.number + ' (' + item.title + ') by: ' + item.method_label + '? This cannot be undone.')) {
                run({ action: 'approve_disposal', sys_id: item.approval_id });
            }
        } else {
            var why = $window.prompt('Keep ' + item.number + ' in storage. Reason (optional):', 'Owner may still collect');
            if (why !== null) run({ action: 'reject_disposal', sys_id: item.approval_id, comment: why });
        }
    };
    c.pct = function(p) { return p.pct === null ? '—' : p.pct + '%'; };
};
