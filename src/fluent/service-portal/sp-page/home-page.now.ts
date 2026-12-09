import '@servicenow/sdk/global'
import { SPPage } from '@servicenow/sdk/core'

// Home page built only from out-of-box Service Portal widgets (no custom widget, CSS or client script).
// Widgets are looked up by their out-of-box widget id on the instance:
//   widget-homepage-search : search box over the catalog and knowledge
//   widget-sc-categories-... is not used; the catalog categories come from the Service Catalog itself.
export const lostFoundHomePage = SPPage({
    pageId: 'x_2334487_lost_and_portal_home',
    title: 'Lost and Found',
    category: 'custom',
    public: false,
    draft: false,
    containers: [
        {
            $id: Now.ID['container_lost_found_main'],
            name: 'Portal Main Container',
            width: 'container',
            order: 100,
            rows: [
                {
                    $id: Now.ID['row_lost_found_search'],
                    order: 100,
                    columns: [
                        {
                            $id: Now.ID['col_lost_found_search'],
                            size: 12,
                            sizeSm: 12,
                            sizeXs: 12,
                            order: 100,
                            instances: [
                                {
                                    $id: Now.ID['inst_lost_found_search'],
                                    widget: Now.ref('sp_widget', { id: 'widget-homepage-search' }),
                                    order: 100,
                                },
                            ],
                        },
                    ],
                },
            ],
        },
    ],
})
