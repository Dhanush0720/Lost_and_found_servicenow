import '@servicenow/sdk/global'
import { Record } from '@servicenow/sdk/core'
import {
    locLibrary,
    locBlockBCanteen,
    locSportsGround,
    locBlockA,
    locHostel,
    locMainGate,
    locAuditorium,
    locComputerLab,
    locParking,
    locAdminBlock,
    locWorkshop,
    locCafeteria,
} from './locations.now'

// ══════════════════════════════════════════════════════
// PAIRED ITEMS (3 pairs with counterparts)
// ══════════════════════════════════════════════════════

// --- Pair 1: Black HP laptop (Library) ---
Record({
    $id: Now.ID['demo_lost_laptop'],
    $meta: { installMethod: 'demo' },
    table: 'x_2334487_lost_and_lost_item',
    data: {
        number: 'LOST0001001',
        item_title: 'Black HP Laptop',
        category: 'laptop',
        brand: 'HP',
        colour: 'Black',
        description: 'Black HP laptop with a sticker on the lid. 15-inch screen.',
        last_seen_location: locLibrary,
        last_seen_date: '2026-11-14 10:30:00',
        state: 'open',
    },
})

Record({
    $id: Now.ID['demo_found_laptop'],
    $meta: { installMethod: 'demo' },
    table: 'x_2334487_lost_and_found_item',
    data: {
        number: 'FOUND0001001',
        item_title: 'HP Laptop',
        category: 'laptop',
        brand: 'HP',
        colour: 'Black',
        description: 'HP laptop, black, sticker on lid. Found on a desk.',
        found_location: locLibrary,
        found_date: '2026-11-14 14:00:00',
        storage_location: 'Lost and Found Office - Shelf A1',
        state: 'stored',
    },
})

// --- Pair 2: Student ID card with blue lanyard (Block B Canteen) ---
Record({
    $id: Now.ID['demo_lost_id_card'],
    $meta: { installMethod: 'demo' },
    table: 'x_2334487_lost_and_lost_item',
    data: {
        number: 'LOST0001002',
        item_title: 'Student ID Card with Blue Lanyard',
        category: 'id_card',
        colour: 'Blue',
        description: 'Student ID card with a blue lanyard attached. Name is partially visible.',
        last_seen_location: locBlockBCanteen,
        last_seen_date: '2026-11-13 12:00:00',
        state: 'open',
    },
})

Record({
    $id: Now.ID['demo_found_id_card'],
    $meta: { installMethod: 'demo' },
    table: 'x_2334487_lost_and_found_item',
    data: {
        number: 'FOUND0001002',
        item_title: 'ID Card with Blue Lanyard',
        category: 'id_card',
        colour: 'Blue',
        description: 'ID card with a blue lanyard, handed in at the canteen counter.',
        found_location: locBlockBCanteen,
        found_date: '2026-11-13 13:30:00',
        storage_location: 'Lost and Found Office - Shelf B2',
        state: 'stored',
    },
})

// --- Pair 3: Brown leather wallet (Sports Ground) ---
Record({
    $id: Now.ID['demo_lost_wallet'],
    $meta: { installMethod: 'demo' },
    table: 'x_2334487_lost_and_lost_item',
    data: {
        number: 'LOST0001003',
        item_title: 'Brown Leather Wallet',
        category: 'wallet',
        colour: 'Brown',
        description: 'Brown leather wallet, last seen on the Sports Ground near the changing rooms.',
        last_seen_location: locSportsGround,
        last_seen_date: '2026-11-12 16:00:00',
        state: 'open',
    },
})

Record({
    $id: Now.ID['demo_found_wallet'],
    $meta: { installMethod: 'demo' },
    table: 'x_2334487_lost_and_found_item',
    data: {
        number: 'FOUND0001003',
        item_title: 'Brown Leather Wallet',
        category: 'wallet',
        colour: 'Brown',
        description: 'Brown leather wallet containing cards, found on the Sports Ground.',
        found_location: locSportsGround,
        found_date: '2026-11-12 17:30:00',
        storage_location: 'Lost and Found Office - Drawer C1',
        state: 'stored',
    },
})

// ══════════════════════════════════════════════════════
// UNMATCHED LOST ITEMS (3 with no counterpart)
// ══════════════════════════════════════════════════════

