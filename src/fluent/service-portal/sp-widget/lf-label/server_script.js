(function() {
    var allowed = gs.hasRole('admin') || gs.hasRole('x_2334487_lost_and.admin') || gs.hasRole('x_2334487_lost_and.lost_found_admin') ||
        gs.hasRole('x_2334487_lost_and.staff') || gs.hasRole('x_2334487_lost_and.security');
    if (!allowed) { data.denied = true; return; }
    var id = String($sp.getParameter('sys_id') || '');
    var g = new GlideRecordSecure('x_2334487_lost_and_found_item');
    if (!id || !g.get(id)) { data.notFound = true; return; }
    data.item = {
        number: g.getValue('number'),
        title: g.getValue('item_title'),
        category: g.getDisplayValue('category'),
        colour: g.getValue('colour') || '',
        found_date: g.getDisplayValue('found_date') || g.getDisplayValue('sys_created_on'),
        found_location: g.getDisplayValue('found_location') || '',
        storage: g.getValue('storage_location') || '',
        printed: new GlideDateTime().getDisplayValue(),
        printed_by: gs.getUserDisplayName()
    };
})();
