api.controller = function($scope) {
    var c = this;
    c.form = { user_type: 'student', consent: false };
    c.busy = false;
    c.pwOk = function() {
        var p = c.form.password || '';
        return p.length >= 8 && /[A-Za-z]/.test(p) && /[0-9]/.test(p);
    };
    c.canSubmit = function() {
        var f = c.form;
        return !c.busy && f.first_name && f.last_name && f.email && f.college_id && c.pwOk() &&
            f.password === f.password_confirm && f.consent === true;
    };
    c.submit = function() {
        if (!c.canSubmit()) return;
        c.busy = true;
        var payload = angular.extend({ action: 'register' }, c.form);
        c.server.get(payload).then(function(r) {
            c.busy = false;
            c.data.message = r.data.message;
            c.data.messageType = r.data.messageType;
            c.data.done = r.data.done;
            c.data.regNumber = r.data.regNumber;
            c.data.userName = r.data.userName;
            c.form.password = c.form.password_confirm = '';
        }, function() {
            c.busy = false;
            c.data.message = 'Something went wrong. Please try again.';
            c.data.messageType = 'error';
        });
    };
};