Record({
    $id: Now.ID['demo_lost_phone'],
    $meta: { installMethod: 'demo' },
    table: 'x_2334487_lost_and_lost_item',
    data: {
        number: 'LOST0001004',
        item_title: 'Samsung Galaxy Phone',
        category: 'phone',
        brand: 'Samsung',
        colour: 'Blue',
        description: 'Samsung Galaxy phone in a blue case. Cracked screen protector.',
        last_seen_location: locBlockA,
        last_seen_date: '2026-11-11 09:15:00',
        state: 'open',
    },
})

Record({
    $id: Now.ID['demo_lost_keys'],
    $meta: { installMethod: 'demo' },
    table: 'x_2334487_lost_and_lost_item',
    data: {
        number: 'LOST0001005',
        item_title: 'Hostel Room Keys',
        category: 'keys',
        description: 'Set of hostel room keys with a red keychain. Two keys on the ring.',
        last_seen_location: locHostel,
        last_seen_date: '2026-11-10 22:00:00',
        state: 'open',
    },
})

Record({
    $id: Now.ID['demo_lost_bag'],
    $meta: { installMethod: 'demo' },
    table: 'x_2334487_lost_and_lost_item',
    data: {
        number: 'LOST0001006',
        item_title: 'Grey Backpack',
        category: 'bag',
        colour: 'Grey',
        description: 'Grey backpack with a broken zipper on the front pocket. Contains textbooks.',
        last_seen_location: locAuditorium,
        last_seen_date: '2026-11-09 15:30:00',
        state: 'open',
    },
})

// ══════════════════════════════════════════════════════
// UNMATCHED FOUND ITEMS (3 with no counterpart)
// ══════════════════════════════════════════════════════

Record({
    $id: Now.ID['demo_found_book'],
    $meta: { installMethod: 'demo' },
    table: 'x_2334487_lost_and_found_item',
    data: {
        number: 'FOUND0001004',
        item_title: 'Engineering Mathematics Textbook',
        category: 'book',
        description: 'Engineering Mathematics textbook by B.S. Grewal. Name written in pencil inside.',
        found_location: locComputerLab,
        found_date: '2026-11-10 16:00:00',
        storage_location: 'Lost and Found Office - Shelf D1',
        state: 'stored',
    },
})

Record({
    $id: Now.ID['demo_found_accessory'],
    $meta: { installMethod: 'demo' },
    table: 'x_2334487_lost_and_found_item',
    data: {
        number: 'FOUND0001005',
        item_title: 'Wireless Earbuds',
        category: 'accessory',
        brand: 'boAt',
        colour: 'White',
        description: 'White boAt wireless earbuds in charging case. Found in the parking lot.',
        found_location: locParking,
        found_date: '2026-11-11 08:00:00',
        storage_location: 'Lost and Found Office - Shelf A3',
        state: 'stored',
    },
})

Record({
    $id: Now.ID['demo_found_keys'],
    $meta: { installMethod: 'demo' },
    table: 'x_2334487_lost_and_found_item',
    data: {
        number: 'FOUND0001006',
        item_title: 'Bike Key',
        category: 'keys',
        description: 'Single bike key with Honda logo. Found near the main gate.',
        found_location: locMainGate,
        found_date: '2026-11-12 07:30:00',
        storage_location: 'Lost and Found Office - Key Box',
        state: 'stored',
    },
})

// ══════════════════════════════════════════════════════
// EXPANDED RAMACHANDRA COLLEGE DEMO DATASET (40 MORE ITEMS = 52 TOTAL)
// ══════════════════════════════════════════════════════

// --- Claim-paired & realistic high/medium match pairs (10 Lost + 10 Found) ---

const demoLost2001 = Record({
    $id: Now.ID['demo_lost_2001'],
    $meta: { installMethod: 'demo' },
    table: 'x_2334487_lost_and_lost_item',
    data: {
        number: 'LOST0002001',
        item_title: 'Casio Scientific Calculator fx-991EX',
        category: 'accessory',
        brand: 'Casio',
        colour: 'Black',
        description: 'Casio ClassWiz fx-991EX engineering calculator with CSE roll number scratched lightly on back cover.',
        last_seen_location: locBlockA,
        last_seen_date: '2026-11-28 11:30:00',
        state: 'open',
    },
})

