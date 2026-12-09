api.controller = function ($scope, spUtil, $window, $interval) {
    var c = this;

    var rp = (c.data && c.data.roleProfile) || { primaryRole: 'student', isStudent: true, canLogFound: true };

    c.setDefaultTab = function () {
        if (rp.isStudent) return 'home';
        if (rp.canViewDashboard) return 'dashboard';
        if (rp.canManageMatches) return 'matches';
        return 'found';
    };

    c.activeTab = c.setDefaultTab();
    c.prevTab = c.activeTab;
    c.searchQuery = '';
    c.custodyQuery = '';
    c.selectedCategory = 'all';
    c.selectedSource = 'all';
    c.matchStatusFilter = 'suggested';
    c.claimStatusFilter = 'all';
    c.selectedMatch = null;
    c.isSubmitting = false;
    c.isRefreshing = false;

    c.updateRefreshTimestamp = function () {
        var now = new Date();
        var hh = ('0' + now.getHours()).slice(-2);
        var mm = ('0' + now.getMinutes()).slice(-2);
        c.lastRefreshedText = 'Updated ' + hh + ':' + mm;
    };
    c.updateRefreshTimestamp();

    c.refreshPortal = function (silent) {
        if (c.isSubmitting || c.isRefreshing) return;
        if (!silent) c.isRefreshing = true;
        c.server.update().then(function () {
            c.isRefreshing = false;
            c.syncSelectedMatch();
            c.updateRefreshTimestamp();
        }, function () {
            c.isRefreshing = false;
        });
    };

    var autoRefreshTimer = $interval(function () {
        if (document && document.hidden) return;
        if (c.claimModalOpen || c.isSubmitting) return;
        if (c.activeTab === 'report' || c.activeTab === 'quick_handin') return;
        c.refreshPortal(true);
    }, 30000);

    $scope.$on('$destroy', function () {
        if (autoRefreshTimer) {
            $interval.cancel(autoRefreshTimer);
        }
    });

    c.categories = [
        { id: 'id_card', label: 'ID Card', icon: 'card' },
        { id: 'keys', label: 'Keys', icon: 'key' },
        { id: 'wallet', label: 'Wallet', icon: 'wallet' },
        { id: 'phone', label: 'Phone', icon: 'phone' },
        { id: 'laptop', label: 'Laptop', icon: 'laptop' },
        { id: 'bag', label: 'Bag', icon: 'bag' },
        { id: 'other', label: 'Other', icon: 'box' }
    ];

    c.handinCategories = [
        { id: 'id_card', label: 'ID Card', icon: 'card' },
        { id: 'keys', label: 'Keys', icon: 'key' },
        { id: 'wallet', label: 'Wallet', icon: 'wallet' },
        { id: 'phone', label: 'Phone', icon: 'phone' },
        { id: 'laptop', label: 'Laptop', icon: 'laptop' },
        { id: 'other', label: 'Other', icon: 'box' }
    ];

    c.desks = [
        { name: 'Library Helpdesk', location_name: 'Library' },
        { name: 'Main Gate Security', location_name: 'Main Gate' },
        { name: 'Block B Canteen', location_name: 'Block B Canteen' },
        { name: 'Admin Reception', location_name: 'Admin Block' },
        { name: 'Hostel Warden Office', location_name: 'Hostel' }
    ];

    c.quickItem = {
        category: '',
        category_title: '',
        drop_desk: '',
        location_name: '',
        note: '',
        photo_preview: '',
        photo_data: ''
    };

    c.reportMode = 'lost';
    c.newReport = {
        item_title: '',
        category: 'laptop',
        brand: '',
        colour: '',
        description: '',
        location: '',
        date: '',
        storage_location: 'Library Helpdesk',
        photo_preview: '',
        photo_data: ''
    };

    c.claimModalOpen = false;
    c.claimData = {
        lost_item_id: '',
        found_item_id: '',
        found_item_title: '',
        proof_of_ownership: '',
        desk_override: false,
        override_reason: ''
    };

    c.canAccess = function (tab) {
        if (tab === 'dashboard') return !!rp.canViewDashboard;
        if (tab === 'matches') return !!(rp.canManageMatches || rp.canViewMatches);
        if (tab === 'my_matches') return !!rp.isStudent;
        if (tab === 'found') return !rp.isStudent;
        if (tab === 'custody_logs') return !!rp.canViewCustodyLogs;
        if (tab === 'locations') return !rp.isStudent;
        if (tab === 'quick_handin' || tab === 'report') return !rp.isAuditor;
        return true;
    };

    c.getFilteredMatches = function () {
        var list = (c.data && c.data.matches) || [];
        if (c.matchStatusFilter === 'all') return list;
        return list.filter(function (m) {
            return m.status === c.matchStatusFilter;
        });
    };

    c.syncSelectedMatch = function () {
        var list = c.getFilteredMatches();
        if (c.matchStatusFilter === 'suggested' && list.length === 0 && c.data && c.data.matches && c.data.matches.length > 0) {
            c.matchStatusFilter = 'all';
            list = c.data.matches;
        }
        if (list.length === 0) {
            c.selectedMatch = null;
            return;
        }
        if (c.selectedMatch) {
            for (var i = 0; i < list.length; i++) {
                if (list[i].sys_id === c.selectedMatch.sys_id) {
                    c.selectedMatch = list[i];
                    return;
                }
            }
        }
        c.selectedMatch = list[0];
    };

    c.syncSelectedMatch();

    c.selectMatch = function (match) {
        c.selectedMatch = match;
    };

    c.setMatchFilter = function (filterVal) {
        c.matchStatusFilter = filterVal;
        c.syncSelectedMatch();
    };

    c.setTab = function (tab) {
        if (!c.canAccess(tab)) return;
        if (c.activeTab !== 'report' && c.activeTab !== 'quick_handin') {
            c.prevTab = c.activeTab;
        }
        c.activeTab = tab;
        if (c.data) c.data.message = null;
        if (tab === 'matches') c.syncSelectedMatch();
    };

    c.openReportMode = function (mode) {
        if (c.activeTab !== 'report' && c.activeTab !== 'quick_handin') {
            c.prevTab = c.activeTab;
        }
        c.reportMode = mode === 'found' ? 'found' : 'lost';
        c.activeTab = 'report';
        if (c.data) c.data.message = null;
    };

    c.goBack = function () {
        c.activeTab = c.prevTab && c.prevTab !== c.activeTab ? c.prevTab : c.setDefaultTab();
    };

    c.setCategory = function (cat) {
        c.selectedCategory = cat;
    };

    c.setSource = function (src) {
        c.selectedSource = src;
    };

    c.viewItemsBySource = function (src, targetTab) {
        c.selectedSource = src || 'all';
        c.setTab(targetTab || 'found');
    };

    c.getDeskHeading = function () {
        var map = {
            dashboard: 'Desk overview',
            lost: 'Lost reports',
            found: 'Found items',
            matches: 'Match suggestions',
            claims: 'Claims',
            custody_logs: 'Custody log',
            locations: 'Locations',
            quick_handin: 'Hand in a found item',
            report: c.reportMode === 'found' ? 'Log a found item' : 'Report a lost item'
        };
        return map[c.activeTab] || 'Lost and Found';
    };

    c.formatShortDate = function (dt) {
        if (!dt) return '';
        var s = String(dt).trim();
        var parts = s.split(' ')[0].split('-');
        if (parts.length === 3 && parts[0].length === 4) {
            var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
            var mIdx = parseInt(parts[1], 10) - 1;
            var dayNum = parseInt(parts[2], 10);
            if (mIdx >= 0 && mIdx < 12 && !isNaN(dayNum)) {
                return dayNum + ' ' + months[mIdx];
            }
        }
        return s.length > 16 ? s.substring(0, 16) : s;
    };

    c.triggerPhotoInput = function () {
        var el = document.getElementById('lfQuickPhotoInput');
        if (el) el.click();
    };

    c.handlePhotoUpload = function (files) {
        if (!files || !files[0]) return;
        var target = c.activeTab === 'report' ? c.newReport : c.quickItem;
        var reader = new FileReader();
        reader.onload = function (e) {
            $scope.$apply(function () {
                target.photo_preview = e.target.result;
                target.photo_data = e.target.result;
            });
        };
        reader.readAsDataURL(files[0]);
        var el = document.getElementById('lfQuickPhotoInput');
        if (el) el.value = '';
    };

    c.clearPhoto = function ($event) {
        if ($event) $event.stopPropagation();
        var target = c.activeTab === 'report' ? c.newReport : c.quickItem;
        target.photo_preview = '';
        target.photo_data = '';
    };

    c.setQuickCategory = function (cat) {
        c.quickItem.category = cat.id;
        c.quickItem.category_title = cat.label;
    };

    c.setQuickDesk = function (desk) {
        c.quickItem.drop_desk = desk.name;
        c.quickItem.location_name = desk.location_name;
    };

    c.submitQuickHandin = function () {
        if (c.isSubmitting) return;
        if (!c.quickItem.category || !c.quickItem.drop_desk) {
            if (c.data) {
                c.data.message = 'Please select an item category and a drop desk before submitting.';
                c.data.messageType = 'error';
            }
            return;
        }
        c.isSubmitting = true;
        c.server.get({
            action: 'quick_handin',
            category: c.quickItem.category,
            category_title: c.quickItem.category_title,
            drop_desk: c.quickItem.drop_desk,
            location_name: c.quickItem.location_name,
            note: c.quickItem.note,
            photo_data: c.quickItem.photo_data
        }).then(function (response) {
            c.isSubmitting = false;
            c.data = response.data;
            if (response.data && response.data.messageType === 'success') {
                c.quickItem = {
                    category: '',
                    category_title: '',
                    drop_desk: '',
                    location_name: '',
                    note: '',
                    photo_preview: '',
                    photo_data: ''
                };
                c.activeTab = rp.isStudent ? 'found' : 'found';
            }
        }, function () {
            c.isSubmitting = false;
        });
    };

    c.openWhatsApp = function (mode) {
        var phone = (c.data && c.data.deskPhoneNumber) ? String(c.data.deskPhoneNumber).replace(/\D/g, '') : '';
        if (!phone) {
            if (c.data) {
                c.data.message = 'Campus WhatsApp desk number is not configured. Ask an administrator to set x_2334487_lost_and.desk_phone_number.';
                c.data.messageType = 'error';
            }
            return;
        }
        var item = c.quickItem.category_title || c.newReport.item_title || 'Campus Item';
        var desk = c.quickItem.drop_desk || 'Main Gate Security';
        var note = c.quickItem.note ? ('\nNote: ' + c.quickItem.note) : '';
        var msg = 'Hi Campus Lost & Found Desk,\n' +
            (mode === 'lost' ? 'I lost an item on campus and want to report it:\n' : 'I found an item on campus and want to report it:\n') +
            '• Item: ' + item + '\n' +
            '• Dropped at: ' + desk + note + '\n' +
            '(Attaching photo)';
        var url = 'https://wa.me/' + phone + '?text=' + encodeURIComponent(msg);
        $window.open(url, '_blank');
    };

    c.filterItems = function (item) {
        if (c.selectedCategory !== 'all' && item.category_val !== c.selectedCategory) {
            return false;
        }
        if (c.selectedSource !== 'all' && item.source_channel && item.source_channel !== c.selectedSource) {
            return false;
        }
        if (c.searchQuery) {
            var q = c.searchQuery.toLowerCase();
            var matchTitle = (item.item_title || '').toLowerCase().indexOf(q) !== -1;
            var matchBrand = (item.brand || '').toLowerCase().indexOf(q) !== -1;
            var matchColour = (item.colour || '').toLowerCase().indexOf(q) !== -1;
            var matchDesc = (item.description || '').toLowerCase().indexOf(q) !== -1;
            var matchNum = (item.number || '').toLowerCase().indexOf(q) !== -1;
            var loc = (item.found_location || item.last_seen_location || '').toLowerCase().indexOf(q) !== -1;
            return matchTitle || matchBrand || matchColour || matchDesc || matchNum || loc;
        }
        return true;
    };

    c.filterClaims = function (claim) {
        if (c.claimStatusFilter === 'all') return true;
        return claim.verification_state_val === c.claimStatusFilter;
    };

    c.filterCustodyLogs = function (log) {
        if (!c.custodyQuery) return true;
        var q = c.custodyQuery.toLowerCase();
        return (log.found_item || '').toLowerCase().indexOf(q) !== -1 ||
            (log.event || '').toLowerCase().indexOf(q) !== -1 ||
            (log.handled_by || '').toLowerCase().indexOf(q) !== -1 ||
            (log.notes || '').toLowerCase().indexOf(q) !== -1;
    };

    c.submitReport = function () {
        if (c.isSubmitting) return;
        if (!c.newReport.item_title || !c.newReport.location || !c.newReport.date) {
            if (c.data) {
                c.data.message = 'Please enter the item title, location, and date/time.';
                c.data.messageType = 'error';
            }
            return;
        }
        c.isSubmitting = true;
        var actionType = c.reportMode === 'lost' ? 'report_lost' : 'log_found';

        c.server.get({
            action: actionType,
            item_title: c.newReport.item_title,
            category: c.newReport.category,
            brand: c.newReport.brand,
            colour: c.newReport.colour,
            description: c.newReport.description,
            last_seen_location: c.newReport.location,
            found_location: c.newReport.location,
            last_seen_date: c.newReport.date,
            found_date: c.newReport.date,
            when_epoch: c.newReport.date ? new Date(c.newReport.date).getTime() : '',
            storage_location: c.newReport.storage_location,
            photo_data: c.newReport.photo_data
        }).then(function (response) {
            c.isSubmitting = false;
            c.data = response.data;
            if (response.data && response.data.messageType === 'success') {
                c.newReport = {
                    item_title: '',
                    category: 'laptop',
                    brand: '',
                    colour: '',
                    description: '',
                    location: '',
                    date: '',
                    storage_location: 'Library Helpdesk',
                    photo_preview: '',
                    photo_data: ''
                };
                if (c.reportMode === 'lost') {
                    c.activeTab = rp.isStudent ? 'home' : 'lost';
                } else {
                    c.activeTab = 'found';
                }
            }
        }, function () {
            c.isSubmitting = false;
        });
    };

    c.openClaimModal = function (foundItem, prelinkedLostId) {
        if (!foundItem) return;
        c.claimData = {
            lost_item_id: prelinkedLostId || '',
            found_item_id: foundItem.sys_id,
            found_item_title: foundItem.item_title,
            proof_of_ownership: '',
            desk_override: !!(!prelinkedLostId && rp.canManageClaims),
            override_reason: ''
        };
        c.claimModalOpen = true;
    };

    c.filterStudentMatches = function (m) {
        if (!m) return false;
        if (c.selectedCategory !== 'all') {
            var catLbl = ((m.category || m.masked_category || '') + '').toLowerCase().replace(/\s+/g, '_');
            if (catLbl !== c.selectedCategory) return false;
        }
        if (c.searchQuery) {
            var q = c.searchQuery.toLowerCase();
            var hay = [
                m.lost_title,
                m.lost_number,
                m.found_title,
                m.found_number,
                m.masked_category,
                m.masked_colour,
                m.masked_location,
                m.category,
                m.brand,
                m.colour,
                m.description,
                m.found_location
            ].join(' ').toLowerCase();
            return hay.indexOf(q) !== -1;
        }
        return true;
    };

    c.openStudentMatchedClaim = function () {
        var rep = c.data && c.data.latestStudentReport;
        if (!rep) {
            c.setTab('lost');
            return;
        }
        if (rep.claim_state) {
            c.setTab('claims');
            return;
        }
        if (rep.match_status !== 'accepted' || !rep.match_found_id) {
            c.setTab('my_matches');
            return;
        }
        c.openClaimModal({
            sys_id: rep.match_found_id,
            item_title: rep.match_found_title || rep.item_title
        }, rep.sys_id);
    };

    c.closeClaimModal = function () {
        c.claimModalOpen = false;
    };

    c.submitClaim = function () {
        if (!c.claimData.proof_of_ownership || c.claimData.proof_of_ownership.trim().length < 20 || c.isSubmitting) return;
        c.isSubmitting = true;
        c.server.get({
            action: 'submit_claim',
            lost_item_id: c.claimData.lost_item_id,
            found_item_id: c.claimData.found_item_id,
            proof_of_ownership: c.claimData.proof_of_ownership,
            desk_override: c.claimData.desk_override,
            override_reason: c.claimData.override_reason
        }).then(function (response) {
            c.isSubmitting = false;
            c.data = response.data;
            c.claimModalOpen = false;
            if (response.data && response.data.messageType === 'success') {
                c.activeTab = 'claims';
            }
        }, function () {
            c.isSubmitting = false;
        });
    };

    c.updateMatch = function (matchId, status) {
        if (!rp.canManageMatches || c.isSubmitting) return;
        // LF-40: decisions notify people and move items, so confirm them
        var matchMsg = status === 'accepted'
            ? 'Accept this match? Both items become Matched, other suggestions for them are closed and the owner is told to claim.'
            : 'Reject this match suggestion?';
        if (!$window.confirm(matchMsg)) return;
        c.isSubmitting = true;
        c.server.get({
            action: 'update_match_status',
            match_id: matchId,
            status: status
        }).then(function (response) {
            c.isSubmitting = false;
            c.data = response.data;
            c.syncSelectedMatch();
        }, function () {
            c.isSubmitting = false;
        });
    };

    c.confirmDropoff = function (item) {
        if (!rp.canManageClaims || c.isSubmitting || !item) return;
        var storage = $window.prompt('Storage location for ' + item.number + ' (leave blank to keep "' + (item.storage_location || '') + '"):', item.storage_location || '');
        if (storage === null) return;
        c.isSubmitting = true;
        c.server.get({
            action: 'confirm_dropoff',
            found_item_id: item.sys_id,
            storage_location: storage
        }).then(function (response) {
            c.isSubmitting = false;
            c.data = response.data;
        }, function () {
            c.isSubmitting = false;
        });
    };

    c.updateClaimState = function (claimId, newState) {
        if (!rp.canManageClaims || c.isSubmitting) return;
        var claimMsg = {
            approved: 'Approve this claim? The item is released for handover and the claimant sees its details and desk location.',
            rejected: 'Reject this claim? The claimant is notified and the item goes back to storage.',
            completed: 'Confirm the item was handed over? Check the claimant\'s college ID first. This closes the case.'
        }[newState];
        if (claimMsg && !$window.confirm(claimMsg)) return;
        c.isSubmitting = true;
        c.server.get({
            action: 'update_claim_state',
            claim_id: claimId,
            verification_state: newState
        }).then(function (response) {
            c.isSubmitting = false;
            c.data = response.data;
        }, function () {
            c.isSubmitting = false;
        });
    };

    // LF-19: reporter withdraws a lost report (found it themselves, or no longer needed)
    c.withdrawLost = function (item) {
        if (c.isSubmitting || !item) return;
        if (!$window.confirm('Withdraw report ' + item.number + '? Matching stops and the desk will not contact you about it.')) return;
        c.isSubmitting = true;
        c.server.get({ action: 'withdraw_lost', lost_item_id: item.sys_id }).then(function (response) {
            c.isSubmitting = false;
            c.data = response.data;
        }, function () {
            c.isSubmitting = false;
        });
    };

    // Report by chat. One question at a time; the answers are sent to the same server actions as the report form.
    var CHAT_CATEGORIES = [
        { value: 'id_card', label: 'ID Card' }, { value: 'phone', label: 'Phone' }, { value: 'wallet', label: 'Wallet' },
        { value: 'laptop', label: 'Laptop' }, { value: 'keys', label: 'Keys' }, { value: 'bag', label: 'Bag' },
        { value: 'book', label: 'Book' }, { value: 'accessory', label: 'Accessory' }, { value: 'other', label: 'Other' }
    ];

    function pad(n) { return ('0' + n).slice(-2); }
    function localStamp(d) {
        return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + 'T' + pad(d.getHours()) + ':' + pad(d.getMinutes());
    }

    function chatSteps() {
        var lost = c.chat.answers.mode === 'lost';
        var locations = ((c.data && c.data.locations) || []).map(function (l) { return { value: l.sys_id, label: l.name }; });
        return [
            { key: 'mode', ask: 'Hello. Did you lose something, or find something?',
              choices: [{ value: 'lost', label: 'I lost something' }, { value: 'found', label: 'I found something' }] },
            { key: 'item_title', input: 'text',
              ask: lost ? 'What did you lose? For example: black Samsung Galaxy S23.' : 'What did you find? For example: blue water bottle.' },
            { key: 'category', ask: 'Which of these is it?', choices: CHAT_CATEGORIES },
            { key: 'brand', input: 'text', optional: true, ask: 'What brand is it? Skip if there is none.' },
            { key: 'colour', input: 'text', optional: true, ask: 'What colour is it?' },
            { key: 'location', ask: lost ? 'Where did you last see it?' : 'Where did you find it?', choices: locations },
            { key: 'date', input: 'datetime',
              ask: lost ? 'When did you last see it? Pick a time, or choose one below.' : 'When did you find it? Pick a time, or choose one below.',
              choices: [{ value: 'now', label: 'Just now' }, { value: 'hour', label: 'About an hour ago' }] },
            { key: 'description', input: 'long', optional: true,
              ask: lost
                  ? 'Anything that helps the desk recognise it, like a cracked corner or a sticker? Keep one detail to yourself: you will need it to claim.'
                  : 'Describe what anyone can see. Leave out what only the owner would know, such as the lock screen.' },
            { key: 'confirm', ask: '',
              choices: [{ value: 'submit', label: lost ? 'Submit report' : 'Submit found item' }, { value: 'restart', label: 'Start over' }] }
        ];
    }

    // Steps are built once per conversation (and again once lost/found is known): building them on every
    // digest gives ng-repeat new arrays each time and Angular aborts with an infinite digest
    c.chat = { open: false, messages: [], answers: {}, labels: {}, steps: [], step: 0, draft: '', draftDate: null, hint: '', done: false };

    function say(from, text) {
        c.chat.messages.push({ from: from, text: text });
        $window.setTimeout(function () {
            var log = $window.document.getElementById('lfChatLog');
            if (log) log.scrollTop = log.scrollHeight;
        }, 0);
    }

    function summary() {
        var a = c.chat.answers;
        var l = c.chat.labels;
        var lines = [
            (a.mode === 'lost' ? 'Lost: ' : 'Found: ') + a.item_title,
            'Category: ' + l.category,
            a.brand ? 'Brand: ' + a.brand : '',
            a.colour ? 'Colour: ' + a.colour : '',
            (a.mode === 'lost' ? 'Last seen: ' : 'Found at: ') + l.location + ', ' + l.date,
            a.description ? 'Details: ' + a.description : ''
        ];
        return 'Please check this before I file it.\n' + lines.filter(Boolean).join('\n');
    }

    function askCurrent() {
        var step = c.chat.steps[c.chat.step];
        say('desk', step.key === 'confirm' ? summary() : step.ask);
    }

    c.chatStep = function () {
        return c.chat.steps[c.chat.step] || {};
    };

    c.chatOpen = function () {
        c.chat.open = true;
        if (!c.chat.messages.length) {
            c.chat.steps = chatSteps();
            askCurrent();
        }
    };

    c.chatClose = function () {
        c.chat.open = false;
    };

    function chatRestart() {
        c.chat.messages = [];
        c.chat.answers = {};
        c.chat.labels = {};
        c.chat.step = 0;
        c.chat.hint = '';
        c.chat.done = false;
        c.chat.steps = chatSteps();
        askCurrent();
    }

    function chatSubmit() {
        var a = c.chat.answers;
        c.isSubmitting = true;
        c.chat.hint = 'Filing your report...';
        c.server.get({
            action: a.mode === 'lost' ? 'report_lost' : 'log_found',
            item_title: a.item_title,
            category: a.category,
            brand: a.brand,
            colour: a.colour,
            description: a.description,
            last_seen_location: a.location,
            found_location: a.location,
            last_seen_date: a.date,
            found_date: a.date,
            when_epoch: a.epoch
        }).then(function (response) {
            c.isSubmitting = false;
            c.chat.hint = '';
            c.data = response.data;
            var ok = response.data && response.data.messageType === 'success';
            say('desk', (response.data && response.data.message) || 'Something went wrong. Please try again.');
            if (ok) {
                var inCustody = response.data.roleProfile && response.data.roleProfile.canManageClaims;
                if (a.mode === 'lost') {
                    say('desk', 'The desk checks every item that is handed in against your report. You will get an email if there is a likely match.');
                } else if (!inCustody) {
                    say('desk', 'Thank you. Please bring the item to the Lost & Found desk.');
                }
                c.chat.step = c.chat.steps.length;
                c.chat.done = true;
            }
        }, function () {
            c.isSubmitting = false;
            c.chat.hint = 'The report could not be sent. Check your connection and press Submit again.';
        });
    }

    c.chatAnswer = function (value, label) {
        var step = c.chatStep();
        c.chat.hint = '';
        if (step.key === 'confirm') {
            say('user', label);
            if (value === 'restart') return chatRestart();
            return chatSubmit();
        }
        if (step.key === 'date') {
            var d = new Date();
            if (value === 'hour') d.setHours(d.getHours() - 1);
            c.chat.answers.epoch = d.getTime();
            value = localStamp(d);
        }
        c.chat.answers[step.key] = value;
        c.chat.labels[step.key] = label;
        if (step.key === 'mode') c.chat.steps = chatSteps();
        say('user', label);
        c.chat.step++;
        c.chat.draft = '';
        c.chat.draftDate = null;
        askCurrent();
    };

    c.chatSendText = function () {
        var step = c.chatStep();
        if (step.input === 'datetime') {
            if (!c.chat.draftDate) { c.chat.hint = 'Pick a date and time, or choose one of the options.'; return; }
            if (c.chat.draftDate.getTime() > Date.now() + 600000) { c.chat.hint = 'That time is in the future.'; return; }
            var stamp = localStamp(c.chat.draftDate);
            c.chat.answers.date = stamp;
            c.chat.answers.epoch = c.chat.draftDate.getTime();
            c.chat.labels.date = stamp.replace('T', ' ');
            say('user', c.chat.labels.date);
            c.chat.step++;
            c.chat.draftDate = null;
            c.chat.hint = '';
            return askCurrent();
        }
        var text = String(c.chat.draft || '').trim();
        if (!text) {
            c.chat.hint = step.optional ? 'Type an answer or press Skip.' : 'Please type an answer.';
            return;
        }
        c.chatAnswer(text, text);
    };

    c.chatReportAnother = chatRestart;
};
