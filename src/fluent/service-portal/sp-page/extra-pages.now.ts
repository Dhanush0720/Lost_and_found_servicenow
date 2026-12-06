import '@servicenow/sdk/global'
import { SPPage } from '@servicenow/sdk/core'
import { lostFoundRegisterWidget } from '../sp-widget/lf-register/widget.now'
import { lostFoundDeskWidget } from '../sp-widget/lf-desk/widget.now'
import { lostFoundLabelWidget } from '../sp-widget/lf-label/widget.now'
import { roleAdmin, lostFoundAdmin, roleStaff, roleSecurity, roleAuditor } from '../../security/roles.now'

export const lostFoundRegisterPage = SPPage({
    pageId: 'lf_register',
    title: 'Register - Lost and Found',
    category: 'custom',
    public: true,
    draft: false,
    containers: [
        {
            $id: Now.ID['container_lf_register'],
            name: 'Register',
            width: 'container-fluid',
            order: 100,
            rows: [
                {
                    $id: Now.ID['row_lf_register'],
                    order: 100,
                    columns: [
                        {
                            $id: Now.ID['col_lf_register'],
                            size: 12,
                            sizeSm: 12,
                            sizeXs: 12,
                            order: 100,
                            instances: [{ $id: Now.ID['inst_lf_register'], widget: lostFoundRegisterWidget, order: 100 }],
                        },
                    ],
                },
            ],
        },
    ],
})

export const lostFoundDeskPage = SPPage({
    pageId: 'lf_desk',
    title: 'Desk console - Lost and Found',
    category: 'custom',
    public: false,
    draft: false,
    roles: [roleAdmin, lostFoundAdmin, roleStaff, roleSecurity, roleAuditor],
    containers: [
        {
            $id: Now.ID['container_lf_desk'],
            name: 'Desk console',
            width: 'container-fluid',
            order: 100,
            rows: [
                {
                    $id: Now.ID['row_lf_desk'],
                    order: 100,
                    columns: [
                        {
                            $id: Now.ID['col_lf_desk'],
                            size: 12,
                            sizeSm: 12,
                            sizeXs: 12,
                            order: 100,
                            instances: [{ $id: Now.ID['inst_lf_desk'], widget: lostFoundDeskWidget, order: 100 }],
                        },
                    ],
                },
            ],
        },
    ],
})

export const lostFoundLabelPage = SPPage({
    pageId: 'lf_label',
    title: 'Item label - Lost and Found',
    category: 'custom',
    public: false,
    draft: false,
    roles: [roleAdmin, lostFoundAdmin, roleStaff, roleSecurity],
    containers: [
        {
            $id: Now.ID['container_lf_label'],
            name: 'Label',
            width: 'container-fluid',
            order: 100,
            rows: [
                {
                    $id: Now.ID['row_lf_label'],
                    order: 100,
                    columns: [
                        {
                            $id: Now.ID['col_lf_label'],
                            size: 12,
                            sizeSm: 12,
                            sizeXs: 12,
                            order: 100,
                            instances: [{ $id: Now.ID['inst_lf_label'], widget: lostFoundLabelWidget, order: 100 }],
                        },
                    ],
                },
            ],
        },
    ],
})