const demoFound2001 = Record({
    $id: Now.ID['demo_found_2001'],
    $meta: { installMethod: 'demo' },
    table: 'x_2334487_lost_and_found_item',
    data: {
        number: 'FOUND0002001',
        item_title: 'Casio ClassWiz Calculator',
        category: 'accessory',
        brand: 'Casio',
        colour: 'Black',
        description: 'Black Casio fx-991EX scientific calculator left on bench in Block A Room 204 after exam.',
        found_location: locBlockA,
        found_date: '2026-11-28 13:15:00',
        storage_location: 'Admin Desk - Drawer A2',
        state: 'stored',
    },
})

const demoLost2002 = Record({
    $id: Now.ID['demo_lost_2002'],
    $meta: { installMethod: 'demo' },
    table: 'x_2334487_lost_and_lost_item',
    data: {
        number: 'LOST0002002',
        item_title: 'Dell 65W Laptop Charger',
        category: 'laptop',
        brand: 'Dell',
        colour: 'Black',
        description: 'Dell 65W round-pin laptop power adapter with white tape wrapped near plug.',
        last_seen_location: locComputerLab,
        last_seen_date: '2026-11-26 16:45:00',
        state: 'open',
    },
})

const demoFound2002 = Record({
    $id: Now.ID['demo_found_2002'],
    $meta: { installMethod: 'demo' },
    table: 'x_2334487_lost_and_found_item',
    data: {
        number: 'FOUND0002002',
        item_title: 'Dell Laptop Power Adapter',
        category: 'laptop',
        brand: 'Dell',
        colour: 'Black',
        description: 'Black Dell 65W charger with white insulating tape near DC jack, found under Lab 3 terminal.',
        found_location: locComputerLab,
        found_date: '2026-11-26 17:30:00',
        storage_location: 'Block C Lab Desk - Shelf C1',
        state: 'stored',
    },
})

const demoLost2003 = Record({
    $id: Now.ID['demo_lost_2003'],
    $meta: { installMethod: 'demo' },
    table: 'x_2334487_lost_and_lost_item',
    data: {
        number: 'LOST0002003',
        item_title: 'OnePlus Nord Smartphone',
        category: 'phone',
        brand: 'OnePlus',
        colour: 'Blue',
        description: 'OnePlus Nord CE in matte blue silicone case, lockscreen shows cricket stadium wallpaper.',
        last_seen_location: locCafeteria,
        last_seen_date: '2026-11-25 13:20:00',
        state: 'open',
    },
})

const demoFound2003 = Record({
    $id: Now.ID['demo_found_2003'],
    $meta: { installMethod: 'demo' },
    table: 'x_2334487_lost_and_found_item',
    data: {
        number: 'FOUND0002003',
        item_title: 'OnePlus Mobile Phone',
        category: 'phone',
        brand: 'OnePlus',
        colour: 'Blue',
        description: 'Blue OnePlus phone in silicone back cover turned in at Student Centre Cafeteria counter.',
        found_location: locCafeteria,
        found_date: '2026-11-25 13:45:00',
        storage_location: 'Security Room - Safe Locker 2',
        state: 'stored',
    },
})

Record({
    $id: Now.ID['demo_lost_2004'],
    $meta: { installMethod: 'demo' },
    table: 'x_2334487_lost_and_lost_item',
    data: {
        number: 'LOST0002004',
        item_title: 'ECE Lab Record & Observation Book',
        category: 'book',
        colour: 'Blue',
        description: 'Blue spiral-bound Digital Electronics observation notebook with name Priya K written on cover.',
        last_seen_location: locWorkshop,
        last_seen_date: '2026-12-01 15:10:00',
        state: 'open',
    },
})

const demoFound2004 = Record({
    $id: Now.ID['demo_found_2004'],
    $meta: { installMethod: 'demo' },
    table: 'x_2334487_lost_and_found_item',
    data: {
        number: 'FOUND0002004',
        item_title: 'Digital Electronics Notebook',
        category: 'book',
        colour: 'Blue',
        description: 'Blue spiral Digital Electronics record book left near Workshop oscilloscope bench.',
        found_location: locWorkshop,
        found_date: '2026-12-01 16:00:00',
        storage_location: 'Lost and Found Office - Shelf D2',
        state: 'stored',
    },
})

