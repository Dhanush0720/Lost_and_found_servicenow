import '@servicenow/sdk/global'
import { Test } from '@servicenow/sdk/core'

// 40 records in one ATF run: 20 lost reports and 20 found items, written in different words, across all
// nine categories. ATF rolls every record back when the test ends.
// Asserts the matching business rules give each lost report a suggestion for its own found item, and that
// this suggestion is the top-scoring one for that report.
export const testBulkMatching = Test(
    {
        $id: Now.ID['atf_bulk_matching'],
        name: 'Lost & Found: matching accuracy on 40 records',
        description:
            'Inserts 20 lost reports and 20 found items (40 records) that describe the same objects in different words. Passes when every lost report gets a suggestion for its own found item and that suggestion has the highest score for the report.',
        active: true,
        failOnServerError: true,
    },
    (atf) => {
        atf.server.runServerSideScript({
            $id: Now.ID['atf_bulk_matching_script'],
            script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var TAG = ' (ATF bulk)';
    // [category, brand, colour, lost title, lost description, found title, found description]
    var pairs = [
        ['phone', 'Apple', 'Silver', 'iPhone 14', 'silver iphone 14 with a blue silicone case and cracked screen protector', 'Apple phone', 'silver apple iphone in blue case, screen protector cracked'],
        ['phone', 'OnePlus', 'Green', 'OnePlus Nord', 'green oneplus nord phone with a sticker of a tiger on the back', 'Green android phone', 'oneplus mobile, green, tiger sticker on back'],
        ['laptop', 'Dell', 'Black', 'Dell Inspiron laptop', 'black dell inspiron 15 laptop with a coding stickers lid and charger', 'Black Dell notebook', 'dell inspiron notebook black, lid covered in coding stickers'],
        ['laptop', 'HP', 'Grey', 'HP Pavilion laptop', 'grey hp pavilion with a broken hinge on the right side', 'Grey HP laptop', 'hp pavilion grey laptop, right hinge broken'],
        ['wallet', 'Woodland', 'Brown', 'Brown leather wallet', 'brown woodland leather wallet with metro card and two photos', 'Leather purse', 'woodland brown leather wallet holding a metro card and photos'],
        ['wallet', 'Tommy Hilfiger', 'Navy', 'Navy blue wallet', 'navy tommy hilfiger wallet with college id and some cash', 'Blue Tommy wallet', 'tommy hilfiger navy wallet, college id card inside'],
        ['id_card', 'College', 'White', 'College ID card', 'white college id card, computer science, roll number ending 117', 'Student ID card', 'college identity card, computer science dept, roll no ends 117'],
        ['id_card', 'Library', 'Yellow', 'Library card', 'yellow library membership card with a torn corner', 'Yellow library pass', 'library membership card yellow, corner torn'],
        ['book', 'Pearson', 'Red', 'Data Structures textbook', 'red pearson data structures book with my name on the first page', 'Red textbook', 'pearson data structures text book, red cover, name written inside'],
        ['book', 'Classmate', 'Blue', 'Classmate notebook', 'blue classmate notebook with physics notes and a doodle on the cover', 'Blue notebook', 'classmate blue notebook, physics notes, doodle on cover'],
        ['accessory', 'Boat', 'Black', 'Boat earphones', 'black boat airdopes earbuds in a round charging case', 'Wireless earbuds', 'boat black earbuds with round charging case'],
        ['accessory', 'Fastrack', 'Gold', 'Fastrack watch', 'gold fastrack analog watch with a leather strap', 'Gold wrist watch', 'fastrack golden watch, brown leather strap'],
        ['keys', 'Godrej', 'Silver', 'Hostel room keys', 'two silver godrej keys on a red keychain with a bottle opener', 'Keys on red keychain', 'godrej keys, silver, red key ring with bottle opener'],
        ['keys', 'Honda', 'Black', 'Scooter key', 'black honda activa scooter key with a smiley tag', 'Honda key', 'honda activa key black with smiley face tag'],
        ['bag', 'Wildcraft', 'Orange', 'Wildcraft backpack', 'orange wildcraft backpack with a laptop sleeve and water bottle pocket', 'Orange rucksack', 'wildcraft rucksack orange, laptop sleeve, bottle pocket'],
        ['bag', 'Puma', 'Black', 'Puma gym bag', 'black puma duffel gym bag with shoes inside', 'Black duffel bag', 'puma duffle bag black containing sports shoes'],
        ['other', 'Milton', 'Blue', 'Milton water bottle', 'blue milton steel bottle with a dent near the cap and a cat sticker', 'Steel flask', 'navy blue milton flask, dented near cap, cat sticker'],
        ['other', 'Casio', 'Black', 'Casio calculator', 'black casio fx-991 scientific calculator with initials scratched on the back', 'Scientific calculator', 'casio fx 991 calculator black, initials scratched on back'],
        ['other', 'Decathlon', 'Green', 'Umbrella', 'green decathlon folding umbrella with a wooden handle', 'Green umbrella', 'decathlon umbrella green, folding, wooden handle'],
        ['other', 'Nivia', 'White', 'Football', 'white nivia football with a signature in black marker', 'White football', 'nivia football white with marker signature']
    ];

    var lastSeen = new GlideDateTime(); lastSeen.addSeconds(-6 * 3600);
    var foundOn = new GlideDateTime(); foundOn.addSeconds(-2 * 3600);
    var lostIds = [], foundIds = [], inserted = 0, i;

    for (i = 0; i < pairs.length; i++) {
        var l = new GlideRecord('x_2334487_lost_and_lost_item');
        l.initialize();
        l.setValue('item_title', pairs[i][3] + TAG);
        l.setValue('category', pairs[i][0]);
        l.setValue('brand', pairs[i][1]);
        l.setValue('colour', pairs[i][2]);
        l.setValue('description', pairs[i][4]);
        l.setValue('last_seen_date', lastSeen);
        var lid = l.insert();
        if (lid) { lostIds.push(String(lid)); inserted++; }
    }
    for (i = 0; i < pairs.length; i++) {
        var f = new GlideRecord('x_2334487_lost_and_found_item');
        f.initialize();
        f.setValue('item_title', pairs[i][5] + TAG);
        f.setValue('category', pairs[i][0]);
        f.setValue('brand', pairs[i][1]);
        f.setValue('colour', pairs[i][2]);
        f.setValue('description', pairs[i][6]);
        f.setValue('found_date', foundOn);
        f.setValue('state', 'stored');
        f.setValue('storage_location', 'ATF shelf');
        var fid = f.insert();
        if (fid) { foundIds.push(String(fid)); inserted++; }
    }

    var correct = 0, misses = [];
    for (i = 0; i < lostIds.length; i++) {
        var m = new GlideRecord('x_2334487_lost_and_match');
        m.addQuery('lost_item', lostIds[i]);
        m.addQuery('status', 'suggested');
        m.orderByDesc('confidence_score');
        m.setLimit(1);
        m.query();
        if (m.next() && String(m.getValue('found_item')) === foundIds[i]) correct++;
        else misses.push(pairs[i][3]);
    }

    stepResult.setOutputMessage('Inserted ' + inserted + ' records (20 lost, 20 found). Correct top match for ' + correct + ' of 20 lost reports.' + (misses.length ? ' Missed: ' + misses.join(', ') : ''));
    return inserted === 40 && correct === 20;
})(outputs, steps, params, stepResult, assertEqual);`,
        })
    }
)
