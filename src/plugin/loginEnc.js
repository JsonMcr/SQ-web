

export const enc = (function () {
    var biRadixBits = 16;
    var bf = biRadixBits;
    var biRadix = 1 << 16;
    var ab = biRadix >>> 1;
    var v = biRadix * biRadix;
    var aA = biRadix - 1;
    var encode = (function () {
        var _key = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
        var _utfEn = function (s) {
            s = s.replace(/\r\n/g, "\n");
            var k = "";
            for (var n = 0; n < s.length; n++) {
                var c = s.charCodeAt(n);
                if (c < 128) {
                    k += String.fromCharCode(c);
                } else if ((c > 127) && (c < 2048)) {
                    k += String.fromCharCode((c >> 6) | 192);
                    k += String.fromCharCode((c & 63) | 128);
                } else {
                    k += String.fromCharCode((c >> 12) | 224);
                    k += String.fromCharCode(((c >> 6) & 63) | 128);
                    k += String.fromCharCode((c & 63) | 128);
                }
            }
            return k;
        };
        return function (input) {
            if (input) {
                var output = "";
                var chr1, chr2, chr3, enc1, enc2, enc3, enc4;
                var i = 0;
                input = _utfEn(input);
                while (i < input.length) {
                    chr1 = input.charCodeAt(i++);
                    chr2 = input.charCodeAt(i++);
                    chr3 = input.charCodeAt(i++);
                    enc1 = chr1 >> 2;
                    enc2 = ((chr1 & 3) << 4) | (chr2 >> 4);
                    enc3 = ((chr2 & 15) << 2) | (chr3 >> 6);
                    enc4 = chr3 & 63;
                    if (isNaN(chr2)) {
                        enc3 = enc4 = 64;
                    } else if (isNaN(chr3)) {
                        enc4 = 64;
                    }
                    output = output + _key.charAt(enc1) + _key.charAt(enc2) + _key.charAt(enc3) + _key.charAt(enc4);
                }
                return output;
            } else {
                return "";
            }
            
        };
    }());
    var aW;
    var K;
    var ae, bigOne;
    var BigInts = function (flag) {
        if (typeof flag == "boolean" && flag == true) {
            this.digits = null;
        } else {
            this.digits = K.slice(0);
        }
        this.isNeg = false;
    };
    var L = function (value) {
        aW = value;
        K = new Array(aW);
        for (var iza = 0; iza < K.length; iza++) K[iza] = 0;
        ae = new BigInts();
        bigOne = new BigInts();
        bigOne.digits[0] = 1;
    };
    L(20);
    var biCopy = function (bi) {
        var result = new BigInts(true);
        result.digits = bi.digits.slice(0);
        result.isNeg = bi.isNeg;
        return result;
    };
    var aT = function (s) {
        var result = "";
        for (var i = s.length - 1; i > -1; --i) {
            result += s.charAt(i);
        }
        return result;
    };
    var l = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z'];
    var h = function (x, y) {
        var nb = bM(x);
        var tb = bM(y);
        var origYIsNeg = y.isNeg;
        var q, r;
        if (nb < tb) {
            if (x.isNeg) {
                q = biCopy(bigOne);
                q.isNeg = !y.isNeg;
                x.isNeg = false;
                y.isNeg = false;
                r = biSubtract(y, x);
                x.isNeg = true;
                y.isNeg = origYIsNeg;
            } else {
                q = new BigInts();
                r = biCopy(x);
            }
            return [q, r];
        }
        q = new BigInts();
        r = x;
        var t = Math.ceil(tb / bf) - 1;
        var lambda = 0;
        while (y.digits[t] < ab) {
            y = biShiftLeft(y, 1);
            ++lambda;
            ++tb;
            t = Math.ceil(tb / bf) - 1;
        }
        r = biShiftLeft(r, lambda);
        nb += lambda;
        var n = Math.ceil(nb / bf) - 1;
        var b = F(y, n - t);
        while (bQ(r, b) != -1) {
            ++q.digits[n - t];
            r = biSubtract(r, b);
        }
        for (var i = n; i > t; --i) {
            var ri = (i >= r.digits.length) ? 0 : r.digits[i];
            var ri1 = (i - 1 >= r.digits.length) ? 0 : r.digits[i - 1];
            var ri2 = (i - 2 >= r.digits.length) ? 0 : r.digits[i - 2];
            var yt = (t >= y.digits.length) ? 0 : y.digits[t];
            var yt1 = (t - 1 >= y.digits.length) ? 0 : y.digits[t - 1];
            if (ri == yt) {
                q.digits[i - t - 1] = aA;
            } else {
                q.digits[i - t - 1] = Math.floor((ri * biRadix + ri1) / yt);
            }
            
            var c1 = q.digits[i - t - 1] * ((yt * biRadix) + yt1);
            var c2 = (ri * v) + ((ri1 * biRadix) + ri2);
            while (c1 > c2) {
                --q.digits[i - t - 1];
                c1 = q.digits[i - t - 1] * ((yt * biRadix) | yt1);
                c2 = (ri * biRadix * biRadix) + ((ri1 * biRadix) + ri2);
            }
            
            b = F(y, i - t - 1);
            r = biSubtract(r, bB(b, q.digits[i - t - 1]));
            if (r.isNeg) {
                r = biAdd(r, b);
                --q.digits[i - t - 1];
            }
        }
        
        r = biShiftRight(r, lambda);
        q.isNeg = x.isNeg != origYIsNeg;
        if (x.isNeg) {
            if (origYIsNeg) {
                q = biAdd(q, bigOne);
            } else {
                q = biSubtract(q, bigOne);
            }
            y = biShiftRight(y, lambda);
            r = biSubtract(y, r);
        }
        if (r.digits[0] == 0 && bV(r) == 0) r.isNeg = false;
        return [q, r];
    };
    var bJ = function (x, radix) {
        var b = new BigInts();
        b.digits[0] = radix;
        var qr = h(x, b);
        var result = l[qr[1].digits[0]];
        while (bQ(qr[0], ae) == 1) {
            qr = h(qr[0], b);
            var digit = qr[1].digits[0];
            result += l[qr[1].digits[0]];
        }
        
        return (x.isNeg ? "-" : "") + aT(result);
    };
    var hexToChar = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'a', 'b', 'c', 'd', 'e', 'f'];
    var aK = function (n) {
        var mask = 0xf;
        var result = "";
        for (var i = 0; i < 4; ++i) {
            result += hexToChar[n & mask];
            n >>>= 4;
        }
        
        return aT(result);
    };
    var biToHex = function (x) {
        var result = "";
        for (var i = bV(x); i > -1; --i) {
            result += aK(x.digits[i]);
        }
        
        return result;
    };
    var bd = function (c) {
        var ZERO = 48;
        var NINE = ZERO + 9;
        var littleA = 97;
        var littleZ = littleA + 25;
        var bigA = 65;
        var bigZ = 65 + 25;
        var result;
        if (c >= ZERO && c <= NINE) {
            result = c - ZERO;
        } else if (c >= bigA && c <= bigZ) {
            result = 10 + c - bigA;
        } else if (c >= littleA && c <= littleZ) {
            result = 10 + c - littleA;
        } else {
            result = 0;
        }
        
        return result;
    };
    var hexToDigit = function (s) {
        var result = 0;
        var sl = Math.min(s.length, 4);
        for (var i = 0; i < sl; ++i) {
            result <<= 4;
            result |= bd(s.charCodeAt(i));
        }
        
        return result;
    };
    var biFromHex = function (s) {
        var result = new BigInts();
        var sl = s.length;
        for (var i = sl, j = 0; i > 0; i -= 4, ++j) {
            result.digits[j] = hexToDigit(s.substr(Math.max(i - 4, 0), Math.min(i, 4)));
        }
        
        return result;
    };
    var biAdd = function (x, y) {
        var result;
        if (x.isNeg != y.isNeg) {
            y.isNeg = !y.isNeg;
            result = biSubtract(x, y);
            y.isNeg = !y.isNeg;
        } else {
            result = new BigInts();
            var c = 0;
            var n;
            for (var i = 0; i < x.digits.length; ++i) {
                n = x.digits[i] + y.digits[i] + c;
                result.digits[i] = n % biRadix;
                c = Number(n >= biRadix);
            }
            result.isNeg = x.isNeg;
        }
        
        return result;
    };
    var biSubtract = function (x, y) {
        var result;
        if (x.isNeg != y.isNeg) {
            y.isNeg = !y.isNeg;
            result = biAdd(x, y);
            y.isNeg = !y.isNeg;
        } else {
            result = new BigInts();
            var n, c;
            c = 0;
            for (var i = 0; i < x.digits.length; ++i) {
                n = x.digits[i] - y.digits[i] + c;
                result.digits[i] = n % biRadix;
                if (result.digits[i] < 0) result.digits[i] += biRadix;
                c = 0 - Number(n < 0);
            }
            if (c == -1) {
                c = 0;
                for (var j = 0; j < x.digits.length; ++j) {
                    n = 0 - result.digits[j] + c;
                    result.digits[j] = n % biRadix;
                    if (result.digits[j] < 0) result.digits[j] += biRadix;
                    c = 0 - Number(n < 0);
                }
                result.isNeg = !x.isNeg;
            } else {
                result.isNeg = x.isNeg;
            }
        }
        
        return result;
    };
    var bV = function (x) {
        var result = x.digits.length - 1;
        while (result > 0 && x.digits[result] == 0) --result;
        return result;
    };
    var bM = function (x) {
        var n = bV(x);
        var d = x.digits[n];
        var m = (n + 1) * bf;
        var result;
        for (result = m; result > m - bf; --result) {
            if ((d & 0x8000) != 0) break;
            d <<= 1;
        }
        return result;
    };
    var biMultiply = function (x, y) {
        var result = new BigInts();
        var c;
        var n = bV(x);
        var t = bV(y);
        var u, uv, k;
        for (var i = 0; i <= t; ++i) {
            c = 0;
            k = i;
            for (var j = 0; j <= n; ++j, ++k) {
                uv = result.digits[k] + x.digits[j] * y.digits[i] + c;
                result.digits[k] = uv & aA;
                c = uv >>> biRadixBits;
            }
            result.digits[i + n + 1] = c;
        }
        result.isNeg = x.isNeg != y.isNeg;
        return result;
    };
    var bB = function (x, y) {
        var n, c, uv;
        var result = new BigInts();
        n = bV(x);
        c = 0;
        for (var j = 0; j <= n; ++j) {
            uv = result.digits[j] + x.digits[j] * y + c;
            result.digits[j] = uv & aA;
            c = uv >>> biRadixBits;
        }
        
        result.digits[1 + n] = c;
        return result;
    };
    var bp = function (src, aU, dest, bn, n) {
        var m = Math.min(aU + n, src.length);
        for (var i = aU, j = bn; i < m; ++i, ++j) {
            dest[j] = src[i];
        }
    };
    var O = [0x0000, 0x8000, 0xC000, 0xE000, 0xF000, 0xF800, 0xFC00, 0xFE00, 0xFF00, 0xFF80, 0xFFC0, 0xFFE0, 0xFFF0, 0xFFF8, 0xFFFC, 0xFFFE, 0xFFFF];
    var biShiftLeft = function (x, n) {
        var bx = Math.floor(n / bf);
        var result = new BigInts();
        bp(x.digits, 0, result.digits, bx, result.digits.length - bx);
        var bits = n % bf;
        var rightBits = bf - bits;
        for (var i = result.digits.length - 1, i1 = i - 1; i > 0; --i, --i1) {
            result.digits[i] = ((result.digits[i] << bits) & aA) | ((result.digits[i1] & O[bits]) >>> (rightBits));
        }
        result.digits[0] = ((result.digits[i] << bits) & aA);
        result.isNeg = x.isNeg;
        return result;
    };
    var aC = [0x0000, 0x0001, 0x0003, 0x0007, 0x000F, 0x001F, 0x003F, 0x007F, 0x00FF, 0x01FF, 0x03FF, 0x07FF, 0x0FFF, 0x1FFF, 0x3FFF, 0x7FFF, 0xFFFF];
    var biShiftRight = function (x, n) {
        var bx = Math.floor(n / bf);
        var result = new BigInts();
        bp(x.digits, bx, result.digits, 0, x.digits.length - bx);
        var bits = n % bf;
        var leftBits = bf - bits;
        for (var i = 0, i1 = i + 1; i < result.digits.length - 1; ++i, ++i1) {
            result.digits[i] = (result.digits[i] >>> bits) | ((result.digits[i1] & aC[bits]) << leftBits);
        }
        result.digits[result.digits.length - 1] >>>= bits;
        result.isNeg = x.isNeg;
        return result;
    };
    var F = function (x, n) {
        var result = new BigInts();
        bp(x.digits, 0, result.digits, n, result.digits.length - n);
        return result;
    };
    var H = function (x, n) {
        var result = new BigInts();
        bp(x.digits, n, result.digits, 0, result.digits.length - n);
        return result;
    };
    var J = function (x, n) {
        var result = new BigInts();
        bp(x.digits, 0, result.digits, 0, n);
        return result;
    };
    var bQ = function (x, y) {
        if (x.isNeg != y.isNeg) {
            return 1 - 2 * Number(x.isNeg);
        }
        for (var i = x.digits.length - 1; i >= 0; --i) {
            if (x.digits[i] != y.digits[i]) {
                if (x.isNeg) {
                    return 1 - 2 * Number(x.digits[i] > y.digits[i]);
                } else {
                    return 1 - 2 * Number(x.digits[i] < y.digits[i]);
                }
            }
        }
        
        return 0;
    };
    var biDivide = function (x, y) { return h(x, y)[0]; };
    var bw = function (m) {
        this.aG = biCopy(m);
        this.k = bV(this.aG) + 1;
        var b2k = new BigInts();
        b2k.digits[2 * this.k] = 1;
        this.mu = biDivide(b2k, this.aG);
        this.bz = new BigInts();
        this.bz.digits[this.k + 1] = 1;
        this.aO = C;
        this.aM = G;
        this.powMod = T;
    };
    var C = function (x) {
        var q1 = H(x, this.k - 1);
        var q2 = biMultiply(q1, this.mu);
        var q3 = H(q2, this.k + 1);
        var r1 = J(x, this.k + 1);
        var r2term = biMultiply(q3, this.aG);
        var r2 = J(r2term, this.k + 1);
        var r = biSubtract(r1, r2);
        if (r.isNeg) {
            r = biAdd(r, this.bz);
        }
        
        var rgtem = bQ(r, this.aG) >= 0;
        while (rgtem) {
            r = biSubtract(r, this.aG);
            rgtem = bQ(r, this.aG) >= 0;
        }
        return r;
    };
    var G = function (x, y) {
        var xy = biMultiply(x, y);
        return this.aO(xy);
    };
    var T = function (x, y) {
        var result = new BigInts();
        result.digits[0] = 1;
        var a = x;
        var k = y;
        var done = false;
        while (!done) {
            if ((k.digits[0] & 1) != 0) result = this.aM(result, a);
            k = biShiftRight(k, 1);
            if (k.digits[0] == 0 && bV(k) == 0) done = true;
            else a = this.aM(a, a);
        }
            
        return result;
    };
    var V = function (c, d, m) {
        this.e = biFromHex(c);
        this.d = biFromHex(d);
        this.m = biFromHex(m);
        this.ba = 2 * bV(this.m);
        this.radix = 16;
        this.barrett = new bw(this.m);
    };
    var R = function (key, s) {
        var a = [];
        var sl = s.length;
        var i = 0;
        while (i < sl) {
            a[i] = s.charCodeAt(i);
            i++;
        }
        
        while (a.length % key.ba != 0) {
            a[i++] = 0;
        }
        
        var al = a.length;
        var result = "";
        var j, k, block;
        for (i = 0; i < al; i += key.ba) {
            block = new BigInts();
            j = 0;
            for (k = i; k < i + key.ba; ++j) {
                block.digits[j] = a[k++];
                block.digits[j] += a[k++] << 8;
            }
            
            var crypt = key.barrett.powMod(block, key.e);
            var text = key.radix == 16 ? biToHex(crypt) : bJ(crypt, key.radix);
            result += text + " ";
        }
        
        return result.substring(0, result.length - 1);
    };
    L(130);
    return function (m, c, s) {
        var k = new V(c, "", m);
        return R(k, encode(s));
    };
}());
export const uuid = (function (sep) { var CHARS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'.split(''); return function (len, radix) { var chars = CHARS, uuid = [], i; radix = radix || chars.length; if (len) { for (i = 0; i < len; i++) uuid[i] = chars[0 | Math.random() * radix]; } else { var r; uuid[8] = uuid[13] = uuid[18] = uuid[23] = sep; uuid[14] = '4'; for (i = 0; i < 36; i++) { if (!uuid[i]) { r = 0 | Math.random() * 16; uuid[i] = chars[(i == 19) ? (r & 0x3) | 0x8 : r]; } } } return uuid.join(''); }; })("");