Record({
    $id: Now.ID['demo_lost_2005'],
    $meta: { installMethod: 'demo' },
    table: 'x_2334487_lost_and_lost_item',
    data: {
        number: 'LOST0002005',
        item_title: 'Wildcraft Black Rucksack',
        category: 'bag',
        brand: 'Wildcraft',
        colour: 'Black',
        description: 'Wildcraft black backpack with neon green zipper pulls and water bottle side pouch.',
        last_seen_location: locAuditorium,
        last_seen_date: '2026-12-02 17:00:00',
        state: 'open',
    },
})

Record({
    $id: Now.ID['demo_found_2005'],
    $meta: { installMethod: 'demo' },
    table: 'x_2334487_lost_and_found_item',
    data: {
        number: 'FOUND0002005',
        item_title: 'Wildcraft Backpack',
        category: 'bag',
        brand: 'Wildcraft',
        colour: 'Black',
        description: 'Black Wildcraft bag with green zipper tabs found near Auditorium Row F.',
        found_location: locAuditorium,
        found_date: '2026-12-02 18:10:00',
        storage_location: 'Lost and Found Office - Rack R1',
        state: 'stored',
    },
})

Record({
    $id: Now.ID['demo_lost_2006'],
    $meta: { installMethod: 'demo' },
    table: 'x_2334487_lost_and_lost_item',
    data: {
        number: 'LOST0002006',
        item_title: 'Royal Enfield Bike Keychain',
        category: 'keys',
        brand: 'Royal Enfield',
        colour: 'Silver',
        description: 'Silver key with brown leather Royal Enfield key fob dropped near Two-Wheeler Parking.',
        last_seen_location: locParking,
        last_seen_date: '2026-12-03 09:05:00',
        state: 'open',
    },
})

Record({
    $id: Now.ID['demo_found_2006'],
    $meta: { installMethod: 'demo' },
    table: 'x_2334487_lost_and_found_item',
    data: {
        number: 'FOUND0002006',
        item_title: 'Motorcycle Key with Leather Fob',
        category: 'keys',
        brand: 'Royal Enfield',
        colour: 'Silver',
        description: 'Royal Enfield silver bike key on brown leather tag picked up near Parking Gate 2.',
        found_location: locParking,
        found_date: '2026-12-03 09:40:00',
        storage_location: 'Main Gate Security - Key Hook 4',
        state: 'stored',
    },
})

Record({
    $id: Now.ID['demo_lost_2007'],
    $meta: { installMethod: 'demo' },
    table: 'x_2334487_lost_and_lost_item',
    data: {
        number: 'LOST0002007',
        item_title: 'Fastrack Analog Wristwatch',
        category: 'accessory',
        brand: 'Fastrack',
        colour: 'Silver',
        description: 'Silver stainless steel Fastrack watch with black dial lost during basketball practice.',
        last_seen_location: locSportsGround,
        last_seen_date: '2026-12-04 17:45:00',
        state: 'open',
    },
})

Record({
    $id: Now.ID['demo_found_2007'],
    $meta: { installMethod: 'demo' },
    table: 'x_2334487_lost_and_found_item',
    data: {
        number: 'FOUND0002007',
        item_title: 'Fastrack Metal Watch',
        category: 'accessory',
        brand: 'Fastrack',
        colour: 'Silver',
        description: 'Silver Fastrack analog watch found beside Sports Complex basketball court bench.',
        found_location: locSportsGround,
        found_date: '2026-12-04 18:20:00',
        storage_location: 'Security Room - Locker 5',
        state: 'stored',
    },
})

Record({
    $id: Now.ID['demo_lost_2008'],
    $meta: { installMethod: 'demo' },
    table: 'x_2334487_lost_and_lost_item',
    data: {
        number: 'LOST0002008',
        item_title: 'RCE Student Bus Pass & ID Card',
        category: 'id_card',
        colour: 'White',
        description: 'Ramachandra College white ID card and Route 7 bus pass in transparent sleeve.',
        last_seen_location: locMainGate,
        last_seen_date: '2026-12-05 08:50:00',
        state: 'open',
    },
})

Record({
    $id: Now.ID['demo_found_2008'],
    $meta: { installMethod: 'demo' },
    table: 'x_2334487_lost_and_found_item',
    data: {
        number: 'FOUND0002008',
        item_title: 'College ID Card and Bus Pass',
        category: 'id_card',
        colour: 'White',
        description: 'White RCE student ID card with Route 7 bus pass handed to Main Gate guard.',
        found_location: locMainGate,
        found_date: '2026-12-05 09:10:00',
        storage_location: 'Main Gate Desk - ID Tray',
        state: 'stored',
    },
})

