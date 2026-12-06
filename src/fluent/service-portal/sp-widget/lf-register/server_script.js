(function() {
    var P = 'x_2334487_lost_and.registration.';
    data.isLoggedIn = gs.isLoggedIn();
    data.allowedDomains = String(gs.getProperty(P + 'allowed_domains', '') || '').trim();
    data.privacyNotice = gs.getProperty(P + 'privacy_notice',
        'We use your name, email, college ID and phone number only to run the Lost & Found service: to verify ownership, ' +
        'send you updates by email and WhatsApp, and link WhatsApp reports to your account. Desk staff can see these details. ' +
        'Records are kept for the retention period set by the college and then archived.');
    data.done = false;
    if (!input || input.action !== 'register') return;
    if (data.isLoggedIn) {
        data.message = 'You are already signed in, so you do not need to register.';
        data.messageType = 'error';
        return;
    }
    try {
        register();
    } catch (e) {
        data.done = false;
        data.message = 'We could not complete your registration. Please try again or visit the Lost & Found desk.';
        data.messageType = 'error';
        try { gs.error('Lost & Found registration failed: ' + (e && e.message ? e.message : e)); } catch (ignore) {}
    }

    function register() {

    function fail(msg) {
        data.message = msg;
        data.messageType = 'error';
    }
    function clean(v, max) {
        return String(v || '').replace(/[\u0000-\u001f<>]/g, '').trim().substring(0, max);
    }

    var first = clean(input.first_name, 40);
    var last = clean(input.last_name, 40);
    var email = clean(input.email, 100).toLowerCase();
    var collegeId = clean(input.college_id, 30).toUpperCase();
    var dept = clean(input.department, 80);
    var type = input.user_type === 'staff' ? 'staff' : 'student';
    var pwd = String(input.password || '');
    var pwd2 = String(input.password_confirm || '');
    var digits = String(input.phone || '').replace(/[^0-9]/g, '');
    var cc = String(gs.getProperty(P + 'default_country_code', '91') || '91').replace(/[^0-9]/g, '');

    var nameRe = /^[A-Za-z][A-Za-z .'-]*$/;
    var emailRe = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/;

    if (input.website) { data.done = true; return; } // honeypot: silently ignore bots
    if (!first || !last || !nameRe.test(first) || !nameRe.test(last)) return fail('Please enter your first and last name (letters only).');
    if (!emailRe.test(email)) return fail('Please enter a valid email address.');
    if (data.allowedDomains) {
        var domain = email.split('@')[1];
        var allowed = data.allowedDomains.toLowerCase().split(',').map(function(d) { return d.trim(); });
        if (allowed.indexOf(domain) === -1) return fail('Please use your college email address (' + data.allowedDomains + ').');
    }
    if (!/^[A-Z0-9/-]{3,30}$/.test(collegeId)) return fail('Please enter your college roll number or employee ID.');
    if (digits.length === 10) digits = cc + digits;
    if (digits && (digits.length < 11 || digits.length > 15)) return fail('Please enter a valid mobile number, for example 98765 43210.');
    if (pwd.length < 8 || !/[A-Za-z]/.test(pwd) || !/[0-9]/.test(pwd)) return fail('Password must be at least 8 characters and include a letter and a number.');
    if (pwd !== pwd2) return fail('The two passwords do not match.');
    if (pwd.toLowerCase().indexOf(email.split('@')[0]) !== -1) return fail('Password must not contain your email name.');
    if (input.consent !== true) return fail('Please accept the privacy notice to register.');

    // Flood protection: cap new requests per hour across the portal
    var maxPerHour = parseInt(gs.getProperty(P + 'max_per_hour', '30'), 10) || 30;
    var hourAgo = new GlideDateTime();
    hourAgo.addSeconds(-3600);
    var gaRecent = new GlideAggregate('x_2334487_lost_and_registration');
    gaRecent.addQuery('sys_created_on', '>', hourAgo);
    gaRecent.addAggregate('COUNT');
    gaRecent.query();
    if (gaRecent.next() && parseInt(gaRecent.getAggregate('COUNT'), 10) >= maxPerHour) {
        return fail('Registrations are busy right now. Please try again in an hour or visit the Lost & Found desk.');
    }

    // One request per email or college ID; a rejected request may re-apply and reuses its inactive account
    var reuseUserId = '';
    var prior = new GlideRecord('x_2334487_lost_and_registration');
    var pq = prior.addQuery('email', email);
    pq.addOrCondition('college_id', collegeId);
    prior.orderByDesc('sys_created_on');
    prior.query();
    while (prior.next()) {
        var pState = prior.getValue('state');
        if (pState === 'pending') return fail('A registration for this email or college ID is already waiting for desk approval.');
        if (pState === 'approved') return fail('This email or college ID already has an account. Sign in, or ask the desk to reset your password.');
        if (!reuseUserId && prior.getValue('email') === email) reuseUserId = prior.getValue('user') || '';
    }

    var user = new GlideRecord('sys_user');
    if (reuseUserId && user.get(reuseUserId) && user.getValue('active') != '1' && user.getValue('active') !== 'true') {
        // re-application after rejection: refresh details, keep inactive
    } else {
        var existing = new GlideRecord('sys_user');
        var eq = existing.addQuery('user_name', email);
        eq.addOrCondition('email', email);
        existing.setLimit(1);
        existing.query();
        if (existing.next()) return fail('This email already has an account. Sign in, or ask the desk to reset your password.');
        user = new GlideRecord('sys_user');
        user.initialize();
        user.setValue('user_name', email);
    }
    user.setValue('first_name', first);
    user.setValue('last_name', last);
    user.setValue('email', email);
    if (digits) user.setValue('mobile_phone', '+' + digits);
    user.setValue('active', false); // activated only when the desk approves
    user.setValue('password_needs_reset', false);
    user.user_password.setDisplayValue(pwd); // field-level setter hashes it; never stored in the request
    var userId = user.isNewRecord() ? user.insert() : (user.update() ? user.getUniqueValue() : '');
    pwd = pwd2 = input.password = input.password_confirm = '';
    if (!userId) return fail('We could not create your account. Please visit the Lost & Found desk.');

    var reg = new GlideRecord('x_2334487_lost_and_registration');
    reg.initialize();
    reg.setValue('first_name', first);
    reg.setValue('last_name', last);
    reg.setValue('email', email);
    reg.setValue('phone', digits ? '+' + digits : '');
    reg.setValue('college_id', collegeId);
    reg.setValue('department', dept);
    reg.setValue('user_type', type);
    reg.setValue('state', 'pending');
    reg.setValue('user', userId);
    reg.setValue('consent_given', true);
    reg.setValue('consent_on', new GlideDateTime());
    if (!reg.insert()) return fail('We could not save your registration. Please try again.');

    data.done = true;
    data.regNumber = reg.getValue('number');
    data.userName = email;
    data.message = 'Registration ' + data.regNumber + ' received. The Lost & Found desk will verify your college ID; you will get an email when your account is active.';
    data.messageType = 'success';
    }
})();
