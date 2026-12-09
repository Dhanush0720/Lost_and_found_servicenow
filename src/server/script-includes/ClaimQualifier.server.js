/**
 * Reference qualifier for "Your matched lost report" on the Claim a found item catalog item.
 * Returns the current user's matched lost reports that have no claim waiting (Submitted or Approved)
 * as a plain sys_id list, because the portal reference picker ignores RLQUERY conditions.
 * Used as: javascript:new x_2334487_lost_and.ClaimQualifier().claimableReports()
 */
var ClaimQualifier = Class.create();
ClaimQualifier.prototype = {
    initialize: function () {},

    claimableReports: function () {
        var ids = [];
        var lost = new GlideRecord('x_2334487_lost_and_lost_item');
        lost.addQuery('reporter', gs.getUserID());
        lost.addQuery('state', 'matched');
        lost.query();
        while (lost.next()) {
            var open = new GlideRecord('x_2334487_lost_and_claim');
            open.addQuery('lost_item', lost.getUniqueValue());
            open.addQuery('verification_state', 'IN', 'submitted,approved');
            open.setLimit(1);
            open.query();
            if (!open.next()) ids.push(lost.getUniqueValue());
        }
        return 'sys_idIN' + (ids.length ? ids.join(',') : 'none');
    },

    type: 'ClaimQualifier'
};