Record({
    $id: Now.ID['demo_lost_2009'],
    $meta: { installMethod: 'demo' },
    table: 'x_2334487_lost_and_lost_item',
    data: {
        number: 'LOST0002009',
        item_title: 'Tan Tommy Hilfiger Card Wallet',
        category: 'wallet',
        brand: 'Tommy Hilfiger',
        colour: 'Tan',
        description: 'Tan leather bi-fold wallet containing college library card and metro pass.',
        last_seen_location: locBlockBCanteen,
        last_seen_date: '2026-11-30 13:00:00',
        state: 'open',
    },
})

Record({
    $id: Now.ID['demo_found_2009'],
    $meta: { installMethod: 'demo' },
    table: 'x_2334487_lost_and_found_item',
    data: {
        number: 'FOUND0002009',
        item_title: 'Tommy Hilfiger Leather Wallet',
        category: 'wallet',
        brand: 'Tommy Hilfiger',
        colour: 'Tan',
        description: 'Tan leather wallet found on Block B Canteen table 4 with library card inside.',
        found_location: locBlockBCanteen,
        found_date: '2026-11-30 13:25:00',
        storage_location: 'Admin Desk - Drawer B1',
        state: 'stored',
    },
})

Record({
    $id: Now.ID['demo_lost_2010'],
    $meta: { installMethod: 'demo' },
    table: 'x_2334487_lost_and_lost_item',
    data: {
        number: 'LOST0002010',
        item_title: 'Milton Thermosteel Water Flask',
        category: 'other',
        brand: 'Milton',
        colour: 'Silver',
        description: '750ml silver Milton insulated bottle with dent near bottom rim.',
        last_seen_location: locLibrary,
        last_seen_date: '2026-12-01 11:00:00',
        state: 'open',
    },
})

Record({
    $id: Now.ID['demo_found_2010'],
    $meta: { installMethod: 'demo' },
    table: 'x_2334487_lost_and_found_item',
    data: {
        number: 'FOUND0002010',
        item_title: 'Milton Steel Water Bottle',
        category: 'other',
        brand: 'Milton',
        colour: 'Silver',
        description: 'Silver 750ml Milton thermosteel flask left near Central Library reference desk.',
        found_location: locLibrary,
        found_date: '2026-12-01 12:15:00',
        storage_location: 'Library Desk - Shelf L1',
        state: 'stored',
    },
})

// --- Additional standalone Lost items across varied dates & locations (8 Lost items) ---

Record({
    $id: Now.ID['demo_lost_2011'],
    $meta: { installMethod: 'demo' },
    table: 'x_2334487_lost_and_lost_item',
    data: {
        number: 'LOST0002011',
        item_title: 'Apple Pencil Gen 2',
        category: 'accessory',
        brand: 'Apple',
        colour: 'White',
        description: 'White Apple Pencil lost near Block A Seminar Hall.',
        last_seen_location: locBlockA,
        last_seen_date: '2026-11-18 14:20:00',
        state: 'open',
    },
})

Record({
    $id: Now.ID['demo_lost_2012'],
    $meta: { installMethod: 'demo' },
    table: 'x_2334487_lost_and_lost_item',
    data: {
        number: 'LOST0002012',
        item_title: 'Titan Gold-Rim Spectacles',
        category: 'accessory',
        brand: 'Titan',
        colour: 'Gold',
        description: 'Prescription glasses in black hard case left in Admin Block waiting lounge.',
        last_seen_location: locAdminBlock,
        last_seen_date: '2026-11-20 11:45:00',
        state: 'open',
    },
})

Record({
    $id: Now.ID['demo_lost_2013'],
    $meta: { installMethod: 'demo' },
    table: 'x_2334487_lost_and_lost_item',
    data: {
        number: 'LOST0002013',
        item_title: 'SanDisk 64GB USB Flash Drive',
        category: 'accessory',
        brand: 'SanDisk',
        colour: 'Red',
        description: 'Red and black SanDisk Cruzer pendrive containing Mini Project presentation.',
        last_seen_location: locComputerLab,
        last_seen_date: '2026-11-22 15:50:00',
        state: 'open',
    },
})

