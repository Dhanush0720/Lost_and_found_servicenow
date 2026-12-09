(function() {
    data.appName = "Campus Property Administration";
    data.appTitle = "Lost & Found Registry";
    data.userId = gs.getUserID();
    data.userName = gs.getUserDisplayName();
    data.deskPhoneNumber = gs.getProperty('x_2334487_lost_and.desk_phone_number', '');

    // Clear Role Detection
    var hasPlatformAdmin = gs.hasRole('admin') || gs.hasRole('x_2334487_lost_and.admin') || gs.hasRole('x_2334487_lost_and.lost_found_admin');
    var hasSecurity = gs.hasRole('x_2334487_lost_and.security');
    var hasStaff = gs.hasRole('x_2334487_lost_and.staff');
    var hasAuditor = !hasPlatformAdmin && !hasSecurity && !hasStaff && gs.hasRole('x_2334487_lost_and.auditor');

    var primaryRole = 'student';
    var roleLabel = 'Student';
    if (hasPlatformAdmin) {
        primaryRole = 'admin';
        roleLabel = 'Administrator';
    } else if (hasSecurity) {
        primaryRole = 'security';
        roleLabel = 'Campus Security';
    } else if (hasStaff) {
        primaryRole = 'staff';
        roleLabel = 'College Staff';
    } else if (hasAuditor) {
        primaryRole = 'auditor';
        roleLabel = 'Auditor (Read-Only)';
    }

    var roleProfile = {
        primaryRole: primaryRole,
        roleLabel: roleLabel,
        isAdmin: hasPlatformAdmin,
        isSecurity: !hasPlatformAdmin && hasSecurity,
        isStaff: !hasPlatformAdmin && !hasSecurity && hasStaff,
        isAuditor: hasAuditor,
        isStudent: !hasPlatformAdmin && !hasSecurity && !hasStaff && !hasAuditor,
        canViewDashboard: hasPlatformAdmin || hasSecurity || hasAuditor,
        canManageMatches: hasPlatformAdmin || hasStaff,
        canViewMatches: hasPlatformAdmin || hasStaff || hasAuditor,
        canManageClaims: hasPlatformAdmin || hasSecurity || hasStaff,
        canViewClaims: hasPlatformAdmin || hasSecurity || hasStaff || hasAuditor,
        canViewCustodyLogs: hasPlatformAdmin || hasSecurity || hasStaff || hasAuditor,
        canLogFound: !hasAuditor,
        canViewAllLost: hasPlatformAdmin || hasStaff || hasAuditor,
        canManageConfig: hasPlatformAdmin
    };
    data.roleProfile = roleProfile;
    data.isAdmin = hasPlatformAdmin;

    data.helpArticles = [];
    var kb = new GlideRecord('kb_knowledge');
    kb.addQuery('kb_knowledge_base.title', 'Lost & Found Help');
    kb.addQuery('workflow_state', 'published');
    kb.orderBy('short_description');
    kb.setLimit(10);
    kb.query();
    while (kb.next()) {
        data.helpArticles.push({ sys_id: kb.getUniqueValue(), title: kb.getValue('short_description') });
    }

    function normalizeDateTime(dtStr) {
        if (!dtStr) return '';
        var s = String(dtStr).trim();
        if (s.indexOf('T') !== -1) {
            s = s.replace('T', ' ');
            if (s.length === 16) s += ':00';
            if (s.length > 19) s = s.substring(0, 19);
        }
        return s;
    }

    // Removes internal WhatsApp tags and legacy finder name/phone lines from descriptions (LF-03)
    function stripFinderPii(desc) {
        return String(desc || '')
            .replace(/\n?\[WA_(?:ID|PHONE):[^\]]+\]/g, '')
            .replace(/^(?:Received|Reported) via WhatsApp from .*\n?/gim, '')
            .replace(/^Full Message:[ \t]*\n?/gim, '')
            .replace(/\+?\d[\d\s-]{8,}\d/g, '[number removed]')
            .trim();
    }

    // LF-16/17: server-side validation and time-zone-correct date handling for portal input
    var VALID_CATEGORIES = ['id_card', 'laptop', 'wallet', 'book', 'accessory', 'phone', 'keys', 'bag', 'other'];
    function validCategory(cat) {
        return VALID_CATEGORIES.indexOf(String(cat || '')) !== -1 ? String(cat) : 'other';
    }
    function validLocationId(id) {
        if (!id) return '';
        var lg = new GlideRecord('x_2334487_lost_and_location');
        return lg.get(String(id)) ? lg.getUniqueValue() : '';
    }
    // Browser sends the user's local time ("YYYY-MM-DDTHH:mm"); interpret it in the user's time zone, reject the future
    function parseUserDateTime(dtStr) {
        var s = normalizeDateTime(dtStr);
        if (!/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/.test(s)) return null;
        var gdt = new GlideDateTime();
        gdt.setDisplayValue(s, 'yyyy-MM-dd HH:mm:ss');
        var nowPlus = new GlideDateTime();
        nowPlus.addSeconds(600);
        if (gdt.compareTo(nowPlus) > 0) return null;
        return gdt;
    }
    // The browser also sends the moment as epoch milliseconds, which does not depend on the user's
    // ServiceNow time zone matching the browser's; prefer it when present
    function parseEpochMs(v) {
        var ms = parseInt(v, 10);
        if (!ms) return null;
        var gdt = new GlideDateTime();
        gdt.setNumericValue(ms);
        var nowPlus = new GlideDateTime();
        nowPlus.addSeconds(600);
        if (gdt.compareTo(nowPlus) > 0) return null;
        return gdt;
    }
    function text(v, max) {
        return String(v || '').trim().substring(0, max);
    }

    function attachBase64Photo(targetGr, photoData) {
        if (!photoData || !targetGr || !targetGr.getUniqueValue()) return;
        try {
            var s = String(photoData);
            var contentType = 'image/jpeg';
            var ext = 'jpg';
            var commaIdx = s.indexOf(',');
            if (commaIdx !== -1) {
                var header = s.substring(0, commaIdx).toLowerCase();
                if (header.indexOf('image/png') !== -1) { contentType = 'image/png'; ext = 'png'; }
                else if (header.indexOf('image/webp') !== -1) { contentType = 'image/webp'; ext = 'webp'; }
                else if (header.indexOf('image/jpeg') === -1 && header.indexOf('image/jpg') === -1) { return; }
                s = s.substring(commaIdx + 1);
            }
            if (!s || s.length > 7 * 1024 * 1024) return;
            var sa = new GlideSysAttachment();
            sa.writeBase64(targetGr, 'item_photo.' + ext, contentType, s);
        } catch (attErr) {}
    }

    // Handle Actions from Client with Role Enforcement
    if (input) {
        if (roleProfile.isAuditor) {
            data.message = "Permission denied: Auditor role is strictly read-only.";
            data.messageType = "error";
        } else {
            try {
            // 3-Click Quick Hand-In (available to all authenticated users turning in found items)
            if (input.action === 'quick_handin') {
                if (!input.category || !input.drop_desk) {
                    data.message = "Please select both an item category and a drop desk.";
                    data.messageType = "error";
                } else {
                    var grQuick = new GlideRecord('x_2334487_lost_and_found_item');
                    grQuick.initialize();
                    var itemTitle = input.category_title || ('Found ' + input.category);
                    if (input.note) {
                        itemTitle += ' (' + String(input.note).substring(0, 40) + ')';
                    }
                    grQuick.setValue('item_title', itemTitle);
                    grQuick.setValue('category', validCategory(input.category));

                    var desc = "3-Click Quick Hand-In\n";
                    desc += "Drop Desk: " + input.drop_desk + "\n";
                    if (input.note) desc += "Finder Note: " + input.note + "\n";
                    if (input.photo_data) desc += "[Photo recorded at hand-in]\n";
                    grQuick.setValue('description', desc);

                    if (input.location_name) {
                        var grLMatch = new GlideRecord('x_2334487_lost_and_location');
                        if (grLMatch.get('name', input.location_name)) {
                            grQuick.setValue('found_location', grLMatch.getUniqueValue());
                        }
                    }
                    grQuick.setValue('storage_location', input.drop_desk);
                    grQuick.setValue('logged_by', gs.getUserID());
                    // Only desk roles put items straight into custody; others await desk confirmation (LF-07)
                    grQuick.setValue('state', roleProfile.canManageClaims ? 'stored' : 'pending_dropoff');
                    var quickSysId = grQuick.insert();
                    var quickNum = grQuick.getValue('number') || '';
                    if (quickSysId) attachBase64Photo(grQuick, input.photo_data);

                    data.createdNumber = quickNum;
                    data.message = roleProfile.canManageClaims
                        ? "Item " + quickNum + " registered in desk custody. Match suggestions updated."
                        : "Item " + quickNum + " registered. Please hand it in at " + input.drop_desk + " so the desk can confirm custody.";
                    data.messageType = "success";
                }
            }

            // Report Lost Item (available to all authenticated users)
            if (input.action === 'report_lost') {
                var lostLocId = validLocationId(input.last_seen_location);
                var lostWhen = input.when_epoch ? parseEpochMs(input.when_epoch) : parseUserDateTime(input.last_seen_date);
                if (!text(input.item_title, 200) || !lostLocId || (!input.last_seen_date && !input.when_epoch)) {
                    data.message = "Item title, a valid last seen location, and last seen date/time are required.";
                    data.messageType = "error";
                } else if (!lostWhen) {
                    data.message = "Last seen date/time is invalid or in the future.";
                    data.messageType = "error";
                } else {
                    var grLost = new GlideRecord('x_2334487_lost_and_lost_item');
                    grLost.initialize();
                    grLost.setValue('item_title', text(input.item_title, 200));
                    grLost.setValue('category', validCategory(input.category));
                    grLost.setValue('brand', text(input.brand, 100));
                    grLost.setValue('colour', text(input.colour, 50));
                    grLost.setValue('description', text(input.description, 4000));
                    grLost.setValue('last_seen_location', lostLocId);
                    grLost.setValue('last_seen_date', lostWhen);
                    grLost.setValue('reporter', gs.getUserID());
                    grLost.setValue('state', 'open');
                    var lostSysId = grLost.insert();
                    if (lostSysId) attachBase64Photo(grLost, input.photo_data);
                    var lostNum = grLost.getValue('number') || '';
                    data.createdNumber = lostNum;
                    data.message = "Lost property report " + lostNum + " filed successfully.";
                    data.messageType = "success";
                }
            }

            // Log Found Item (available to all authenticated users including students)
            if (input.action === 'log_found') {
                var foundLocId = validLocationId(input.found_location);
                var foundWhen = input.when_epoch ? parseEpochMs(input.when_epoch) : parseUserDateTime(input.found_date);
                if (!text(input.item_title, 200) || !foundLocId || (!input.found_date && !input.when_epoch)) {
                    data.message = "Item title, a valid found location, and found date/time are required.";
                    data.messageType = "error";
                } else if (!foundWhen) {
                    data.message = "Found date/time is invalid or in the future.";
                    data.messageType = "error";
                } else {
                    var grFound = new GlideRecord('x_2334487_lost_and_found_item');
                    grFound.initialize();
                    grFound.setValue('item_title', text(input.item_title, 200));
                    grFound.setValue('category', validCategory(input.category));
                    grFound.setValue('brand', text(input.brand, 100));
                    grFound.setValue('colour', text(input.colour, 50));
                    grFound.setValue('description', text(input.description, 4000));
                    grFound.setValue('found_location', foundLocId);
                    grFound.setValue('found_date', foundWhen);
                    grFound.setValue('storage_location', text(input.storage_location, 200) || 'Lost and Found Office');
                    grFound.setValue('logged_by', gs.getUserID());
                    grFound.setValue('state', roleProfile.canManageClaims ? 'stored' : 'pending_dropoff');
                    var foundSysId = grFound.insert();
                    if (foundSysId) attachBase64Photo(grFound, input.photo_data);
                    var foundNum = grFound.getValue('number') || '';
                    data.createdNumber = foundNum;
                    data.message = roleProfile.canManageClaims
                        ? "Found item " + foundNum + " recorded in desk custody."
                        : "Found item " + foundNum + " recorded. Please hand it in at the Lost & Found desk so staff can confirm custody.";
                    data.messageType = "success";
                }
            }

            // Submit Ownership Claim (requires accepted match unless Desk Walk-In Override; no auto-creation of open lost items)
            if (input.action === 'submit_claim') {
                if (!input.found_item_id) {
                    data.message = "Please select a valid found item to claim.";
                    data.messageType = "error";
                } else {
                    var grRefFound = new GlideRecord('x_2334487_lost_and_found_item');
                    var fClaimState = grRefFound.get(input.found_item_id) ? String(grRefFound.getValue('state') || '') : '';
                    if (!grRefFound.isValidRecord()) {
                        data.message = "The selected found item could not be found.";
                        data.messageType = "error";
                    } else if (fClaimState !== 'stored' && fClaimState !== 'matched') {
                        data.message = "This item is no longer available to claim (status: " + (grRefFound.getDisplayValue('state') || fClaimState) + ").";
                        data.messageType = "error";
                    } else {
                        var grDupClaim = new GlideRecord('x_2334487_lost_and_claim');
                        grDupClaim.addQuery('found_item', input.found_item_id);
                        grDupClaim.addQuery('verification_state', 'IN', 'submitted,approved');
                        grDupClaim.setLimit(1);
                        grDupClaim.query();

                        if (grDupClaim.next()) {
                            data.message = "This found item already has an active claim (" + (grDupClaim.getValue('number') || '') + ").";
                            data.messageType = "error";
                        } else {
                            var targetLostId = input.lost_item_id || '';
                            var isDeskOverride = !!(roleProfile.canManageClaims && input.desk_override);
                            var overrideReason = String(input.override_reason || '').trim();

                            if (!isDeskOverride && !targetLostId) {
                                data.message = "Please link your lost report with an accepted match before submitting a claim.";
                                data.messageType = "error";
                            } else if (isDeskOverride && !overrideReason) {
                                data.message = "Desk walk-in override requires an override note.";
                                data.messageType = "error";
                            } else if (String(input.proof_of_ownership || '').trim().length < 20) {
                                data.message = "Please describe your proof of ownership in at least 20 characters.";
                                data.messageType = "error";
                            } else {
                                var grClaim = new GlideRecord('x_2334487_lost_and_claim');
                                grClaim.initialize();
                                if (targetLostId) grClaim.setValue('lost_item', targetLostId);
                                grClaim.setValue('found_item', input.found_item_id);
                                grClaim.setValue('proof_of_ownership', input.proof_of_ownership);
                                grClaim.setValue('claimant', gs.getUserID());
                                grClaim.setValue('verification_state', 'submitted');
                                grClaim.setValue('desk_override', isDeskOverride);
                                if (isDeskOverride) grClaim.setValue('override_reason', overrideReason);
                                var insertedClaimId = grClaim.insert();
                                if (insertedClaimId) {
                                    data.message = "Ownership claim " + (grClaim.getValue('number') || '') + " submitted for desk verification.";
                                    data.messageType = "success";
                                } else {
                                    var errMsgs = gs.getErrorMessages();
                                    data.message = (errMsgs && errMsgs.length > 0) ? String(errMsgs[0]) : "Claim could not be submitted. Verify an accepted match exists for your lost report.";
                                    data.messageType = "error";
                                }
                            }
                        }
                    }
                }
            }

            // Desk confirms a finder-reported item is physically received (LF-07)
            if (input.action === 'confirm_dropoff') {
                if (!roleProfile.canManageClaims) {
                    data.message = "Permission denied: Only desk staff, security, or admins can confirm drop-off.";
                    data.messageType = "error";
                } else {
                    var grDrop = new GlideRecord('x_2334487_lost_and_found_item');
                    if (!grDrop.get(input.found_item_id) || String(grDrop.getValue('state') || '') !== 'pending_dropoff') {
                        data.message = "This item is not awaiting drop-off.";
                        data.messageType = "error";
                    } else {
                        var newStorage = String(input.storage_location || '').trim().substring(0, 200);
                        if (newStorage) grDrop.setValue('storage_location', newStorage);
                        grDrop.setValue('state', 'stored');
                        grDrop.update();
                        data.message = "Custody confirmed for " + (grDrop.getValue('number') || '') + ".";
                        data.messageType = "success";
                    }
                }
            }

            // Accept/Reject Match Suggestion (Role gated: Admin, Staff)
            if (input.action === 'update_match_status') {
                if (!roleProfile.canManageMatches) {
                    data.message = "Permission denied: Only Staff or Admin can accept or reject match suggestions.";
                    data.messageType = "error";
                } else if (input.status !== 'accepted' && input.status !== 'rejected') {
                    data.message = "Invalid match decision.";
                    data.messageType = "error";
                } else {
                    // Transition and item-state rules are enforced by the Match Status Transition Guard BR (LF-04)
                    var grMatch = new GlideRecord('x_2334487_lost_and_match');
                    if (grMatch.get(input.match_id)) {
                        grMatch.setValue('status', input.status);
                        if (grMatch.update()) {
                            data.message = "Match suggestion marked as " + input.status + ".";
                            data.messageType = "success";
                        } else {
                            var matchErrs = gs.getErrorMessages();
                            data.message = (matchErrs && matchErrs.length > 0) ? String(matchErrs[0]) : "Match decision rejected by validation rules.";
                            data.messageType = "error";
                        }
                    } else {
                        data.message = "Match suggestion not found.";
                        data.messageType = "error";
                    }
                }
            }

            // Verify/Approve/Reject/Complete Claim (Role gated: Admin, Security, Staff)
            if (input.action === 'update_claim_state') {
                if (!roleProfile.canManageClaims) {
                    data.message = "Permission denied: Only Admin, Security, or Staff can approve or complete claims.";
                    data.messageType = "error";
                } else {
                    var allowedStates = ['approved', 'rejected', 'completed'];
                    if (allowedStates.indexOf(input.verification_state) !== -1) {
                        var grUpdClaim = new GlideRecord('x_2334487_lost_and_claim');
                        if (grUpdClaim.get(input.claim_id)) {
                            grUpdClaim.setValue('verification_state', input.verification_state);
                            if (input.verification_state === 'approved' || input.verification_state === 'completed') {
                                grUpdClaim.setValue('approver', gs.getUserID());
                            }
                            var claimUpdated = grUpdClaim.update();
                            if (claimUpdated) {
                                data.message = "Claim " + (grUpdClaim.getValue('number') || '') + " updated to " + input.verification_state + ".";
                                data.messageType = "success";
                            } else {
                                var updErrs = gs.getErrorMessages();
                                data.message = (updErrs && updErrs.length > 0) ? String(updErrs[0]) : "Claim transition rejected by validation rules.";
                                data.messageType = "error";
                            }
                        }
                    }
                }
            }
            // LF-19: reporter withdraws their own open lost report
            if (input.action === 'withdraw_lost') {
                var grW = new GlideRecord('x_2334487_lost_and_lost_item');
                if (!grW.get(input.lost_item_id) || grW.getValue('reporter') !== gs.getUserID()) {
                    data.message = "You can only withdraw your own reports.";
                    data.messageType = "error";
                } else if (grW.getValue('state') !== 'open') {
                    data.message = "Only open reports can be withdrawn. Ask the desk if the item is already matched.";
                    data.messageType = "error";
                } else {
                    grW.setValue('state', 'withdrawn');
                    grW.update();
                    var grWm = new GlideRecord('x_2334487_lost_and_match');
                    grWm.addQuery('lost_item', grW.getUniqueValue());
                    grWm.addQuery('status', 'suggested');
                    grWm.query();
                    while (grWm.next()) {
                        grWm.setValue('status', 'superseded');
                        grWm.update();
                    }
                    data.message = "Report " + grW.getValue('number') + " withdrawn.";
                    data.messageType = "success";
                }
            }
        } catch (actionErr) {
            gs.error('Lost & Found portal action failed: ' + actionErr.message);
            data.message = "The action could not be completed. Please try again or contact the desk."; // LF-22: no internal details
            data.messageType = "error";
        }
        }
    }

    // Locations
    data.locations = [];
    var grLoc = new GlideRecordSecure('x_2334487_lost_and_location');
    grLoc.orderBy('name');
    grLoc.query();
    while (grLoc.next()) {
        data.locations.push({
            sys_id: grLoc.getUniqueValue(),
            name: grLoc.getValue('name'),
            building: grLoc.getValue('building') || '',
            campus_zone: grLoc.getValue('campus_zone') || ''
        });
    }

    function getEmpathyNotice(category) {
        if (category === 'id_card') return "Needed for student exam entry and hostel gate verification.";
        if (category === 'keys') return "Classmate may be locked out of their hostel room.";
        if (category === 'wallet') return "Contains student ID, payment cards, and cash at risk.";
        if (category === 'phone') return "Essential for student communication, classes, and family contacts.";
        if (category === 'laptop') return "Contains coursework, academic projects, and assignments.";
        return "";
    }

    // Found Items (GlideRecordSecure enforces ACLs: Staff/Security/Admin/Auditor see custody; Students see ONLY accepted-match items)
    data.foundItems = [];
    var grF = new GlideRecordSecure('x_2334487_lost_and_found_item');
    grF.orderByDesc('sys_created_on');
    grF.query();

    var foundPhotoMap = {};
    if (!roleProfile.isStudent) {
        var grAtt = new GlideRecord('sys_attachment');
        grAtt.addQuery('table_name', 'x_2334487_lost_and_found_item');
        grAtt.addQuery('content_type', 'STARTSWITH', 'image/');
        grAtt.orderByDesc('sys_created_on');
        grAtt.setLimit(100);
        grAtt.query();
        while (grAtt.next()) {
            var tSysId = grAtt.getValue('table_sys_id');
            if (!foundPhotoMap[tSysId]) {
                foundPhotoMap[tSysId] = '/sys_attachment.do?sys_id=' + grAtt.getUniqueValue();
            }
        }
    }

    function getFoundPhotoForMatchedOwner(foundSysId) {
        if (foundPhotoMap[foundSysId]) return foundPhotoMap[foundSysId];
        var grOwnerAtt = new GlideRecord('sys_attachment');
        grOwnerAtt.addQuery('table_name', 'x_2334487_lost_and_found_item');
        grOwnerAtt.addQuery('table_sys_id', foundSysId);
        grOwnerAtt.addQuery('content_type', 'STARTSWITH', 'image/');
        grOwnerAtt.orderByDesc('sys_created_on');
        grOwnerAtt.setLimit(1);
        grOwnerAtt.query();
        if (grOwnerAtt.next()) {
            foundPhotoMap[foundSysId] = '/sys_attachment.do?sys_id=' + grOwnerAtt.getUniqueValue();
            return foundPhotoMap[foundSysId];
        }
        return '';
    }

    var totalStoredFound = 0;
    var totalReturnedFound = 0;
    var totalHandoverPending = 0;
    var totalPendingDropoff = 0;
    var whatsappInboundCount = 0;
    var categoryCounts = {};
    var sourceCounts = {
        web_form: { key: 'web_form', label: 'Portal form', found: 0, lost: 0 },
        quick_handin: { key: 'quick_handin', label: 'Quick hand-in', found: 0, lost: 0 },
        whatsapp: { key: 'whatsapp', label: 'WhatsApp', found: 0, lost: 0 }
    };

    function detectReportSource(desc, waMsgId) {
        var d = String(desc || '');
        if (waMsgId || d.indexOf('[WA_ID:') !== -1 || d.indexOf('Received via WhatsApp') !== -1 || d.indexOf('Reported via WhatsApp') !== -1) {
            return { key: 'whatsapp', label: 'WhatsApp' };
        }
        if (d.indexOf('3-Click Quick Hand-In') !== -1) {
            return { key: 'quick_handin', label: 'Quick hand-in' };
        }
        return { key: 'web_form', label: 'Portal form' };
    }

    while (grF.next()) {
        var fId = grF.getUniqueValue();
        var fCat = grF.getValue('category') || 'other';
        var fCatLabel = grF.getDisplayValue('category') || fCat;
        var fStateVal = grF.getValue('state');
        var fDesc = grF.getValue('description') || '';
        var fEmpathy = getEmpathyNotice(fCat);
        var fSource = detectReportSource(fDesc, grF.getValue('wa_message_id') || grF.getValue('wa_phone'));

        if (fStateVal === 'stored') totalStoredFound++;
        if (fStateVal === 'pending_dropoff') totalPendingDropoff++;
        if (fStateVal === 'returned') totalReturnedFound++;
        if (fStateVal === 'handover_pending') totalHandoverPending++;
        if (fSource.key === 'whatsapp') whatsappInboundCount++;

        if (!categoryCounts[fCat]) categoryCounts[fCat] = { key: fCat, label: fCatLabel, found: 0, lost: 0 };
        categoryCounts[fCat].found++;
        sourceCounts[fSource.key].found++;

        // Strip internal [WA_ID:...] and [WA_PHONE:...] tags from user-facing card description
        var cleanDesc = stripFinderPii(fDesc);

        data.foundItems.push({
            sys_id: fId,
            number: grF.getValue('number') || '',
            item_title: grF.getValue('item_title'),
            category: fCatLabel,
            category_val: fCat,
            brand: grF.getValue('brand') || '',
            colour: grF.getValue('colour') || '',
            description: cleanDesc,
            found_location: grF.getDisplayValue('found_location') || 'Campus',
            found_date: grF.getDisplayValue('found_date') || grF.getDisplayValue('sys_created_on') || '',
            storage_location: grF.storage_location.canRead() ? (grF.getValue('storage_location') || '') : '',
            state: grF.getDisplayValue('state'),
            state_val: fStateVal,
            empathy_notice: fEmpathy,
            is_high_value: !!fEmpathy,
            photo_url: roleProfile.isStudent ? getFoundPhotoForMatchedOwner(fId) : (foundPhotoMap[fId] || ''),
            source_channel: fSource.key,
            source_label: fSource.label,
            is_whatsapp: fSource.key === 'whatsapp'
        });
    }

    // Lost Items (GlideRecordSecure enforces ACLs: Admin/Staff/Auditor see all; Student/Security see own reports)
    data.lostItems = [];
    data.myLostItems = [];
    var grL = new GlideRecordSecure('x_2334487_lost_and_lost_item');
    if (!roleProfile.canViewAllLost) {
        grL.addQuery('reporter', data.userId);
    }
    grL.orderByDesc('sys_created_on');
    grL.query();

    var totalOpenLost = 0;
    while (grL.next()) {
        var lCat = grL.getValue('category') || 'other';
        var lCatLabel = grL.getDisplayValue('category') || lCat;
        var lStateVal = grL.getValue('state');
        var lDesc = grL.getValue('description') || '';
        var lEmpathy = getEmpathyNotice(lCat);
        var lSource = detectReportSource(lDesc, grL.getValue('wa_message_id') || grL.getValue('wa_phone'));

        if (lStateVal === 'open') totalOpenLost++;
        if (lSource.key === 'whatsapp') whatsappInboundCount++;

        if (!categoryCounts[lCat]) categoryCounts[lCat] = { key: lCat, label: lCatLabel, found: 0, lost: 0 };
        categoryCounts[lCat].lost++;
        sourceCounts[lSource.key].lost++;

        var lItemObj = {
            sys_id: grL.getUniqueValue(),
            number: grL.getValue('number') || '',
            item_title: grL.getValue('item_title'),
            category: lCatLabel,
            category_val: lCat,
            brand: grL.getValue('brand') || '',
            colour: grL.getValue('colour') || '',
            description: lDesc.replace(/\n?\[WA_(?:ID|PHONE):[^\]]+\]/g, ''),
            last_seen_location: grL.getDisplayValue('last_seen_location') || 'Campus',
            last_seen_date: grL.getDisplayValue('last_seen_date') || grL.getDisplayValue('sys_created_on') || '',
            state: grL.getDisplayValue('state'),
            state_val: lStateVal,
            reporter: grL.getDisplayValue('reporter'),
            is_mine: grL.getValue('reporter') === data.userId,
            empathy_notice: lEmpathy,
            is_high_value: !!lEmpathy,
            source_channel: lSource.key,
            source_label: lSource.label,
            is_whatsapp: lSource.key === 'whatsapp'
        };

        data.lostItems.push(lItemObj);
        if (lItemObj.is_mine) {
            data.myLostItems.push(lItemObj);
        }
    }

    // Match Suggestions (Role gated: Admin, Staff & read-only Auditor)
    data.matches = [];
    if (roleProfile.canViewMatches) {
        var grM = new GlideRecordSecure('x_2334487_lost_and_match');
        grM.orderByDesc('confidence_score');
        grM.setLimit(50);
        grM.query();
        while (grM.next()) {
            var breakdownObj = {};
            try {
                breakdownObj = JSON.parse(grM.getValue('score_breakdown') || '{}');
            } catch (e) {}

            var lRef = grM.lost_item.getRefRecord();
            var fRef = grM.found_item.getRefRecord();
            var lValid = lRef && lRef.isValidRecord();
            var fValid = fRef && fRef.isValidRecord();

            var cScore = parseInt(grM.getValue('confidence_score') || 0, 10);
            var bandVal = grM.getValue('band') || (cScore >= 75 ? 'high' : (cScore >= 50 ? 'medium' : 'low'));

            data.matches.push({
                sys_id: grM.getUniqueValue(),
                lost_item_id: grM.getValue('lost_item'),
                lost_number: lValid ? (lRef.getValue('number') || '') : '',
                lost_item_title: grM.getDisplayValue('lost_item'),
                lost_title_clean: lValid ? (lRef.getValue('item_title') || grM.getDisplayValue('lost_item')) : grM.getDisplayValue('lost_item'),
                lost_category: lValid ? (lRef.getDisplayValue('category') || '') : '',
                lost_brand: lValid ? (lRef.getValue('brand') || '') : '',
                lost_colour: lValid ? (lRef.getValue('colour') || '') : '',
                lost_description: lValid ? (lRef.getValue('description') || '').replace(/\n?\[WA_(?:ID|PHONE):[^\]]+\]/g, '') : '',
                lost_location: lValid ? (lRef.getDisplayValue('last_seen_location') || '') : '',
                lost_date: lValid ? (lRef.getDisplayValue('last_seen_date') || lRef.getDisplayValue('sys_created_on') || '') : '',
                found_item_id: grM.getValue('found_item'),
                found_number: fValid ? (fRef.getValue('number') || '') : '',
                found_item_title: grM.getDisplayValue('found_item'),
                found_title_clean: fValid ? (fRef.getValue('item_title') || grM.getDisplayValue('found_item')) : grM.getDisplayValue('found_item'),
                found_category: fValid ? (fRef.getDisplayValue('category') || '') : '',
                found_brand: fValid ? (fRef.getValue('brand') || '') : '',
                found_colour: fValid ? (fRef.getValue('colour') || '') : '',
                found_description: fValid ? stripFinderPii(fRef.getValue('description')) : '',
                found_location: fValid ? (fRef.getDisplayValue('found_location') || '') : '',
                found_storage: fValid ? (fRef.getValue('storage_location') || '') : '',
                found_date: fValid ? (fRef.getDisplayValue('found_date') || fRef.getDisplayValue('sys_created_on') || '') : '',
                confidence_score: cScore,
                band: bandVal,
                band_label: bandVal === 'high' ? 'High confidence' : (bandVal === 'medium' ? 'Medium confidence' : 'Low confidence'),
                status: grM.getValue('status') || 'suggested',
                status_dv: grM.getDisplayValue('status'),
                scoring_method: grM.getValue('scoring_method') || 'rules',
                rule_score: grM.getValue('rule_score') ? parseInt(grM.getValue('rule_score'), 10) : null,
                ai_score: grM.getValue('ai_score') ? parseInt(grM.getValue('ai_score'), 10) : null,
                ai_reason: grM.getValue('ai_reason') || '',
                breakdown: {
                    description: parseInt(breakdownObj.description || 0, 10),
                    category: parseInt(breakdownObj.category || 0, 10),
                    brand: parseInt(breakdownObj.brand || 0, 10),
                    colour: parseInt(breakdownObj.colour || 0, 10),
                    location: parseInt(breakdownObj.location || 0, 10),
                    date: parseInt(breakdownObj.date || 0, 10)
                }
            });
        }
    }

    // Claims (GlideRecordSecure enforces ACLs: Admin/Security/Staff/Auditor see all; Students see ONLY their own claims)
    data.myClaims = [];
    var grC = new GlideRecordSecure('x_2334487_lost_and_claim');
    if (!roleProfile.canViewClaims) {
        grC.addQuery('claimant', data.userId);
    }
    grC.orderByDesc('sys_created_on');
    grC.setLimit(50);
    grC.query();
    var pendingClaimsCount = 0;
    while (grC.next()) {
        var cState = grC.getValue('verification_state');
        if (cState === 'submitted' || cState === 'approved') pendingClaimsCount++;
        data.myClaims.push({
            sys_id: grC.getUniqueValue(),
            number: grC.getValue('number') || '',
            lost_item_id: grC.getValue('lost_item') || '',
            lost_item: grC.getDisplayValue('lost_item') || 'Direct Claim',
            found_item_id: grC.getValue('found_item') || '',
            found_item: grC.getDisplayValue('found_item') || '',
            claimant: grC.getDisplayValue('claimant'),
            approver: grC.getDisplayValue('approver') || '',
            verification_state: grC.getDisplayValue('verification_state'),
            verification_state_val: cState,
            proof: grC.getValue('proof_of_ownership') || '',
            created_on: grC.getDisplayValue('sys_created_on') || ''
        });
    }

    // Student "My matches" view (Strictly scoped to signed-in reporter's lost items; hides rejected; masks suggested)
    data.studentMatches = [];
    if (roleProfile.isStudent) {
        var claimByPair = {};
        for (var cIdx = 0; cIdx < data.myClaims.length; cIdx++) {
            var mc = data.myClaims[cIdx];
            if (mc.found_item_id) {
                var pKey = (mc.lost_item_id || '') + '::' + mc.found_item_id;
                if (!claimByPair[pKey]) claimByPair[pKey] = mc;
                if (!claimByPair['FOUND::' + mc.found_item_id]) claimByPair['FOUND::' + mc.found_item_id] = mc;
            }
        }

        var grSM = new GlideRecord('x_2334487_lost_and_match');
        grSM.addQuery('lost_item.reporter', data.userId);
        grSM.addQuery('status', 'IN', 'suggested,accepted');
        grSM.orderByDesc('sys_updated_on');
        grSM.setLimit(40);
        grSM.query();
        while (grSM.next()) {
            var smStatus = String(grSM.getValue('status') || '');
            var smLostRef = grSM.lost_item.getRefRecord();
            var smFoundRef = grSM.found_item.getRefRecord();
            if (!smLostRef || !smLostRef.isValidRecord() || !smFoundRef || !smFoundRef.isValidRecord()) continue;

            var smLostId = grSM.getValue('lost_item');
            var smFoundId = grSM.getValue('found_item');
            var smScore = parseInt(grSM.getValue('confidence_score') || 0, 10);
            var smBand = grSM.getValue('band') || (smScore >= 75 ? 'high' : (smScore >= 50 ? 'medium' : 'low'));

            if (smStatus === 'suggested') {
                // Masked preview only — NO found_item_id, photo_url, description, brand, or storage_location
                var fLocRef = smFoundRef.found_location.getRefRecord();
                var maskedZone = (fLocRef && fLocRef.isValidRecord()) ? (fLocRef.getValue('building') || fLocRef.getValue('campus_zone') || 'Campus') : 'Campus';
                data.studentMatches.push({
                    match_id: grSM.getUniqueValue(),
                    status: 'suggested',
                    lost_item_id: smLostId,
                    lost_number: smLostRef.getValue('number') || '',
                    lost_title: smLostRef.getValue('item_title') || '',
                    confidence_score: smScore,
                    band: smBand,
                    band_label: smBand === 'high' ? 'High' : (smBand === 'medium' ? 'Medium' : 'Low'),
                    masked_category: smFoundRef.getDisplayValue('category') || '',
                    masked_colour: smFoundRef.getValue('colour') || 'Not specified',
                    masked_location: maskedZone,
                    masked_date: smFoundRef.getDisplayValue('found_date') || smFoundRef.getDisplayValue('sys_created_on') || ''
                });
            } else if (smStatus === 'accepted') {
                var linkedClaim = claimByPair[smLostId + '::' + smFoundId] || claimByPair['FOUND::' + smFoundId] || null;
                var linkedState = linkedClaim ? String(linkedClaim.verification_state_val || '') : '';
                var canShowStorage = linkedState === 'approved' || linkedState === 'completed';
                // Identifying details stay hidden until the claim is approved, so proof cannot be copied from them (LF-06)
                var canShowDetails = canShowStorage;
                var cleanFoundDesc = canShowDetails ? stripFinderPii(smFoundRef.getValue('description')) : '';
                var maskedTitle = (smFoundRef.getDisplayValue('category') || 'Item') + (smFoundRef.getValue('colour') ? ' · ' + smFoundRef.getValue('colour') : '');
                data.studentMatches.push({
                    match_id: grSM.getUniqueValue(),
                    status: 'accepted',
                    lost_item_id: smLostId,
                    lost_number: smLostRef.getValue('number') || '',
                    lost_title: smLostRef.getValue('item_title') || '',
                    confidence_score: smScore,
                    band: smBand,
                    band_label: smBand === 'high' ? 'High' : (smBand === 'medium' ? 'Medium' : 'Low'),
                    found_item_id: smFoundId,
                    found_number: smFoundRef.getValue('number') || '',
                    found_title: canShowDetails ? (smFoundRef.getValue('item_title') || '') : maskedTitle,
                    details_locked: !canShowDetails,
                    category: smFoundRef.getDisplayValue('category') || '',
                    brand: canShowDetails ? (smFoundRef.getValue('brand') || '') : '',
                    colour: smFoundRef.getValue('colour') || '',
                    description: cleanFoundDesc,
                    found_location: smFoundRef.getDisplayValue('found_location') || 'Campus',
                    found_date: smFoundRef.getDisplayValue('found_date') || smFoundRef.getDisplayValue('sys_created_on') || '',
                    photo_url: canShowDetails ? getFoundPhotoForMatchedOwner(smFoundId) : '',
                    claim_id: linkedClaim ? linkedClaim.sys_id : '',
                    claim_number: linkedClaim ? linkedClaim.number : '',
                    claim_state: linkedState,
                    storage_location: canShowStorage ? (smFoundRef.getValue('storage_location') || 'Campus Lost & Found Desk') : '',
                    returned_on: linkedState === 'completed' ? (smFoundRef.getDisplayValue('returned_on') || '') : ''
                });
            }
        }
    }

    // Latest Student Report Progress Tracker (strictly for the signed-in user's own lost report)
    data.latestStudentReport = null;
    if (data.myLostItems.length > 0) {
        var topLost = data.myLostItems[0];
        var matchFoundId = '';
        var matchFoundTitle = '';
        var matchDesk = '';
        var matchStatus = '';
        var grMyMatch = new GlideRecord('x_2334487_lost_and_match');
        grMyMatch.addQuery('lost_item', topLost.sys_id);
        grMyMatch.addQuery('status', 'IN', 'accepted,suggested');
        grMyMatch.orderByDesc('confidence_score');
        grMyMatch.setLimit(1);
        grMyMatch.query();
        if (grMyMatch.next()) {
            matchStatus = grMyMatch.getValue('status');
            if (matchStatus === 'accepted') {
                matchFoundId = grMyMatch.getValue('found_item');
                var fMatchRec = grMyMatch.found_item.getRefRecord();
                if (fMatchRec && fMatchRec.isValidRecord()) {
                    // Masked label only; full title is revealed on the My matches card after claim approval (LF-06)
                    matchFoundTitle = fMatchRec.getDisplayValue('category') || 'Matched item';
                    matchDesk = fMatchRec.getDisplayValue('found_location') || 'Campus Desk';
                }
            }
        }

        var linkedClaimState = '';
        for (var ci = 0; ci < data.myClaims.length; ci++) {
            var cl = data.myClaims[ci];
            if (cl.lost_item_id === topLost.sys_id || (matchFoundId && cl.found_item_id === matchFoundId)) {
                linkedClaimState = cl.verification_state_val;
                break;
            }
        }

        var isReturned = topLost.state_val === 'returned' || linkedClaimState === 'completed';
        var isClaimApproved = isReturned || linkedClaimState === 'approved';
        var hasMatch = isClaimApproved || matchStatus === 'accepted' || matchStatus === 'suggested' || topLost.state_val === 'matched';

        data.latestStudentReport = {
            sys_id: topLost.sys_id,
            number: topLost.number,
            item_title: topLost.item_title,
            category: topLost.category,
            state_val: topLost.state_val,
            match_status: matchStatus,
            match_found_id: matchStatus === 'accepted' ? matchFoundId : '',
            match_found_title: matchFoundTitle,
            match_desk: matchDesk || topLost.last_seen_location || 'Campus Desk',
            claim_state: linkedClaimState,
            step1_done: true,
            step2_done: isClaimApproved,
            step2_curr: hasMatch && !isClaimApproved,
            step3_done: isReturned,
            step3_curr: isClaimApproved && !isReturned,
            step4_done: isReturned
        };
    }

    // Custody Logs (GlideRecordSecure enforces ACLs: Admin, Security, Staff, Auditor only)
    data.custodyLogs = [];
    if (roleProfile.canViewCustodyLogs) {
        var grLog = new GlideRecordSecure('x_2334487_lost_and_custody_log');
        grLog.orderByDesc('sys_created_on');
        grLog.setLimit(40);
        grLog.query();
        while (grLog.next()) {
            data.custodyLogs.push({
                sys_id: grLog.getUniqueValue(),
                found_item: grLog.getDisplayValue('found_item') || '',
                event: grLog.getDisplayValue('event') || '',
                event_val: grLog.getValue('event') || '',
                handled_by: grLog.getDisplayValue('handled_by') || 'System',
                timestamp: grLog.getDisplayValue('timestamp') || grLog.getDisplayValue('sys_created_on') || '',
                notes: grLog.getValue('notes') || ''
            });
        }
    }

    // Dashboard Analytics (for Admin / Security Monitoring)
    var categoryBreakdown = [];
    var maxCatTotal = 1;
    for (var k in categoryCounts) {
        if (Object.prototype.hasOwnProperty.call(categoryCounts, k)) {
            var entry = categoryCounts[k];
            entry.total = entry.found + entry.lost;
            if (entry.total > maxCatTotal) maxCatTotal = entry.total;
            categoryBreakdown.push(entry);
        }
    }
    categoryBreakdown.sort(function(a, b) { return b.total - a.total; });
    for (var idx = 0; idx < categoryBreakdown.length; idx++) {
        categoryBreakdown[idx].pct = Math.round((categoryBreakdown[idx].total / maxCatTotal) * 100);
    }
    data.categoryBreakdown = categoryBreakdown;

    // Reporting Source Breakdown (Detailed Web Form vs Quick Hand-In vs WhatsApp)
    var sourceKeys = ['web_form', 'quick_handin', 'whatsapp'];
    var sourceBreakdown = [];
    var maxSourceTotal = 1;
    var allSourceReports = 0;
    for (var sIdx = 0; sIdx < sourceKeys.length; sIdx++) {
        var sEntry = sourceCounts[sourceKeys[sIdx]];
        sEntry.total = sEntry.found + sEntry.lost;
        allSourceReports += sEntry.total;
        if (sEntry.total > maxSourceTotal) maxSourceTotal = sEntry.total;
        sourceBreakdown.push(sEntry);
    }
    for (var sbIdx = 0; sbIdx < sourceBreakdown.length; sbIdx++) {
        sourceBreakdown[sbIdx].pct = Math.round((sourceBreakdown[sbIdx].total / maxSourceTotal) * 100);
        sourceBreakdown[sbIdx].sharePct = allSourceReports > 0 ? Math.round((sourceBreakdown[sbIdx].total / allSourceReports) * 100) : 0;
    }
    data.sourceBreakdown = sourceBreakdown;

    // Platform-wide KPIs & Analytics using GlideAggregate (no row limits)
    var locLookup = {};
    for (var li = 0; li < data.locations.length; li++) {
        locLookup[data.locations[li].sys_id] = data.locations[li];
    }

    var totalMatchedFound = 0;
    var totalFoundAll = totalStoredFound + totalHandoverPending + totalReturnedFound;
    var suggestedMatchesTotal = data.matches.filter(function(m) { return m.status === 'suggested'; }).length;
    var highMatchesCount = data.matches.filter(function(m) { return m.status === 'suggested' && m.band === 'high'; }).length;
    var ageingItemsCount = 0;
    data.ageingItems = [];
    data.locationHotspots = [];
    var avgTimeToMatchHours = null;
    var avgTimeToRecoveryHours = null;
    var avgTimeToMatchLabel = 'No matches yet';
    var avgTimeToRecoveryLabel = 'No returns yet';

    function formatDurationLabel(avgHrs) {
        if (avgHrs === null || isNaN(avgHrs)) return 'No data yet';
        if (avgHrs < 1) return Math.max(1, Math.round(avgHrs * 60)) + ' mins';
        if (avgHrs < 48) return avgHrs.toFixed(1) + ' hrs';
        return (avgHrs / 24).toFixed(1) + ' days';
    }

    if (roleProfile.canViewDashboard) {
        // 1. Found Item state totals via GlideAggregate
        totalStoredFound = 0;
        totalMatchedFound = 0;
        totalHandoverPending = 0;
        totalReturnedFound = 0;
        totalFoundAll = 0;
        var gaFoundStates = new GlideAggregate('x_2334487_lost_and_found_item');
        gaFoundStates.addAggregate('COUNT', 'sys_id');
        gaFoundStates.groupBy('state');
        gaFoundStates.query();
        while (gaFoundStates.next()) {
            var stVal = String(gaFoundStates.getValue('state') || '');
            var stCnt = parseInt(gaFoundStates.getAggregate('COUNT', 'sys_id') || 0, 10);
            totalFoundAll += stCnt;
            if (stVal === 'stored') totalStoredFound = stCnt;
            else if (stVal === 'matched') totalMatchedFound = stCnt;
            else if (stVal === 'handover_pending') totalHandoverPending = stCnt;
            else if (stVal === 'returned') totalReturnedFound = stCnt;
        }

        // 2. Open Lost Reports via GlideAggregate
        totalOpenLost = 0;
        var gaOpenLost = new GlideAggregate('x_2334487_lost_and_lost_item');
        gaOpenLost.addQuery('state', 'open');
        gaOpenLost.addAggregate('COUNT', 'sys_id');
        gaOpenLost.query();
        if (gaOpenLost.next()) totalOpenLost = parseInt(gaOpenLost.getAggregate('COUNT', 'sys_id') || 0, 10);

        // 3. Pending Claims via GlideAggregate
        var gaClaims = new GlideAggregate('x_2334487_lost_and_claim');
        gaClaims.addQuery('verification_state', 'IN', 'submitted,approved');
        gaClaims.addAggregate('COUNT', 'sys_id');
        gaClaims.query();
        if (gaClaims.next()) pendingClaimsCount = parseInt(gaClaims.getAggregate('COUNT', 'sys_id') || 0, 10);

        // 4. Suggested & High Matches via GlideAggregate
        suggestedMatchesTotal = 0;
        highMatchesCount = 0;
        var gaMatches = new GlideAggregate('x_2334487_lost_and_match');
        gaMatches.addQuery('status', 'suggested');
        gaMatches.addAggregate('COUNT', 'sys_id');
        gaMatches.groupBy('band');
        gaMatches.query();
        while (gaMatches.next()) {
            var mBand = String(gaMatches.getValue('band') || '');
            var mCnt = parseInt(gaMatches.getAggregate('COUNT', 'sys_id') || 0, 10);
            suggestedMatchesTotal += mCnt;
            if (mBand === 'high') highMatchesCount = mCnt;
        }

        // 5. Full-table Category Breakdown via GlideAggregate
        var gaCatAgg = {};
        var gaCatFound = new GlideAggregate('x_2334487_lost_and_found_item');
        gaCatFound.addAggregate('COUNT', 'sys_id');
        gaCatFound.groupBy('category');
        gaCatFound.query();
        while (gaCatFound.next()) {
            var fcKey = String(gaCatFound.getValue('category') || 'other');
            if (!gaCatAgg[fcKey]) gaCatAgg[fcKey] = { key: fcKey, label: gaCatFound.getDisplayValue('category') || fcKey, found: 0, lost: 0 };
            gaCatAgg[fcKey].found = parseInt(gaCatFound.getAggregate('COUNT', 'sys_id') || 0, 10);
        }
        var gaCatLost = new GlideAggregate('x_2334487_lost_and_lost_item');
        gaCatLost.addAggregate('COUNT', 'sys_id');
        gaCatLost.groupBy('category');
        gaCatLost.query();
        while (gaCatLost.next()) {
            var lcKey = String(gaCatLost.getValue('category') || 'other');
            if (!gaCatAgg[lcKey]) gaCatAgg[lcKey] = { key: lcKey, label: gaCatLost.getDisplayValue('category') || lcKey, found: 0, lost: 0 };
            gaCatAgg[lcKey].lost = parseInt(gaCatLost.getAggregate('COUNT', 'sys_id') || 0, 10);
        }
        var aggCatArr = [];
        var maxAggCat = 1;
        for (var cKey in gaCatAgg) {
            if (Object.prototype.hasOwnProperty.call(gaCatAgg, cKey)) {
                var cEnt = gaCatAgg[cKey];
                cEnt.total = cEnt.found + cEnt.lost;
                if (cEnt.total > maxAggCat) maxAggCat = cEnt.total;
                aggCatArr.push(cEnt);
            }
        }
        aggCatArr.sort(function(a, b) { return b.total - a.total; });
        for (var aci = 0; aci < aggCatArr.length; aci++) {
            aggCatArr[aci].pct = Math.round((aggCatArr[aci].total / maxAggCat) * 100);
        }
        data.categoryBreakdown = aggCatArr;

        // 6. Full-table Reporting Channel counts via GlideAggregate
        function countChannel(tblName, encodedQuery) {
            var gaCh = new GlideAggregate(tblName);
            if (encodedQuery) gaCh.addEncodedQuery(encodedQuery);
            gaCh.addAggregate('COUNT', 'sys_id');
            gaCh.query();
            return gaCh.next() ? parseInt(gaCh.getAggregate('COUNT', 'sys_id') || 0, 10) : 0;
        }
        var totalLostAll = countChannel('x_2334487_lost_and_lost_item', '');
        var waFoundTotal = countChannel('x_2334487_lost_and_found_item', 'wa_message_idISNOTEMPTY^ORwa_phoneISNOTEMPTY^ORdescriptionCONTAINSReceived via WhatsApp');
        var waLostTotal = countChannel('x_2334487_lost_and_lost_item', 'wa_message_idISNOTEMPTY^ORwa_phoneISNOTEMPTY^ORdescriptionCONTAINSReported via WhatsApp');
        var qhFoundTotal = countChannel('x_2334487_lost_and_found_item', 'descriptionCONTAINS3-Click Quick Hand-In');
        var webFoundTotal = Math.max(0, totalFoundAll - waFoundTotal - qhFoundTotal);
        var webLostTotal = Math.max(0, totalLostAll - waLostTotal);
        whatsappInboundCount = waFoundTotal + waLostTotal;

        var aggSourceArr = [
            { key: 'web_form', label: 'Portal form', found: webFoundTotal, lost: webLostTotal, total: webFoundTotal + webLostTotal },
            { key: 'quick_handin', label: 'Quick hand-in', found: qhFoundTotal, lost: 0, total: qhFoundTotal },
            { key: 'whatsapp', label: 'WhatsApp', found: waFoundTotal, lost: waLostTotal, total: waFoundTotal + waLostTotal }
        ];
        var maxAggSrc = 1;
        var sumAggSrc = 0;
        for (var asi = 0; asi < aggSourceArr.length; asi++) {
            sumAggSrc += aggSourceArr[asi].total;
            if (aggSourceArr[asi].total > maxAggSrc) maxAggSrc = aggSourceArr[asi].total;
        }
        for (var asj = 0; asj < aggSourceArr.length; asj++) {
            aggSourceArr[asj].pct = Math.round((aggSourceArr[asj].total / maxAggSrc) * 100);
            aggSourceArr[asj].sharePct = sumAggSrc > 0 ? Math.round((aggSourceArr[asj].total / sumAggSrc) * 100) : 0;
        }
        data.sourceBreakdown = aggSourceArr;

        // 7. Location Hot Spots via GlideAggregate
        var spotMap = {};
        var gaLocF = new GlideAggregate('x_2334487_lost_and_found_item');
        gaLocF.addNotNullQuery('found_location');
        gaLocF.addAggregate('COUNT', 'sys_id');
        gaLocF.groupBy('found_location');
        gaLocF.query();
        while (gaLocF.next()) {
            var fLocId = String(gaLocF.getValue('found_location') || '');
            var fLocInfo = locLookup[fLocId] || { name: gaLocF.getDisplayValue('found_location') || 'Campus', building: '' };
            if (!spotMap[fLocId]) spotMap[fLocId] = { sys_id: fLocId, name: fLocInfo.name, building: fLocInfo.building, found: 0, lost: 0 };
            spotMap[fLocId].found = parseInt(gaLocF.getAggregate('COUNT', 'sys_id') || 0, 10);
        }
        var gaLocL = new GlideAggregate('x_2334487_lost_and_lost_item');
        gaLocL.addNotNullQuery('last_seen_location');
        gaLocL.addAggregate('COUNT', 'sys_id');
        gaLocL.groupBy('last_seen_location');
        gaLocL.query();
        while (gaLocL.next()) {
            var lLocId = String(gaLocL.getValue('last_seen_location') || '');
            var lLocInfo = locLookup[lLocId] || { name: gaLocL.getDisplayValue('last_seen_location') || 'Campus', building: '' };
            if (!spotMap[lLocId]) spotMap[lLocId] = { sys_id: lLocId, name: lLocInfo.name, building: lLocInfo.building, found: 0, lost: 0 };
            spotMap[lLocId].lost = parseInt(gaLocL.getAggregate('COUNT', 'sys_id') || 0, 10);
        }
        var hotspots = [];
        var maxSpot = 1;
        for (var sKey in spotMap) {
            if (Object.prototype.hasOwnProperty.call(spotMap, sKey)) {
                var sp = spotMap[sKey];
                sp.total = sp.found + sp.lost;
                if (sp.total > maxSpot) maxSpot = sp.total;
                hotspots.push(sp);
            }
        }
        hotspots.sort(function(a, b) { return b.total - a.total; });
        hotspots = hotspots.slice(0, 6);
        for (var hsi = 0; hsi < hotspots.length; hsi++) {
            hotspots[hsi].pct = Math.round((hotspots[hsi].total / maxSpot) * 100);
        }
        data.locationHotspots = hotspots;

        // 8. Time to Match & Time to Recovery metrics (computed from matched_on / returned_on timestamps)
        var matchDiffSum = 0;
        var matchDiffCnt = 0;
        var grMTime = new GlideRecordSecure('x_2334487_lost_and_found_item');
        grMTime.addNotNullQuery('matched_on');
        grMTime.query();
        while (grMTime.next()) {
            var startM = grMTime.getValue('found_date') || grMTime.getValue('sys_created_on');
            var endM = grMTime.getValue('matched_on');
            if (startM && endM) {
                var dMsM = Math.max(0, new GlideDateTime(endM).getNumericValue() - new GlideDateTime(startM).getNumericValue());
                matchDiffSum += dMsM / (1000 * 60 * 60);
                matchDiffCnt++;
            }
        }
        if (matchDiffCnt > 0) {
            avgTimeToMatchHours = matchDiffSum / matchDiffCnt;
            avgTimeToMatchLabel = formatDurationLabel(avgTimeToMatchHours);
        }

        var retDiffSum = 0;
        var retDiffCnt = 0;
        var grRTime = new GlideRecordSecure('x_2334487_lost_and_found_item');
        grRTime.addNotNullQuery('returned_on');
        grRTime.query();
        while (grRTime.next()) {
            var startR = grRTime.getValue('found_date') || grRTime.getValue('sys_created_on');
            var endR = grRTime.getValue('returned_on');
            if (startR && endR) {
                var dMsR = Math.max(0, new GlideDateTime(endR).getNumericValue() - new GlideDateTime(startR).getNumericValue());
                retDiffSum += dMsR / (1000 * 60 * 60);
                retDiffCnt++;
            }
        }
        if (retDiffCnt > 0) {
            avgTimeToRecoveryHours = retDiffSum / retDiffCnt;
            avgTimeToRecoveryLabel = formatDurationLabel(avgTimeToRecoveryHours);
        }

        // 9. Ageing Items (Found items stored > 30 days)
        var cutoff30Gdt = new GlideDateTime();
        cutoff30Gdt.addDaysUTC(-30);
        var cutoff30Str = cutoff30Gdt.getValue();

        var gaAgeingDated = new GlideAggregate('x_2334487_lost_and_found_item');
        gaAgeingDated.addQuery('state', 'stored');
        gaAgeingDated.addNotNullQuery('found_date');
        gaAgeingDated.addQuery('found_date', '<', cutoff30Str);
        gaAgeingDated.addAggregate('COUNT', 'sys_id');
        gaAgeingDated.query();
        var ageingDatedCnt = gaAgeingDated.next() ? parseInt(gaAgeingDated.getAggregate('COUNT', 'sys_id') || 0, 10) : 0;

        var gaAgeingUndated = new GlideAggregate('x_2334487_lost_and_found_item');
        gaAgeingUndated.addQuery('state', 'stored');
        gaAgeingUndated.addNullQuery('found_date');
        gaAgeingUndated.addQuery('sys_created_on', '<', cutoff30Str);
        gaAgeingUndated.addAggregate('COUNT', 'sys_id');
        gaAgeingUndated.query();
        var ageingUndatedCnt = gaAgeingUndated.next() ? parseInt(gaAgeingUndated.getAggregate('COUNT', 'sys_id') || 0, 10) : 0;

        ageingItemsCount = ageingDatedCnt + ageingUndatedCnt;

        var nowMs = new GlideDateTime().getNumericValue();
        function pushAgeingRow(grRow) {
            var refDateStr = grRow.getValue('found_date') || grRow.getValue('sys_created_on');
            var daysStored = 30;
            if (refDateStr) {
                daysStored = Math.max(30, Math.floor((nowMs - new GlideDateTime(refDateStr).getNumericValue()) / (1000 * 60 * 60 * 24)));
            }
            data.ageingItems.push({
                sys_id: grRow.getUniqueValue(),
                number: grRow.getValue('number') || '',
                item_title: grRow.getValue('item_title') || '',
                category: grRow.getDisplayValue('category') || '',
                found_location: grRow.getDisplayValue('found_location') || 'Campus',
                storage_location: grRow.getValue('storage_location') || 'Campus Desk',
                stored_since: grRow.getDisplayValue('found_date') || grRow.getDisplayValue('sys_created_on') || '',
                days_stored: daysStored
            });
        }

        var grAgeingDated = new GlideRecordSecure('x_2334487_lost_and_found_item');
        grAgeingDated.addQuery('state', 'stored');
        grAgeingDated.addNotNullQuery('found_date');
        grAgeingDated.addQuery('found_date', '<', cutoff30Str);
        grAgeingDated.orderBy('found_date');
        grAgeingDated.query();
        while (grAgeingDated.next()) {
            pushAgeingRow(grAgeingDated);
        }

        var grAgeingUndated = new GlideRecordSecure('x_2334487_lost_and_found_item');
        grAgeingUndated.addQuery('state', 'stored');
        grAgeingUndated.addNullQuery('found_date');
        grAgeingUndated.addQuery('sys_created_on', '<', cutoff30Str);
        grAgeingUndated.orderBy('sys_created_on');
        grAgeingUndated.query();
        while (grAgeingUndated.next()) {
            pushAgeingRow(grAgeingUndated);
        }

        data.ageingItems.sort(function(a, b) { return b.days_stored - a.days_stored; });
    }

    // LF-32: recovery rate = lost reports returned to their owner / lost reports (withdrawn excluded)
    var gaRecAll = new GlideAggregate('x_2334487_lost_and_lost_item');
    gaRecAll.addQuery('state', '!=', 'withdrawn');
    gaRecAll.addAggregate('COUNT');
    gaRecAll.query();
    var recAll = gaRecAll.next() ? parseInt(gaRecAll.getAggregate('COUNT'), 10) : 0;
    var gaRecRet = new GlideAggregate('x_2334487_lost_and_lost_item');
    gaRecRet.addQuery('state', 'returned');
    gaRecRet.addAggregate('COUNT');
    gaRecRet.query();
    var recRet = gaRecRet.next() ? parseInt(gaRecRet.getAggregate('COUNT'), 10) : 0;
    var recoveryRate = recAll > 0 ? Math.round((recRet / recAll) * 100) : 0;

    // Return path for the desk dashboard: lost reports (withdrawn excluded) -> matched -> returned
    function countLost(q) {
        var ga = new GlideAggregate('x_2334487_lost_and_lost_item');
        ga.addEncodedQuery(q);
        ga.addAggregate('COUNT');
        ga.query();
        return ga.next() ? parseInt(ga.getAggregate('COUNT'), 10) : 0;
    }
    var pathMatched = countLost('stateINmatched,returned');
    var pathOpen = countLost('state=open');
    var pathClosed = countLost('state=closed');
    function pathPct(n) { return recAll > 0 ? Math.round((n / recAll) * 100) : 0; }
    data.returnPath = {
        total: recAll,
        matched: pathMatched,
        returned: recRet,
        open: pathOpen,
        closed: pathClosed,
        matchedPct: pathPct(pathMatched),
        returnedPct: pathPct(recRet)
    };

    // Integration details are admin-only and never include endpoint URLs or keys (LF-02)
    data.integrationStatus = null;
    if (roleProfile.isAdmin) {
        data.integrationStatus = {
            provider: gs.getProperty('x_2334487_lost_and.whatsapp.provider', 'openwa').toUpperCase(),
            endpointConfigured: !!gs.getProperty('x_2334487_lost_and.openwa.api_url', ''),
            openwaEnabled: gs.getProperty('x_2334487_lost_and.openwa.enabled', 'true') === 'true',
            twilioEnabled: gs.getProperty('x_2334487_lost_and.twilio.enabled', 'false') === 'true',
            deskPhone: data.deskPhoneNumber,
            whatsappRecords: whatsappInboundCount
        };
    }

    data.stats = {
        storedFound: totalStoredFound,
        pendingDropoff: totalPendingDropoff,
        matchedFound: totalMatchedFound,
        handoverPending: totalHandoverPending,
        returnedItems: totalReturnedFound,
        recoveryRate: recoveryRate,
        openLost: totalOpenLost,
        matches: suggestedMatchesTotal,
        highMatches: highMatchesCount,
        claims: data.myClaims.length,
        pendingClaims: pendingClaimsCount,
        ageingItemsCount: ageingItemsCount,
        avgTimeToMatchHours: avgTimeToMatchHours,
        avgTimeToMatchLabel: avgTimeToMatchLabel,
        avgTimeToRecoveryHours: avgTimeToRecoveryHours,
        avgTimeToRecoveryLabel: avgTimeToRecoveryLabel
    };
})();
