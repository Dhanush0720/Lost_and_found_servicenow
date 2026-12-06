api.controller = function($window, $sce) {
    var c = this;
    // Code 39: 5 bars + 4 spaces, 3 wide. Bars use the digit cycle 1..9,0; the wide space position selects the group.
    var BARS = ['10001', '01001', '11000', '00101', '10100', '01100', '00011', '10010', '01010', '00110'];
    var GROUPS = ['1234567890', 'ABCDEFGHIJ', 'KLMNOPQRST', 'UVWXYZ-. *'];
    var SPACE_POS = [1, 2, 3, 0]; // index of the wide space for each group (0-based)
    function pattern(ch) {
        for (var g = 0; g < GROUPS.length; g++) {
            var i = GROUPS[g].indexOf(ch);
            if (i === -1) continue;
            var bars = BARS[i], out = '';
            for (var k = 0; k < 5; k++) {
                out += bars.charAt(k) === '1' ? 'W' : 'n';
                if (k < 4) out += k === SPACE_POS[g] ? 'w' : 'n';
            }
            return out; // B s B s B s B s B, uppercase W = wide bar, w = wide space
        }
        return null;
    }
    c.code39Svg = function(text) {
        var narrow = 2, wide = 5, height = 70, x = 20, rects = '';
        var chars = ('*' + String(text || '').toUpperCase() + '*').split('');
        for (var i = 0; i < chars.length; i++) {
            var p = pattern(chars[i]);
            if (!p) continue;
            for (var j = 0; j < p.length; j++) {
                var w = (p.charAt(j) === 'W' || p.charAt(j) === 'w') ? wide : narrow;
                if (j % 2 === 0) rects += '<rect x="' + x + '" y="0" width="' + w + '" height="' + height + '"/>';
                x += w;
            }
            x += narrow; // inter-character gap
        }
        var width = x + 18;
        return $sce.trustAsHtml('<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Barcode ' + text + '" viewBox="0 0 ' + width +
            ' ' + height + '" width="' + width + '" height="' + height + '"><rect width="100%" height="100%" fill="#fff"/><g fill="#000">' + rects + '</g></svg>');
    };
    c.print = function() { $window.print(); };
    if (c.data.item) c.barcode = c.code39Svg(c.data.item.number);
};