Record({
    $id: Now.ID['demo_lost_2014'],
    $meta: { installMethod: 'demo' },
    table: 'x_2334487_lost_and_lost_item',
    data: {
        number: 'LOST0002014',
        item_title: 'Data Structures by Horowitz Textbook',
        category: 'book',
        colour: 'Orange',
        description: 'Fundamentals of Data Structures textbook with sticky notes inside chapters 4 and 5.',
        last_seen_location: locLibrary,
        last_seen_date: '2026-11-15 16:30:00',
        state: 'open',
    },
})

Record({
    $id: Now.ID['demo_lost_2015'],
    $meta: { installMethod: 'demo' },
    table: 'x_2334487_lost_and_lost_item',
    data: {
        number: 'LOST0002015',
        item_title: 'Mi 10000mAh Power Bank',
        category: 'accessory',
        brand: 'Xiaomi',
        colour: 'Black',
        description: 'Black Xiaomi metal power bank with short USB-C cable attached.',
        last_seen_location: locHostel,
        last_seen_date: '2026-11-24 21:00:00',
        state: 'open',
    },
})

Record({
    $id: Now.ID['demo_lost_2016'],
    $meta: { installMethod: 'demo' },
    table: 'x_2334487_lost_and_lost_item',
    data: {
        number: 'LOST0002016',
        item_title: 'Blue Denim Umbrella',
        category: 'other',
        colour: 'Blue',
        description: 'Foldable blue umbrella left near Cafeteria entrance stand.',
        last_seen_location: locCafeteria,
        last_seen_date: '2026-11-19 14:00:00',
        state: 'open',
    },
})

Record({
    $id: Now.ID['demo_lost_2017'],
    $meta: { installMethod: 'demo' },
    table: 'x_2334487_lost_and_lost_item',
    data: {
        number: 'LOST0002017',
        item_title: 'Lenovo ThinkPad Wireless Mouse',
        category: 'laptop',
        brand: 'Lenovo',
        colour: 'Black',
        description: 'Matte black Lenovo Bluetooth mouse dropped near Block A corridor.',
        last_seen_location: locBlockA,
        last_seen_date: '2026-11-29 10:15:00',
        state: 'open',
    },
})

Record({
    $id: Now.ID['demo_lost_2018'],
    $meta: { installMethod: 'demo' },
    table: 'x_2334487_lost_and_lost_item',
    data: {
        number: 'LOST0002018',
        item_title: 'White Mechanical Lab Coat',
        category: 'other',
        colour: 'White',
        description: 'Size M white cotton workshop apron with MECH badge pinned to pocket.',
        last_seen_location: locWorkshop,
        last_seen_date: '2026-12-01 12:30:00',
        state: 'open',
    },
})

// --- Ageing (>30 days) & varied standalone Found items (12 Found items = 28 total Found) ---

Record({
    $id: Now.ID['demo_found_2011'],
    $meta: { installMethod: 'demo' },
    table: 'x_2334487_lost_and_found_item',
    data: {
        number: 'FOUND0002011',
        item_title: 'Vintage Casio Digital Watch',
        category: 'accessory',
        brand: 'Casio',
        colour: 'Black',
        description: 'Black resin Casio F-91W digital watch stored since October.',
        found_location: locSportsGround,
        found_date: '2026-10-15 17:00:00',
        storage_location: 'Lost and Found Office - Shelf A4',
        state: 'stored',
    },
})

Record({
    $id: Now.ID['demo_found_2012'],
    $meta: { installMethod: 'demo' },
    table: 'x_2334487_lost_and_found_item',
    data: {
        number: 'FOUND0002012',
        item_title: 'Staedtler Engineering Drawing Tube',
        category: 'other',
        brand: 'Staedtler',
        colour: 'Black',
        description: 'Black telescopic drafting tube with mini-drafter clips found in Workshop.',
        found_location: locWorkshop,
        found_date: '2026-10-18 15:40:00',
        storage_location: 'Lost and Found Office - Rack R3',
        state: 'stored',
    },
})

Record({
    $id: Now.ID['demo_found_2013'],
    $meta: { installMethod: 'demo' },
    table: 'x_2334487_lost_and_found_item',
    data: {
        number: 'FOUND0002013',
        item_title: 'Puma Navy Gym Duffel Bag',
        category: 'bag',
        brand: 'Puma',
        colour: 'Navy',
        description: 'Navy Puma sports duffel with spare jersey left near Hostel Common Room.',
        found_location: locHostel,
        found_date: '2026-10-21 19:20:00',
        storage_location: 'Hostel Warden Desk - Cupboard 2',
        state: 'stored',
    },
})

