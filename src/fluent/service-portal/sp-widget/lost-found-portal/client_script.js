api.controller = function ($scope, spUtil, $window) {
    var c = this;

    // Role profile from server
    c.role = (c.data && c.data.roleProfile) ? c.data.roleProfile : {
        primaryRole: 'student',
        roleLabel: 'Student',
        isAdmin: false,
        isSecurity: false,
        isStaff: false,
        isStudent: true,
        canViewDashboard: false,
        canManageMatches: false,
        canManageClaims: false,
        canViewCustodyLogs: false,
        canLogFound: false,
        canViewAllLost: false
    };

    // Role-based default landing tab
    c.activeTab = c.role.canViewDashboard ? 'dashboard' : 'found';
    c.reportMode = 'lost';
    c.searchQuery = '';
    c.selectedCategory = '';
    c.custodyFilter = '';
    c.lastQuickRef = '';

    c.categories = [
        { label: 'All', value: '' },
        { label: 'ID Card', value: 'id_card' },
        { label: 'Laptop', value: 'laptop' },
        { label: 'Wallet', value: 'wallet' },
        { label: 'Phone', value: 'phone' },
        { label: 'Keys', value: 'keys' },
        { label: 'Book', value: 'book' },
        { label: 'Bag', value: 'bag' },
        { label: 'Accessory', value: 'accessory' },
        { label: 'Other', value: 'other' }
    ];

    c.quickItem = {
        photoData: '',
        photoName: '',
        category: 'id_card',
        categoryTitle: 'Student ID Card',
        dropDesk: 'Library Helpdesk',
        locationName: 'Library',
        note: ''
    };

    c.newReport = {
        item_title: '',
        category: 'id_card',
        brand: '',
        colour: '',
        description: '',
        location: '',
        date: '',
        storage_location: 'Lost and Found Office'
    };

    c.claimModalOpen = false;
    c.claimData = {
        lost_item_id: '',
        found_item_id: '',
        found_item_title: '',
        proof_of_ownership: ''
    };

    c.canAccess = function (tabName) {
        if (tabName === 'dashboard') return !!c.role.canViewDashboard;
        if (tabName === 'matches') return !!c.role.canManageMatches;
        if (tabName === 'custody_logs') return !!c.role.canViewCustodyLogs;
        return true;
    };

    c.setTab = function (tab) {
        if (!c.canAccess(tab)) return;
        c.activeTab = tab;
    };

    c.setCategory = function (cat) {
        c.selectedCategory = cat;
    };

    function formatDateForServiceNow(val) {
        if (!val) return '';
        if (Object.prototype.toString.call(val) === '[object Date]' && !isNaN(val.getTime())) {
            var pad = function (n) { return n < 10 ? '0' + n : '' + n; };
            return val.getFullYear() + '-' + pad(val.getMonth() + 1) + '-' + pad(val.getDate()) +
                ' ' + pad(val.getHours()) + ':' + pad(val.getMinutes()) + ':' + pad(val.getSeconds());
        }
        var str = String(val).replace('T', ' ');
        if (str.length === 16) str += ':00';
        return str.substring(0, 19);
    }

    function showServerFeedback(resData, fallbackMsg) {
        if (resData && resData.messageType === 'error') {
            spUtil.addErrorMessage(resData.message || 'Action failed');
        } else {
            spUtil.addInfoMessage((resData && resData.message) || fallbackMsg || 'Updated');
        }
    }

    // Quick Hand-In Helpers
    c.triggerPhotoInput = function () {
        var el = document.getElementById('quickPhotoInput');
        if (el) el.click();
    };

    c.handlePhotoUpload = function (inputEl) {
        if (inputEl.files && inputEl.files[0]) {
            var file = inputEl.files[0];
            c.quickItem.photoName = file.name;
            var reader = new FileReader();
            reader.onload = function (e) {
                $scope.$apply(function () {
                    c.quickItem.photoData = e.target.result;
                });
            };
            reader.readAsDataURL(file);
        }
    };

    c.setQuickCategory = function (catVal, catTitle) {
        c.quickItem.category = catVal;
        c.quickItem.categoryTitle = catTitle;
    };

    c.setQuickDesk = function (deskName, locName) {
        c.quickItem.dropDesk = deskName;
        c.quickItem.locationName = locName;
    };

    c.submitQuickHandin = function () {
        if (!c.quickItem.category) {
            spUtil.addErrorMessage('Please select what item you found');
            return;
        }
        if (!c.quickItem.dropDesk) {
            spUtil.addErrorMessage('Please choose where you handed it in');
            return;
        }
        c.loading = true;
        c.server.get({
            action: 'quick_handin',
            category: c.quickItem.category,
            category_title: c.quickItem.categoryTitle,
            drop_desk: c.quickItem.dropDesk,
            location_name: c.quickItem.locationName,
            note: c.quickItem.note,
            photo_data: c.quickItem.photoData
        }).then(function (response) {
            c.loading = false;
            c.data = response.data;
            c.role = response.data.roleProfile || c.role;
            c.lastQuickRef = response.data.createdNumber || '';
            showServerFeedback(response.data, 'Item registered in custody');
            c.quickItem.photoData = '';
            c.quickItem.photoName = '';
            c.quickItem.note = '';
            c.activeTab = 'found';
        });
    };

    // Direct WhatsApp integration (prevents duplicate records if linked to Portal Ref)
    c.openWhatsApp = function (topic, refNumber) {
        var deskPhoneNumber = (c.data && c.data.deskPhoneNumber) ? c.data.deskPhoneNumber : '919493698980';

        var msg = "Hi Campus Lost & Found Desk,\n";
        if (topic === 'found') {
            msg += "I found an item on campus and want to report it:\n";
            msg += "- Item: " + (c.quickItem.categoryTitle || 'Property') + "\n";
            msg += "- Dropped at: " + (c.quickItem.dropDesk || 'Campus Security') + "\n";
            if (c.quickItem.note) {
                msg += "- Note: " + c.quickItem.note + "\n";
            }
            var refTag = refNumber || c.lastQuickRef;
            if (refTag) {
                msg += "[Portal Ref: " + refTag + "]\n";
            }
            msg += "(Attaching photo)";
        } else {
            msg += "I lost an item on campus and need assistance.";
        }
        var url = "https://api.whatsapp.com/send?phone=" + deskPhoneNumber + "&text=" + encodeURIComponent(msg);
        $window.open(url, '_blank');
    };

    c.filterItems = function (item) {
        if (c.selectedCategory && item.category_val !== c.selectedCategory) {
            return false;
        }
        if (c.searchQuery) {
            var q = c.searchQuery.toLowerCase();
            var num = (item.number || '').toLowerCase();
            var title = (item.item_title || '').toLowerCase();
            var brand = (item.brand || '').toLowerCase();
            var colour = (item.colour || '').toLowerCase();
            var desc = (item.description || '').toLowerCase();
            var loc = (item.found_location || item.last_seen_location || '').toLowerCase();
            return num.indexOf(q) !== -1 || title.indexOf(q) !== -1 || brand.indexOf(q) !== -1 || colour.indexOf(q) !== -1 || desc.indexOf(q) !== -1 || loc.indexOf(q) !== -1;
        }
        return true;
    };

    c.filterCustodyLogs = function (log) {
        if (!c.custodyFilter) return true;
        var q = c.custodyFilter.toLowerCase();
        return (log.found_item || '').toLowerCase().indexOf(q) !== -1 ||
            (log.event || '').toLowerCase().indexOf(q) !== -1 ||
            (log.handled_by || '').toLowerCase().indexOf(q) !== -1 ||
            (log.notes || '').toLowerCase().indexOf(q) !== -1;
    };

    c.submitReport = function () {
        if (!c.newReport.item_title) {
            spUtil.addErrorMessage('Item title is required');
            return;
        }
        if (c.reportMode === 'found' && !c.role.canLogFound) {
            c.reportMode = 'lost';
        }
        c.loading = true;
        var actionName = c.reportMode === 'lost' ? 'report_lost' : 'log_found';
        var formattedDate = formatDateForServiceNow(c.newReport.date);
        var payload = {
            action: actionName,
            item_title: c.newReport.item_title,
            category: c.newReport.category,
            brand: c.newReport.brand,
            colour: c.newReport.colour,
            description: c.newReport.description
        };
        if (c.reportMode === 'lost') {
            payload.last_seen_location = c.newReport.location;
            payload.last_seen_date = formattedDate;
        } else {
            payload.found_location = c.newReport.location;
            payload.found_date = formattedDate;
            payload.storage_location = c.newReport.storage_location;
        }

        c.server.get(payload).then(function (response) {
            c.loading = false;
            c.data = response.data;
            c.role = response.data.roleProfile || c.role;
            showServerFeedback(response.data, 'Report submitted');
            if (response.data.messageType !== 'error') {
                c.newReport.item_title = '';
                c.newReport.brand = '';
                c.newReport.colour = '';
                c.newReport.description = '';
                c.newReport.date = '';
                c.activeTab = c.reportMode === 'lost' ? 'lost' : 'found';
            }
        });
    };

    c.openClaimModal = function (foundItem) {
        c.claimData.found_item_id = foundItem.sys_id;
        c.claimData.found_item_title = foundItem.item_title;
        var myLost = c.data.myLostItems || [];
        var matchingLost = myLost.filter(function (l) {
            return l.category_val === foundItem.category_val;
        });
        if (matchingLost.length > 0) {
            c.claimData.lost_item_id = matchingLost[0].sys_id;
        } else if (myLost.length > 0) {
            c.claimData.lost_item_id = myLost[0].sys_id;
        } else {
            c.claimData.lost_item_id = '';
        }
        c.claimData.proof_of_ownership = '';
        c.claimModalOpen = true;
    };

    c.closeClaimModal = function () {
        c.claimModalOpen = false;
    };

    c.submitClaim = function () {
        if (!c.claimData.proof_of_ownership) {
            spUtil.addErrorMessage('Proof of ownership details are required');
            return;
        }
        c.loading = true;
        c.server.get({
            action: 'submit_claim',
            lost_item_id: c.claimData.lost_item_id,
            found_item_id: c.claimData.found_item_id,
            proof_of_ownership: c.claimData.proof_of_ownership
        }).then(function (response) {
            c.loading = false;
            c.data = response.data;
            c.role = response.data.roleProfile || c.role;
            c.claimModalOpen = false;
            showServerFeedback(response.data, 'Claim submitted');
            c.activeTab = 'claims';
        });
    };

    c.updateMatch = function (match, newStatus) {
        c.loading = true;
        c.server.get({
            action: 'update_match_status',
            match_id: match.sys_id,
            status: newStatus
        }).then(function (response) {
            c.loading = false;
            c.data = response.data;
            c.role = response.data.roleProfile || c.role;
            showServerFeedback(response.data, 'Match status updated');
        });
    };

    c.updateClaimState = function (claim, newState) {
        c.loading = true;
        c.server.get({
            action: 'update_claim_state',
            claim_id: claim.sys_id,
            verification_state: newState
        }).then(function (response) {
            c.loading = false;
            c.data = response.data;
            c.role = response.data.roleProfile || c.role;
            showServerFeedback(response.data, 'Claim updated');
        });
    };
};
