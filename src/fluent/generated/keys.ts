import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    acl_claim_approver_write: {
                        table: 'sys_security_acl'
                        id: '2e61ebe9b0c4443ca797b4c886b10bc8'
                    }
                    acl_claim_claimant_write: {
                        table: 'sys_security_acl'
                        id: 'ab010c57aaac43608f4571c576bd6738'
                    }
                    acl_claim_create: {
                        table: 'sys_security_acl'
                        id: '8027cf39e7b04773a88965f9dda9b42e'
                    }
                    acl_claim_delete: {
                        table: 'sys_security_acl'
                        id: 'a9e51cc328754778a908f0971503f986'
                    }
                    acl_claim_desk_override_write: {
                        table: 'sys_security_acl'
                        id: 'c73a93f2d58d4ab1a0302d100fd289c9'
                    }
                    acl_claim_number_write: {
                        table: 'sys_security_acl'
                        id: '517399d55ff448ce9c105d9bfc3a9330'
                    }
                    acl_claim_override_reason_write: {
                        table: 'sys_security_acl'
                        id: '24c3fcf6e47c4d30b5d8f669743c104d'
                    }
                    acl_claim_read: {
                        table: 'sys_security_acl'
                        id: 'eb8613d1d46d4615ae9388288cebdfcb'
                    }
                    acl_claim_reviewed_by_write: {
                        table: 'sys_security_acl'
                        id: '89bfae22e22946d993ae6e3ad2bf7116'
                    }
                    acl_claim_reviewed_on_write: {
                        table: 'sys_security_acl'
                        id: '31bdff60221b4a3592a9b95a3672fb3d'
                    }
                    acl_claim_verification_state_write: {
                        table: 'sys_security_acl'
                        id: '0702aeedfcd242b2809d85107b66393f'
                    }
                    acl_claim_write: {
                        table: 'sys_security_acl'
                        id: '34557c400ae8436fa001b0be53897e0d'
                    }
                    acl_custody_log_create: {
                        table: 'sys_security_acl'
                        id: '79f733cf4037453b9f30685130d2f490'
                    }
                    acl_custody_log_delete: {
                        table: 'sys_security_acl'
                        id: '89289624046f43c794d05efaf81b12bb'
                        deleted: true
                    }
                    acl_custody_log_deny_delete: {
                        table: 'sys_security_acl'
                        id: '3699edd2453347ff977203c0955fa54e'
                    }
                    acl_custody_log_deny_write: {
                        table: 'sys_security_acl'
                        id: 'ac099d7e21364068a97a99e28bd9ea8b'
                    }
                    acl_custody_log_read: {
                        table: 'sys_security_acl'
                        id: '0594c2bbd3714f3a9fd1406a4804a238'
                    }
                    acl_custody_log_write: {
                        table: 'sys_security_acl'
                        id: '812635172a1a4c79b3f53f9a572c47d7'
                        deleted: true
                    }
                    acl_found_item_ai_photo_description_read: {
                        table: 'sys_security_acl'
                        id: '0a37e55a8e194cdd929cb716c13e538a'
                    }
                    acl_found_item_ai_photo_description_write: {
                        table: 'sys_security_acl'
                        id: '96d2acbd43964628b506d2789a408b2a'
                    }
                    acl_found_item_ai_photo_source_read: {
                        table: 'sys_security_acl'
                        id: '1049335185694948b0c36e60754edd22'
                    }
                    acl_found_item_ai_photo_source_write: {
                        table: 'sys_security_acl'
                        id: '8537654f047545959f1a5250082bf863'
                    }
                    acl_found_item_ai_photo_status_read: {
                        table: 'sys_security_acl'
                        id: '0e3b8fa7dcbb4e5287a9764ce3379563'
                    }
                    acl_found_item_ai_photo_status_write: {
                        table: 'sys_security_acl'
                        id: '30550a5af64343ed9c0960d4f1d03784'
                    }
                    acl_found_item_ai_photo_tags_read: {
                        table: 'sys_security_acl'
                        id: '71009b4bd51c486287c3d12f379dfccc'
                    }
                    acl_found_item_ai_photo_tags_write: {
                        table: 'sys_security_acl'
                        id: 'fc8a90f6f02c4d188e5701287619bc80'
                    }
                    acl_found_item_create: {
                        table: 'sys_security_acl'
                        id: 'c3852d58809e49cdbf49392b567acb06'
                    }
                    acl_found_item_delete: {
                        table: 'sys_security_acl'
                        id: 'd59c1ee1c7a344cc94663c281cbfea0f'
                    }
                    acl_found_item_logged_by_read: {
                        table: 'sys_security_acl'
                        id: '07a357d5f0cc454cb021e6b35ef68821'
                    }
                    acl_found_item_logged_by_write: {
                        table: 'sys_security_acl'
                        id: '4c808945c1564bc8b14724f73fb2f185'
                    }
                    acl_found_item_matched_on_write: {
                        table: 'sys_security_acl'
                        id: 'b0f0b2f6d090482fafd9b69d8d690b20'
                    }
                    acl_found_item_number_write: {
                        table: 'sys_security_acl'
                        id: '37d314513994437ea87766d2daf5726a'
                    }
                    acl_found_item_read: {
                        table: 'sys_security_acl'
                        id: 'd374a438c2be4ff7827b7b760fce4f38'
                    }
                    acl_found_item_returned_on_write: {
                        table: 'sys_security_acl'
                        id: '3ef5b911b898435d8cb0a2b19cf51ce7'
                    }
                    acl_found_item_state_write: {
                        table: 'sys_security_acl'
                        id: 'd8fa1324b9e64c4faa0ffe18866d1665'
                    }
                    acl_found_item_storage_read: {
                        table: 'sys_security_acl'
                        id: '8774659ed3c54d1681acf0326c9ae007'
                    }
                    acl_found_item_wa_message_id_read: {
                        table: 'sys_security_acl'
                        id: 'ffada157397a4ba3a2138799e0351ece'
                    }
                    acl_found_item_wa_phone_read: {
                        table: 'sys_security_acl'
                        id: '0de05f5d9b314b3a9125b65e40c428c1'
                    }
                    acl_found_item_wa_sender_name_read: {
                        table: 'sys_security_acl'
                        id: '96cd2bc351604bd0876e41baf2fc34a1'
                    }
                    acl_found_item_write: {
                        table: 'sys_security_acl'
                        id: 'af17440f07544820b2d44c830ec5de2f'
                    }
                    acl_location_create: {
                        table: 'sys_security_acl'
                        id: '375574bc15744a3dbe4c183b422775ce'
                    }
                    acl_location_delete: {
                        table: 'sys_security_acl'
                        id: '71f8d4acec68442aa13a019ca8dda0df'
                    }
                    acl_location_read: {
                        table: 'sys_security_acl'
                        id: 'c90a515d0c384992bbaeaebc9989451b'
                    }
                    acl_location_write: {
                        table: 'sys_security_acl'
                        id: 'f254d628ccb341f89312f4cbbafbe3cf'
                    }
                    acl_lost_item_ai_photo_description_read: {
                        table: 'sys_security_acl'
                        id: 'f6f72c8b8ac2424a9506f3871426a9c8'
                    }
                    acl_lost_item_ai_photo_description_write: {
                        table: 'sys_security_acl'
                        id: '716c8dcfff6f4b15ac87690c5e01c691'
                    }
                    acl_lost_item_ai_photo_source_read: {
                        table: 'sys_security_acl'
                        id: '62635d1f910c4c79a4f615afb98202fd'
                    }
                    acl_lost_item_ai_photo_source_write: {
                        table: 'sys_security_acl'
                        id: 'd17d6779b61a4c3db12edb00bd8b789a'
                    }
                    acl_lost_item_ai_photo_status_read: {
                        table: 'sys_security_acl'
                        id: 'ffb3b4089cf14003b4751907f1d8ba54'
                    }
                    acl_lost_item_ai_photo_status_write: {
                        table: 'sys_security_acl'
                        id: 'c9db6b5261b646bfab55f89fd20713ca'
                    }
                    acl_lost_item_ai_photo_tags_read: {
                        table: 'sys_security_acl'
                        id: '85f88b4dd9b949dba77cb8a15c2fcee1'
                    }
                    acl_lost_item_ai_photo_tags_write: {
                        table: 'sys_security_acl'
                        id: 'bc83773c3a0b46088e4437542149654a'
                    }
                    acl_lost_item_create: {
                        table: 'sys_security_acl'
                        id: 'fdf0524c270840469ff177d50db47d7b'
                    }
                    acl_lost_item_delete: {
                        table: 'sys_security_acl'
                        id: '1f9d224144f34fdabf87722c9458b8c8'
                    }
                    acl_lost_item_matched_on_write: {
                        table: 'sys_security_acl'
                        id: '7d309d585dbf4b5585e1c902be11a374'
                    }
                    acl_lost_item_number_write: {
                        table: 'sys_security_acl'
                        id: '6e1cde5a205a401db08932ded8c036d8'
                    }
                    acl_lost_item_read: {
                        table: 'sys_security_acl'
                        id: '0db97bf285c94b0a84b00ca0727f8023'
                    }
                    acl_lost_item_reporter_write: {
                        table: 'sys_security_acl'
                        id: '96e070cadc084ff7b5ae90e90bf11718'
                    }
                    acl_lost_item_returned_on_write: {
                        table: 'sys_security_acl'
                        id: 'c3f9d4f4882e4281b6aac4d99bb3be63'
                    }
                    acl_lost_item_state_write: {
                        table: 'sys_security_acl'
                        id: 'a18148bf9ac64f70b9a70bc352c020ff'
                    }
                    acl_lost_item_write: {
                        table: 'sys_security_acl'
                        id: '42e060c15dc7496d9397781e75e22668'
                    }
                    acl_match_band_write: {
                        table: 'sys_security_acl'
                        id: '3c20103771ec4ad58a309cb00acf4a0e'
                    }
                    acl_match_confidence_score_write: {
                        table: 'sys_security_acl'
                        id: '61bc318b2d8e439f99dfc8baa299fce2'
                    }
                    acl_match_create: {
                        table: 'sys_security_acl'
                        id: 'b2f1b3d112004b7b9f066eb0827026dd'
                    }
                    acl_match_delete: {
                        table: 'sys_security_acl'
                        id: '86430be6b7254934851e8ffba190d7b4'
                    }
                    acl_match_read: {
                        table: 'sys_security_acl'
                        id: '5fe3be8c4a6f45cd9a52013a535c0e65'
                    }
                    acl_match_reviewed_by_write: {
                        table: 'sys_security_acl'
                        id: 'ebad7b70b23e41789f7b7e164bd135bb'
                    }
                    acl_match_reviewed_on_write: {
                        table: 'sys_security_acl'
                        id: '65ed8715cfbb428685a2cd5e7ae82f70'
                    }
                    acl_match_status_write: {
                        table: 'sys_security_acl'
                        id: '6dec8cde50d142f48e007aa822515feb'
                    }
                    acl_match_write: {
                        table: 'sys_security_acl'
                        id: '44c23cd2743c4e85ad8b476f5f39a328'
                    }
                    acl_registration_delete: {
                        table: 'sys_security_acl'
                        id: 'c2cd886528b14dc6a3462d4a32e3d3f7'
                    }
                    acl_registration_read: {
                        table: 'sys_security_acl'
                        id: '79dff2c5a47344a9bd9abf4ac863194b'
                    }
                    acl_registration_write: {
                        table: 'sys_security_acl'
                        id: '2b3f6380f35e4424944a312dc3fe92e3'
                    }
                    acl_sys_attachment_lf_read: {
                        table: 'sys_security_acl'
                        id: 'fe8b7afba3b6454383fceb3c8fa9471b'
                    }
                    act_claim_create_handover_task: {
                        table: 'sys_hub_action_instance_v2'
                        id: 'de6eb9ef8aaf471da613d86e3ce0521b'
                    }
                    act_claim_notify_owner: {
                        table: 'sys_hub_action_instance_v2'
                        id: '008b0cc1919b45babd43c38da76aa541'
                        deleted: true
                    }
                    act_disposal_ask_approval: {
                        table: 'sys_hub_action_instance_v2'
                        id: 'b6cce57b8fd2443c8583a3a42166f41d'
                    }
                    act_disposal_extend: {
                        table: 'sys_hub_action_instance_v2'
                        id: '0a5745c98eeb44269dbe67fe68e65898'
                    }
                    act_disposal_mark_disposed: {
                        table: 'sys_hub_action_instance_v2'
                        id: 'bcbe565165964943b124999b246bc0be'
                    }
                    act_email_ageing_alert: {
                        table: 'sys_hub_action_instance_v2'
                        id: '3a7098186c0d406a88fac15c40bb1554'
                        deleted: true
                    }
                    act_fire_ageing_alert: {
                        table: 'sys_hub_action_instance_v2'
                        id: '68c07afd81d14b99a2d6f3a72f057295'
                    }
                    act_fire_pickup_reminder: {
                        table: 'sys_hub_action_instance_v2'
                        id: '524b9bbe49904881a46f2379087c62e0'
                        deleted: true
                    }
                    act_log_ageing_alert: {
                        table: 'sys_hub_action_instance_v2'
                        id: '9862840c58394a3d9ec58d19063c2d37'
                    }
                    act_lookup_ageing_items: {
                        table: 'sys_hub_action_instance_v2'
                        id: '39ca951dbca5495e91cbec4a687c94ab'
                    }
                    act_lookup_oldest_ageing_item: {
                        table: 'sys_hub_action_instance_v2'
                        id: 'cf03cb59514c497f86f48a8ca425fa6d'
                    }
                    act_lookup_waiting_claims: {
                        table: 'sys_hub_action_instance_v2'
                        id: 'dcb11ec00a474a6eadefb5ebe92c0629'
                        deleted: true
                    }
                    act_retention_flag: {
                        table: 'sys_hub_action_instance_v2'
                        id: '1d7c1922802249baa9ad346a02b24fc8'
                    }
                    act_retention_log: {
                        table: 'sys_hub_action_instance_v2'
                        id: '278b258588224cfab81119a9681ddffd'
                    }
                    act_self_registration_add_student: {
                        table: 'sys_hub_action_instance_v2'
                        id: 'c39f9ca883dc4b11ababfb8c7d3c1165'
                    }
                    act_self_registration_find_students_group: {
                        table: 'sys_hub_action_instance_v2'
                        id: 'e24e9d1dcaeb40d1aa71d8687719594b'
                    }
                    atf_bulk_matching: {
                        table: 'sys_atf_test'
                        id: 'dc5349b6c9574536946d5b0861f3fd96'
                    }
                    atf_bulk_matching_script: {
                        table: 'sys_atf_step'
                        id: 'a349d2a2930a427da61cbb96c87493de'
                    }
                    atf_core_accept_match: {
                        table: 'sys_atf_step'
                        id: '779f00757bab4ecfab62eb38426ad530'
                    }
                    atf_core_approve_claim: {
                        table: 'sys_atf_step'
                        id: '9e69394de7544bd0884618c3be50b804'
                    }
                    atf_core_complete_claim: {
                        table: 'sys_atf_step'
                        id: '7fd228db3f8d4efca92d54447910e79e'
                    }
                    atf_core_complete_without_id_blocked: {
                        table: 'sys_atf_step'
                        id: '003a1bab027e4a0eb0e0a8a1374aa3dd'
                    }
                    atf_core_create_desk: {
                        table: 'sys_atf_step'
                        id: '6c93321963cb457b908b1365b83b4edc'
                    }
                    atf_core_create_student: {
                        table: 'sys_atf_step'
                        id: 'b3f0ecdd43b040fcad1d7b465b972efc'
                    }
                    atf_core_impersonate_desk_1: {
                        table: 'sys_atf_step'
                        id: '8407bbe0c49a4c349d791f974c3076ce'
                    }
                    atf_core_impersonate_desk_2: {
                        table: 'sys_atf_step'
                        id: '63fccf595ab542b0aa74e681caecdc4a'
                    }
                    atf_core_impersonate_student: {
                        table: 'sys_atf_step'
                        id: '602f8555c22b458e9eeebc0c01345ae7'
                    }
                    atf_core_insert_claim: {
                        table: 'sys_atf_step'
                        id: '30f42de7d6a94697b4370379d542ded1'
                    }
                    atf_core_insert_found: {
                        table: 'sys_atf_step'
                        id: '858d8429402343168cab55cb9fd29a46'
                    }
                    atf_core_insert_location: {
                        table: 'sys_atf_step'
                        id: '56681b106a9045fe8f15d3086c52249c'
                    }
                    atf_core_insert_lost: {
                        table: 'sys_atf_step'
                        id: '72a1f79451ed4a0c967c9fe577da2767'
                    }
                    atf_core_path: {
                        table: 'sys_atf_test'
                        id: '237ce38986dd403fb51d28c5b185a338'
                    }
                    atf_core_query_custody_released: {
                        table: 'sys_atf_step'
                        id: '9746086fadd34578977b8b501d4cba10'
                    }
                    atf_core_query_custody_returned: {
                        table: 'sys_atf_step'
                        id: '1005965d12174bff9be1fc9969b879c1'
                    }
                    atf_core_query_match: {
                        table: 'sys_atf_step'
                        id: '0e22b8b8736e4a3599a4c24d996f7a2d'
                    }
                    atf_core_self_approval_blocked: {
                        table: 'sys_atf_step'
                        id: '37ec85330def4f0196d65d2a3dd327ab'
                    }
                    atf_core_validate_found_handover: {
                        table: 'sys_atf_step'
                        id: '340e3df0367943ad9c774cf20d4a590d'
                    }
                    atf_core_validate_found_returned: {
                        table: 'sys_atf_step'
                        id: 'c982721964a542abb369e2d0082952f6'
                    }
                    atf_core_validate_lost_returned: {
                        table: 'sys_atf_step'
                        id: '0b7e79a3f58f4a86aefceae0716b6626'
                    }
                    atf_email_create_student: {
                        table: 'sys_atf_step'
                        id: 'eaefcd0f982e4909bce1321afa3e35db'
                    }
                    atf_email_inbound: {
                        table: 'sys_atf_step'
                        id: 'ffa7b2d942624db5899cb20ec378231e'
                    }
                    atf_email_query_report: {
                        table: 'sys_atf_step'
                        id: '78e237172c6b451f9021f0453e1b562e'
                    }
                    atf_email_report: {
                        table: 'sys_atf_test'
                        id: 'ccdc9dffcc734b799b877b47cfa13184'
                    }
                    atf_guards: {
                        table: 'sys_atf_test'
                        id: '01b3d520cf19474d93e285efbe81a750'
                    }
                    atf_guards_script: {
                        table: 'sys_atf_step'
                        id: '6a9c7d7920cb4548bc1d6687b0574782'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: '7eb2e020d95f4198b2c9459c17d63a64'
                    }
                    br_ai_rerank_found_insert: {
                        table: 'sys_script'
                        id: '01a480ca79c14e2f9bb218dddefe712d'
                        deleted: true
                    }
                    br_ai_rerank_found_update: {
                        table: 'sys_script'
                        id: '0f29ceb17503402ab0edb623acf9aee6'
                        deleted: true
                    }
                    br_ai_rerank_lost_insert: {
                        table: 'sys_script'
                        id: '1be00abb192a4cad84d5cc4801eea21d'
                        deleted: true
                    }
                    br_ai_rerank_lost_update: {
                        table: 'sys_script'
                        id: '90e133a63e3c40fabba1cb4cf7b270a1'
                        deleted: true
                    }
                    br_async_wa_claim_notify: {
                        table: 'sys_script'
                        id: '83347a9009594327b41ceed98732af67'
                        deleted: true
                    }
                    br_async_wa_match_alert: {
                        table: 'sys_script'
                        id: 'b245292966b9470fb8f0fe761be6f419'
                    }
                    br_cascade_delete_found_matches: {
                        table: 'sys_script'
                        id: '477b2ae5001f4542b2badb1b06d2577d'
                    }
                    br_cascade_delete_lost_matches: {
                        table: 'sys_script'
                        id: '1f5e808c5e66425bbe4e008501c7ada6'
                    }
                    br_claim_state_change: {
                        table: 'sys_script'
                        id: 'd6ba06865756459788fd5c03152109e7'
                    }
                    br_claim_validation: {
                        table: 'sys_script'
                        id: '224408d9cfc547daa1ec003009099dc6'
                    }
                    br_custody_log_immutable: {
                        table: 'sys_script'
                        id: 'ca66760a9b0a4e689e6fc752e3602132'
                    }
                    br_describe_found_item_photo: {
                        table: 'sys_script'
                        id: 'f8e2311bee36459e8f90a3e17e3cd4ed'
                    }
                    br_describe_lost_item_photo: {
                        table: 'sys_script'
                        id: '4786b31c5d9248f29554a7e9f2c1f6fe'
                    }
                    br_found_item_desk_intake: {
                        table: 'sys_script'
                        id: '3001c94d8c4d455cb207d7ab9b7ebc62'
                    }
                    br_found_item_future_date: {
                        table: 'sys_script'
                        id: '316db61543bb46179ad208f1e33d0554'
                    }
                    br_found_lifecycle_audit: {
                        table: 'sys_script'
                        id: '005d8807082a4809a537ef66c6f26dfb'
                    }
                    br_found_lifecycle_guard: {
                        table: 'sys_script'
                        id: '5cc5182ab97444ffa44ae3f22b55f2ad'
                    }
                    br_lost_item_future_date: {
                        table: 'sys_script'
                        id: '3510071692444069b9c36d1dfcab1a9b'
                    }
                    br_match_accepted: {
                        table: 'sys_script'
                        id: 'c935041b224b404baf67b60b2aff67bd'
                    }
                    br_match_review_stamp: {
                        table: 'sys_script'
                        id: '9c01fa1cedf24a67aa2e7cc300309e63'
                    }
                    br_match_transition_guard: {
                        table: 'sys_script'
                        id: '449171f2d3ae410aa6574df96d43e694'
                    }
                    br_match_unaccepted_reset: {
                        table: 'sys_script'
                        id: '0dcddace873c4da0a738a453d7019119'
                    }
                    br_process_found_item: {
                        table: 'sys_script'
                        id: '7b6bc207e5e740fca7a73ba71f6f82d0'
                    }
                    br_registration_apply: {
                        table: 'sys_script'
                        id: '6c2fa0904667427fb96b4f14f97f8610'
                    }
                    br_registration_guard: {
                        table: 'sys_script'
                        id: '6c6d4fe4611c417487b3c631ff1e7371'
                    }
                    br_rescore_found_item: {
                        table: 'sys_script'
                        id: 'acd935d2c48e425c88a4869245a22fe4'
                    }
                    br_rescore_lost_item: {
                        table: 'sys_script'
                        id: '4e439f9c73304cfe990584891283480b'
                    }
                    br_route_claim_desk: {
                        table: 'sys_script'
                        id: '545aa4e4dfb14f37ac2c7ba6c94d72e1'
                    }
                    br_route_found_item_desk: {
                        table: 'sys_script'
                        id: 'bab9fb5c21d74671bc5c1e7e46f7862c'
                    }
                    br_score_lost_item: {
                        table: 'sys_script'
                        id: '09134f3eb48840eb9c247fd272c4ccec'
                    }
                    ccs_found_when_not_future: {
                        table: 'catalog_script_client'
                        id: 'bf41d431e2b9427385aa803b9ba38ffe'
                    }
                    ccs_lost_when_not_future: {
                        table: 'catalog_script_client'
                        id: '7abe348a1fee48c49759fd2128851234'
                    }
                    col_lf_desk: {
                        table: 'sp_column'
                        id: '58958ff539a3450da2eec9817475d2cb'
                        deleted: true
                    }
                    col_lf_label: {
                        table: 'sp_column'
                        id: '4ff6cff70dcd44d1838c8e54f958c8ef'
                        deleted: true
                    }
                    col_lf_register: {
                        table: 'sp_column'
                        id: '0ed220780ae241ff822b41cec6d9b34e'
                        deleted: true
                    }
                    col_lost_found_claim: {
                        table: 'sp_column'
                        id: 'a6e122f4ca9845878605a05b019ef245'
                    }
                    col_lost_found_hand_in: {
                        table: 'sp_column'
                        id: '749ec6f68fa942ac93db9e05b1f31966'
                    }
                    col_lost_found_help: {
                        table: 'sp_column'
                        id: '3128d6a6a6044839965653db1d122548'
                    }
                    col_lost_found_login: {
                        table: 'sp_column'
                        id: 'ec2c8830eb754cd6a8958285c5d16e22'
                    }
                    col_lost_found_main: {
                        table: 'sp_column'
                        id: '414ab781ff104e8a9c5814f0ccf55c9c'
                        deleted: true
                    }
                    col_lost_found_my_claims: {
                        table: 'sp_column'
                        id: '1302d99dbbe744f99ff066fd533523f2'
                    }
                    col_lost_found_my_reports: {
                        table: 'sp_column'
                        id: '051e68e190714c7ca357070fa74aa289'
                    }
                    col_lost_found_report: {
                        table: 'sp_column'
                        id: '1e1931d03f34490bbd19021ca0eef194'
                    }
                    col_lost_found_search: {
                        table: 'sp_column'
                        id: 'e19636c1d16045698fc40b741c3d524f'
                    }
                    container_lf_desk: {
                        table: 'sp_container'
                        id: '8287a08e58f24d4ea87a24f46e514d89'
                        deleted: true
                    }
                    container_lf_label: {
                        table: 'sp_container'
                        id: '480fe1b58ec74b2d9bea48cbebcfca32'
                        deleted: true
                    }
                    container_lf_register: {
                        table: 'sp_container'
                        id: 'dcf19586b05e41e0a526c144b6b4e5b3'
                        deleted: true
                    }
                    container_lost_found_login: {
                        table: 'sp_container'
                        id: '8cf2d48b4d9a443d8891897c402e972f'
                    }
                    container_lost_found_main: {
                        table: 'sp_container'
                        id: 'b705904c3d68454faeb7edcf726d88b2'
                    }
                    cuip_found_brand_colour: {
                        table: 'catalog_ui_policy'
                        id: 'ed8a3ed9122b4b969456607918c35598'
                    }
                    cuip_found_other: {
                        table: 'catalog_ui_policy'
                        id: '83f1f8d2b3744560b0113a086c1b3630'
                    }
                    cuip_lost_brand_colour: {
                        table: 'catalog_ui_policy'
                        id: 'f1b905270776454f8e966c0969b8f5cf'
                    }
                    cuip_lost_other: {
                        table: 'catalog_ui_policy'
                        id: '0abde08a755b4d82a4a2a7d6f73a7888'
                    }
                    dash_desk_decisions_by_method: {
                        table: 'par_dashboard_widget'
                        id: 'bf69fd2919bc4fccb1579acfea969c13'
                    }
                    dash_desk_disposal_review_list: {
                        table: 'par_dashboard_widget'
                        id: '8c5223dadbf94c9395643241faca9e33'
                    }
                    dash_desk_found_by_category: {
                        table: 'par_dashboard_widget'
                        id: 'd529c6da660d47249257c668ebd80547'
                    }
                    dash_desk_found_by_location: {
                        table: 'par_dashboard_widget'
                        id: 'da0f32d2597b43ab857a4c304cf3c389'
                    }
                    dash_desk_heading_queue: {
                        table: 'par_dashboard_widget'
                        id: '47fd26927f084fcb90484862610718f2'
                    }
                    dash_desk_heading_reports: {
                        table: 'par_dashboard_widget'
                        id: '1e6ff200c8e9476c85caca3a7213b8fc'
                    }
                    dash_desk_lost_by_state: {
                        table: 'par_dashboard_widget'
                        id: 'cc6cf72e0b624d969ae634a5c2c2a448'
                    }
                    dash_desk_registrations_by_state: {
                        table: 'par_dashboard_widget'
                        id: '268e0f96ff8b4d82a750c40699ac3712'
                    }
                    dash_desk_score_claims_overdue: {
                        table: 'par_dashboard_widget'
                        id: 'c2fb8325ea74457a82f42097823ef003'
                    }
                    dash_desk_score_claims_to_verify: {
                        table: 'par_dashboard_widget'
                        id: '205b1df6d01c4f038cd7d8e7a54fcd4b'
                    }
                    dash_desk_score_open_lost: {
                        table: 'par_dashboard_widget'
                        id: 'cee001bad6034b70b0b003aa78fad11a'
                    }
                    dash_desk_tab_today: {
                        table: 'par_dashboard_tab'
                        id: '797a42e7234244f2b3810fb9532c3c3e'
                    }
                    dash_lost_found_desk: {
                        table: 'par_dashboard'
                        id: '02a7e935e4c84b1bb242e4e9318dcbca'
                    }
                    demo_admin_in_desk_group: {
                        table: 'sys_user_grmember'
                        id: '28d5a23182b341d29223fa2bc1a607f7'
                    }
                    demo_claim_2001: {
                        table: 'x_2334487_lost_and_claim'
                        id: '14c17bd103944390b3ee74d3eb0f7108'
                    }
                    demo_claim_2002: {
                        table: 'x_2334487_lost_and_claim'
                        id: 'd3b98451421c42dbb8505219912a09f0'
                    }
                    demo_claim_2003: {
                        table: 'x_2334487_lost_and_claim'
                        id: '287c9d9fd7194e438d84edbfeac61aea'
                    }
                    demo_custody_2001: {
                        table: 'x_2334487_lost_and_custody_log'
                        id: '28134095b82a487089e2ce7e93931a66'
                    }
                    demo_custody_2002: {
                        table: 'x_2334487_lost_and_custody_log'
                        id: 'cfa026ba598640578972bb2831a01e4f'
                    }
                    demo_custody_2003: {
                        table: 'x_2334487_lost_and_custody_log'
                        id: '77eeedaac5bd4b879281d7525ec5fa00'
                    }
                    demo_custody_2004: {
                        table: 'x_2334487_lost_and_custody_log'
                        id: 'd519a4a4fbce4cd6b8574cbd7d88a4c8'
                    }
                    demo_found_2001: {
                        table: 'x_2334487_lost_and_found_item'
                        id: '3e6ac48e58de4cafbafb67fb653ff678'
                    }
                    demo_found_2002: {
                        table: 'x_2334487_lost_and_found_item'
                        id: '89022e095dc14e858ddb39eb2a2c6ea7'
                    }
                    demo_found_2003: {
                        table: 'x_2334487_lost_and_found_item'
                        id: '7fe98b0ee6424862b0a75c906dd92d0a'
                    }
                    demo_found_2004: {
                        table: 'x_2334487_lost_and_found_item'
                        id: 'bd0e0141ea934d52bcf888a1c60548d8'
                    }
                    demo_found_2005: {
                        table: 'x_2334487_lost_and_found_item'
                        id: '1c26f05f91bb4303950ec710d9a61209'
                    }
                    demo_found_2006: {
                        table: 'x_2334487_lost_and_found_item'
                        id: 'ef828ee2b2b345718b21cdd9f177268e'
                    }
                    demo_found_2007: {
                        table: 'x_2334487_lost_and_found_item'
                        id: '1a5eb7e982f0451b84b25cbbc16f7cb0'
                    }
                    demo_found_2008: {
                        table: 'x_2334487_lost_and_found_item'
                        id: 'a9f73fc498f44914a2ab9264543289f7'
                    }
                    demo_found_2009: {
                        table: 'x_2334487_lost_and_found_item'
                        id: '3c204d24f5544df4b7bae2252787672f'
                    }
                    demo_found_2010: {
                        table: 'x_2334487_lost_and_found_item'
                        id: '4bee83dc488341489e398dfeca928e06'
                    }
                    demo_found_2011: {
                        table: 'x_2334487_lost_and_found_item'
                        id: '2fbb566c75d1417d8db9e706485d0b96'
                    }
                    demo_found_2012: {
                        table: 'x_2334487_lost_and_found_item'
                        id: '6dce921b71ae4701818dd8efabeecf95'
                    }
                    demo_found_2013: {
                        table: 'x_2334487_lost_and_found_item'
                        id: '205f1614797d45ac86e4ab911a1241b9'
                    }
                    demo_found_2014: {
                        table: 'x_2334487_lost_and_found_item'
                        id: '9d5e40bdd05f4103bb6b0c2869c874d5'
                    }
                    demo_found_2015: {
                        table: 'x_2334487_lost_and_found_item'
                        id: '5bc854fc327a4781b76938c3c160b4a8'
                    }
                    demo_found_2016: {
                        table: 'x_2334487_lost_and_found_item'
                        id: 'f99337bcda3441c08ae720f05f82c091'
                    }
                    demo_found_2017: {
                        table: 'x_2334487_lost_and_found_item'
                        id: '2756b36e619349d69de32602be285a17'
                    }
                    demo_found_2018: {
                        table: 'x_2334487_lost_and_found_item'
                        id: '02d04bbd775e4f21ae2c218476677430'
                    }
                    demo_found_2019: {
                        table: 'x_2334487_lost_and_found_item'
                        id: 'fd353d1b372a4e5aac5b0d8d985ffe6f'
                    }
                    demo_found_2020: {
                        table: 'x_2334487_lost_and_found_item'
                        id: '4b44bcde6cd8446aa0fac02b49e8e497'
                    }
                    demo_found_2021: {
                        table: 'x_2334487_lost_and_found_item'
                        id: 'e92f3bb3a0204b53a8716d95792dde02'
                    }
                    demo_found_2022: {
                        table: 'x_2334487_lost_and_found_item'
                        id: '28b6f06ff4b14a37acadc43b0bee33a5'
                    }
                    demo_found_accessory: {
                        table: 'x_2334487_lost_and_found_item'
                        id: '596d35719c1b457489f8550ed7fdb089'
                    }
                    demo_found_book: {
                        table: 'x_2334487_lost_and_found_item'
                        id: '7f9fbf9797784adc9ce300fe4aef85c2'
                    }
                    demo_found_id_card: {
                        table: 'x_2334487_lost_and_found_item'
                        id: 'f22202efbff84733a7db99c0153d3993'
                    }
                    demo_found_keys: {
                        table: 'x_2334487_lost_and_found_item'
                        id: '3c1eedf66c094012a58997d05e919aaa'
                    }
                    demo_found_laptop: {
                        table: 'x_2334487_lost_and_found_item'
                        id: 'd582c6747a9146e7b5d739a2d351a066'
                    }
                    demo_found_wallet: {
                        table: 'x_2334487_lost_and_found_item'
                        id: 'c21ec293ff6f453b9b8993cf6fb021c3'
                    }
                    demo_lost_2001: {
                        table: 'x_2334487_lost_and_lost_item'
                        id: '5374d1a9f0d740149cdb147d17adb9bd'
                    }
                    demo_lost_2002: {
                        table: 'x_2334487_lost_and_lost_item'
                        id: 'be7f650d23b14c11bb74e95412105191'
                    }
                    demo_lost_2003: {
                        table: 'x_2334487_lost_and_lost_item'
                        id: '668b59ae1ef34192a87bf3926a08c1ba'
                    }
                    demo_lost_2004: {
                        table: 'x_2334487_lost_and_lost_item'
                        id: 'f94946db607f4557ba450258343d22dd'
                    }
                    demo_lost_2005: {
                        table: 'x_2334487_lost_and_lost_item'
                        id: '6dfe604a42994eef8d970da34a652a97'
                    }
                    demo_lost_2006: {
                        table: 'x_2334487_lost_and_lost_item'
                        id: 'd0fa60eaa8b047ed836c19a2bb67c7f5'
                    }
                    demo_lost_2007: {
                        table: 'x_2334487_lost_and_lost_item'
                        id: 'a81048ff2dc54caf9123facb6e355a18'
                    }
                    demo_lost_2008: {
                        table: 'x_2334487_lost_and_lost_item'
                        id: 'e7b04ae8a0ac4eef85628f9fd4cb2d16'
                    }
                    demo_lost_2009: {
                        table: 'x_2334487_lost_and_lost_item'
                        id: '1da3c28e90054b4597747a0ac4236114'
                    }
                    demo_lost_2010: {
                        table: 'x_2334487_lost_and_lost_item'
                        id: '11bef8e14cc648ee89d9adc30c259341'
                    }
                    demo_lost_2011: {
                        table: 'x_2334487_lost_and_lost_item'
                        id: '2a6cdb40c8104dd4879797932990cae2'
                    }
                    demo_lost_2012: {
                        table: 'x_2334487_lost_and_lost_item'
                        id: '2e8ea8859625431ab706e47480d1e980'
                    }
                    demo_lost_2013: {
                        table: 'x_2334487_lost_and_lost_item'
                        id: '2c8fc2b680b44cd5a6ddfdf18b09b013'
                    }
                    demo_lost_2014: {
                        table: 'x_2334487_lost_and_lost_item'
                        id: '17ee0c04ddcf443f83945f6272242e69'
                    }
                    demo_lost_2015: {
                        table: 'x_2334487_lost_and_lost_item'
                        id: 'e1d329908eac49e5b9af0e75e607feeb'
                    }
                    demo_lost_2016: {
                        table: 'x_2334487_lost_and_lost_item'
                        id: '7de27d4d428c49b4b8075c854afdaca8'
                    }
                    demo_lost_2017: {
                        table: 'x_2334487_lost_and_lost_item'
                        id: '2fdf8c5db92c46608f3aa019ef3b6662'
                    }
                    demo_lost_2018: {
                        table: 'x_2334487_lost_and_lost_item'
                        id: '5b862483b23e45bf94b0ee8841269a45'
                    }
                    demo_lost_bag: {
                        table: 'x_2334487_lost_and_lost_item'
                        id: '90206beebb46400faf5348d15829fe9b'
                    }
                    demo_lost_id_card: {
                        table: 'x_2334487_lost_and_lost_item'
                        id: 'f0c63db8d18f4852997bc85009a490a1'
                    }
                    demo_lost_keys: {
                        table: 'x_2334487_lost_and_lost_item'
                        id: '1ee4c6aba0ac4726b5e4b5940e7dc70d'
                    }
                    demo_lost_laptop: {
                        table: 'x_2334487_lost_and_lost_item'
                        id: '531d3ed60cf44a1d9ca2f7ab77d80949'
                    }
                    demo_lost_phone: {
                        table: 'x_2334487_lost_and_lost_item'
                        id: '61022daadefa47fd992879f0557a1a6a'
                    }
                    demo_lost_wallet: {
                        table: 'x_2334487_lost_and_lost_item'
                        id: 'f3ac20d3e25041bbad26656a13e427ee'
                    }
                    dp_claim_approver: {
                        table: 'sys_data_policy2'
                        id: '4af4b15a02304047b0349cc3d86c47f5'
                    }
                    dp_claim_approver_rule: {
                        table: 'sys_data_policy_rule'
                        id: '24982c9d9d20491e8af0f9a39e971115'
                    }
                    dp_found_returned_storage: {
                        table: 'sys_data_policy2'
                        id: '1e9cabba328f4c74a9425ccf195db6f7'
                    }
                    dp_found_returned_storage_rule: {
                        table: 'sys_data_policy_rule'
                        id: '2f1176eb4a3d4ebe9575a42ab45c49e5'
                    }
                    each_waiting_claim: {
                        table: 'sys_hub_flow_logic_instance_v2'
                        id: 'a01fa1a8e7964432a236a1d4947696c7'
                        deleted: true
                    }
                    elseif_disposal_rejected: {
                        table: 'sys_hub_flow_logic_instance_v2'
                        id: 'a610815b03804f4686220460a469b1b0'
                    }
                    event_claim_approved: {
                        table: 'sysevent_register'
                        id: '883f50b5af474559bb9b766ffc7f3b96'
                    }
                    event_claim_pickup_reminder: {
                        table: 'sysevent_register'
                        id: '63f8a1dd716a4ea0bb12e3dafaf456df'
                    }
                    event_item_ageing_alert: {
                        table: 'sysevent_register'
                        id: 'c84adb52f13e402eb7a0de345456e51f'
                    }
                    event_item_disposal_review: {
                        table: 'sysevent_register'
                        id: '6caec3306cbd42fa864d4c9792c2f96e'
                    }
                    event_match_high: {
                        table: 'sysevent_register'
                        id: 'b91afe75e49e4fd98e79b8c257f7bfb9'
                    }
                    event_registration_decided: {
                        table: 'sysevent_register'
                        id: '16f712accdbc46e69ebb7dd995623133'
                    }
                    flow_claim_approved: {
                        table: 'sys_hub_flow'
                        id: '241eeab26dad4ea8bbd7babac5e6974c'
                    }
                    flow_daily_ageing_alert: {
                        table: 'sys_hub_flow'
                        id: 'dff261f0be1c4b778728ff4f46f5ec15'
                    }
                    flow_daily_pickup_reminder: {
                        table: 'sys_hub_flow'
                        id: '6b0905a904e9490186e9e800570740a6'
                        deleted: true
                    }
                    flow_disposal_approval: {
                        table: 'sys_hub_flow'
                        id: 'c6c227ca5e0c4ccdbe620fbc40abe15a'
                    }
                    flow_retention_review: {
                        table: 'sys_hub_flow'
                        id: '46950154d592422d8e7ffc4db13566f7'
                    }
                    flow_self_registration_student: {
                        table: 'sys_hub_flow'
                        id: 'aa3ab132b50447a295edda94ae2ced37'
                    }
                    group_lf_desk: {
                        table: 'sys_user_group'
                        id: 'e5c1041f152444339454053eb5fefd34'
                    }
                    group_lf_students: {
                        table: 'sys_user_group'
                        id: '7d78d8eaaa5143b384689f35c5c53c14'
                    }
                    group_role_lf_desk: {
                        table: 'sys_group_has_role'
                        id: '211c94e6236a4129a40a7dcd31a49296'
                    }
                    group_role_lf_students: {
                        table: 'sys_group_has_role'
                        id: '3a38bbfdb13345f4be71aeb3d8da87be'
                    }
                    iea_lost_report: {
                        table: 'sysevent_in_email_action'
                        id: 'fb7e7cd93e2d4c5e93a068e149f79ef9'
                    }
                    if_disposal_approved: {
                        table: 'sys_hub_flow_logic_instance_v2'
                        id: '661ff3048c95421e88a2d45c76691a78'
                    }
                    if_has_ageing_items: {
                        table: 'sys_hub_flow_logic_instance_v2'
                        id: '8b7aa71fc03246cb8958fdb9be2200f6'
                    }
                    inst_lf_desk: {
                        table: 'sp_instance'
                        id: '63945ff98ea64e49b7e8556ee64779c3'
                        deleted: true
                    }
                    inst_lf_label: {
                        table: 'sp_instance'
                        id: '74cf3d2bc66e42b98b8d9f6f7a34d8db'
                        deleted: true
                    }
                    inst_lf_register: {
                        table: 'sp_instance'
                        id: 'bb2f398fae314c39b97f0162d6c3b674'
                        deleted: true
                    }
                    inst_lost_found_claim: {
                        table: 'sp_instance'
                        id: '6adcf71d45f746a5931ae862611dfb29'
                    }
                    inst_lost_found_hand_in: {
                        table: 'sp_instance'
                        id: '0b3b9d84451043d9a7f437e7c936f169'
                    }
                    inst_lost_found_help: {
                        table: 'sp_instance'
                        id: '711569c04412499282112abcffea374b'
                    }
                    inst_lost_found_login: {
                        table: 'sp_instance'
                        id: 'c9c7ca36504540b0a83fe24f45c90164'
                    }
                    inst_lost_found_main: {
                        table: 'sp_instance'
                        id: '49ceb520bcb04df78a66e0c0116d39b5'
                        deleted: true
                    }
                    inst_lost_found_my_claims: {
                        table: 'sp_instance'
                        id: '47de0343d79f4d229355e79551abf710'
                    }
                    inst_lost_found_my_reports: {
                        table: 'sp_instance'
                        id: '105124a8aa114647a11b26e88203d631'
                    }
                    inst_lost_found_register_link: {
                        table: 'sp_instance'
                        id: '064d79f17b584ed5b04583e8d93e2bf2'
                    }
                    inst_lost_found_report: {
                        table: 'sp_instance'
                        id: '60ed054cbbdc49c9a5e3f1c42fd85685'
                    }
                    inst_lost_found_search: {
                        table: 'sp_instance'
                        id: '3ccac66820274041a5d585415a39cf14'
                    }
                    inst_lost_found_virtual_agent: {
                        table: 'sp_instance'
                        id: '3b3b2c87e208449f8800cdfe0e29d2ba'
                    }
                    job_daily_pickup_reminder: {
                        table: 'sysauto_script'
                        id: 'c7c503adce5d439cbd7378dd86b3d525'
                    }
                    job_photo_describer: {
                        table: 'sysauto_script'
                        id: '130fae7264044958b547cc266d6d0616'
                    }
                    kb_article_claim_item: {
                        table: 'kb_knowledge'
                        id: '40c4b7437c8f48db9f7d7f6643c97fde'
                    }
                    kb_article_hand_in_found: {
                        table: 'kb_knowledge'
                        id: '7dc77d2224d549aa8fdf2fbbcbeddf92'
                    }
                    kb_article_report_lost: {
                        table: 'kb_knowledge'
                        id: 'cd8118f07d9843ab97676127f23efa89'
                    }
                    kb_lost_found_help: {
                        table: 'kb_knowledge_base'
                        id: 'c7fdbb9746954ab58eeb9b14270d7d80'
                    }
                    kb_lost_found_help_can_read: {
                        table: 'kb_uc_can_read_mtom'
                        id: '650361932cd448508470967f0a0c76ce'
                    }
                    lf_matching_agent: {
                        table: 'sn_aia_agent'
                        id: 'c375f91bc4b343dab92d231e7bda7846'
                    }
                    lf_matching_agent_acl: {
                        table: 'sys_security_acl'
                        id: '3e8dd5b1daeb45b8bd1394cb9ec42a59'
                    }
                    loc_admin_block: {
                        table: 'x_2334487_lost_and_location'
                        id: '4b6a548276c14c68b7715c82b9dc42a9'
                    }
                    loc_auditorium: {
                        table: 'x_2334487_lost_and_location'
                        id: '7cb999edcd3e4205aeeff09f4b067a5c'
                    }
                    loc_block_a: {
                        table: 'x_2334487_lost_and_location'
                        id: '52058e7f1bd04f39bcc7cb4bd4df6ca6'
                    }
                    loc_block_b_canteen: {
                        table: 'x_2334487_lost_and_location'
                        id: 'c75cb0ab93094a64a38d5c653a87d179'
                    }
                    loc_cafeteria: {
                        table: 'x_2334487_lost_and_location'
                        id: 'a2a0bb5f81994df8883a0a3e13ddcf61'
                    }
                    loc_computer_lab: {
                        table: 'x_2334487_lost_and_location'
                        id: '235448b0ba394b20ab23153ea5a4316c'
                    }
                    loc_hostel: {
                        table: 'x_2334487_lost_and_location'
                        id: '5a26370b13cb45c985923d8967896d52'
                    }
                    loc_library: {
                        table: 'x_2334487_lost_and_location'
                        id: 'beda4faeb63340be99e56875cfddb984'
                    }
                    loc_main_gate: {
                        table: 'x_2334487_lost_and_location'
                        id: 'bfbfbe0e911f4386b8f2a5741269b73d'
                    }
                    loc_parking: {
                        table: 'x_2334487_lost_and_location'
                        id: '86553abfe5304961979871d88dc0a9a5'
                    }
                    loc_sports_ground: {
                        table: 'x_2334487_lost_and_location'
                        id: '947d0106faa44d9a932d00b01e48fe50'
                    }
                    loc_workshop: {
                        table: 'x_2334487_lost_and_location'
                        id: 'a361ab6aaff24abe8400c149b1af006d'
                    }
                    lost_and_found_menu: {
                        table: 'sys_app_application'
                        id: '49203797110946d09fc8394e7ad8282d'
                    }
                    module_claims: {
                        table: 'sys_app_module'
                        id: '88755298f92447389243b8720f1e52df'
                    }
                    module_custody_log: {
                        table: 'sys_app_module'
                        id: 'ce3db610ae5e4d4d801008e7ce60b718'
                    }
                    module_desk_console: {
                        table: 'sys_app_module'
                        id: '5b6ed11c2eb64a3788bf200acaf12951'
                        deleted: true
                    }
                    module_disposal_review: {
                        table: 'sys_app_module'
                        id: 'fa8063e51f814fad95b188c09b1e0f5e'
                    }
                    module_found_items: {
                        table: 'sys_app_module'
                        id: '1cb5b339c4114ca295e711d64fdc28e6'
                    }
                    module_locations: {
                        table: 'sys_app_module'
                        id: '40a6575c91f34d528776b98dfbb53817'
                    }
                    module_lost_items: {
                        table: 'sys_app_module'
                        id: 'a7968aa26639491e83068f5573781cc3'
                    }
                    module_match_suggestions: {
                        table: 'sys_app_module'
                        id: 'dde7dfce82fe46b4aa528484009502d5'
                    }
                    module_portal: {
                        table: 'sys_app_module'
                        id: '2a0054483db1409e841b85c7a449ce08'
                    }
                    module_queue_claims: {
                        table: 'sys_app_module'
                        id: '55d4258baefd40b4819252d04fe153af'
                    }
                    module_queue_found_items: {
                        table: 'sys_app_module'
                        id: '6d98170c8a8c4f468b26bbb594c18057'
                    }
                    module_registrations: {
                        table: 'sys_app_module'
                        id: 'ce8c1ce9f4c246fdb094f6405eadefd6'
                    }
                    notif_ageing_alert_desk: {
                        table: 'sysevent_email_action'
                        id: 'bf14be138ad2409b9f08239df746478d'
                    }
                    notif_claim_approved: {
                        table: 'sysevent_email_action'
                        id: 'abab75ca06d84c55b5d9f5f3d06c723b'
                    }
                    notif_claim_completed_owner: {
                        table: 'sysevent_email_action'
                        id: '3785f1d40fd5438fbf3a9046bd05005f'
                    }
                    notif_claim_pickup_reminder: {
                        table: 'sysevent_email_action'
                        id: 'bb54bb2893534cdc9d1012e2967f7f0d'
                    }
                    notif_claim_rejected_owner: {
                        table: 'sysevent_email_action'
                        id: 'c6307dd44cfd4525ada1e7169fcfa5f7'
                    }
                    notif_claim_submitted_desk: {
                        table: 'sysevent_email_action'
                        id: '85c30c8a44f84405be5c7de96b845525'
                    }
                    notif_disposal_review_desk: {
                        table: 'sysevent_email_action'
                        id: 'b13544c09b174c76a93e6b8bf5b14a85'
                    }
                    notif_found_item_stored: {
                        table: 'sysevent_email_action'
                        id: '74301fd0d8044440a9b1b4062b96ffbb'
                    }
                    notif_high_match: {
                        table: 'sysevent_email_action'
                        id: 'c62d59f1939d40e284fac86e10c1fd43'
                    }
                    notif_high_match_desk: {
                        table: 'sysevent_email_action'
                        id: '8d3d771b7a174a00ad65c7d8a2cdb23d'
                    }
                    notif_lost_report_received: {
                        table: 'sysevent_email_action'
                        id: '9de5d27bf8974dc7923956a587150979'
                    }
                    notif_match_accepted: {
                        table: 'sysevent_email_action'
                        id: 'b4bdc8de1aad49249c266e3f928bae10'
                    }
                    notif_match_rejected_owner: {
                        table: 'sysevent_email_action'
                        id: '7e8df007874342a6a3da0854b455616d'
                    }
                    notif_registration_approved: {
                        table: 'sysevent_email_action'
                        id: '6e1f984ac58b434ebba24f93f11d5373'
                    }
                    notif_registration_received_desk: {
                        table: 'sysevent_email_action'
                        id: 'fecb8e97527846d7944e24d4899d3909'
                    }
                    notif_registration_rejected: {
                        table: 'sysevent_email_action'
                        id: '2f10a3f649ff46d4a1d02e670a45a824'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '642bc4b1ed7343fd8e1a52542a163d3c'
                    }
                    portal_lost_found: {
                        table: 'sp_portal'
                        id: 'a0b279e90e6141cf96179710679ea450'
                    }
                    prop_ai_api_key: {
                        table: 'sys_properties'
                        id: '74cd38b1d7ca4dabb423e900aa980e91'
                        deleted: true
                    }
                    prop_ai_enabled: {
                        table: 'sys_properties'
                        id: '87171b3e87b441bd9632b60831ba3dcf'
                        deleted: true
                    }
                    prop_ai_endpoint: {
                        table: 'sys_properties'
                        id: '3090a697675e45dc928560cfe6d79c0a'
                        deleted: true
                    }
                    prop_ai_max_candidates: {
                        table: 'sys_properties'
                        id: '850df3658a5b4778b50563a3c2e651d0'
                        deleted: true
                    }
                    prop_ai_min_rule_score: {
                        table: 'sys_properties'
                        id: 'f254ce6d7eaf4d79b5608fd237289830'
                        deleted: true
                    }
                    prop_ai_model: {
                        table: 'sys_properties'
                        id: '3b94e31d2a924bf2a4aa794c7a3b15d5'
                        deleted: true
                    }
                    prop_ai_use_photos: {
                        table: 'sys_properties'
                        id: 'fc45e9811cbe4245854a69e55a6f7667'
                        deleted: true
                    }
                    prop_ai_weight: {
                        table: 'sys_properties'
                        id: '021d1e4962224400a0c50e7b78bc569f'
                    }
                    prop_desk_phone_number: {
                        table: 'sys_properties'
                        id: 'feefb315d25c451fa4f7555e854964ad'
                        deleted: true
                    }
                    prop_openwa_api_key: {
                        table: 'sys_properties'
                        id: '65622819397b48f6a2b30c034fcfd1e7'
                        deleted: true
                    }
                    prop_openwa_api_url: {
                        table: 'sys_properties'
                        id: 'a5cedb3ded8c415cb11492a601d158ec'
                        deleted: true
                    }
                    prop_openwa_enabled: {
                        table: 'sys_properties'
                        id: 'a4367b8bbeab42afa45100e211295bca'
                        deleted: true
                    }
                    prop_openwa_session_id: {
                        table: 'sys_properties'
                        id: 'b706910aca11462bacf964e4d9b2e76d'
                        deleted: true
                    }
                    prop_reg_allowed_domains: {
                        table: 'sys_properties'
                        id: '009b18d6aaa44468a02a6e42ba1039f2'
                    }
                    prop_reg_country_code: {
                        table: 'sys_properties'
                        id: 'a4f41d52d0a94a08a7e4bc54bdb84cb1'
                    }
                    prop_reg_max_per_hour: {
                        table: 'sys_properties'
                        id: '4d4e6bb3868c415a9527da927eb577cd'
                    }
                    prop_retention_extension_days: {
                        table: 'sys_properties'
                        id: '5f32d3e6b0c9404693d944518155b6c0'
                    }
                    prop_retention_purge_enabled: {
                        table: 'sys_properties'
                        id: 'b6d73cdf614241f48ec916cf55d14469'
                        deleted: true
                    }
                    prop_review_target_hours: {
                        table: 'sys_properties'
                        id: 'a3e6596dd3354d788acf765e3aa0ba00'
                    }
                    prop_twilio_account_sid: {
                        table: 'sys_properties'
                        id: 'cbcc57bad27547ada967e0cca0be83d9'
                        deleted: true
                    }
                    prop_twilio_auth_token: {
                        table: 'sys_properties'
                        id: '397f968aaae2483ba066e5a83e957940'
                        deleted: true
                    }
                    prop_twilio_enabled: {
                        table: 'sys_properties'
                        id: 'ab5dacd180ef4531b1346218d773cc4a'
                        deleted: true
                    }
                    prop_twilio_from_number: {
                        table: 'sys_properties'
                        id: '2893fa42198b43009a19b2b03248ca47'
                        deleted: true
                    }
                    prop_whatsapp_provider: {
                        table: 'sys_properties'
                        id: '1397e3d232ab4b4483997f52a3beb3e8'
                        deleted: true
                    }
                    prop_whatsapp_webhook_secret: {
                        table: 'sys_properties'
                        id: 'ccec5a742826439391a52972ce47e175'
                        deleted: true
                    }
                    report_disposal_review: {
                        table: 'sys_report'
                        id: 'f99a54627bf64175be969f41e7cfbe99'
                    }
                    report_found_by_category: {
                        table: 'sys_report'
                        id: '0c0f7ae733cb44f0819c757e3848da2b'
                    }
                    report_found_by_location: {
                        table: 'sys_report'
                        id: '66b45e6e2f39455d8a47ce2f03b06458'
                    }
                    report_lost_by_state: {
                        table: 'sys_report'
                        id: '62bd513f44a9408daef81069ef154b64'
                    }
                    report_match_decisions: {
                        table: 'sys_report'
                        id: '7c2798b2987f4e93abbb6079526e762f'
                    }
                    report_registrations: {
                        table: 'sys_report'
                        id: 'f9f101224a924c29b588a51cb9e55bbb'
                    }
                    route_whatsapp_inbound: {
                        table: 'sys_ws_operation'
                        id: '2dabac76a02f4422b66ec970115f9b0e'
                        deleted: true
                    }
                    row_lf_desk: {
                        table: 'sp_row'
                        id: 'cf4c4c649fda40dbb29d0190c9ac884d'
                        deleted: true
                    }
                    row_lf_label: {
                        table: 'sp_row'
                        id: '995169733f6e4c15b08bb6ec375cbd07'
                        deleted: true
                    }
                    row_lf_register: {
                        table: 'sp_row'
                        id: 'ebfdec6c08b7460b96e709a7e5b58821'
                        deleted: true
                    }
                    row_lost_found_actions: {
                        table: 'sp_row'
                        id: '0c48827c296a44119ad3c0516bfa72d4'
                    }
                    row_lost_found_help: {
                        table: 'sp_row'
                        id: '697677a9d5eb4d6aaedeef7fd20dd658'
                    }
                    row_lost_found_login: {
                        table: 'sp_row'
                        id: '87d8e158746744d7b49cc4146ae534c6'
                    }
                    row_lost_found_main: {
                        table: 'sp_row'
                        id: '55ea36128f8640c4a8ad05a97b52c838'
                        deleted: true
                    }
                    row_lost_found_mine: {
                        table: 'sp_row'
                        id: '59528de428ed447fa7b92fd37318a0a0'
                    }
                    row_lost_found_search: {
                        table: 'sp_row'
                        id: '2547b2d7d9be4e399bb6ef12e51ec4db'
                    }
                    rp_claim_found_item: {
                        table: 'sc_cat_item_producer'
                        id: '3826ca175a7849b28aa4c10fcf90eabb'
                    }
                    rp_hand_in_found_item: {
                        table: 'sc_cat_item_producer'
                        id: 'd70c8d5f44864dfeb3f47545e762a33d'
                    }
                    rp_report_lost_item: {
                        table: 'sc_cat_item_producer'
                        id: '7c8417477da040b99cf66170914c9826'
                    }
                    sc_catalog_lost_found: {
                        table: 'sc_catalog'
                        id: '9b382b11c780484faac9db1209479f17'
                    }
                    sc_category_lost_found: {
                        table: 'sc_category'
                        id: 'be55c20a3a84486885d9852486be0017'
                    }
                    si_claim_qualifier: {
                        table: 'sys_script_include'
                        id: '5307210df01a4eb0806136270f54420f'
                    }
                    'src_server_ai_photo-describer_ts': {
                        table: 'sys_module'
                        id: '8b4395cd1a8c4a6eba286d3d5ed6e4a3'
                    }
                    'src_server_ai-agent_match-tools_ts': {
                        table: 'sys_module'
                        id: 'b0363a0950bb4f1bb4e005c6e7ac1d27'
                    }
                    'src_server_business-rules_ai-matcher_ts': {
                        table: 'sys_module'
                        id: '22e3eaf545e54d7b90d43e1148961398'
                        deleted: true
                    }
                    'src_server_business-rules_async-whatsapp-notifications_ts': {
                        table: 'sys_module'
                        id: 'bb579c921772401eb05886b9aecc8464'
                        deleted: true
                    }
                    'src_server_business-rules_cascade-delete-matches_ts': {
                        table: 'sys_module'
                        id: '9bbb271223e44df188f40ce1f1bf60cb'
                    }
                    'src_server_business-rules_category-detect_ts': {
                        table: 'sys_module'
                        id: 'f6c8c8c0432846509f739257ca6259af'
                    }
                    'src_server_business-rules_claim-state-change_ts': {
                        table: 'sys_module'
                        id: '1092e0fccc3a42d3a1972406b7332b8f'
                    }
                    'src_server_business-rules_claim-validation_ts': {
                        table: 'sys_module'
                        id: 'b228780c791449dbac9c2f3def946951'
                    }
                    'src_server_business-rules_custody-log-immutable_ts': {
                        table: 'sys_module'
                        id: '237b97b75c384623b14f25ab3ebc8119'
                    }
                    'src_server_business-rules_desk-routing_ts': {
                        table: 'sys_module'
                        id: 'e99943d946d343aa84f1be8b2f264681'
                    }
                    'src_server_business-rules_events_ts': {
                        table: 'sys_module'
                        id: '6163efa97633488381cd2d0f95320115'
                    }
                    'src_server_business-rules_found-item-lifecycle_ts': {
                        table: 'sys_module'
                        id: 'fbae930465704d9ea8404fe9560a0204'
                    }
                    'src_server_business-rules_future-date-guard_ts': {
                        table: 'sys_module'
                        id: 'ce193dde77d54690a8c37943c131dcf6'
                    }
                    'src_server_business-rules_match-accepted_ts': {
                        table: 'sys_module'
                        id: '2ff39d1fa02041b58d83d70a0ba540ea'
                    }
                    'src_server_business-rules_match-high-event_ts': {
                        table: 'sys_module'
                        id: 'df3024be0b2f4649b26010ca3c3c5c97'
                    }
                    'src_server_business-rules_match-review-stamp_ts': {
                        table: 'sys_module'
                        id: '209dc2b6d8ef48d69031f4da2ec58f67'
                    }
                    'src_server_business-rules_match-transition-guard_ts': {
                        table: 'sys_module'
                        id: '7aa73106bd834d5caf229525aa75e73e'
                    }
                    'src_server_business-rules_process-found-item_ts': {
                        table: 'sys_module'
                        id: 'e5a4dda77fa14536a56ebe6666ffa4ee'
                    }
                    'src_server_business-rules_registration_ts': {
                        table: 'sys_module'
                        id: '72bb159747ce4536890b06589e886f39'
                    }
                    'src_server_business-rules_score-lost-item_ts': {
                        table: 'sys_module'
                        id: '2179ea81d6044192add6f85a0bbc1172'
                    }
                    'src_server_business-rules_scoring-engine_ts': {
                        table: 'sys_module'
                        id: 'a1b0d6318fd246a1a9d0bd2b6170bfb5'
                    }
                    'src_server_catalog_record-producers_ts': {
                        table: 'sys_module'
                        id: '5bdd4741539f4c378b4fa316392fb901'
                    }
                    'src_server_email_lost-report-email_ts': {
                        table: 'sys_module'
                        id: 'b4dfe8932b5a48a899552155d474e63d'
                    }
                    'src_server_integrations_twilio-service_ts': {
                        table: 'sys_module'
                        id: '97bb3cb0b2dd41bfae0f228635940e0d'
                        deleted: true
                    }
                    'src_server_integrations_whatsapp-webhook-handler_ts': {
                        table: 'sys_module'
                        id: 'a466097a8cd34872b6108687e95caf0f'
                        deleted: true
                    }
                    'src_server_scheduled_pickup-reminder_ts': {
                        table: 'sys_module'
                        id: '8573f5c8898a4855ba56269acd6a8a27'
                    }
                    'src_server_script-includes_ClaimQualifier_server_js': {
                        table: 'sys_module'
                        id: '56cbbfab5c744ed1b0caa459f394609b'
                    }
                    trig_claim_approved: {
                        table: 'sys_hub_trigger_instance_v2'
                        id: 'f94ea369789648ef9a055520575ea798'
                    }
                    trig_daily_ageing: {
                        table: 'sys_hub_trigger_instance_v2'
                        id: 'b06704ad2b914c5eb2dceb6a671ef712'
                    }
                    trig_daily_pickup_reminder: {
                        table: 'sys_hub_trigger_instance_v2'
                        id: 'ee456c73f617494ca2c8e5f939292d26'
                        deleted: true
                    }
                    trig_disposal_review: {
                        table: 'sys_hub_trigger_instance_v2'
                        id: 'ebdbc5165e3d44e2ab76485fda65aa87'
                    }
                    trig_retention_daily: {
                        table: 'sys_hub_trigger_instance_v2'
                        id: 'eb634f121f4d41bbb32a584c26721bfc'
                    }
                    trig_self_registration_processed: {
                        table: 'sys_hub_trigger_instance_v2'
                        id: '1e5b7e7928cd4541846d7810161eb1ca'
                    }
                    uc_lost_found_users: {
                        table: 'user_criteria'
                        id: 'ec942e5959644724a47e4a1c87fc60b1'
                    }
                    uia_match_accept: {
                        table: 'sys_ui_action'
                        id: 'a03992302d394f7a90a563dacc3c1713'
                    }
                    uia_match_reject: {
                        table: 'sys_ui_action'
                        id: 'beb9e9337c8f4149bbf1cf3d7c8f0eab'
                    }
                    whatsapp_inbound_api: {
                        table: 'sys_ws_definition'
                        id: '8437529cbe2a4717b2ef91857e51170e'
                        deleted: true
                    }
                    widget_lf_desk: {
                        table: 'sp_widget'
                        id: 'cd550c3c9a834bc5bd685fb381de3815'
                        deleted: true
                    }
                    widget_lf_label: {
                        table: 'sp_widget'
                        id: 'e9c9ff9e208c43dbaac923d819211a7f'
                        deleted: true
                    }
                    widget_lf_register: {
                        table: 'sp_widget'
                        id: '47485954be874e498a502db63033ca47'
                        deleted: true
                    }
                    widget_lost_found_main: {
                        table: 'sp_widget'
                        id: 'ec5f4d9ecc27405e9c2da231cc02d0df'
                        deleted: true
                    }
                    ws_app_claims_handover: {
                        table: 'sys_ux_applicability_m2m_list'
                        id: '5e867fdb3e8e47cdb9eaf0307bef25e6'
                    }
                    ws_app_claims_verify: {
                        table: 'sys_ux_applicability_m2m_list'
                        id: 'bd282da107054403922901e7c3e0ac7c'
                    }
                    ws_app_found_disposal: {
                        table: 'sys_ux_applicability_m2m_list'
                        id: '9db186255b3e46fcacb358bbba950fb3'
                    }
                    ws_app_found_dropoff: {
                        table: 'sys_ux_applicability_m2m_list'
                        id: '72937b04707f4d4890e98f2dfc6a018a'
                    }
                    ws_app_found_my_group: {
                        table: 'sys_ux_applicability_m2m_list'
                        id: '85ac3f8200d84ad5a8e5205a9b354942'
                    }
                    ws_app_found_stored: {
                        table: 'sys_ux_applicability_m2m_list'
                        id: 'b2b858622f4d44e89f08620d164e3417'
                    }
                    ws_app_lost_open: {
                        table: 'sys_ux_applicability_m2m_list'
                        id: '4511a484b6084ef693a9734e7dad9f41'
                    }
                    ws_app_matches_suggested: {
                        table: 'sys_ux_applicability_m2m_list'
                        id: '2e1c2b7cfb454f2390ad1e436e249eee'
                    }
                    ws_cat_claims: {
                        table: 'sys_ux_list_category'
                        id: '96aeb840b167418c93d8254c9387ddd9'
                    }
                    ws_cat_found: {
                        table: 'sys_ux_list_category'
                        id: '7a9897995a734c0ba960372769340e14'
                    }
                    ws_cat_lost: {
                        table: 'sys_ux_list_category'
                        id: '304ceb34a8cd44859a6f358aacfe2d28'
                    }
                    ws_cat_matches: {
                        table: 'sys_ux_list_category'
                        id: '9ae18c0c817e41d986289b9526f4fc6e'
                    }
                    ws_desk_applicability: {
                        table: 'sys_ux_applicability'
                        id: '5f6914173cde46efa0de278470b76a14'
                    }
                    ws_desk_list_config: {
                        table: 'sys_ux_list_menu_config'
                        id: '3a020b60491e4ffa83645cb7a4893741'
                    }
                    ws_list_claims_handover: {
                        table: 'sys_ux_list'
                        id: '26c4d30b5d254eba99c5c6e657c59e07'
                    }
                    ws_list_claims_verify: {
                        table: 'sys_ux_list'
                        id: '0c21fbb2b9f949cdaea37ec8e50c48d9'
                    }
                    ws_list_found_disposal: {
                        table: 'sys_ux_list'
                        id: 'ce05fddd489c4d83a6050610ab756712'
                    }
                    ws_list_found_dropoff: {
                        table: 'sys_ux_list'
                        id: 'af2edeb908ba4c5d89a9f8a2c320075c'
                    }
                    ws_list_found_my_group: {
                        table: 'sys_ux_list'
                        id: '4c8c0661ce11412cac9d8f60f237190d'
                    }
                    ws_list_found_stored: {
                        table: 'sys_ux_list'
                        id: '8b68efc8ad114741870ac51b5c5417b5'
                    }
                    ws_list_lost_open: {
                        table: 'sys_ux_list'
                        id: '3401e37340054626b284a843f09b6c97'
                    }
                    ws_list_matches_suggested: {
                        table: 'sys_ux_list'
                        id: '69a027fc56c94f75a1395010391a8799'
                    }
                    ws_lost_found_desk: {
                        table: 'sys_ux_page_registry'
                        id: '4e63656ae7f6430495877cc28d5be626'
                    }
                    ws_lost_found_desk_route: {
                        table: 'sys_security_acl'
                        id: '93b470ed0f564a63b119fc62982a866f'
                    }
                    ws_lost_found_desk_sys_ux_app_config_workspace: {
                        table: 'sys_ux_app_config'
                        id: '5d220fbc91f64186b848b7790c85b2ec'
                    }
                    ws_lost_found_desk_sys_ux_app_route_home: {
                        table: 'sys_ux_app_route'
                        id: '10e8e6de4a2740448349e5751c38f441'
                    }
                    ws_lost_found_desk_sys_ux_app_route_list: {
                        table: 'sys_ux_app_route'
                        id: '35e07e03aeef437fa973b81e02754b3a'
                    }
                    ws_lost_found_desk_sys_ux_app_route_record: {
                        table: 'sys_ux_app_route'
                        id: 'a6191140b3d94e9dab3e72d30e16a03e'
                    }
                    'ws_lost_found_desk_sys_ux_app_route_simple-list': {
                        table: 'sys_ux_app_route'
                        id: 'cee70b6bb47c4bcb8e200479159f8b1c'
                    }
                    ws_lost_found_desk_sys_ux_macroponent_record: {
                        table: 'sys_ux_macroponent'
                        id: 'd9b2af6ff51a4c628be2a64a7c9e39a1'
                    }
                    ws_lost_found_desk_sys_ux_page_property_chrome_footer: {
                        table: 'sys_ux_page_property'
                        id: '2a1e8c90057e4c1abd215039a7d274b2'
                    }
                    ws_lost_found_desk_sys_ux_page_property_chrome_header: {
                        table: 'sys_ux_page_property'
                        id: '67b6bee9191f43a7a5d3a025935d0835'
                    }
                    ws_lost_found_desk_sys_ux_page_property_chrome_tab: {
                        table: 'sys_ux_page_property'
                        id: '0c86cbaa0a56415fa0116a6ee049b462'
                    }
                    ws_lost_found_desk_sys_ux_page_property_chrome_toolbar: {
                        table: 'sys_ux_page_property'
                        id: '311d06078bbe49c7962cbeaf0ec55441'
                    }
                    ws_lost_found_desk_sys_ux_page_property_listConfigId: {
                        table: 'sys_ux_page_property'
                        id: 'f443b973d4694cecb798500fd23708ee'
                    }
                    ws_lost_found_desk_sys_ux_page_property_view: {
                        table: 'sys_ux_page_property'
                        id: '57ff6cd2c4124ceb83b1826068c33b59'
                    }
                    ws_lost_found_desk_sys_ux_page_property_wbApplicabilityConfigId: {
                        table: 'sys_ux_page_property'
                        id: 'ab67b082c25b42f79381157e27097e42'
                    }
                    ws_lost_found_desk_sys_ux_registry_m2m_category_unifiedNav: {
                        table: 'sys_ux_registry_m2m_category'
                        id: 'e6f4459e41e042bdb3ae498115401673'
                    }
                    ws_lost_found_desk_sys_ux_screen_home: {
                        table: 'sys_ux_screen'
                        id: '9aa55acb22e64339a99b208d106afc59'
                    }
                    ws_lost_found_desk_sys_ux_screen_list: {
                        table: 'sys_ux_screen'
                        id: '50ce7443d4aa49b8bde18b0b7a5e22df'
                    }
                    ws_lost_found_desk_sys_ux_screen_record: {
                        table: 'sys_ux_screen'
                        id: 'b9492daed34844dabd20e294a76222f5'
                    }
                    'ws_lost_found_desk_sys_ux_screen_simple-list': {
                        table: 'sys_ux_screen'
                        id: 'e77ae467c9014f87aa17f65674c28ae3'
                    }
                    ws_lost_found_desk_sys_ux_screen_type_home: {
                        table: 'sys_ux_screen_type'
                        id: '8926fd0a546040e8b4bb616a77b593e8'
                    }
                    ws_lost_found_desk_sys_ux_screen_type_list: {
                        table: 'sys_ux_screen_type'
                        id: 'f1c1c383f8db452dbbbf31b4eab497cf'
                    }
                    ws_lost_found_desk_sys_ux_screen_type_record: {
                        table: 'sys_ux_screen_type'
                        id: '7f14609e0b8543bc98f7d9414dbee559'
                    }
                    'ws_lost_found_desk_sys_ux_screen_type_simple-list': {
                        table: 'sys_ux_screen_type'
                        id: '3621ee754b9f412eae96597701aaf7f1'
                    }
                    xsp_kb_knowledge_read: {
                        table: 'sys_scope_privilege'
                        id: '7bb0053329154898865e41f227f27f1c'
                    }
                    xsp_sys_user_create: {
                        table: 'sys_scope_privilege'
                        id: '13efe8c87c314a93ac14467eac630f20'
                    }
                    xsp_sys_user_grmember_create: {
                        table: 'sys_scope_privilege'
                        id: '84dda2f388da4c8593467d6e4ffdedf5'
                    }
                    xsp_sys_user_grmember_read: {
                        table: 'sys_scope_privilege'
                        id: '4476ebcadc084cf284c812855172a5b5'
                    }
                    xsp_sys_user_group_read: {
                        table: 'sys_scope_privilege'
                        id: 'a47e3a0dccd945b0944520081dd8664c'
                    }
                    xsp_sys_user_read: {
                        table: 'sys_scope_privilege'
                        id: '1aa1b2230de6411196750f0a2bad37df'
                    }
                    xsp_sys_user_write: {
                        table: 'sys_scope_privilege'
                        id: '7ac3b13e7672435da15b9ccd7a5376a1'
                    }
                    xsp_sysapproval_approver_read: {
                        table: 'sys_scope_privilege'
                        id: '1a2192d94fc844e5b362e78508f008e6'
                    }
                    xsp_sysapproval_approver_write: {
                        table: 'sys_scope_privilege'
                        id: '64f1d25b088d46c0ba039adcc022511e'
                    }
                }
                composite: [
                    {
                        table: 'sys_dictionary'
                        id: '00120231b48c4a5eaea47a01d36fd0a0'
                        key: {
                            name: 'x_2334487_lost_and_registration'
                            element: 'user'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '00d8317d3d0d4e1db469c31c50189da4'
                        key: {
                            name: 'x_2334487_lost_and_registration'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '019087257039428691215b7b419d6850'
                        key: {
                            name: 'x_2334487_lost_and_location'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '019f5c672c7f40a78de2edb5b82b57e0'
                        key: {
                            sys_security_acl: '65ed8715cfbb428685a2cd5e7ae82f70'
                            sys_user_role: {
                                id: 'b00b9fac8dc74dae9214bc9d96ee6d32'
                                key: {
                                    name: 'x_2334487_lost_and.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '01acc2ec77914f3ba56d173f9456ee35'
                        key: {
                            sys_security_acl: 'bc83773c3a0b46088e4437542149654a'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '01d360f93ab64a8baca20c1cdaee0b3b'
                        key: {
                            sys_ui_section: {
                                id: '58e456e40e3d4b80bfae83a2bce1fc8e'
                                key: {
                                    name: 'x_2334487_lost_and_claim'
                                    caption: 'Claim Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'number'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '022397bd14884b708b74001d60d6cf26'
                        key: {
                            name: 'x_2334487_lost_and_match'
                            element: 'lost_item'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '02556ed658b143ec9bfe802cf5dffd45'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'category'
                            value: 'id_card'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'item_option_new'
                        id: '02b43e55fb5b4ceba9f1008a5d27ccb5'
                        key: {
                            cat_item: 'd70c8d5f44864dfeb3f47545e762a33d'
                            variable_set: 'NULL'
                            name: 'found_where'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '02ce2fa3a0644321b325f46a6acb03f9'
                        key: {
                            sys_security_acl: 'eb8613d1d46d4615ae9388288cebdfcb'
                            sys_user_role: {
                                id: '99f3114296944914992c6ba51250f687'
                                key: {
                                    name: 'x_2334487_lost_and.lost_found_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '02eea4c0ab8a45edae5dfdcc8ce3f275'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            element: 'matched_on'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '03d92778d5ba49fbb8ebebabe6901ee2'
                        key: {
                            document_key: '6a9c7d7920cb4548bc1d6687b0574782'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '0464fc885d494a5387457a5929dbc304'
                        key: {
                            document_key: 'b3f0ecdd43b040fcad1d7b465b972efc'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '0518502e3839466aadde63dc787132fe'
                        key: {
                            document_key: '1005965d12174bff9be1fc9969b879c1'
                            variable: '915990ab531000109e02ddeeff7b12f8'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0643b3c216eb47b9af7cdd07c0d20781'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            element: 'ai_photo_description'
                            language: 'en'
                        }
                    },
                    {
                        table: 'question_choice'
                        id: '06b3ae7698354743ad5f8960e7970fa5'
                        key: {
                            question: {
                                id: '43d90220a74845f88a5bb9561b21d96a'
                                key: {
                                    cat_item: 'd70c8d5f44864dfeb3f47545e762a33d'
                                    variable_set: 'NULL'
                                    name: 'found_category'
                                }
                            }
                            value: 'laptop'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '0722981e519c460e9f5575ebbc6e6741'
                        key: {
                            name: 'x_2334487_lost_and_match'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '0751d25b9de343b59879e2ff6d0b1983'
                        key: {
                            sys_security_acl: '8027cf39e7b04773a88965f9dda9b42e'
                            sys_user_role: {
                                id: '99f3114296944914992c6ba51250f687'
                                key: {
                                    name: 'x_2334487_lost_and.lost_found_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '078f7d6119024410a01908e9f50e10c6'
                        key: {
                            sys_ui_section: {
                                id: 'ce82872a8c8a4fbdb6256191996c968b'
                                key: {
                                    name: 'x_2334487_lost_and_custody_log'
                                    caption: 'Custody Log Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'timestamp'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '07a1bb898d5e4e28a4c088d7d158c020'
                        key: {
                            sys_security_acl: '62635d1f910c4c79a4f615afb98202fd'
                            sys_user_role: {
                                id: '99f3114296944914992c6ba51250f687'
                                key: {
                                    name: 'x_2334487_lost_and.lost_found_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '082fbe7c07c740149bd3f98111b86bca'
                        key: {
                            name: 'x_2334487_lost_and_registration'
                            element: 'rejection_reason'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '0839ae34c6be41b1bbc6c90af36f55f2'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            element: 'category'
                            value: 'phone'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '08474a39aa104d3585d554d61ed6dedd'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            element: 'state'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '0892ad4bb0ab479c888a7e134bc7f5a2'
                        key: {
                            sys_security_acl: '8774659ed3c54d1681acf0326c9ae007'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '089f0830d26045fc93730664c1c11c7f'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'ai_photo_status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '08b27c276e164bae910378a8bc5b31d7'
                        key: {
                            document_key: 'c982721964a542abb369e2d0082952f6'
                            variable: '52ed1e5b5360220002c6435723dc3421'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '08e8178e6ff24c3eb475e3ac49f724c8'
                        key: {
                            sys_security_acl: '42e060c15dc7496d9397781e75e22668'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '093265c5e5614654b6f5790f5e1d9be4'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            element: 'category'
                            value: 'wallet'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '09ddc2bc9b8a4fa393d3f2acdfd0dbcc'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'ai_photo_status'
                            value: 'error'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '09edf958b69f4d14ade75b5d6d21d3b6'
                        key: {
                            document_key: '37ec85330def4f0196d65d2a3dd327ab'
                            variable: '46dbcb535320220002c6435723dc3409'
                        }
                    },
                    {
                        table: 'question_choice'
                        id: '0ac725077b7241b78b6d0952e0af9c4d'
                        key: {
                            question: {
                                id: '5e060574797b4a23b623e00d64c27e43'
                                key: {
                                    cat_item: '7c8417477da040b99cf66170914c9826'
                                    variable_set: 'NULL'
                                    name: 'lost_category'
                                }
                            }
                            value: 'wallet'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '0acd85c000e146c498ed994e27c896c0'
                        key: {
                            sys_security_acl: '0db97bf285c94b0a84b00ca0727f8023'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0acffed0bf6841539a3a8b29bd7827c2'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'disposal_method'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '0ae090281d0e4f29aed75e5a705be5ab'
                        key: {
                            sys_security_acl: 'd374a438c2be4ff7827b7b760fce4f38'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '0ae2fe21a1de43baa30e14ceb44b11ba'
                        key: {
                            sys_security_acl: '31bdff60221b4a3592a9b95a3672fb3d'
                            sys_user_role: {
                                id: '99f3114296944914992c6ba51250f687'
                                key: {
                                    name: 'x_2334487_lost_and.lost_found_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '0b252dda434640d7be72b628d9f674ae'
                        key: {
                            sys_security_acl: '5fe3be8c4a6f45cd9a52013a535c0e65'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '0b2d24a83459497f8bf3f36f90f5351e'
                        key: {
                            sys_security_acl: '93b470ed0f564a63b119fc62982a866f'
                            sys_user_role: {
                                id: 'b00b9fac8dc74dae9214bc9d96ee6d32'
                                key: {
                                    name: 'x_2334487_lost_and.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '0b2db6c21d2b45f1a21dba70f1ed8066'
                        key: {
                            sys_security_acl: 'c73a93f2d58d4ab1a0302d100fd289c9'
                            sys_user_role: {
                                id: '99f3114296944914992c6ba51250f687'
                                key: {
                                    name: 'x_2334487_lost_and.lost_found_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0c2f5e316e924fe7823699d17652663c'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            element: 'wa_phone'
                        }
                    },
                    {
                        table: 'item_option_new'
                        id: '0c5528379f364e65a953e581f8070087'
                        key: {
                            cat_item: 'd70c8d5f44864dfeb3f47545e762a33d'
                            variable_set: 'NULL'
                            name: 'found_other'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '0c6f1d460c794435988d5dd9d80e1170'
                        key: {
                            sys_ui_section: {
                                id: '1551103e41684fb9ae97fc18fbbe5896'
                                key: {
                                    name: 'x_2334487_lost_and_match'
                                    caption: 'Match Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'scoring_method'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0ca2538c805142448b78cda31110371e'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            element: 'last_seen_location'
                        }
                    },
                    {
                        table: 'par_dashboard_permission'
                        id: '0d80d48ad4274dda8408548ab19ac87d'
                        key: {
                            dashboard: '02a7e935e4c84b1bb242e4e9318dcbca'
                            user: 'NULL'
                            group: 'NULL'
                            role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '0d8fda7e3d6643dd8a1e0df41451dc79'
                        key: {
                            sys_security_acl: '24c3fcf6e47c4d30b5d8f669743c104d'
                            sys_user_role: {
                                id: 'b3e8d5c21dfb49368c74983153ab5800'
                                key: {
                                    name: 'x_2334487_lost_and.security'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '0dd889d550e8401cbb4b8b65f56a7606'
                        key: {
                            sys_security_acl: 'b0f0b2f6d090482fafd9b69d8d690b20'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '0e307ad9c67d4163b8ceaeaec4daee2e'
                        key: {
                            document_key: 'eaefcd0f982e4909bce1321afa3e35db'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '0e6d63afe109469a8ab92e0ac6d4f7a9'
                        key: {
                            sys_security_acl: 'a18148bf9ac64f70b9a70bc352c020ff'
                            sys_user_role: {
                                id: '99f3114296944914992c6ba51250f687'
                                key: {
                                    name: 'x_2334487_lost_and.lost_found_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '0ec92daae66f476bbd866e1f372a9933'
                        key: {
                            document_key: 'eaefcd0f982e4909bce1321afa3e35db'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '0ee46538b3ca4731bc455224f4d9f201'
                        key: {
                            sys_security_acl: '71f8d4acec68442aa13a019ca8dda0df'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0f7832b9915a40b683c56753a5a55175'
                        key: {
                            name: 'x_2334487_lost_and_custody_log'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '0fed42908db14cf78717f3ee27ddb2b0'
                        key: {
                            sys_security_acl: '3e8dd5b1daeb45b8bd1394cb9ec42a59'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '109ef7ce31bb4a3d868f9f6b237f9f8b'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '10bdce19bd434a36b45fed3e06d16c6a'
                        key: {
                            sys_ui_section: {
                                id: '39545d0b34874d88a401324823f7dc21'
                                key: {
                                    name: 'x_2334487_lost_and_found_item'
                                    caption: 'Status'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'assignment_group'
                            position: '1'
                        }
                    },
                    {
                        table: 'item_option_new'
                        id: '10c1bed5b605483fb7b8a408a1098400'
                        key: {
                            cat_item: '3826ca175a7849b28aa4c10fcf90eabb'
                            variable_set: 'NULL'
                            name: 'claim_lost'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '10d614a50b2047a38cc1bebc285c9030'
                        key: {
                            name: 'x_2334487_lost_and_registration'
                            element: 'college_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: '10e7c0f4b876438ebd4917e4c18a01fc'
                        key: {
                            table: 'x_2334487_lost_and_claim'
                            short_description: 'Show and require Approver when Claim is Approved'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '10ffa158978244838363c0a001d87cf8'
                        key: {
                            document_key: 'eaefcd0f982e4909bce1321afa3e35db'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '116f9ae82b514db2afbf0245d3dd3a55'
                        key: {
                            name: 'x_2334487_lost_and_match'
                            element: 'band'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '11e4edf5c2234e8cb75df43078efe073'
                        key: {
                            sys_ui_section: {
                                id: '7af0156ee61b439f898696cc7129c1d4'
                                key: {
                                    name: 'x_2334487_lost_and_lost_item'
                                    caption: 'Item Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'brand'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '12a53df8dde9455e8d41366342599823'
                        key: {
                            name: 'x_2334487_lost_and_location'
                            element: 'building'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '132cb2864c574117ba2358124b7cc9f2'
                        key: {
                            sys_security_acl: 'c3852d58809e49cdbf49392b567acb06'
                            sys_user_role: {
                                id: 'a27b5021a96f46eb8a17a28a5b79d528'
                                key: {
                                    name: 'x_2334487_lost_and.student'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '13b36798c1ae4b9db713138a6cb9ca46'
                        key: {
                            name: 'x_2334487_lost_and_claim'
                            element: 'id_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'question_choice'
                        id: '13e5073e8e3d42b4a99f9eb1790390b3'
                        key: {
                            question: {
                                id: '43d90220a74845f88a5bb9561b21d96a'
                                key: {
                                    cat_item: 'd70c8d5f44864dfeb3f47545e762a33d'
                                    variable_set: 'NULL'
                                    name: 'found_category'
                                }
                            }
                            value: 'book'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '14049c038e5b49a6a4e06513532fa39f'
                        key: {
                            sys_security_acl: 'a18148bf9ac64f70b9a70bc352c020ff'
                            sys_user_role: {
                                id: 'b00b9fac8dc74dae9214bc9d96ee6d32'
                                key: {
                                    name: 'x_2334487_lost_and.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '153829e5a66943df88275f6edd219a56'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            element: 'colour'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '154a45968cc74c71891f88bc54bed0ad'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            element: 'ai_photo_source'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '1551103e41684fb9ae97fc18fbbe5896'
                        key: {
                            name: 'x_2334487_lost_and_match'
                            caption: 'Match Details'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '15bdd1d8f54c404882ac7a24b123e0a7'
                        key: {
                            sys_ui_section: {
                                id: '1551103e41684fb9ae97fc18fbbe5896'
                                key: {
                                    name: 'x_2334487_lost_and_match'
                                    caption: 'Match Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'score_breakdown'
                            position: '12'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '160141cabb68479e975b4dc030cbb76a'
                        key: {
                            name: 'x_2334487_lost_and_location'
                            element: 'building'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '161a3de6ef3947b2831bfc1d40761ad4'
                        key: {
                            sys_security_acl: '6dec8cde50d142f48e007aa822515feb'
                            sys_user_role: {
                                id: '99f3114296944914992c6ba51250f687'
                                key: {
                                    name: 'x_2334487_lost_and.lost_found_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '16af9d04e4d24e479dee35a3ef0f0880'
                        key: {
                            sys_ui_section: {
                                id: '1ee959e1035442cc9d4c4195141c0426'
                                key: {
                                    name: 'x_2334487_lost_and_found_item'
                                    caption: 'Item Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'colour'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '16dacc1b0a924ced91bd6c50ba6b803c'
                        key: {
                            name: 'x_2334487_lost_and_match'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '17081491b50944fda4e9bcd273ed1cd4'
                        key: {
                            sys_ui_section: {
                                id: '1ee959e1035442cc9d4c4195141c0426'
                                key: {
                                    name: 'x_2334487_lost_and_found_item'
                                    caption: 'Item Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'description'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '17a43acdef184d85a816d7ecaead7c46'
                        key: {
                            name: 'x_2334487_lost_and_match'
                            element: 'scoring_method'
                            value: 'rules'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '17b01dde7d8242c392ae954fb173ea13'
                        key: {
                            name: 'x_2334487_lost_and_claim'
                            element: 'override_reason'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '17d4af4cf46a40ac9af798de37b1ee73'
                        key: {
                            name: 'x_2334487_lost_and_claim'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '18a8a5f88a104880aa5dea67c64236cc'
                        key: {
                            name: 'x_2334487_lost_and_registration'
                            element: 'linked_reports'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1900d499baf34919a02f5dabfa8dcf1d'
                        key: {
                            name: 'x_2334487_lost_and_registration'
                            element: 'email'
                        }
                    },
                    {
                        table: 'item_option_new'
                        id: '190ded20d28f4a17b6a5b96c8e20a91e'
                        key: {
                            cat_item: 'd70c8d5f44864dfeb3f47545e762a33d'
                            variable_set: 'NULL'
                            name: 'found_title'
                        }
                    },
                    {
                        table: 'par_dashboard_canvas'
                        id: '192ccd0e9b5e4139924830e204280fa3'
                        key: {
                            dashboard: '02a7e935e4c84b1bb242e4e9318dcbca'
                            dashboard_tab: '797a42e7234244f2b3810fb9532c3c3e'
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: '1a1e0c4549884ec3ac9970ee0203b9f2'
                        key: {
                            role: {
                                id: 'b3e8d5c21dfb49368c74983153ab5800'
                                key: {
                                    name: 'x_2334487_lost_and.security'
                                }
                            }
                            contains: {
                                id: 'a27b5021a96f46eb8a17a28a5b79d528'
                                key: {
                                    name: 'x_2334487_lost_and.student'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '1a897708c0c0420380e68577aa0fdba6'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'state'
                            value: 'disposed'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '1aa2165373b84704b06dc1b6f9fab5be'
                        key: {
                            sys_security_acl: 'a9e51cc328754778a908f0971503f986'
                            sys_user_role: {
                                id: '99f3114296944914992c6ba51250f687'
                                key: {
                                    name: 'x_2334487_lost_and.lost_found_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_agent_access_role_configuration'
                        id: '1b3e85dcce824f538c151a0b384db651'
                        key: {
                            agent: 'c375f91bc4b343dab92d231e7bda7846'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1b49a5fbe9234347b6dc93092bb5b337'
                        key: {
                            sys_ui_section: {
                                id: '58e456e40e3d4b80bfae83a2bce1fc8e'
                                key: {
                                    name: 'x_2334487_lost_and_claim'
                                    caption: 'Claim Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'lost_item'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '1bc315ed6e574cef90a556066b76460c'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'state'
                            value: 'matched'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1c861e3d0c72486b910d47b79bf8862c'
                        key: {
                            name: 'x_2334487_lost_and_match'
                            element: 'status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '1ce496cda3a84e6cbde9d0f10898c897'
                        key: {
                            id: '37ec85330def4f0196d65d2a3dd327ab'
                            table: 'var__m_atf_input_variable_17a72288df60220062fe6c7a4df26397'
                            field: 'record_id'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '1d65a23b18444f378a2ebbcbf9286ffd'
                        key: {
                            document_key: '9746086fadd34578977b8b501d4cba10'
                            variable: '78b8d86b531000109e02ddeeff7b12f3'
                        }
                    },
                    {
                        table: 'sn_aia_tool'
                        id: '1d9c0d00ded54b75aea5ce9311234b88'
                        key: {
                            name: 'Save Match Verdict'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '1dd9023cf4e344b4a3506730ff8d2319'
                        key: {
                            document_key: '78e237172c6b451f9021f0453e1b562e'
                            variable: '915990ab531000109e02ddeeff7b12f8'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1df700a8e50d4af48eb86a11fbe8f046'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'item_title'
                        }
                    },
                    {
                        table: 'sys_ui_action_role'
                        id: '1ea63714acd54eba969741378256d57b'
                        key: {
                            sys_ui_action: 'beb9e9337c8f4149bbf1cf3d7c8f0eab'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '1ec5dcd4d48c40c5b44ae1ca9277cdd6'
                        key: {
                            ui_policy: {
                                id: 'c307532f61e74e62b5b180bd905fd943'
                                key: {
                                    table: 'x_2334487_lost_and_claim'
                                    short_description: 'Show the collection check once a Claim is Approved or Completed'
                                }
                            }
                            field: 'item_confirmed'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '1ee959e1035442cc9d4c4195141c0426'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            caption: 'Item Details'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '1f31c7dd723e437095d92a69df4bf6b9'
                        key: {
                            sys_security_acl: 'fdf0524c270840469ff177d50db47d7b'
                            sys_user_role: {
                                id: '99f3114296944914992c6ba51250f687'
                                key: {
                                    name: 'x_2334487_lost_and.lost_found_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sn_aia_agent_tool_m2m'
                        id: '1f524192a0cf49aaa12fc7261187890c'
                        key: {
                            agent: 'c375f91bc4b343dab92d231e7bda7846'
                            tool: '1d9c0d00ded54b75aea5ce9311234b88'
                            name: 'Save Match Verdict'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '1f546bf945244178a4c460af672d2b57'
                        key: {
                            document_key: '6c93321963cb457b908b1365b83b4edc'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '2026edeaeb4945e7a88a3f96ee79cdf3'
                        key: {
                            sys_security_acl: '34557c400ae8436fa001b0be53897e0d'
                            sys_user_role: {
                                id: '99f3114296944914992c6ba51250f687'
                                key: {
                                    name: 'x_2334487_lost_and.lost_found_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '2097a58072d04ad0b9aa0bb1fa8f7b1d'
                        key: {
                            sys_security_acl: '0a37e55a8e194cdd929cb716c13e538a'
                            sys_user_role: {
                                id: '99f3114296944914992c6ba51250f687'
                                key: {
                                    name: 'x_2334487_lost_and.lost_found_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'catalog_ui_policy_action'
                        id: '21bf19eb756b477388c3f795ad94040d'
                        key: {
                            ui_policy: '0abde08a755b4d82a4a2a7d6f73a7888'
                            catalog_variable: 'IO:f76499530e3d4ea091eee4c74b8250df'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '21ed1944170547c9a62666469a513c14'
                        key: {
                            sys_security_acl: '96cd2bc351604bd0876e41baf2fc34a1'
                            sys_user_role: {
                                id: '624fb2c2eb1b41a7b640a08ac42bc8c7'
                                key: {
                                    name: 'x_2334487_lost_and.auditor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '22529354a40f439d97a7b7ec6d6fd4d9'
                        key: {
                            sys_security_acl: '34557c400ae8436fa001b0be53897e0d'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '2262f0135040476d8fb8860626604038'
                        key: {
                            sys_security_acl: '62635d1f910c4c79a4f615afb98202fd'
                            sys_user_role: {
                                id: '624fb2c2eb1b41a7b640a08ac42bc8c7'
                                key: {
                                    name: 'x_2334487_lost_and.auditor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '22a85b6395994b7ea6e6afa2c1f2c218'
                        key: {
                            sys_security_acl: '3ef5b911b898435d8cb0a2b19cf51ce7'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_number'
                        id: '23307beec04b457b81d5e473b6769e98'
                        key: {
                            category: 'x_2334487_lost_and_found_item'
                            prefix: 'FOUND'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '233f00d47ebc42b79595f637ed607768'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            element: 'item_title'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '23d64f998b174f9a95a356330dfb60ce'
                        key: {
                            sys_security_acl: '0db97bf285c94b0a84b00ca0727f8023'
                            sys_user_role: {
                                id: 'b00b9fac8dc74dae9214bc9d96ee6d32'
                                key: {
                                    name: 'x_2334487_lost_and.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '24158293bce8480dac8ca48568094a09'
                        key: {
                            name: 'x_2334487_lost_and_claim'
                            element: 'verification_state'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '24354c0c3a16464280ae2e828849dcfb'
                        key: {
                            name: 'x_2334487_lost_and_custody_log'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '244c500df8774d9d9a9f8ec7e9910269'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'wa_message_id'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '24b0f89f8e044038943f51d5b2971232'
                        key: {
                            sys_security_acl: '34557c400ae8436fa001b0be53897e0d'
                            sys_user_role: {
                                id: 'b00b9fac8dc74dae9214bc9d96ee6d32'
                                key: {
                                    name: 'x_2334487_lost_and.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '24b8246476804ccda056fdc72634f817'
                        key: {
                            name: 'x_2334487_lost_and_claim'
                            caption: 'Collection check'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '24be1ecc37d342d1b214da9a986e9b0f'
                        key: {
                            name: 'x_2334487_lost_and_match'
                            element: 'scoring_method'
                            value: 'rules_ai'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '24ea0b89064c4413bd32dcf7e884d6de'
                        key: {
                            sys_ui_form: {
                                id: '7033a40547b24ad4b5fcc69a3d12158a'
                                key: {
                                    name: 'x_2334487_lost_and_lost_item'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: 'c3f780170eea49c9a3e60112bdbfbe81'
                                key: {
                                    name: 'x_2334487_lost_and_lost_item'
                                    caption: 'Status'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '25149f595d3c404a99dba5463c75d2b5'
                        key: {
                            document_key: '8407bbe0c49a4c349d791f974c3076ce'
                            variable: '586e2c4253e0220002c6435723dc3415'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '253d27807c544230978967d6100cf39e'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            element: 'description'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2544b6b5c58441c3a977bb92f55bbee7'
                        key: {
                            name: 'x_2334487_lost_and_registration'
                            element: 'user'
                            language: 'en'
                        }
                    },
                    {
                        table: 'item_option_new'
                        id: '25ca72257f514c168526567609b4df76'
                        key: {
                            cat_item: '7c8417477da040b99cf66170914c9826'
                            variable_set: 'NULL'
                            name: 'lost_when'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '25ced7772bab4796b3153ca2b03d413f'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'ai_photo_tags'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '25e40ab5508944908e59216b220f6550'
                        key: {
                            sys_security_acl: '0594c2bbd3714f3a9fd1406a4804a238'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '267f496cdfe0498ea418f713bd093af8'
                        key: {
                            sys_security_acl: '79dff2c5a47344a9bd9abf4ac863194b'
                            sys_user_role: {
                                id: '99f3114296944914992c6ba51250f687'
                                key: {
                                    name: 'x_2334487_lost_and.lost_found_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '26b05bdfd36644628d1950ebe66d0b0f'
                        key: {
                            name: 'x_2334487_lost_and_registration'
                            element: 'phone'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '27e7480e3397428cacfdcd694ebe0404'
                        key: {
                            document_key: '858d8429402343168cab55cb9fd29a46'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '27e7628212af48f6bd4a0af6933eb79c'
                        key: {
                            document_key: 'b3f0ecdd43b040fcad1d7b465b972efc'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '281c21afb690426f8299b22a1d1c4235'
                        key: {
                            sys_security_acl: '0702aeedfcd242b2809d85107b66393f'
                            sys_user_role: {
                                id: 'b00b9fac8dc74dae9214bc9d96ee6d32'
                                key: {
                                    name: 'x_2334487_lost_and.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '285947fc4893448b994d9c610de9ae93'
                        key: {
                            name: 'x_2334487_lost_and_match'
                            element: 'ai_score'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '28757fb0fa0c4dc39c301a99e9008d83'
                        key: {
                            document_key: '6c93321963cb457b908b1365b83b4edc'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '28aac104156e4e31bc5a3ce0f2b67604'
                        key: {
                            sys_ui_section: {
                                id: '24b8246476804ccda056fdc72634f817'
                                key: {
                                    name: 'x_2334487_lost_and_claim'
                                    caption: 'Collection check'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '28cc9ed3b69e42339f12315cc45b0e84'
                        key: {
                            name: 'x_2334487_lost_and_claim'
                            element: 'found_item'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '28e214fb942345e7a0209db9a3252aee'
                        key: {
                            name: 'x_2334487_lost_and_match'
                            caption: 'Photo comparison'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'item_option_new'
                        id: '298ce6fb07224b589398b1323ef85211'
                        key: {
                            cat_item: 'd70c8d5f44864dfeb3f47545e762a33d'
                            variable_set: 'NULL'
                            name: 'found_photo'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '29b1ec4e09a54e0e83dc2c49dcddee4b'
                        key: {
                            name: 'x_2334487_lost_and_match'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '29b79833c61547ca8dba075883773618'
                        key: {
                            document_key: '9e69394de7544bd0884618c3be50b804'
                            variable: '46dbcb535320220002c6435723dc3409'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2a24bb981b364c229ae708746d61ffa0'
                        key: {
                            name: 'x_2334487_lost_and_registration'
                            element: 'department'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2a3274fa29eb411397b44493c795cc05'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            element: 'description'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2a3780a8316d4776a5d5018176fd0197'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'wa_phone'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2a6d9dcdaf524f6eb7fcb344c4de6962'
                        key: {
                            name: 'x_2334487_lost_and_registration'
                            element: 'consent_given'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2a74c99eebbe467eb4c89d796609f316'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            element: 'wa_sender_name'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '2ab2784a95254498ab016cd1bfd7093f'
                        key: {
                            sys_ui_section: {
                                id: '28e214fb942345e7a0209db9a3252aee'
                                key: {
                                    name: 'x_2334487_lost_and_match'
                                    caption: 'Photo comparison'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'lost_item.ai_photo_status'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '2adb5197acd3405a813379f1138bef9f'
                        key: {
                            sys_security_acl: 'd8fa1324b9e64c4faa0ffe18866d1665'
                            sys_user_role: {
                                id: '99f3114296944914992c6ba51250f687'
                                key: {
                                    name: 'x_2334487_lost_and.lost_found_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '2aebd4a0caa042f2a896c4a58b6fa6fd'
                        key: {
                            document_key: '858d8429402343168cab55cb9fd29a46'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '2b82c6d3f7d14d2da6bf745fae466514'
                        key: {
                            sys_ui_section: {
                                id: '848d5a9a75f643c2b7bf44be4d361311'
                                key: {
                                    name: 'x_2334487_lost_and_found_item'
                                    caption: 'Location and Time'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '2bdacce742ad4413bae35454469fafaa'
                        key: {
                            document_key: 'eaefcd0f982e4909bce1321afa3e35db'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '2c0e8c6f06b64dd48097ed16c7e2b778'
                        key: {
                            sys_security_acl: '2e61ebe9b0c4443ca797b4c886b10bc8'
                            sys_user_role: {
                                id: 'b3e8d5c21dfb49368c74983153ab5800'
                                key: {
                                    name: 'x_2334487_lost_and.security'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2c253a84c8f54fe6a9c4b1f2111b40c0'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'found_date'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '2c46baaef4e94bb1b261c0943c3fe919'
                        key: {
                            sys_security_acl: '79f733cf4037453b9f30685130d2f490'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '2c4e4653d3444752930feba49e18f016'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            element: 'category'
                            value: 'accessory'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2cfc63d827394673b664fc9d65c57ce7'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            element: 'wa_message_id'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '2e29ef9d33ea43bf98f4400a7b2cc037'
                        key: {
                            ui_policy: {
                                id: 'c307532f61e74e62b5b180bd905fd943'
                                key: {
                                    table: 'x_2334487_lost_and_claim'
                                    short_description: 'Show the collection check once a Claim is Approved or Completed'
                                }
                            }
                            field: 'id_type'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '2e39e998780149ddb7777e83569caf0b'
                        key: {
                            document_key: '9e69394de7544bd0884618c3be50b804'
                            variable: '334b7bb7675003007ba405225685ef72'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2e3c367773684da3bf3ec5d82603067c'
                        key: {
                            name: 'x_2334487_lost_and_claim'
                            element: 'override_reason'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '2ee11b85be274b58ade9d092c4b41130'
                        key: {
                            sys_ui_section: {
                                id: '1ee959e1035442cc9d4c4195141c0426'
                                key: {
                                    name: 'x_2334487_lost_and_found_item'
                                    caption: 'Item Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '2f7be5ee1a5a4c8a9990c269638522b7'
                        key: {
                            document_key: '0e22b8b8736e4a3599a4c24d996f7a2d'
                            variable: '02fb0027531000109e02ddeeff7b120b'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '3011b10b52034d54938da6ec8bede875'
                        key: {
                            sys_security_acl: '37d314513994437ea87766d2daf5726a'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '3023e8dda4414082b7b23337955a554d'
                        key: {
                            sys_security_acl: '4c808945c1564bc8b14724f73fb2f185'
                            sys_user_role: {
                                id: '99f3114296944914992c6ba51250f687'
                                key: {
                                    name: 'x_2334487_lost_and.lost_found_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '30ad6d89dc9d4792b844fabcac05358e'
                        key: {
                            sys_security_acl: '85f88b4dd9b949dba77cb8a15c2fcee1'
                            sys_user_role: {
                                id: '99f3114296944914992c6ba51250f687'
                                key: {
                                    name: 'x_2334487_lost_and.lost_found_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '30bf2e0984074b61a1b1fc79de97ee27'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'ai_photo_status'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '31017685a37a423094a764250817551f'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'disposal_method'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '316dfa174a7746acbfbf11aff4ecea02'
                        key: {
                            document_key: '003a1bab027e4a0eb0e0a8a1374aa3dd'
                            variable: '334b7bb7675003007ba405225685ef72'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '317535d3b4e7449b944a1b6c13e2fedd'
                        key: {
                            sys_ui_section: {
                                id: 'ce82872a8c8a4fbdb6256191996c968b'
                                key: {
                                    name: 'x_2334487_lost_and_custody_log'
                                    caption: 'Custody Log Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'event'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '31e7657e2d4b44bfa54f965fd749e40d'
                        key: {
                            sys_security_acl: '8774659ed3c54d1681acf0326c9ae007'
                            sys_user_role: {
                                id: '624fb2c2eb1b41a7b640a08ac42bc8c7'
                                key: {
                                    name: 'x_2334487_lost_and.auditor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '31fa00e58b474198b4e3bb38d7e90ecb'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            element: 'category'
                        }
                    },
                    {
                        table: 'sp_page'
                        id: '320ab3e2431c496ca70cf0b03d8339b1'
                        deleted: true
                        key: {
                            id: 'lf_desk'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3268de3cd9fc4437ae63ce1c137b9110'
                        key: {
                            name: 'x_2334487_lost_and_registration'
                            element: 'user_type'
                            value: 'student'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '32715c6c0a61432ebf2cb1a8a561f807'
                        key: {
                            document_key: 'eaefcd0f982e4909bce1321afa3e35db'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '32c1040901894f34850fc58882c6c711'
                        key: {
                            sys_ui_section: {
                                id: '1ee959e1035442cc9d4c4195141c0426'
                                key: {
                                    name: 'x_2334487_lost_and_found_item'
                                    caption: 'Item Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '333e92ed29b545db8d86a336f095278e'
                        key: {
                            sys_ui_section: {
                                id: '1551103e41684fb9ae97fc18fbbe5896'
                                key: {
                                    name: 'x_2334487_lost_and_match'
                                    caption: 'Match Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'ai_reason'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '3356d2e0e8b6486a993e3fa2f4965021'
                        key: {
                            sys_ui_section: {
                                id: '1551103e41684fb9ae97fc18fbbe5896'
                                key: {
                                    name: 'x_2334487_lost_and_match'
                                    caption: 'Match Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'lost_item'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '33f2c582fdd94276bb02daed4c6b80f9'
                        key: {
                            sys_ui_section: {
                                id: '1551103e41684fb9ae97fc18fbbe5896'
                                key: {
                                    name: 'x_2334487_lost_and_match'
                                    caption: 'Match Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'band'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '34478b7419204057b67135284146aaa3'
                        key: {
                            name: 'x_2334487_lost_and_match'
                            element: 'scoring_method'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '345507c5b9d84e52ba789b45f77847af'
                        key: {
                            document_key: '6a9c7d7920cb4548bc1d6687b0574782'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'par_dashboard_visibility'
                        id: '34b525987be640f59779efeb9e203431'
                        key: {
                            dashboard: '02a7e935e4c84b1bb242e4e9318dcbca'
                            experience: '4e63656ae7f6430495877cc28d5be626'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '35229a1a114342e2997f0bce36643bc3'
                        key: {
                            sys_ui_section: {
                                id: 'ce82872a8c8a4fbdb6256191996c968b'
                                key: {
                                    name: 'x_2334487_lost_and_custody_log'
                                    caption: 'Custody Log Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'found_item'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '352b7a3678bf4a1498987d489ac29ed7'
                        key: {
                            name: 'x_2334487_lost_and_claim'
                            element: 'desk_override'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3597ff411d1d42e3bf2498eabf0840cb'
                        key: {
                            name: 'x_2334487_lost_and_custody_log'
                            element: 'event'
                            value: 'received'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'catalog_ui_policy_action'
                        id: '35e31bf2a5d34cd397c546a1311a0b08'
                        key: {
                            ui_policy: 'ed8a3ed9122b4b969456607918c35598'
                            catalog_variable: 'IO:bf07e364b55d43408e4f8ba078a86835'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '36043db432a64940af6717269746621f'
                        key: {
                            document_key: '0b7e79a3f58f4a86aefceae0716b6626'
                            variable: 'cbddfa135320220002c6435723dc3415'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '36597e3aa9ba4bf2b68f155819d8c80a'
                        key: {
                            sys_security_acl: '07a357d5f0cc454cb021e6b35ef68821'
                            sys_user_role: {
                                id: 'b00b9fac8dc74dae9214bc9d96ee6d32'
                                key: {
                                    name: 'x_2334487_lost_and.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3667daa5451042d09aa954444b078844'
                        key: {
                            name: 'x_2334487_lost_and_claim'
                            element: 'approver'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3702f12acc734c4988d1030ceb125581'
                        key: {
                            name: 'x_2334487_lost_and_registration'
                            element: 'reviewed_on'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_agent_access_role_mapping'
                        id: '37205e4cfb044e619c9fb6db238697f2'
                        key: {
                            agent_access_config: {
                                id: '1b3e85dcce824f538c151a0b384db651'
                                key: {
                                    agent: 'c375f91bc4b343dab92d231e7bda7846'
                                }
                            }
                            role: {
                                id: '99f3114296944914992c6ba51250f687'
                                key: {
                                    name: 'x_2334487_lost_and.lost_found_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '37891c7dad904311944702d1049f3d78'
                        key: {
                            document_key: '779f00757bab4ecfab62eb38426ad530'
                            variable: 'bc4c43935320220002c6435723dc34a2'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3798c2a3d64240b0bb2db899f14b06f1'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            element: 'other_details'
                            language: 'en'
                        }
                    },
                    {
                        table: 'question_choice'
                        id: '379e45731bf24a33bcf8f1067585d927'
                        key: {
                            question: {
                                id: '5e060574797b4a23b623e00d64c27e43'
                                key: {
                                    cat_item: '7c8417477da040b99cf66170914c9826'
                                    variable_set: 'NULL'
                                    name: 'lost_category'
                                }
                            }
                            value: 'accessory'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '37c947a088d2415e8d4e106bfa823a7d'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            element: 'category'
                            value: 'other'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '38056fe6d84d4fc48929c24f69a7d4ef'
                        key: {
                            sys_security_acl: '5fe3be8c4a6f45cd9a52013a535c0e65'
                            sys_user_role: {
                                id: '99f3114296944914992c6ba51250f687'
                                key: {
                                    name: 'x_2334487_lost_and.lost_found_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sp_page'
                        id: '38b39a44b9654d3abcd30cbc65ae8a2e'
                        deleted: true
                        key: {
                            id: 'lf_label'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '3940b07eae3642349b1d0cd9b0440173'
                        key: {
                            sys_security_acl: 'ffb3b4089cf14003b4751907f1d8ba54'
                            sys_user_role: {
                                id: '99f3114296944914992c6ba51250f687'
                                key: {
                                    name: 'x_2334487_lost_and.lost_found_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '39545d0b34874d88a401324823f7dc21'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            caption: 'Status'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '397b4306d5c1482a8184f3eb75fea6e0'
                        key: {
                            sys_security_acl: '44c23cd2743c4e85ad8b476f5f39a328'
                            sys_user_role: {
                                id: 'b00b9fac8dc74dae9214bc9d96ee6d32'
                                key: {
                                    name: 'x_2334487_lost_and.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '39959526a9464c4280b2f5757a9d5bba'
                        key: {
                            sys_security_acl: 'a18148bf9ac64f70b9a70bc352c020ff'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3a2242d56c7a4dd19b9a5bb21d232eb3'
                        key: {
                            name: 'x_2334487_lost_and_registration'
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3a4d5d350d8747d0ab5b66a35d4a9153'
                        key: {
                            name: 'x_2334487_lost_and_custody_log'
                            element: 'handled_by'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '3b78dfde7b6d4a3fb077e83ea6e880e0'
                        key: {
                            sys_security_acl: '8774659ed3c54d1681acf0326c9ae007'
                            sys_user_role: {
                                id: 'b00b9fac8dc74dae9214bc9d96ee6d32'
                                key: {
                                    name: 'x_2334487_lost_and.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_agent_access_role_mapping'
                        id: '3b7b01971fae471ab9b2dac78062aba5'
                        key: {
                            agent_access_config: {
                                id: '1b3e85dcce824f538c151a0b384db651'
                                key: {
                                    agent: 'c375f91bc4b343dab92d231e7bda7846'
                                }
                            }
                            role: {
                                id: 'b00b9fac8dc74dae9214bc9d96ee6d32'
                                key: {
                                    name: 'x_2334487_lost_and.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '3b7d0ae0778c42498ffaec46aef7c306'
                        key: {
                            sys_ui_section: {
                                id: '24b8246476804ccda056fdc72634f817'
                                key: {
                                    name: 'x_2334487_lost_and_claim'
                                    caption: 'Collection check'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3b8fb5b3ec114459973304f66607103f'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            element: 'ai_photo_source'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3beb235388b54ed5ac5494b8f488a25d'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'logged_by'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3bf0a8e8f60e4871b9de1defac716464'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            element: 'state'
                            value: 'closed'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3c19e01386de478bb63352b23b182def'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            element: 'ai_photo_status'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '3c2e2ae8379f4900996cdeb77403ce2e'
                        key: {
                            name: 'x_2334487_lost_and_location'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '3c968f8a892c4e17bbbe83d5f1141ffb'
                        key: {
                            document_key: '0b7e79a3f58f4a86aefceae0716b6626'
                            variable: '52ed1e5b5360220002c6435723dc3421'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '3caa4fad82a04ea8a8966c0066d3071f'
                        key: {
                            sys_security_acl: '96cd2bc351604bd0876e41baf2fc34a1'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '3cb5fa50584d4a7eac5d43e6cbccf921'
                        key: {
                            id: '7fd228db3f8d4efca92d54447910e79e'
                            table: 'var__m_atf_input_variable_17a72288df60220062fe6c7a4df26397'
                            field: 'record_id'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3d6d726c55094dc08b03b74c0e613b19'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'description'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '3d80b7ec9d904f2aa9ef6c3e7ee5992c'
                        key: {
                            sys_ui_section: {
                                id: 'ce82872a8c8a4fbdb6256191996c968b'
                                key: {
                                    name: 'x_2334487_lost_and_custody_log'
                                    caption: 'Custody Log Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '3dcab652a03b41c9a400e239cf4ecc05'
                        key: {
                            document_key: '003a1bab027e4a0eb0e0a8a1374aa3dd'
                            variable: '46dbcb535320220002c6435723dc3409'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3f8128e9931244ccbfcf797852b294b2'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'disposal_flagged_on'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '3fa1b2bda66f4b0ebbfa855dc5adfbd2'
                        key: {
                            sys_security_acl: '6dec8cde50d142f48e007aa822515feb'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '401aeba36e074dd2ad2e3dcdccc49c73'
                        key: {
                            name: 'x_2334487_lost_and_claim'
                            element: 'lost_item'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '402b9519ab364a2e86f59a680d588efc'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '403c48d5320b48c79e98f0afedee0b24'
                        key: {
                            name: 'x_2334487_lost_and_location'
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: '407e69f2ae5a4d12b3eaf940a2c3f5b4'
                        key: {
                            role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                            contains: {
                                id: 'b00b9fac8dc74dae9214bc9d96ee6d32'
                                key: {
                                    name: 'x_2334487_lost_and.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '40ec3f8d2c2e474d9a426422504e322a'
                        key: {
                            sys_security_acl: '65ed8715cfbb428685a2cd5e7ae82f70'
                            sys_user_role: {
                                id: '99f3114296944914992c6ba51250f687'
                                key: {
                                    name: 'x_2334487_lost_and.lost_found_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '414da5d026ad45488b8c84dcfe73c33e'
                        key: {
                            sys_security_acl: '0de05f5d9b314b3a9125b65e40c428c1'
                            sys_user_role: {
                                id: 'b00b9fac8dc74dae9214bc9d96ee6d32'
                                key: {
                                    name: 'x_2334487_lost_and.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '41563b806ef64035b5a6c91fe72ba26b'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'ai_photo_source'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '4183b3c0a797448da885826ebfaba4ec'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            element: 'state'
                            value: 'withdrawn'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '41b5917b997341be98ea3a3f395facec'
                        key: {
                            document_key: '6c93321963cb457b908b1365b83b4edc'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '41e283c81e694a2ab33483ab17fe58e6'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            element: 'ai_photo_tags'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_aia_tool'
                        id: '4237c5c8746b44da9a90103ae5485f28'
                        key: {
                            name: 'Find Candidate Lost Items'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '423a2b5c85b346609d88f191379f7fc6'
                        key: {
                            sys_ui_section: {
                                id: '7af0156ee61b439f898696cc7129c1d4'
                                key: {
                                    name: 'x_2334487_lost_and_lost_item'
                                    caption: 'Item Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'reporter'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4245e72fc9f7449cb17594fbcd5f2957'
                        key: {
                            name: 'x_2334487_lost_and_claim'
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '426a0ecf1ffc4b0b958f71b2ff14f1f6'
                        key: {
                            name: 'x_2334487_lost_and_custody_log'
                            element: 'found_item'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '42726b053cf44c9aabf6975ce381dbf9'
                        key: {
                            sys_security_acl: '42e060c15dc7496d9397781e75e22668'
                            sys_user_role: {
                                id: '99f3114296944914992c6ba51250f687'
                                key: {
                                    name: 'x_2334487_lost_and.lost_found_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '4296a0ca6a764ae193ee75aad6508c60'
                        key: {
                            document_key: '779f00757bab4ecfab62eb38426ad530'
                            variable: '53fb0f535320220002c6435723dc34ec'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '42dfbcc0591a4dcca7f617f5a63d0337'
                        key: {
                            sys_ui_section: {
                                id: '1551103e41684fb9ae97fc18fbbe5896'
                                key: {
                                    name: 'x_2334487_lost_and_match'
                                    caption: 'Match Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '43613caa81e44b5f8b02bb61f1a63ebb'
                        key: {
                            sys_ui_section: {
                                id: '24b8246476804ccda056fdc72634f817'
                                key: {
                                    name: 'x_2334487_lost_and_claim'
                                    caption: 'Collection check'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'item_confirmed'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '4368e6d89bbe4a0e882cdaac7a1244c8'
                        key: {
                            sys_security_acl: '375574bc15744a3dbe4c183b422775ce'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4369369d6c6c48479e9e79b2ac8cb064'
                        key: {
                            name: 'x_2334487_lost_and_match'
                            element: 'reviewed_on'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '4386bc6919f8454a9505355565d1ecb6'
                        key: {
                            sys_security_acl: '0db97bf285c94b0a84b00ca0727f8023'
                            sys_user_role: {
                                id: 'a27b5021a96f46eb8a17a28a5b79d528'
                                key: {
                                    name: 'x_2334487_lost_and.student'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_action_role'
                        id: '43b8305529a04b44b557117b4c72ec22'
                        key: {
                            sys_ui_action: 'a03992302d394f7a90a563dacc3c1713'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'item_option_new'
                        id: '43d90220a74845f88a5bb9561b21d96a'
                        key: {
                            cat_item: 'd70c8d5f44864dfeb3f47545e762a33d'
                            variable_set: 'NULL'
                            name: 'found_category'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: '43fff9bf4ce64c258a2e8a10ae79671d'
                        key: {
                            logical_table_name: 'x_2334487_lost_and_lost_item'
                            col_name_string: 'wa_message_id'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '44353c449d20461381cf75cac0a00130'
                        key: {
                            name: 'x_2334487_lost_and_location'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4486d1ed34e341e8b132209413dbec28'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '44bae9bb1ddd4d09948cb45506212c95'
                        key: {
                            sys_ui_section: {
                                id: 'ce82872a8c8a4fbdb6256191996c968b'
                                key: {
                                    name: 'x_2334487_lost_and_custody_log'
                                    caption: 'Custody Log Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'handled_by'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '44ce36a050eb490f94e71f99f062e4f5'
                        key: {
                            sys_security_acl: '61bc318b2d8e439f99dfc8baa299fce2'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '44ea096c1dbb4e788dfefa44a783ef8f'
                        key: {
                            sys_security_acl: '375574bc15744a3dbe4c183b422775ce'
                            sys_user_role: {
                                id: '99f3114296944914992c6ba51250f687'
                                key: {
                                    name: 'x_2334487_lost_and.lost_found_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '4504da2d040e4f44ad47cc591c612d77'
                        key: {
                            sys_security_acl: '0594c2bbd3714f3a9fd1406a4804a238'
                            sys_user_role: {
                                id: 'b00b9fac8dc74dae9214bc9d96ee6d32'
                                key: {
                                    name: 'x_2334487_lost_and.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '452307c3140c4ebd925be58f7c271c46'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            element: 'category'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '45cda37ab7504db3b29628ceb9ef106b'
                        key: {
                            name: 'x_2334487_lost_and_registration'
                            element: 'consent_given'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '45e4189030404e1e9bf1015ebdb1eb57'
                        key: {
                            name: 'x_2334487_lost_and.admin'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '46590bc1ea134d6bb2f5895ec53402d6'
                        key: {
                            name: 'x_2334487_lost_and_match'
                            element: 'scoring_method'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '46929f3903624c6091165006e4a56361'
                        key: {
                            sys_security_acl: 'b2f1b3d112004b7b9f066eb0827026dd'
                            sys_user_role: {
                                id: 'b00b9fac8dc74dae9214bc9d96ee6d32'
                                key: {
                                    name: 'x_2334487_lost_and.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '470fb5b06fae4ab7a059fcb50f4f6213'
                        key: {
                            sys_security_acl: '4c808945c1564bc8b14724f73fb2f185'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '47107d5682a84d79bec6be25cae4f4c6'
                        key: {
                            sys_security_acl: '34557c400ae8436fa001b0be53897e0d'
                            sys_user_role: {
                                id: 'a27b5021a96f46eb8a17a28a5b79d528'
                                key: {
                                    name: 'x_2334487_lost_and.student'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '4728a746d1334170ade9d2342c3bba0b'
                        key: {
                            sys_security_acl: '79f733cf4037453b9f30685130d2f490'
                            sys_user_role: {
                                id: 'b3e8d5c21dfb49368c74983153ab5800'
                                key: {
                                    name: 'x_2334487_lost_and.security'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '47547dc621864e9ea5fd7b42be9843ff'
                        key: {
                            id: '8407bbe0c49a4c349d791f974c3076ce'
                            table: 'var__m_atf_input_variable_071ee5b253331200040729cac2dc348d'
                            field: 'user'
                        }
                    },
                    {
                        table: 'question_choice'
                        id: '47a731419fb8433cb4e8b229e272c4aa'
                        key: {
                            question: {
                                id: '43d90220a74845f88a5bb9561b21d96a'
                                key: {
                                    cat_item: 'd70c8d5f44864dfeb3f47545e762a33d'
                                    variable_set: 'NULL'
                                    name: 'found_category'
                                }
                            }
                            value: 'accessory'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: '485512a6a4fa486db5588609b606d98a'
                        key: {
                            category: 'x_2334487_lost_and_claim'
                            prefix: 'CLM'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '4893bf9e72054a94aa53714172b72020'
                        key: {
                            sys_security_acl: 'd8fa1324b9e64c4faa0ffe18866d1665'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '48a9e6bf681a43dcb256bcb950a57895'
                        key: {
                            sys_ui_section: {
                                id: '5c7c704727364318b03127afc05ed4ff'
                                key: {
                                    name: 'x_2334487_lost_and_lost_item'
                                    caption: 'Location and Time'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '48b049c4494e4c18ba192ef4307b1675'
                        key: {
                            name: 'x_2334487_lost_and_claim'
                            element: 'verification_state'
                            value: 'submitted'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '48f562e861804db7beb3f161e6946eb7'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            element: 'ai_photo_tags'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '498349fa73f8471e8ca2d7a07c9a7adf'
                        key: {
                            name: 'x_2334487_lost_and_registration'
                            element: 'linked_reports'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '49aeabf52a854d58a8794ed0286e4624'
                        key: {
                            sys_ui_form: {
                                id: '16dacc1b0a924ced91bd6c50ba6b803c'
                                key: {
                                    name: 'x_2334487_lost_and_match'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '1551103e41684fb9ae97fc18fbbe5896'
                                key: {
                                    name: 'x_2334487_lost_and_match'
                                    caption: 'Match Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '4a21b3590b45464aa729df4905a383c2'
                        deleted: true
                        key: {
                            sys_security_acl: '812635172a1a4c79b3f53f9a572c47d7'
                            sys_user_role: {
                                id: 'b3e8d5c21dfb49368c74983153ab5800'
                                key: {
                                    name: 'x_2334487_lost_and.security'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4a5962bb91b547a9b49846f9258a5577'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            element: 'ai_photo_description'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '4a5cb18f6da147cf8607ade90e04c92e'
                        key: {
                            sys_security_acl: 'eb8613d1d46d4615ae9388288cebdfcb'
                            sys_user_role: {
                                id: 'b3e8d5c21dfb49368c74983153ab5800'
                                key: {
                                    name: 'x_2334487_lost_and.security'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4a87bb49fbe342da8f4bc0adc4fa35e9'
                        key: {
                            name: 'x_2334487_lost_and_custody_log'
                            element: 'notes'
                            language: 'en'
                        }
                    },
                    {
                        table: 'question_choice'
                        id: '4aa60ffa9f70407189ba6ceff0a16e11'
                        key: {
                            question: {
                                id: '5e060574797b4a23b623e00d64c27e43'
                                key: {
                                    cat_item: '7c8417477da040b99cf66170914c9826'
                                    variable_set: 'NULL'
                                    name: 'lost_category'
                                }
                            }
                            value: 'book'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '4ab31971c93c46f8bbeae7f2f4059977'
                        key: {
                            sys_security_acl: '86430be6b7254934851e8ffba190d7b4'
                            sys_user_role: {
                                id: '99f3114296944914992c6ba51250f687'
                                key: {
                                    name: 'x_2334487_lost_and.lost_found_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '4af91d8849f540d98da18911767a4786'
                        key: {
                            document_key: '72a1f79451ed4a0c967c9fe577da2767'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '4b2bd002124e4b308a791e40df729c01'
                        key: {
                            document_key: 'ffa7b2d942624db5899cb20ec378231e'
                            variable: '85899be1c3323300eaac11fe81d3aea1'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '4b2e5348f1114948884d93d648ce11c9'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'disposal_method'
                            value: 'donate'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4b8d60633a7a409c968e4994df9bd79c'
                        key: {
                            name: 'x_2334487_lost_and_registration'
                            element: 'user_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4bc16c5020ae4231ac831dd9678455c0'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            element: 'other_details'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4cf244954b754152b5d0dc6505edc51a'
                        key: {
                            name: 'x_2334487_lost_and_claim'
                            element: 'desk_override'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '4cf8453f3fe14c73806309eb1e164a43'
                        key: {
                            name: 'x_2334487_lost_and_custody_log'
                            element: 'event'
                            value: 'stored'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4cfcf0e009db4bb3bb04b86451a54186'
                        key: {
                            sys_ui_section: {
                                id: '5c7c704727364318b03127afc05ed4ff'
                                key: {
                                    name: 'x_2334487_lost_and_lost_item'
                                    caption: 'Location and Time'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '4dd04931b3b54469a7d62d7c95504245'
                        key: {
                            document_key: '6c93321963cb457b908b1365b83b4edc'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '4dd7ed1fd8604cceab3289cf15b40390'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            element: 'category'
                            value: 'bag'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '4df6775c659d452bafe348259115b839'
                        key: {
                            sys_security_acl: '31bdff60221b4a3592a9b95a3672fb3d'
                            sys_user_role: {
                                id: 'b3e8d5c21dfb49368c74983153ab5800'
                                key: {
                                    name: 'x_2334487_lost_and.security'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '4dfa0338db604c7386749661b9acd550'
                        key: {
                            sys_security_acl: '62635d1f910c4c79a4f615afb98202fd'
                            sys_user_role: {
                                id: 'b00b9fac8dc74dae9214bc9d96ee6d32'
                                key: {
                                    name: 'x_2334487_lost_and.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '4e8975c2e6374d07bac1eb7cd4fe66fc'
                        key: {
                            sys_security_acl: 'a9e51cc328754778a908f0971503f986'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4f6de5b709594517b9412044ff289dc5'
                        key: {
                            sys_ui_section: {
                                id: '28e214fb942345e7a0209db9a3252aee'
                                key: {
                                    name: 'x_2334487_lost_and_match'
                                    caption: 'Photo comparison'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'found_item.ai_photo_tags'
                            position: '7'
                        }
                    },
                    {
                        table: 'par_dashboard_permission'
                        id: '4ffc2fd22dea474a8e40dcfe756cd76f'
                        key: {
                            dashboard: '02a7e935e4c84b1bb242e4e9318dcbca'
                            user: 'NULL'
                            group: 'NULL'
                            role: {
                                id: '99f3114296944914992c6ba51250f687'
                                key: {
                                    name: 'x_2334487_lost_and.lost_found_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sc_cat_item_catalog'
                        id: '50152695557a45ceb52269b49c2b374a'
                        deleted: false
                        key: {
                            sc_cat_item: '3826ca175a7849b28aa4c10fcf90eabb'
                            sc_catalog: 'e0d08b13c3330100c8b837659bba8fb4'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5036226692964dd5aefb514f58d46789'
                        key: {
                            name: 'x_2334487_lost_and_custody_log'
                            element: 'timestamp'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '509e9a28b65f4a4fb70fd12251ad4fa3'
                        key: {
                            document_key: '858d8429402343168cab55cb9fd29a46'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '50bdde4b47514022a3c7c5426abf60db'
                        key: {
                            name: 'x_2334487_lost_and_registration'
                            element: 'state'
                            value: 'rejected'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '50d3724b2df148b3b9a5a4aab7c1af83'
                        key: {
                            sys_ui_section: {
                                id: '1551103e41684fb9ae97fc18fbbe5896'
                                key: {
                                    name: 'x_2334487_lost_and_match'
                                    caption: 'Match Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'found_item'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '51c7b3a54375451ca663584bb957bdd5'
                        key: {
                            sys_ui_form: {
                                id: 'fd63a21461184aee82dccea8c73de505'
                                key: {
                                    name: 'x_2334487_lost_and_location'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '8760adac5de5441cb853922af9c7f49d'
                                key: {
                                    name: 'x_2334487_lost_and_location'
                                    caption: 'Location Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '51fe0a52fa2f4b3e8d22bada80d2db8e'
                        key: {
                            name: 'x_2334487_lost_and_claim'
                            element: 'verification_state'
                            value: 'rejected'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '522c4f6011714090914dd1c5d3edbd1a'
                        key: {
                            name: 'x_2334487_lost_and_custody_log'
                            element: 'event'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '5295ff3720c7422a82fce93f4fe86060'
                        key: {
                            sys_security_acl: '96cd2bc351604bd0876e41baf2fc34a1'
                            sys_user_role: {
                                id: '99f3114296944914992c6ba51250f687'
                                key: {
                                    name: 'x_2334487_lost_and.lost_found_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '52a77830019245c9838140621cfb888a'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'returned_on'
                            language: 'en'
                        }
                    },
                    {
                        table: 'question_choice'
                        id: '52e1d24c0512440f84851aa5ed8cd238'
                        key: {
                            question: {
                                id: '43d90220a74845f88a5bb9561b21d96a'
                                key: {
                                    cat_item: 'd70c8d5f44864dfeb3f47545e762a33d'
                                    variable_set: 'NULL'
                                    name: 'found_category'
                                }
                            }
                            value: 'wallet'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '53025d5cd65841a2a4adf74cf8bd4b89'
                        key: {
                            name: 'x_2334487_lost_and_custody_log'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '530bcc28b3e04b58b39b5b2449a85241'
                        key: {
                            sys_ui_section: {
                                id: '1551103e41684fb9ae97fc18fbbe5896'
                                key: {
                                    name: 'x_2334487_lost_and_match'
                                    caption: 'Match Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '539050883d6341b0aded7fc3cc80d315'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'state'
                            value: 'handover_pending'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '53b29b2b7944434881beba15c30c7052'
                        key: {
                            sys_security_acl: '0de05f5d9b314b3a9125b65e40c428c1'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '540491c6a6b74591a418c98ec47b2e29'
                        key: {
                            sys_ui_section: {
                                id: '1551103e41684fb9ae97fc18fbbe5896'
                                key: {
                                    name: 'x_2334487_lost_and_match'
                                    caption: 'Match Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '5407bf392329416cb306bfc131e7712f'
                        key: {
                            sys_security_acl: '79dff2c5a47344a9bd9abf4ac863194b'
                            sys_user_role: {
                                id: 'b00b9fac8dc74dae9214bc9d96ee6d32'
                                key: {
                                    name: 'x_2334487_lost_and.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '54139b23e43043efb5c1a4f7482d29a0'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            element: 'ai_photo_status'
                            value: 'done'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5421a9fb96004c4fba493e0e9be7c4a7'
                        key: {
                            name: 'x_2334487_lost_and_match'
                            element: 'score_breakdown'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5468b8d0825d4c46b59a76a50b58eee6'
                        key: {
                            name: 'x_2334487_lost_and_claim'
                            element: 'assignment_group'
                            language: 'en'
                        }
                    },
                    {
                        table: 'item_option_new'
                        id: '54a5edc6c6924e47912bb7b9609b2702'
                        key: {
                            cat_item: '7c8417477da040b99cf66170914c9826'
                            variable_set: 'NULL'
                            name: 'lost_brand'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '54c44bffc2e74e1782d1023e2ceaddab'
                        key: {
                            sys_ui_section: {
                                id: '848d5a9a75f643c2b7bf44be4d361311'
                                key: {
                                    name: 'x_2334487_lost_and_found_item'
                                    caption: 'Location and Time'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'found_location'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '54ed8862cb2440c49556c8a1057b311b'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'other_details'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '551f2472ae474a4290a5e2c1e6b38694'
                        key: {
                            sys_security_acl: '85f88b4dd9b949dba77cb8a15c2fcee1'
                            sys_user_role: {
                                id: 'b00b9fac8dc74dae9214bc9d96ee6d32'
                                key: {
                                    name: 'x_2334487_lost_and.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '557491357842401682c67d65c6f98198'
                        key: {
                            sys_security_acl: 'd374a438c2be4ff7827b7b760fce4f38'
                            sys_user_role: {
                                id: 'b3e8d5c21dfb49368c74983153ab5800'
                                key: {
                                    name: 'x_2334487_lost_and.security'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5603cac03e0145ac9f5ee8efd5b61c61'
                        key: {
                            sys_ui_section: {
                                id: 'ce82872a8c8a4fbdb6256191996c968b'
                                key: {
                                    name: 'x_2334487_lost_and_custody_log'
                                    caption: 'Custody Log Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '561db86c98d448589d99e4b9d746a05e'
                        key: {
                            sys_ui_form: {
                                id: '7d012a9928414248a722da86e718a630'
                                key: {
                                    name: 'x_2334487_lost_and_claim'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '24b8246476804ccda056fdc72634f817'
                                key: {
                                    name: 'x_2334487_lost_and_claim'
                                    caption: 'Collection check'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '567290177c154524a0516398649edfb4'
                        key: {
                            sys_security_acl: '0594c2bbd3714f3a9fd1406a4804a238'
                            sys_user_role: {
                                id: '624fb2c2eb1b41a7b640a08ac42bc8c7'
                                key: {
                                    name: 'x_2334487_lost_and.auditor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '56cc9cd6a7cc49a5827f323bbad9748a'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            element: 'item_title'
                        }
                    },
                    {
                        table: 'sc_cat_item_user_criteria_mtom'
                        id: '5712a06a2e50404fae007943c48c06b0'
                        key: {
                            sc_cat_item: '3826ca175a7849b28aa4c10fcf90eabb'
                            user_criteria: 'ec942e5959644724a47e4a1c87fc60b1'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '572a8b1657d9444abf8f941d9535af19'
                        key: {
                            sys_security_acl: '42e060c15dc7496d9397781e75e22668'
                            sys_user_role: {
                                id: 'b00b9fac8dc74dae9214bc9d96ee6d32'
                                key: {
                                    name: 'x_2334487_lost_and.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '577f2d4b55fb4c07ba928442c4e785ea'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '578ec88d56e246ec96600bf98bab8e36'
                        key: {
                            sys_security_acl: 'fc8a90f6f02c4d188e5701287619bc80'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '57b680407f0d4c9ba23a743c7e6595d4'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'category'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '57f7af4b61714d6e9359ec6a06ad9a1b'
                        key: {
                            name: 'x_2334487_lost_and_claim'
                            element: 'lost_item'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '58d1d8e23a024dcfb5964aad97bbcf7f'
                        key: {
                            document_key: '6c93321963cb457b908b1365b83b4edc'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '58e456e40e3d4b80bfae83a2bce1fc8e'
                        key: {
                            name: 'x_2334487_lost_and_claim'
                            caption: 'Claim Details'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '58e91be157054b969393d1e4f4448f4a'
                        key: {
                            sys_ui_section: {
                                id: '58e456e40e3d4b80bfae83a2bce1fc8e'
                                key: {
                                    name: 'x_2334487_lost_and_claim'
                                    caption: 'Claim Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '5913d283d3f0476a8a873b809e8e5b92'
                        key: {
                            sys_security_acl: '0a37e55a8e194cdd929cb716c13e538a'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '59682ddae13348eeb82eabd0ed73ccf0'
                        key: {
                            name: 'x_2334487_lost_and_claim'
                            element: 'approver'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '598c3be4c1254d52ac0ff0950ab1f89e'
                        key: {
                            sys_security_acl: '42e060c15dc7496d9397781e75e22668'
                            sys_user_role: {
                                id: 'a27b5021a96f46eb8a17a28a5b79d528'
                                key: {
                                    name: 'x_2334487_lost_and.student'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '59f5b5a82b1f4188bbbaaca077ca064f'
                        key: {
                            sys_security_acl: 'c2cd886528b14dc6a3462d4a32e3d3f7'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '5a03980f15424aedbd0308f6b17ee564'
                        key: {
                            sys_security_acl: '1049335185694948b0c36e60754edd22'
                            sys_user_role: {
                                id: 'b00b9fac8dc74dae9214bc9d96ee6d32'
                                key: {
                                    name: 'x_2334487_lost_and.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '5a72421959c34372b7e3f52210509151'
                        key: {
                            sys_security_acl: 'c3852d58809e49cdbf49392b567acb06'
                            sys_user_role: {
                                id: 'b3e8d5c21dfb49368c74983153ab5800'
                                key: {
                                    name: 'x_2334487_lost_and.security'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '5a80e6a492c14a56b72a60e5296969e6'
                        key: {
                            sys_security_acl: '71009b4bd51c486287c3d12f379dfccc'
                            sys_user_role: {
                                id: 'b00b9fac8dc74dae9214bc9d96ee6d32'
                                key: {
                                    name: 'x_2334487_lost_and.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_agent_access_role_mapping'
                        id: '5ab3590a7756445e8937d29a85e28187'
                        key: {
                            agent_access_config: {
                                id: '1b3e85dcce824f538c151a0b384db651'
                                key: {
                                    agent: 'c375f91bc4b343dab92d231e7bda7846'
                                }
                            }
                            role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5ac5c8c94aa14ffda3f5f3b4cc4b8d46'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '5aca96fdfec2412791c9fb0eb2be968e'
                        key: {
                            sys_security_acl: '2e61ebe9b0c4443ca797b4c886b10bc8'
                            sys_user_role: {
                                id: '99f3114296944914992c6ba51250f687'
                                key: {
                                    name: 'x_2334487_lost_and.lost_found_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '5c2d3d56d5064c3faae9bd26ea3c7d53'
                        key: {
                            document_key: '003a1bab027e4a0eb0e0a8a1374aa3dd'
                            variable: '53fb0f535320220002c6435723dc34ec'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '5c2da32c2cd94bd79a74c314196de09c'
                        key: {
                            document_key: '30f42de7d6a94697b4370379d542ded1'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '5c39ce30a76b4a0faefc12ecb892ae7f'
                        key: {
                            name: 'x_2334487_lost_and_registration'
                            element: 'state'
                            value: 'pending'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5c4adc30503541b589fd60e21c3f4372'
                        key: {
                            name: 'x_2334487_lost_and_claim'
                            element: 'reviewed_on'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '5c7c704727364318b03127afc05ed4ff'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            caption: 'Location and Time'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'item_option_new'
                        id: '5cab5dac0e1d4dbaa68210dda4e7444a'
                        key: {
                            cat_item: 'd70c8d5f44864dfeb3f47545e762a33d'
                            variable_set: 'NULL'
                            name: 'found_when'
                        }
                    },
                    {
                        table: 'sc_cat_item_catalog'
                        id: '5cd197691fc84511b8e2462125803191'
                        key: {
                            sc_cat_item: '3826ca175a7849b28aa4c10fcf90eabb'
                            sc_catalog: '9b382b11c780484faac9db1209479f17'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '5d2e42af7a15483e990d0e7f723d0616'
                        deleted: true
                        key: {
                            sys_security_acl: '812635172a1a4c79b3f53f9a572c47d7'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'question_choice'
                        id: '5d68b6a8b5384b5caf1cb5b8eb34ca67'
                        key: {
                            question: {
                                id: '5e060574797b4a23b623e00d64c27e43'
                                key: {
                                    cat_item: '7c8417477da040b99cf66170914c9826'
                                    variable_set: 'NULL'
                                    name: 'lost_category'
                                }
                            }
                            value: 'bag'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '5d6e5568f4cc4ef79420d01bb1200517'
                        key: {
                            sys_security_acl: '0de05f5d9b314b3a9125b65e40c428c1'
                            sys_user_role: {
                                id: 'b3e8d5c21dfb49368c74983153ab5800'
                                key: {
                                    name: 'x_2334487_lost_and.security'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '5da5a6b0ccdc4fb9b26394a28466c2c3'
                        key: {
                            name: 'x_2334487_lost_and_claim'
                            element: 'id_type'
                            value: 'government_id'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '5e02845858f94e8898c3f40fe4330a1c'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'category'
                            value: 'other'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'item_option_new'
                        id: '5e060574797b4a23b623e00d64c27e43'
                        key: {
                            cat_item: '7c8417477da040b99cf66170914c9826'
                            variable_set: 'NULL'
                            name: 'lost_category'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '5e8d6b07901f4c27ae9bbca02e69e677'
                        key: {
                            sys_security_acl: '89bfae22e22946d993ae6e3ad2bf7116'
                            sys_user_role: {
                                id: 'b00b9fac8dc74dae9214bc9d96ee6d32'
                                key: {
                                    name: 'x_2334487_lost_and.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '5ef173a3663142238dabc1365133d815'
                        key: {
                            sys_security_acl: '71009b4bd51c486287c3d12f379dfccc'
                            sys_user_role: {
                                id: 'b3e8d5c21dfb49368c74983153ab5800'
                                key: {
                                    name: 'x_2334487_lost_and.security'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '5f317eca7dda4fb4ac7b68d483d51b90'
                        key: {
                            sys_security_acl: '31bdff60221b4a3592a9b95a3672fb3d'
                            sys_user_role: {
                                id: 'b00b9fac8dc74dae9214bc9d96ee6d32'
                                key: {
                                    name: 'x_2334487_lost_and.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5f83d4ef369649ffb3291b3553a36a95'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '58e456e40e3d4b80bfae83a2bce1fc8e'
                                key: {
                                    name: 'x_2334487_lost_and_claim'
                                    caption: 'Claim Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5f8c9ad339fb45b39838a10f06f8705f'
                        key: {
                            sys_ui_section: {
                                id: '1551103e41684fb9ae97fc18fbbe5896'
                                key: {
                                    name: 'x_2334487_lost_and_match'
                                    caption: 'Match Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'confidence_score'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5fd44cd3420e46f4905f5d841f0d2fc6'
                        key: {
                            name: 'x_2334487_lost_and_claim'
                            element: 'reviewed_by'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '607a93c3acd04fd9a076573e5cf222be'
                        key: {
                            name: 'x_2334487_lost_and_match'
                            element: 'rule_score'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_aia_version'
                        id: '608b01d5efb548fb82841d4b7fcd3798'
                        key: {
                            target_id: 'c375f91bc4b343dab92d231e7bda7846'
                            version_name: 'V1'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '61125dcb5630471caf3551b06a4aa840'
                        key: {
                            sys_security_acl: 'fdf0524c270840469ff177d50db47d7b'
                            sys_user_role: {
                                id: 'b00b9fac8dc74dae9214bc9d96ee6d32'
                                key: {
                                    name: 'x_2334487_lost_and.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '613d2ad6b3fe4d8287952ca65b1c8be6'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '618385ddba32464994d2a3d194599af8'
                        key: {
                            name: 'x_2334487_lost_and_registration'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '61bb697aa3b0477e815224a38e8783fb'
                        key: {
                            sys_ui_section: {
                                id: '8760adac5de5441cb853922af9c7f49d'
                                key: {
                                    name: 'x_2334487_lost_and_location'
                                    caption: 'Location Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'campus_zone'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '6200b381a3e64e5f88dc7a6fb0675859'
                        key: {
                            sys_security_acl: '0a37e55a8e194cdd929cb716c13e538a'
                            sys_user_role: {
                                id: '624fb2c2eb1b41a7b640a08ac42bc8c7'
                                key: {
                                    name: 'x_2334487_lost_and.auditor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '624fb2c2eb1b41a7b640a08ac42bc8c7'
                        key: {
                            name: 'x_2334487_lost_and.auditor'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '6259608705f24404818c927036f6d2df'
                        key: {
                            document_key: '6c93321963cb457b908b1365b83b4edc'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '626d56c6d74e47f9bfe3bd5ac41a1fff'
                        key: {
                            sys_security_acl: '89bfae22e22946d993ae6e3ad2bf7116'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '62a66fa23faa40ea889fce6ba4278a58'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            element: 'state'
                            value: 'open'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '62b83587bf3a4a3d83ea753baa8c1f80'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'disposed_on'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '630eb3c1b8c747f881d00236f6a23d63'
                        key: {
                            sys_ui_section: {
                                id: '1ee959e1035442cc9d4c4195141c0426'
                                key: {
                                    name: 'x_2334487_lost_and_found_item'
                                    caption: 'Item Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'logged_by'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '63181b80ab7c47ffb08dd43946a41ea4'
                        key: {
                            name: 'x_2334487_lost_and_registration'
                            element: 'consent_on'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '633c21cd64cc4bf0ba08d928a2b4260e'
                        key: {
                            sys_security_acl: '30550a5af64343ed9c0960d4f1d03784'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '63439d314d2443679498992e4aa6775d'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            element: 'ai_photo_status'
                            value: 'pending'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6344a163d8744b4e973d502faddef304'
                        key: {
                            name: 'x_2334487_lost_and_registration'
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '635d8dc196e84ed7a8e27520d4cc1466'
                        key: {
                            sys_security_acl: '24c3fcf6e47c4d30b5d8f669743c104d'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '63be128bdecb4a7f824b52e74cc66293'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            element: 'ai_photo_status'
                            value: 'error'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '659427193bf748aaa17135de23d99e2a'
                        key: {
                            sys_security_acl: 'c73a93f2d58d4ab1a0302d100fd289c9'
                            sys_user_role: {
                                id: 'b3e8d5c21dfb49368c74983153ab5800'
                                key: {
                                    name: 'x_2334487_lost_and.security'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '65b9336508a5418c89074dfb082317ae'
                        key: {
                            sys_ui_section: {
                                id: '5c7c704727364318b03127afc05ed4ff'
                                key: {
                                    name: 'x_2334487_lost_and_lost_item'
                                    caption: 'Location and Time'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '66bb8c5aecad4e77ad81ffe6cefde78b'
                        key: {
                            sys_security_acl: 'd8fa1324b9e64c4faa0ffe18866d1665'
                            sys_user_role: {
                                id: 'b3e8d5c21dfb49368c74983153ab5800'
                                key: {
                                    name: 'x_2334487_lost_and.security'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '66ceb1e1e78d4ee6bb04d9323fd3b792'
                        key: {
                            document_key: '9e69394de7544bd0884618c3be50b804'
                            variable: '501c8f535320220002c6435723dc34da'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '66f8e9b8a1d34f47bb54b9e3c9f06b70'
                        key: {
                            document_key: '9746086fadd34578977b8b501d4cba10'
                            variable: 'b86c0427531000109e02ddeeff7b1227'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '672e1936d3ea4e80a25aa13f54c832e9'
                        key: {
                            id: '779f00757bab4ecfab62eb38426ad530'
                            table: 'var__m_atf_input_variable_17a72288df60220062fe6c7a4df26397'
                            field: 'record_id'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '674b8fd0e42f44a59aabd4ba6dd6606a'
                        key: {
                            name: 'x_2334487_lost_and_custody_log'
                            element: 'event'
                        }
                    },
                    {
                        table: 'question_choice'
                        id: '6777eeefe0124fc1bcfb17db6c8a2195'
                        key: {
                            question: {
                                id: '5e060574797b4a23b623e00d64c27e43'
                                key: {
                                    cat_item: '7c8417477da040b99cf66170914c9826'
                                    variable_set: 'NULL'
                                    name: 'lost_category'
                                }
                            }
                            value: 'keys'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6778c8f06c244333a5099be09044c123'
                        key: {
                            sys_ui_section: {
                                id: '28e214fb942345e7a0209db9a3252aee'
                                key: {
                                    name: 'x_2334487_lost_and_match'
                                    caption: 'Photo comparison'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '67c97ab4eeef44eab4e1aed2b0125279'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            element: 'wa_sender_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '67efb1667de84848a97129f741b172d0'
                        key: {
                            name: 'x_2334487_lost_and_claim'
                            element: 'proof_of_ownership'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '67fdfe90c142426e86dca726129b2b87'
                        key: {
                            sys_security_acl: 'ffada157397a4ba3a2138799e0351ece'
                            sys_user_role: {
                                id: 'b00b9fac8dc74dae9214bc9d96ee6d32'
                                key: {
                                    name: 'x_2334487_lost_and.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '67ffc4c6504d4648938ae6dc55dd4149'
                        key: {
                            document_key: 'a349d2a2930a427da61cbb96c87493de'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '68ab047f567a4eeda499fa388e3ad98e'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'disposal_method'
                            value: 'recycle'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '69229e5b9efe4601965d98a2f85484f7'
                        deleted: true
                        key: {
                            sys_security_acl: '89289624046f43c794d05efaf81b12bb'
                            sys_user_role: {
                                id: '99f3114296944914992c6ba51250f687'
                                key: {
                                    name: 'x_2334487_lost_and.lost_found_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '69bb577b97d44e1cba96c73580a4fc84'
                        key: {
                            sys_security_acl: '0e3b8fa7dcbb4e5287a9764ce3379563'
                            sys_user_role: {
                                id: 'b00b9fac8dc74dae9214bc9d96ee6d32'
                                key: {
                                    name: 'x_2334487_lost_and.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6a1113c710364962ac2f68c22470d525'
                        key: {
                            name: 'x_2334487_lost_and_registration'
                            element: 'college_id'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6a123c241058428899555de862084b9c'
                        key: {
                            name: 'x_2334487_lost_and_registration'
                            element: 'department'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '6a887559ca094b5a80b7e02a54743c3d'
                        key: {
                            sys_security_acl: '96cd2bc351604bd0876e41baf2fc34a1'
                            sys_user_role: {
                                id: 'b3e8d5c21dfb49368c74983153ab5800'
                                key: {
                                    name: 'x_2334487_lost_and.security'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6a8f20bb9cef4957bc77535bd252f00f'
                        key: {
                            name: 'x_2334487_lost_and_match'
                            element: 'rule_score'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: '6aa4bb51a7524ef4bc6abd24469d7803'
                        key: {
                            category: 'x_2334487_lost_and_registration'
                            prefix: 'REG'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6ad710a253c84f7f845f74f02c1395b3'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'logged_by'
                        }
                    },
                    {
                        table: 'question_choice'
                        id: '6b16139c83994d87aace8e29f1256cdd'
                        key: {
                            question: {
                                id: '43d90220a74845f88a5bb9561b21d96a'
                                key: {
                                    cat_item: 'd70c8d5f44864dfeb3f47545e762a33d'
                                    variable_set: 'NULL'
                                    name: 'found_category'
                                }
                            }
                            value: 'phone'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '6b436305b2d4436787f1a090892e65bb'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'category'
                            value: 'wallet'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sp_page'
                        id: '6b54bd9845384deaa3f2d5baf44173ec'
                        key: {
                            id: 'x_2334487_lost_and_portal_login'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '6b8bbebf1d2a413397803f3ace60d2b8'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'category'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6b8fa1f5335743b7b12046c6d917e358'
                        key: {
                            name: 'x_2334487_lost_and_claim'
                            element: 'found_item'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '6bea735abaaa4b1ba22fe905741f2e96'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            element: 'category'
                            value: 'id_card'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6c44ed7efd6e4ad09a82927b8c6305bb'
                        key: {
                            sys_ui_section: {
                                id: '5c7c704727364318b03127afc05ed4ff'
                                key: {
                                    name: 'x_2334487_lost_and_lost_item'
                                    caption: 'Location and Time'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'last_seen_date'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6cc68bcf71614a898e4935c5af5020a2'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            element: 'returned_on'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '6cdc0084cb0040d09594c2704ce36ac6'
                        key: {
                            sys_security_acl: 'd374a438c2be4ff7827b7b760fce4f38'
                            sys_user_role: {
                                id: 'a27b5021a96f46eb8a17a28a5b79d528'
                                key: {
                                    name: 'x_2334487_lost_and.student'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6d1bac7be3a04c50a33b8b15ef890f3d'
                        key: {
                            name: 'x_2334487_lost_and_match'
                            element: 'band'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6dc14c86182d4322b87d95249873f3dd'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'found_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '6dcfc5b4bdaa4e349fc5e4267a88b580'
                        key: {
                            document_key: 'b3f0ecdd43b040fcad1d7b465b972efc'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '6e23a655cb2e4885bf2d4131722824cd'
                        key: {
                            document_key: '63fccf595ab542b0aa74e681caecdc4a'
                            variable: '586e2c4253e0220002c6435723dc3415'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6e62fa16d2f542c09ec13252ed5bb2e4'
                        key: {
                            name: 'x_2334487_lost_and_claim'
                            element: 'id_checked'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '6f0847788f894f7ba0fcb811a1923a1c'
                        key: {
                            sys_security_acl: '8774659ed3c54d1681acf0326c9ae007'
                            sys_user_role: {
                                id: '99f3114296944914992c6ba51250f687'
                                key: {
                                    name: 'x_2334487_lost_and.lost_found_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '6f3e0d16b93d4c5baf18d62a48e91f77'
                        key: {
                            document_key: '779f00757bab4ecfab62eb38426ad530'
                            variable: '46dbcb535320220002c6435723dc3409'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '6fdd80352f56422fb19d90220d174ae4'
                        key: {
                            sys_ui_form: {
                                id: '402b9519ab364a2e86f59a680d588efc'
                                key: {
                                    name: 'x_2334487_lost_and_found_item'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '1ee959e1035442cc9d4c4195141c0426'
                                key: {
                                    name: 'x_2334487_lost_and_found_item'
                                    caption: 'Item Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '6ff1b3b4ba4b421eac40fbe1e79afb2e'
                        key: {
                            document_key: '9e69394de7544bd0884618c3be50b804'
                            variable: '53fb0f535320220002c6435723dc34ec'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7032450747494c84b624b56b6f22c4f1'
                        key: {
                            document_key: '37ec85330def4f0196d65d2a3dd327ab'
                            variable: 'bc4c43935320220002c6435723dc34a2'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '7033a40547b24ad4b5fcc69a3d12158a'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '711bc5175917419f995ac99978e1ea0a'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'colour'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '7152fbaffd5446008c501b4f17d2e16c'
                        key: {
                            name: 'x_2334487_lost_and_claim'
                            element: 'verification_state'
                        }
                    },
                    {
                        table: 'par_dashboard_visibility'
                        id: '72460c2cea50465da86e49366089d261'
                        deleted: true
                        key: {
                            dashboard: '02a7e935e4c84b1bb242e4e9318dcbca'
                            experience: '08c73d60537101100834ddeeff7b1287'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '7254ed99c8444f17a1aa0920bae0e860'
                        key: {
                            sys_security_acl: 'af17440f07544820b2d44c830ec5de2f'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '72940cfbd45841e6948f965775b3b5d7'
                        key: {
                            sys_security_acl: '07a357d5f0cc454cb021e6b35ef68821'
                            sys_user_role: {
                                id: '624fb2c2eb1b41a7b640a08ac42bc8c7'
                                key: {
                                    name: 'x_2334487_lost_and.auditor'
                                }
                            }
                        }
                    },
                    {
                        table: 'item_option_new'
                        id: '72e777dbdad941b2a4cd746dfc3843da'
                        key: {
                            cat_item: '3826ca175a7849b28aa4c10fcf90eabb'
                            variable_set: 'NULL'
                            name: 'claim_proof'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '72fca47a1cc04f5896de43172c64c6a1'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'found_location'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '734ac1b4726a4737a51ac115a111f6b2'
                        key: {
                            name: 'x_2334487_lost_and_claim'
                            element: 'reviewed_by'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '735234c9bc044805a9ecda51b34c3cb7'
                        key: {
                            document_key: 'ffa7b2d942624db5899cb20ec378231e'
                            variable: '61991fe1c3323300eaac11fe81d3aef1'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '737087086ea348dcb5c4a282d169c9f9'
                        key: {
                            sys_security_acl: 'd374a438c2be4ff7827b7b760fce4f38'
                            sys_user_role: {
                                id: '624fb2c2eb1b41a7b640a08ac42bc8c7'
                                key: {
                                    name: 'x_2334487_lost_and.auditor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '73f9ba63868940489677403929536bed'
                        key: {
                            ui_policy: {
                                id: '10e7c0f4b876438ebd4917e4c18a01fc'
                                key: {
                                    table: 'x_2334487_lost_and_claim'
                                    short_description: 'Show and require Approver when Claim is Approved'
                                }
                            }
                            field: 'approver'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '743102f960024d038ec3e1513ee482be'
                        key: {
                            name: 'x_2334487_lost_and_registration'
                            element: 'user_type'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '7449829afe7a45fb8319759ebed918aa'
                        key: {
                            name: 'x_2334487_lost_and_registration'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '748ee329c6e34e0bbecb8eb42fb2d5c1'
                        key: {
                            document_key: '7fd228db3f8d4efca92d54447910e79e'
                            variable: 'bc4c43935320220002c6435723dc34a2'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '74bc99cd26564dec9c9355879745d9dc'
                        key: {
                            sys_security_acl: '89bfae22e22946d993ae6e3ad2bf7116'
                            sys_user_role: {
                                id: 'b3e8d5c21dfb49368c74983153ab5800'
                                key: {
                                    name: 'x_2334487_lost_and.security'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '74cc3221ad8445ac98709faba0f9437b'
                        key: {
                            sys_security_acl: 'fe8b7afba3b6454383fceb3c8fa9471b'
                            sys_user_role: {
                                id: 'a27b5021a96f46eb8a17a28a5b79d528'
                                key: {
                                    name: 'x_2334487_lost_and.student'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '74e55c4dbd424e1dbb4722f26a03c044'
                        key: {
                            document_key: '30f42de7d6a94697b4370379d542ded1'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '74e7518bbcf64f14a1aa82648b0d075c'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'ai_photo_description'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7507ece0089e4099b5a2b5dd7fb60eb0'
                        key: {
                            name: 'x_2334487_lost_and_location'
                            element: 'campus_zone'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '75198e81c23e41b5a9aa7b9266c9e184'
                        key: {
                            name: 'x_2334487_lost_and_custody_log'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '758fe16fc96f4cd9a4ebd09a4051ef5c'
                        key: {
                            sys_security_acl: 'ffb3b4089cf14003b4751907f1d8ba54'
                            sys_user_role: {
                                id: '624fb2c2eb1b41a7b640a08ac42bc8c7'
                                key: {
                                    name: 'x_2334487_lost_and.auditor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '75e055d14d88455d8db4f200e453db2b'
                        key: {
                            sys_security_acl: '71009b4bd51c486287c3d12f379dfccc'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '763c0623bdaf4f54b352ce8f312f24a5'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            element: 'reporter'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '76a4e070dea446e1ba2f4c61e98ada8f'
                        key: {
                            name: 'x_2334487_lost_and_registration'
                            element: 'reviewed_on'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '771be49a96a242229df3b5cd1ef4f0a0'
                        key: {
                            sys_security_acl: 'c3f9d4f4882e4281b6aac4d99bb3be63'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7731bc27b2444fb8b4f5b35cc637ff50'
                        key: {
                            name: 'x_2334487_lost_and_registration'
                            element: 'number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '77433dfe66e6475181a27d0f67692eb7'
                        key: {
                            document_key: '1005965d12174bff9be1fc9969b879c1'
                            variable: 'b86c0427531000109e02ddeeff7b1227'
                        }
                    },
                    {
                        table: 'sn_aia_trigger_configuration'
                        id: '778697ebef25410899874bc98d17e4d1'
                        key: {
                            name: 'Lost and Found - new found item'
                            usecase: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7803fb643398419eb8be7d4850676200'
                        key: {
                            name: 'x_2334487_lost_and_registration'
                            element: 'last_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: '790399c1eee3422e8ee6770ed5a28538'
                        key: {
                            role: {
                                id: '99f3114296944914992c6ba51250f687'
                                key: {
                                    name: 'x_2334487_lost_and.lost_found_admin'
                                }
                            }
                            contains: {
                                id: 'b3e8d5c21dfb49368c74983153ab5800'
                                key: {
                                    name: 'x_2334487_lost_and.security'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '792127a1012b45fa800b565b115772af'
                        key: {
                            document_key: '9746086fadd34578977b8b501d4cba10'
                            variable: '915990ab531000109e02ddeeff7b12f8'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '796db2e2d0344070b13a68d13552a03c'
                        key: {
                            sys_security_acl: 'ebad7b70b23e41789f7b7e164bd135bb'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '79f857d3c55e47fcada2c0e576f2dff9'
                        key: {
                            sys_security_acl: '0de05f5d9b314b3a9125b65e40c428c1'
                            sys_user_role: {
                                id: '624fb2c2eb1b41a7b640a08ac42bc8c7'
                                key: {
                                    name: 'x_2334487_lost_and.auditor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '7a2b330448744664994afa382a006780'
                        key: {
                            sys_security_acl: '0a37e55a8e194cdd929cb716c13e538a'
                            sys_user_role: {
                                id: 'b00b9fac8dc74dae9214bc9d96ee6d32'
                                key: {
                                    name: 'x_2334487_lost_and.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '7a5778c958b045a3a86275652d4ee9f3'
                        key: {
                            sys_ui_form: {
                                id: '7d012a9928414248a722da86e718a630'
                                key: {
                                    name: 'x_2334487_lost_and_claim'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '58e456e40e3d4b80bfae83a2bce1fc8e'
                                key: {
                                    name: 'x_2334487_lost_and_claim'
                                    caption: 'Claim Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7a64422b3d1c4fe1bce464a65eaeacd5'
                        key: {
                            document_key: '56681b106a9045fe8f15d3086c52249c'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sn_aia_trigger_agent_usecase_m2m'
                        id: '7a7240ae0233494fa7deeef9317b287e'
                        key: {
                            trigger_configuration: {
                                id: 'ac3fa8956506416391b823397fa871d8'
                                key: {
                                    name: 'Lost and Found - new lost report'
                                    usecase: 'NULL'
                                }
                            }
                            related_resource_record: 'c375f91bc4b343dab92d231e7bda7846'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7a7c292b38d74485af73654f5e22c1a8'
                        key: {
                            name: 'x_2334487_lost_and_registration'
                            element: 'last_name'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '7a932815897b4cda8eaa164d219ab25b'
                        key: {
                            id: '9e69394de7544bd0884618c3be50b804'
                            table: 'var__m_atf_input_variable_17a72288df60220062fe6c7a4df26397'
                            field: 'record_id'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '7aa79f09c70e487f96830f818823d889'
                        key: {
                            sys_security_acl: 'fdf0524c270840469ff177d50db47d7b'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '7af0156ee61b439f898696cc7129c1d4'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            caption: 'Item Details'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '7b3952d9ea164dc09666ca706a052ddc'
                        key: {
                            sys_security_acl: 'f6f72c8b8ac2424a9506f3871426a9c8'
                            sys_user_role: {
                                id: 'b3e8d5c21dfb49368c74983153ab5800'
                                key: {
                                    name: 'x_2334487_lost_and.security'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '7b58f12c1cab4cdeb0004bff0a33c3c9'
                        key: {
                            sys_security_acl: '96cd2bc351604bd0876e41baf2fc34a1'
                            sys_user_role: {
                                id: 'b00b9fac8dc74dae9214bc9d96ee6d32'
                                key: {
                                    name: 'x_2334487_lost_and.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '7b8cfc08d88f4e53979ecb197abd0f7a'
                        key: {
                            id: '9e69394de7544bd0884618c3be50b804'
                            table: 'var__m_atf_input_variable_17a72288df60220062fe6c7a4df26397'
                            field: 'field_values'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7bb313c3acde4a95bec6f75158451389'
                        key: {
                            name: 'x_2334487_lost_and_claim'
                            element: 'item_confirmed'
                            language: 'en'
                        }
                    },
                    {
                        table: 'catalog_ui_policy_action'
                        id: '7c25fa7299bb4c298337dd614ca3622b'
                        key: {
                            ui_policy: 'f1b905270776454f8e966c0969b8f5cf'
                            catalog_variable: 'IO:54a5edc6c6924e47912bb7b9609b2702'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '7c2e5d663bc44a6393c8becd6c5fdec9'
                        key: {
                            sys_security_acl: '86430be6b7254934851e8ffba190d7b4'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '7c4ce8790b1c461181f4a4a3072705be'
                        key: {
                            name: 'x_2334487_lost_and_custody_log'
                            element: 'event'
                            value: 'released'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '7c7444c7ae03441cb7ebc01f7e473c98'
                        key: {
                            sys_security_acl: 'f254d628ccb341f89312f4cbbafbe3cf'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '7d012a9928414248a722da86e718a630'
                        key: {
                            name: 'x_2334487_lost_and_claim'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7d193823e0b64d9a9861e2dc50f9f8c5'
                        key: {
                            sys_ui_section: {
                                id: '1ee959e1035442cc9d4c4195141c0426'
                                key: {
                                    name: 'x_2334487_lost_and_found_item'
                                    caption: 'Item Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'number'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7d77e464a1eb4bea98136e6cb70c440e'
                        key: {
                            document_key: '56681b106a9045fe8f15d3086c52249c'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '7d7d6af267484aa7ab3dca42b69f9f6e'
                        key: {
                            name: 'x_2334487_lost_and_match'
                            element: 'band'
                            value: 'low'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7d83b44abd2348719c7e08ad1657f74f'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'assignment_group'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '7d8b8d949e9441eeba2d2b1c3439cf5d'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            element: 'ai_photo_status'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '7de91e0b2fea4cf7870cb78897c364ea'
                        key: {
                            sys_security_acl: 'f254d628ccb341f89312f4cbbafbe3cf'
                            sys_user_role: {
                                id: '99f3114296944914992c6ba51250f687'
                                key: {
                                    name: 'x_2334487_lost_and.lost_found_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7e2e1a3c598548f69bf1dd94f276aa88'
                        key: {
                            document_key: '1005965d12174bff9be1fc9969b879c1'
                            variable: '78b8d86b531000109e02ddeeff7b12f3'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '7e833d7927f149b4bd840ec494c5dcd4'
                        key: {
                            sys_security_acl: 'f6f72c8b8ac2424a9506f3871426a9c8'
                            sys_user_role: {
                                id: '624fb2c2eb1b41a7b640a08ac42bc8c7'
                                key: {
                                    name: 'x_2334487_lost_and.auditor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '7ed24d4602bc4c47b6442b6691983cdb'
                        key: {
                            sys_security_acl: 'ffb3b4089cf14003b4751907f1d8ba54'
                            sys_user_role: {
                                id: 'b00b9fac8dc74dae9214bc9d96ee6d32'
                                key: {
                                    name: 'x_2334487_lost_and.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '7f96710c804949e2bbddc041db1c5d8f'
                        key: {
                            name: 'x_2334487_lost_and_location'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7f9690e8d13c4c50991bd49374bd5fbd'
                        key: {
                            sys_ui_section: {
                                id: 'c3f780170eea49c9a3e60112bdbfbe81'
                                key: {
                                    name: 'x_2334487_lost_and_lost_item'
                                    caption: 'Status'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'state'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7fcd66fe923240f3b89963536c122f35'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            element: 'category'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '800131d8b32747749dda2b9415243c07'
                        key: {
                            sys_security_acl: 'fdf0524c270840469ff177d50db47d7b'
                            sys_user_role: {
                                id: 'a27b5021a96f46eb8a17a28a5b79d528'
                                key: {
                                    name: 'x_2334487_lost_and.student'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '808682bd85f54a1d9ff37e7923c97b86'
                        key: {
                            sys_security_acl: '6dec8cde50d142f48e007aa822515feb'
                            sys_user_role: {
                                id: 'b00b9fac8dc74dae9214bc9d96ee6d32'
                                key: {
                                    name: 'x_2334487_lost_and.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '80932a982c3f4f47ac75a76fb82daa71'
                        key: {
                            sys_security_acl: '0594c2bbd3714f3a9fd1406a4804a238'
                            sys_user_role: {
                                id: 'b3e8d5c21dfb49368c74983153ab5800'
                                key: {
                                    name: 'x_2334487_lost_and.security'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '80b6a165ee7a4dcbbc48428ef34a194a'
                        key: {
                            name: 'x_2334487_lost_and_registration'
                            element: 'reviewed_by'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '8170c4efa59c456394feab9d8c765a03'
                        key: {
                            sys_security_acl: 'f6f72c8b8ac2424a9506f3871426a9c8'
                            sys_user_role: {
                                id: 'b00b9fac8dc74dae9214bc9d96ee6d32'
                                key: {
                                    name: 'x_2334487_lost_and.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '81a3c9c901e2493389b979c529da6be2'
                        key: {
                            sys_security_acl: 'ab010c57aaac43608f4571c576bd6738'
                            sys_user_role: {
                                id: '99f3114296944914992c6ba51250f687'
                                key: {
                                    name: 'x_2334487_lost_and.lost_found_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '81afab0b33a540c6ad5e1330166103ec'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'wa_phone'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '82ea6a43848249dfb3667fdd0e311923'
                        key: {
                            sys_ui_section: {
                                id: 'ce82872a8c8a4fbdb6256191996c968b'
                                key: {
                                    name: 'x_2334487_lost_and_custody_log'
                                    caption: 'Custody Log Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '82fef2af7cc54a1d87a2167595fb6cc2'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'disposal_method'
                            value: 'police'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8309c176f3d3455a9d51914953def256'
                        key: {
                            sys_ui_section: {
                                id: '5c7c704727364318b03127afc05ed4ff'
                                key: {
                                    name: 'x_2334487_lost_and_lost_item'
                                    caption: 'Location and Time'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'last_seen_location'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '832c42eb388b41698a32427e1028029a'
                        key: {
                            sys_ui_section: {
                                id: '24b8246476804ccda056fdc72634f817'
                                key: {
                                    name: 'x_2334487_lost_and_claim'
                                    caption: 'Collection check'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '834a5085001d4916b8c48c5b817a455d'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            element: 'returned_on'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '835170067ff9488bac663a456efb03e2'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'state'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '83969f5ac13b4aab8afdf6afb835010c'
                        key: {
                            id: '63fccf595ab542b0aa74e681caecdc4a'
                            table: 'var__m_atf_input_variable_071ee5b253331200040729cac2dc348d'
                            field: 'user'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '83da95e5966641c39fc0b97972711316'
                        key: {
                            sys_security_acl: 'eb8613d1d46d4615ae9388288cebdfcb'
                            sys_user_role: {
                                id: 'b00b9fac8dc74dae9214bc9d96ee6d32'
                                key: {
                                    name: 'x_2334487_lost_and.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '83db20c38a5e4cf191a16010f72149db'
                        key: {
                            sys_security_acl: 'd8fa1324b9e64c4faa0ffe18866d1665'
                            sys_user_role: {
                                id: 'b00b9fac8dc74dae9214bc9d96ee6d32'
                                key: {
                                    name: 'x_2334487_lost_and.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '84592111b58748a8a19245aa2ada9f1f'
                        key: {
                            sys_security_acl: '517399d55ff448ce9c105d9bfc3a9330'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '848d5a9a75f643c2b7bf44be4d361311'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            caption: 'Location and Time'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '85157afd53bd41f294a4a7bc6c821554'
                        key: {
                            name: 'x_2334487_lost_and_claim'
                            element: 'reviewed_on'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '852d669041da48478b89100ac7911053'
                        key: {
                            sys_ui_section: {
                                id: '58e456e40e3d4b80bfae83a2bce1fc8e'
                                key: {
                                    name: 'x_2334487_lost_and_claim'
                                    caption: 'Claim Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'approver'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '85a6c18aebe6450d95c97c3b54d988a5'
                        key: {
                            name: 'x_2334487_lost_and_registration'
                            element: 'state'
                            value: 'approved'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '85cb286076d84bd1a89eb3a60dc3d646'
                        key: {
                            name: 'x_2334487_lost_and_registration'
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '86ec4e78e1e54b3580551f9018e7ee69'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            element: 'wa_phone'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '8760adac5de5441cb853922af9c7f49d'
                        key: {
                            name: 'x_2334487_lost_and_location'
                            caption: 'Location Details'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_action_role'
                        id: '877d5ca157494c32ae39e5d078623310'
                        key: {
                            sys_ui_action: 'beb9e9337c8f4149bbf1cf3d7c8f0eab'
                            sys_user_role: {
                                id: 'b00b9fac8dc74dae9214bc9d96ee6d32'
                                key: {
                                    name: 'x_2334487_lost_and.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '8799cb7e1a204d04b2841b8c2eba86b5'
                        key: {
                            sys_security_acl: '85f88b4dd9b949dba77cb8a15c2fcee1'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sc_cat_item_catalog'
                        id: '879b74fb284b4bcc80f9cdaef6abd5bf'
                        deleted: false
                        key: {
                            sc_cat_item: '7c8417477da040b99cf66170914c9826'
                            sc_catalog: 'e0d08b13c3330100c8b837659bba8fb4'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '87a912b06ef24fb9a1ca2775c61179c0'
                        key: {
                            name: 'x_2334487_lost_and_custody_log'
                            element: 'event'
                            value: 'disposed'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8832024ae9a345fbbc17116cb00497a8'
                        key: {
                            sys_ui_section: {
                                id: '7af0156ee61b439f898696cc7129c1d4'
                                key: {
                                    name: 'x_2334487_lost_and_lost_item'
                                    caption: 'Item Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'number'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8838f9ef2bee4f6b997b454b14600ae0'
                        key: {
                            name: 'x_2334487_lost_and_match'
                            element: 'reviewed_by'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '889a5246cf37463ab1bdad6a04355c04'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'disposal_method'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '88c060e1c6654f118f407a6161cb2f39'
                        key: {
                            sys_ui_section: {
                                id: '28e214fb942345e7a0209db9a3252aee'
                                key: {
                                    name: 'x_2334487_lost_and_match'
                                    caption: 'Photo comparison'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'lost_item.ai_photo_description'
                            position: '2'
                        }
                    },
                    {
                        table: 'item_option_new'
                        id: '8947eb0347864cfc84971c83abb416ea'
                        key: {
                            cat_item: '7c8417477da040b99cf66170914c9826'
                            variable_set: 'NULL'
                            name: 'lost_photo'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '8959b83c3f0d4eadb7a8071c699e64c4'
                        key: {
                            sys_security_acl: '62635d1f910c4c79a4f615afb98202fd'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '89f12d5572c44909a909fa4a20e3747e'
                        key: {
                            sys_ui_section: {
                                id: '1ee959e1035442cc9d4c4195141c0426'
                                key: {
                                    name: 'x_2334487_lost_and_found_item'
                                    caption: 'Item Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'category'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8a3990532ed149bfbbb4a9506457bb8f'
                        key: {
                            sys_ui_section: {
                                id: '7af0156ee61b439f898696cc7129c1d4'
                                key: {
                                    name: 'x_2334487_lost_and_lost_item'
                                    caption: 'Item Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'category'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8bff1a5bc4bc466896332c610e482692'
                        key: {
                            name: 'x_2334487_lost_and_match'
                            element: 'confidence_score'
                            language: 'en'
                        }
                    },
                    {
                        table: 'question_choice'
                        id: '8c0d78a8c3814e1dbacad82bacc5e97e'
                        key: {
                            question: {
                                id: '5e060574797b4a23b623e00d64c27e43'
                                key: {
                                    cat_item: '7c8417477da040b99cf66170914c9826'
                                    variable_set: 'NULL'
                                    name: 'lost_category'
                                }
                            }
                            value: 'laptop'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8c2e12fbeba44ec792110b78bd80d3a4'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'item_title'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '8c333b4c8d63468d9b4f1317862ead64'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'state'
                            value: 'stored'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '8c366a7f4c6a4327bc4a272ceb93de86'
                        key: {
                            document_key: 'eaefcd0f982e4909bce1321afa3e35db'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8c779957ecdd49a8933646c16db6c96f'
                        key: {
                            sys_ui_section: {
                                id: '28e214fb942345e7a0209db9a3252aee'
                                key: {
                                    name: 'x_2334487_lost_and_match'
                                    caption: 'Photo comparison'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '8c9a83ca6e0145cdbf339e282a73036c'
                        key: {
                            document_key: '7fd228db3f8d4efca92d54447910e79e'
                            variable: '334b7bb7675003007ba405225685ef72'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '8dbfbc9d80a94d7c92e35f933b2f76e0'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'state'
                            value: 'disposal_review'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'item_option_new'
                        id: '8de43b628b144a22a0dc46ef2934d336'
                        key: {
                            cat_item: '7c8417477da040b99cf66170914c9826'
                            variable_set: 'NULL'
                            name: 'lost_colour'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '8e1d0991f02541cfaf7ce0b773ae877c'
                        key: {
                            document_key: 'a349d2a2930a427da61cbb96c87493de'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '8e2b23118e5f431aa98db64f3ed0ddc2'
                        key: {
                            sys_security_acl: '8027cf39e7b04773a88965f9dda9b42e'
                            sys_user_role: {
                                id: 'b3e8d5c21dfb49368c74983153ab5800'
                                key: {
                                    name: 'x_2334487_lost_and.security'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '8ecaa08c6b9e47cfae51a78129c144f5'
                        key: {
                            document_key: '37ec85330def4f0196d65d2a3dd327ab'
                            variable: '334b7bb7675003007ba405225685ef72'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8edaf827eec541a48ecd5fa0188f2a25'
                        key: {
                            name: 'x_2334487_lost_and_claim'
                            element: 'id_checked'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '8ee080500db3479f90489ca0cc87eefc'
                        key: {
                            id: '6a9c7d7920cb4548bc1d6687b0574782'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'item_option_new'
                        id: '8ef8da7c6aa34cdb9a89b2bf5ee19d17'
                        key: {
                            cat_item: 'd70c8d5f44864dfeb3f47545e762a33d'
                            variable_set: 'NULL'
                            name: 'found_details'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '8ef9b1aab0f04afdb9ba3247b77f7f82'
                        key: {
                            sys_security_acl: '0e3b8fa7dcbb4e5287a9764ce3379563'
                            sys_user_role: {
                                id: 'b3e8d5c21dfb49368c74983153ab5800'
                                key: {
                                    name: 'x_2334487_lost_and.security'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '8f7f441d64fb4a4398c9e9565cc8dbdd'
                        key: {
                            sys_security_acl: 'c73a93f2d58d4ab1a0302d100fd289c9'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '8fab4b8d060e46889c1543b3a9f42987'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'disposal_method'
                            value: 'institution'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '901bca5eec8944a289f9ee11c593a91f'
                        key: {
                            document_key: '56681b106a9045fe8f15d3086c52249c'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '90ebada2c4a44f3fb48e5b3d530ba887'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'matched_on'
                            language: 'en'
                        }
                    },
                    {
                        table: 'item_option_new'
                        id: '911efd33afb749d89e3867c580760e45'
                        key: {
                            cat_item: '7c8417477da040b99cf66170914c9826'
                            variable_set: 'NULL'
                            name: 'lost_title'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '91215e7dc5fb492eb65392556363c871'
                        key: {
                            sys_security_acl: '3e8dd5b1daeb45b8bd1394cb9ec42a59'
                            sys_user_role: {
                                id: '99f3114296944914992c6ba51250f687'
                                key: {
                                    name: 'x_2334487_lost_and.lost_found_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '912b3c3f25ee40ebb89c4d8045f351c6'
                        key: {
                            name: 'x_2334487_lost_and_claim'
                            element: 'proof_of_ownership'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '91aa439c16c64e98af844f65c19d857d'
                        key: {
                            name: 'x_2334487_lost_and_match'
                            element: 'status'
                            value: 'superseded'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sp_page'
                        id: '92b4df1a8035498faa0db85f2f4380fa'
                        key: {
                            id: 'x_2334487_lost_and_portal_home'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '92c417362a6947249f5a75ceaee54e0a'
                        key: {
                            sys_security_acl: 'eb8613d1d46d4615ae9388288cebdfcb'
                            sys_user_role: {
                                id: 'a27b5021a96f46eb8a17a28a5b79d528'
                                key: {
                                    name: 'x_2334487_lost_and.student'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '9314bdcec5b64f0382df6f7007bcd8a7'
                        key: {
                            sys_security_acl: '93b470ed0f564a63b119fc62982a866f'
                            sys_user_role: {
                                id: '99f3114296944914992c6ba51250f687'
                                key: {
                                    name: 'x_2334487_lost_and.lost_found_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '939032efb369422697e53dcb5dbd7faa'
                        key: {
                            sys_ui_section: {
                                id: '8760adac5de5441cb853922af9c7f49d'
                                key: {
                                    name: 'x_2334487_lost_and_location'
                                    caption: 'Location Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'name'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '93a16897755146959beff0402f9e1272'
                        key: {
                            document_key: '78e237172c6b451f9021f0453e1b562e'
                            variable: '78b8d86b531000109e02ddeeff7b12f3'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '94c4ea6b4d4b476aa97e8cdb096841a5'
                        key: {
                            sys_security_acl: 'ffada157397a4ba3a2138799e0351ece'
                            sys_user_role: {
                                id: 'b3e8d5c21dfb49368c74983153ab5800'
                                key: {
                                    name: 'x_2334487_lost_and.security'
                                }
                            }
                        }
                    },
                    {
                        table: 'question_choice'
                        id: '9555a3d433954eaaa307fb0cbc3113bb'
                        key: {
                            question: {
                                id: '43d90220a74845f88a5bb9561b21d96a'
                                key: {
                                    cat_item: 'd70c8d5f44864dfeb3f47545e762a33d'
                                    variable_set: 'NULL'
                                    name: 'found_category'
                                }
                            }
                            value: 'bag'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '95bd9a52a7574275a0904e7733585bcb'
                        key: {
                            sys_security_acl: '85f88b4dd9b949dba77cb8a15c2fcee1'
                            sys_user_role: {
                                id: '624fb2c2eb1b41a7b640a08ac42bc8c7'
                                key: {
                                    name: 'x_2334487_lost_and.auditor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '95c544cb796946ac8031e2e4e2c41178'
                        key: {
                            document_key: '602f8555c22b458e9eeebc0c01345ae7'
                            variable: '586e2c4253e0220002c6435723dc3415'
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: '963a8b59089e4010b9cdf9b0828911e3'
                        key: {
                            role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                            contains: {
                                id: '99f3114296944914992c6ba51250f687'
                                key: {
                                    name: 'x_2334487_lost_and.lost_found_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '963a9c2f797740f192a6baf73416acab'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'wa_message_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9646e3de70b0498b83857b41d0d6208f'
                        key: {
                            name: 'x_2334487_lost_and_match'
                            element: 'lost_item'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '965ce344afbc463ab679f95d12719f61'
                        key: {
                            sys_security_acl: '79f733cf4037453b9f30685130d2f490'
                            sys_user_role: {
                                id: 'b00b9fac8dc74dae9214bc9d96ee6d32'
                                key: {
                                    name: 'x_2334487_lost_and.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sc_cat_item_user_criteria_mtom'
                        id: '966ca313747b4e61a29a63eae34cd8da'
                        key: {
                            sc_cat_item: 'd70c8d5f44864dfeb3f47545e762a33d'
                            user_criteria: 'ec942e5959644724a47e4a1c87fc60b1'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '968d525fcaf945b0ae6e68ce928264e0'
                        key: {
                            document_key: '9e69394de7544bd0884618c3be50b804'
                            variable: 'bc4c43935320220002c6435723dc34a2'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '96946ef75916444da030e08ea2dff5ff'
                        key: {
                            sys_ui_section: {
                                id: '848d5a9a75f643c2b7bf44be4d361311'
                                key: {
                                    name: 'x_2334487_lost_and_found_item'
                                    caption: 'Location and Time'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '969c6358ac6c4905a4f5efd83d0bcf20'
                        key: {
                            sys_security_acl: '1f9d224144f34fdabf87722c9458b8c8'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '96eaef6536954a8398315e3979550a74'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            element: 'ai_photo_status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '97ac14eb602245d589b2d51e1e63f6e7'
                        key: {
                            sys_ui_section: {
                                id: '7af0156ee61b439f898696cc7129c1d4'
                                key: {
                                    name: 'x_2334487_lost_and_lost_item'
                                    caption: 'Item Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'description'
                            position: '9'
                        }
                    },
                    {
                        table: 'catalog_ui_policy_action'
                        id: '97b887a740a74e6ab75c411170338955'
                        key: {
                            ui_policy: 'ed8a3ed9122b4b969456607918c35598'
                            catalog_variable: 'IO:fa9c3eb8c7ff4287b81bfbdb55868c15'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: '97fbda3209b14ed9ae5a91218bab98ec'
                        key: {
                            table: 'x_2334487_lost_and_found_item'
                            short_description: 'Make Storage location read-only when Found Item is Returned'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '981b7e043e474d7dbbbb80d7eb137e7b'
                        key: {
                            sys_ui_section: {
                                id: '58e456e40e3d4b80bfae83a2bce1fc8e'
                                key: {
                                    name: 'x_2334487_lost_and_claim'
                                    caption: 'Claim Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'claimant'
                            position: '3'
                        }
                    },
                    {
                        table: 'catalog_ui_policy_action'
                        id: '984423b869ae4167b4b1e18a1419103d'
                        key: {
                            ui_policy: '83f1f8d2b3744560b0113a086c1b3630'
                            catalog_variable: 'IO:0c5528379f364e65a953e581f8070087'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '98a5eb2213e548dcba24ee12c7402102'
                        key: {
                            name: 'x_2334487_lost_and_match'
                            element: 'ai_reason'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '98b4267c70594ee2981d0dad022238bd'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            element: 'category'
                            value: 'laptop'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '98e1a691f62947ecb81d8b3998a8ccdd'
                        key: {
                            document_key: '6c93321963cb457b908b1365b83b4edc'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '990810a4ea6546238103d93a6e754652'
                        key: {
                            sys_ui_section: {
                                id: '7af0156ee61b439f898696cc7129c1d4'
                                key: {
                                    name: 'x_2334487_lost_and_lost_item'
                                    caption: 'Item Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '997c5852b4b4409bbaa78ddc849ec853'
                        key: {
                            document_key: '858d8429402343168cab55cb9fd29a46'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '99f3114296944914992c6ba51250f687'
                        key: {
                            name: 'x_2334487_lost_and.lost_found_admin'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '9aaae8aaae3543d18233d8f137f12137'
                        key: {
                            sys_security_acl: '7d309d585dbf4b5585e1c902be11a374'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '9acbef0f18aa4a12a93f1c003d81448c'
                        key: {
                            name: 'x_2334487_lost_and_registration'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '9ad5a92d3bdc4b93a6040ce4c9611f30'
                        key: {
                            sys_security_acl: 'c3852d58809e49cdbf49392b567acb06'
                            sys_user_role: {
                                id: '99f3114296944914992c6ba51250f687'
                                key: {
                                    name: 'x_2334487_lost_and.lost_found_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9ae9116723d54f85baa99c179d014cca'
                        key: {
                            name: 'x_2334487_lost_and_registration'
                            element: 'reviewed_by'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '9af590796ecb4ab6802039863b633b23'
                        key: {
                            document_key: '72a1f79451ed4a0c967c9fe577da2767'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: '9b58a5c0de854d93bad0f3b9e162677c'
                        key: {
                            role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                            contains: {
                                id: 'a27b5021a96f46eb8a17a28a5b79d528'
                                key: {
                                    name: 'x_2334487_lost_and.student'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '9b9ffb6ae4d94cf1bb7027aafd39bdf3'
                        key: {
                            document_key: '7fd228db3f8d4efca92d54447910e79e'
                            variable: '53fb0f535320220002c6435723dc34ec'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9c2ecd1fd9d34035b8ffbced7ae28304'
                        key: {
                            name: 'x_2334487_lost_and_claim'
                            element: 'assignment_group'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9cc3ec71aa714f64b42211c040500d67'
                        key: {
                            name: 'x_2334487_lost_and_match'
                            element: 'reviewed_by'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '9daefdfabd8743f9a00a2e8110b116a2'
                        key: {
                            name: 'x_2334487_lost_and_registration'
                            element: 'user_type'
                            value: 'staff'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '9f00d8288cd645139eab1c1ab3404818'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '9f72b805169c45e7a0b7ad79042df832'
                        key: {
                            sys_security_acl: '89bfae22e22946d993ae6e3ad2bf7116'
                            sys_user_role: {
                                id: '99f3114296944914992c6ba51250f687'
                                key: {
                                    name: 'x_2334487_lost_and.lost_found_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '9fe1c50871cd4e85abdbff6527176e34'
                        deleted: true
                        key: {
                            sys_security_acl: '812635172a1a4c79b3f53f9a572c47d7'
                            sys_user_role: {
                                id: 'b00b9fac8dc74dae9214bc9d96ee6d32'
                                key: {
                                    name: 'x_2334487_lost_and.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a0134a4545ea41e8ab7b37c7d6ef2559'
                        key: {
                            name: 'x_2334487_lost_and_registration'
                            element: 'first_name'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: 'a04613c242f340ad922351b74b8041d4'
                        key: {
                            sys_ui_form: {
                                id: '16dacc1b0a924ced91bd6c50ba6b803c'
                                key: {
                                    name: 'x_2334487_lost_and_match'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '28e214fb942345e7a0209db9a3252aee'
                                key: {
                                    name: 'x_2334487_lost_and_match'
                                    caption: 'Photo comparison'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a09c2e3ae6b64c318ddb6d1b8f7009e6'
                        key: {
                            name: 'x_2334487_lost_and_claim'
                            element: 'claimant'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a0ce735dad9b4fa0a06082dab80f0683'
                        key: {
                            name: 'x_2334487_lost_and_claim'
                            element: 'item_confirmed'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a1892bc70f424080b2c1769fa129da42'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'ai_photo_status'
                            value: 'done'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a1a9a0100a7f45519a16fc7629469105'
                        key: {
                            document_key: '340e3df0367943ad9c774cf20d4a590d'
                            variable: '6aad5a575360220002c6435723dc34b0'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'a1cdbbf7b9194d4480ebe82d8d070b21'
                        key: {
                            sys_security_acl: 'fe8b7afba3b6454383fceb3c8fa9471b'
                            sys_user_role: {
                                id: 'b3e8d5c21dfb49368c74983153ab5800'
                                key: {
                                    name: 'x_2334487_lost_and.security'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'a1d208821c194ca6b60674aa5c4a355f'
                        key: {
                            sys_security_acl: 'b2f1b3d112004b7b9f066eb0827026dd'
                            sys_user_role: {
                                id: '99f3114296944914992c6ba51250f687'
                                key: {
                                    name: 'x_2334487_lost_and.lost_found_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'a21281a0c0d642e1b887836acc5ddd78'
                        key: {
                            sys_security_acl: '07a357d5f0cc454cb021e6b35ef68821'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a22c81bd81a2459691fa13ff618f77a5'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'state'
                            value: 'closed'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a2505d940da740f7aece04bcfe1b1da4'
                        key: {
                            document_key: 'b3f0ecdd43b040fcad1d7b465b972efc'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'a27b5021a96f46eb8a17a28a5b79d528'
                        key: {
                            name: 'x_2334487_lost_and.student'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a27cf5cb9a66492e993190d764268e5e'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            element: 'wa_message_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a2d8d75c4bde4d14ac25623308f79409'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            element: 'matched_on'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'a315f7528ae44758a85cc2f17667ef81'
                        key: {
                            sys_security_acl: 'af17440f07544820b2d44c830ec5de2f'
                            sys_user_role: {
                                id: 'b3e8d5c21dfb49368c74983153ab5800'
                                key: {
                                    name: 'x_2334487_lost_and.security'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a5fd59ef037043948beb8889b8aff67e'
                        key: {
                            name: 'x_2334487_lost_and_custody_log'
                            element: 'found_item'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a655c874012c4ce6ad6ca4468509052c'
                        key: {
                            document_key: 'c982721964a542abb369e2d0082952f6'
                            variable: 'ff6e125353a0220002c6435723dc3442'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'a6b0e9dc8cff4944af9be89530f6d1ad'
                        key: {
                            id: '78e237172c6b451f9021f0453e1b562e'
                            table: 'var__m_atf_input_variable_2d82e3c7531400109e02ddeeff7b12a7'
                            field: 'field_values'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a6cf2c59197c4b12ae4cc19ed025161f'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            element: 'state'
                            value: 'returned'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'a6d8b2e6cade464f8c2d64364a04afb8'
                        key: {
                            sys_security_acl: '62635d1f910c4c79a4f615afb98202fd'
                            sys_user_role: {
                                id: 'b3e8d5c21dfb49368c74983153ab5800'
                                key: {
                                    name: 'x_2334487_lost_and.security'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'a7048f63c62c4ce582af0458ce62e234'
                        key: {
                            sys_security_acl: '8537654f047545959f1a5250082bf863'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'a710df9acd4a4a22b7fc40e832115773'
                        key: {
                            id: '0b7e79a3f58f4a86aefceae0716b6626'
                            table: 'var__m_atf_input_variable_1f39a288df60220062fe6c7a4df2639d'
                            field: 'record_id'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'a7888334bb184ecb96584a13901ff02d'
                        key: {
                            sys_security_acl: '6e1cde5a205a401db08932ded8c036d8'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a8346f055ed041238fff5277affb9d13'
                        key: {
                            name: 'x_2334487_lost_and_claim'
                            element: 'claimant'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a90ca359fe934ac9a9f662522c88e3af'
                        key: {
                            document_key: '30f42de7d6a94697b4370379d542ded1'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'a92b200c261e4996a2883c0de27a4dc8'
                        key: {
                            sys_security_acl: 'ffada157397a4ba3a2138799e0351ece'
                            sys_user_role: {
                                id: '624fb2c2eb1b41a7b640a08ac42bc8c7'
                                key: {
                                    name: 'x_2334487_lost_and.auditor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'a943762dd02d445aa9a46dd585111a13'
                        key: {
                            sys_security_acl: '8027cf39e7b04773a88965f9dda9b42e'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a95957d91e9d45d681bcc260ac2b6a27'
                        key: {
                            name: 'x_2334487_lost_and_location'
                            element: 'name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a968bba52cf741f48cbf24ee771464aa'
                        key: {
                            document_key: '003a1bab027e4a0eb0e0a8a1374aa3dd'
                            variable: '501c8f535320220002c6435723dc34da'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a99e115fedf34f1887b8871b7299aa39'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            element: 'category'
                            value: 'keys'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'aa315dcbf7394bb3a7670d3dbdd2c14a'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'assignment_group'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'aa682558e53744b791a1096592e1fd93'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'storage_location'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'aa6abe9e0a35423f866a27bbf50d000e'
                        key: {
                            sys_ui_section: {
                                id: '7af0156ee61b439f898696cc7129c1d4'
                                key: {
                                    name: 'x_2334487_lost_and_lost_item'
                                    caption: 'Item Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'aa7ce3e38a3641c6b4394ceb26e38ac9'
                        key: {
                            document_key: '0b7e79a3f58f4a86aefceae0716b6626'
                            variable: '67400008676003007ba405225685efa4'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'aa94c8abbf934e6ca8b49950dd4162d7'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'category'
                            value: 'phone'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'aa99737d51d046fb82c4e02cda743f44'
                        key: {
                            name: 'x_2334487_lost_and_custody_log'
                            element: 'event'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'aadb2e9e7514487c8d1f6a2ad6abd111'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'ai_photo_status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ab406ccfc6d3462ba1d97d7b158b9446'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'brand'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ab4738529d274f1f8be73f71229da4a5'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'ai_photo_status'
                            value: 'no_image'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ab5e3968fe924d5abfd17d0ce92cf276'
                        key: {
                            name: 'x_2334487_lost_and_claim'
                            element: 'id_type'
                            value: 'college_id'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'ab6ae278cde7467489b64bf227f57802'
                        key: {
                            sys_security_acl: '0594c2bbd3714f3a9fd1406a4804a238'
                            sys_user_role: {
                                id: '99f3114296944914992c6ba51250f687'
                                key: {
                                    name: 'x_2334487_lost_and.lost_found_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'item_option_new'
                        id: 'abeb8fbc39424911899426087e58f53c'
                        key: {
                            cat_item: '7c8417477da040b99cf66170914c9826'
                            variable_set: 'NULL'
                            name: 'lost_details'
                        }
                    },
                    {
                        table: 'sn_aia_trigger_configuration'
                        id: 'ac3fa8956506416391b823397fa871d8'
                        key: {
                            name: 'Lost and Found - new lost report'
                            usecase: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ac4493b58e4c41dc963623533e33e488'
                        key: {
                            name: 'x_2334487_lost_and_custody_log'
                            element: 'event'
                            value: 'retention_extended'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ac774ee8c0e44ee983016601ef88e0d1'
                        key: {
                            name: 'x_2334487_lost_and_claim'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ad64fbd6b72147d286baee07bf7ce6af'
                        key: {
                            name: 'x_2334487_lost_and_match'
                            element: 'ai_score'
                            language: 'en'
                        }
                    },
                    {
                        table: 'question_choice'
                        id: 'ad79d2e44a3549fead28ca14776f9929'
                        key: {
                            question: {
                                id: '5e060574797b4a23b623e00d64c27e43'
                                key: {
                                    cat_item: '7c8417477da040b99cf66170914c9826'
                                    variable_set: 'NULL'
                                    name: 'lost_category'
                                }
                            }
                            value: 'id_card'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'adf06ef3c8b84de88179dc8368c991f1'
                        key: {
                            sys_ui_section: {
                                id: '1ee959e1035442cc9d4c4195141c0426'
                                key: {
                                    name: 'x_2334487_lost_and_found_item'
                                    caption: 'Item Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'brand'
                            position: '5'
                        }
                    },
                    {
                        table: 'sc_cat_item_catalog'
                        id: 'ae36884a3883408cb98356a04e6d233e'
                        key: {
                            sc_cat_item: 'd70c8d5f44864dfeb3f47545e762a33d'
                            sc_catalog: '9b382b11c780484faac9db1209479f17'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ae6767ee784e4c49bdab462c7206a444'
                        key: {
                            name: 'x_2334487_lost_and_match'
                            element: 'reviewed_on'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ae6e5d9fc2554daa8203a8eba9bc7643'
                        key: {
                            sys_ui_section: {
                                id: '848d5a9a75f643c2b7bf44be4d361311'
                                key: {
                                    name: 'x_2334487_lost_and_found_item'
                                    caption: 'Location and Time'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ae7151a03658477db9db1300bac75c77'
                        key: {
                            sys_ui_section: {
                                id: '58e456e40e3d4b80bfae83a2bce1fc8e'
                                key: {
                                    name: 'x_2334487_lost_and_claim'
                                    caption: 'Claim Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'found_item'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'aebe404687a54581bfa066db0226eccc'
                        key: {
                            sys_security_acl: 'ffb3b4089cf14003b4751907f1d8ba54'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'af9635112db648cb9594cadb56e921e2'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            element: 'state'
                            value: 'matched'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'afdf80686a4c4bdca92079cb40743890'
                        key: {
                            name: 'x_2334487_lost_and_custody_log'
                            element: 'handled_by'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'b00b9fac8dc74dae9214bc9d96ee6d32'
                        key: {
                            name: 'x_2334487_lost_and.staff'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b0de6def3a654e0bad967c06015e282a'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            element: 'last_seen_location'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b1e06dd37f35465cbca4ea4b4d8d6ce0'
                        key: {
                            name: 'x_2334487_lost_and_match'
                            element: 'status'
                            value: 'suggested'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'b2a21e5a61c14bbab66b6411dfe18bf1'
                        key: {
                            sys_security_acl: '0db97bf285c94b0a84b00ca0727f8023'
                            sys_user_role: {
                                id: '624fb2c2eb1b41a7b640a08ac42bc8c7'
                                key: {
                                    name: 'x_2334487_lost_and.auditor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: 'b2a7b1c678ad4afba6e5298a290c2b45'
                        key: {
                            sys_ui_form: {
                                id: '402b9519ab364a2e86f59a680d588efc'
                                key: {
                                    name: 'x_2334487_lost_and_found_item'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '39545d0b34874d88a401324823f7dc21'
                                key: {
                                    name: 'x_2334487_lost_and_found_item'
                                    caption: 'Status'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'b2bf91c480ff4188bc26baffe7794e77'
                        key: {
                            sys_security_acl: '1049335185694948b0c36e60754edd22'
                            sys_user_role: {
                                id: '624fb2c2eb1b41a7b640a08ac42bc8c7'
                                key: {
                                    name: 'x_2334487_lost_and.auditor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b2e9575fbb9c495091bec29734fbc44a'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'retention_extended_until'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b35e462d1a984bc9b0802e9cd921b978'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '1551103e41684fb9ae97fc18fbbe5896'
                                key: {
                                    name: 'x_2334487_lost_and_match'
                                    caption: 'Match Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'score_breakdown'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'b3e8d5c21dfb49368c74983153ab5800'
                        key: {
                            name: 'x_2334487_lost_and.security'
                        }
                    },
                    {
                        table: 'sn_aia_agent_tool_m2m'
                        id: 'b419398fdaa746069b25f1b824382b97'
                        key: {
                            agent: 'c375f91bc4b343dab92d231e7bda7846'
                            tool: 'fecdf01a63024bfa8bcbbade96f73bf2'
                            name: 'Find Candidate Found Items'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'b4af4ec78a174150a4c94b8a6cf56872'
                        key: {
                            id: '858d8429402343168cab55cb9fd29a46'
                            table: 'var__m_atf_input_variable_14872288df60220062fe6c7a4df26319'
                            field: 'field_values'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'b4ef004a98664bdba1c332782b5f58b7'
                        key: {
                            document_key: '779f00757bab4ecfab62eb38426ad530'
                            variable: '501c8f535320220002c6435723dc34da'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'b50df86e8e5841849fde22dc30062e54'
                        key: {
                            document_key: '003a1bab027e4a0eb0e0a8a1374aa3dd'
                            variable: 'bc4c43935320220002c6435723dc34a2'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b548141b70b34232a5c4664e09d215ff'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'other_details'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'b5c51c6cec2d4d47bc80a5975333b929'
                        key: {
                            sys_security_acl: '0db97bf285c94b0a84b00ca0727f8023'
                            sys_user_role: {
                                id: '99f3114296944914992c6ba51250f687'
                                key: {
                                    name: 'x_2334487_lost_and.lost_found_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'b64ccf106a284b29a10975fedc1d7ebc'
                        key: {
                            sys_security_acl: '716c8dcfff6f4b15ac87690c5e01c691'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'b67ca271ff4b4124853ad4547cfb7d8b'
                        key: {
                            name: 'x_2334487_lost_and_claim'
                            element: 'id_type'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'b69e49010e9b4adfabf83757f363fe82'
                        key: {
                            sys_security_acl: '0702aeedfcd242b2809d85107b66393f'
                            sys_user_role: {
                                id: 'b3e8d5c21dfb49368c74983153ab5800'
                                key: {
                                    name: 'x_2334487_lost_and.security'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b753e937679145a68403005c75ddec34'
                        key: {
                            name: 'x_2334487_lost_and_claim'
                            element: 'verification_state'
                            value: 'approved'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b767e26546be44aaaf02bb1d98d1c730'
                        key: {
                            name: 'x_2334487_lost_and_registration'
                            element: 'email'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'b7f992eff1bb4858a32fe8ec8f291ff3'
                        key: {
                            document_key: 'ffa7b2d942624db5899cb20ec378231e'
                            variable: '41a99fe1c3323300eaac11fe81d3ae7d'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b7fba07bdbff4f538ec4f88848456f5a'
                        key: {
                            sys_ui_section: {
                                id: '1ee959e1035442cc9d4c4195141c0426'
                                key: {
                                    name: 'x_2334487_lost_and_found_item'
                                    caption: 'Item Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'item_title'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b82a0818b2bb4b79b955a0a4e43c1083'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'brand'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'b84adfb49a7d471aa643c9fdc5bfbc95'
                        key: {
                            sys_security_acl: '1049335185694948b0c36e60754edd22'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sc_cat_item_user_criteria_mtom'
                        id: 'b863925934a64663a8108175ab4d01ef'
                        key: {
                            sc_cat_item: '7c8417477da040b99cf66170914c9826'
                            user_criteria: 'ec942e5959644724a47e4a1c87fc60b1'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b8ad9e7c403d42208a241f7362a2e88c'
                        key: {
                            name: 'x_2334487_lost_and_match'
                            element: 'found_item'
                        }
                    },
                    {
                        table: 'sys_ui_action_role'
                        id: 'b9851bd19ea24a6895a9c6ad8b71b3dc'
                        key: {
                            sys_ui_action: 'beb9e9337c8f4149bbf1cf3d7c8f0eab'
                            sys_user_role: {
                                id: '99f3114296944914992c6ba51250f687'
                                key: {
                                    name: 'x_2334487_lost_and.lost_found_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'b9980af2762f4eff84ad4beb32570659'
                        key: {
                            sys_security_acl: '0702aeedfcd242b2809d85107b66393f'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: 'b9d13927dd524bf0ad8cc0787f92ea19'
                        key: {
                            sys_ui_form: {
                                id: '75198e81c23e41b5a9aa7b9266c9e184'
                                key: {
                                    name: 'x_2334487_lost_and_custody_log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: 'ce82872a8c8a4fbdb6256191996c968b'
                                key: {
                                    name: 'x_2334487_lost_and_custody_log'
                                    caption: 'Custody Log Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ba5e079c22d146039c742c6081e25c5c'
                        key: {
                            document_key: '56681b106a9045fe8f15d3086c52249c'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ba7d1beba3244f39a92c0509e41e008c'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            element: 'last_seen_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'baacf54c23734d349fba4331730554e5'
                        key: {
                            sys_security_acl: 'eb8613d1d46d4615ae9388288cebdfcb'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'bc0744fd3e83462e95b4385c8f81e884'
                        key: {
                            name: 'x_2334487_lost_and_claim'
                            element: 'number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'bc15a74ac6bb4b8dae43ed4f20b002be'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'storage_location'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'bc2ec270e3b442c1b90836d59abb4b22'
                        key: {
                            sys_security_acl: 'c9db6b5261b646bfab55f89fd20713ca'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'bc329f592c914153bddc75296a748147'
                        key: {
                            sys_security_acl: '31bdff60221b4a3592a9b95a3672fb3d'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'bc4d55f81d654abe833a75d51867d0c8'
                        key: {
                            ui_policy: {
                                id: 'c307532f61e74e62b5b180bd905fd943'
                                key: {
                                    table: 'x_2334487_lost_and_claim'
                                    short_description: 'Show the collection check once a Claim is Approved or Completed'
                                }
                            }
                            field: 'id_checked'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'bc7d331b9655456d815a2357799a3689'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'category'
                            value: 'laptop'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'bcc558b979a5497c9be83eec90b0ed04'
                        key: {
                            document_key: 'eaefcd0f982e4909bce1321afa3e35db'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'bd08cc2166c74ac7bfb098bc34fd4fed'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'bd3a4beb20194f088f35a3d8d775cae6'
                        key: {
                            name: 'x_2334487_lost_and_match'
                            element: 'band'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'bd89926417ba4edf9faa353b69548511'
                        key: {
                            name: 'x_2334487_lost_and_registration'
                            element: 'consent_on'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: 'bdb4d37fef974326a07771ce73f69c1e'
                        key: {
                            sys_ui_form: {
                                id: '7033a40547b24ad4b5fcc69a3d12158a'
                                key: {
                                    name: 'x_2334487_lost_and_lost_item'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '7af0156ee61b439f898696cc7129c1d4'
                                key: {
                                    name: 'x_2334487_lost_and_lost_item'
                                    caption: 'Item Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'bdd85f2271794e459f03f922bec34eb0'
                        key: {
                            sys_ui_section: {
                                id: '28e214fb942345e7a0209db9a3252aee'
                                key: {
                                    name: 'x_2334487_lost_and_match'
                                    caption: 'Photo comparison'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'found_item.ai_photo_description'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'be42ecf1c29a4a0a94eb7c0cdf029026'
                        key: {
                            document_key: '340e3df0367943ad9c774cf20d4a590d'
                            variable: '52ed1e5b5360220002c6435723dc3421'
                        }
                    },
                    {
                        table: 'sc_cat_item_category'
                        id: 'be540adc15504feb98db1a8b6667717e'
                        key: {
                            sc_cat_item: '7c8417477da040b99cf66170914c9826'
                            sc_category: 'be55c20a3a84486885d9852486be0017'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'be919613d29e4fcebeef5089a4ff71ff'
                        key: {
                            name: 'x_2334487_lost_and_claim'
                            element: 'id_type'
                            value: 'other'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'bed5ced9775f4e00a87b1f7f9a71b995'
                        key: {
                            id: '72a1f79451ed4a0c967c9fe577da2767'
                            table: 'var__m_atf_input_variable_14872288df60220062fe6c7a4df26319'
                            field: 'field_values'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'beef17cd3b4b4d98afe5603b0147cc85'
                        key: {
                            document_key: '7fd228db3f8d4efca92d54447910e79e'
                            variable: '501c8f535320220002c6435723dc34da'
                        }
                    },
                    {
                        table: 'item_option_new'
                        id: 'bf07e364b55d43408e4f8ba078a86835'
                        key: {
                            cat_item: 'd70c8d5f44864dfeb3f47545e762a33d'
                            variable_set: 'NULL'
                            name: 'found_colour'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: 'bf13fab616624bad9d09e3a64dd721f1'
                        key: {
                            sys_ui_form: {
                                id: '7033a40547b24ad4b5fcc69a3d12158a'
                                key: {
                                    name: 'x_2334487_lost_and_lost_item'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '5c7c704727364318b03127afc05ed4ff'
                                key: {
                                    name: 'x_2334487_lost_and_lost_item'
                                    caption: 'Location and Time'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'bf4b4bcdd96a48e58a963b733812fc0b'
                        key: {
                            sys_security_acl: '71f8d4acec68442aa13a019ca8dda0df'
                            sys_user_role: {
                                id: '99f3114296944914992c6ba51250f687'
                                key: {
                                    name: 'x_2334487_lost_and.lost_found_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'bf62396332024df49adcdf3600c10fbc'
                        key: {
                            sys_security_acl: '79dff2c5a47344a9bd9abf4ac863194b'
                            sys_user_role: {
                                id: '624fb2c2eb1b41a7b640a08ac42bc8c7'
                                key: {
                                    name: 'x_2334487_lost_and.auditor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'bfba874b28454d57978ddb1756c513d7'
                        key: {
                            document_key: '78e237172c6b451f9021f0453e1b562e'
                            variable: 'b86c0427531000109e02ddeeff7b1227'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'c01b7a26876e4037b67946b4ce5a655a'
                        key: {
                            document_key: 'b3f0ecdd43b040fcad1d7b465b972efc'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'c0218bb7dd76472ba0823ca8a4062d48'
                        key: {
                            name: 'x_2334487_lost_and_match'
                            element: 'band'
                            value: 'medium'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'c0e922f64d194a278adbe09a7b062bc9'
                        key: {
                            document_key: 'c982721964a542abb369e2d0082952f6'
                            variable: '6aad5a575360220002c6435723dc34b0'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'c123faf8e91444af9c82cee3400ecaa0'
                        key: {
                            sys_security_acl: 'fe8b7afba3b6454383fceb3c8fa9471b'
                            sys_user_role: {
                                id: 'b00b9fac8dc74dae9214bc9d96ee6d32'
                                key: {
                                    name: 'x_2334487_lost_and.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c1e9a5475a8544a2a5b0ea7ab947dae8'
                        key: {
                            sys_ui_section: {
                                id: '1551103e41684fb9ae97fc18fbbe5896'
                                key: {
                                    name: 'x_2334487_lost_and_match'
                                    caption: 'Match Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'status'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: 'c27c6216233e456fb0af00047e63736d'
                        key: {
                            role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                            contains: {
                                id: 'b3e8d5c21dfb49368c74983153ab5800'
                                key: {
                                    name: 'x_2334487_lost_and.security'
                                }
                            }
                        }
                    },
                    {
                        table: 'sc_cat_item_category'
                        id: 'c2cbb65cfeef45c193b2b94ad5cbdeba'
                        key: {
                            sc_cat_item: 'd70c8d5f44864dfeb3f47545e762a33d'
                            sc_category: 'be55c20a3a84486885d9852486be0017'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'c2e0e267093d477abcf0c21b99153d17'
                        key: {
                            sys_security_acl: '96d2acbd43964628b506d2789a408b2a'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: 'c307532f61e74e62b5b180bd905fd943'
                        key: {
                            table: 'x_2334487_lost_and_claim'
                            short_description: 'Show the collection check once a Claim is Approved or Completed'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'c361c64f401f4139a564f0a3a8fbab6b'
                        key: {
                            id: '37ec85330def4f0196d65d2a3dd327ab'
                            table: 'var__m_atf_input_variable_17a72288df60220062fe6c7a4df26397'
                            field: 'field_values'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'c3ab0ba195d444f9bde1e1e25ccaf3cc'
                        key: {
                            document_key: '340e3df0367943ad9c774cf20d4a590d'
                            variable: '67400008676003007ba405225685efa4'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'c3f780170eea49c9a3e60112bdbfbe81'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            caption: 'Status'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'c40cb6d0509c46769a7ce6f0fcff2a6a'
                        key: {
                            id: '30f42de7d6a94697b4370379d542ded1'
                            table: 'var__m_atf_input_variable_14872288df60220062fe6c7a4df26319'
                            field: 'field_values'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'c4201be9b3384053a35f100de311300a'
                        key: {
                            document_key: '30f42de7d6a94697b4370379d542ded1'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'c45302c6506e4440b0cb0f6848f8e225'
                        key: {
                            document_key: 'c982721964a542abb369e2d0082952f6'
                            variable: 'cbddfa135320220002c6435723dc3415'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c4b22627b65e43e4abcee49413341d2a'
                        key: {
                            name: 'x_2334487_lost_and_match'
                            element: 'confidence_score'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'c4cb8232e4ef4c1292b9ebe73c7d9e1b'
                        key: {
                            sys_security_acl: '8774659ed3c54d1681acf0326c9ae007'
                            sys_user_role: {
                                id: 'a27b5021a96f46eb8a17a28a5b79d528'
                                key: {
                                    name: 'x_2334487_lost_and.student'
                                }
                            }
                        }
                    },
                    {
                        table: 'sc_cat_item_catalog'
                        id: 'c4d10a1aeef7494080a43e55690f9e88'
                        key: {
                            sc_cat_item: '7c8417477da040b99cf66170914c9826'
                            sc_catalog: '9b382b11c780484faac9db1209479f17'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c53f6eb85e84498da915925a05d18a2a'
                        key: {
                            name: 'x_2334487_lost_and_claim'
                            element: 'verification_state'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'c54db8f6b50d47be9a6739d47d5fe188'
                        key: {
                            ui_policy: {
                                id: '97fbda3209b14ed9ae5a91218bab98ec'
                                key: {
                                    table: 'x_2334487_lost_and_found_item'
                                    short_description: 'Make Storage location read-only when Found Item is Returned'
                                }
                            }
                            field: 'storage_location'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'c5641976d539420582c3322b399356ce'
                        key: {
                            name: 'x_2334487_lost_and_match'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c57a83a75fc84613be5535ca88f11fb0'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'c5d75fcf38b24f2295dfa825a7c636d9'
                        key: {
                            sys_security_acl: '79f733cf4037453b9f30685130d2f490'
                            sys_user_role: {
                                id: '99f3114296944914992c6ba51250f687'
                                key: {
                                    name: 'x_2334487_lost_and.lost_found_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'c66af1857eb74adba0a0de672aa84f3e'
                        key: {
                            document_key: '779f00757bab4ecfab62eb38426ad530'
                            variable: '334b7bb7675003007ba405225685ef72'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'c69c1f3934a94737a95161f1c6776f04'
                        key: {
                            sys_security_acl: 'f6f72c8b8ac2424a9506f3871426a9c8'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sn_aia_trigger_agent_usecase_m2m'
                        id: 'c6ec5c81531143baaf06643a43d07e8c'
                        key: {
                            trigger_configuration: {
                                id: '778697ebef25410899874bc98d17e4d1'
                                key: {
                                    name: 'Lost and Found - new found item'
                                    usecase: 'NULL'
                                }
                            }
                            related_resource_record: 'c375f91bc4b343dab92d231e7bda7846'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c715aedf98204383916922efa3651a3a'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'colour'
                        }
                    },
                    {
                        table: 'question_choice'
                        id: 'c71abbfa2ea94ebea2989afcb5a8fb1a'
                        key: {
                            question: {
                                id: '5e060574797b4a23b623e00d64c27e43'
                                key: {
                                    cat_item: '7c8417477da040b99cf66170914c9826'
                                    variable_set: 'NULL'
                                    name: 'lost_category'
                                }
                            }
                            value: 'phone'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c75a4dbb54da415d8a37eb944ce4cbae'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'category'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c7d9e92341444526bf327f3d25a8f3f7'
                        key: {
                            sys_ui_section: {
                                id: '1551103e41684fb9ae97fc18fbbe5896'
                                key: {
                                    name: 'x_2334487_lost_and_match'
                                    caption: 'Match Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'ai_score'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c7e646ecef31462f9c1d23fd391c656f'
                        key: {
                            sys_ui_section: {
                                id: '58e456e40e3d4b80bfae83a2bce1fc8e'
                                key: {
                                    name: 'x_2334487_lost_and_claim'
                                    caption: 'Claim Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c8180670662045578f658a06f0c5f006'
                        key: {
                            sys_ui_section: {
                                id: '8760adac5de5441cb853922af9c7f49d'
                                key: {
                                    name: 'x_2334487_lost_and_location'
                                    caption: 'Location Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'building'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c8973ad25b1b435a882b97d3a9a3cd68'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            element: 'reporter'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'c917a6c1ec844df1a31344073d55be3b'
                        key: {
                            id: '602f8555c22b458e9eeebc0c01345ae7'
                            table: 'var__m_atf_input_variable_071ee5b253331200040729cac2dc348d'
                            field: 'user'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'ca4d885b78f94806a89a0d1869256b81'
                        key: {
                            id: 'c982721964a542abb369e2d0082952f6'
                            table: 'var__m_atf_input_variable_1f39a288df60220062fe6c7a4df2639d'
                            field: 'record_id'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'ca6a09bcacae49808bd655d8347caaef'
                        key: {
                            sys_security_acl: '2b3f6380f35e4424944a312dc3fe92e3'
                            sys_user_role: {
                                id: 'b00b9fac8dc74dae9214bc9d96ee6d32'
                                key: {
                                    name: 'x_2334487_lost_and.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'ca844a4fdba6419a80168888fb76e2a2'
                        key: {
                            id: '003a1bab027e4a0eb0e0a8a1374aa3dd'
                            table: 'var__m_atf_input_variable_17a72288df60220062fe6c7a4df26397'
                            field: 'record_id'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'cac3f3263c0140a78fe36a1ae73d7953'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'cb1731fd48164ecbb040df90451aa31b'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'category'
                            value: 'book'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'cb5e352ad72946d6b8bd00c9b8f0ad18'
                        key: {
                            sys_ui_section: {
                                id: '58e456e40e3d4b80bfae83a2bce1fc8e'
                                key: {
                                    name: 'x_2334487_lost_and_claim'
                                    caption: 'Claim Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'proof_of_ownership'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'cb7bc14f387340f5ab2d933fc62cc610'
                        key: {
                            document_key: '0b7e79a3f58f4a86aefceae0716b6626'
                            variable: '6aad5a575360220002c6435723dc34b0'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: 'cb8114f22fdd4db2beb12f579382967a'
                        key: {
                            table: 'x_2334487_lost_and_claim'
                            short_description: 'Require the ID shown when completing a Claim'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'cbddce36765c438483af5458019c8236'
                        key: {
                            name: 'x_2334487_lost_and_custody_log'
                            element: 'notes'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ccaa8299f79e404ba8d45f88b20288d3'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'matched_on'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ccd71a7a020f46a899794f1478ecd323'
                        key: {
                            document_key: '9746086fadd34578977b8b501d4cba10'
                            variable: '02fb0027531000109e02ddeeff7b120b'
                        }
                    },
                    {
                        table: 'm2m_sp_portal_knowledge_base'
                        id: 'cd09d7cbf7234026a46538e76df8cd83'
                        key: {
                            sp_portal: 'a0b279e90e6141cf96179710679ea450'
                            kb_knowledge_base: 'c7fdbb9746954ab58eeb9b14270d7d80'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'cd6c5c928ccc4614aa3faf816f1fa787'
                        key: {
                            sys_ui_section: {
                                id: '848d5a9a75f643c2b7bf44be4d361311'
                                key: {
                                    name: 'x_2334487_lost_and_found_item'
                                    caption: 'Location and Time'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'found_date'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'cd88ed2d16674f9482e1eda96bf5585d'
                        key: {
                            document_key: '37ec85330def4f0196d65d2a3dd327ab'
                            variable: '501c8f535320220002c6435723dc34da'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'ce82872a8c8a4fbdb6256191996c968b'
                        key: {
                            name: 'x_2334487_lost_and_custody_log'
                            caption: 'Custody Log Details'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ce84b5896d4d4de6a66d309ac8198b5a'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'disposal_method'
                            value: 'destroy'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'cecc4a3d885349c4a5029ff861d22069'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'cecccced0d4a4c93ac467b6ddd1724e7'
                        key: {
                            sys_security_acl: '0e3b8fa7dcbb4e5287a9764ce3379563'
                            sys_user_role: {
                                id: '624fb2c2eb1b41a7b640a08ac42bc8c7'
                                key: {
                                    name: 'x_2334487_lost_and.auditor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ced0ccc3e2244379a3f1d90c456536ea'
                        key: {
                            document_key: '1005965d12174bff9be1fc9969b879c1'
                            variable: '02fb0027531000109e02ddeeff7b120b'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'ceebdef4e4174c17b59a1312acf65bc8'
                        key: {
                            name: 'x_2334487_lost_and_custody_log'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: 'cf2ac5a3dbae4bf2a4ef67e15fad9895'
                        key: {
                            category: 'x_2334487_lost_and_lost_item'
                            prefix: 'LOST'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'cf398f565d3a4314b68732c874321718'
                        key: {
                            document_key: '0e22b8b8736e4a3599a4c24d996f7a2d'
                            variable: '78b8d86b531000109e02ddeeff7b12f3'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'cf54c521a8b74066bceb1bf0f5b13bb1'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'cf6bd2f870d043f5826c409555ad8ff9'
                        key: {
                            sys_security_acl: '65ed8715cfbb428685a2cd5e7ae82f70'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'cf8953123df34fcea04651f1f748ff39'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '58e456e40e3d4b80bfae83a2bce1fc8e'
                                key: {
                                    name: 'x_2334487_lost_and_claim'
                                    caption: 'Claim Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'proof_of_ownership'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'cf9b6de8224c479cbc68f460d4a6932f'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'category'
                            value: 'accessory'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'cfdb2147f4214c6ead243cc2579fecb2'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'state'
                            value: 'pending_dropoff'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd12c5816d5b043bb8135edad7237238f'
                        key: {
                            document_key: '37ec85330def4f0196d65d2a3dd327ab'
                            variable: '53fb0f535320220002c6435723dc34ec'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd171d01c6ed34b08a83916e70ff83308'
                        key: {
                            sys_ui_section: {
                                id: '58e456e40e3d4b80bfae83a2bce1fc8e'
                                key: {
                                    name: 'x_2334487_lost_and_claim'
                                    caption: 'Claim Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'd18689ba3494404db10ce47daa29128d'
                        key: {
                            sys_security_acl: 'ebad7b70b23e41789f7b7e164bd135bb'
                            sys_user_role: {
                                id: 'b00b9fac8dc74dae9214bc9d96ee6d32'
                                key: {
                                    name: 'x_2334487_lost_and.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd1ea0c20b5284b66adf8885c32e1f1cd'
                        key: {
                            name: 'x_2334487_lost_and_match'
                            element: 'found_item'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'd201066768d1490285e7664d18ddc0b3'
                        key: {
                            sys_security_acl: '0e3b8fa7dcbb4e5287a9764ce3379563'
                            sys_user_role: {
                                id: '99f3114296944914992c6ba51250f687'
                                key: {
                                    name: 'x_2334487_lost_and.lost_found_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd218c90c76dd4c768e9f392103665db6'
                        key: {
                            sys_ui_section: {
                                id: '39545d0b34874d88a401324823f7dc21'
                                key: {
                                    name: 'x_2334487_lost_and_found_item'
                                    caption: 'Status'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'state'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'd25e75e042ff453a8cf872d39c62b3c7'
                        key: {
                            sys_security_acl: '1049335185694948b0c36e60754edd22'
                            sys_user_role: {
                                id: 'b3e8d5c21dfb49368c74983153ab5800'
                                key: {
                                    name: 'x_2334487_lost_and.security'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd3019cc897924c7d98e99c572b155e24'
                        key: {
                            sys_ui_section: {
                                id: '848d5a9a75f643c2b7bf44be4d361311'
                                key: {
                                    name: 'x_2334487_lost_and_found_item'
                                    caption: 'Location and Time'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'storage_location'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd304442cf71f42878d07eef5bee1a0c4'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'wa_sender_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sc_cat_item_category'
                        id: 'd398adaf0e9640aa9eac746247af367c'
                        key: {
                            sc_cat_item: '3826ca175a7849b28aa4c10fcf90eabb'
                            sc_category: 'be55c20a3a84486885d9852486be0017'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd3d0f8b9f61f40628478917a29c66639'
                        key: {
                            name: 'x_2334487_lost_and_match'
                            element: 'status'
                            value: 'accepted'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd3ebe59c3f674756be37724e2272e0b7'
                        key: {
                            document_key: '0e22b8b8736e4a3599a4c24d996f7a2d'
                            variable: '915990ab531000109e02ddeeff7b12f8'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd438b4943c14492a9e4c6dcea310ed3b'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd443a6dc3926404997c89680cd8908a0'
                        key: {
                            document_key: '72a1f79451ed4a0c967c9fe577da2767'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd4aadc5daff04ab0a56f32cf16dc948e'
                        key: {
                            name: 'x_2334487_lost_and_match'
                            element: 'status'
                            value: 'rejected'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'd4af6efa0bb349f5979bc3e13c0eec57'
                        key: {
                            sys_security_acl: 'b2f1b3d112004b7b9f066eb0827026dd'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'd4c570ac492843a1b4f037f9a6e15ced'
                        key: {
                            sys_security_acl: 'd59c1ee1c7a344cc94663c281cbfea0f'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd4f5782478d1425e8880b6fa92cee9c8'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'ai_photo_status'
                            value: 'pending'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'd532db9d356f4f1da577803ca9cd954c'
                        key: {
                            sys_security_acl: '44c23cd2743c4e85ad8b476f5f39a328'
                            sys_user_role: {
                                id: '99f3114296944914992c6ba51250f687'
                                key: {
                                    name: 'x_2334487_lost_and.lost_found_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'd53db97328df4ff39b82937485f31c0c'
                        key: {
                            sys_security_acl: 'fe8b7afba3b6454383fceb3c8fa9471b'
                            sys_user_role: {
                                id: '99f3114296944914992c6ba51250f687'
                                key: {
                                    name: 'x_2334487_lost_and.lost_found_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'question_choice'
                        id: 'd553510aee8f449dab9d2d7122a8e58c'
                        key: {
                            question: {
                                id: '5e060574797b4a23b623e00d64c27e43'
                                key: {
                                    cat_item: '7c8417477da040b99cf66170914c9826'
                                    variable_set: 'NULL'
                                    name: 'lost_category'
                                }
                            }
                            value: 'other'
                        }
                    },
                    {
                        table: 'question_choice'
                        id: 'd561a258e64c42188a37aec536bbf884'
                        key: {
                            question: {
                                id: '43d90220a74845f88a5bb9561b21d96a'
                                key: {
                                    cat_item: 'd70c8d5f44864dfeb3f47545e762a33d'
                                    variable_set: 'NULL'
                                    name: 'found_category'
                                }
                            }
                            value: 'keys'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd59b3fb814bf4a999d934bd8a500f5bc'
                        key: {
                            document_key: '72a1f79451ed4a0c967c9fe577da2767'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd5aaae360d644a5dba5cb5ec7f4e8e29'
                        key: {
                            document_key: 'b3f0ecdd43b040fcad1d7b465b972efc'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'd5c210ece03d478e8cfb43ca23d019fa'
                        key: {
                            sys_security_acl: '24c3fcf6e47c4d30b5d8f669743c104d'
                            sys_user_role: {
                                id: '99f3114296944914992c6ba51250f687'
                                key: {
                                    name: 'x_2334487_lost_and.lost_found_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sp_page'
                        id: 'd6b02ac7830246ac9a55432f3861e118'
                        deleted: true
                        key: {
                            id: 'lf_register'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd6ce19c800a042d49e9dd08d40fcb6e2'
                        key: {
                            name: 'x_2334487_lost_and_registration'
                            element: 'phone'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'd726b52d24ca452db0279c2e2d05ecd8'
                        key: {
                            sys_security_acl: '2e61ebe9b0c4443ca797b4c886b10bc8'
                            sys_user_role: {
                                id: 'b00b9fac8dc74dae9214bc9d96ee6d32'
                                key: {
                                    name: 'x_2334487_lost_and.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'd757778dffca4c29a3751bc54061756b'
                        key: {
                            sys_security_acl: '96e070cadc084ff7b5ae90e90bf11718'
                            sys_user_role: {
                                id: '99f3114296944914992c6ba51250f687'
                                key: {
                                    name: 'x_2334487_lost_and.lost_found_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd78e5a7f33ed46b5bcab62117f0df369'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'returned_on'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd7f4734188d948a6982e8eac7949fe70'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'wa_sender_name'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'd7f8e375941f41e48b2a81fb9136aaf1'
                        key: {
                            sys_security_acl: 'ebad7b70b23e41789f7b7e164bd135bb'
                            sys_user_role: {
                                id: '99f3114296944914992c6ba51250f687'
                                key: {
                                    name: 'x_2334487_lost_and.lost_found_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd80bfb7863404514b7b33caec47e452e'
                        key: {
                            sys_ui_section: {
                                id: '58e456e40e3d4b80bfae83a2bce1fc8e'
                                key: {
                                    name: 'x_2334487_lost_and_claim'
                                    caption: 'Claim Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'verification_state'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'd84fcb74d1c34b2e86dd3675505a2146'
                        key: {
                            sys_security_acl: 'ffada157397a4ba3a2138799e0351ece'
                            sys_user_role: {
                                id: '99f3114296944914992c6ba51250f687'
                                key: {
                                    name: 'x_2334487_lost_and.lost_found_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd90f89b334aa45ee848f3c8ffa731e49'
                        key: {
                            document_key: '7fd228db3f8d4efca92d54447910e79e'
                            variable: '46dbcb535320220002c6435723dc3409'
                        }
                    },
                    {
                        table: 'sys_ui_action_role'
                        id: 'd91825eacb794798be5c8f018abcbd77'
                        key: {
                            sys_ui_action: 'a03992302d394f7a90a563dacc3c1713'
                            sys_user_role: {
                                id: '99f3114296944914992c6ba51250f687'
                                key: {
                                    name: 'x_2334487_lost_and.lost_found_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd944590ad2cb4221b1f3f55182e87dbb'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'state'
                            value: 'returned'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'd9781a62e9e14e7bab44f3505a81db57'
                        key: {
                            id: 'a349d2a2930a427da61cbb96c87493de'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'da2ff46d784c46e6819057829e1cc761'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'ai_photo_source'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'da840fc49b89405f820e3a1eac72f608'
                        key: {
                            document_key: '78e237172c6b451f9021f0453e1b562e'
                            variable: '02fb0027531000109e02ddeeff7b120b'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'dac8923dd1d64135bc1bfebd9a57340a'
                        key: {
                            sys_security_acl: '0702aeedfcd242b2809d85107b66393f'
                            sys_user_role: {
                                id: '99f3114296944914992c6ba51250f687'
                                key: {
                                    name: 'x_2334487_lost_and.lost_found_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'dae7303aec0142dcb0fae5aad6d28d0c'
                        key: {
                            document_key: '340e3df0367943ad9c774cf20d4a590d'
                            variable: 'ff6e125353a0220002c6435723dc3442'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'db325fb0d18649989c6c128ab2b901e8'
                        key: {
                            sys_security_acl: '71009b4bd51c486287c3d12f379dfccc'
                            sys_user_role: {
                                id: '624fb2c2eb1b41a7b640a08ac42bc8c7'
                                key: {
                                    name: 'x_2334487_lost_and.auditor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'db749df5832841c48f1eaf2369c10341'
                        key: {
                            sys_security_acl: '2b3f6380f35e4424944a312dc3fe92e3'
                            sys_user_role: {
                                id: '99f3114296944914992c6ba51250f687'
                                key: {
                                    name: 'x_2334487_lost_and.lost_found_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'db8e90a1a0d84e4c8f1daa18c4b0e349'
                        key: {
                            name: 'x_2334487_lost_and_custody_log'
                            element: 'event'
                            value: 'returned'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'dbcc6c36a1af48398b7ca483147a1cfb'
                        key: {
                            sys_ui_section: {
                                id: '7af0156ee61b439f898696cc7129c1d4'
                                key: {
                                    name: 'x_2334487_lost_and_lost_item'
                                    caption: 'Item Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'item_title'
                            position: '3'
                        }
                    },
                    {
                        table: 'item_option_new'
                        id: 'dc3a4176415d4433ae9cc166a3496f65'
                        key: {
                            cat_item: '7c8417477da040b99cf66170914c9826'
                            variable_set: 'NULL'
                            name: 'lost_where'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'dcad68d967f64284b15c92025e902e64'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'category'
                            value: 'keys'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'dccd0aded37441eabd470a12b3bd79b3'
                        key: {
                            sys_security_acl: '44c23cd2743c4e85ad8b476f5f39a328'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ddd697fbe83f4d38977d24be003be3c6'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'description'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'de92c6e6d69f4cbeb15a7956748c91f3'
                        key: {
                            sys_security_acl: '8027cf39e7b04773a88965f9dda9b42e'
                            sys_user_role: {
                                id: 'a27b5021a96f46eb8a17a28a5b79d528'
                                key: {
                                    name: 'x_2334487_lost_and.student'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'dead9e1609504ef3a91a8de47e9892d5'
                        key: {
                            name: 'x_2334487_lost_and_match'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'dfdff8d6bc5e420996b94fb8ad13bb08'
                        key: {
                            sys_security_acl: 'd17d6779b61a4c3db12edb00bd8b789a'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e0c15a90c2f54a3b8ace056f06aea30a'
                        key: {
                            name: 'x_2334487_lost_and_location'
                            element: 'campus_zone'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e1d45b09af5f4e04ac8ba3081e929058'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e1f99b62320e4d0889bf2a0f550b1293'
                        key: {
                            name: 'x_2334487_lost_and_custody_log'
                            element: 'timestamp'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'e2101cd8703e4c7aa10377a205272255'
                        key: {
                            sys_security_acl: '2e61ebe9b0c4443ca797b4c886b10bc8'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e22dc159cf8543aba615602ebaf2d750'
                        key: {
                            name: 'x_2334487_lost_and_claim'
                            element: 'id_type'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e2554614045c4be2a5ff01416b72c5af'
                        key: {
                            name: 'x_2334487_lost_and_match'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'e2e8d638d8944bd2bd713e49351e8f9f'
                        key: {
                            sys_security_acl: '5fe3be8c4a6f45cd9a52013a535c0e65'
                            sys_user_role: {
                                id: '624fb2c2eb1b41a7b640a08ac42bc8c7'
                                key: {
                                    name: 'x_2334487_lost_and.auditor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e38e166b6ac848f38de3eb31e2008c71'
                        key: {
                            name: 'x_2334487_lost_and_match'
                            element: 'score_breakdown'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'e3cf233e10bd408380e67d1c5f689881'
                        key: {
                            document_key: 'ffa7b2d942624db5899cb20ec378231e'
                            variable: '63a9dfe1c3323300eaac11fe81d3ae70'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'e3d0648a557c44ddbea7cf31b04c3c74'
                        key: {
                            id: '340e3df0367943ad9c774cf20d4a590d'
                            table: 'var__m_atf_input_variable_1f39a288df60220062fe6c7a4df2639d'
                            field: 'record_id'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e4d7c5f1831942f4a041ffc817a73a30'
                        key: {
                            name: 'x_2334487_lost_and_match'
                            element: 'ai_reason'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'e537c9b849024bd184c3d112748f5f84'
                        key: {
                            ui_policy: {
                                id: 'cb8114f22fdd4db2beb12f579382967a'
                                key: {
                                    table: 'x_2334487_lost_and_claim'
                                    short_description: 'Require the ID shown when completing a Claim'
                                }
                            }
                            field: 'id_type'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e5bdcabb43f74a329c1ef2a5a27765ea'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            element: 'category'
                            value: 'book'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e626589911384dba9150eec907c8a2c2'
                        key: {
                            name: 'x_2334487_lost_and_registration'
                            element: 'user_type'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'e63a0323b3254372a717ad80805a3b68'
                        key: {
                            document_key: '0b7e79a3f58f4a86aefceae0716b6626'
                            variable: 'ff6e125353a0220002c6435723dc3442'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e67b77daa7234a17a1732c281d16985c'
                        key: {
                            name: 'x_2334487_lost_and_match'
                            element: 'scoring_method'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'e7535d3e77924fdfb975469639d796d6'
                        key: {
                            sys_security_acl: '5fe3be8c4a6f45cd9a52013a535c0e65'
                            sys_user_role: {
                                id: 'b00b9fac8dc74dae9214bc9d96ee6d32'
                                key: {
                                    name: 'x_2334487_lost_and.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e86a88cf693946e889155bfe45c0ce6e'
                        key: {
                            name: 'x_2334487_lost_and_custody_log'
                            element: 'event'
                            value: 'disposal_review'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e8af642b69d54c0fab7db7fa9c70870f'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            element: 'colour'
                        }
                    },
                    {
                        table: 'question_choice'
                        id: 'e8fb157e9d5b470faa9816a9670940de'
                        key: {
                            question: {
                                id: '43d90220a74845f88a5bb9561b21d96a'
                                key: {
                                    cat_item: 'd70c8d5f44864dfeb3f47545e762a33d'
                                    variable_set: 'NULL'
                                    name: 'found_category'
                                }
                            }
                            value: 'other'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: 'e90b37c473ba48d7a7df428b7a993b8c'
                        key: {
                            logical_table_name: 'x_2334487_lost_and_match'
                            col_name_string: 'lost_item,found_item'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'e9211610bfd34c81bc0da8d14b27bff8'
                        key: {
                            document_key: 'b3f0ecdd43b040fcad1d7b465b972efc'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'm2m_sp_portal_catalog'
                        id: 'e9ddfc80cf354809bf8606d10084db94'
                        key: {
                            sp_portal: 'a0b279e90e6141cf96179710679ea450'
                            sc_catalog: '9b382b11c780484faac9db1209479f17'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'ea0c39d82e7846baa4a2ba03c7aa30e6'
                        key: {
                            sys_security_acl: 'd374a438c2be4ff7827b7b760fce4f38'
                            sys_user_role: {
                                id: '99f3114296944914992c6ba51250f687'
                                key: {
                                    name: 'x_2334487_lost_and.lost_found_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: 'ea22a10e1a8e4d92b1c13a58ca1ba4ef'
                        key: {
                            role: {
                                id: '99f3114296944914992c6ba51250f687'
                                key: {
                                    name: 'x_2334487_lost_and.lost_found_admin'
                                }
                            }
                            contains: {
                                id: 'b00b9fac8dc74dae9214bc9d96ee6d32'
                                key: {
                                    name: 'x_2334487_lost_and.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'ea5c5222e75a4a1d99fc28decddc9c2a'
                        key: {
                            sys_security_acl: '1f9d224144f34fdabf87722c9458b8c8'
                            sys_user_role: {
                                id: '99f3114296944914992c6ba51250f687'
                                key: {
                                    name: 'x_2334487_lost_and.lost_found_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'ead7713a8238447d99106f892372500b'
                        key: {
                            sys_security_acl: '07a357d5f0cc454cb021e6b35ef68821'
                            sys_user_role: {
                                id: '99f3114296944914992c6ba51250f687'
                                key: {
                                    name: 'x_2334487_lost_and.lost_found_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'eb63d2b6ebae4dccbc08ce0f552cc851'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            element: 'brand'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'eb97bd3a772c4fd4b6bc7365ac81759a'
                        key: {
                            name: 'x_2334487_lost_and_registration'
                            element: 'rejection_reason'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'eba6075d9d584e19bda1ba59cbc33674'
                        key: {
                            sys_security_acl: '79dff2c5a47344a9bd9abf4ac863194b'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'question_choice'
                        id: 'ebb1ee5284a847808f212b7394d627da'
                        key: {
                            question: {
                                id: '43d90220a74845f88a5bb9561b21d96a'
                                key: {
                                    cat_item: 'd70c8d5f44864dfeb3f47545e762a33d'
                                    variable_set: 'NULL'
                                    name: 'found_category'
                                }
                            }
                            value: 'id_card'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'ebc1ceb4c7d24a568ab4cba6d764dfb8'
                        key: {
                            sys_security_acl: '3e8dd5b1daeb45b8bd1394cb9ec42a59'
                            sys_user_role: {
                                id: 'b00b9fac8dc74dae9214bc9d96ee6d32'
                                key: {
                                    name: 'x_2334487_lost_and.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ebe679d1ea734000b10423b6517e690d'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ec2b1410e26044f185c8754b449dfce9'
                        key: {
                            name: 'x_2334487_lost_and_claim'
                            element: 'verification_state'
                            value: 'completed'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'edfd47d28cdf4629b77f26af6311fcac'
                        key: {
                            sys_security_acl: '93b470ed0f564a63b119fc62982a866f'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'ee125cb79d7a48a49df50bb8796a5814'
                        key: {
                            name: 'x_2334487_lost_and_claim'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'eecc9f7cca4248e39e4cec56448a270a'
                        key: {
                            document_key: '0e22b8b8736e4a3599a4c24d996f7a2d'
                            variable: 'b86c0427531000109e02ddeeff7b1227'
                        }
                    },
                    {
                        table: 'catalog_ui_policy_action'
                        id: 'ef097bee91cb418cad4d81047761a991'
                        key: {
                            ui_policy: 'f1b905270776454f8e966c0969b8f5cf'
                            catalog_variable: 'IO:8de43b628b144a22a0dc46ef2934d336'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ef2a2e8845cd47d4a06be437c9bbee5f'
                        key: {
                            sys_ui_section: {
                                id: '24b8246476804ccda056fdc72634f817'
                                key: {
                                    name: 'x_2334487_lost_and_claim'
                                    caption: 'Collection check'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'id_checked'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'ef491fa8ce4d478ab76f0e56cbbfbd7d'
                        key: {
                            sys_security_acl: '71009b4bd51c486287c3d12f379dfccc'
                            sys_user_role: {
                                id: '99f3114296944914992c6ba51250f687'
                                key: {
                                    name: 'x_2334487_lost_and.lost_found_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'ef689167447148919ca16b54927e8cf8'
                        key: {
                            sys_security_acl: '85f88b4dd9b949dba77cb8a15c2fcee1'
                            sys_user_role: {
                                id: 'b3e8d5c21dfb49368c74983153ab5800'
                                key: {
                                    name: 'x_2334487_lost_and.security'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ef7bd0ea7ab84f00991851618a401a3d'
                        key: {
                            sys_ui_section: {
                                id: '28e214fb942345e7a0209db9a3252aee'
                                key: {
                                    name: 'x_2334487_lost_and_match'
                                    caption: 'Photo comparison'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'efb4944c1db0411393039bcc8ef9cf04'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            element: 'number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'eff9c25f297943e589868c040d42dfe5'
                        key: {
                            sys_security_acl: 'c3852d58809e49cdbf49392b567acb06'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'f050ed73d8674b70b3231e46cb6c7589'
                        key: {
                            sys_security_acl: 'fe8b7afba3b6454383fceb3c8fa9471b'
                            sys_user_role: {
                                id: '624fb2c2eb1b41a7b640a08ac42bc8c7'
                                key: {
                                    name: 'x_2334487_lost_and.auditor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f05169cb642049d7be95ee6192609d03'
                        key: {
                            sys_ui_section: {
                                id: '24b8246476804ccda056fdc72634f817'
                                key: {
                                    name: 'x_2334487_lost_and_claim'
                                    caption: 'Collection check'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'id_type'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f0ca80e2ddd2412082794c9d6f116326'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'retention_extended_until'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'f0edf1ff8a7d482f87539217a8c03d42'
                        key: {
                            sys_security_acl: 'c3852d58809e49cdbf49392b567acb06'
                            sys_user_role: {
                                id: 'b00b9fac8dc74dae9214bc9d96ee6d32'
                                key: {
                                    name: 'x_2334487_lost_and.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f0f895b500e5423295098f89cd1428bc'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'f140eb07f49d4bd78d6defe5b3d5259b'
                        deleted: true
                        key: {
                            sys_security_acl: '812635172a1a4c79b3f53f9a572c47d7'
                            sys_user_role: {
                                id: '99f3114296944914992c6ba51250f687'
                                key: {
                                    name: 'x_2334487_lost_and.lost_found_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'f1bb4ff9af7149749979a139d9662316'
                        key: {
                            sys_security_acl: 'd59c1ee1c7a344cc94663c281cbfea0f'
                            sys_user_role: {
                                id: '99f3114296944914992c6ba51250f687'
                                key: {
                                    name: 'x_2334487_lost_and.lost_found_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f1cef8536a1c47928112c1d36afddcc0'
                        key: {
                            sys_ui_section: {
                                id: 'ce82872a8c8a4fbdb6256191996c968b'
                                key: {
                                    name: 'x_2334487_lost_and_custody_log'
                                    caption: 'Custody Log Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'notes'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f1f0a0006403428fb0a9fef936c007cd'
                        key: {
                            sys_ui_section: {
                                id: '28e214fb942345e7a0209db9a3252aee'
                                key: {
                                    name: 'x_2334487_lost_and_match'
                                    caption: 'Photo comparison'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'found_item.ai_photo_status'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f20db5edad61410cabcf98fdd7aee4d6'
                        key: {
                            sys_ui_section: {
                                id: '28e214fb942345e7a0209db9a3252aee'
                                key: {
                                    name: 'x_2334487_lost_and_match'
                                    caption: 'Photo comparison'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'lost_item.ai_photo_tags'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f21f09f7a1c346cc973f8863b3a57705'
                        key: {
                            document_key: 'c982721964a542abb369e2d0082952f6'
                            variable: '67400008676003007ba405225685efa4'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f22124bb7ce94ad1a023bf6302fa6cac'
                        key: {
                            name: 'x_2334487_lost_and_registration'
                            element: 'state'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'f24e0dc3b84b4379a252a496336a0159'
                        key: {
                            sys_security_acl: '8027cf39e7b04773a88965f9dda9b42e'
                            sys_user_role: {
                                id: 'b00b9fac8dc74dae9214bc9d96ee6d32'
                                key: {
                                    name: 'x_2334487_lost_and.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f28da0a194f2452db44d69faf5fe89c7'
                        key: {
                            name: 'x_2334487_lost_and_match'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'f2a177631e114868bd3080151c6f66d4'
                        key: {
                            sys_security_acl: '1049335185694948b0c36e60754edd22'
                            sys_user_role: {
                                id: '99f3114296944914992c6ba51250f687'
                                key: {
                                    name: 'x_2334487_lost_and.lost_found_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: 'f2f543e2a9c74126bbe6a39c4dfdf106'
                        key: {
                            role: {
                                id: 'b00b9fac8dc74dae9214bc9d96ee6d32'
                                key: {
                                    name: 'x_2334487_lost_and.staff'
                                }
                            }
                            contains: {
                                id: 'a27b5021a96f46eb8a17a28a5b79d528'
                                key: {
                                    name: 'x_2334487_lost_and.student'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'f3197993cd014211bec774f714d6d27d'
                        key: {
                            sys_security_acl: 'af17440f07544820b2d44c830ec5de2f'
                            sys_user_role: {
                                id: 'b00b9fac8dc74dae9214bc9d96ee6d32'
                                key: {
                                    name: 'x_2334487_lost_and.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'f38a7ef055ad4df6b9d4ab0fb9aa9174'
                        key: {
                            sys_security_acl: 'fdf0524c270840469ff177d50db47d7b'
                            sys_user_role: {
                                id: 'b3e8d5c21dfb49368c74983153ab5800'
                                key: {
                                    name: 'x_2334487_lost_and.security'
                                }
                            }
                        }
                    },
                    {
                        table: 'par_dashboard_permission'
                        id: 'f3a19a91573145ae9abb5093527156c2'
                        key: {
                            dashboard: '02a7e935e4c84b1bb242e4e9318dcbca'
                            user: 'NULL'
                            group: 'NULL'
                            role: {
                                id: 'b00b9fac8dc74dae9214bc9d96ee6d32'
                                key: {
                                    name: 'x_2334487_lost_and.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sn_aia_agent_config'
                        id: 'f3cc83e477614c5f850f1289eb6cda2b'
                        key: {
                            agent: 'c375f91bc4b343dab92d231e7bda7846'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f49f494c71d54f57b881486cfa7c7e21'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            element: 'last_seen_date'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'f5007b2e67bc4d89a1ed27bb51ca7794'
                        key: {
                            sys_security_acl: '8774659ed3c54d1681acf0326c9ae007'
                            sys_user_role: {
                                id: 'b3e8d5c21dfb49368c74983153ab5800'
                                key: {
                                    name: 'x_2334487_lost_and.security'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'f54505c632bf4a12a13852acef708fc7'
                        key: {
                            sys_security_acl: 'd374a438c2be4ff7827b7b760fce4f38'
                            sys_user_role: {
                                id: 'b00b9fac8dc74dae9214bc9d96ee6d32'
                                key: {
                                    name: 'x_2334487_lost_and.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'f60b1cae5d7c419d823cef1b9b62ea82'
                        key: {
                            sys_security_acl: 'fe8b7afba3b6454383fceb3c8fa9471b'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f63958c6027b444fb361a890c44921a5'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'ai_photo_tags'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f69c01161a414001abda0577a640257b'
                        key: {
                            document_key: '340e3df0367943ad9c774cf20d4a590d'
                            variable: 'cbddfa135320220002c6435723dc3415'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'f6c058700f464b34a05526b0b7171d51'
                        key: {
                            sys_security_acl: '0e3b8fa7dcbb4e5287a9764ce3379563'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'item_option_new'
                        id: 'f76499530e3d4ea091eee4c74b8250df'
                        key: {
                            cat_item: '7c8417477da040b99cf66170914c9826'
                            variable_set: 'NULL'
                            name: 'lost_other'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f76e07f05aa8496f9ad8b952c47a5938'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'ai_photo_description'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'f7c137af6c58482b9041f6e13e98c42c'
                        key: {
                            sys_security_acl: '3c20103771ec4ad58a309cb00acf4a0e'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f803c0b8f75b4f4ca2e180da996f5954'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'found_location'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'f81241488c8b459b99dd4ad6c360ecf9'
                        key: {
                            sys_security_acl: '24c3fcf6e47c4d30b5d8f669743c104d'
                            sys_user_role: {
                                id: 'b00b9fac8dc74dae9214bc9d96ee6d32'
                                key: {
                                    name: 'x_2334487_lost_and.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f82c71656b004618ae57305a3dd158ac'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'disposal_flagged_on'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_aia_agent_tool_m2m'
                        id: 'f8729da6ae3e4333af7e4a060b67d2df'
                        key: {
                            agent: 'c375f91bc4b343dab92d231e7bda7846'
                            tool: '4237c5c8746b44da9a90103ae5485f28'
                            name: 'Find Candidate Lost Items'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'f8b6561aa051489b86bd592241c6ed51'
                        key: {
                            sys_security_acl: 'c73a93f2d58d4ab1a0302d100fd289c9'
                            sys_user_role: {
                                id: 'b00b9fac8dc74dae9214bc9d96ee6d32'
                                key: {
                                    name: 'x_2334487_lost_and.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f8cc31e2082048019afe2e4fd803f09b'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            element: 'ai_photo_status'
                            value: 'no_image'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'f933930e42ec4795937251b1e87c643b'
                        key: {
                            sys_security_acl: 'c2cd886528b14dc6a3462d4a32e3d3f7'
                            sys_user_role: {
                                id: '99f3114296944914992c6ba51250f687'
                                key: {
                                    name: 'x_2334487_lost_and.lost_found_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f93ab112107744409003e743a10b844c'
                        key: {
                            name: 'x_2334487_lost_and_claim'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f96ff09d2d2446fcb16032412a29fed3'
                        key: {
                            name: 'x_2334487_lost_and_lost_item'
                            element: 'brand'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: 'f9b71bd097ae41b0b3fcfe9ebdb532c9'
                        key: {
                            logical_table_name: 'x_2334487_lost_and_found_item'
                            col_name_string: 'wa_message_id'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'f9deeda204144850a8d18ed407652865'
                        key: {
                            sys_security_acl: '07a357d5f0cc454cb021e6b35ef68821'
                            sys_user_role: {
                                id: 'b3e8d5c21dfb49368c74983153ab5800'
                                key: {
                                    name: 'x_2334487_lost_and.security'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'fa43bae0c7a64428931c66d4456ccc26'
                        key: {
                            sys_security_acl: 'ab010c57aaac43608f4571c576bd6738'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'fa558abdd2b34bef83d2afdd6bfbf340'
                        key: {
                            sys_ui_section: {
                                id: '7af0156ee61b439f898696cc7129c1d4'
                                key: {
                                    name: 'x_2334487_lost_and_lost_item'
                                    caption: 'Item Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'fa813b19c90148c9abcdd279d17a4f2d'
                        key: {
                            sys_security_acl: 'f6f72c8b8ac2424a9506f3871426a9c8'
                            sys_user_role: {
                                id: '99f3114296944914992c6ba51250f687'
                                key: {
                                    name: 'x_2334487_lost_and.lost_found_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'item_option_new'
                        id: 'fa9c3eb8c7ff4287b81bfbdb55868c15'
                        key: {
                            cat_item: 'd70c8d5f44864dfeb3f47545e762a33d'
                            variable_set: 'NULL'
                            name: 'found_brand'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'fb27d7222e4e491e9c2a9c467fc404ab'
                        key: {
                            name: 'x_2334487_lost_and_registration'
                            element: 'first_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'fb369498ecf44509ba13e09a152e2573'
                        key: {
                            sys_security_acl: 'ffb3b4089cf14003b4751907f1d8ba54'
                            sys_user_role: {
                                id: 'b3e8d5c21dfb49368c74983153ab5800'
                                key: {
                                    name: 'x_2334487_lost_and.security'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'fb701ea88edd44b7bf73e21f319f0ca7'
                        key: {
                            sys_ui_section: {
                                id: '58e456e40e3d4b80bfae83a2bce1fc8e'
                                key: {
                                    name: 'x_2334487_lost_and_claim'
                                    caption: 'Claim Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'assignment_group'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'fbf9177b63b541cd8159d74479ed222b'
                        key: {
                            sys_security_acl: '0a37e55a8e194cdd929cb716c13e538a'
                            sys_user_role: {
                                id: 'b3e8d5c21dfb49368c74983153ab5800'
                                key: {
                                    name: 'x_2334487_lost_and.security'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'fbfbebdb69a74405988e1e5a8378fd48'
                        deleted: true
                        key: {
                            sys_security_acl: '89289624046f43c794d05efaf81b12bb'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'fc0d09a972394bcc88af0f6bb6fe88e3'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'category'
                            value: 'bag'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'fc7b9feb5f6d4c8da6fbd36690cfecad'
                        key: {
                            sys_security_acl: '2b3f6380f35e4424944a312dc3fe92e3'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_action_role'
                        id: 'fc92368a568a420f852fe8ec8bc59309'
                        key: {
                            sys_ui_action: 'a03992302d394f7a90a563dacc3c1713'
                            sys_user_role: {
                                id: 'b00b9fac8dc74dae9214bc9d96ee6d32'
                                key: {
                                    name: 'x_2334487_lost_and.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'fd006081fd03467c94861a43ec9af818'
                        key: {
                            sys_security_acl: '34557c400ae8436fa001b0be53897e0d'
                            sys_user_role: {
                                id: 'b3e8d5c21dfb49368c74983153ab5800'
                                key: {
                                    name: 'x_2334487_lost_and.security'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'fd2720f30092498589c7c429b312db82'
                        key: {
                            sys_ui_section: {
                                id: '7af0156ee61b439f898696cc7129c1d4'
                                key: {
                                    name: 'x_2334487_lost_and_lost_item'
                                    caption: 'Item Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'colour'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: 'fd63a21461184aee82dccea8c73de505'
                        key: {
                            name: 'x_2334487_lost_and_location'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'fd8377f836c846e99418e12b503901ee'
                        key: {
                            sys_security_acl: 'ffada157397a4ba3a2138799e0351ece'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'fe10f8b0d14e4f86b63ad042e7c43143'
                        key: {
                            sys_ui_section: {
                                id: '1551103e41684fb9ae97fc18fbbe5896'
                                key: {
                                    name: 'x_2334487_lost_and_match'
                                    caption: 'Match Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'rule_score'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'fe5f7870d4a94a20b76c6ff1ac1b8ee2'
                        key: {
                            sys_security_acl: 'eb8613d1d46d4615ae9388288cebdfcb'
                            sys_user_role: {
                                id: '624fb2c2eb1b41a7b640a08ac42bc8c7'
                                key: {
                                    name: 'x_2334487_lost_and.auditor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'fe8a3f13e1284b14b1405d5fcf41e3c6'
                        key: {
                            sys_ui_section: {
                                id: '1ee959e1035442cc9d4c4195141c0426'
                                key: {
                                    name: 'x_2334487_lost_and_found_item'
                                    caption: 'Item Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'fe8e4b21a76e4cfd9fcc46aaa7dbba2f'
                        key: {
                            sys_security_acl: 'af17440f07544820b2d44c830ec5de2f'
                            sys_user_role: {
                                id: '99f3114296944914992c6ba51250f687'
                                key: {
                                    name: 'x_2334487_lost_and.lost_found_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: 'fe9a2ceb767d4c83863737be9ace09b8'
                        key: {
                            sys_ui_form: {
                                id: '402b9519ab364a2e86f59a680d588efc'
                                key: {
                                    name: 'x_2334487_lost_and_found_item'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '848d5a9a75f643c2b7bf44be4d361311'
                                key: {
                                    name: 'x_2334487_lost_and_found_item'
                                    caption: 'Location and Time'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'feacc662e3c94cb8b736e8c0adf48aa4'
                        key: {
                            name: 'x_2334487_lost_and_found_item'
                            element: 'disposed_on'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sc_cat_item_catalog'
                        id: 'feb2f5a8ab8546308c5b3acb33d0f41c'
                        deleted: false
                        key: {
                            sc_cat_item: 'd70c8d5f44864dfeb3f47545e762a33d'
                            sc_catalog: 'e0d08b13c3330100c8b837659bba8fb4'
                        }
                    },
                    {
                        table: 'sn_aia_tool'
                        id: 'fecdf01a63024bfa8bcbbade96f73bf2'
                        key: {
                            name: 'Find Candidate Found Items'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ff01b21e9cbe4c1595ff1befdb5d6757'
                        key: {
                            name: 'x_2334487_lost_and_match'
                            element: 'band'
                            value: 'high'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'ffa022e2f55041ca85f2dd5b4a9eb571'
                        key: {
                            sys_security_acl: '96e070cadc084ff7b5ae90e90bf11718'
                            sys_user_role: {
                                id: '45e4189030404e1e9bf1015ebdb1eb57'
                                key: {
                                    name: 'x_2334487_lost_and.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'ffc4cbcf6dc64160bb615df5a977eb27'
                        key: {
                            sys_security_acl: '0de05f5d9b314b3a9125b65e40c428c1'
                            sys_user_role: {
                                id: '99f3114296944914992c6ba51250f687'
                                key: {
                                    name: 'x_2334487_lost_and.lost_found_admin'
                                }
                            }
                        }
                    },
                ]
            }
        }
    }
}