Record({
    $id: Now.ID['demo_found_2014'],
    $meta: { installMethod: 'demo' },
    table: 'x_2334487_lost_and_found_item',
    data: {
        number: 'FOUND0002014',
        item_title: 'Ray-Ban Aviator Sunglasses',
        category: 'accessory',
        brand: 'Ray-Ban',
        colour: 'Gold',
        description: 'Gold-frame sunglasses in brown leather case found at Parking Lot.',
        found_location: locParking,
        found_date: '2026-10-24 12:10:00',
        storage_location: 'Admin Desk - Drawer B3',
        state: 'stored',
    },
})

Record({
    $id: Now.ID['demo_found_2015'],
    $meta: { installMethod: 'demo' },
    table: 'x_2334487_lost_and_found_item',
    data: {
        number: 'FOUND0002015',
        item_title: 'Thermodynamics Textbook by Cengel',
        category: 'book',
        colour: 'Blue',
        description: 'Hardcover Thermodynamics book left in Central Library Study Carrel 12.',
        found_location: locLibrary,
        found_date: '2026-10-27 16:45:00',
        storage_location: 'Library Desk - Shelf L3',
        state: 'stored',
    },
})

Record({
    $id: Now.ID['demo_found_2016'],
    $meta: { installMethod: 'demo' },
    table: 'x_2334487_lost_and_found_item',
    data: {
        number: 'FOUND0002016',
        item_title: 'JBL Wired Headphones',
        category: 'accessory',
        brand: 'JBL',
        colour: 'Red',
        description: 'Red over-ear JBL headphones found under Auditorium balcony seat.',
        found_location: locAuditorium,
        found_date: '2026-10-30 18:00:00',
        storage_location: 'Lost and Found Office - Shelf A2',
        state: 'stored',
    },
})

Record({
    $id: Now.ID['demo_found_2017'],
    $meta: { installMethod: 'demo' },
    table: 'x_2334487_lost_and_found_item',
    data: {
        number: 'FOUND0002017',
        item_title: 'Black Faux-Leather Zip Pouch',
        category: 'wallet',
        colour: 'Black',
        description: 'Small black zip coin pouch containing spare ear tips and metro token.',
        found_location: locBlockBCanteen,
        found_date: '2026-11-02 13:10:00',
        storage_location: 'Admin Desk - Drawer C2',
        state: 'stored',
    },
})

Record({
    $id: Now.ID['demo_found_2018'],
    $meta: { installMethod: 'demo' },
    table: 'x_2334487_lost_and_found_item',
    data: {
        number: 'FOUND0002018',
        item_title: 'Suzuki Access Scooter Key',
        category: 'keys',
        brand: 'Suzuki',
        colour: 'Black',
        description: 'Black Suzuki scooter key with blue silicone grip found near Main Gate.',
        found_location: locMainGate,
        found_date: '2026-11-04 09:00:00',
        storage_location: 'Main Gate Desk - Key Box',
        state: 'stored',
    },
})

Record({
    $id: Now.ID['demo_found_2019'],
    $meta: { installMethod: 'demo' },
    table: 'x_2334487_lost_and_found_item',
    data: {
        number: 'FOUND0002019',
        item_title: 'Logitech Wireless Presenter Clicker',
        category: 'accessory',
        brand: 'Logitech',
        colour: 'Black',
        description: 'Logitech R400 presentation clicker found in Admin Block Conference Room.',
        found_location: locAdminBlock,
        found_date: '2026-11-27 17:15:00',
        storage_location: 'Admin Desk - Drawer A1',
        state: 'stored',
    },
})

Record({
    $id: Now.ID['demo_found_2020'],
    $meta: { installMethod: 'demo' },
    table: 'x_2334487_lost_and_found_item',
    data: {
        number: 'FOUND0002020',
        item_title: 'HP Type-C USB Hub',
        category: 'laptop',
        brand: 'HP',
        colour: 'Silver',
        description: 'Silver 4-port HP USB-C multiport adapter left in Computer Lab 2.',
        found_location: locComputerLab,
        found_date: '2026-12-03 16:50:00',
        storage_location: 'Block C Lab Desk - Shelf C2',
        state: 'stored',
    },
})

