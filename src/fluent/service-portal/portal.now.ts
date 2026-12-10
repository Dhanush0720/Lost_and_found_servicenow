import '@servicenow/sdk/global'
import { ServicePortal } from '@servicenow/sdk/core'
import { lostFoundHomePage } from './sp-page/home-page.now'
import { lostFoundLoginPage } from './sp-page/login-page.now'
import { catalogLostFound } from '../catalog/lost-found-catalog.now'
import { kbLostFoundHelp } from '../knowledge/lost-found-help.now'

// The student portal at /lost_found: only the Lost & Found catalog and help articles, and its own sign-in
// page with the self-registration link. The shared /sp portal is left as it is.
export const lostFoundPortal = ServicePortal({
    $id: Now.ID['portal_lost_found'],
    title: 'Lost & Found',
    urlSuffix: 'lost_found',
    theme: '281507c44317d210ca4c1f425db8f2fd', // OOTB Coral Theme
    homePage: lostFoundHomePage,
    loginPage: lostFoundLoginPage,
    catalogs: [{ catalog: catalogLostFound, order: 100 }],
    knowledgeBases: [{ knowledgeBase: kbLostFoundHelp, order: 100 }],
})