Record({
    $id: Now.ID['demo_found_2021'],
    $meta: { installMethod: 'demo' },
    table: 'x_2334487_lost_and_found_item',
    data: {
        number: 'FOUND0002021',
        item_title: 'Campus Visitor Pass Lanyard',
        category: 'id_card',
        colour: 'Green',
        description: 'Green RCE Guest Pass badge returned at Admin reception.',
        found_location: locAdminBlock,
        found_date: '2026-12-04 14:30:00',
        storage_location: 'Admin Desk - ID Tray',
        state: 'stored',
    },
})

Record({
    $id: Now.ID['demo_found_2022'],
    $meta: { installMethod: 'demo' },
    table: 'x_2334487_lost_and_found_item',
    data: {
        number: 'FOUND0002022',
        item_title: 'Cello Stainless Lunch Box',
        category: 'other',
        brand: 'Cello',
        colour: 'Blue',
        description: 'Blue insulated Cello tiffin bag forgotten in Student Centre Cafeteria.',
        found_location: locCafeteria,
        found_date: '2026-12-05 14:15:00',
        storage_location: 'Lost and Found Office - Shelf E1',
        state: 'stored',
    },
})

// ══════════════════════════════════════════════════════
// SAMPLE CLAIMS (3) AND CUSTODY LOGS (4)
// (Auto-scoring BR generates match rows on item insert; walk-in claims use desk_override)
// ══════════════════════════════════════════════════════

Record({
    $id: Now.ID['demo_claim_2001'],
    $meta: { installMethod: 'demo' },
    table: 'x_2334487_lost_and_claim',
    data: {
        number: 'CLM0002001',
        lost_item: demoLost2001,
        found_item: demoFound2001,
        proof_of_ownership: 'CSE roll number 23ME1A0512 scratched lightly inside back battery cover.',
        verification_state: 'submitted',
        desk_override: true,
        override_reason: 'Demo seeded claim awaiting desk verification.',
    },
})

Record({
    $id: Now.ID['demo_claim_2002'],
    $meta: { installMethod: 'demo' },
    table: 'x_2334487_lost_and_claim',
    data: {
        number: 'CLM0002002',
        lost_item: demoLost2002,
        found_item: demoFound2002,
        proof_of_ownership: 'Service tag matches Dell Inspiron 15; white medical tape wrapped near DC connector.',
        verification_state: 'submitted',
        desk_override: true,
        override_reason: 'Demo seeded claim ready for approval walkthrough.',
    },
})

Record({
    $id: Now.ID['demo_claim_2003'],
    $meta: { installMethod: 'demo' },
    table: 'x_2334487_lost_and_claim',
    data: {
        number: 'CLM0002003',
        lost_item: demoLost2003,
        found_item: demoFound2003,
        proof_of_ownership: 'Unlocked phone in front of desk officer using PIN and verified IMEI.',
        verification_state: 'submitted',
        desk_override: true,
        override_reason: 'Demo seeded claim for handover completion walkthrough.',
    },
})

Record({
    $id: Now.ID['demo_custody_2001'],
    $meta: { installMethod: 'demo' },
    table: 'x_2334487_lost_and_custody_log',
    data: {
        found_item: demoFound2001,
        event: 'stored',
        timestamp: '2026-11-28 13:30:00',
        notes: 'Logged into Admin Desk Drawer A2 with tag #2001.',
    },
})

Record({
    $id: Now.ID['demo_custody_2002'],
    $meta: { installMethod: 'demo' },
    table: 'x_2334487_lost_and_custody_log',
    data: {
        found_item: demoFound2002,
        event: 'stored',
        timestamp: '2026-11-26 17:45:00',
        notes: 'Placed in Block C Lab Desk Shelf C1.',
    },
})

Record({
    $id: Now.ID['demo_custody_2003'],
    $meta: { installMethod: 'demo' },
    table: 'x_2334487_lost_and_custody_log',
    data: {
        found_item: demoFound2003,
        event: 'stored',
        timestamp: '2026-11-25 14:00:00',
        notes: 'Secured in Security Room Safe Locker 2 pending owner verification.',
    },
})

Record({
    $id: Now.ID['demo_custody_2004'],
    $meta: { installMethod: 'demo' },
    table: 'x_2334487_lost_and_custody_log',
    data: {
        found_item: demoFound2004,
        event: 'stored',
        timestamp: '2026-12-01 16:15:00',
        notes: 'Catalogued in Lost and Found Office Shelf D2.',
    },
})

