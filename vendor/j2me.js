"use strict";
var JavaME = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // work/arc-alt/j2me-web-main/src/arcade.ts
  var arcade_exports = {};
  __export(arcade_exports, {
    DEFAULT_KEYMAP: () => DEFAULT_KEYMAP,
    GamePlayer: () => GamePlayer,
    InputManager: () => InputManager,
    audioProbe: () => audioProbe,
    gameId: () => gameId,
    inspectJar: () => inspectJar,
    listGames: () => listGames,
    listMidlets: () => listMidlets,
    loadGame: () => loadGame,
    readJar: () => readJar,
    saveGame: () => saveGame
  });

  // work/arc-source/node_modules/fflate/esm/browser.js
  var u8 = Uint8Array;
  var u16 = Uint16Array;
  var i32 = Int32Array;
  var fleb = new u8([
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    1,
    1,
    1,
    1,
    2,
    2,
    2,
    2,
    3,
    3,
    3,
    3,
    4,
    4,
    4,
    4,
    5,
    5,
    5,
    5,
    0,
    /* unused */
    0,
    0,
    /* impossible */
    0
  ]);
  var fdeb = new u8([
    0,
    0,
    0,
    0,
    1,
    1,
    2,
    2,
    3,
    3,
    4,
    4,
    5,
    5,
    6,
    6,
    7,
    7,
    8,
    8,
    9,
    9,
    10,
    10,
    11,
    11,
    12,
    12,
    13,
    13,
    /* unused */
    0,
    0
  ]);
  var clim = new u8([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]);
  var freb = function(eb, start) {
    var b = new u16(31);
    for (var i = 0; i < 31; ++i) {
      b[i] = start += 1 << eb[i - 1];
    }
    var r = new i32(b[30]);
    for (var i = 1; i < 30; ++i) {
      for (var j = b[i]; j < b[i + 1]; ++j) {
        r[j] = j - b[i] << 5 | i;
      }
    }
    return { b, r };
  };
  var _a = freb(fleb, 2);
  var fl = _a.b;
  var revfl = _a.r;
  fl[28] = 258, revfl[258] = 28;
  var _b = freb(fdeb, 0);
  var fd = _b.b;
  var revfd = _b.r;
  var rev = new u16(32768);
  for (i = 0; i < 32768; ++i) {
    x = (i & 43690) >> 1 | (i & 21845) << 1;
    x = (x & 52428) >> 2 | (x & 13107) << 2;
    x = (x & 61680) >> 4 | (x & 3855) << 4;
    rev[i] = ((x & 65280) >> 8 | (x & 255) << 8) >> 1;
  }
  var x;
  var i;
  var hMap = (function(cd, mb, r) {
    var s = cd.length;
    var i = 0;
    var l = new u16(mb);
    for (; i < s; ++i) {
      if (cd[i])
        ++l[cd[i] - 1];
    }
    var le = new u16(mb);
    for (i = 1; i < mb; ++i) {
      le[i] = le[i - 1] + l[i - 1] << 1;
    }
    var co;
    if (r) {
      co = new u16(1 << mb);
      var rvb = 15 - mb;
      for (i = 0; i < s; ++i) {
        if (cd[i]) {
          var sv = i << 4 | cd[i];
          var r_1 = mb - cd[i];
          var v = le[cd[i] - 1]++ << r_1;
          for (var m = v | (1 << r_1) - 1; v <= m; ++v) {
            co[rev[v] >> rvb] = sv;
          }
        }
      }
    } else {
      co = new u16(s);
      for (i = 0; i < s; ++i) {
        if (cd[i]) {
          co[i] = rev[le[cd[i] - 1]++] >> 15 - cd[i];
        }
      }
    }
    return co;
  });
  var flt = new u8(288);
  for (i = 0; i < 144; ++i)
    flt[i] = 8;
  var i;
  for (i = 144; i < 256; ++i)
    flt[i] = 9;
  var i;
  for (i = 256; i < 280; ++i)
    flt[i] = 7;
  var i;
  for (i = 280; i < 288; ++i)
    flt[i] = 8;
  var i;
  var fdt = new u8(32);
  for (i = 0; i < 32; ++i)
    fdt[i] = 5;
  var i;
  var flrm = /* @__PURE__ */ hMap(flt, 9, 1);
  var fdrm = /* @__PURE__ */ hMap(fdt, 5, 1);
  var max = function(a) {
    var m = a[0];
    for (var i = 1; i < a.length; ++i) {
      if (a[i] > m)
        m = a[i];
    }
    return m;
  };
  var bits = function(d, p, m) {
    var o = p / 8 | 0;
    return (d[o] | d[o + 1] << 8) >> (p & 7) & m;
  };
  var bits16 = function(d, p) {
    var o = p / 8 | 0;
    return (d[o] | d[o + 1] << 8 | d[o + 2] << 16) >> (p & 7);
  };
  var shft = function(p) {
    return (p + 7) / 8 | 0;
  };
  var slc = function(v, s, e) {
    if (s == null || s < 0)
      s = 0;
    if (e == null || e > v.length)
      e = v.length;
    return new u8(v.subarray(s, e));
  };
  var ec = [
    "unexpected EOF",
    "invalid block type",
    "invalid length/literal",
    "invalid distance",
    "stream finished",
    "no stream handler",
    ,
    // determined by compression function
    "no callback",
    "invalid UTF-8 data",
    "extra field too long",
    "date not in range 1980-2099",
    "filename too long",
    "stream finishing",
    "invalid zip data"
    // determined by unknown compression method
  ];
  var err = function(ind, msg, nt) {
    var e = new Error(msg || ec[ind]);
    e.code = ind;
    if (Error.captureStackTrace)
      Error.captureStackTrace(e, err);
    if (!nt)
      throw e;
    return e;
  };
  var inflt = function(dat, st, buf, dict) {
    var sl = dat.length, dl = dict ? dict.length : 0;
    if (!sl || st.f && !st.l)
      return buf || new u8(0);
    var noBuf = !buf;
    var resize = noBuf || st.i != 2;
    var noSt = st.i;
    if (noBuf)
      buf = new u8(sl * 3);
    var cbuf = function(l2) {
      var bl = buf.length;
      if (l2 > bl) {
        var nbuf = new u8(Math.max(bl * 2, l2));
        nbuf.set(buf);
        buf = nbuf;
      }
    };
    var final = st.f || 0, pos = st.p || 0, bt = st.b || 0, lm = st.l, dm = st.d, lbt = st.m, dbt = st.n;
    var tbts = sl * 8;
    do {
      if (!lm) {
        final = bits(dat, pos, 1);
        var type = bits(dat, pos + 1, 3);
        pos += 3;
        if (!type) {
          var s = shft(pos) + 4, l = dat[s - 4] | dat[s - 3] << 8, t = s + l;
          if (t > sl) {
            if (noSt)
              err(0);
            break;
          }
          if (resize)
            cbuf(bt + l);
          buf.set(dat.subarray(s, t), bt);
          st.b = bt += l, st.p = pos = t * 8, st.f = final;
          continue;
        } else if (type == 1)
          lm = flrm, dm = fdrm, lbt = 9, dbt = 5;
        else if (type == 2) {
          var hLit = bits(dat, pos, 31) + 257, hcLen = bits(dat, pos + 10, 15) + 4;
          var tl = hLit + bits(dat, pos + 5, 31) + 1;
          pos += 14;
          var ldt = new u8(tl);
          var clt = new u8(19);
          for (var i = 0; i < hcLen; ++i) {
            clt[clim[i]] = bits(dat, pos + i * 3, 7);
          }
          pos += hcLen * 3;
          var clb = max(clt), clbmsk = (1 << clb) - 1;
          var clm = hMap(clt, clb, 1);
          for (var i = 0; i < tl; ) {
            var r = clm[bits(dat, pos, clbmsk)];
            pos += r & 15;
            var s = r >> 4;
            if (s < 16) {
              ldt[i++] = s;
            } else {
              var c = 0, n = 0;
              if (s == 16)
                n = 3 + bits(dat, pos, 3), pos += 2, c = ldt[i - 1];
              else if (s == 17)
                n = 3 + bits(dat, pos, 7), pos += 3;
              else if (s == 18)
                n = 11 + bits(dat, pos, 127), pos += 7;
              while (n--)
                ldt[i++] = c;
            }
          }
          var lt = ldt.subarray(0, hLit), dt = ldt.subarray(hLit);
          lbt = max(lt);
          dbt = max(dt);
          lm = hMap(lt, lbt, 1);
          dm = hMap(dt, dbt, 1);
        } else
          err(1);
        if (pos > tbts) {
          if (noSt)
            err(0);
          break;
        }
      }
      if (resize)
        cbuf(bt + 131072);
      var lms = (1 << lbt) - 1, dms = (1 << dbt) - 1;
      var lpos = pos;
      for (; ; lpos = pos) {
        var c = lm[bits16(dat, pos) & lms], sym = c >> 4;
        pos += c & 15;
        if (pos > tbts) {
          if (noSt)
            err(0);
          break;
        }
        if (!c)
          err(2);
        if (sym < 256)
          buf[bt++] = sym;
        else if (sym == 256) {
          lpos = pos, lm = null;
          break;
        } else {
          var add = sym - 254;
          if (sym > 264) {
            var i = sym - 257, b = fleb[i];
            add = bits(dat, pos, (1 << b) - 1) + fl[i];
            pos += b;
          }
          var d = dm[bits16(dat, pos) & dms], dsym = d >> 4;
          if (!d)
            err(3);
          pos += d & 15;
          var dt = fd[dsym];
          if (dsym > 3) {
            var b = fdeb[dsym];
            dt += bits16(dat, pos) & (1 << b) - 1, pos += b;
          }
          if (pos > tbts) {
            if (noSt)
              err(0);
            break;
          }
          if (resize)
            cbuf(bt + 131072);
          var end = bt + add;
          if (bt < dt) {
            var shift = dl - dt, dend = Math.min(dt, end);
            if (shift + bt < 0)
              err(3);
            for (; bt < dend; ++bt)
              buf[bt] = dict[shift + bt];
          }
          for (; bt < end; ++bt)
            buf[bt] = buf[bt - dt];
        }
      }
      st.l = lm, st.p = lpos, st.b = bt, st.f = final;
      if (lm)
        final = 1, st.m = lbt, st.d = dm, st.n = dbt;
    } while (!final);
    return bt != buf.length && noBuf ? slc(buf, 0, bt) : buf.subarray(0, bt);
  };
  var et = /* @__PURE__ */ new u8(0);
  var b2 = function(d, b) {
    return d[b] | d[b + 1] << 8;
  };
  var b4 = function(d, b) {
    return (d[b] | d[b + 1] << 8 | d[b + 2] << 16 | d[b + 3] << 24) >>> 0;
  };
  var b8 = function(d, b) {
    return b4(d, b) + b4(d, b + 4) * 4294967296;
  };
  var zls = function(d, dict) {
    if ((d[0] & 15) != 8 || d[0] >> 4 > 7 || (d[0] << 8 | d[1]) % 31)
      err(6, "invalid zlib data");
    if ((d[1] >> 5 & 1) == +!dict)
      err(6, "invalid zlib data: " + (d[1] & 32 ? "need" : "unexpected") + " dictionary");
    return (d[1] >> 3 & 4) + 2;
  };
  function inflateSync(data, opts) {
    return inflt(data, { i: 2 }, opts && opts.out, opts && opts.dictionary);
  }
  function unzlibSync(data, opts) {
    return inflt(data.subarray(zls(data, opts && opts.dictionary), -4), { i: 2 }, opts && opts.out, opts && opts.dictionary);
  }
  var td = typeof TextDecoder != "undefined" && /* @__PURE__ */ new TextDecoder();
  var tds = 0;
  try {
    td.decode(et, { stream: true });
    tds = 1;
  } catch (e) {
  }
  var dutf8 = function(d) {
    for (var r = "", i = 0; ; ) {
      var c = d[i++];
      var eb = (c > 127) + (c > 223) + (c > 239);
      if (i + eb > d.length)
        return { s: r, r: slc(d, i - 1) };
      if (!eb)
        r += String.fromCharCode(c);
      else if (eb == 3) {
        c = ((c & 15) << 18 | (d[i++] & 63) << 12 | (d[i++] & 63) << 6 | d[i++] & 63) - 65536, r += String.fromCharCode(55296 | c >> 10, 56320 | c & 1023);
      } else if (eb & 1)
        r += String.fromCharCode((c & 31) << 6 | d[i++] & 63);
      else
        r += String.fromCharCode((c & 15) << 12 | (d[i++] & 63) << 6 | d[i++] & 63);
    }
  };
  function strFromU8(dat, latin1) {
    if (latin1) {
      var r = "";
      for (var i = 0; i < dat.length; i += 16384)
        r += String.fromCharCode.apply(null, dat.subarray(i, i + 16384));
      return r;
    } else if (td) {
      return td.decode(dat);
    } else {
      var _a2 = dutf8(dat), s = _a2.s, r = _a2.r;
      if (r.length)
        err(8);
      return s;
    }
  }
  var slzh = function(d, b) {
    return b + 30 + b2(d, b + 26) + b2(d, b + 28);
  };
  var zh = function(d, b, z) {
    var fnl = b2(d, b + 28), efl = b2(d, b + 30), fn = strFromU8(d.subarray(b + 46, b + 46 + fnl), !(b2(d, b + 8) & 2048)), es = b + 46 + fnl;
    var _a2 = z64hs(d, es, efl, z, b4(d, b + 20), b4(d, b + 24), b4(d, b + 42)), sc = _a2[0], su = _a2[1], off = _a2[2];
    return [b2(d, b + 10), sc, su, fn, es + efl + b2(d, b + 32), off];
  };
  var z64hs = function(d, b, l, z, sc, su, off) {
    var nsc = sc == 4294967295, nsu = su == 4294967295, noff = off == 4294967295, e = b + l;
    var nf = nsc + nsu + noff;
    if (z && nf) {
      for (; b + 4 < e; b += 4 + b2(d, b + 2)) {
        if (b2(d, b) == 1) {
          return [
            nsc ? b8(d, b + 4 + 8 * nsu) : sc,
            nsu ? b8(d, b + 4) : su,
            noff ? b8(d, b + 4 + 8 * (nsu + nsc)) : off,
            1
          ];
        }
      }
      if (z < 2)
        err(13);
    }
    return [sc, su, off, 0];
  };
  function unzipSync(data, opts) {
    var files = {};
    var e = data.length - 22;
    for (; b4(data, e) != 101010256; --e) {
      if (!e || data.length - e > 65558)
        err(13);
    }
    ;
    var c = b2(data, e + 8);
    if (!c)
      return {};
    var o = b4(data, e + 16);
    var z = b4(data, e - 20) == 117853008;
    if (z) {
      var ze = b4(data, e - 12);
      z = b4(data, ze) == 101075792;
      if (z) {
        c = b4(data, ze + 32);
        o = b4(data, ze + 48);
      }
    }
    var fltr = opts && opts.filter;
    for (var i = 0; i < c; ++i) {
      var _a2 = zh(data, o, z), c_2 = _a2[0], sc = _a2[1], su = _a2[2], fn = _a2[3], no = _a2[4], off = _a2[5], b = slzh(data, off);
      o = no;
      if (!fltr || fltr({
        name: fn,
        size: sc,
        originalSize: su,
        compression: c_2
      })) {
        if (!c_2)
          files[fn] = slc(data, b, b + sc);
        else if (c_2 == 8)
          files[fn] = inflateSync(data.subarray(b, b + sc), { out: new u8(su) });
        else
          err(14, "unknown compression type " + c_2);
      }
    }
    return files;
  }

  // work/arc-alt/j2me-web-main/src/jar/jar.ts
  function readJar(bytes) {
    let total = 0;
    const files = unzipSync(bytes, { filter(entry) {
      total += entry.originalSize;
      if (total > 96 * 1024 * 1024) throw Error("Archive too large");
      return true;
    } });
    const entries = /* @__PURE__ */ new Map();
    for (const [path, data] of Object.entries(files)) {
      if (!path.endsWith("/")) entries.set(path.replace(/^\/+/, ""), data);
    }
    const manifestEntry = [...entries.keys()].find((p) => p.toUpperCase() === "META-INF/MANIFEST.MF");
    const manifest = manifestEntry ? parseManifest(decodeText(entries.get(manifestEntry))) : /* @__PURE__ */ new Map();
    return { entries, manifest };
  }
  function parseManifest(text) {
    const result = /* @__PURE__ */ new Map();
    const lines = text.replace(/\r\n?/g, "\n").split("\n");
    let current = null;
    for (const line of lines) {
      if (line.startsWith(" ") && current !== null) {
        result.set(current, result.get(current) + line.slice(1));
        continue;
      }
      const colon = line.indexOf(":");
      if (colon <= 0) {
        if (line.trim() === "" && result.size > 0) break;
        continue;
      }
      current = line.slice(0, colon).trim();
      result.set(current, line.slice(colon + 1).trim());
    }
    return result;
  }
  function decodeText(bytes) {
    try {
      return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    } catch {
      return new TextDecoder("latin1").decode(bytes);
    }
  }
  function listMidlets(manifest) {
    const midlets = [];
    for (let i = 1; manifest.has(`MIDlet-${i}`); i++) {
      const parts = manifest.get(`MIDlet-${i}`).split(",").map((s) => s.trim());
      if (parts.length >= 3 && parts[2]) midlets.push({ name: parts[0], icon: parts[1], className: parts[2] });
    }
    return midlets;
  }

  // work/arc-alt/j2me-web-main/src/jvm/classfile.ts
  var CP_UTF8 = 1;
  var CP_INTEGER = 3;
  var CP_FLOAT = 4;
  var CP_LONG = 5;
  var CP_DOUBLE = 6;
  var CP_CLASS = 7;
  var CP_STRING = 8;
  var CP_FIELDREF = 9;
  var CP_METHODREF = 10;
  var CP_INTERFACE_METHODREF = 11;
  var CP_NAME_AND_TYPE = 12;
  var CP_METHOD_HANDLE = 15;
  var CP_METHOD_TYPE = 16;
  var CP_INVOKE_DYNAMIC = 18;
  var ACC_STATIC = 8;
  var ACC_SYNCHRONIZED = 32;
  var ACC_NATIVE = 256;
  var ACC_INTERFACE = 512;
  var ACC_ABSTRACT = 1024;
  var ClassFormatError = class extends Error {
  };
  var Reader = class {
    constructor(bytes) {
      this.bytes = bytes;
      this.view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    }
    view;
    pos = 0;
    u1() {
      return this.view.getUint8(this.pos++);
    }
    u2() {
      const v = this.view.getUint16(this.pos);
      this.pos += 2;
      return v;
    }
    u4() {
      const v = this.view.getUint32(this.pos);
      this.pos += 4;
      return v;
    }
    i4() {
      const v = this.view.getInt32(this.pos);
      this.pos += 4;
      return v;
    }
    f4() {
      const v = this.view.getFloat32(this.pos);
      this.pos += 4;
      return v;
    }
    i8() {
      const v = this.view.getBigInt64(this.pos);
      this.pos += 8;
      return v;
    }
    f8() {
      const v = this.view.getFloat64(this.pos);
      this.pos += 8;
      return v;
    }
    slice(len) {
      const out = this.bytes.subarray(this.pos, this.pos + len);
      this.pos += len;
      return out;
    }
  };
  function decodeModifiedUtf8(bytes) {
    let out = "";
    let chunk = [];
    for (let i = 0; i < bytes.length; ) {
      const a = bytes[i++];
      let c;
      if (a < 128) {
        c = a;
      } else if ((a & 224) === 192) {
        c = (a & 31) << 6 | bytes[i++] & 63;
      } else {
        const b = bytes[i++];
        c = (a & 15) << 12 | (b & 63) << 6 | bytes[i++] & 63;
      }
      chunk.push(c);
      if (chunk.length >= 4096) {
        out += String.fromCharCode(...chunk);
        chunk = [];
      }
    }
    return out + String.fromCharCode(...chunk);
  }
  function parseClassFile(bytes) {
    const r = new Reader(bytes);
    if (r.u4() !== 3405691582) throw new ClassFormatError("Bad class file magic");
    const minor = r.u2();
    const major = r.u2();
    const cpCount = r.u2();
    const tags = new Uint8Array(cpCount);
    const values = new Array(cpCount);
    for (let i = 1; i < cpCount; i++) {
      const tag = r.u1();
      tags[i] = tag;
      switch (tag) {
        case CP_UTF8:
          values[i] = decodeModifiedUtf8(r.slice(r.u2()));
          break;
        case CP_INTEGER:
          values[i] = r.i4();
          break;
        case CP_FLOAT:
          values[i] = r.f4();
          break;
        case CP_LONG:
          values[i] = r.i8();
          i++;
          break;
        case CP_DOUBLE:
          values[i] = r.f8();
          i++;
          break;
        case CP_CLASS:
        case CP_STRING:
        case CP_METHOD_TYPE:
          values[i] = r.u2();
          break;
        case CP_FIELDREF:
        case CP_METHODREF:
        case CP_INTERFACE_METHODREF:
        case CP_NAME_AND_TYPE:
        case CP_INVOKE_DYNAMIC:
          values[i] = [r.u2(), r.u2()];
          break;
        case CP_METHOD_HANDLE:
          values[i] = [r.u1(), r.u2()];
          break;
        default:
          throw new ClassFormatError(`Unknown constant pool tag ${tag} at #${i}`);
      }
    }
    const cp = { tags, values };
    const access = r.u2();
    const name = cpClassName(cp, r.u2());
    const superIndex = r.u2();
    const superName = superIndex ? cpClassName(cp, superIndex) : null;
    const interfaces = [];
    for (let n = r.u2(); n > 0; n--) interfaces.push(cpClassName(cp, r.u2()));
    const fields = [];
    for (let n = r.u2(); n > 0; n--) {
      const field = { access: r.u2(), name: cpUtf8(cp, r.u2()), desc: cpUtf8(cp, r.u2()), constantValue: 0 };
      for (let a = r.u2(); a > 0; a--) {
        const attrName = cpUtf8(cp, r.u2());
        const len = r.u4();
        const end = r.pos + len;
        if (attrName === "ConstantValue") field.constantValue = r.u2();
        r.pos = end;
      }
      fields.push(field);
    }
    const methods = [];
    for (let n = r.u2(); n > 0; n--) {
      const method = { access: r.u2(), name: cpUtf8(cp, r.u2()), desc: cpUtf8(cp, r.u2()), code: null };
      for (let a = r.u2(); a > 0; a--) {
        const attrName = cpUtf8(cp, r.u2());
        const len = r.u4();
        const end = r.pos + len;
        if (attrName === "Code") {
          const maxStack = r.u2();
          const maxLocals = r.u2();
          const code = r.slice(r.u4());
          const handlers = [];
          for (let h = r.u2(); h > 0; h--) {
            const startPc = r.u2();
            const endPc = r.u2();
            const handlerPc = r.u2();
            const typeIndex = r.u2();
            handlers.push({ startPc, endPc, handlerPc, catchType: typeIndex ? cpClassName(cp, typeIndex) : null });
          }
          method.code = { maxStack, maxLocals, code, handlers };
        }
        r.pos = end;
      }
      methods.push(method);
    }
    return { major, minor, cp, access, name, superName, interfaces, fields, methods };
  }
  function cpUtf8(cp, index) {
    if (cp.tags[index] !== CP_UTF8) throw new ClassFormatError(`#${index} is not Utf8`);
    return cp.values[index];
  }
  function cpClassName(cp, index) {
    if (cp.tags[index] !== CP_CLASS) throw new ClassFormatError(`#${index} is not a Class`);
    return cpUtf8(cp, cp.values[index]);
  }
  function cpNameAndType(cp, index) {
    const [nameIndex, descIndex] = cp.values[index];
    return { name: cpUtf8(cp, nameIndex), desc: cpUtf8(cp, descIndex) };
  }
  function cpMemberRef(cp, index) {
    const tag = cp.tags[index];
    if (tag !== CP_FIELDREF && tag !== CP_METHODREF && tag !== CP_INTERFACE_METHODREF) {
      throw new ClassFormatError(`#${index} is not a member ref`);
    }
    const [classIndex, natIndex] = cp.values[index];
    return { className: cpClassName(cp, classIndex), ...cpNameAndType(cp, natIndex) };
  }
  function cpString(cp, index) {
    return cpUtf8(cp, cp.values[index]);
  }

  // work/arc-alt/j2me-web-main/src/jvm/descriptor.ts
  var cache = /* @__PURE__ */ new Map();
  function parseMethodDescriptor(desc) {
    let sig = cache.get(desc);
    if (sig) return sig;
    const params = [];
    let i = 1;
    while (desc[i] !== ")") {
      const start = i;
      while (desc[i] === "[") i++;
      if (desc[i] === "L") i = desc.indexOf(";", i);
      i++;
      params.push(desc.slice(start, i));
    }
    const ret = desc.slice(i + 1);
    const argSlots = params.reduce((n, p) => n + slotSize(p), 0);
    const retSlots = ret === "V" ? 0 : slotSize(ret);
    sig = { params, ret, argSlots, retSlots };
    cache.set(desc, sig);
    return sig;
  }
  function slotSize(type) {
    return type === "J" || type === "D" ? 2 : 1;
  }
  function javaName(internal) {
    return internal.replace(/\//g, ".");
  }

  // work/arc-alt/j2me-web-main/src/jvm/thread.ts
  var RUNNABLE = 0;
  var SLEEPING = 1;
  var WAITING = 2;
  var BLOCKED = 3;
  var IDLE = 4;
  var DEAD = 5;
  var Frame = class {
    constructor(method) {
      this.method = method;
      this.locals = new Array(method.code ? method.code.maxLocals : 0);
    }
    /** Next instruction to execute when this frame resumes. */
    pc = 0;
    /** Start of the instruction that invoked the current callee (used for exception handler lookup). */
    opPc = 0;
    stack = [];
    locals;
    /** Set when a native runs Java code synchronously: returning from this frame ends that nested run. */
    syncBoundary = false;
    /** Monitor held because the method is synchronized. */
    lock = null;
    onReturn = null;
    onUnwind = null;
  };
  var JThread = class {
    constructor(jvm, name, isEventThread = false) {
      this.jvm = jvm;
      this.name = name;
      this.isEventThread = isEventThread;
    }
    frames = [];
    state = RUNNABLE;
    /** performance.now() deadline for SLEEPING, or timed WAITING (0 = no timeout). */
    wakeAt = 0;
    condition = null;
    blockedOn = null;
    waitingOn = null;
    /** Monitor recursion count to restore after Object.wait() returns. */
    reacquire = 0;
    notified = false;
    interrupted = false;
    javaThread = null;
    syncResult = null;
  };
  var SyncBoundaryThrow = class {
    constructor(obj) {
      this.obj = obj;
    }
  };

  // work/arc-alt/j2me-web-main/src/jvm/types.ts
  var TOP = Symbol("TOP");
  var Monitor = class {
    owner = null;
    count = 0;
    waitSet = [];
  };
  var JObject = class {
    constructor(cls) {
      this.cls = cls;
      this.f = cls.fieldDefaults.length ? cls.fieldDefaults.slice() : [];
    }
    f;
    /** Native peer state for platform classes (Graphics, Image, Thread, ...). */
    n = null;
    mon = null;
    hash = 0;
  };
  var JArray = class {
    /** @param type array descriptor, e.g. "[I" or "[Ljava/lang/String;" */
    constructor(type, d) {
      this.type = type;
      this.d = d;
    }
    mon = null;
    hash = 0;
  };
  var UninitString = class {
  };
  var JavaThrow = class {
    constructor(obj) {
      this.obj = obj;
    }
  };
  var BLOCK = Symbol("BLOCK");
  var INVOKED = Symbol("INVOKED");
  function newArray(type, length) {
    switch (type) {
      case "[Z":
      case "[B":
        return new JArray(type, new Int8Array(length));
      case "[C":
        return new JArray(type, new Uint16Array(length));
      case "[S":
        return new JArray(type, new Int16Array(length));
      case "[I":
        return new JArray(type, new Int32Array(length));
      case "[J":
        return new JArray(type, new BigInt64Array(length));
      case "[F":
        return new JArray(type, new Float32Array(length));
      case "[D":
        return new JArray(type, new Float64Array(length));
      default:
        return new JArray(type, new Array(length).fill(null));
    }
  }
  function defaultValue(desc) {
    switch (desc[0]) {
      case "J":
        return 0n;
      case "L":
      case "[":
        return null;
      default:
        return 0;
    }
  }

  // work/arc-alt/j2me-web-main/src/jvm/natives/helpers.ts
  var INT_MIN = -2147483648;
  var INT_MAX = 2147483647;
  function stringHash(s) {
    let h = 0;
    for (let i = 0; i < s.length; i++) h = Math.imul(31, h) + s.charCodeAt(i) | 0;
    return h;
  }
  function javaHashCode(t, value) {
    if (value === null) return 0;
    if (typeof value === "string") return stringHash(value);
    const jvm = t.jvm;
    const m = jvm.findVirtual(jvm.classOf(value), "hashCode()I");
    return m ? jvm.invokeSync(t, m, [value]) : jvm.identityHash(value);
  }
  function javaEquals(t, a, b) {
    if (a === b) return true;
    if (a === null || b === null) return false;
    if (typeof a === "string") return false;
    const jvm = t.jvm;
    const m = jvm.findVirtual(jvm.classOf(a), "equals(Ljava/lang/Object;)Z");
    return m ? jvm.invokeSync(t, m, [a, b]) === 1 : false;
  }
  function checkArrayRange(jvm, arr, offset, length) {
    if (arr === null) throw jvm.npe();
    if (offset < 0 || length < 0 || offset + length > arr.d.length) {
      throw jvm.throwable("java/lang/ArrayIndexOutOfBoundsException", `offset ${offset}, length ${length}, size ${arr.d.length}`);
    }
    return arr;
  }
  function normalizeEncoding(encoding) {
    const e = encoding.toLowerCase().replace(/[_\s]/g, "-");
    if (e === "iso-8859-1" || e === "iso8859-1" || e === "latin1" || e === "us-ascii" || e === "ascii") return "latin1";
    if (e === "utf8") return "utf-8";
    if (e === "ksc5601" || e === "ks-c-5601-1987" || e === "euc-kr" || e === "cp949" || e === "ms949") return "euc-kr";
    if (e === "sjis" || e === "shift-jis" || e === "shift_jis") return "shift_jis";
    if (e === "unicodebig" || e === "utf-16") return "utf-16be";
    return e;
  }
  function isSupportedEncoding(encoding) {
    const e = normalizeEncoding(encoding);
    if (e === "latin1") return true;
    try {
      new TextDecoder(e);
      return true;
    } catch {
      return false;
    }
  }
  function decodeBytes(bytes, encoding) {
    const e = normalizeEncoding(encoding);
    const u82 = new Uint8Array(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    if (e === "latin1") {
      let out = "";
      for (let i = 0; i < u82.length; i += 4096) out += String.fromCharCode(...u82.subarray(i, i + 4096));
      return out;
    }
    return new TextDecoder(e).decode(u82);
  }
  function encodeString(s, encoding) {
    const e = normalizeEncoding(encoding);
    if (e === "utf-8") {
      const u82 = new TextEncoder().encode(s);
      return new Int8Array(u82.buffer, u82.byteOffset, u82.byteLength);
    }
    const out = new Int8Array(s.length);
    for (let i = 0; i < s.length; i++) {
      const c = s.charCodeAt(i);
      out[i] = c < 256 ? c : 63;
    }
    return out;
  }
  function floatToString(v, isFloat) {
    if (v !== v) return "NaN";
    if (v === Infinity) return "Infinity";
    if (v === -Infinity) return "-Infinity";
    if (v === 0) return 1 / v < 0 ? "-0.0" : "0.0";
    let repr = String(v);
    if (isFloat) {
      for (let p = 1; p <= 9; p++) {
        const candidate = v.toPrecision(p);
        if (Math.fround(Number(candidate)) === v) {
          repr = String(Number(candidate));
          break;
        }
      }
    }
    const abs = Math.abs(v);
    if (abs >= 1e-3 && abs < 1e7) return repr.includes(".") || repr.includes("e") ? repr : `${repr}.0`;
    const [mantissa, exp] = Number(repr).toExponential().split("e");
    return `${mantissa.includes(".") ? mantissa : `${mantissa}.0`}E${Number(exp)}`;
  }
  function charsToString(arr, offset = 0, count = arr.d.length - offset) {
    const d = arr.d;
    let out = "";
    for (let i = offset; i < offset + count; i += 4096) {
      out += String.fromCharCode(...d.subarray(i, Math.min(i + 4096, offset + count)));
    }
    return out;
  }
  function stringToChars(s) {
    const d = new Uint16Array(s.length);
    for (let i = 0; i < s.length; i++) d[i] = s.charCodeAt(i);
    return new JArray("[C", d);
  }
  function newNativeObject(jvm, className, peer2) {
    const obj = new JObject(jvm.loadClass(className));
    obj.n = peer2;
    return obj;
  }
  function base64FromBytes(bytes) {
    let bin = "";
    for (let i = 0; i < bytes.length; i += 4096) bin += String.fromCharCode(...bytes.subarray(i, i + 4096));
    return btoa(bin);
  }
  function bytesFromBase64(b64) {
    const bin = atob(b64);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  // work/arc-alt/j2me-web-main/src/jvm/natives/io.ts
  function newByteArrayInputStream(jvm, data) {
    const buf = new Int8Array(data.buffer, data.byteOffset, data.byteLength);
    return newNativeObject(jvm, "java/io/ByteArrayInputStream", { buf, pos: 0, count: buf.length, mark: 0 });
  }
  function eof(jvm) {
    return jvm.throwable("java/io/EOFException");
  }
  function readByte(t, stream) {
    const jvm = t.jvm;
    if (stream === null) throw jvm.throwable("java/io/IOException", "stream closed");
    const m = jvm.findVirtual(stream.cls, "read()I");
    if (!m) throw jvm.throwable("java/lang/AbstractMethodError", "read()I");
    return m.impl ? m.impl(t, [stream]) : jvm.invokeSync(t, m, [stream]);
  }
  function readInto(t, stream, b, off, len) {
    return t.jvm.callVirtualSync(t, stream, "read([BII)I", [b, off, len]);
  }
  function readAllBytes(t, stream) {
    const peer2 = stream.n;
    if (peer2 && peer2.buf instanceof Int8Array && stream.cls.name === "java/io/ByteArrayInputStream") {
      const out = new Uint8Array(peer2.buf.buffer, peer2.buf.byteOffset + peer2.pos, Math.max(0, peer2.count - peer2.pos)).slice();
      peer2.pos = peer2.count;
      return out;
    }
    const chunks = [];
    const buffer = new JArray("[B", new Int8Array(4096));
    for (; ; ) {
      const n = readInto(t, stream, buffer, 0, 4096);
      if (n < 0) break;
      for (let i = 0; i < n; i++) chunks.push(buffer.d[i] & 255);
    }
    return Uint8Array.from(chunks);
  }
  function writeByte(t, stream, b) {
    const jvm = t.jvm;
    if (stream === null) throw jvm.throwable("java/io/IOException", "stream closed");
    const m = jvm.findVirtual(stream.cls, "write(I)V");
    if (!m) throw jvm.throwable("java/lang/AbstractMethodError", "write(I)V");
    if (m.impl) m.impl(t, [stream, b]);
    else jvm.invokeSync(t, m, [stream, b]);
  }
  var inputStream = {
    name: "java/io/InputStream",
    flags: ACC_ABSTRACT,
    methods: {
      "<init>()V": () => {
      },
      "read([B)I": (t, [self, b]) => {
        if (b === null) throw t.jvm.npe();
        return readInto(t, self, b, 0, b.d.length);
      },
      "read([BII)I": (t, [self, b, off, len]) => {
        checkArrayRange(t.jvm, b, off, len);
        if (len === 0) return 0;
        const first = readByte(t, self);
        if (first < 0) return -1;
        const d = b.d;
        d[off] = first;
        let n = 1;
        while (n < len) {
          const c = readByte(t, self);
          if (c < 0) break;
          d[off + n++] = c;
        }
        return n;
      },
      "skip(J)J": (t, [self, count]) => {
        let skipped = 0n;
        while (skipped < count && readByte(t, self) >= 0) skipped++;
        return skipped;
      },
      "available()I": () => 0,
      "close()V": () => {
      },
      "mark(I)V": () => {
      },
      "reset()V": (t) => {
        throw t.jvm.throwable("java/io/IOException", "mark/reset not supported");
      },
      "markSupported()Z": () => false
    }
  };
  var bais = (self) => self.n;
  var byteArrayInputStream = {
    name: "java/io/ByteArrayInputStream",
    super: "java/io/InputStream",
    methods: {
      "<init>([B)V": (t, [self, buf]) => {
        if (buf === null) throw t.jvm.npe();
        self.n = { buf: buf.d, pos: 0, count: buf.d.length, mark: 0 };
      },
      "<init>([BII)V": (t, [self, buf, off, len]) => {
        if (buf === null) throw t.jvm.npe();
        self.n = { buf: buf.d, pos: off, count: Math.min(off + len, buf.d.length), mark: off };
      },
      "read()I": (_t, [self]) => {
        const s = bais(self);
        return s.pos < s.count ? s.buf[s.pos++] & 255 : -1;
      },
      "read([BII)I": (t, [self, b, off, len]) => {
        checkArrayRange(t.jvm, b, off, len);
        const s = bais(self);
        if (s.pos >= s.count) return -1;
        const n = Math.min(len, s.count - s.pos);
        if (n <= 0) return 0;
        b.d.set(s.buf.subarray(s.pos, s.pos + n), off);
        s.pos += n;
        return n;
      },
      "skip(J)J": (_t, [self, count]) => {
        const s = bais(self);
        const n = Math.max(0, Math.min(Number(count), s.count - s.pos));
        s.pos += n;
        return BigInt(n);
      },
      "available()I": (_t, [self]) => bais(self).count - bais(self).pos,
      "mark(I)V": (_t, [self]) => {
        bais(self).mark = bais(self).pos;
      },
      "reset()V": (_t, [self]) => {
        bais(self).pos = bais(self).mark;
      },
      "markSupported()Z": () => true,
      "close()V": () => {
      }
    }
  };
  var dis = (self) => self.n.in;
  function readN(t, self, n) {
    const out = new Array(n);
    for (let i = 0; i < n; i++) {
      const b = readByte(t, dis(self));
      if (b < 0) throw eof(t.jvm);
      out[i] = b;
    }
    return out;
  }
  function readFully(t, self, b, off, len) {
    checkArrayRange(t.jvm, b, off, len);
    let n = 0;
    while (n < len) {
      const r = readInto(t, dis(self), b, off + n, len - n);
      if (r < 0) throw eof(t.jvm);
      n += r;
    }
  }
  function decodeUtf(t, bytes) {
    let out = "";
    for (let i = 0; i < bytes.length; ) {
      const a = bytes[i++];
      if (a < 128) out += String.fromCharCode(a);
      else if ((a & 224) === 192) out += String.fromCharCode((a & 31) << 6 | bytes[i++] & 63);
      else if ((a & 240) === 224) out += String.fromCharCode((a & 15) << 12 | (bytes[i++] & 63) << 6 | bytes[i++] & 63);
      else throw t.jvm.throwable("java/io/UTFDataFormatException");
    }
    return out;
  }
  var dataInputStream = {
    name: "java/io/DataInputStream",
    super: "java/io/InputStream",
    methods: {
      "<init>(Ljava/io/InputStream;)V": (_t, [self, input]) => {
        self.n = { in: input };
      },
      "read()I": (t, [self]) => readByte(t, dis(self)),
      "read([B)I": (t, [self, b]) => {
        if (b === null) throw t.jvm.npe();
        return readInto(t, dis(self), b, 0, b.d.length);
      },
      "read([BII)I": (t, [self, b, off, len]) => readInto(t, dis(self), b, off, len),
      "readFully([B)V": (t, [self, b]) => {
        if (b === null) throw t.jvm.npe();
        readFully(t, self, b, 0, b.d.length);
      },
      "readFully([BII)V": (t, [self, b, off, len]) => readFully(t, self, b, off, len),
      "readBoolean()Z": (t, [self]) => readN(t, self, 1)[0] !== 0,
      "readByte()B": (t, [self]) => readN(t, self, 1)[0] << 24 >> 24,
      "readUnsignedByte()I": (t, [self]) => readN(t, self, 1)[0],
      "readShort()S": (t, [self]) => {
        const [a, b] = readN(t, self, 2);
        return (a << 8 | b) << 16 >> 16;
      },
      "readUnsignedShort()I": (t, [self]) => {
        const [a, b] = readN(t, self, 2);
        return a << 8 | b;
      },
      "readChar()C": (t, [self]) => {
        const [a, b] = readN(t, self, 2);
        return a << 8 | b;
      },
      "readInt()I": (t, [self]) => {
        const [a, b, c, d] = readN(t, self, 4);
        return a << 24 | b << 16 | c << 8 | d;
      },
      "readLong()J": (t, [self]) => {
        const bytes = readN(t, self, 8);
        let v = 0n;
        for (const b of bytes) v = v << 8n | BigInt(b);
        return BigInt.asIntN(64, v);
      },
      "readFloat()F": (t, [self]) => new DataView(Uint8Array.from(readN(t, self, 4)).buffer).getFloat32(0),
      "readDouble()D": (t, [self]) => new DataView(Uint8Array.from(readN(t, self, 8)).buffer).getFloat64(0),
      "readUTF()Ljava/lang/String;": (t, [self]) => {
        const [a, b] = readN(t, self, 2);
        return decodeUtf(t, readN(t, self, a << 8 | b));
      },
      "skipBytes(I)I": (t, [self, n]) => {
        let i = 0;
        while (i < n && readByte(t, dis(self)) >= 0) i++;
        return i;
      },
      "available()I": (t, [self]) => t.jvm.callVirtualSync(t, dis(self), "available()I"),
      "close()V": (t, [self]) => {
        t.jvm.callVirtualSync(t, dis(self), "close()V");
      }
    }
  };
  var outputStream = {
    name: "java/io/OutputStream",
    flags: ACC_ABSTRACT,
    methods: {
      "<init>()V": () => {
      },
      "write([B)V": (t, [self, b]) => {
        if (b === null) throw t.jvm.npe();
        t.jvm.callVirtualSync(t, self, "write([BII)V", [b, 0, b.d.length]);
      },
      "write([BII)V": (t, [self, b, off, len]) => {
        checkArrayRange(t.jvm, b, off, len);
        const d = b.d;
        for (let i = 0; i < len; i++) writeByte(t, self, d[off + i]);
      },
      "flush()V": () => {
      },
      "close()V": () => {
      }
    }
  };
  function ensure(peer2, extra) {
    if (peer2.count + extra <= peer2.buf.length) return;
    const next = new Uint8Array(Math.max(peer2.buf.length * 2, peer2.count + extra));
    next.set(peer2.buf.subarray(0, peer2.count));
    peer2.buf = next;
  }
  var baos = (self) => self.n;
  var baosInit = (_t, [self]) => {
    self.n = { buf: new Uint8Array(64), count: 0 };
  };
  var byteArrayOutputStream = {
    name: "java/io/ByteArrayOutputStream",
    super: "java/io/OutputStream",
    methods: {
      "<init>()V": baosInit,
      "<init>(I)V": baosInit,
      "write(I)V": (_t, [self, b]) => {
        const p = baos(self);
        ensure(p, 1);
        p.buf[p.count++] = b;
      },
      "write([BII)V": (t, [self, b, off, len]) => {
        checkArrayRange(t.jvm, b, off, len);
        const p = baos(self);
        ensure(p, len);
        const src = b.d;
        p.buf.set(new Uint8Array(src.buffer, src.byteOffset + off, len), p.count);
        p.count += len;
      },
      "toByteArray()[B": (_t, [self]) => {
        const p = baos(self);
        return new JArray("[B", new Int8Array(p.buf.slice(0, p.count).buffer));
      },
      "size()I": (_t, [self]) => baos(self).count,
      "reset()V": (_t, [self]) => {
        baos(self).count = 0;
      },
      "toString()Ljava/lang/String;": (_t, [self]) => decodeBytes(baos(self).buf.subarray(0, baos(self).count), "ISO-8859-1"),
      "close()V": () => {
      },
      "flush()V": () => {
      }
    }
  };
  var dos = (self) => self.n;
  function writeBytes(t, self, bytes) {
    for (const b of bytes) writeByte(t, dos(self).out, b);
    dos(self).written += bytes.length;
  }
  var dataOutputStream = {
    name: "java/io/DataOutputStream",
    super: "java/io/OutputStream",
    methods: {
      "<init>(Ljava/io/OutputStream;)V": (_t, [self, out]) => {
        self.n = { out, written: 0 };
      },
      "write(I)V": (t, [self, b]) => writeBytes(t, self, [b & 255]),
      "write([BII)V": (t, [self, b, off, len]) => {
        t.jvm.callVirtualSync(t, dos(self).out, "write([BII)V", [b, off, len]);
        dos(self).written += len;
      },
      "writeBoolean(Z)V": (t, [self, v]) => writeBytes(t, self, [v ? 1 : 0]),
      "writeByte(I)V": (t, [self, v]) => writeBytes(t, self, [v & 255]),
      "writeShort(I)V": (t, [self, v]) => writeBytes(t, self, [v >> 8 & 255, v & 255]),
      "writeChar(I)V": (t, [self, v]) => writeBytes(t, self, [v >> 8 & 255, v & 255]),
      "writeInt(I)V": (t, [self, v]) => writeBytes(t, self, [v >>> 24 & 255, v >> 16 & 255, v >> 8 & 255, v & 255]),
      "writeLong(J)V": (t, [self, v]) => {
        const bytes = [];
        for (let i = 7; i >= 0; i--) bytes.push(Number(BigInt.asUintN(64, v) >> BigInt(i * 8) & 0xffn));
        writeBytes(t, self, bytes);
      },
      "writeFloat(F)V": (t, [self, v]) => {
        const view = new DataView(new ArrayBuffer(4));
        view.setFloat32(0, v);
        writeBytes(t, self, [...new Uint8Array(view.buffer)]);
      },
      "writeDouble(D)V": (t, [self, v]) => {
        const view = new DataView(new ArrayBuffer(8));
        view.setFloat64(0, v);
        writeBytes(t, self, [...new Uint8Array(view.buffer)]);
      },
      "writeChars(Ljava/lang/String;)V": (t, [self, s]) => {
        const bytes = [];
        for (let i = 0; i < s.length; i++) bytes.push(s.charCodeAt(i) >> 8 & 255, s.charCodeAt(i) & 255);
        writeBytes(t, self, bytes);
      },
      "writeUTF(Ljava/lang/String;)V": (t, [self, s]) => {
        if (s === null) throw t.jvm.npe();
        const body = [];
        for (let i = 0; i < s.length; i++) {
          const c = s.charCodeAt(i);
          if (c >= 1 && c <= 127) body.push(c);
          else if (c <= 2047) body.push(192 | c >> 6, 128 | c & 63);
          else body.push(224 | c >> 12, 128 | c >> 6 & 63, 128 | c & 63);
        }
        if (body.length > 65535) throw t.jvm.throwable("java/io/UTFDataFormatException");
        writeBytes(t, self, [body.length >> 8 & 255, body.length & 255, ...body]);
      },
      "size()I": (_t, [self]) => dos(self).written,
      "flush()V": (t, [self]) => {
        t.jvm.callVirtualSync(t, dos(self).out, "flush()V");
      },
      "close()V": (t, [self]) => {
        t.jvm.callVirtualSync(t, dos(self).out, "close()V");
      }
    }
  };
  function printer(fn, newline) {
    return (t, [self, v]) => {
      const peer2 = self.n;
      peer2.line += fn(t, v);
      if (newline) {
        t.jvm.host.log(peer2.err ? "warn" : "info", peer2.line);
        peer2.line = "";
      }
    };
  }
  var printKinds = [
    ["Ljava/lang/String;", (_t, v) => v === null ? "null" : v],
    ["Ljava/lang/Object;", (t, v) => t.jvm.stringValueOf(t, v)],
    ["I", (_t, v) => String(v)],
    ["J", (_t, v) => String(v)],
    ["C", (_t, v) => String.fromCharCode(v)],
    ["Z", (_t, v) => v ? "true" : "false"],
    ["F", (_t, v) => floatToString(v, true)],
    ["D", (_t, v) => floatToString(v, false)],
    ["[C", (_t, v) => String.fromCharCode(...v.d)]
  ];
  var printStream = {
    name: "java/io/PrintStream",
    super: "java/io/OutputStream",
    methods: {
      "println()V": printer(() => "", true),
      ...Object.fromEntries(printKinds.flatMap(([d, fn]) => [
        [`print(${d})V`, printer(fn, false)],
        [`println(${d})V`, printer(fn, true)]
      ])),
      "write(I)V": printer((_t, v) => String.fromCharCode(v & 255), false),
      "flush()V": () => {
      },
      "close()V": () => {
      }
    }
  };
  function readerText(t, self) {
    const p = self.n;
    if (p.text === null) {
      p.text = decodeBytes(readAllBytes(t, p.stream), p.encoding);
      p.pos = 0;
    }
    return p;
  }
  var reader = {
    name: "java/io/Reader",
    flags: ACC_ABSTRACT,
    methods: {
      "<init>()V": () => {
      },
      "read([C)I": (t, [self, cbuf]) => t.jvm.callVirtualSync(t, self, "read([CII)I", [cbuf, 0, cbuf.d.length]),
      "close()V": () => {
      }
    }
  };
  var inputStreamReader = {
    name: "java/io/InputStreamReader",
    super: "java/io/Reader",
    methods: {
      "<init>(Ljava/io/InputStream;)V": (t, [self, stream]) => {
        if (stream === null) throw t.jvm.npe();
        self.n = { stream, encoding: "ISO-8859-1", text: null, pos: 0 };
      },
      "<init>(Ljava/io/InputStream;Ljava/lang/String;)V": (t, [self, stream, enc]) => {
        if (stream === null) throw t.jvm.npe();
        self.n = { stream, encoding: enc ?? "ISO-8859-1", text: null, pos: 0 };
      },
      "read()I": (t, [self]) => {
        const p = readerText(t, self);
        return p.pos < p.text.length ? p.text.charCodeAt(p.pos++) : -1;
      },
      "read([CII)I": (t, [self, cbuf, off, len]) => {
        checkArrayRange(t.jvm, cbuf, off, len);
        const p = readerText(t, self);
        if (p.pos >= p.text.length) return -1;
        const n = Math.min(len, p.text.length - p.pos);
        for (let i = 0; i < n; i++) cbuf.d[off + i] = p.text.charCodeAt(p.pos + i);
        p.pos += n;
        return n;
      },
      "ready()Z": (t, [self]) => {
        const p = readerText(t, self);
        return p.pos < p.text.length;
      },
      "close()V": () => {
      }
    }
  };
  var ioNatives = [
    inputStream,
    byteArrayInputStream,
    dataInputStream,
    outputStream,
    byteArrayOutputStream,
    dataOutputStream,
    printStream,
    reader,
    inputStreamReader
  ];

  // work/arc-alt/j2me-web-main/src/jvm/natives/lang.ts
  var DEFAULT_ENCODING = "ISO-8859-1";
  function sioobe(jvm, msg) {
    return jvm.throwable("java/lang/StringIndexOutOfBoundsException", msg);
  }
  function waitOn(t, target, ms) {
    const jvm = t.jvm;
    const m = jvm.monitorOf(target);
    if (m.owner !== t) throw jvm.throwable("java/lang/IllegalMonitorStateException");
    if (ms < 0) throw jvm.throwable("java/lang/IllegalArgumentException", "timeout value is negative");
    t.reacquire = m.count;
    m.owner = null;
    m.count = 0;
    m.waitSet.push(t);
    t.waitingOn = m;
    t.notified = false;
    t.condition = null;
    t.state = WAITING;
    t.wakeAt = ms > 0 ? performance.now() + ms : 0;
    jvm.wake();
    return BLOCK;
  }
  function notifyOn(t, target, all) {
    const jvm = t.jvm;
    const m = jvm.monitorOf(target);
    if (m.owner !== t) throw jvm.throwable("java/lang/IllegalMonitorStateException");
    const woken = all ? m.waitSet.splice(0) : m.waitSet.splice(0, 1);
    for (const w of woken) w.notified = true;
    if (woken.length) jvm.wake();
  }
  function initClassSync(t, cls) {
    if (cls.initState !== 0) return;
    if (cls.superClass) initClassSync(t, cls.superClass);
    cls.initState = 1;
    cls.initThread = t;
    try {
      const clinit = cls.methods.get("<clinit>()V");
      if (clinit?.code) t.jvm.invokeSync(t, clinit, []);
    } finally {
      cls.initState = 2;
      cls.initThread = null;
    }
  }
  var objectClass = {
    name: "java/lang/Object",
    super: null,
    methods: {
      "<init>()V": () => {
      },
      "getClass()Ljava/lang/Class;": (t, [self]) => t.jvm.classObject(t.jvm.classOf(self)),
      "hashCode()I": (t, [self]) => typeof self === "string" ? stringHash(self) : t.jvm.identityHash(self),
      "equals(Ljava/lang/Object;)Z": (_t, [self, other]) => self === other,
      "toString()Ljava/lang/String;": (t, [self]) => `${javaName(t.jvm.classOf(self).name)}@${(typeof self === "string" ? stringHash(self) >>> 0 : t.jvm.identityHash(self)).toString(16)}`,
      "notify()V": (t, [self]) => notifyOn(t, self, false),
      "notifyAll()V": (t, [self]) => notifyOn(t, self, true),
      "wait()V": (t, [self]) => waitOn(t, self, 0),
      "wait(J)V": (t, [self, ms]) => waitOn(t, self, Number(ms)),
      "wait(JI)V": (t, [self, ms]) => waitOn(t, self, Number(ms))
    }
  };
  function openResource(t, cls, name) {
    const jvm = t.jvm;
    if (name === null) throw jvm.npe();
    let path = name;
    if (path.startsWith("/")) path = path.slice(1);
    else {
      const slash = cls.name.lastIndexOf("/");
      if (slash >= 0) path = cls.name.slice(0, slash + 1) + path;
    }
    const data = jvm.platform?.getResource(path) ?? null;
    return data ? newByteArrayInputStream(jvm, data) : null;
  }
  var classClass = {
    name: "java/lang/Class",
    methods: {
      "getName()Ljava/lang/String;": (_t, [self]) => javaName(self.n.name),
      "toString()Ljava/lang/String;": (_t, [self]) => {
        const c = self.n;
        return `${c.isInterface ? "interface" : "class"} ${javaName(c.name)}`;
      },
      "getResourceAsStream(Ljava/lang/String;)Ljava/io/InputStream;": (t, [self, name]) => openResource(t, self.n, name),
      "isInstance(Ljava/lang/Object;)Z": (t, [self, obj]) => t.jvm.isInstance(obj, self.n.name),
      "isAssignableFrom(Ljava/lang/Class;)Z": (t, [self, other]) => {
        if (other === null) throw t.jvm.npe();
        return t.jvm.isSubclass(other.n, self.n);
      },
      "isArray()Z": (_t, [self]) => self.n.name[0] === "[",
      "isInterface()Z": (_t, [self]) => self.n.isInterface,
      "newInstance()Ljava/lang/Object;": (t, [self]) => {
        const jvm = t.jvm;
        const cls = self.n;
        if (cls.flags & (ACC_ABSTRACT | ACC_INTERFACE) || cls.name[0] === "[") {
          throw jvm.throwable("java/lang/InstantiationException", javaName(cls.name));
        }
        const init = cls.methods.get("<init>()V");
        if (!init) throw jvm.throwable("java/lang/InstantiationException", javaName(cls.name));
        initClassSync(t, cls);
        const obj = new JObject(cls);
        jvm.invokeSync(t, init, [obj]);
        return obj;
      }
    },
    statics: {
      "forName(Ljava/lang/String;)Ljava/lang/Class;": (t, [name]) => {
        const jvm = t.jvm;
        if (name === null) throw jvm.npe();
        const internal = name.replace(/\./g, "/");
        if (!jvm.hasClass(internal)) throw jvm.throwable("java/lang/ClassNotFoundException", name);
        const cls = jvm.loadClass(internal);
        initClassSync(t, cls);
        return jvm.classObject(cls);
      }
    }
  };
  function constructString(t, desc, args) {
    const jvm = t.jvm;
    switch (desc) {
      case "()V":
        return "";
      case "(Ljava/lang/String;)V":
        if (args[0] === null) throw jvm.npe();
        return args[0];
      case "([C)V":
        if (args[0] === null) throw jvm.npe();
        return charsToString(args[0]);
      case "([CII)V":
        checkArrayRange(jvm, args[0], args[1], args[2]);
        return charsToString(args[0], args[1], args[2]);
      case "([B)V":
        if (args[0] === null) throw jvm.npe();
        return decodeBytes(args[0].d, DEFAULT_ENCODING);
      case "([BII)V":
        checkArrayRange(jvm, args[0], args[1], args[2]);
        return decodeBytes(args[0].d.subarray(args[1], args[1] + args[2]), DEFAULT_ENCODING);
      case "([BLjava/lang/String;)V":
      case "([BIILjava/lang/String;)V": {
        const arr = args[0];
        const enc = args[args.length - 1];
        if (arr === null || enc === null) throw jvm.npe();
        if (!isSupportedEncoding(enc)) throw jvm.throwable("java/io/UnsupportedEncodingException", enc);
        const bytes = args.length === 4 ? checkArrayRange(jvm, arr, args[1], args[2]).d.subarray(args[1], args[1] + args[2]) : arr.d;
        return decodeBytes(bytes, enc);
      }
      case "(Ljava/lang/StringBuffer;)V":
      case "(Ljava/lang/StringBuilder;)V":
        if (args[0] === null) throw jvm.npe();
        return args[0].n.s;
      default:
        throw jvm.throwable("java/lang/NoSuchMethodError", `java.lang.String.<init>${desc}`);
    }
  }
  function compareStrings(a, b) {
    const n = Math.min(a.length, b.length);
    for (let i = 0; i < n; i++) {
      const d = a.charCodeAt(i) - b.charCodeAt(i);
      if (d !== 0) return d;
    }
    return a.length - b.length;
  }
  function javaTrim(s) {
    let start = 0;
    let end = s.length;
    while (start < end && s.charCodeAt(start) <= 32) start++;
    while (end > start && s.charCodeAt(end - 1) <= 32) end--;
    return start === 0 && end === s.length ? s : s.slice(start, end);
  }
  var stringClass = {
    name: "java/lang/String",
    methods: {
      "length()I": (_t, [s]) => s.length,
      "charAt(I)C": (t, [s, i]) => {
        if (i < 0 || i >= s.length) throw sioobe(t.jvm, String(i));
        return s.charCodeAt(i);
      },
      "equals(Ljava/lang/Object;)Z": (_t, [s, o]) => s === o,
      "equalsIgnoreCase(Ljava/lang/String;)Z": (_t, [s, o]) => o !== null && s.length === o.length && s.toUpperCase() === o.toUpperCase(),
      "hashCode()I": (_t, [s]) => stringHash(s),
      "toString()Ljava/lang/String;": (_t, [s]) => s,
      "intern()Ljava/lang/String;": (_t, [s]) => s,
      "compareTo(Ljava/lang/String;)I": (t, [s, o]) => {
        if (o === null) throw t.jvm.npe();
        return compareStrings(s, o);
      },
      "compareTo(Ljava/lang/Object;)I": (t, [s, o]) => {
        if (o === null) throw t.jvm.npe();
        if (typeof o !== "string") throw t.jvm.throwable("java/lang/ClassCastException");
        return compareStrings(s, o);
      },
      "indexOf(I)I": (_t, [s, ch]) => s.indexOf(String.fromCharCode(ch)),
      "indexOf(II)I": (_t, [s, ch, from]) => s.indexOf(String.fromCharCode(ch), Math.max(0, from)),
      "indexOf(Ljava/lang/String;)I": (t, [s, sub]) => {
        if (sub === null) throw t.jvm.npe();
        return s.indexOf(sub);
      },
      "indexOf(Ljava/lang/String;I)I": (t, [s, sub, from]) => {
        if (sub === null) throw t.jvm.npe();
        return s.indexOf(sub, Math.max(0, from));
      },
      "lastIndexOf(I)I": (_t, [s, ch]) => s.lastIndexOf(String.fromCharCode(ch)),
      "lastIndexOf(II)I": (_t, [s, ch, from]) => from < 0 ? -1 : s.lastIndexOf(String.fromCharCode(ch), from),
      "lastIndexOf(Ljava/lang/String;)I": (t, [s, sub]) => {
        if (sub === null) throw t.jvm.npe();
        return s.lastIndexOf(sub);
      },
      "lastIndexOf(Ljava/lang/String;I)I": (t, [s, sub, from]) => {
        if (sub === null) throw t.jvm.npe();
        return from < 0 ? -1 : s.lastIndexOf(sub, from);
      },
      "substring(I)Ljava/lang/String;": (t, [s, b]) => {
        if (b < 0 || b > s.length) throw sioobe(t.jvm, String(b));
        return s.substring(b);
      },
      "substring(II)Ljava/lang/String;": (t, [s, b, e]) => {
        if (b < 0 || e > s.length || b > e) throw sioobe(t.jvm, `${b}..${e}`);
        return s.substring(b, e);
      },
      "toCharArray()[C": (_t, [s]) => stringToChars(s),
      "getChars(II[CI)V": (t, [s, begin, end, dst, dstBegin]) => {
        const jvm = t.jvm;
        if (begin < 0 || end > s.length || begin > end) throw sioobe(jvm, `${begin}..${end}`);
        checkArrayRange(jvm, dst, dstBegin, end - begin);
        const d = dst.d;
        for (let i = begin; i < end; i++) d[dstBegin + i - begin] = s.charCodeAt(i);
      },
      "getBytes()[B": (_t, [s]) => new JArray("[B", encodeString(s, DEFAULT_ENCODING)),
      "getBytes(Ljava/lang/String;)[B": (t, [s, enc]) => {
        if (enc === null) throw t.jvm.npe();
        if (!isSupportedEncoding(enc)) throw t.jvm.throwable("java/io/UnsupportedEncodingException", enc);
        return new JArray("[B", encodeString(s, enc));
      },
      "startsWith(Ljava/lang/String;)Z": (t, [s, p]) => {
        if (p === null) throw t.jvm.npe();
        return s.startsWith(p);
      },
      "startsWith(Ljava/lang/String;I)Z": (t, [s, p, off]) => {
        if (p === null) throw t.jvm.npe();
        return off >= 0 && s.startsWith(p, off);
      },
      "endsWith(Ljava/lang/String;)Z": (t, [s, p]) => {
        if (p === null) throw t.jvm.npe();
        return s.endsWith(p);
      },
      "trim()Ljava/lang/String;": (_t, [s]) => javaTrim(s),
      "toLowerCase()Ljava/lang/String;": (_t, [s]) => s.toLowerCase(),
      "toUpperCase()Ljava/lang/String;": (_t, [s]) => s.toUpperCase(),
      "replace(CC)Ljava/lang/String;": (_t, [s, a, b]) => s.split(String.fromCharCode(a)).join(String.fromCharCode(b)),
      "concat(Ljava/lang/String;)Ljava/lang/String;": (t, [s, o]) => {
        if (o === null) throw t.jvm.npe();
        return s + o;
      },
      "regionMatches(ZILjava/lang/String;II)Z": (t, [s, ignoreCase, off, other, ooff, len]) => {
        if (other === null) throw t.jvm.npe();
        if (off < 0 || ooff < 0 || off + len > s.length || ooff + len > other.length) return false;
        const a = s.substr(off, len);
        const b = other.substr(ooff, len);
        return ignoreCase ? a.toUpperCase() === b.toUpperCase() : a === b;
      },
      "regionMatches(ILjava/lang/String;II)Z": (t, [s, off, other, ooff, len]) => {
        if (other === null) throw t.jvm.npe();
        return off >= 0 && ooff >= 0 && off + len <= s.length && ooff + len <= other.length && s.substr(off, len) === other.substr(ooff, len);
      }
    },
    statics: {
      "valueOf(I)Ljava/lang/String;": (_t, [v]) => String(v),
      "valueOf(J)Ljava/lang/String;": (_t, [v]) => String(v),
      "valueOf(C)Ljava/lang/String;": (_t, [v]) => String.fromCharCode(v),
      "valueOf(Z)Ljava/lang/String;": (_t, [v]) => v ? "true" : "false",
      "valueOf(F)Ljava/lang/String;": (_t, [v]) => floatToString(v, true),
      "valueOf(D)Ljava/lang/String;": (_t, [v]) => floatToString(v, false),
      "valueOf(Ljava/lang/Object;)Ljava/lang/String;": (t, [v]) => t.jvm.stringValueOf(t, v),
      "valueOf([C)Ljava/lang/String;": (t, [a]) => {
        if (a === null) throw t.jvm.npe();
        return charsToString(a);
      },
      "valueOf([CII)Ljava/lang/String;": (t, [a, off, count]) => charsToString(checkArrayRange(t.jvm, a, off, count), off, count),
      "copyValueOf([C)Ljava/lang/String;": (t, [a]) => {
        if (a === null) throw t.jvm.npe();
        return charsToString(a);
      },
      "copyValueOf([CII)Ljava/lang/String;": (t, [a, off, count]) => charsToString(checkArrayRange(t.jvm, a, off, count), off, count)
    }
  };
  function stringBufferClass(name) {
    const T = `L${name};`;
    const sb = (self) => self.n;
    const append = (fn) => (t, [self, v]) => {
      sb(self).s += fn(t, v);
      return self;
    };
    const insert = (fn) => (t, [self, at, v]) => {
      const state = sb(self);
      if (at < 0 || at > state.s.length) throw sioobe(t.jvm, String(at));
      state.s = state.s.slice(0, at) + fn(t, v) + state.s.slice(at);
      return self;
    };
    const init = (_t, [self]) => {
      self.n = { s: "" };
    };
    return {
      name,
      methods: {
        "<init>()V": init,
        "<init>(I)V": (t, [self, cap]) => {
          if (cap < 0) throw t.jvm.throwable("java/lang/NegativeArraySizeException");
          self.n = { s: "" };
        },
        "<init>(Ljava/lang/String;)V": (t, [self, s]) => {
          if (s === null) throw t.jvm.npe();
          self.n = { s };
        },
        [`append(Ljava/lang/String;)${T}`]: append((_t, v) => v === null ? "null" : v),
        [`append(Ljava/lang/Object;)${T}`]: append((t, v) => t.jvm.stringValueOf(t, v)),
        [`append(I)${T}`]: append((_t, v) => String(v)),
        [`append(J)${T}`]: append((_t, v) => String(v)),
        [`append(C)${T}`]: append((_t, v) => String.fromCharCode(v)),
        [`append(Z)${T}`]: append((_t, v) => v ? "true" : "false"),
        [`append(F)${T}`]: append((_t, v) => floatToString(v, true)),
        [`append(D)${T}`]: append((_t, v) => floatToString(v, false)),
        [`append([C)${T}`]: append((t, v) => {
          if (v === null) throw t.jvm.npe();
          return charsToString(v);
        }),
        [`append([CII)${T}`]: (t, [self, arr, off, len]) => {
          sb(self).s += charsToString(checkArrayRange(t.jvm, arr, off, len), off, len);
          return self;
        },
        [`insert(ILjava/lang/String;)${T}`]: insert((_t, v) => v === null ? "null" : v),
        [`insert(ILjava/lang/Object;)${T}`]: insert((t, v) => t.jvm.stringValueOf(t, v)),
        [`insert(II)${T}`]: insert((_t, v) => String(v)),
        [`insert(IJ)${T}`]: insert((_t, v) => String(v)),
        [`insert(IC)${T}`]: insert((_t, v) => String.fromCharCode(v)),
        [`insert(IZ)${T}`]: insert((_t, v) => v ? "true" : "false"),
        [`insert(I[C)${T}`]: insert((_t, v) => charsToString(v)),
        [`delete(II)${T}`]: (t, [self, start, end]) => {
          const state = sb(self);
          if (start < 0 || start > state.s.length || start > end) throw sioobe(t.jvm, `${start}..${end}`);
          state.s = state.s.slice(0, start) + state.s.slice(Math.min(end, state.s.length));
          return self;
        },
        [`deleteCharAt(I)${T}`]: (t, [self, i]) => {
          const state = sb(self);
          if (i < 0 || i >= state.s.length) throw sioobe(t.jvm, String(i));
          state.s = state.s.slice(0, i) + state.s.slice(i + 1);
          return self;
        },
        [`reverse()${T}`]: (_t, [self]) => {
          sb(self).s = [...sb(self).s].reverse().join("");
          return self;
        },
        "toString()Ljava/lang/String;": (_t, [self]) => sb(self).s,
        "length()I": (_t, [self]) => sb(self).s.length,
        "capacity()I": (_t, [self]) => Math.max(16, sb(self).s.length),
        "ensureCapacity(I)V": () => {
        },
        "charAt(I)C": (t, [self, i]) => {
          const s = sb(self).s;
          if (i < 0 || i >= s.length) throw sioobe(t.jvm, String(i));
          return s.charCodeAt(i);
        },
        "setCharAt(IC)V": (t, [self, i, c]) => {
          const state = sb(self);
          if (i < 0 || i >= state.s.length) throw sioobe(t.jvm, String(i));
          state.s = state.s.slice(0, i) + String.fromCharCode(c) + state.s.slice(i + 1);
        },
        "setLength(I)V": (t, [self, len]) => {
          const state = sb(self);
          if (len < 0) throw sioobe(t.jvm, String(len));
          state.s = len <= state.s.length ? state.s.slice(0, len) : state.s + "\0".repeat(len - state.s.length);
        },
        "getChars(II[CI)V": (t, [self, begin, end, dst, dstBegin]) => {
          const s = sb(self).s;
          if (begin < 0 || end > s.length || begin > end) throw sioobe(t.jvm, `${begin}..${end}`);
          checkArrayRange(t.jvm, dst, dstBegin, end - begin);
          for (let i = begin; i < end; i++) dst.d[dstBegin + i - begin] = s.charCodeAt(i);
        }
      }
    };
  }
  function parseJavaInt(t, s, radix, min, max2) {
    const jvm = t.jvm;
    if (s === null) throw jvm.throwable("java/lang/NumberFormatException", "null");
    const valid = radix === 10 ? /^[-+]?\d+$/ : new RegExp(`^[-+]?[0-9a-z]+$`, "i");
    const v = parseInt(s, radix);
    if (!valid.test(s) || Number.isNaN(v) || v < min || v > max2 || [...s.replace(/^[-+]/, "")].some((c) => isNaN(parseInt(c, radix)))) {
      throw jvm.throwable("java/lang/NumberFormatException", s);
    }
    return v;
  }
  function boxClass(name, prim, fromValue = (v) => v) {
    const value = (self) => self.n;
    return {
      name,
      methods: {
        [`<init>(${prim})V`]: (_t, [self, v]) => {
          self.n = fromValue(v);
        },
        "equals(Ljava/lang/Object;)Z": (_t, [self, o]) => o instanceof JObject && o.cls === self.cls && o.n === self.n,
        "hashCode()I": (_t, [self]) => {
          const v = value(self);
          return typeof v === "bigint" ? Number(BigInt.asIntN(32, v ^ v >> 32n)) : prim === "Z" ? v ? 1231 : 1237 : v | 0;
        },
        "toString()Ljava/lang/String;": (_t, [self]) => prim === "C" ? String.fromCharCode(value(self)) : prim === "Z" ? value(self) ? "true" : "false" : String(value(self))
      }
    };
  }
  function withMethods(def, methods, statics = {}, fields = {}) {
    def.methods = { ...def.methods, ...methods };
    def.statics = { ...def.statics, ...statics };
    def.fields = { ...def.fields, ...fields };
    return def;
  }
  function newBox(t, className, value) {
    return newNativeObject(t.jvm, className, value);
  }
  var integerClass = withMethods(
    boxClass("java/lang/Integer", "I"),
    {
      "intValue()I": (_t, [self]) => self.n,
      "longValue()J": (_t, [self]) => BigInt(self.n),
      "shortValue()S": (_t, [self]) => self.n << 16 >> 16,
      "byteValue()B": (_t, [self]) => self.n << 24 >> 24,
      "floatValue()F": (_t, [self]) => Math.fround(self.n),
      "doubleValue()D": (_t, [self]) => self.n
    },
    {
      "parseInt(Ljava/lang/String;)I": (t, [s]) => parseJavaInt(t, s, 10, INT_MIN, INT_MAX),
      "parseInt(Ljava/lang/String;I)I": (t, [s, radix]) => parseJavaInt(t, s, radix, INT_MIN, INT_MAX),
      "valueOf(Ljava/lang/String;)Ljava/lang/Integer;": (t, [s]) => newBox(t, "java/lang/Integer", parseJavaInt(t, s, 10, INT_MIN, INT_MAX)),
      "valueOf(Ljava/lang/String;I)Ljava/lang/Integer;": (t, [s, r]) => newBox(t, "java/lang/Integer", parseJavaInt(t, s, r, INT_MIN, INT_MAX)),
      "valueOf(I)Ljava/lang/Integer;": (t, [v]) => newBox(t, "java/lang/Integer", v),
      "toString(I)Ljava/lang/String;": (_t, [v]) => String(v),
      "toString(II)Ljava/lang/String;": (_t, [v, radix]) => v.toString(radix >= 2 && radix <= 36 ? radix : 10),
      "toHexString(I)Ljava/lang/String;": (_t, [v]) => (v >>> 0).toString(16),
      "toOctalString(I)Ljava/lang/String;": (_t, [v]) => (v >>> 0).toString(8),
      "toBinaryString(I)Ljava/lang/String;": (_t, [v]) => (v >>> 0).toString(2)
    },
    { "MIN_VALUE:I": INT_MIN, "MAX_VALUE:I": INT_MAX }
  );
  var longClass = withMethods(
    boxClass("java/lang/Long", "J"),
    {
      "longValue()J": (_t, [self]) => self.n,
      "intValue()I": (_t, [self]) => Number(BigInt.asIntN(32, self.n)),
      "floatValue()F": (_t, [self]) => Math.fround(Number(self.n)),
      "doubleValue()D": (_t, [self]) => Number(self.n)
    },
    {
      "parseLong(Ljava/lang/String;)J": (t, [s]) => {
        if (s === null || !/^[-+]?\d+$/.test(s)) throw t.jvm.throwable("java/lang/NumberFormatException", String(s));
        const v = BigInt(s);
        if (BigInt.asIntN(64, v) !== v) throw t.jvm.throwable("java/lang/NumberFormatException", s);
        return v;
      },
      "toString(J)Ljava/lang/String;": (_t, [v]) => String(v)
    },
    { "MIN_VALUE:J": -9223372036854775808n, "MAX_VALUE:J": 9223372036854775807n }
  );
  var shortClass = withMethods(boxClass("java/lang/Short", "S"), { "shortValue()S": (_t, [self]) => self.n }, {
    "parseShort(Ljava/lang/String;)S": (t, [s]) => parseJavaInt(t, s, 10, -32768, 32767)
  }, { "MIN_VALUE:S": -32768, "MAX_VALUE:S": 32767 });
  var byteClass = withMethods(boxClass("java/lang/Byte", "B"), { "byteValue()B": (_t, [self]) => self.n }, {
    "parseByte(Ljava/lang/String;)B": (t, [s]) => parseJavaInt(t, s, 10, -128, 127)
  }, { "MIN_VALUE:B": -128, "MAX_VALUE:B": 127 });
  var booleanClass = withMethods(
    boxClass("java/lang/Boolean", "Z"),
    { "booleanValue()Z": (_t, [self]) => self.n },
    {},
    { "TRUE:Ljava/lang/Boolean;": null, "FALSE:Ljava/lang/Boolean;": null }
  );
  booleanClass.onLoad = (jvm, cls) => {
    jvm.setStatic(cls, "TRUE:Ljava/lang/Boolean;", Object.assign(new JObject(cls), { n: 1 }));
    jvm.setStatic(cls, "FALSE:Ljava/lang/Boolean;", Object.assign(new JObject(cls), { n: 0 }));
  };
  var isDigit = (c) => c >= 48 && c <= 57;
  var characterClass = withMethods(
    boxClass("java/lang/Character", "C"),
    { "charValue()C": (_t, [self]) => self.n },
    {
      "isDigit(C)Z": (_t, [c]) => isDigit(c),
      "isLowerCase(C)Z": (_t, [c]) => String.fromCharCode(c) !== String.fromCharCode(c).toUpperCase(),
      "isUpperCase(C)Z": (_t, [c]) => String.fromCharCode(c) !== String.fromCharCode(c).toLowerCase(),
      "isLetter(C)Z": (_t, [c]) => /\p{L}/u.test(String.fromCharCode(c)),
      "isLetterOrDigit(C)Z": (_t, [c]) => /[\p{L}\p{Nd}]/u.test(String.fromCharCode(c)),
      "isSpaceChar(C)Z": (_t, [c]) => c === 32 || c === 160,
      "isWhitespace(C)Z": (_t, [c]) => /\s/.test(String.fromCharCode(c)),
      "toLowerCase(C)C": (_t, [c]) => String.fromCharCode(c).toLowerCase().charCodeAt(0),
      "toUpperCase(C)C": (_t, [c]) => String.fromCharCode(c).toUpperCase().charCodeAt(0),
      "digit(CI)I": (_t, [c, radix]) => {
        const v = parseInt(String.fromCharCode(c), radix);
        return Number.isNaN(v) ? -1 : v;
      },
      "forDigit(II)C": (_t, [d, radix]) => d >= 0 && d < radix ? d.toString(radix).charCodeAt(0) : 0
    },
    { "MIN_RADIX:I": 2, "MAX_RADIX:I": 36, "MIN_VALUE:C": 0, "MAX_VALUE:C": 65535 }
  );
  var float32 = new Float32Array(1);
  var int32View = new Int32Array(float32.buffer);
  var float64 = new Float64Array(1);
  var int64View = new BigInt64Array(float64.buffer);
  var floatClass = withMethods(
    boxClass("java/lang/Float", "F"),
    {
      "floatValue()F": (_t, [self]) => self.n,
      "doubleValue()D": (_t, [self]) => self.n,
      "intValue()I": (_t, [self]) => Number.isNaN(self.n) ? 0 : Math.max(INT_MIN, Math.min(INT_MAX, Math.trunc(self.n))),
      "isNaN()Z": (_t, [self]) => Number.isNaN(self.n),
      "toString()Ljava/lang/String;": (_t, [self]) => floatToString(self.n, true)
    },
    {
      "parseFloat(Ljava/lang/String;)F": (t, [s]) => {
        const v = Number(String(s).trim().replace(/[fFdD]$/, ""));
        if (s === null || Number.isNaN(v) && String(s).trim() !== "NaN") throw t.jvm.throwable("java/lang/NumberFormatException", String(s));
        return Math.fround(v);
      },
      "toString(F)Ljava/lang/String;": (_t, [v]) => floatToString(v, true),
      "isNaN(F)Z": (_t, [v]) => Number.isNaN(v),
      "isInfinite(F)Z": (_t, [v]) => v === Infinity || v === -Infinity,
      "floatToIntBits(F)I": (_t, [v]) => {
        float32[0] = v;
        return int32View[0];
      },
      "intBitsToFloat(I)F": (_t, [v]) => {
        int32View[0] = v;
        return float32[0];
      }
    },
    { "NaN:F": NaN, "POSITIVE_INFINITY:F": Infinity, "NEGATIVE_INFINITY:F": -Infinity, "MAX_VALUE:F": 34028234663852886e22, "MIN_VALUE:F": 1401298464324817e-60 }
  );
  var doubleClass = withMethods(
    boxClass("java/lang/Double", "D"),
    {
      "doubleValue()D": (_t, [self]) => self.n,
      "floatValue()F": (_t, [self]) => Math.fround(self.n),
      "intValue()I": (_t, [self]) => Number.isNaN(self.n) ? 0 : Math.max(INT_MIN, Math.min(INT_MAX, Math.trunc(self.n))),
      "isNaN()Z": (_t, [self]) => Number.isNaN(self.n),
      "toString()Ljava/lang/String;": (_t, [self]) => floatToString(self.n, false)
    },
    {
      "parseDouble(Ljava/lang/String;)D": (t, [s]) => {
        const v = Number(String(s).trim().replace(/[fFdD]$/, ""));
        if (s === null || Number.isNaN(v) && String(s).trim() !== "NaN") throw t.jvm.throwable("java/lang/NumberFormatException", String(s));
        return v;
      },
      "toString(D)Ljava/lang/String;": (_t, [v]) => floatToString(v, false),
      "isNaN(D)Z": (_t, [v]) => Number.isNaN(v),
      "isInfinite(D)Z": (_t, [v]) => v === Infinity || v === -Infinity,
      "doubleToLongBits(D)J": (_t, [v]) => {
        float64[0] = v;
        return int64View[0];
      },
      "longBitsToDouble(J)D": (_t, [v]) => {
        int64View[0] = v;
        return float64[0];
      }
    },
    { "NaN:D": NaN, "POSITIVE_INFINITY:D": Infinity, "NEGATIVE_INFINITY:D": -Infinity, "MAX_VALUE:D": Number.MAX_VALUE, "MIN_VALUE:D": Number.MIN_VALUE }
  );
  var mathClass = {
    name: "java/lang/Math",
    statics: {
      "abs(I)I": (_t, [a]) => a < 0 ? -a | 0 : a,
      "abs(J)J": (_t, [a]) => a < 0n ? BigInt.asIntN(64, -a) : a,
      "abs(F)F": (_t, [a]) => Math.abs(a),
      "abs(D)D": (_t, [a]) => Math.abs(a),
      "max(II)I": (_t, [a, b]) => a > b ? a : b,
      "min(II)I": (_t, [a, b]) => a < b ? a : b,
      "max(JJ)J": (_t, [a, b]) => a > b ? a : b,
      "min(JJ)J": (_t, [a, b]) => a < b ? a : b,
      "max(FF)F": (_t, [a, b]) => Math.max(a, b),
      "min(FF)F": (_t, [a, b]) => Math.min(a, b),
      "max(DD)D": (_t, [a, b]) => Math.max(a, b),
      "min(DD)D": (_t, [a, b]) => Math.min(a, b),
      "sqrt(D)D": (_t, [a]) => Math.sqrt(a),
      "sin(D)D": (_t, [a]) => Math.sin(a),
      "cos(D)D": (_t, [a]) => Math.cos(a),
      "tan(D)D": (_t, [a]) => Math.tan(a),
      "asin(D)D": (_t, [a]) => Math.asin(a),
      "acos(D)D": (_t, [a]) => Math.acos(a),
      "atan(D)D": (_t, [a]) => Math.atan(a),
      "atan2(DD)D": (_t, [a, b]) => Math.atan2(a, b),
      "exp(D)D": (_t, [a]) => Math.exp(a),
      "log(D)D": (_t, [a]) => Math.log(a),
      "pow(DD)D": (_t, [a, b]) => Math.pow(a, b),
      "ceil(D)D": (_t, [a]) => Math.ceil(a),
      "floor(D)D": (_t, [a]) => Math.floor(a),
      "rint(D)D": (_t, [a]) => {
        const r = Math.round(a);
        return Math.abs(a % 1) === 0.5 && r % 2 !== 0 ? r - 1 : r;
      },
      "round(F)I": (_t, [a]) => Number.isNaN(a) ? 0 : Math.max(INT_MIN, Math.min(INT_MAX, Math.floor(a + 0.5))),
      "round(D)J": (_t, [a]) => Number.isNaN(a) ? 0n : BigInt(Math.floor(a + 0.5)),
      "toRadians(D)D": (_t, [a]) => a / 180 * Math.PI,
      "toDegrees(D)D": (_t, [a]) => a * 180 / Math.PI,
      "random()D": () => Math.random()
    },
    fields: { "PI:D": Math.PI, "E:D": Math.E }
  };
  function arraycopy(t, [src, srcPos, dst, dstPos, len]) {
    const jvm = t.jvm;
    if (src === null || dst === null) throw jvm.npe();
    if (!(src instanceof JArray) || !(dst instanceof JArray)) throw jvm.throwable("java/lang/ArrayStoreException");
    const srcPrim = src.type.length === 2;
    const dstPrim = dst.type.length === 2;
    if ((srcPrim || dstPrim) && src.type !== dst.type) throw jvm.throwable("java/lang/ArrayStoreException");
    if (len < 0 || srcPos < 0 || dstPos < 0 || srcPos + len > src.d.length || dstPos + len > dst.d.length) {
      throw jvm.throwable("java/lang/ArrayIndexOutOfBoundsException", "arraycopy");
    }
    if (len === 0) return;
    if (src.d === dst.d) {
      dst.d.copyWithin(dstPos, srcPos, srcPos + len);
    } else if (srcPrim) {
      dst.d.set(src.d.subarray(srcPos, srcPos + len), dstPos);
    } else {
      const s = src.d;
      const d = dst.d;
      for (let i = 0; i < len; i++) d[dstPos + i] = s[srcPos + i];
    }
  }
  var systemClass = {
    name: "java/lang/System",
    statics: {
      "currentTimeMillis()J": () => BigInt(Date.now()),
      "arraycopy(Ljava/lang/Object;ILjava/lang/Object;II)V": arraycopy,
      "gc()V": () => {
      },
      "exit(I)V": (t) => {
        t.jvm.halt("exit");
        t.state = DEAD;
        return BLOCK;
      },
      "getProperty(Ljava/lang/String;)Ljava/lang/String;": (t, [key]) => {
        if (key === null) throw t.jvm.npe();
        return t.jvm.platform?.systemProperty(key) ?? null;
      },
      "identityHashCode(Ljava/lang/Object;)I": (t, [o]) => o === null ? 0 : typeof o === "string" ? stringHash(o) : t.jvm.identityHash(o)
    },
    fields: { "out:Ljava/io/PrintStream;": null, "err:Ljava/io/PrintStream;": null },
    onLoad: (jvm, cls) => {
      jvm.setStatic(cls, "out:Ljava/io/PrintStream;", newNativeObject(jvm, "java/io/PrintStream", { err: false, line: "" }));
      jvm.setStatic(cls, "err:Ljava/io/PrintStream;", newNativeObject(jvm, "java/io/PrintStream", { err: true, line: "" }));
    }
  };
  var runtimeClass = {
    name: "java/lang/Runtime",
    statics: {
      "getRuntime()Ljava/lang/Runtime;": (t) => t.jvm.platform.runtimeObject ??= newNativeObject(t.jvm, "java/lang/Runtime", {})
    },
    methods: {
      "freeMemory()J": () => 6n * 1024n * 1024n,
      "totalMemory()J": () => 8n * 1024n * 1024n,
      "gc()V": () => {
      },
      "exit(I)V": (t) => {
        t.jvm.halt("exit");
        t.state = DEAD;
        return BLOCK;
      }
    }
  };
  var threadCounter = 0;
  function threadPeer(self, target, name) {
    self.n = { target, name: name ?? `Thread-${threadCounter++}`, started: false, jthread: null, priority: 5 };
  }
  var threadClass = {
    name: "java/lang/Thread",
    interfaces: ["java/lang/Runnable"],
    fields: { "MIN_PRIORITY:I": 1, "NORM_PRIORITY:I": 5, "MAX_PRIORITY:I": 10 },
    methods: {
      "<init>()V": (_t, [self]) => threadPeer(self, null, null),
      "<init>(Ljava/lang/Runnable;)V": (_t, [self, r]) => threadPeer(self, r, null),
      "<init>(Ljava/lang/String;)V": (_t, [self, name]) => threadPeer(self, null, name),
      "<init>(Ljava/lang/Runnable;Ljava/lang/String;)V": (_t, [self, r, name]) => threadPeer(self, r, name),
      "run()V": (t, [self]) => {
        const target = self.n?.target;
        if (!target) return;
        const m = t.jvm.findVirtual(t.jvm.classOf(target), "run()V");
        if (!m) return;
        t.jvm.pushCall(t, m, [target]);
        return INVOKED;
      },
      "start()V": (t, [self]) => {
        const jvm = t.jvm;
        if (!self.n) threadPeer(self, null, null);
        if (self.n.started) throw jvm.throwable("java/lang/IllegalThreadStateException");
        self.n.started = true;
        jvm.startThread(self.n.name, (jt) => {
          jt.javaThread = self;
          self.n.jthread = jt;
          const run = jvm.findVirtual(self.cls, "run()V");
          if (run.impl) {
            const target = self.n.target;
            const m = target ? jvm.findVirtual(jvm.classOf(target), "run()V") : null;
            if (m) jvm.pushCall(jt, m, [target]);
          } else {
            jvm.pushCall(jt, run, [self]);
          }
        });
      },
      "isAlive()Z": (_t, [self]) => !!self.n?.jthread && self.n.jthread.state !== DEAD,
      "join()V": (t, [self]) => {
        const other = self.n?.jthread ?? null;
        if (!other || other.state === DEAD) return;
        t.state = WAITING;
        t.condition = () => other.state === DEAD;
        return BLOCK;
      },
      "setPriority(I)V": (t, [self, p]) => {
        if (p < 1 || p > 10) throw t.jvm.throwable("java/lang/IllegalArgumentException");
        self.n.priority = p;
      },
      "getPriority()I": (_t, [self]) => self.n?.priority ?? 5,
      "getName()Ljava/lang/String;": (_t, [self]) => self.n?.name ?? "Thread",
      "interrupt()V": (_t, [self]) => {
        const jt = self.n?.jthread ?? null;
        if (jt) {
          jt.interrupted = true;
          if (jt.state === SLEEPING) jt.wakeAt = 0;
        }
      },
      "toString()Ljava/lang/String;": (_t, [self]) => `Thread[${self.n?.name},${self.n?.priority}]`
    },
    statics: {
      "sleep(J)V": (t, [ms]) => {
        if (ms < 0n) throw t.jvm.throwable("java/lang/IllegalArgumentException", "timeout value is negative");
        t.state = SLEEPING;
        t.wakeAt = performance.now() + Number(ms);
        return BLOCK;
      },
      "yield()V": (t) => {
        t.state = SLEEPING;
        t.wakeAt = 0;
        return BLOCK;
      },
      "currentThread()Ljava/lang/Thread;": (t) => {
        if (!t.javaThread) {
          const obj = new JObject(t.jvm.loadClass("java/lang/Thread"));
          threadPeer(obj, null, t.name);
          obj.n.started = true;
          obj.n.jthread = t;
          t.javaThread = obj;
        }
        return t.javaThread;
      },
      "activeCount()I": (t) => t.jvm.threads.filter((x) => x.state !== DEAD).length
    }
  };
  var throwableClass = {
    name: "java/lang/Throwable",
    methods: {
      "<init>()V": (t, [self]) => {
        self.n = { message: null, trace: t.jvm.captureTrace(t) };
      },
      "<init>(Ljava/lang/String;)V": (t, [self, message]) => {
        self.n = { message, trace: t.jvm.captureTrace(t) };
      },
      "getMessage()Ljava/lang/String;": (_t, [self]) => self.n?.message ?? null,
      "toString()Ljava/lang/String;": (t, [self]) => {
        const m = t.jvm.findVirtual(self.cls, "getMessage()Ljava/lang/String;");
        const message = m ? t.jvm.invokeSync(t, m, [self]) : null;
        return `${javaName(self.cls.name)}${message !== null ? `: ${String(message)}` : ""}`;
      },
      "printStackTrace()V": (t, [self]) => {
        t.jvm.host.log("warn", t.jvm.describeThrowable(self));
      }
    }
  };
  var THROWABLES = [
    ["java/lang/Exception", "java/lang/Throwable"],
    ["java/lang/Error", "java/lang/Throwable"],
    ["java/lang/RuntimeException", "java/lang/Exception"],
    ["java/lang/ArithmeticException", "java/lang/RuntimeException"],
    ["java/lang/ArrayStoreException", "java/lang/RuntimeException"],
    ["java/lang/ClassCastException", "java/lang/RuntimeException"],
    ["java/lang/IllegalArgumentException", "java/lang/RuntimeException"],
    ["java/lang/IllegalThreadStateException", "java/lang/IllegalArgumentException"],
    ["java/lang/NumberFormatException", "java/lang/IllegalArgumentException"],
    ["java/lang/IllegalMonitorStateException", "java/lang/RuntimeException"],
    ["java/lang/IllegalStateException", "java/lang/RuntimeException"],
    ["java/lang/IndexOutOfBoundsException", "java/lang/RuntimeException"],
    ["java/lang/ArrayIndexOutOfBoundsException", "java/lang/IndexOutOfBoundsException"],
    ["java/lang/StringIndexOutOfBoundsException", "java/lang/IndexOutOfBoundsException"],
    ["java/lang/NegativeArraySizeException", "java/lang/RuntimeException"],
    ["java/lang/NullPointerException", "java/lang/RuntimeException"],
    ["java/lang/SecurityException", "java/lang/RuntimeException"],
    ["java/lang/UnsupportedOperationException", "java/lang/RuntimeException"],
    ["java/lang/ClassNotFoundException", "java/lang/Exception"],
    ["java/lang/InstantiationException", "java/lang/Exception"],
    ["java/lang/IllegalAccessException", "java/lang/Exception"],
    ["java/lang/InterruptedException", "java/lang/Exception"],
    ["java/lang/CloneNotSupportedException", "java/lang/Exception"],
    ["java/lang/VirtualMachineError", "java/lang/Error"],
    ["java/lang/OutOfMemoryError", "java/lang/VirtualMachineError"],
    ["java/lang/StackOverflowError", "java/lang/VirtualMachineError"],
    ["java/lang/InternalError", "java/lang/VirtualMachineError"],
    ["java/lang/LinkageError", "java/lang/Error"],
    ["java/lang/NoClassDefFoundError", "java/lang/LinkageError"],
    ["java/lang/ExceptionInInitializerError", "java/lang/LinkageError"],
    ["java/lang/UnsatisfiedLinkError", "java/lang/LinkageError"],
    ["java/lang/VerifyError", "java/lang/LinkageError"],
    ["java/lang/IncompatibleClassChangeError", "java/lang/LinkageError"],
    ["java/lang/NoSuchFieldError", "java/lang/IncompatibleClassChangeError"],
    ["java/lang/NoSuchMethodError", "java/lang/IncompatibleClassChangeError"],
    ["java/lang/AbstractMethodError", "java/lang/IncompatibleClassChangeError"],
    ["java/lang/InstantiationError", "java/lang/IncompatibleClassChangeError"],
    ["java/util/NoSuchElementException", "java/lang/RuntimeException"],
    ["java/util/EmptyStackException", "java/lang/RuntimeException"],
    ["java/io/IOException", "java/lang/Exception"],
    ["java/io/EOFException", "java/io/IOException"],
    ["java/io/InterruptedIOException", "java/io/IOException"],
    ["java/io/UnsupportedEncodingException", "java/io/IOException"],
    ["java/io/UTFDataFormatException", "java/io/IOException"],
    ["javax/microedition/midlet/MIDletStateChangeException", "java/lang/Exception"],
    ["javax/microedition/rms/RecordStoreException", "java/lang/Exception"],
    ["javax/microedition/rms/RecordStoreNotFoundException", "javax/microedition/rms/RecordStoreException"],
    ["javax/microedition/rms/RecordStoreFullException", "javax/microedition/rms/RecordStoreException"],
    ["javax/microedition/rms/RecordStoreNotOpenException", "javax/microedition/rms/RecordStoreException"],
    ["javax/microedition/rms/InvalidRecordIDException", "javax/microedition/rms/RecordStoreException"],
    ["javax/microedition/media/MediaException", "java/lang/Exception"]
  ];
  var langNatives = [
    objectClass,
    classClass,
    stringClass,
    stringBufferClass("java/lang/StringBuffer"),
    stringBufferClass("java/lang/StringBuilder"),
    integerClass,
    longClass,
    shortClass,
    byteClass,
    booleanClass,
    characterClass,
    floatClass,
    doubleClass,
    mathClass,
    systemClass,
    runtimeClass,
    threadClass,
    { name: "java/lang/Runnable", flags: ACC_INTERFACE | ACC_ABSTRACT },
    throwableClass,
    ...THROWABLES.map(([name, sup]) => ({ name, super: sup }))
  ];

  // work/arc-alt/j2me-web-main/src/jvm/interpreter.ts
  var PRIMITIVE_ARRAY = { 4: "[Z", 5: "[C", 6: "[F", 7: "[D", 8: "[B", 9: "[S", 10: "[I", 11: "[J" };
  var INT_MAX2 = 2147483647;
  var INT_MIN2 = -2147483648;
  var LONG_MAX = 9223372036854775807n;
  var LONG_MIN = -9223372036854775808n;
  function s4(code, p) {
    return code[p] << 24 | code[p + 1] << 16 | code[p + 2] << 8 | code[p + 3];
  }
  function toInt(v) {
    if (v !== v) return 0;
    if (v >= INT_MAX2) return INT_MAX2;
    if (v <= INT_MIN2) return INT_MIN2;
    return v | 0;
  }
  function toLong(v) {
    if (v !== v) return 0n;
    if (v >= 9223372036854776e3) return LONG_MAX;
    if (v <= -9223372036854776e3) return LONG_MIN;
    return BigInt(Math.trunc(v));
  }
  function fcmp(a, b, nanResult) {
    if (a > b) return 1;
    if (a < b) return -1;
    if (a === b) return 0;
    return nanResult;
  }
  function arrayCheck(jvm, arr, index) {
    if (arr === null) throw jvm.npe("array is null");
    if (index >>> 0 >= arr.d.length) {
      throw jvm.throwable("java/lang/ArrayIndexOutOfBoundsException", String(index));
    }
    return arr;
  }
  function multiArray(jvm, type, counts, depth) {
    const len = counts[depth];
    if (len < 0) throw jvm.throwable("java/lang/NegativeArraySizeException", String(len));
    const arr = newArray(type, len);
    if (depth + 1 < counts.length) {
      const sub = type.slice(1);
      const data = arr.d;
      for (let i = 0; i < len; i++) data[i] = multiArray(jvm, sub, counts, depth + 1);
    }
    return arr;
  }
  var CONTINUE = 0;
  var LEAVE = 1;
  var RETRY = 2;
  function invoke(t, jvm, frame, m, base, pc, opPc) {
    const stack = frame.stack;
    frame.pc = pc;
    frame.opPc = opPc;
    if (m.impl !== null) {
      const args = [];
      for (let i = base; i < stack.length; i++) {
        const v = stack[i];
        if (v !== TOP) args.push(v);
      }
      stack.length = base;
      const r = m.impl(t, args);
      if (r === BLOCK || r === INVOKED) return LEAVE;
      if (m.retSlots !== 0) {
        let v;
        if (r === void 0) v = m.ret[0] === "L" || m.ret[0] === "[" ? null : m.ret === "J" ? 0n : 0;
        else if (typeof r === "boolean") v = r ? 1 : 0;
        else v = r;
        stack.push(v);
        if (m.retSlots === 2) stack.push(TOP);
      }
      return t.state !== RUNNABLE || t.frames[t.frames.length - 1] !== frame ? LEAVE : CONTINUE;
    }
    if (m.code === null) {
      throw jvm.throwable("java/lang/AbstractMethodError", `${m.cls.name}.${m.key}`);
    }
    let lock = null;
    if (m.flags & ACC_SYNCHRONIZED) {
      lock = jvm.monitorOf(m.isStatic ? jvm.classObject(m.cls) : stack[base]);
      if (!jvm.tryEnter(t, lock)) return RETRY;
    }
    const callee = new Frame(m);
    callee.lock = lock;
    const locals = callee.locals;
    for (let i = base, j = 0; i < stack.length; i++, j++) locals[j] = stack[i];
    stack.length = base;
    t.frames.push(callee);
    return LEAVE;
  }
  function initString(t, frame, desc, base) {
    const stack = frame.stack;
    const placeholder = stack[base];
    const args = [];
    for (let i = base + 1; i < stack.length; i++) if (stack[i] !== TOP) args.push(stack[i]);
    stack.length = base;
    const value = constructString(t, desc, args);
    for (let i = 0; i < stack.length; i++) if (stack[i] === placeholder) stack[i] = value;
    const locals = frame.locals;
    for (let i = 0; i < locals.length; i++) if (locals[i] === placeholder) locals[i] = value;
  }
  function execute(t, budget) {
    const jvm = t.jvm;
    while (budget > 0 && t.state === RUNNABLE && t.frames.length > 0) {
      const frame = t.frames[t.frames.length - 1];
      const method = frame.method;
      const code = method.code.code;
      const cls = method.cls;
      const cp = cls.cf.cp;
      const cache3 = cls.cpCache;
      const stack = frame.stack;
      const locals = frame.locals;
      let pc = frame.pc;
      let opPc = pc;
      try {
        run: while (budget-- > 0) {
          opPc = pc;
          const op = code[pc++];
          switch (op) {
            case 0:
              break;
            case 1:
              stack.push(null);
              break;
            case 2:
            case 3:
            case 4:
            case 5:
            case 6:
            case 7:
            case 8:
              stack.push(op - 3);
              break;
            case 9:
              stack.push(0n, TOP);
              break;
            case 10:
              stack.push(1n, TOP);
              break;
            case 11:
            case 12:
            case 13:
              stack.push(op - 11);
              break;
            case 14:
            case 15:
              stack.push(op - 14, TOP);
              break;
            case 16:
              stack.push(code[pc++] << 24 >> 24);
              break;
            case 17:
              stack.push(code[pc] << 24 >> 16 | code[pc + 1]);
              pc += 2;
              break;
            case 18:
              stack.push(jvm.loadConstant(cls, code[pc++]));
              break;
            case 19:
              stack.push(jvm.loadConstant(cls, code[pc] << 8 | code[pc + 1]));
              pc += 2;
              break;
            case 20:
              stack.push(cp.values[code[pc] << 8 | code[pc + 1]], TOP);
              pc += 2;
              break;
            case 21:
            case 23:
            case 25:
              stack.push(locals[code[pc++]]);
              break;
            case 22:
            case 24:
              stack.push(locals[code[pc++]], TOP);
              break;
            case 26:
            case 27:
            case 28:
            case 29:
              stack.push(locals[op - 26]);
              break;
            case 30:
            case 31:
            case 32:
            case 33:
              stack.push(locals[op - 30], TOP);
              break;
            case 34:
            case 35:
            case 36:
            case 37:
              stack.push(locals[op - 34]);
              break;
            case 38:
            case 39:
            case 40:
            case 41:
              stack.push(locals[op - 38], TOP);
              break;
            case 42:
            case 43:
            case 44:
            case 45:
              stack.push(locals[op - 42]);
              break;
            case 46:
            case 48:
            case 50:
            case 51:
            case 52:
            case 53: {
              const i = stack.pop();
              const a = arrayCheck(jvm, stack.pop(), i);
              stack.push(a.d[i]);
              break;
            }
            case 47:
            case 49: {
              const i = stack.pop();
              const a = arrayCheck(jvm, stack.pop(), i);
              stack.push(a.d[i], TOP);
              break;
            }
            case 54:
            case 56:
            case 58:
              locals[code[pc++]] = stack.pop();
              break;
            case 55:
            case 57: {
              stack.pop();
              const idx = code[pc++];
              locals[idx] = stack.pop();
              locals[idx + 1] = TOP;
              break;
            }
            case 59:
            case 60:
            case 61:
            case 62:
              locals[op - 59] = stack.pop();
              break;
            case 63:
            case 64:
            case 65:
            case 66:
              stack.pop();
              locals[op - 63] = stack.pop();
              locals[op - 63 + 1] = TOP;
              break;
            case 67:
            case 68:
            case 69:
            case 70:
              locals[op - 67] = stack.pop();
              break;
            case 71:
            case 72:
            case 73:
            case 74:
              stack.pop();
              locals[op - 71] = stack.pop();
              locals[op - 71 + 1] = TOP;
              break;
            case 75:
            case 76:
            case 77:
            case 78:
              locals[op - 75] = stack.pop();
              break;
            case 79:
            case 81:
            case 83:
            case 84:
            case 85:
            case 86: {
              const v = stack.pop();
              const i = stack.pop();
              const a = arrayCheck(jvm, stack.pop(), i);
              a.d[i] = v;
              break;
            }
            case 80:
            case 82: {
              stack.pop();
              const v = stack.pop();
              const i = stack.pop();
              const a = arrayCheck(jvm, stack.pop(), i);
              a.d[i] = v;
              break;
            }
            case 87:
              stack.pop();
              break;
            case 88:
              stack.length -= 2;
              break;
            case 89:
              stack.push(stack[stack.length - 1]);
              break;
            case 90: {
              const v1 = stack.pop();
              const v2 = stack.pop();
              stack.push(v1, v2, v1);
              break;
            }
            case 91: {
              const v1 = stack.pop();
              const v2 = stack.pop();
              const v3 = stack.pop();
              stack.push(v1, v3, v2, v1);
              break;
            }
            case 92: {
              const n = stack.length;
              stack.push(stack[n - 2], stack[n - 1]);
              break;
            }
            case 93: {
              const v1 = stack.pop();
              const v2 = stack.pop();
              const v3 = stack.pop();
              stack.push(v2, v1, v3, v2, v1);
              break;
            }
            case 94: {
              const v1 = stack.pop();
              const v2 = stack.pop();
              const v3 = stack.pop();
              const v4 = stack.pop();
              stack.push(v2, v1, v4, v3, v2, v1);
              break;
            }
            case 95: {
              const v1 = stack.pop();
              const v2 = stack.pop();
              stack.push(v1, v2);
              break;
            }
            // ---- int arithmetic
            case 96: {
              const b = stack.pop();
              const n = stack.length - 1;
              stack[n] = stack[n] + b | 0;
              break;
            }
            case 100: {
              const b = stack.pop();
              const n = stack.length - 1;
              stack[n] = stack[n] - b | 0;
              break;
            }
            case 104: {
              const b = stack.pop();
              const n = stack.length - 1;
              stack[n] = Math.imul(stack[n], b);
              break;
            }
            case 108: {
              const b = stack.pop();
              if (b === 0) throw jvm.throwable("java/lang/ArithmeticException", "/ by zero");
              const n = stack.length - 1;
              stack[n] = stack[n] / b | 0;
              break;
            }
            case 112: {
              const b = stack.pop();
              if (b === 0) throw jvm.throwable("java/lang/ArithmeticException", "/ by zero");
              const n = stack.length - 1;
              stack[n] = stack[n] % b | 0;
              break;
            }
            case 116: {
              const n = stack.length - 1;
              stack[n] = -stack[n] | 0;
              break;
            }
            case 120: {
              const b = stack.pop();
              const n = stack.length - 1;
              stack[n] = stack[n] << b;
              break;
            }
            case 122: {
              const b = stack.pop();
              const n = stack.length - 1;
              stack[n] = stack[n] >> b;
              break;
            }
            case 124: {
              const b = stack.pop();
              const n = stack.length - 1;
              stack[n] = stack[n] >>> b | 0;
              break;
            }
            case 126: {
              const b = stack.pop();
              const n = stack.length - 1;
              stack[n] = stack[n] & b;
              break;
            }
            case 128: {
              const b = stack.pop();
              const n = stack.length - 1;
              stack[n] = stack[n] | b;
              break;
            }
            case 130: {
              const b = stack.pop();
              const n = stack.length - 1;
              stack[n] = stack[n] ^ b;
              break;
            }
            // ---- long arithmetic (value, TOP pairs)
            case 97:
            case 101:
            case 105:
            case 109:
            case 113:
            case 127:
            case 129:
            case 131: {
              stack.pop();
              const b = stack.pop();
              const n = stack.length - 2;
              const a = stack[n];
              let r;
              switch (op) {
                case 97:
                  r = a + b;
                  break;
                case 101:
                  r = a - b;
                  break;
                case 105:
                  r = a * b;
                  break;
                case 109:
                  if (b === 0n) throw jvm.throwable("java/lang/ArithmeticException", "/ by zero");
                  r = a / b;
                  break;
                case 113:
                  if (b === 0n) throw jvm.throwable("java/lang/ArithmeticException", "/ by zero");
                  r = a % b;
                  break;
                case 127:
                  r = a & b;
                  break;
                case 129:
                  r = a | b;
                  break;
                default:
                  r = a ^ b;
                  break;
              }
              stack[n] = BigInt.asIntN(64, r);
              break;
            }
            case 117: {
              const n = stack.length - 2;
              stack[n] = BigInt.asIntN(64, -stack[n]);
              break;
            }
            case 121:
            case 123:
            case 125: {
              const s = BigInt(stack.pop() & 63);
              const n = stack.length - 2;
              const a = stack[n];
              stack[n] = op === 121 ? BigInt.asIntN(64, a << s) : op === 123 ? a >> s : BigInt.asIntN(64, BigInt.asUintN(64, a) >> s);
              break;
            }
            // ---- float arithmetic
            case 98: {
              const b = stack.pop();
              const n = stack.length - 1;
              stack[n] = Math.fround(stack[n] + b);
              break;
            }
            case 102: {
              const b = stack.pop();
              const n = stack.length - 1;
              stack[n] = Math.fround(stack[n] - b);
              break;
            }
            case 106: {
              const b = stack.pop();
              const n = stack.length - 1;
              stack[n] = Math.fround(stack[n] * b);
              break;
            }
            case 110: {
              const b = stack.pop();
              const n = stack.length - 1;
              stack[n] = Math.fround(stack[n] / b);
              break;
            }
            case 114: {
              const b = stack.pop();
              const n = stack.length - 1;
              stack[n] = Math.fround(stack[n] % b);
              break;
            }
            case 118: {
              const n = stack.length - 1;
              stack[n] = -stack[n];
              break;
            }
            // ---- double arithmetic
            case 99:
            case 103:
            case 107:
            case 111:
            case 115: {
              stack.pop();
              const b = stack.pop();
              const n = stack.length - 2;
              const a = stack[n];
              stack[n] = op === 99 ? a + b : op === 103 ? a - b : op === 107 ? a * b : op === 111 ? a / b : a % b;
              break;
            }
            case 119: {
              const n = stack.length - 2;
              stack[n] = -stack[n];
              break;
            }
            case 132: {
              const idx = code[pc];
              locals[idx] = locals[idx] + (code[pc + 1] << 24 >> 24) | 0;
              pc += 2;
              break;
            }
            // ---- conversions
            case 133: {
              const n = stack.length - 1;
              stack[n] = BigInt(stack[n]);
              stack.push(TOP);
              break;
            }
            // i2l
            case 134: {
              const n = stack.length - 1;
              stack[n] = Math.fround(stack[n]);
              break;
            }
            // i2f
            case 135:
              stack.push(TOP);
              break;
            // i2d
            case 136: {
              stack.pop();
              const n = stack.length - 1;
              stack[n] = Number(BigInt.asIntN(32, stack[n]));
              break;
            }
            // l2i
            case 137: {
              stack.pop();
              const n = stack.length - 1;
              stack[n] = Math.fround(Number(stack[n]));
              break;
            }
            // l2f
            case 138: {
              const n = stack.length - 2;
              stack[n] = Number(stack[n]);
              break;
            }
            // l2d
            case 139: {
              const n = stack.length - 1;
              stack[n] = toInt(stack[n]);
              break;
            }
            // f2i
            case 140: {
              const n = stack.length - 1;
              stack[n] = toLong(stack[n]);
              stack.push(TOP);
              break;
            }
            // f2l
            case 141:
              stack.push(TOP);
              break;
            // f2d
            case 142: {
              stack.pop();
              const n = stack.length - 1;
              stack[n] = toInt(stack[n]);
              break;
            }
            // d2i
            case 143: {
              const n = stack.length - 2;
              stack[n] = toLong(stack[n]);
              break;
            }
            // d2l
            case 144: {
              stack.pop();
              const n = stack.length - 1;
              stack[n] = Math.fround(stack[n]);
              break;
            }
            // d2f
            case 145: {
              const n = stack.length - 1;
              stack[n] = stack[n] << 24 >> 24;
              break;
            }
            // i2b
            case 146: {
              const n = stack.length - 1;
              stack[n] = stack[n] & 65535;
              break;
            }
            // i2c
            case 147: {
              const n = stack.length - 1;
              stack[n] = stack[n] << 16 >> 16;
              break;
            }
            // i2s
            // ---- comparisons
            case 148: {
              stack.pop();
              const b = stack.pop();
              stack.pop();
              const a = stack.pop();
              stack.push(a < b ? -1 : a > b ? 1 : 0);
              break;
            }
            case 149:
            case 150: {
              const b = stack.pop();
              const a = stack.pop();
              stack.push(fcmp(a, b, op === 149 ? -1 : 1));
              break;
            }
            case 151:
            case 152: {
              stack.pop();
              const b = stack.pop();
              stack.pop();
              const a = stack.pop();
              stack.push(fcmp(a, b, op === 151 ? -1 : 1));
              break;
            }
            // ---- branches
            case 153:
            case 154:
            case 155:
            case 156:
            case 157:
            case 158: {
              const v = stack.pop();
              const taken = op === 153 ? v === 0 : op === 154 ? v !== 0 : op === 155 ? v < 0 : op === 156 ? v >= 0 : op === 157 ? v > 0 : v <= 0;
              pc = taken ? opPc + (code[pc] << 24 >> 16 | code[pc + 1]) : pc + 2;
              break;
            }
            case 159:
            case 160:
            case 161:
            case 162:
            case 163:
            case 164: {
              const b = stack.pop();
              const a = stack.pop();
              const taken = op === 159 ? a === b : op === 160 ? a !== b : op === 161 ? a < b : op === 162 ? a >= b : op === 163 ? a > b : a <= b;
              pc = taken ? opPc + (code[pc] << 24 >> 16 | code[pc + 1]) : pc + 2;
              break;
            }
            case 165:
            case 166: {
              const b = stack.pop();
              const a = stack.pop();
              const taken = op === 165 ? a === b : a !== b;
              pc = taken ? opPc + (code[pc] << 24 >> 16 | code[pc + 1]) : pc + 2;
              break;
            }
            case 198:
            case 199: {
              const v = stack.pop();
              const taken = op === 198 ? v === null : v !== null;
              pc = taken ? opPc + (code[pc] << 24 >> 16 | code[pc + 1]) : pc + 2;
              break;
            }
            case 167:
              pc = opPc + (code[pc] << 24 >> 16 | code[pc + 1]);
              break;
            case 168:
              stack.push(opPc + 3);
              pc = opPc + (code[pc] << 24 >> 16 | code[pc + 1]);
              break;
            case 169:
              pc = locals[code[pc]];
              break;
            case 200:
              pc = opPc + s4(code, pc);
              break;
            case 201:
              stack.push(opPc + 5);
              pc = opPc + s4(code, pc);
              break;
            case 170: {
              const p = opPc + 4 & ~3;
              const key = stack.pop();
              const low = s4(code, p + 4);
              const high = s4(code, p + 8);
              pc = opPc + (key < low || key > high ? s4(code, p) : s4(code, p + 12 + (key - low) * 4));
              break;
            }
            case 171: {
              const p = opPc + 4 & ~3;
              const key = stack.pop();
              let target = s4(code, p);
              let lo = 0;
              let hi = s4(code, p + 4) - 1;
              while (lo <= hi) {
                const mid = lo + hi >> 1;
                const match = s4(code, p + 8 + mid * 8);
                if (key === match) {
                  target = s4(code, p + 12 + mid * 8);
                  break;
                }
                if (key < match) hi = mid - 1;
                else lo = mid + 1;
              }
              pc = opPc + target;
              break;
            }
            // ---- returns
            case 172:
            case 173:
            case 174:
            case 175:
            case 176:
            case 177: {
              let value = null;
              const wide = op === 173 || op === 175;
              if (op !== 177) {
                if (wide) stack.pop();
                value = stack.pop();
              }
              t.frames.pop();
              if (frame.lock) jvm.monitorExit(t, frame.lock);
              if (frame.onReturn) frame.onReturn(value);
              if (frame.syncBoundary) {
                t.syncResult = value;
                return;
              }
              if (op !== 177 && t.frames.length > 0) {
                const caller = t.frames[t.frames.length - 1].stack;
                caller.push(value);
                if (wide) caller.push(TOP);
              }
              break run;
            }
            // ---- fields
            case 178:
            case 179: {
              const idx = code[pc] << 8 | code[pc + 1];
              pc += 2;
              let ref = cache3[idx];
              if (ref === void 0) cache3[idx] = ref = jvm.resolveStaticField(cls, idx);
              const decl = ref.cls;
              if (decl.initState !== 2 && !jvm.ensureInit(t, decl)) {
                pc = opPc;
                break run;
              }
              if (op === 178) {
                stack.push(decl.statics[ref.slot]);
                if (ref.wide) stack.push(TOP);
              } else {
                if (ref.wide) stack.pop();
                decl.statics[ref.slot] = stack.pop();
              }
              break;
            }
            case 180: {
              const idx = code[pc] << 8 | code[pc + 1];
              pc += 2;
              let slot = cache3[idx];
              if (slot === void 0) cache3[idx] = slot = jvm.resolveInstanceField(cls, idx);
              const n = stack.length - 1;
              const obj = stack[n];
              if (obj === null) throw jvm.npe("getfield on null");
              stack[n] = obj.f[slot >> 1];
              if (slot & 1) stack.push(TOP);
              break;
            }
            case 181: {
              const idx = code[pc] << 8 | code[pc + 1];
              pc += 2;
              let slot = cache3[idx];
              if (slot === void 0) cache3[idx] = slot = jvm.resolveInstanceField(cls, idx);
              if (slot & 1) stack.pop();
              const value = stack.pop();
              const obj = stack.pop();
              if (obj === null) throw jvm.npe("putfield on null");
              obj.f[slot >> 1] = value;
              break;
            }
            // ---- invocations
            case 182:
            case 185: {
              const idx = code[pc] << 8 | code[pc + 1];
              pc += op === 185 ? 4 : 2;
              const ref = jvm.resolveMethodRef(cls, idx);
              const base = stack.length - ref.argSlots - 1;
              const receiver = stack[base];
              if (receiver === null) throw jvm.npe(`${ref.name}() on null`);
              const target = jvm.findVirtual(jvm.classOf(receiver), ref.key);
              if (target === null) throw jvm.throwable("java/lang/AbstractMethodError", `${jvm.classOf(receiver).name}.${ref.key}`);
              const r = invoke(t, jvm, frame, target, base, pc, opPc);
              if (r !== CONTINUE) {
                if (r === RETRY) pc = opPc;
                break run;
              }
              break;
            }
            case 183: {
              const idx = code[pc] << 8 | code[pc + 1];
              pc += 2;
              const ref = jvm.resolveMethodRef(cls, idx);
              if (ref.name === "<init>" && ref.className === "java/lang/String") {
                initString(t, frame, ref.key.slice(6), stack.length - ref.argSlots - 1);
                break;
              }
              const m = jvm.resolveDirect(ref);
              const base = stack.length - m.argSlots - 1;
              if (stack[base] === null) throw jvm.npe(`${m.name}() on null`);
              const r = invoke(t, jvm, frame, m, base, pc, opPc);
              if (r !== CONTINUE) {
                if (r === RETRY) pc = opPc;
                break run;
              }
              break;
            }
            case 184: {
              const idx = code[pc] << 8 | code[pc + 1];
              pc += 2;
              const m = jvm.resolveDirect(jvm.resolveMethodRef(cls, idx));
              if (m.cls.initState !== 2 && !jvm.ensureInit(t, m.cls)) {
                pc = opPc;
                break run;
              }
              const r = invoke(t, jvm, frame, m, stack.length - m.argSlots, pc, opPc);
              if (r !== CONTINUE) {
                if (r === RETRY) pc = opPc;
                break run;
              }
              break;
            }
            case 186:
              throw jvm.throwable("java/lang/VerifyError", "invokedynamic is not supported");
            // ---- objects and arrays
            case 187: {
              const idx = code[pc] << 8 | code[pc + 1];
              pc += 2;
              let c = cache3[idx];
              if (c === void 0) cache3[idx] = c = jvm.loadClass(cpClassName(cp, idx));
              if (c.initState !== 2 && !jvm.ensureInit(t, c)) {
                pc = opPc;
                break run;
              }
              if (c === jvm.stringClass) {
                stack.push(new UninitString());
              } else {
                if (c.flags & (ACC_ABSTRACT | ACC_INTERFACE)) throw jvm.throwable("java/lang/InstantiationError", c.name);
                stack.push(new JObject(c));
              }
              break;
            }
            case 188: {
              const type = PRIMITIVE_ARRAY[code[pc++]];
              const len = stack.pop();
              if (len < 0) throw jvm.throwable("java/lang/NegativeArraySizeException", String(len));
              stack.push(newArray(type, len));
              break;
            }
            case 189: {
              const name = cpClassName(cp, code[pc] << 8 | code[pc + 1]);
              pc += 2;
              const len = stack.pop();
              if (len < 0) throw jvm.throwable("java/lang/NegativeArraySizeException", String(len));
              stack.push(newArray(name[0] === "[" ? "[" + name : `[L${name};`, len));
              break;
            }
            case 197: {
              const type = cpClassName(cp, code[pc] << 8 | code[pc + 1]);
              const dims = code[pc + 2];
              pc += 3;
              const counts = stack.splice(stack.length - dims, dims);
              stack.push(multiArray(jvm, type, counts, 0));
              break;
            }
            case 190: {
              const a = stack.pop();
              if (a === null) throw jvm.npe("arraylength on null");
              stack.push(a.d.length);
              break;
            }
            case 191: {
              const ex = stack.pop();
              if (ex === null) throw jvm.npe("throw null");
              throw new JavaThrow(ex);
            }
            case 192: {
              const v = stack[stack.length - 1];
              const name = cpClassName(cp, code[pc] << 8 | code[pc + 1]);
              pc += 2;
              if (v !== null && !jvm.isInstance(v, name)) {
                throw jvm.throwable("java/lang/ClassCastException", `${jvm.classOf(v).name} cannot be cast to ${name}`);
              }
              break;
            }
            case 193: {
              const v = stack.pop();
              const name = cpClassName(cp, code[pc] << 8 | code[pc + 1]);
              pc += 2;
              stack.push(jvm.isInstance(v, name) ? 1 : 0);
              break;
            }
            case 194: {
              const v = stack[stack.length - 1];
              if (!jvm.tryEnter(t, jvm.monitorOf(v))) {
                pc = opPc;
                break run;
              }
              stack.pop();
              break;
            }
            case 195:
              jvm.monitorExit(t, jvm.monitorOf(stack.pop()));
              break;
            case 196: {
              const op2 = code[pc];
              const idx = code[pc + 1] << 8 | code[pc + 2];
              if (op2 === 132) {
                locals[idx] = locals[idx] + (code[pc + 3] << 24 >> 16 | code[pc + 4]) | 0;
                pc += 5;
                break;
              }
              pc += 3;
              switch (op2) {
                case 21:
                case 23:
                case 25:
                  stack.push(locals[idx]);
                  break;
                case 22:
                case 24:
                  stack.push(locals[idx], TOP);
                  break;
                case 54:
                case 56:
                case 58:
                  locals[idx] = stack.pop();
                  break;
                case 55:
                case 57:
                  stack.pop();
                  locals[idx] = stack.pop();
                  locals[idx + 1] = TOP;
                  break;
                case 169:
                  pc = locals[idx];
                  break;
                default:
                  throw jvm.throwable("java/lang/VerifyError", `Bad wide opcode 0x${op2.toString(16)}`);
              }
              break;
            }
            default:
              throw jvm.throwable("java/lang/VerifyError", `Unknown opcode 0x${op.toString(16)} in ${cls.name}.${method.key}`);
          }
        }
        frame.pc = pc;
      } catch (e) {
        if (!(e instanceof JavaThrow)) throw e;
        frame.pc = pc;
        frame.opPc = opPc;
        jvm.throwInThread(t, e.obj);
      }
    }
  }

  // work/arc-alt/j2me-web-main/src/jvm/jvm.ts
  var RuntimeClass = class {
    constructor(name) {
      this.name = name;
    }
    superClass = null;
    interfaces = [];
    flags = 0;
    cf = null;
    methods = /* @__PURE__ */ new Map();
    vcache = /* @__PURE__ */ new Map();
    fieldSlots = /* @__PURE__ */ new Map();
    fieldDefaults = [];
    staticSlots = /* @__PURE__ */ new Map();
    statics = [];
    /** 0 = not initialized, 1 = <clinit> running, 2 = initialized. */
    initState = 0;
    initThread = null;
    cpCache = [];
    classObject = null;
    assignable = /* @__PURE__ */ new Map();
    get isInterface() {
      return (this.flags & ACC_INTERFACE) !== 0;
    }
  };
  var Jvm = class {
    constructor(host, resources, natives) {
      this.host = host;
      this.resources = resources;
      for (const def of natives) this.nativeDefs.set(def.name, def);
      this.objectClass = this.loadClass("java/lang/Object");
      this.stringClass = this.loadClass("java/lang/String");
      this.eventThread = new JThread(this, "event", true);
      this.eventThread.state = IDLE;
      this.threads.push(this.eventThread);
      this.channel.port1.onmessage = () => {
        this.immediatePending = false;
        this.tick();
      };
    }
    classes = /* @__PURE__ */ new Map();
    nativeDefs = /* @__PURE__ */ new Map();
    threads = [];
    eventThread;
    events = [];
    stringMonitors = /* @__PURE__ */ new Map();
    nextHash = 194017;
    halted = false;
    /** Platform services attached by the player (display, storage, audio...). */
    platform = null;
    stringClass;
    objectClass;
    immediatePending = false;
    timer = null;
    channel = new MessageChannel();
    // ---------------------------------------------------------------------------------------------
    // Class loading
    loadClass(name) {
      const existing = this.classes.get(name);
      if (existing) return existing;
      if (name[0] === "[") return this.defineArrayClass(name);
      const def = this.nativeDefs.get(name);
      if (def) return this.defineNativeClass(def);
      const bytes = this.resources.get(name + ".class");
      if (bytes) return this.defineClass(parseClassFile(bytes));
      throw this.throwable("java/lang/NoClassDefFoundError", javaName(name));
    }
    hasClass(name) {
      return this.classes.has(name) || this.nativeDefs.has(name) || this.resources.has(name + ".class");
    }
    defineArrayClass(name) {
      const cls = new RuntimeClass(name);
      cls.superClass = this.objectClass;
      cls.initState = 2;
      this.classes.set(name, cls);
      return cls;
    }
    defineNativeClass(def) {
      const cls = new RuntimeClass(def.name);
      const superName = def.super === void 0 ? def.name === "java/lang/Object" ? null : "java/lang/Object" : def.super;
      cls.superClass = superName ? this.loadClass(superName) : null;
      cls.interfaces = (def.interfaces ?? []).map((i) => this.loadClass(i));
      cls.flags = def.flags ?? 0;
      cls.fieldDefaults = cls.superClass ? cls.superClass.fieldDefaults.slice() : [];
      const add = (key, impl, isStatic) => {
        const paren = key.indexOf("(");
        const name = key.slice(0, paren);
        const desc = key.slice(paren);
        const sig = parseMethodDescriptor(desc);
        cls.methods.set(key, {
          cls,
          name,
          desc,
          key,
          flags: isStatic ? ACC_STATIC : 0,
          isStatic,
          argSlots: sig.argSlots,
          params: sig.params,
          ret: sig.ret,
          retSlots: sig.retSlots,
          code: null,
          impl
        });
      };
      for (const [key, impl] of Object.entries(def.methods ?? {})) add(key, impl, false);
      for (const [key, impl] of Object.entries(def.statics ?? {})) add(key, impl, true);
      for (const [key, value] of Object.entries(def.fields ?? {})) {
        cls.staticSlots.set(key, cls.statics.length);
        cls.statics.push(value);
      }
      cls.initState = 2;
      this.classes.set(def.name, cls);
      def.onLoad?.(this, cls);
      return cls;
    }
    setStatic(cls, key, value) {
      const slot = cls.staticSlots.get(key);
      if (slot === void 0) throw new Error(`No static field ${cls.name}.${key}`);
      cls.statics[slot] = value;
    }
    defineClass(cf) {
      const cls = new RuntimeClass(cf.name);
      cls.cf = cf;
      cls.flags = cf.access;
      cls.superClass = cf.superName ? this.loadClass(cf.superName) : null;
      cls.interfaces = cf.interfaces.map((i) => this.loadClass(i));
      cls.fieldDefaults = cls.superClass ? cls.superClass.fieldDefaults.slice() : [];
      for (const field of cf.fields) {
        const key = `${field.name}:${field.desc}`;
        if (field.access & ACC_STATIC) {
          cls.staticSlots.set(key, cls.statics.length);
          cls.statics.push(field.constantValue ? this.constantValue(cf, field.constantValue) : defaultValue(field.desc));
        } else {
          cls.fieldSlots.set(key, cls.fieldDefaults.length);
          cls.fieldDefaults.push(defaultValue(field.desc));
        }
      }
      for (const m of cf.methods) {
        const sig = parseMethodDescriptor(m.desc);
        const method = {
          cls,
          name: m.name,
          desc: m.desc,
          key: m.name + m.desc,
          flags: m.access,
          isStatic: (m.access & ACC_STATIC) !== 0,
          argSlots: sig.argSlots,
          params: sig.params,
          ret: sig.ret,
          retSlots: sig.retSlots,
          code: m.code,
          impl: null
        };
        if (m.access & ACC_NATIVE) {
          method.impl = () => {
            throw this.throwable("java/lang/UnsatisfiedLinkError", `${javaName(cf.name)}.${m.name}${m.desc}`);
          };
        }
        cls.methods.set(method.key, method);
      }
      cls.cpCache = new Array(cf.cp.tags.length);
      this.classes.set(cf.name, cls);
      return cls;
    }
    constantValue(cf, index) {
      switch (cf.cp.tags[index]) {
        case CP_INTEGER:
        case CP_FLOAT:
        case CP_DOUBLE:
        case CP_LONG:
          return cf.cp.values[index];
        case CP_STRING:
          return cpString(cf.cp, index);
        default:
          return null;
      }
    }
    /** ldc / ldc_w constant (int, float, String or Class). */
    loadConstant(cls, index) {
      const cp = cls.cf.cp;
      switch (cp.tags[index]) {
        case CP_INTEGER:
        case CP_FLOAT:
          return cp.values[index];
        case CP_STRING:
          return cpString(cp, index);
        case CP_CLASS:
          return this.classObject(this.loadClass(cpClassName(cp, index)));
        default:
          throw this.throwable("java/lang/VerifyError", `Bad ldc constant #${index}`);
      }
    }
    /** Makes sure `cls` is initialized. Returns false if <clinit> frames were pushed (retry the instruction). */
    ensureInit(t, cls) {
      if (cls.initState === 2) return true;
      if (cls.initState === 1) {
        if (cls.initThread === t) return true;
        t.state = WAITING;
        t.condition = () => cls.initState === 2;
        return false;
      }
      if (cls.superClass && cls.superClass.initState !== 2 && !this.ensureInit(t, cls.superClass)) return false;
      const clinit = cls.methods.get("<clinit>()V");
      if (!clinit || !clinit.code) {
        cls.initState = 2;
        return true;
      }
      cls.initState = 1;
      cls.initThread = t;
      const frame = new Frame(clinit);
      const done = () => {
        cls.initState = 2;
        cls.initThread = null;
        this.wake();
      };
      frame.onReturn = done;
      frame.onUnwind = done;
      t.frames.push(frame);
      return false;
    }
    // ---------------------------------------------------------------------------------------------
    // Resolution
    resolveMethodRef(cls, index) {
      let ref = cls.cpCache[index];
      if (ref) return ref;
      const member = cpMemberRef(cls.cf.cp, index);
      const sig = parseMethodDescriptor(member.desc);
      ref = { className: member.className, name: member.name, key: member.name + member.desc, argSlots: sig.argSlots, resolved: null };
      cls.cpCache[index] = ref;
      return ref;
    }
    /** For invokestatic / invokespecial: method looked up from the referenced class upwards. */
    resolveDirect(ref) {
      if (ref.resolved) return ref.resolved;
      const owner = this.loadClass(ref.className);
      const method = this.findMethod(owner, ref.key);
      if (!method) throw this.throwable("java/lang/NoSuchMethodError", `${javaName(ref.className)}.${ref.key}`);
      ref.resolved = method;
      return method;
    }
    findMethod(cls, key) {
      for (let c = cls; c; c = c.superClass) {
        const m = c.methods.get(key);
        if (m) return m;
      }
      return null;
    }
    findVirtual(cls, key) {
      const cached = cls.vcache.get(key);
      if (cached !== void 0) return cached;
      let found = null;
      for (let c = cls; c; c = c.superClass) {
        const m = c.methods.get(key);
        if (m && !m.isStatic && (m.code || m.impl) && !(m.flags & ACC_ABSTRACT && !m.impl)) {
          found = m;
          break;
        }
      }
      cls.vcache.set(key, found);
      return found;
    }
    resolveStaticField(cls, index) {
      const member = cpMemberRef(cls.cf.cp, index);
      const key = `${member.name}:${member.desc}`;
      const owner = this.loadClass(member.className);
      const decl = this.findStaticDecl(owner, key);
      if (!decl) throw this.throwable("java/lang/NoSuchFieldError", `${javaName(member.className)}.${member.name}`);
      return { cls: decl, slot: decl.staticSlots.get(key), wide: slotSize(member.desc) === 2 };
    }
    findStaticDecl(cls, key) {
      if (cls.staticSlots.has(key)) return cls;
      for (const i of cls.interfaces) {
        const d = this.findStaticDecl(i, key);
        if (d) return d;
      }
      return cls.superClass ? this.findStaticDecl(cls.superClass, key) : null;
    }
    /** Returns slot * 2 + (wide ? 1 : 0). */
    resolveInstanceField(cls, index) {
      const member = cpMemberRef(cls.cf.cp, index);
      const key = `${member.name}:${member.desc}`;
      for (let c = this.loadClass(member.className); c; c = c.superClass) {
        const slot = c.fieldSlots.get(key);
        if (slot !== void 0) return slot * 2 + (slotSize(member.desc) === 2 ? 1 : 0);
      }
      throw this.throwable("java/lang/NoSuchFieldError", `${javaName(member.className)}.${member.name}`);
    }
    // ---------------------------------------------------------------------------------------------
    // Types
    classOf(value) {
      if (typeof value === "string") return this.stringClass;
      if (value instanceof JObject) return value.cls;
      if (value instanceof JArray) return this.loadClass(value.type);
      throw this.throwable("java/lang/NullPointerException");
    }
    classObject(cls) {
      if (!cls.classObject) {
        cls.classObject = new JObject(this.loadClass("java/lang/Class"));
        cls.classObject.n = cls;
      }
      return cls.classObject;
    }
    isInstance(value, typeName) {
      if (value === null) return false;
      if (typeof value === "string") return typeName === "java/lang/String" || typeName === "java/lang/Object";
      if (value instanceof JArray) return this.isArrayAssignable(value.type, typeName);
      if (value instanceof JObject) {
        if (typeName === "java/lang/Object") return true;
        if (!this.hasClass(typeName)) return false;
        return this.isSubclass(value.cls, this.loadClass(typeName));
      }
      return false;
    }
    isSubclass(cls, target) {
      if (cls === target) return true;
      const cached = cls.assignable.get(target);
      if (cached !== void 0) return cached;
      let result = false;
      if (cls.superClass && this.isSubclass(cls.superClass, target)) result = true;
      else for (const i of cls.interfaces) if (this.isSubclass(i, target)) {
        result = true;
        break;
      }
      cls.assignable.set(target, result);
      return result;
    }
    isArrayAssignable(src, dst) {
      if (src === dst || dst === "java/lang/Object") return true;
      if (dst[0] !== "[") return false;
      const s = src.slice(1);
      const d = dst.slice(1);
      if (d[0] === "[") return s[0] === "[" && this.isArrayAssignable(s, d);
      if (d[0] !== "L") return false;
      const dName = d.slice(1, -1);
      if (dName === "java/lang/Object") return s[0] === "L" || s[0] === "[";
      if (s[0] !== "L") return false;
      const sName = s.slice(1, -1);
      return this.hasClass(sName) && this.hasClass(dName) && this.isSubclass(this.loadClass(sName), this.loadClass(dName));
    }
    identityHash(value) {
      if (!value.hash) {
        this.nextHash = Math.imul(this.nextHash, 1103515245) + 12345 & 2147483647;
        value.hash = this.nextHash || 1;
      }
      return value.hash;
    }
    // ---------------------------------------------------------------------------------------------
    // Exceptions
    throwable(className, message = null) {
      const obj = new JObject(this.loadClass(className));
      obj.n = { message, trace: this.captureTrace(this.currentThread) };
      return new JavaThrow(obj);
    }
    npe(what) {
      return this.throwable("java/lang/NullPointerException", what ?? null);
    }
    currentThread = null;
    captureTrace(t) {
      if (!t) return [];
      const lines = [];
      for (let i = t.frames.length - 1; i >= 0 && lines.length < 12; i--) {
        const f = t.frames[i];
        lines.push(`${javaName(f.method.cls.name)}.${f.method.name} (pc ${f.opPc})`);
      }
      return lines;
    }
    /** Unwinds `t` to a matching handler. Throws SyncBoundaryThrow when crossing a native→Java call. */
    throwInThread(t, ex) {
      while (t.frames.length > 0) {
        const f = t.frames[t.frames.length - 1];
        const code = f.method.code;
        if (code) {
          for (const h of code.handlers) {
            if (f.opPc >= h.startPc && f.opPc < h.endPc && (h.catchType === null || this.isInstance(ex, h.catchType))) {
              f.stack.length = 0;
              f.stack.push(ex);
              f.pc = h.handlerPc;
              return;
            }
          }
        }
        t.frames.pop();
        if (f.lock) this.monitorExit(t, f.lock);
        f.onUnwind?.(ex);
        if (f.syncBoundary) throw new SyncBoundaryThrow(ex);
      }
      this.uncaught(t, ex);
    }
    describeThrowable(ex) {
      const message = ex.n?.message;
      const trace = ex.n?.trace ?? [];
      return `${javaName(ex.cls.name)}${message ? `: ${message}` : ""}${trace.length ? "\n  at " + trace.join("\n  at ") : ""}`;
    }
    uncaught(t, ex) {
      this.host.log("error", `Uncaught exception in thread "${t.name}": ${this.describeThrowable(ex)}`);
      if (!t.isEventThread) t.state = DEAD;
    }
    // ---------------------------------------------------------------------------------------------
    // Monitors
    monitorOf(value) {
      if (value === null) throw this.npe();
      if (typeof value === "string") {
        let m = this.stringMonitors.get(value);
        if (!m) this.stringMonitors.set(value, m = new Monitor());
        return m;
      }
      return value.mon ??= new Monitor();
    }
    tryEnter(t, m) {
      if (m.owner === null) {
        m.owner = t;
        m.count = 1;
        return true;
      }
      if (m.owner === t) {
        m.count++;
        return true;
      }
      t.state = BLOCKED;
      t.blockedOn = m;
      return false;
    }
    monitorExit(t, m) {
      if (m.owner !== t) throw this.throwable("java/lang/IllegalMonitorStateException");
      if (--m.count === 0) {
        m.owner = null;
        this.wake();
      }
    }
    // ---------------------------------------------------------------------------------------------
    // Invocation helpers for natives
    /** Pushes a call frame for a bytecode method (or runs a native one directly). */
    pushCall(t, method, args, onDone) {
      if (method.impl) {
        method.impl(t, args);
        onDone?.();
        return;
      }
      const frame = new Frame(method);
      let slot = 0;
      const params = method.isStatic ? method.params : ["L", ...method.params];
      for (let i = 0; i < args.length; i++) {
        frame.locals[slot++] = args[i];
        if (slotSize(params[i]) === 2) frame.locals[slot++] = TOP;
      }
      if (onDone) {
        frame.onReturn = onDone;
        frame.onUnwind = onDone;
      }
      t.frames.push(frame);
    }
    /** Runs Java code to completion from inside a native. The callee must not block. */
    invokeSync(t, method, args) {
      if (method.impl) {
        const r = method.impl(t, args);
        if (r === BLOCK || r === INVOKED) throw new Error(`Native ${method.name} cannot block in a synchronous call`);
        return typeof r === "boolean" ? r ? 1 : 0 : r === void 0 ? null : r;
      }
      const depth = t.frames.length;
      this.pushCall(t, method, args);
      t.frames[depth].syncBoundary = true;
      const savedState = t.state;
      t.state = RUNNABLE;
      try {
        while (t.frames.length > depth) {
          execute(t, 1e6);
          if (t.frames.length > depth && t.state !== RUNNABLE) {
            throw new Error(`${javaName(method.cls.name)}.${method.name} blocked inside a synchronous call`);
          }
        }
      } catch (e) {
        if (e instanceof SyncBoundaryThrow) throw new JavaThrow(e.obj);
        throw e;
      } finally {
        if (t.state === RUNNABLE) t.state = savedState;
      }
      return t.syncResult;
    }
    /** Calls a virtual method by name+descriptor synchronously. */
    callVirtualSync(t, receiver, key, args = []) {
      const m = this.findVirtual(receiver.cls, key);
      if (!m) throw this.throwable("java/lang/AbstractMethodError", key);
      return this.invokeSync(t, m, [receiver, ...args]);
    }
    /** Java's String.valueOf(Object). */
    stringValueOf(t, value) {
      if (value === null) return "null";
      if (typeof value === "string") return value;
      const m = this.findVirtual(this.classOf(value), "toString()Ljava/lang/String;");
      const s = m ? this.invokeSync(t, m, [value]) : null;
      return typeof s === "string" ? s : "null";
    }
    // ---------------------------------------------------------------------------------------------
    // Threads and scheduling
    startThread(name, setup) {
      const t = new JThread(this, name);
      setup(t);
      this.threads.push(t);
      this.wake();
      return t;
    }
    postEvent(handler) {
      this.events.push(handler);
      this.wake();
    }
    /** Starts the MIDlet: <clinit>, <init>() then startApp() on the event thread. */
    startMidlet(className) {
      this.postEvent((t) => {
        const cls = this.loadClass(className.replace(/\./g, "/"));
        const midlet = new JObject(cls);
        this.platform?.onMidletCreated?.(midlet);
        const startApp = this.findVirtual(cls, "startApp()V");
        if (startApp) this.pushCall(t, startApp, [midlet]);
        const init = this.findMethod(cls, "<init>()V");
        if (!init) throw new Error(`${className} has no public no-arg constructor`);
        this.pushCall(t, init, [midlet]);
        const chain = [];
        for (let c = cls; c && c.initState === 0; c = c.superClass) chain.push(c);
        for (const c of chain) {
          const clinit = c.methods.get("<clinit>()V");
          if (!clinit?.code) {
            c.initState = 2;
            continue;
          }
          c.initState = 1;
          c.initThread = t;
          this.pushCall(t, clinit, [], () => {
            c.initState = 2;
            c.initThread = null;
          });
        }
        return true;
      });
    }
    halt(reason, message) {
      if (this.halted) return;
      this.halted = true;
      if (this.timer) clearTimeout(this.timer);
      this.channel.port1.onmessage = null;
      this.host.onHalt(reason, message);
    }
    wake() {
      if (this.halted || this.immediatePending) return;
      this.immediatePending = true;
      this.channel.port2.postMessage(null);
    }
    paused = false;
    tick() {
      if (this.paused) return;
      if (this.halted) return;
      if (this.timer) {
        clearTimeout(this.timer);
        this.timer = null;
      }
      const sliceEnd = performance.now() + 5;
      let ranSomething = true;
      try {
        while (ranSomething && !this.halted) {
          ranSomething = false;
          const now = performance.now();
          for (const t of this.threads) {
            this.refreshState(t, now);
            if (t.isEventThread && t.frames.length === 0) {
              t.state = IDLE;
              while (this.events.length > 0) {
                const handler = this.events.shift();
                if (handler(t)) {
                  t.state = RUNNABLE;
                  break;
                }
              }
            }
            if (t.state !== RUNNABLE) continue;
            this.runThread(t);
            ranSomething = true;
            if (t.frames.length === 0 && !t.isEventThread && t.state === RUNNABLE) t.state = DEAD;
            if (this.halted) return;
          }
          if (this.threads.some((t) => t.state === DEAD)) this.threads = this.threads.filter((t) => t.state !== DEAD);
          if (performance.now() >= sliceEnd) break;
        }
      } catch (e) {
        this.host.log("error", `JVM crashed: ${e instanceof Error ? e.stack ?? e.message : String(e)}`);
        this.halt("error", e instanceof Error ? e.message : String(e));
        return;
      }
      this.scheduleNext();
    }
    runThread(t) {
      this.currentThread = t;
      try {
        execute(t, 8e4);
      } catch (e) {
        if (e instanceof SyncBoundaryThrow) {
          this.uncaught(t, e.obj);
          return;
        }
        const where = this.captureTrace(t).join("\n  at ");
        throw new Error(`${e instanceof Error ? e.message : String(e)}
  at ${where}`, { cause: e });
      } finally {
        this.currentThread = null;
      }
    }
    refreshState(t, now) {
      switch (t.state) {
        case SLEEPING:
          if (t.wakeAt <= now) t.state = RUNNABLE;
          break;
        case WAITING:
          if (t.condition) {
            if (t.condition()) {
              t.condition = null;
              t.state = RUNNABLE;
            }
          } else if (t.waitingOn && (t.notified || t.interrupted || t.wakeAt > 0 && t.wakeAt <= now)) {
            const m = t.waitingOn;
            m.waitSet = m.waitSet.filter((w) => w !== t);
            t.waitingOn = null;
            t.notified = false;
            t.state = BLOCKED;
            t.blockedOn = m;
            this.refreshState(t, now);
          }
          break;
        case BLOCKED: {
          const m = t.blockedOn;
          if (m.owner === null) {
            if (t.reacquire > 0) {
              m.owner = t;
              m.count = t.reacquire;
              t.reacquire = 0;
            }
            t.blockedOn = null;
            t.state = RUNNABLE;
          }
          break;
        }
      }
    }
    scheduleNext() {
      if (this.halted) return;
      let nextWake = Infinity;
      for (const t of this.threads) {
        if (t.state === RUNNABLE) return this.wake();
        if (t.state === BLOCKED && t.blockedOn?.owner === null) return this.wake();
        if (t.state === WAITING && t.condition?.()) return this.wake();
        if (t.state === IDLE && this.events.length > 0) return this.wake();
        if ((t.state === SLEEPING || t.state === WAITING && t.waitingOn) && t.wakeAt > 0) nextWake = Math.min(nextWake, t.wakeAt);
      }
      if (nextWake !== Infinity) {
        const delay = Math.max(0, nextWake - performance.now());
        this.timer = setTimeout(() => {
          this.timer = null;
          this.tick();
        }, delay);
      }
    }
  };

  // work/arc-alt/j2me-web-main/src/gfx/png.ts
  var ImageDecodeError = class extends Error {
  };
  var SIGNATURE = [137, 80, 78, 71, 13, 10, 26, 10];
  var CHANNELS = { 0: 1, 2: 3, 3: 1, 4: 2, 6: 4 };
  var ADAM7 = [
    [0, 0, 8, 8],
    [4, 0, 8, 8],
    [0, 4, 4, 8],
    [2, 0, 4, 4],
    [0, 2, 2, 4],
    [1, 0, 2, 2],
    [0, 1, 1, 2]
  ];
  function isPng(bytes) {
    return bytes.length > 8 && SIGNATURE.every((b, i) => bytes[i] === b);
  }
  function decodePng(bytes) {
    if (!isPng(bytes)) throw new ImageDecodeError("Not a PNG");
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    let width = 0;
    let height = 0;
    let bitDepth = 8;
    let colorType = 6;
    let interlace = 0;
    let palette = null;
    let trns = null;
    const idat = [];
    for (let pos = 8; pos + 8 <= bytes.length; ) {
      const len = view.getUint32(pos);
      const type = String.fromCharCode(bytes[pos + 4], bytes[pos + 5], bytes[pos + 6], bytes[pos + 7]);
      const data = bytes.subarray(pos + 8, Math.min(pos + 8 + len, bytes.length));
      pos += 12 + len;
      if (type === "IHDR") {
        width = data[0] << 24 | data[1] << 16 | data[2] << 8 | data[3];
        height = data[4] << 24 | data[5] << 16 | data[6] << 8 | data[7];
        bitDepth = data[8];
        colorType = data[9];
        interlace = data[12];
      } else if (type === "PLTE") {
        palette = data;
      } else if (type === "tRNS") {
        trns = data;
      } else if (type === "IDAT") {
        idat.push(data);
      } else if (type === "IEND") {
        break;
      }
    }
    const channels = CHANNELS[colorType];
    if (!width || !height || !channels) throw new ImageDecodeError("Bad PNG header");
    const compressed = new Uint8Array(idat.reduce((n, c) => n + c.length, 0));
    let offset = 0;
    for (const chunk of idat) {
      compressed.set(chunk, offset);
      offset += chunk.length;
    }
    let raw;
    try {
      raw = unzlibSync(compressed);
    } catch {
      try {
        raw = inflateSync(compressed.subarray(2));
      } catch {
        throw new ImageDecodeError("Corrupt PNG data");
      }
    }
    const out = new Uint8ClampedArray(width * height * 4);
    const bitsPerPixel = channels * bitDepth;
    const bpp = Math.max(1, bitsPerPixel >> 3);
    const maxSample = (1 << bitDepth) - 1;
    const trnsGray = trns && colorType === 0 && trns.length >= 2 ? trns[0] << 8 | trns[1] : -1;
    const trnsRgb = trns && colorType === 2 && trns.length >= 6 ? [trns[0] << 8 | trns[1], trns[2] << 8 | trns[3], trns[4] << 8 | trns[5]] : null;
    let rawPos = 0;
    const decodePass = (xStart, yStart, xStep, yStep) => {
      const passWidth = Math.ceil((width - xStart) / xStep);
      const passHeight = Math.ceil((height - yStart) / yStep);
      if (passWidth <= 0 || passHeight <= 0) return;
      const stride = Math.ceil(passWidth * bitsPerPixel / 8);
      let prev = new Uint8Array(stride);
      let line = new Uint8Array(stride);
      for (let py = 0; py < passHeight; py++) {
        if (rawPos + 1 + stride > raw.length) return;
        const filter = raw[rawPos++];
        line.set(raw.subarray(rawPos, rawPos + stride));
        rawPos += stride;
        unfilter(filter, line, prev, bpp);
        const y = yStart + py * yStep;
        for (let px = 0; px < passWidth; px++) {
          const x = xStart + px * xStep;
          const o = (y * width + x) * 4;
          const sample = (index) => {
            if (bitDepth === 8) return line[index];
            if (bitDepth === 16) return line[index * 2] << 8 | line[index * 2 + 1];
            const bit = index * bitDepth;
            return line[bit >> 3] >> 8 - bitDepth - (bit & 7) & maxSample;
          };
          const base = px * channels;
          const to8 = (v) => bitDepth === 16 ? v >> 8 : bitDepth === 8 ? v : Math.round(v * 255 / maxSample);
          switch (colorType) {
            case 0: {
              const g = sample(base);
              const g8 = to8(g);
              out[o] = out[o + 1] = out[o + 2] = g8;
              out[o + 3] = g === trnsGray ? 0 : 255;
              break;
            }
            case 2: {
              const r = sample(base);
              const g = sample(base + 1);
              const b = sample(base + 2);
              out[o] = to8(r);
              out[o + 1] = to8(g);
              out[o + 2] = to8(b);
              out[o + 3] = trnsRgb && r === trnsRgb[0] && g === trnsRgb[1] && b === trnsRgb[2] ? 0 : 255;
              break;
            }
            case 3: {
              const idx = sample(base);
              if (palette && idx * 3 + 2 < palette.length) {
                out[o] = palette[idx * 3];
                out[o + 1] = palette[idx * 3 + 1];
                out[o + 2] = palette[idx * 3 + 2];
              }
              out[o + 3] = trns && idx < trns.length ? trns[idx] : 255;
              break;
            }
            case 4: {
              const g8 = to8(sample(base));
              out[o] = out[o + 1] = out[o + 2] = g8;
              out[o + 3] = to8(sample(base + 1));
              break;
            }
            case 6:
              out[o] = to8(sample(base));
              out[o + 1] = to8(sample(base + 1));
              out[o + 2] = to8(sample(base + 2));
              out[o + 3] = to8(sample(base + 3));
              break;
          }
        }
        [prev, line] = [line, prev];
      }
    };
    if (interlace === 1) for (const [xs, ys, xst, yst] of ADAM7) decodePass(xs, ys, xst, yst);
    else decodePass(0, 0, 1, 1);
    return { width, height, data: out };
  }
  function unfilter(filter, line, prev, bpp) {
    const n = line.length;
    switch (filter) {
      case 1:
        for (let i = bpp; i < n; i++) line[i] = line[i] + line[i - bpp] & 255;
        break;
      case 2:
        for (let i = 0; i < n; i++) line[i] = line[i] + prev[i] & 255;
        break;
      case 3:
        for (let i = 0; i < n; i++) {
          const left = i >= bpp ? line[i - bpp] : 0;
          line[i] = line[i] + (left + prev[i] >> 1) & 255;
        }
        break;
      case 4:
        for (let i = 0; i < n; i++) {
          const a = i >= bpp ? line[i - bpp] : 0;
          const b = prev[i];
          const c = i >= bpp ? prev[i - bpp] : 0;
          const p = a + b - c;
          const pa = Math.abs(p - a);
          const pb = Math.abs(p - b);
          const pc = Math.abs(p - c);
          line[i] = line[i] + (pa <= pb && pa <= pc ? a : pb <= pc ? b : c) & 255;
        }
        break;
    }
  }

  // work/arc-alt/j2me-web-main/src/gfx/jpeg.ts
  function isJpeg(bytes) {
    return bytes.length > 3 && bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255;
  }
  function isGif(bytes) {
    return bytes.length > 6 && bytes[0] === 71 && bytes[1] === 73 && bytes[2] === 70;
  }
  function jpegSize(bytes) {
    if (!isJpeg(bytes)) return null;
    let p = 2;
    while (p + 4 <= bytes.length) {
      if (bytes[p] !== 255) {
        p++;
        continue;
      }
      let marker = bytes[p + 1];
      while (marker === 255 && p + 2 < bytes.length) {
        p++;
        marker = bytes[p + 1];
      }
      p += 2;
      if (marker === 216 || marker === 1 || marker >= 208 && marker <= 215) continue;
      if (marker === 217) break;
      if (p + 2 > bytes.length) break;
      const len = bytes[p] << 8 | bytes[p + 1];
      if (len < 2 || p + len > bytes.length) break;
      const isSof = marker >= 192 && marker <= 195 || marker >= 197 && marker <= 199 || marker >= 201 && marker <= 203 || marker >= 205 && marker <= 207;
      if (isSof) {
        if (p + 7 <= bytes.length) {
          const height = bytes[p + 3] << 8 | bytes[p + 4];
          const width = bytes[p + 5] << 8 | bytes[p + 6];
          if (width > 0 && height > 0) return { width, height };
        }
        return null;
      }
      p += len;
    }
    return null;
  }
  async function decodeJpeg(bytes) {
    const info = jpegSize(bytes);
    const blob = new Blob([bytes], { type: "image/jpeg" });
    const bitmap = await createImageBitmap(blob);
    try {
      const width = bitmap.width;
      const height = bitmap.height;
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) throw new Error("2D context unavailable");
      ctx.drawImage(bitmap, 0, 0);
      const img = ctx.getImageData(0, 0, width, height);
      return { width, height, data: new Uint8ClampedArray(img.data) };
    } finally {
      bitmap.close();
      void info;
    }
  }
  var cache2 = /* @__PURE__ */ new Map();
  function fingerprint(bytes) {
    let h = 2166136261;
    for (let i = 0; i < bytes.length; i++) {
      h ^= bytes[i];
      h = Math.imul(h, 16777619);
    }
    return `${bytes.length}:${(h >>> 0).toString(36)}`;
  }
  function cachedJpeg(bytes) {
    return cache2.get(fingerprint(bytes));
  }
  function cacheJpeg(bytes, img) {
    cache2.set(fingerprint(bytes), img);
  }
  async function prewarmImages(entries, onProgress) {
    const jobs = [];
    for (const [name, bytes] of entries) {
      if (isJpeg(bytes)) jobs.push([name, bytes]);
    }
    let decoded = 0;
    let failed = 0;
    for (let i = 0; i < jobs.length; i++) {
      const [name, bytes] = jobs[i];
      try {
        cacheJpeg(bytes, await decodeJpeg(bytes));
        decoded++;
      } catch {
        failed++;
      }
      onProgress?.(i + 1, jobs.length, name);
    }
    return { decoded, failed, total: jobs.length };
  }

  // work/arc-alt/j2me-web-main/src/platform/surface.ts
  function createSurface(width, height, fill = null) {
    const w = Math.max(1, width);
    const h = Math.max(1, height);
    const canvas = typeof OffscreenCanvas !== "undefined" ? new OffscreenCanvas(w, h) : Object.assign(document.createElement("canvas"), { width: w, height: h });
    const ctx = canvas.getContext("2d", { willReadFrequently: false });
    ctx.imageSmoothingEnabled = false;
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fillRect(0, 0, w, h);
    }
    return { canvas, ctx, width, height };
  }
  function surfaceFromPixels(width, height, rgba) {
    const surface = createSurface(width, height);
    if (width > 0 && height > 0) {
      surface.ctx.putImageData(new ImageData(rgba, width, height), 0, 0);
    }
    return surface;
  }

  // work/arc-alt/j2me-web-main/src/platform/font.ts
  var FACE_MONOSPACE = 32;
  var STYLE_BOLD = 1;
  var STYLE_ITALIC = 2;
  var STYLE_UNDERLINED = 4;
  var SIZE_SMALL = 8;
  var SIZE_LARGE = 16;
  var measureCtx = createSurface(1, 1).ctx;
  var FontPeer = class {
    constructor(face, style, size, sizes) {
      this.face = face;
      this.style = style;
      this.size = size;
      this.px = size === SIZE_SMALL ? sizes.small : size === SIZE_LARGE ? sizes.large : sizes.medium;
      const family = face === FACE_MONOSPACE ? '"Courier New", monospace' : "Arial, Helvetica, sans-serif";
      this.css = `${style & STYLE_ITALIC ? "italic " : ""}${style & STYLE_BOLD ? "bold " : ""}${this.px}px ${family}`;
      this.baseline = Math.round(this.px * 0.82);
      this.height = this.px + 2;
    }
    px;
    css;
    height;
    baseline;
    widths = /* @__PURE__ */ new Map();
    charWidth(code) {
      let w = this.widths.get(code);
      if (w === void 0) {
        measureCtx.font = this.css;
        w = Math.round(measureCtx.measureText(String.fromCharCode(code)).width);
        this.widths.set(code, w);
      }
      return w;
    }
    stringWidth(s) {
      measureCtx.font = this.css;
      return Math.round(measureCtx.measureText(s).width);
    }
  };

  // work/arc-alt/j2me-web-main/src/platform/graphics.ts
  var HCENTER = 1;
  var VCENTER = 2;
  var RIGHT = 8;
  var BOTTOM = 32;
  var BASELINE = 64;
  var TRANS_NONE = 0;
  var TRANS_MIRROR_ROT180 = 1;
  var TRANS_MIRROR = 2;
  var TRANS_ROT180 = 3;
  var TRANS_MIRROR_ROT270 = 4;
  var TRANS_ROT90 = 5;
  var TRANS_ROT270 = 6;
  var TRANS_MIRROR_ROT90 = 7;
  var ImagePeer = class {
    constructor(surface, mutable) {
      this.surface = surface;
      this.mutable = mutable;
    }
    get width() {
      return this.surface.width;
    }
    get height() {
      return this.surface.height;
    }
  };
  var scratch = null;
  function scratchSurface(w, h) {
    if (!scratch || scratch.width < w || scratch.height < h) {
      scratch = createSurface(Math.max(w, scratch?.width ?? 0), Math.max(h, scratch?.height ?? 0));
    }
    return scratch;
  }
  function transformMatrix(transform, sw, sh) {
    switch (transform) {
      case TRANS_MIRROR_ROT180:
        return [1, 0, 0, -1, 0, sh];
      case TRANS_MIRROR:
        return [-1, 0, 0, 1, sw, 0];
      case TRANS_ROT180:
        return [-1, 0, 0, -1, sw, sh];
      case TRANS_MIRROR_ROT270:
        return [0, 1, 1, 0, 0, 0];
      case TRANS_ROT90:
        return [0, 1, -1, 0, sh, 0];
      case TRANS_ROT270:
        return [0, -1, 1, 0, 0, sw];
      case TRANS_MIRROR_ROT90:
        return [0, -1, -1, 0, sh, sw];
      default:
        return [1, 0, 0, 1, 0, 0];
    }
  }
  var GraphicsPeer = class {
    constructor(surface, defaultFont) {
      this.surface = surface;
      this.defaultFont = defaultFont;
      this.reset();
    }
    tx = 0;
    ty = 0;
    clipX = 0;
    clipY = 0;
    clipW = 0;
    clipH = 0;
    color = 0;
    stroke = 0;
    font;
    fontObject = null;
    style = "#000000";
    reset() {
      this.tx = 0;
      this.ty = 0;
      this.clipX = 0;
      this.clipY = 0;
      this.clipW = this.surface.width;
      this.clipH = this.surface.height;
      this.setColor(0);
      this.stroke = 0;
      const f = this.defaultFont();
      this.font = f.peer;
      this.fontObject = f.obj;
    }
    get ctx() {
      return this.surface.ctx;
    }
    setColor(rgb) {
      rgb &= 16777215;
      if (rgb === this.color && this.style) return;
      this.color = rgb;
      this.style = `#${rgb.toString(16).padStart(6, "0")}`;
    }
    translate(x, y) {
      this.tx += x;
      this.ty += y;
    }
    setClip(x, y, w, h) {
      this.clipX = x + this.tx;
      this.clipY = y + this.ty;
      this.clipW = Math.max(0, w);
      this.clipH = Math.max(0, h);
    }
    clipRect(x, y, w, h) {
      const x0 = Math.max(this.clipX, x + this.tx);
      const y0 = Math.max(this.clipY, y + this.ty);
      const x1 = Math.min(this.clipX + this.clipW, x + this.tx + w);
      const y1 = Math.min(this.clipY + this.clipH, y + this.ty + h);
      this.clipX = x0;
      this.clipY = y0;
      this.clipW = Math.max(0, x1 - x0);
      this.clipH = Math.max(0, y1 - y0);
    }
    /** Fills an absolute-coordinate rectangle, clipped. */
    fillAbs(x0, y0, x1, y1) {
      if (x0 < this.clipX) x0 = this.clipX;
      if (y0 < this.clipY) y0 = this.clipY;
      const cx1 = this.clipX + this.clipW;
      const cy1 = this.clipY + this.clipH;
      if (x1 > cx1) x1 = cx1;
      if (y1 > cy1) y1 = cy1;
      if (x1 <= x0 || y1 <= y0) return;
      const ctx = this.ctx;
      ctx.fillStyle = this.style;
      ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
    }
    fillRect(x, y, w, h) {
      if (w <= 0 || h <= 0) return;
      const ax = x + this.tx;
      const ay = y + this.ty;
      this.fillAbs(ax, ay, ax + w, ay + h);
    }
    drawRect(x, y, w, h) {
      if (w < 0 || h < 0) return;
      if (w === 0 || h === 0) {
        this.fillRect(x, y, w + 1, h + 1);
        return;
      }
      this.fillRect(x, y, w + 1, 1);
      this.fillRect(x, y + h, w + 1, 1);
      this.fillRect(x, y + 1, 1, h - 1);
      this.fillRect(x + w, y + 1, 1, h - 1);
    }
    drawLine(x1, y1, x2, y2) {
      if (y1 === y2) {
        this.fillRect(Math.min(x1, x2), y1, Math.abs(x2 - x1) + 1, 1);
        return;
      }
      if (x1 === x2) {
        this.fillRect(x1, Math.min(y1, y2), 1, Math.abs(y2 - y1) + 1);
        return;
      }
      const dx = Math.abs(x2 - x1);
      const dy = -Math.abs(y2 - y1);
      const sx = x1 < x2 ? 1 : -1;
      const sy = y1 < y2 ? 1 : -1;
      let err2 = dx + dy;
      let x = x1;
      let y = y1;
      for (; ; ) {
        this.fillRect(x, y, 1, 1);
        if (x === x2 && y === y2) break;
        const e2 = 2 * err2;
        if (e2 >= dy) {
          err2 += dy;
          x += sx;
        }
        if (e2 <= dx) {
          err2 += dx;
          y += sy;
        }
      }
    }
    /** Draws `src[sx, sy, sw, sh]` at absolute (dx, dy) without scaling, clipped. */
    blit(src, sx, sy, sw, sh, dx, dy) {
      let x0 = dx;
      let y0 = dy;
      let x1 = dx + sw;
      let y1 = dy + sh;
      if (x0 < this.clipX) {
        sx += this.clipX - x0;
        x0 = this.clipX;
      }
      if (y0 < this.clipY) {
        sy += this.clipY - y0;
        y0 = this.clipY;
      }
      x1 = Math.min(x1, this.clipX + this.clipW);
      y1 = Math.min(y1, this.clipY + this.clipH);
      const w = x1 - x0;
      const h = y1 - y0;
      if (w <= 0 || h <= 0) return;
      this.ctx.drawImage(src, sx, sy, w, h, x0, y0, w, h);
    }
    drawImage(img, x, y, anchor) {
      let dx = x + this.tx;
      let dy = y + this.ty;
      if (anchor & HCENTER) dx -= img.width >> 1;
      else if (anchor & RIGHT) dx -= img.width;
      if (anchor & VCENTER) dy -= img.height >> 1;
      else if (anchor & BOTTOM) dy -= img.height;
      this.blit(img.surface.canvas, 0, 0, img.width, img.height, dx, dy);
    }
    drawRegion(img, sx, sy, sw, sh, transform, x, y, anchor) {
      if (sw <= 0 || sh <= 0) return;
      const rotated = transform >= TRANS_MIRROR_ROT270;
      const dw = rotated ? sh : sw;
      const dh = rotated ? sw : sh;
      let dx = x + this.tx;
      let dy = y + this.ty;
      if (anchor & HCENTER) dx -= dw >> 1;
      else if (anchor & RIGHT) dx -= dw;
      if (anchor & VCENTER) dy -= dh >> 1;
      else if (anchor & BOTTOM) dy -= dh;
      if (transform === TRANS_NONE) {
        this.blit(img.surface.canvas, sx, sy, sw, sh, dx, dy);
        return;
      }
      const ctx = this.ctx;
      const [a, b, c, d, e, f] = transformMatrix(transform, sw, sh);
      ctx.save();
      ctx.beginPath();
      ctx.rect(this.clipX, this.clipY, this.clipW, this.clipH);
      ctx.clip();
      ctx.setTransform(a, b, c, d, e + dx, f + dy);
      ctx.drawImage(img.surface.canvas, sx, sy, sw, sh, 0, 0, sw, sh);
      ctx.restore();
    }
    drawRGB(data, offset, scan, x, y, w, h, alpha) {
      if (w <= 0 || h <= 0) return;
      const tmp = scratchSurface(w, h);
      const image = tmp.ctx.createImageData(w, h);
      const px = image.data;
      for (let row = 0; row < h; row++) {
        for (let col = 0; col < w; col++) {
          const p = data[offset + row * scan + col] ?? 0;
          const o = (row * w + col) * 4;
          px[o] = p >> 16 & 255;
          px[o + 1] = p >> 8 & 255;
          px[o + 2] = p & 255;
          px[o + 3] = alpha ? p >>> 24 & 255 : 255;
        }
      }
      tmp.ctx.clearRect(0, 0, w, h);
      tmp.ctx.putImageData(image, 0, 0);
      this.blit(tmp.canvas, 0, 0, w, h, x + this.tx, y + this.ty);
    }
    withClip(draw) {
      if (this.clipW <= 0 || this.clipH <= 0) return;
      const ctx = this.ctx;
      ctx.save();
      ctx.beginPath();
      ctx.rect(this.clipX, this.clipY, this.clipW, this.clipH);
      ctx.clip();
      ctx.fillStyle = this.style;
      ctx.strokeStyle = this.style;
      ctx.lineWidth = 1;
      draw(ctx);
      ctx.restore();
    }
    drawString(s, x, y, anchor) {
      if (!s) return;
      const font = this.font;
      const width = font.stringWidth(s);
      let dx = x + this.tx;
      if (anchor & HCENTER) dx -= width >> 1;
      else if (anchor & RIGHT) dx -= width;
      let baseline = y + this.ty;
      if (anchor & BOTTOM) baseline -= font.height - font.baseline;
      else if (!(anchor & BASELINE)) baseline += font.baseline;
      this.withClip((ctx) => {
        ctx.font = font.css;
        ctx.textBaseline = "alphabetic";
        ctx.fillText(s, dx, baseline);
        if (font.style & STYLE_UNDERLINED) ctx.fillRect(dx, baseline + 1, width, 1);
      });
    }
    fillArc(x, y, w, h, start, arc) {
      if (w <= 0 || h <= 0) return;
      const cx = x + this.tx + w / 2;
      const cy = y + this.ty + h / 2;
      this.withClip((ctx) => {
        ctx.beginPath();
        if (Math.abs(arc) >= 360) ctx.ellipse(cx, cy, w / 2, h / 2, 0, 0, Math.PI * 2);
        else {
          ctx.moveTo(cx, cy);
          ctx.ellipse(cx, cy, w / 2, h / 2, 0, -start * Math.PI / 180, -(start + arc) * Math.PI / 180, arc > 0);
          ctx.closePath();
        }
        ctx.fill();
      });
    }
    drawArc(x, y, w, h, start, arc) {
      if (w < 0 || h < 0) return;
      const cx = x + this.tx + w / 2 + 0.5;
      const cy = y + this.ty + h / 2 + 0.5;
      this.withClip((ctx) => {
        ctx.beginPath();
        ctx.ellipse(cx, cy, w / 2, h / 2, 0, -start * Math.PI / 180, -(start + arc) * Math.PI / 180, arc > 0);
        ctx.stroke();
      });
    }
    fillRoundRect(x, y, w, h, aw, ah) {
      if (w <= 0 || h <= 0) return;
      this.withClip((ctx) => {
        ctx.beginPath();
        ctx.roundRect(x + this.tx, y + this.ty, w, h, [Math.min(aw, w) / 2]);
        ctx.fill();
      });
    }
    drawRoundRect(x, y, w, h, aw, ah) {
      if (w < 0 || h < 0) return;
      this.withClip((ctx) => {
        ctx.beginPath();
        ctx.roundRect(x + this.tx + 0.5, y + this.ty + 0.5, w, h, [Math.min(aw, w) / 2]);
        ctx.stroke();
      });
    }
    fillTriangle(x1, y1, x2, y2, x3, y3) {
      this.withClip((ctx) => {
        ctx.beginPath();
        ctx.moveTo(x1 + this.tx, y1 + this.ty);
        ctx.lineTo(x2 + this.tx, y2 + this.ty);
        ctx.lineTo(x3 + this.tx, y3 + this.ty);
        ctx.closePath();
        ctx.fill();
      });
    }
    copyArea(sx, sy, w, h, dx, dy, anchor) {
      let x = dx + this.tx;
      let y = dy + this.ty;
      if (anchor & HCENTER) x -= w >> 1;
      else if (anchor & RIGHT) x -= w;
      if (anchor & VCENTER) y -= h >> 1;
      else if (anchor & BOTTOM) y -= h;
      const tmp = scratchSurface(w, h);
      tmp.ctx.clearRect(0, 0, w, h);
      tmp.ctx.drawImage(this.surface.canvas, sx + this.tx, sy + this.ty, w, h, 0, 0, w, h);
      this.blit(tmp.canvas, 0, 0, w, h, x, y);
    }
  };

  // work/arc-alt/j2me-web-main/src/platform/keys.ts
  var KEY_NUM0 = 48;
  var KEY_NUM1 = 49;
  var KEY_NUM2 = 50;
  var KEY_NUM3 = 51;
  var KEY_NUM4 = 52;
  var KEY_NUM5 = 53;
  var KEY_NUM6 = 54;
  var KEY_NUM7 = 55;
  var KEY_NUM8 = 56;
  var KEY_NUM9 = 57;
  var KEY_STAR = 42;
  var KEY_POUND = 35;
  var KEY_UP = -1;
  var KEY_DOWN = -2;
  var KEY_LEFT = -3;
  var KEY_RIGHT = -4;
  var KEY_FIRE = -5;
  var KEY_SOFT_LEFT = -6;
  var KEY_SOFT_RIGHT = -7;
  var KEY_CLEAR = -8;
  var GAME_UP = 1;
  var GAME_LEFT = 2;
  var GAME_RIGHT = 5;
  var GAME_DOWN = 6;
  var GAME_FIRE = 8;
  var GAME_A = 9;
  var GAME_B = 10;
  var GAME_C = 11;
  var GAME_D = 12;
  function gameActionOf(code) {
    switch (code) {
      case KEY_UP:
      case KEY_NUM2:
        return GAME_UP;
      case KEY_DOWN:
      case KEY_NUM8:
        return GAME_DOWN;
      case KEY_LEFT:
      case KEY_NUM4:
        return GAME_LEFT;
      case KEY_RIGHT:
      case KEY_NUM6:
        return GAME_RIGHT;
      case KEY_FIRE:
      case KEY_NUM5:
        return GAME_FIRE;
      case KEY_NUM1:
        return GAME_A;
      case KEY_NUM3:
        return GAME_B;
      case KEY_NUM7:
        return GAME_C;
      case KEY_NUM9:
        return GAME_D;
      default:
        return 0;
    }
  }
  function keyCodeOf(action) {
    switch (action) {
      case GAME_UP:
        return KEY_UP;
      case GAME_DOWN:
        return KEY_DOWN;
      case GAME_LEFT:
        return KEY_LEFT;
      case GAME_RIGHT:
        return KEY_RIGHT;
      case GAME_FIRE:
        return KEY_FIRE;
      case GAME_A:
        return KEY_NUM1;
      case GAME_B:
        return KEY_NUM3;
      case GAME_C:
        return KEY_NUM7;
      case GAME_D:
        return KEY_NUM9;
      default:
        return 0;
    }
  }
  function keyName(code) {
    if (code >= KEY_NUM0 && code <= KEY_NUM9) return String.fromCharCode(code);
    switch (code) {
      case KEY_STAR:
        return "*";
      case KEY_POUND:
        return "#";
      case KEY_UP:
        return "Up";
      case KEY_DOWN:
        return "Down";
      case KEY_LEFT:
        return "Left";
      case KEY_RIGHT:
        return "Right";
      case KEY_FIRE:
        return "Select";
      case KEY_SOFT_LEFT:
        return "Soft1";
      case KEY_SOFT_RIGHT:
        return "Soft2";
      case KEY_CLEAR:
        return "Clear";
      default:
        return code > 0 ? String.fromCharCode(code) : `Key ${code}`;
    }
  }

  // work/arc-alt/j2me-web-main/src/jvm/natives/lcdui.ts
  var platformOf = (t) => t.jvm.platform;
  var display = (t) => platformOf(t).display;
  var gp = (g) => g.n;
  var ip = (t, img) => {
    if (img === null) throw t.jvm.npe("image is null");
    return img.n;
  };
  var COMMAND_SCREEN = 1;
  var COMMAND_BACK = 2;
  var COMMAND_CANCEL = 3;
  var COMMAND_OK = 4;
  var COMMAND_HELP = 5;
  var COMMAND_STOP = 6;
  var COMMAND_EXIT = 7;
  var COMMAND_ITEM = 8;
  function peer(obj) {
    return obj.n ??= { commands: [], listener: null, title: null, fullScreen: false };
  }
  function commandForSoftKey(obj, key) {
    const { commands, listener } = peer(obj);
    if (!listener || commands.length === 0) return null;
    const isNegative = (c) => [COMMAND_BACK, COMMAND_CANCEL, COMMAND_EXIT, COMMAND_STOP].includes(c.n.type);
    const sorted = [...commands].sort((a, b) => a.n.priority - b.n.priority);
    const right = sorted.find(isNegative) ?? (sorted.length > 1 ? sorted[sorted.length - 1] : null);
    const left = sorted.find((c) => c !== right) ?? null;
    return key === KEY_SOFT_LEFT ? left : key === KEY_SOFT_RIGHT ? right : null;
  }
  var displayClass = {
    name: "javax/microedition/lcdui/Display",
    statics: {
      "getDisplay(Ljavax/microedition/midlet/MIDlet;)Ljavax/microedition/lcdui/Display;": (t) => display(t).displayFor()
    },
    methods: {
      "setCurrent(Ljavax/microedition/lcdui/Displayable;)V": (t, [, d]) => display(t).setCurrent(d),
      "setCurrent(Ljavax/microedition/lcdui/Alert;Ljavax/microedition/lcdui/Displayable;)V": (t, [, , d]) => display(t).setCurrent(d),
      "getCurrent()Ljavax/microedition/lcdui/Displayable;": (t) => display(t).current,
      "isColor()Z": () => true,
      "numColors()I": () => 65536,
      "numAlphaLevels()I": () => 256,
      "vibrate(I)Z": (t, [, ms]) => {
        platformOf(t).config.vibrate(ms);
        return true;
      },
      "flashBacklight(I)Z": () => true,
      "callSerially(Ljava/lang/Runnable;)V": (t, [, r]) => {
        const jvm = t.jvm;
        if (r === null) return;
        jvm.postEvent((et2) => {
          const run = jvm.findVirtual(jvm.classOf(r), "run()V");
          if (!run) return false;
          jvm.pushCall(et2, run, [r]);
          return run.impl === null;
        });
      }
    }
  };
  var displayableMethods = {
    "getWidth()I": (t) => display(t).width,
    "getHeight()I": (t) => display(t).height,
    "isShown()Z": (t, [self]) => display(t).current === self,
    "addCommand(Ljavax/microedition/lcdui/Command;)V": (t, [self, cmd]) => {
      if (cmd === null) throw t.jvm.npe();
      const p = peer(self);
      if (!p.commands.includes(cmd)) p.commands.push(cmd);
    },
    "removeCommand(Ljavax/microedition/lcdui/Command;)V": (_t, [self, cmd]) => {
      const p = peer(self);
      p.commands = p.commands.filter((c) => c !== cmd);
    },
    "setCommandListener(Ljavax/microedition/lcdui/CommandListener;)V": (_t, [self, listener]) => {
      peer(self).listener = listener;
    },
    "setTitle(Ljava/lang/String;)V": (_t, [self, title]) => {
      peer(self).title = title;
    },
    "getTitle()Ljava/lang/String;": (_t, [self]) => peer(self).title,
    "setTicker(Ljavax/microedition/lcdui/Ticker;)V": () => {
    },
    "getTicker()Ljavax/microedition/lcdui/Ticker;": () => null,
    "sizeChanged(II)V": () => {
    }
  };
  var displayableClass = {
    name: "javax/microedition/lcdui/Displayable",
    flags: ACC_ABSTRACT,
    methods: {
      "<init>()V": (_t, [self]) => void peer(self),
      ...displayableMethods
    }
  };
  var noop = () => {
  };
  var canvasMethods = {
    "<init>()V": (_t, [self]) => void peer(self),
    "repaint()V": (t) => display(t).requestRepaint(),
    "repaint(IIII)V": (t) => display(t).requestRepaint(),
    "serviceRepaints()V": (t) => display(t).serviceRepaints(t),
    "setFullScreenMode(Z)V": (_t, [self, full]) => {
      peer(self).fullScreen = !!full;
    },
    "isDoubleBuffered()Z": () => true,
    "hasPointerEvents()Z": (t) => !!platformOf(t).config.hasPointerEvents,
    "hasPointerMotionEvents()Z": (t) => !!platformOf(t).config.hasPointerEvents,
    "hasRepeatEvents()Z": () => true,
    "getGameAction(I)I": (_t, [, code]) => gameActionOf(code),
    "getKeyCode(I)I": (t, [, action]) => {
      const code = keyCodeOf(action);
      if (!code) throw t.jvm.throwable("java/lang/IllegalArgumentException", `game action ${action}`);
      return code;
    },
    "getKeyName(I)Ljava/lang/String;": (_t, [, code]) => keyName(code),
    "keyPressed(I)V": noop,
    "keyReleased(I)V": noop,
    "keyRepeated(I)V": noop,
    "pointerPressed(II)V": noop,
    "pointerReleased(II)V": noop,
    "pointerDragged(II)V": noop,
    "showNotify()V": noop,
    "hideNotify()V": noop
  };
  var canvasClass = {
    name: "javax/microedition/lcdui/Canvas",
    super: "javax/microedition/lcdui/Displayable",
    flags: ACC_ABSTRACT,
    methods: canvasMethods,
    fields: {
      "UP:I": 1,
      "DOWN:I": 6,
      "LEFT:I": 2,
      "RIGHT:I": 5,
      "FIRE:I": 8,
      "GAME_A:I": 9,
      "GAME_B:I": 10,
      "GAME_C:I": 11,
      "GAME_D:I": 12,
      "KEY_NUM0:I": 48,
      "KEY_NUM1:I": 49,
      "KEY_NUM2:I": 50,
      "KEY_NUM3:I": 51,
      "KEY_NUM4:I": 52,
      "KEY_NUM5:I": 53,
      "KEY_NUM6:I": 54,
      "KEY_NUM7:I": 55,
      "KEY_NUM8:I": 56,
      "KEY_NUM9:I": 57,
      "KEY_STAR:I": 42,
      "KEY_POUND:I": 35
    }
  };
  var gameCanvasClass = {
    name: "javax/microedition/lcdui/game/GameCanvas",
    super: "javax/microedition/lcdui/Canvas",
    flags: ACC_ABSTRACT,
    fields: {
      "UP_PRESSED:I": 1 << 1,
      "DOWN_PRESSED:I": 1 << 6,
      "LEFT_PRESSED:I": 1 << 2,
      "RIGHT_PRESSED:I": 1 << 5,
      "FIRE_PRESSED:I": 1 << 8,
      "GAME_A_PRESSED:I": 1 << 9,
      "GAME_B_PRESSED:I": 1 << 10,
      "GAME_C_PRESSED:I": 1 << 11,
      "GAME_D_PRESSED:I": 1 << 12
    },
    methods: {
      "<init>(Z)V": (t, [self, suppress]) => {
        const d = display(t);
        self.n = {
          commands: [],
          listener: null,
          title: null,
          fullScreen: false,
          buffer: createSurface(d.width, d.height, "#ffffff"),
          graphics: null,
          suppressKeys: !!suppress
        };
      },
      "getGraphics()Ljavax/microedition/lcdui/Graphics;": (t, [self]) => {
        const p = self.n;
        return p.graphics ??= platformOf(t).newGraphics(p.buffer);
      },
      "flushGraphics()V": (t, [self]) => {
        const d = display(t);
        if (d.current !== self) return;
        d.back.ctx.drawImage(self.n.buffer.canvas, 0, 0);
        d.present();
      },
      "flushGraphics(IIII)V": (t, [self, x, y, w, h]) => {
        const d = display(t);
        if (d.current !== self || w <= 0 || h <= 0) return;
        d.back.ctx.drawImage(self.n.buffer.canvas, x, y, w, h, x, y, w, h);
        d.present();
      },
      "getKeyStates()I": (t) => display(t).consumeKeyStates(),
      "paint(Ljavax/microedition/lcdui/Graphics;)V": (_t, [self, g]) => {
        gp(g).blit(self.n.buffer.canvas, 0, 0, gp(g).surface.width, gp(g).surface.height, gp(g).tx, gp(g).ty);
      }
    }
  };
  var commandClass = {
    name: "javax/microedition/lcdui/Command",
    fields: {
      "SCREEN:I": COMMAND_SCREEN,
      "BACK:I": COMMAND_BACK,
      "CANCEL:I": COMMAND_CANCEL,
      "OK:I": COMMAND_OK,
      "HELP:I": COMMAND_HELP,
      "STOP:I": COMMAND_STOP,
      "EXIT:I": COMMAND_EXIT,
      "ITEM:I": COMMAND_ITEM
    },
    methods: {
      "<init>(Ljava/lang/String;II)V": (_t, [self, label, type, priority]) => {
        self.n = { label, longLabel: null, type, priority };
      },
      "<init>(Ljava/lang/String;Ljava/lang/String;II)V": (_t, [self, label, longLabel, type, priority]) => {
        self.n = { label, longLabel, type, priority };
      },
      "getLabel()Ljava/lang/String;": (_t, [self]) => self.n.label,
      "getLongLabel()Ljava/lang/String;": (_t, [self]) => self.n.longLabel,
      "getCommandType()I": (_t, [self]) => self.n.type,
      "getPriority()I": (_t, [self]) => self.n.priority
    }
  };
  var graphicsClass = {
    name: "javax/microedition/lcdui/Graphics",
    fields: {
      "HCENTER:I": 1,
      "VCENTER:I": 2,
      "LEFT:I": 4,
      "RIGHT:I": 8,
      "TOP:I": 16,
      "BOTTOM:I": 32,
      "BASELINE:I": 64,
      "SOLID:I": 0,
      "DOTTED:I": 1
    },
    methods: {
      "setColor(I)V": (_t, [g, rgb]) => gp(g).setColor(rgb),
      "setColor(III)V": (t, [g, r, gr, b]) => {
        if (r < 0 || r > 255 || gr < 0 || gr > 255 || b < 0 || b > 255) throw t.jvm.throwable("java/lang/IllegalArgumentException");
        gp(g).setColor(r << 16 | gr << 8 | b);
      },
      "getColor()I": (_t, [g]) => gp(g).color,
      "getRedComponent()I": (_t, [g]) => gp(g).color >> 16 & 255,
      "getGreenComponent()I": (_t, [g]) => gp(g).color >> 8 & 255,
      "getBlueComponent()I": (_t, [g]) => gp(g).color & 255,
      "setGrayScale(I)V": (_t, [g, v]) => gp(g).setColor(v << 16 | v << 8 | v),
      "getGrayScale()I": (_t, [g]) => {
        const c = gp(g).color;
        return Math.round(((c >> 16 & 255) + (c >> 8 & 255) + (c & 255)) / 3);
      },
      "getDisplayColor(I)I": (_t, [, c]) => c & 16777215,
      "fillRect(IIII)V": (_t, [g, x, y, w, h]) => gp(g).fillRect(x, y, w, h),
      "drawRect(IIII)V": (_t, [g, x, y, w, h]) => gp(g).drawRect(x, y, w, h),
      "drawLine(IIII)V": (_t, [g, x1, y1, x2, y2]) => gp(g).drawLine(x1, y1, x2, y2),
      "fillRoundRect(IIIIII)V": (_t, [g, x, y, w, h, aw, ah]) => gp(g).fillRoundRect(x, y, w, h, aw, ah),
      "drawRoundRect(IIIIII)V": (_t, [g, x, y, w, h, aw, ah]) => gp(g).drawRoundRect(x, y, w, h, aw, ah),
      "fillArc(IIIIII)V": (_t, [g, x, y, w, h, s, a]) => gp(g).fillArc(x, y, w, h, s, a),
      "drawArc(IIIIII)V": (_t, [g, x, y, w, h, s, a]) => gp(g).drawArc(x, y, w, h, s, a),
      "fillTriangle(IIIIII)V": (_t, [g, x1, y1, x2, y2, x3, y3]) => gp(g).fillTriangle(x1, y1, x2, y2, x3, y3),
      "drawImage(Ljavax/microedition/lcdui/Image;III)V": (t, [g, img, x, y, anchor]) => gp(g).drawImage(ip(t, img), x, y, anchor),
      "drawRegion(Ljavax/microedition/lcdui/Image;IIIIIIII)V": (t, [g, img, sx, sy, sw, sh, tr, x, y, anchor]) => gp(g).drawRegion(ip(t, img), sx, sy, sw, sh, tr, x, y, anchor),
      "drawRGB([IIIIIIIZ)V": (t, [g, rgb, offset, scan, x, y, w, h, alpha]) => {
        if (rgb === null) throw t.jvm.npe();
        gp(g).drawRGB(rgb.d, offset, scan, x, y, w, h, !!alpha);
      },
      "copyArea(IIIIIII)V": (_t, [g, sx, sy, w, h, dx, dy, anchor]) => gp(g).copyArea(sx, sy, w, h, dx, dy, anchor),
      "drawString(Ljava/lang/String;III)V": (t, [g, s, x, y, anchor]) => {
        if (s === null) throw t.jvm.npe();
        gp(g).drawString(s, x, y, anchor);
      },
      "drawSubstring(Ljava/lang/String;IIIII)V": (t, [g, s, off, len, x, y, anchor]) => {
        if (s === null) throw t.jvm.npe();
        if (off < 0 || len < 0 || off + len > s.length) throw t.jvm.throwable("java/lang/StringIndexOutOfBoundsException");
        gp(g).drawString(s.substr(off, len), x, y, anchor);
      },
      "drawChar(CIII)V": (_t, [g, c, x, y, anchor]) => gp(g).drawString(String.fromCharCode(c), x, y, anchor),
      "drawChars([CIIIII)V": (t, [g, chars, off, len, x, y, anchor]) => {
        checkArrayRange(t.jvm, chars, off, len);
        gp(g).drawString(String.fromCharCode(...chars.d.subarray(off, off + len)), x, y, anchor);
      },
      "setClip(IIII)V": (_t, [g, x, y, w, h]) => gp(g).setClip(x, y, w, h),
      "clipRect(IIII)V": (_t, [g, x, y, w, h]) => gp(g).clipRect(x, y, w, h),
      "getClipX()I": (_t, [g]) => gp(g).clipX - gp(g).tx,
      "getClipY()I": (_t, [g]) => gp(g).clipY - gp(g).ty,
      "getClipWidth()I": (_t, [g]) => gp(g).clipW,
      "getClipHeight()I": (_t, [g]) => gp(g).clipH,
      "translate(II)V": (_t, [g, x, y]) => gp(g).translate(x, y),
      "getTranslateX()I": (_t, [g]) => gp(g).tx,
      "getTranslateY()I": (_t, [g]) => gp(g).ty,
      "setFont(Ljavax/microedition/lcdui/Font;)V": (t, [g, font]) => {
        const f = font ?? platformOf(t).defaultFont().obj;
        gp(g).font = f.n;
        gp(g).fontObject = f;
      },
      "getFont()Ljavax/microedition/lcdui/Font;": (_t, [g]) => gp(g).fontObject,
      "setStrokeStyle(I)V": (_t, [g, s]) => {
        gp(g).stroke = s;
      },
      "getStrokeStyle()I": (_t, [g]) => gp(g).stroke
    }
  };
  function decodeImage(jvm, bytes) {
    if (isPng(bytes)) {
      try {
        const img = decodePng(bytes);
        return new ImagePeer(surfaceFromPixels(img.width, img.height, img.data), false);
      } catch (e) {
        throw jvm.throwable("java/lang/IllegalArgumentException", `Bad image data: ${e instanceof Error ? e.message : e}`);
      }
    }
    if (isJpeg(bytes)) {
      const cached = cachedJpeg(bytes);
      if (cached) return new ImagePeer(surfaceFromPixels(cached.width, cached.height, cached.data), false);
      const size = jpegSize(bytes);
      const note = size ? `${size.width}x${size.height}` : "unknown size";
      jvm.host.log("warn", `JPEG \u672A\u9884\u89E3\u7801\uFF08${note}\uFF09\uFF0C\u5148\u7ED9\u7A7A\u767D\u56FE\uFF1A${fingerprint(bytes)}`);
      if (size) return new ImagePeer(createSurface(size.width, size.height, "#ffffff"), false);
      throw jvm.throwable("java/lang/IllegalArgumentException", "Cannot decode JPEG");
    }
    throw jvm.throwable("java/lang/IllegalArgumentException", unsupportedImageFormat(bytes));
  }
  function unsupportedImageFormat(bytes) {
    if (isGif(bytes)) return "Unsupported image format: GIF (only PNG and JPEG)";
    return "Unsupported image format (only PNG and JPEG)";
  }
  function newImage(jvm, peer2) {
    const obj = new JObject(jvm.loadClass("javax/microedition/lcdui/Image"));
    obj.n = peer2;
    return obj;
  }
  var imageClass = {
    name: "javax/microedition/lcdui/Image",
    statics: {
      "createImage(II)Ljavax/microedition/lcdui/Image;": (t, [w, h]) => {
        if (w <= 0 || h <= 0) throw t.jvm.throwable("java/lang/IllegalArgumentException", `${w}x${h}`);
        return newImage(t.jvm, new ImagePeer(createSurface(w, h, "#ffffff"), true));
      },
      "createImage(Ljava/lang/String;)Ljavax/microedition/lcdui/Image;": (t, [name]) => {
        const jvm = t.jvm;
        if (name === null) throw jvm.npe();
        const bytes = platformOf(t).getResource(name);
        if (!bytes) throw jvm.throwable("java/io/IOException", `Resource not found: ${name}`);
        try {
          return newImage(jvm, decodeImage(jvm, bytes));
        } catch {
          throw jvm.throwable("java/io/IOException", `Cannot decode image ${name}`);
        }
      },
      "createImage([BII)Ljavax/microedition/lcdui/Image;": (t, [data, off, len]) => {
        checkArrayRange(t.jvm, data, off, len);
        const d = data.d;
        return newImage(t.jvm, decodeImage(t.jvm, new Uint8Array(d.buffer, d.byteOffset + off, len)));
      },
      "createImage(Ljava/io/InputStream;)Ljavax/microedition/lcdui/Image;": (t, [stream]) => {
        if (stream === null) throw t.jvm.npe();
        const bytes = readAllBytes(t, stream);
        try {
          return newImage(t.jvm, decodeImage(t.jvm, bytes));
        } catch {
          throw t.jvm.throwable("java/io/IOException", "Cannot decode image stream");
        }
      },
      "createImage(Ljavax/microedition/lcdui/Image;)Ljavax/microedition/lcdui/Image;": (t, [src]) => {
        const s = ip(t, src);
        if (!s.mutable) return src;
        const copy = createSurface(s.width, s.height);
        copy.ctx.drawImage(s.surface.canvas, 0, 0);
        return newImage(t.jvm, new ImagePeer(copy, false));
      },
      "createImage(Ljavax/microedition/lcdui/Image;IIIII)Ljavax/microedition/lcdui/Image;": (t, [src, x, y, w, h, transform]) => {
        const s = ip(t, src);
        if (w <= 0 || h <= 0 || x < 0 || y < 0 || x + w > s.width || y + h > s.height) {
          throw t.jvm.throwable("java/lang/IllegalArgumentException", "region out of bounds");
        }
        const rotated = transform >= 4;
        const out = createSurface(rotated ? h : w, rotated ? w : h);
        const g = new GraphicsPeer(out, () => platformOf(t).defaultFont());
        g.drawRegion(s, x, y, w, h, transform, 0, 0, 20);
        return newImage(t.jvm, new ImagePeer(out, false));
      },
      "createRGBImage([IIIZ)Ljavax/microedition/lcdui/Image;": (t, [rgb, w, h, alpha]) => {
        if (rgb === null) throw t.jvm.npe();
        if (w <= 0 || h <= 0 || rgb.d.length < w * h) throw t.jvm.throwable("java/lang/IllegalArgumentException");
        const out = createSurface(w, h);
        const g = new GraphicsPeer(out, () => platformOf(t).defaultFont());
        g.drawRGB(rgb.d, 0, w, 0, 0, w, h, !!alpha);
        return newImage(t.jvm, new ImagePeer(out, false));
      }
    },
    methods: {
      "getGraphics()Ljavax/microedition/lcdui/Graphics;": (t, [self]) => {
        const peer2 = ip(t, self);
        if (!peer2.mutable) throw t.jvm.throwable("java/lang/IllegalStateException", "Image is immutable");
        return platformOf(t).newGraphics(peer2.surface);
      },
      "getWidth()I": (t, [self]) => ip(t, self).width,
      "getHeight()I": (t, [self]) => ip(t, self).height,
      "isMutable()Z": (t, [self]) => ip(t, self).mutable,
      "getRGB([IIIIIII)V": (t, [self, rgb, offset, scan, x, y, w, h]) => {
        const peer2 = ip(t, self);
        if (rgb === null) throw t.jvm.npe();
        if (w <= 0 || h <= 0) return;
        if (x < 0 || y < 0 || x + w > peer2.width || y + h > peer2.height) throw t.jvm.throwable("java/lang/IllegalArgumentException");
        const px = peer2.surface.ctx.getImageData(x, y, w, h).data;
        const out = rgb.d;
        for (let row = 0; row < h; row++) {
          for (let col = 0; col < w; col++) {
            const o = (row * w + col) * 4;
            const idx = offset + row * scan + col;
            if (idx < 0 || idx >= out.length) throw t.jvm.throwable("java/lang/ArrayIndexOutOfBoundsException");
            out[idx] = px[o + 3] << 24 | px[o] << 16 | px[o + 1] << 8 | px[o + 2];
          }
        }
      }
    }
  };
  var fp = (f) => f.n;
  var alertTypeClass = {
    name: "javax/microedition/lcdui/AlertType",
    fields: { "INFO:I": 0, "ERROR:I": 1, "WARNING:I": 2, "CONFIRMATION:I": 3, "NONE:I": 4 }
  };
  function alertPeer(self) {
    return self.n ??= {
      ...peer(self),
      title: "",
      text: "",
      image: null,
      icon: null,
      imageText: null,
      type: null,
      timeout: -1,
      prev: null,
      timer: null
    };
  }
  function paintAlert(alert, g) {
    const p = gp(g);
    const w = p.surface.width;
    const h = p.surface.height;
    p.setColor(16777215);
    p.fillRect(0, 0, w, h);
    p.setColor(0);
    p.fillRect(4, 4, w - 8, 1);
    p.fillRect(4, h - 5, w - 8, 1);
    p.fillRect(4, 4, 1, h - 8);
    p.fillRect(w - 5, 4, 1, h - 8);
    const boxW = w - 24;
    const boxH = Math.min(80, h - 24);
    const boxX = 12;
    const boxY = 12;
    drawAlertText(alert, g, boxX, boxY, boxW, boxH);
  }
  function drawAlertText(alert, g, x, y, w, h) {
    const p = gp(g);
    drawTextWithDefaultFont(p, alert.title, x + 4, y + 4, w - 8, true);
    drawTextWithDefaultFont(p, alert.text, x + 4, y + 20, w - 8, false);
    void h;
  }
  function drawTextWithDefaultFont(p, text, x, y, maxWidth, _bold) {
    if (!text) return;
    const font = p.font;
    const lineHeight = font.height + 2;
    let cx = x;
    let cy = y + font.height;
    const limit = y + 400;
    for (const ch of text) {
      const cw = font.charWidth(ch.charCodeAt(0));
      if (cx + cw > x + maxWidth) {
        cx = x;
        cy += lineHeight;
        if (cy > limit) return;
      }
      p.drawString(
        ch,
        cx,
        cy,
        0
        /* TOP_LEFT */
      );
      cx += cw;
    }
  }
  var alertClass = {
    name: "javax/microedition/lcdui/Alert",
    super: "javax/microedition/lcdui/Displayable",
    fields: { "FORCE:I": 0 },
    methods: {
      "<init>(Ljava/lang/String;)V": (_t, [self]) => void alertPeer(self),
      "<init>(Ljava/lang/String;Ljava/lang/String;Ljavax/microedition/lcdui/Image;)V": (_t, [self, title, text, img]) => {
        const a = alertPeer(self);
        a.title = title ?? "";
        a.text = text ?? "";
        a.image = img;
      },
      "<init>(Ljava/lang/String;Ljava/lang/String;Ljavax/microedition/lcdui/Image;Ljavax/microedition/lcdui/AlertType;)V": (_t, [self, title, text, img, type]) => {
        const a = alertPeer(self);
        a.title = title ?? "";
        a.text = text ?? "";
        a.image = img;
        a.type = type;
      },
      "<init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V": (_t, [self, title, text]) => {
        const a = alertPeer(self);
        a.title = title ?? "";
        a.text = text ?? "";
      },
      "<init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljavax/microedition/lcdui/Image;)V": (_t, [self, title, text, icon, img]) => {
        const a = alertPeer(self);
        a.title = title ?? "";
        a.text = text ?? "";
        a.image = img;
        a.icon = icon;
      },
      // 这个签名是 (title, text, imageIconPath, imageURL)：两个字符串都不是 Image
      "<init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V": (_t, [self, title, text, icon, url]) => {
        const a = alertPeer(self);
        a.title = title ?? "";
        a.text = text ?? "";
        a.icon = icon;
        a.imageText = url;
      },
      "getTitle()Ljava/lang/String;": (_t, [self]) => alertPeer(self).title,
      "setTitle(Ljava/lang/String;)V": (_t, [self, s]) => {
        alertPeer(self).title = s ?? "";
      },
      "getString()Ljava/lang/String;": (_t, [self]) => alertPeer(self).text,
      "setString(Ljava/lang/String;)V": (_t, [self, s]) => {
        alertPeer(self).text = s ?? "";
      },
      "getImage()Ljavax/microedition/lcdui/Image;": (_t, [self]) => alertPeer(self).image,
      "setImage(Ljavax/microedition/lcdui/Image;)V": (_t, [self, img]) => {
        alertPeer(self).image = img;
      },
      "getImageType()I": () => 1,
      "getTimeout()I": (_t, [self]) => alertPeer(self).timeout,
      "setTimeout(I)V": (t, [self, ms]) => {
        const a = alertPeer(self);
        a.timeout = ms;
        if (a.timer !== null) {
          clearTimeout(a.timer);
          a.timer = null;
        }
        if (ms === 0 || ms < 0) return;
        a.timer = setTimeout(() => {
          a.timer = null;
          display(t).dismissAlert(self, true);
        }, ms);
      },
      "getType()Ljavax/microedition/lcdui/AlertType;": (_t, [self]) => alertPeer(self).type,
      "setType(Ljavax/microedition/lcdui/AlertType;)V": (_t, [self, type]) => {
        alertPeer(self).type = type;
      },
      // ---- 以下是让它变成一个能显示、能被按键/命令关掉的 Displayable ----
      "showNotify()V": (t, [self]) => {
        const d = display(t);
        const g = d.screenGraphics();
        paintAlert(alertPeer(self), g);
        d.present();
      },
      "paint(Ljavax/microedition/lcdui/Graphics;)V": (_t, [self, g]) => paintAlert(alertPeer(self), g),
      "keyPressed(I)V": (t, [self]) => display(t).dismissAlert(self, false),
      "keyReleased(I)V": noop,
      "keyRepeated(I)V": noop,
      "pointerPressed(II)V": (t, [self, _x, _y]) => display(t).dismissAlert(self, false),
      "pointerReleased(II)V": noop,
      "pointerDragged(II)V": noop
    }
  };
  var fontClass = {
    name: "javax/microedition/lcdui/Font",
    fields: {
      "FACE_SYSTEM:I": 0,
      "FACE_MONOSPACE:I": 32,
      "FACE_PROPORTIONAL:I": 64,
      "STYLE_PLAIN:I": 0,
      "STYLE_BOLD:I": 1,
      "STYLE_ITALIC:I": 2,
      "STYLE_UNDERLINED:I": 4,
      "SIZE_SMALL:I": 8,
      "SIZE_MEDIUM:I": 0,
      "SIZE_LARGE:I": 16,
      "FONT_STATIC_TEXT:I": 0,
      "FONT_INPUT_TEXT:I": 1
    },
    statics: {
      "getFont(III)Ljavax/microedition/lcdui/Font;": (t, [face, style, size]) => platformOf(t).font(face, style, size),
      "getDefaultFont()Ljavax/microedition/lcdui/Font;": (t) => platformOf(t).defaultFont().obj,
      "getFont(I)Ljavax/microedition/lcdui/Font;": (t) => platformOf(t).defaultFont().obj
    },
    methods: {
      "getFace()I": (_t, [f]) => fp(f).face,
      "getStyle()I": (_t, [f]) => fp(f).style,
      "getSize()I": (_t, [f]) => fp(f).size,
      "isPlain()Z": (_t, [f]) => fp(f).style === 0,
      "isBold()Z": (_t, [f]) => (fp(f).style & 1) !== 0,
      "isItalic()Z": (_t, [f]) => (fp(f).style & 2) !== 0,
      "isUnderlined()Z": (_t, [f]) => (fp(f).style & 4) !== 0,
      "getHeight()I": (_t, [f]) => fp(f).height,
      "getBaselinePosition()I": (_t, [f]) => fp(f).baseline,
      "charWidth(C)I": (_t, [f, c]) => fp(f).charWidth(c),
      "charsWidth([CII)I": (t, [f, chars, off, len]) => {
        checkArrayRange(t.jvm, chars, off, len);
        return fp(f).stringWidth(String.fromCharCode(...chars.d.subarray(off, off + len)));
      },
      "stringWidth(Ljava/lang/String;)I": (t, [f, s]) => {
        if (s === null) throw t.jvm.npe();
        return fp(f).stringWidth(s);
      },
      "substringWidth(Ljava/lang/String;II)I": (t, [f, s, off, len]) => {
        if (s === null) throw t.jvm.npe();
        return fp(f).stringWidth(s.substr(off, len));
      }
    }
  };
  var lcduiNatives = [
    displayClass,
    displayableClass,
    canvasClass,
    gameCanvasClass,
    commandClass,
    { name: "javax/microedition/lcdui/CommandListener", flags: ACC_INTERFACE | ACC_ABSTRACT },
    { name: "javax/microedition/lcdui/Screen", super: "javax/microedition/lcdui/Displayable", flags: ACC_ABSTRACT },
    graphicsClass,
    imageClass,
    fontClass,
    alertTypeClass,
    alertClass
  ];

  // work/arc-alt/j2me-web-main/src/midi/smf.ts
  var MTHD = 1297377380;
  var MTRK = 1297379947;
  var TAIL_SECONDS = 0.35;
  var DRUM_CHANNEL = 9;
  function isMidi(data) {
    return data.length >= 14 && readTag(data, 0) === MTHD;
  }
  function readTag(d, o) {
    return (d[o] << 24 | d[o + 1] << 16 | d[o + 2] << 8 | d[o + 3]) >>> 0;
  }
  function readU32(d, o) {
    return (d[o] << 24 | d[o + 1] << 16 | d[o + 2] << 8 | d[o + 3]) >>> 0;
  }
  function readVlq(d, o) {
    let value = 0;
    let p = o;
    for (let i = 0; i < 4 && p < d.length; i++) {
      const b = d[p++];
      value = value << 7 | b & 127;
      if ((b & 128) === 0) return { value, next: p };
    }
    return { value, next: p };
  }
  function parseMidi(data) {
    if (!isMidi(data)) throw new Error("\u4E0D\u662F Standard MIDI File\uFF08\u7F3A\u5C11 MThd\uFF09");
    const headerLen = readU32(data, 4);
    const format = data[8] << 8 | data[9];
    const declaredTracks = data[10] << 8 | data[11];
    const division = data[12] << 8 | data[13];
    const smpte = (division & 32768) !== 0;
    const secondsPerTick = smpte ? 1 / Math.max(1, (256 - (data[12] & 255)) * data[13]) : 1 / Math.max(1, division);
    const tempos = [{ tick: 0, usPerQuarter: 5e5 }];
    const pending = [];
    const programs = /* @__PURE__ */ new Map();
    const volumes = /* @__PURE__ */ new Map();
    const pans = /* @__PURE__ */ new Map();
    const active = /* @__PURE__ */ new Map();
    let maxTick = 0;
    let trackCount = 0;
    let pos = 8 + headerLen;
    while (pos + 8 <= data.length && readTag(data, pos) === MTRK) {
      const trackLen = readU32(data, pos + 4);
      const end = Math.min(pos + 8 + trackLen, data.length);
      pos += 8;
      trackCount++;
      let tick = 0;
      let running = 0;
      while (pos < end) {
        const dt = readVlq(data, pos);
        pos = dt.next;
        tick += dt.value;
        if (tick > maxTick) maxTick = tick;
        let status = data[pos];
        if (status === void 0) break;
        if (status & 128) {
          running = status;
          pos++;
        } else {
          status = running;
        }
        if (status === 0 || pos >= end) break;
        const type = status & 240;
        const channel = status & 15;
        switch (type) {
          case 128: {
            const note = data[pos];
            pos += 2;
            release(active, channel, note, tick);
            break;
          }
          case 144: {
            const note = data[pos];
            const velocity = data[pos + 1];
            pos += 2;
            if (velocity > 0) {
              const program = programs.get(channel) ?? 0;
              const rec = {
                ev: {
                  time: 0,
                  duration: 0,
                  channel,
                  note,
                  velocity,
                  program,
                  // 打击乐约定是索引 9；若该声道显式切了非 0 音色，就当普通乐器。
                  drums: channel === DRUM_CHANNEL && program === 0,
                  pan: pans.get(channel) ?? 0,
                  volume: (volumes.get(channel) ?? 127) / 127
                },
                tickStart: tick,
                tickEnd: tick
              };
              pending.push(rec);
              const key = channel * 128 + note;
              const stack = active.get(key);
              if (stack) stack.push(rec);
              else active.set(key, [rec]);
            } else {
              release(active, channel, note, tick);
            }
            break;
          }
          case 160:
          // poly aftertouch
          case 224:
            pos += 2;
            break;
          case 176: {
            const controller = data[pos];
            const value = data[pos + 1];
            pos += 2;
            if (controller === 7) volumes.set(channel, value);
            else if (controller === 10) pans.set(channel, (value / 127 - 0.5) * 2);
            break;
          }
          case 192:
            programs.set(channel, data[pos]);
            pos += 1;
            break;
          case 208:
            pos += 1;
            break;
          case 240: {
            if (status !== 255) {
              const len2 = readVlq(data, pos);
              pos = len2.next + len2.value;
              break;
            }
            const meta = data[pos];
            pos += 1;
            const len = readVlq(data, pos);
            pos = len.next;
            if (meta === 81 && len.value === 3 && pos + 3 <= data.length) {
              const usPerQuarter = data[pos] << 16 | data[pos + 1] << 8 | data[pos + 2];
              const last = tempos[tempos.length - 1];
              if (usPerQuarter > 0) {
                if (last.tick === tick) last.usPerQuarter = usPerQuarter;
                else tempos.push({ tick, usPerQuarter });
              }
            }
            pos += len.value;
            if (meta === 47) break;
            break;
          }
          default:
            pos = end;
            break;
        }
      }
      pos = end;
    }
    for (const stack of active.values()) {
      for (const rec of stack) if (rec.tickEnd <= rec.tickStart) rec.tickEnd = rec.tickStart + 1;
    }
    tempos.sort((a, b) => a.tick - b.tick);
    const toSeconds = smpte ? (tick) => tick * secondsPerTick : makeTickConverter(tempos, Math.max(1, division));
    const notes = [];
    for (const rec of pending) {
      rec.ev.time = toSeconds(rec.tickStart);
      rec.ev.duration = Math.max(0.04, toSeconds(rec.tickEnd) - rec.ev.time);
      notes.push(rec.ev);
    }
    notes.sort((a, b) => a.time - b.time);
    if (!notes.length) throw new Error("MIDI \u91CC\u6CA1\u6709\u97F3\u7B26\u4E8B\u4EF6");
    void declaredTracks;
    return { notes, duration: toSeconds(maxTick) + TAIL_SECONDS, division, trackCount, format };
  }
  function makeTickConverter(tempos, division) {
    const segs = tempos.map((tp) => ({ tick: tp.tick, seconds: 0, rate: tp.usPerQuarter / (division * 1e6) }));
    for (let i = 1; i < segs.length; i++) {
      segs[i].seconds = segs[i - 1].seconds + (segs[i].tick - segs[i - 1].tick) * segs[i - 1].rate;
    }
    const last = segs[segs.length - 1];
    return (tick) => {
      if (tick <= last.tick) {
        let i = segs.length - 1;
        while (i > 0 && segs[i].tick > tick) i--;
        const seg = segs[i];
        return seg.seconds + (tick - seg.tick) * seg.rate;
      }
      return last.seconds + (tick - last.tick) * last.rate;
    };
  }
  function release(active, channel, note, tick) {
    const stack = active.get(channel * 128 + note);
    if (!stack || stack.length === 0) return;
    const rec = stack.pop();
    rec.tickEnd = tick;
    if (stack.length === 0) active.delete(channel * 128 + note);
  }

  // work/arc-alt/j2me-web-main/src/midi/synth.ts
  var LOOKAHEAD = 0.2;
  var TIMER_MS = 25;
  var MAX_VOICES = 64;
  function fam(program) {
    return Math.floor(program / 8);
  }
  function timbreFor(ev) {
    if (ev.drums) return drumHit(ev.note);
    const f = fam(ev.program);
    switch (f) {
      case 0:
        return { waves: ["triangle", "sine"], detunes: [0, 6], attack: 4e-3, decay: 0.9, sustain: 0.16, release: 0.28, cutoff: 2400, peak: 3800, q: 0.7, gain: 0.5 };
      case 1:
        return ev.program === 8 ? { waves: ["sine", "triangle"], detunes: [0, 1200], attack: 2e-3, decay: 0.5, sustain: 0.05, release: 0.15, cutoff: 3200, peak: 3400, q: 1.1, gain: 0.42 } : { waves: ["sine"], detunes: [0], attack: 2e-3, decay: 0.45, sustain: 0.05, release: 0.12, cutoff: 4200, peak: 4e3, q: 1, gain: 0.45 };
      case 2:
        return { waves: ["square", "square"], detunes: [0, 9], attack: 0.012, decay: 0.06, sustain: 0.85, release: 0.12, cutoff: 2600, peak: 1200, q: 0.9, gain: 0.26 };
      case 3:
        return { waves: ["sawtooth"], detunes: [0], attack: 3e-3, decay: 0.5, sustain: 0.04, release: 0.2, cutoff: 2200, peak: 4e3, q: 1.3, gain: 0.4 };
      case 4:
        return { waves: ["sine", "triangle"], detunes: [0, 5], attack: 6e-3, decay: 0.3, sustain: 0.55, release: 0.12, cutoff: 820, peak: 1300, q: 1.1, gain: 0.6 };
      case 5:
      // 弦乐
      case 6:
        return { waves: ["sawtooth", "sawtooth"], detunes: [0, 10], attack: 0.09, decay: 0.3, sustain: 0.8, release: 0.32, cutoff: 2e3, peak: 1e3, q: 0.6, gain: 0.28 };
      case 7:
        return { waves: ["sawtooth"], detunes: [0], attack: 0.045, decay: 0.22, sustain: 0.75, release: 0.18, cutoff: 1600, peak: 2400, q: 1.2, gain: 0.32 };
      case 8:
        return { waves: ["square"], detunes: [0], attack: 0.05, decay: 0.2, sustain: 0.8, release: 0.15, cutoff: 1900, peak: 1600, q: 0.9, gain: 0.28 };
      case 9:
        return { waves: ["sine", "triangle"], detunes: [0, 4], attack: 0.07, decay: 0.15, sustain: 0.85, release: 0.2, cutoff: 2500, peak: 900, q: 0.5, gain: 0.34 };
      case 10:
        return { waves: ["square"], detunes: [0], attack: 0.01, decay: 0.2, sustain: 0.7, release: 0.15, cutoff: 2600, peak: 2600, q: 1.5, gain: 0.28 };
      case 11:
        return { waves: ["sawtooth", "sawtooth"], detunes: [0, 13], attack: 0.16, decay: 0.4, sustain: 0.85, release: 0.5, cutoff: 1600, peak: 800, q: 0.5, gain: 0.24 };
      case 12:
        return { waves: ["triangle"], detunes: [0], attack: 0.01, decay: 0.3, sustain: 0.5, release: 0.25, cutoff: 2200, peak: 2200, q: 1, gain: 0.38 };
      case 13:
        return { waves: ["sine", "triangle"], detunes: [0, 7], attack: 2e-3, decay: 0.32, sustain: 0.04, release: 0.2, cutoff: 3e3, peak: 3200, q: 1.1, gain: 0.44 };
      case 14:
        return { waves: ["sine"], detunes: [0], attack: 0.012, decay: 0.4, sustain: 0.4, release: 0.3, cutoff: 2800, peak: 2600, q: 2, gain: 0.28 };
      default:
        return { waves: ["triangle"], detunes: [0], attack: 8e-3, decay: 0.3, sustain: 0.6, release: 0.25, cutoff: 2400, peak: 1800, q: 0.9, gain: 0.36 };
    }
  }
  function drumHit(note) {
    const hit = drumHitRaw(note);
    return {
      waves: ["sine"],
      detunes: [0],
      attack: 1e-3,
      decay: hit.noise?.decay ?? hit.tone?.decay ?? 0.12,
      sustain: 0,
      release: 0.02,
      cutoff: 12e3,
      peak: 0,
      q: 0.7,
      gain: hit.gain ?? 0.5,
      noise: hit.noise,
      tone: hit.tone
    };
  }
  function drumHitRaw(note) {
    switch (note) {
      case 35:
      // 底鼓
      case 36:
        return { tone: { freq: 62, gain: 0.9, decay: 0.26, sweepTo: 42 }, gain: 0.9 };
      case 37:
        return { noise: { gain: 0.35, decay: 0.05, hp: 2500 }, gain: 0.5 };
      case 38:
      // 军鼓
      case 40:
        return { noise: { gain: 0.5, decay: 0.16, hp: 900 }, tone: { freq: 190, gain: 0.3, decay: 0.1, sweepTo: 150 }, gain: 0.6 };
      case 39:
        return { noise: { gain: 0.42, decay: 0.2, hp: 700, bp: 1600 }, gain: 0.55 };
      case 41:
      case 43:
      case 45:
      case 47:
      case 48:
      case 50: {
        const toms = { 41: 120, 43: 100, 45: 88, 47: 78, 48: 70, 50: 62 };
        const freq = toms[note] ?? 90;
        return { tone: { freq, gain: 0.6, decay: 0.28, sweepTo: freq * 0.7 }, gain: 0.6 };
      }
      case 42:
      // 闭合踩镲
      case 44:
        return { noise: { gain: 0.28, decay: 0.05, hp: 7e3 }, gain: 0.45 };
      case 46:
        return { noise: { gain: 0.26, decay: 0.3, hp: 6500 }, gain: 0.45 };
      case 51:
      // 溅镲
      case 53:
      case 59:
        return { noise: { gain: 0.3, decay: 0.55, hp: 6e3 }, gain: 0.45 };
      case 49:
      // 吊镲
      case 52:
      case 55:
      case 57:
        return { noise: { gain: 0.32, decay: 1.1, hp: 4800 }, gain: 0.5 };
      default:
        return { noise: { gain: 0.3, decay: 0.1, hp: 1800 }, gain: 0.4 };
    }
  }
  var AudioEngine = class {
    constructor(onLog) {
      this.onLog = onLog;
    }
    ctx = null;
    voiceBus = null;
    /** 混音之后的总输出节点（已带余量衰减），自测时量它才是真实电平。 */
    output = null;
    noiseBuffer = null;
    activeVoices = 0;
    unlocking = false;
    unlockedLogged = false;
    /** 拿（或建）AudioContext；浏览器不支持 WebAudio 时返回 null，全链路静默降级。 */
    acquire() {
      if (this.ctx) return this.ctx;
      const Ctor = globalThis.AudioContext ?? globalThis.webkitAudioContext;
      if (!Ctor) {
        this.onLog?.("\u6D4F\u89C8\u5668\u4E0D\u652F\u6301 WebAudio\uFF0CMIDI \u5C06\u9759\u97F3");
        return null;
      }
      try {
        const ctx = new Ctor({ latencyHint: "interactive" });
        const master = ctx.createGain();
        master.gain.value = 0.85;
        const headroom = ctx.createGain();
        headroom.gain.value = 0.5;
        const comp = ctx.createDynamicsCompressor();
        comp.threshold.value = -10;
        comp.ratio.value = 8;
        comp.attack.value = 3e-3;
        comp.release.value = 0.18;
        const bus = ctx.createGain();
        bus.connect(headroom);
        headroom.connect(comp);
        comp.connect(master);
        master.connect(ctx.destination);
        const frames = Math.floor(ctx.sampleRate * 2);
        const buf = ctx.createBuffer(1, frames, ctx.sampleRate);
        const data = buf.getChannelData(0);
        let seed = 49734321;
        for (let i = 0; i < frames; i++) {
          seed = seed * 1103515245 + 12345 & 2147483647;
          data[i] = seed / 1073741823 - 1;
        }
        this.ctx = ctx;
        this.voiceBus = bus;
        this.output = headroom;
        this.noiseBuffer = buf;
        this.ensureUnlocked();
        return ctx;
      } catch (err2) {
        this.onLog?.(`AudioContext \u521B\u5EFA\u5931\u8D25\uFF1A${String(err2)}`);
        return null;
      }
    }
    /** 自动播放策略：任何一次用户手势都尝试 resume，成功后撤掉监听。 */
    ensureUnlocked() {
      const ctx = this.ctx;
      if (!ctx || ctx.state === "running" || this.unlocking) return;
      this.unlocking = true;
      const handler = () => {
        if (!this.ctx) return;
        void this.ctx.resume().then(() => {
          if (this.ctx?.state === "running") {
            for (const ev of EVENTS) globalThis.removeEventListener(ev, handler, true);
            this.unlocking = false;
            if (!this.unlockedLogged) {
              this.unlockedLogged = true;
              this.onLog?.("\u97F3\u9891\u5DF2\u89E3\u9501\uFF0CMIDI \u5F00\u59CB\u53D1\u58F0");
            }
          }
        }).catch(() => {
        });
      };
      for (const ev of EVENTS) globalThis.addEventListener(ev, handler, true);
    }
    noiseSource(ctx) {
      const source = ctx.createBufferSource();
      let offset = 0;
      if (this.noiseBuffer) {
        source.buffer = this.noiseBuffer;
        source.loop = true;
        source.loopStart = 0;
        source.loopEnd = this.noiseBuffer.duration;
        offset = Math.random() * Math.max(0, this.noiseBuffer.duration - 0.5);
      }
      return { source, offset };
    }
  };
  var EVENTS = ["pointerdown", "keydown", "touchstart", "mousedown"];
  var engine = null;
  function getEngine(onLog) {
    if (!engine) engine = new AudioEngine(onLog);
    return engine;
  }
  function audioProbe() {
    return { ctx: engine?.ctx ?? null, out: engine?.output ?? null };
  }
  var MidiPlayer = class {
    song;
    error;
    /** 自测用计数：排进 AudioContext 的音符数 / 曾同时发声的最大声部数。 */
    stats = { scheduled: 0, peakVoices: 0 };
    onLog;
    engine;
    ctx = null;
    out = null;
    voices = /* @__PURE__ */ new Set();
    timer = null;
    anchor = 0;
    index = 0;
    cycle = 0;
    loopCount = 1;
    onStopped;
    onEnded;
    playing = false;
    closed = false;
    dropped = 0;
    volumeScale = 1;
    muted = false;
    constructor(data, options = {}) {
      this.onLog = options.onLog;
      this.engine = getEngine(options.onLog);
      let song = null;
      let error = null;
      try {
        song = isMidi(data) ? parseMidi(data) : null;
        if (!song) error = "\u4E0D\u662F MIDI \u6570\u636E";
      } catch (err2) {
        error = String(err2 instanceof Error ? err2.message : err2);
      }
      this.song = song;
      this.error = song ? null : error;
      if (song) {
        this.onLog?.(
          `MIDI \u5DF2\u89E3\u6790\uFF1A${song.notes.length} \u4E2A\u97F3\u7B26 / ${song.trackCount} \u8F68 / ${song.duration.toFixed(1)} \u79D2`
        );
      } else if (error) {
        this.onLog?.(`MIDI \u89E3\u6790\u5931\u8D25\uFF08\u9759\u97F3\uFF09\uFF1A${error}`);
      }
    }
    get durationMs() {
      return this.song ? Math.round(this.song.duration * 1e3) : -1;
    }
    /** 因复音超限被丢掉的音符数（自测/诊断用）。 */
    get droppedCount() {
      return this.dropped;
    }
    setLoopCount(count) {
      this.loopCount = count;
    }
    /** 0~1。 */
    setVolume(level) {
      this.volumeScale = Math.max(0, Math.min(1, level));
      this.applyGain();
    }
    setMuted(muted) {
      this.muted = muted;
      this.applyGain();
    }
    applyGain() {
      if (!this.out || !this.ctx) return;
      const value = this.muted ? 0 : this.volumeScale;
      this.out.gain.setTargetAtTime(value, this.ctx.currentTime, 0.02);
    }
    start() {
      if (this.closed || this.playing) return;
      this.playing = true;
      if (!this.song) return;
      const ctx = this.engine.acquire();
      if (!ctx || !this.engine.voiceBus) return;
      this.ctx = ctx;
      if (!this.out) {
        this.out = ctx.createGain();
        this.out.connect(this.engine.voiceBus);
      }
      this.applyGain();
      this.anchor = ctx.currentTime + 0.015;
      this.index = 0;
      this.cycle = 0;
      this.dropped = 0;
      this.engine.ensureUnlocked();
      this.timer = setInterval(() => this.pump(), TIMER_MS);
      this.pump();
    }
    stop() {
      if (!this.playing && !this.ctx) {
        this.playing = false;
        return;
      }
      this.playing = false;
      if (this.timer !== null) {
        clearInterval(this.timer);
        this.timer = null;
      }
      this.silenceVoices();
      this.onStopped?.();
      if (this.dropped > 0) {
        this.onLog?.(`\u590D\u97F3\u8D85\u9650\u4E22\u5F03 ${this.dropped} \u4E2A\u97F3\u7B26`);
        this.dropped = 0;
      }
    }
    close() {
      if (this.closed) return;
      this.stop();
      this.closed = true;
      this.out?.disconnect();
      this.out = null;
    }
    /** 调度：只把未来 LOOKAHEAD 秒内的音符排进 AudioContext。 */
    pump() {
      if (!this.playing || !this.ctx || !this.song) return;
      const ctx = this.ctx;
      const notes = this.song.notes;
      const duration = this.song.duration;
      const horizon = ctx.currentTime + LOOKAHEAD;
      const totalPasses = this.loopCount === -1 ? Infinity : this.loopCount;
      if (!notes.length || !(duration > 0)) {
        this.stop();
        return;
      }
      let guard = 0;
      for (; ; ) {
        if (guard++ > 8192) break;
        if (this.index >= notes.length) {
          if (this.cycle + 1 >= totalPasses) {
            if (ctx.currentTime >= this.anchor + totalPasses * duration) {
              this.stop();
              this.onEnded?.();
            }
            return;
          }
          this.cycle++;
          this.index = 0;
          continue;
        }
        const ev = notes[this.index];
        const when = this.anchor + this.cycle * duration + ev.time;
        if (when > horizon) break;
        this.playNote(ev, when);
        this.index++;
      }
    }
    playNote(ev, when) {
      const ctx = this.ctx;
      const out = this.out;
      if (!ctx || !out) return;
      if (this.engine.activeVoices >= MAX_VOICES) {
        this.dropped++;
        return;
      }
      const tb = timbreFor(ev);
      const level = Math.pow(ev.velocity / 127, 1.35) * ev.volume;
      if (level < 4e-3) return;
      const mix = ctx.createGain();
      mix.gain.value = 1;
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.Q.value = tb.q;
      const sources = [];
      if (tb.noise) {
        const { source: src, offset } = this.engine.noiseSource(ctx);
        const ng = ctx.createGain();
        const decay = tb.noise.decay;
        ng.gain.setValueAtTime(1e-4, when);
        ng.gain.linearRampToValueAtTime(tb.noise.gain * level, when + 1e-3);
        ng.gain.exponentialRampToValueAtTime(1e-4, when + decay);
        if (tb.noise.bp) {
          const bp = ctx.createBiquadFilter();
          bp.type = "bandpass";
          bp.frequency.value = tb.noise.bp;
          src.connect(bp);
          bp.connect(ng);
        } else {
          const hp = ctx.createBiquadFilter();
          hp.type = "highpass";
          hp.frequency.value = tb.noise.hp;
          src.connect(hp);
          hp.connect(ng);
        }
        ng.connect(mix);
        src.start(when, offset);
        sources.push(src);
      }
      if (tb.tone) {
        const osc = ctx.createOscillator();
        osc.type = "triangle";
        const tg = ctx.createGain();
        osc.frequency.setValueAtTime(tb.tone.freq, when);
        if (tb.tone.sweepTo) {
          osc.frequency.exponentialRampToValueAtTime(Math.max(20, tb.tone.sweepTo), when + tb.tone.decay);
        }
        tg.gain.setValueAtTime(1e-4, when);
        tg.gain.linearRampToValueAtTime(tb.tone.gain * level, when + 2e-3);
        tg.gain.exponentialRampToValueAtTime(1e-4, when + tb.tone.decay);
        osc.connect(tg);
        tg.connect(mix);
        osc.start(when);
        sources.push(osc);
      }
      if (sources.length === 0) {
        const freq = 440 * Math.pow(2, (ev.note - 69) / 12);
        for (let i = 0; i < tb.waves.length; i++) {
          const osc = ctx.createOscillator();
          osc.type = tb.waves[i];
          osc.frequency.value = freq;
          osc.detune.value = tb.detunes[i] ?? 0;
          const g = ctx.createGain();
          g.gain.value = tb.gain / tb.waves.length;
          osc.connect(g);
          g.connect(mix);
          osc.start(when);
          sources.push(osc);
        }
        const openAt = when + Math.max(tb.attack + tb.decay, Math.min(ev.duration, 2));
        filter.frequency.setValueAtTime(Math.min(18e3, tb.cutoff + tb.peak * level), when);
        filter.frequency.exponentialRampToValueAtTime(Math.max(180, tb.cutoff), openAt);
        this.applyAdsr(mix, when, tb, ev.duration);
      } else {
        filter.frequency.value = 18e3;
        filter.Q.value = 0.5;
      }
      const amp = ctx.createGain();
      amp.gain.value = 1;
      mix.connect(filter);
      filter.connect(amp);
      const panner = ctx.createStereoPanner();
      panner.pan.value = Math.max(-1, Math.min(1, ev.pan));
      amp.connect(panner);
      panner.connect(out);
      const stopAt = when + Math.max(ev.duration, tb.attack + tb.decay) + tb.release + 0.1;
      const voice = { amp, sources };
      this.voices.add(voice);
      this.engine.activeVoices++;
      this.stats.scheduled++;
      if (this.voices.size > this.stats.peakVoices) this.stats.peakVoices = this.voices.size;
      for (const src of sources) {
        try {
          src.stop(stopAt);
        } catch {
        }
      }
      const last = sources[sources.length - 1];
      if (last) {
        last.onended = () => {
          this.voices.delete(voice);
          this.engine.activeVoices--;
          try {
            amp.disconnect();
            panner.disconnect();
            filter.disconnect();
            mix.disconnect();
          } catch {
          }
        };
      }
    }
    applyAdsr(node, when, tb, duration) {
      const param = node.gain;
      const peak = 1;
      const sustain = Math.max(5e-4, peak * tb.sustain);
      const off = when + Math.max(duration, tb.attack + tb.decay);
      param.setValueAtTime(1e-4, when);
      param.linearRampToValueAtTime(peak, when + tb.attack);
      param.exponentialRampToValueAtTime(sustain, when + tb.attack + tb.decay);
      param.setValueAtTime(sustain, off);
      param.exponentialRampToValueAtTime(1e-4, off + tb.release);
    }
    silenceVoices() {
      const ctx = this.ctx;
      if (!ctx) {
        this.voices.clear();
        return;
      }
      const now = ctx.currentTime;
      for (const voice of this.voices) {
        voice.amp.gain.cancelScheduledValues(now);
        voice.amp.gain.setTargetAtTime(0, now, 0.015);
        for (const src of voice.sources) {
          try {
            src.stop(now + 0.06);
          } catch {
          }
        }
      }
    }
  };

  // work/arc-alt/j2me-web-main/src/jvm/natives/media.ts
  var UNREALIZED = 100;
  var REALIZED = 200;
  var PREFETCHED = 300;
  var STARTED = 400;
  var CLOSED = 0;
  var LOOP_INDEFINITE = -1;
  function newVolumePeer(owner) {
    return { owner, level: 100, muted: false };
  }
  function newPlayer(jvm, data) {
    let midi = null;
    if (data && data.length >= 4) {
      midi = new MidiPlayer(data, { onLog: (message) => jvm.host.log("info", message) });
    }
    const self = newNativeObject(jvm, "javax/microedition/media/Player", null);
    const peer2 = {
      state: midi && !midi.error ? REALIZED : STARTED,
      loopMode: 0,
      loopCount: 1,
      midi,
      volume: null,
      self
    };
    self.n = peer2;
    if (midi) midi.onStopped = () => {
      if (peer2.state === STARTED) peer2.state = PREFETCHED;
    };
    if (midi) midi.onEnded = () => {
      for (const listener of peer2.listeners ?? []) {
        jvm.postEvent((t) => {
          if (peer2.state === CLOSED || !peer2.listeners?.has(listener)) return false;
          const method = jvm.findVirtual(listener.cls, "playerUpdate(Ljavax/microedition/media/Player;Ljava/lang/String;Ljava/lang/Object;)V");
          if (!method) return false;
          const position = newNativeObject(jvm, "java/lang/Long", BigInt(midi.durationMs) * 1000n);
          jvm.pushCall(t, method, [listener, self, "endOfMedia", position]);
          return true;
        });
      }
    };
    if (midi && !midi.error) peer2.volume = newNativeObject(jvm, "j2me/VolumeControlImpl", newVolumePeer(midi));
    return self;
  }
  function newStartedPlayer(jvm) {
    return newPlayer(jvm, null);
  }
  function peerOf(self) {
    if (self.n === void 0 || self.n === null) {
      self.n = { state: UNREALIZED, loopMode: 0, loopCount: 1, midi: null, volume: null, self };
    }
    return self.n;
  }
  function volumePeer(self) {
    if (typeof self.n !== "object" || self.n === null) self.n = newVolumePeer(null);
    return self.n;
  }
  function volumePeerOf(p) {
    return volumePeer(p.volume);
  }
  function enter(t, self, next) {
    const p = peerOf(self);
    if (p.state === CLOSED) throw t.jvm.throwable("javax/microedition/media/MediaException", "player is closed");
    p.state = next;
  }
  var mediaException = {
    name: "javax/microedition/media/MediaException",
    super: "java/lang/Exception"
  };
  var playerListener = {
    name: "javax/microedition/media/PlayerListener",
    flags: ACC_ABSTRACT | ACC_INTERFACE
  };
  var controlClass = {
    name: "javax/microedition/media/Control",
    super: "java/lang/Object"
  };
  var controllableClass = {
    name: "javax/microedition/media/Controllable",
    flags: ACC_ABSTRACT | ACC_INTERFACE,
    methods: {
      "getControl(Ljava/lang/String;)Ljavax/microedition/media/Control;": () => null,
      "getControls()[Ljavax/microedition/media/Control;": () => new JArray("[Ljavax/microedition/media/Control;", [])
    }
  };
  var volumeControlInterface = {
    name: "javax/microedition/media/control/VolumeControl",
    interfaces: ["javax/microedition/media/Control"],
    flags: ACC_ABSTRACT | ACC_INTERFACE
  };
  var volumeControlImpl = {
    name: "j2me/VolumeControlImpl",
    interfaces: ["javax/microedition/media/control/VolumeControl"],
    methods: {
      "<init>()V": (_t, [self]) => {
        self.n = newVolumePeer(null);
      },
      "getLevel()I": (_t, [self]) => volumePeer(self).level,
      "setLevel(I)I": (t, [self, level]) => {
        if (level < 0 || level > 100) throw t.jvm.throwable("java/lang/IllegalArgumentException", `level ${level}`);
        const peer2 = volumePeer(self);
        peer2.level = level;
        peer2.owner?.setVolume(level / 100);
        return level;
      },
      "isMute()Z": (_t, [self]) => volumePeer(self).muted,
      "setMute(Z)V": (_t, [self, mute]) => {
        const peer2 = volumePeer(self);
        peer2.muted = mute !== false;
        peer2.owner?.setMuted(peer2.muted);
      }
    }
  };
  var playerClass = {
    name: "javax/microedition/media/Player",
    interfaces: ["javax/microedition/media/Controllable"],
    fields: {
      UNREALIZED,
      REALIZED,
      PREFETCHED,
      STARTED,
      CLOSED,
      ERROR: 0
    },
    methods: {
      "<init>()V": (_t, [self]) => {
        self.n = { state: UNREALIZED, loopMode: 0, loopCount: 1, midi: null, volume: null, self };
      },
      // ---- 生命周期：realize/prefetch 不做实际预读，start 才开始发声 ----
      "realize()V": (t, [self]) => enter(t, self, REALIZED),
      "prefetch()V": (t, [self]) => enter(t, self, PREFETCHED),
      "prepare()V": (t, [self]) => enter(t, self, PREFETCHED),
      "start()V": (t, [self]) => {
        const p = peerOf(self);
        enter(t, self, STARTED);
        p.midi?.setLoopCount(p.loopCount);
        p.midi?.start();
      },
      "stop()V": (t, [self]) => {
        const p = peerOf(self);
        enter(t, self, PREFETCHED);
        p.midi?.stop();
      },
      "close()V": (t, [self]) => {
        const p = peerOf(self);
        if (p.state === CLOSED) throw t.jvm.throwable("javax/microedition/media/MediaException", "player already closed");
        p.midi?.close();
        p.state = CLOSED;
        p.volume = null;
        p.self = null;
      },
      "release()V": (t, [self]) => {
        peerOf(self).midi?.close();
        peerOf(self).state = CLOSED;
      },
      "reset()V": (t, [self]) => {
        const p = peerOf(self);
        p.midi?.stop();
        p.state = UNREALIZED;
      },
      "deallocate()V": (_t, [self]) => {
        const p = peerOf(self);
        p.midi?.stop();
        if (p.state >= PREFETCHED) p.state = REALIZED;
      },
      // ---- 状态查询 ----
      "getState()I": (_t, [self]) => peerOf(self).state,
      "getLoopMode()I": (_t, [self]) => peerOf(self).loopMode,
      "getLoopCount()I": (_t, [self]) => peerOf(self).loopCount,
      "getDuration()I": (_t, [self]) => Math.round((peerOf(self).midi?.durationMs ?? -1) * 1e3),
      "getMediaType()Ljava/lang/String;": () => "audio/midi",
      "getContentType(Ljava/lang/String;)Ljava/lang/String;": (_t, [, type]) => type,
      "getLongDuration()J": (_t, [self]) => BigInt(peerOf(self).midi?.durationMs ?? -1),
      // ---- 参数设置 ----
      "setLoopMode(I)V": (t, [self, mode]) => {
        const p = peerOf(self);
        p.loopMode = mode;
        p.loopCount = mode === 0 ? 1 : LOOP_INDEFINITE;
        p.midi?.setLoopCount(p.loopCount);
      },
      "setLoopCount(I)V": (t, [self, count]) => {
        if (count === 0 || count < -1) throw t.jvm.throwable("java/lang/IllegalArgumentException", "loop count");
        const p = peerOf(self);
        p.loopCount = count;
        p.midi?.setLoopCount(count);
      },
      "setPriority(I)V": () => {
      },
      "setMediaLocator(Ljavax/microedition/media/MediaLocator;)V": () => {
      },
      "getMediaLocator()Ljavax/microedition/media/MediaLocator;": () => null,
      // ★ 描述符必须和 jar 里的常量池逐字一致，否则 invokevirtual 找不到实现 → AbstractMethodError
      "getControl(Ljava/lang/String;)Ljavax/microedition/media/Control;": (t, [self, name]) => {
        if (name !== "VolumeControl") return null;
        const p = peerOf(self);
        if (!p.volume) p.volume = newNativeObject(t.jvm, "j2me/VolumeControlImpl", newVolumePeer(p.midi));
        return p.volume;
      },
      "getControls()[Ljavax/microedition/media/Control;": (t, [self]) => {
        const p = peerOf(self);
        return new JArray("[Ljavax/microedition/media/Control;", p.volume ? [p.volume] : []);
      },
      "addPlayerListener(Ljavax/microedition/media/PlayerListener;)V": (_t, [self, listener]) => {
        if (listener) (peerOf(self).listeners ??= /* @__PURE__ */ new Set()).add(listener);
      },
      "removePlayerListener(Ljavax/microedition/media/PlayerListener;)V": (_t, [self, listener]) => {
        peerOf(self).listeners?.delete(listener);
      },
      // ---- 音量：真实 API 在控制器上，这里也转发一份给老代码 ----
      "setVolume(I)V": (t, [self, level]) => {
        const p = peerOf(self);
        if (level < 0 || level > 100) throw t.jvm.throwable("java/lang/IllegalArgumentException", `level ${level}`);
        p.midi?.setVolume(level / 100);
      },
      "getVolume()I": (_t, [self]) => volumePeerOf(peerOf(self)).level,
      // ---- 常见扩展方法，部分老游戏会直接调 ----
      "setDataSource(Ljava/lang/String;)V": () => {
      },
      "getVideoCodecInfo()Ljava/lang/String;": () => null,
      "getVideoWidth()I": () => -1,
      "getVideoHeight()I": () => -1
    }
  };
  var managerClass = {
    name: "javax/microedition/media/Manager",
    statics: {
      // ★ 注意：静态方法的实参直接就是栈上的实参，没有 receiver 占位，
      //   写成 (t, [, stream]) 会把第 2 个参数（类型字符串）当成流，
      //   然后 readAllBytes 对一个字符串读 .cls → undefined.vcache。
      // 无字节流的路径（URL / 系统音）：保持「已在播放」语义但不发声
      "createPlayer(Ljava/lang/String;)Ljavax/microedition/media/Player;": (t, [url]) => {
        if (url === null) throw t.jvm.npe("url");
        return newStartedPlayer(t.jvm);
      },
      // ★ 真播放路径：把流里的字节读出来交给 MIDI 合成器
      "createPlayer(Ljava/io/InputStream;Ljava/lang/String;)Ljavax/microedition/media/Player;": (t, [stream]) => {
        if (stream === null) throw t.jvm.npe("stream");
        return newPlayer(t.jvm, slurp(t, stream));
      },
      "createPlayer(Ljava/io/InputStream;)Ljavax/microedition/media/Player;": (t, [stream]) => {
        if (stream === null) throw t.jvm.npe("stream");
        return newPlayer(t.jvm, slurp(t, stream));
      },
      // MIDI 设备：老游戏常先问有没有 MIDI
      "getMidiSystem()Ljavax/microedition/media/spi/MidiSystem;": () => null,
      "getSupportedContentTypes(Ljava/lang/String;)[Ljava/lang/String;": () => new JArray("[Ljava/lang/String;", []),
      "getAudioInfo(Ljavax/microedition/media/AudioInfo;)V": () => {
      },
      "getSystemSound(Ljava/lang/String;)Ljavax/microedition/media/Player;": (t) => newStartedPlayer(t.jvm),
      "playTone(IILjava/io/InputStream;)V": () => {
      },
      "playTone(I)V": () => {
      },
      "getPlyBtnOrder()I": () => 0,
      "setPlyBtnOrder(I)V": () => {
      }
    }
  };
  var toneSequence = {
    name: "javax/microedition/media/control/ToneSequence",
    methods: {
      "<init>([B)V": () => {
      },
      "getSequence()[B": () => null
    }
  };
  var tonePlayerClass = {
    name: "javax/microedition/media/TonePlayer",
    methods: {
      "<init>(Ljavax/microedition/media/control/ToneSequence;)V": () => {
      },
      "play()V": () => {
      },
      "stop()V": () => {
      }
    }
  };
  var midiDevice = {
    name: "javax/microedition/media/spi/MidiDevice",
    methods: {
      "getChannels()I": () => 0,
      "isOpen()Z": () => false,
      "open()V": () => {
      },
      "close()V": () => {
      }
    }
  };
  function slurp(t, stream) {
    try {
      return readAllBytes(t, stream);
    } catch (err2) {
      t.jvm.host.log("warn", `\u8BFB\u53D6\u5A92\u4F53\u6D41\u5931\u8D25\uFF08\u9759\u97F3\uFF09\uFF1A${String(err2)}`);
      return null;
    }
  }
  var connectionClass = {
    name: "javax/microedition/io/Connection",
    flags: ACC_ABSTRACT | ACC_INTERFACE,
    methods: {
      "close()V": () => {
      }
    }
  };
  var inputConnectionClass = {
    name: "javax/microedition/io/InputConnection",
    interfaces: ["javax/microedition/io/Connection"],
    flags: ACC_ABSTRACT | ACC_INTERFACE
  };
  var mediaNatives = [
    mediaException,
    playerListener,
    controlClass,
    controllableClass,
    volumeControlInterface,
    volumeControlImpl,
    inputConnectionClass,
    connectionClass,
    playerClass,
    managerClass,
    toneSequence,
    tonePlayerClass,
    midiDevice
  ];

  // work/arc-alt/j2me-web-main/src/jvm/natives/midlet.ts
  var midletClass = {
    name: "javax/microedition/midlet/MIDlet",
    flags: ACC_ABSTRACT,
    methods: {
      "<init>()V": () => {
      },
      "getAppProperty(Ljava/lang/String;)Ljava/lang/String;": (t, [, key]) => {
        if (key === null) throw t.jvm.npe();
        return t.jvm.platform.appProperty(key);
      },
      "notifyDestroyed()V": (t) => {
        t.jvm.platform.config.onExit();
        t.jvm.halt("exit");
        t.state = DEAD;
        return BLOCK;
      },
      "notifyPaused()V": () => {
      },
      "resumeRequest()V": () => {
      },
      "platformRequest(Ljava/lang/String;)Z": (t, [, url]) => {
        t.jvm.platform.config.log("info", `platformRequest ignored: ${url}`);
        return false;
      },
      "checkPermission(Ljava/lang/String;)I": () => 1
    }
  };
  var midletNatives = [midletClass];

  // work/arc-alt/j2me-web-main/src/jvm/natives/rms.ts
  var opened = /* @__PURE__ */ new WeakMap();
  function platform(t) {
    return t.jvm.platform;
  }
  function openStores(t) {
    const p = platform(t);
    let map = opened.get(p);
    if (!map) opened.set(p, map = /* @__PURE__ */ new Map());
    return map;
  }
  function store(t, self) {
    const peer2 = self.n;
    if (peer2.openCount <= 0) throw t.jvm.throwable("javax/microedition/rms/RecordStoreNotOpenException");
    return peer2;
  }
  function persist(t, peer2) {
    peer2.data.version++;
    peer2.data.lastModified = Date.now();
    platform(t).rms.save(peer2.name, peer2.data);
  }
  function recordOrThrow(t, peer2, id) {
    const rec = peer2.data.records.get(id);
    if (!rec) throw t.jvm.throwable("javax/microedition/rms/InvalidRecordIDException", String(id));
    return rec;
  }
  function notifyListeners(t, self, key, id) {
    for (const l of self.n.listeners) t.jvm.callVirtualSync(t, l, key, [self, id]);
  }
  function open(t, name, create) {
    const jvm = t.jvm;
    if (name === null) throw jvm.npe();
    if (name.length < 1 || name.length > 32) throw jvm.throwable("java/lang/IllegalArgumentException", "Invalid record store name");
    const stores = openStores(t);
    const existing = stores.get(name);
    if (existing) {
      existing.n.openCount++;
      return existing;
    }
    let data = platform(t).rms.load(name);
    if (!data) {
      if (!create) throw jvm.throwable("javax/microedition/rms/RecordStoreNotFoundException", name);
      data = { nextId: 1, version: 0, lastModified: Date.now(), records: /* @__PURE__ */ new Map() };
      platform(t).rms.save(name, data);
    }
    const obj = new JObject(jvm.loadClass("javax/microedition/rms/RecordStore"));
    obj.n = { name, data, openCount: 1, listeners: [] };
    stores.set(name, obj);
    return obj;
  }
  function toBytes(t, arr, off, len) {
    if (arr === null) {
      if (len > 0) throw t.jvm.npe();
      return new Uint8Array(0);
    }
    checkArrayRange(t.jvm, arr, off, len);
    const d = arr.d;
    return new Uint8Array(d.buffer, d.byteOffset + off, len).slice();
  }
  function toJavaBytes(bytes) {
    return new JArray("[B", new Int8Array(bytes.slice().buffer));
  }
  var recordStoreClass = {
    name: "javax/microedition/rms/RecordStore",
    fields: { "AUTHMODE_PRIVATE:I": 0, "AUTHMODE_ANY:I": 1 },
    statics: {
      "openRecordStore(Ljava/lang/String;Z)Ljavax/microedition/rms/RecordStore;": (t, [name, create]) => open(t, name, !!create),
      "openRecordStore(Ljava/lang/String;ZIZ)Ljavax/microedition/rms/RecordStore;": (t, [name, create]) => open(t, name, !!create),
      "openRecordStore(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljavax/microedition/rms/RecordStore;": (t, [name]) => open(t, name, false),
      "deleteRecordStore(Ljava/lang/String;)V": (t, [name]) => {
        const jvm = t.jvm;
        if (name === null) throw jvm.npe();
        const stores = openStores(t);
        if (stores.has(name) && stores.get(name).n.openCount > 0) {
          throw jvm.throwable("javax/microedition/rms/RecordStoreException", "Record store is open");
        }
        if (!platform(t).rms.load(name)) throw jvm.throwable("javax/microedition/rms/RecordStoreNotFoundException", name);
        stores.delete(name);
        platform(t).rms.delete(name);
      },
      "listRecordStores()[Ljava/lang/String;": (t) => {
        const names = platform(t).rms.list();
        return names.length ? new JArray("[Ljava/lang/String;", names) : null;
      }
    },
    methods: {
      // MIDP 里 closeRecordStore(String) 是 RecordStore 的静态方法，
      // 实例关闭方法是 close()。两个都要有：只实现其中一个，
      // 游戏调另一个就会 AbstractMethodError（实测踩过）。
      "closeRecordStore(Ljava/lang/String;)V": (t, [name]) => {
        const obj = openStores(t).get(name);
        if (!obj) return;
        obj.n.openCount = 0;
        obj.n = { ...obj.n, listeners: [] };
        openStores(t).delete(name);
      },
      "close()V": (t, [self]) => {
        const peer2 = store(t, self);
        if (--peer2.openCount === 0) {
          peer2.listeners = [];
          openStores(t).delete(peer2.name);
        }
      },
      // 兼容早期 MIDP 1.0 里被误当实例方法的写法
      "closeRecordStore()V": (t, [self]) => {
        const peer2 = store(t, self);
        if (--peer2.openCount === 0) {
          peer2.listeners = [];
          openStores(t).delete(peer2.name);
        }
      },
      "getName()Ljava/lang/String;": (t, [self]) => store(t, self).name,
      "getVersion()I": (t, [self]) => store(t, self).data.version,
      "getLastModified()J": (t, [self]) => BigInt(store(t, self).data.lastModified),
      "getNumRecords()I": (t, [self]) => store(t, self).data.records.size,
      "getNextRecordID()I": (t, [self]) => store(t, self).data.nextId,
      "getSize()I": (t, [self]) => [...store(t, self).data.records.values()].reduce((n, r) => n + r.length + 8, 64),
      "getSizeAvailable()I": () => 512 * 1024,
      "addRecord([BII)I": (t, [self, data, off, len]) => {
        const peer2 = store(t, self);
        const id = peer2.data.nextId++;
        peer2.data.records.set(id, toBytes(t, data, off, len));
        persist(t, peer2);
        notifyListeners(t, self, "recordAdded(Ljavax/microedition/rms/RecordStore;I)V", id);
        return id;
      },
      "setRecord(I[BII)V": (t, [self, id, data, off, len]) => {
        const peer2 = store(t, self);
        const existed = peer2.data.records.has(id);
        peer2.data.records.set(id, toBytes(t, data, off, len));
        persist(t, peer2);
        notifyListeners(
          t,
          self,
          existed ? "recordChanged(Ljavax/microedition/rms/RecordStore;I)V" : "recordAdded(Ljavax/microedition/rms/RecordStore;I)V",
          id
        );
      },
      "deleteRecord(I)V": (t, [self, id]) => {
        const peer2 = store(t, self);
        recordOrThrow(t, peer2, id);
        peer2.data.records.delete(id);
        persist(t, peer2);
        notifyListeners(t, self, "recordDeleted(Ljavax/microedition/rms/RecordStore;I)V", id);
      },
      "getRecordSize(I)I": (t, [self, id]) => recordOrThrow(t, store(t, self), id).length,
      "getRecord(I)[B": (t, [self, id]) => {
        const rec = recordOrThrow(t, store(t, self), id);
        return rec.length ? toJavaBytes(rec) : null;
      },
      "getRecord(I[BII)I": (t, [self, id, buffer, offset, len]) => {
        const peer2 = store(t, self);
        const rec = recordOrThrow(t, peer2, id);
        if (buffer === null) throw t.jvm.npe();
        const want = Math.max(0, len);
        if (offset < 0 || want > rec.length || offset + want > buffer.d.length) {
          throw t.jvm.throwable("java/lang/ArrayIndexOutOfBoundsException");
        }
        const n = Math.min(want, rec.length);
        buffer.d.set(new Int8Array(rec.buffer, rec.byteOffset, n), offset);
        return n;
      },
      "enumerateRecords(Ljavax/microedition/rms/RecordFilter;Ljavax/microedition/rms/RecordComparator;Z)Ljavax/microedition/rms/RecordEnumeration;": (t, [self, filter, comparator]) => {
        store(t, self);
        const e = new JObject(t.jvm.loadClass("j2me/RecordEnumerationImpl"));
        e.n = { store: self, filter, comparator, ids: [], index: 0 };
        rebuild(t, e);
        return e;
      },
      "addRecordListener(Ljavax/microedition/rms/RecordListener;)V": (t, [self, l]) => {
        const peer2 = store(t, self);
        if (l && !peer2.listeners.includes(l)) peer2.listeners.push(l);
      },
      "removeRecordListener(Ljavax/microedition/rms/RecordListener;)V": (t, [self, l]) => {
        const peer2 = store(t, self);
        peer2.listeners = peer2.listeners.filter((x) => x !== l);
      },
      "setMode(IZ)V": () => {
      }
    }
  };
  function rebuild(t, e) {
    const jvm = t.jvm;
    const { store: storeObj, filter, comparator } = e.n;
    const records = storeObj.n.data.records;
    let ids = [...records.keys()].sort((a, b) => b - a);
    if (filter instanceof JObject) {
      ids = ids.filter((id) => jvm.callVirtualSync(t, filter, "matches([B)Z", [toJavaBytes(records.get(id))]) === 1);
    }
    if (comparator instanceof JObject) {
      ids.sort((a, b) => jvm.callVirtualSync(t, comparator, "compare([B[B)I", [toJavaBytes(records.get(a)), toJavaBytes(records.get(b))]));
    }
    e.n.ids = ids;
    e.n.index = 0;
  }
  var enumerationImpl = {
    name: "j2me/RecordEnumerationImpl",
    interfaces: ["javax/microedition/rms/RecordEnumeration"],
    methods: {
      "numRecords()I": (_t, [self]) => self.n.ids.length,
      "hasNextElement()Z": (_t, [self]) => self.n.index < self.n.ids.length,
      "hasPreviousElement()Z": (_t, [self]) => self.n.index > 0,
      "nextRecordId()I": (t, [self]) => {
        if (self.n.index >= self.n.ids.length) throw t.jvm.throwable("javax/microedition/rms/InvalidRecordIDException");
        return self.n.ids[self.n.index++];
      },
      "nextRecord()[B": (t, [self]) => {
        if (self.n.index >= self.n.ids.length) throw t.jvm.throwable("javax/microedition/rms/InvalidRecordIDException");
        const id = self.n.ids[self.n.index++];
        return toJavaBytes(recordOrThrow(t, self.n.store.n, id));
      },
      "previousRecordId()I": (t, [self]) => {
        if (self.n.index <= 0) throw t.jvm.throwable("javax/microedition/rms/InvalidRecordIDException");
        return self.n.ids[--self.n.index];
      },
      "previousRecord()[B": (t, [self]) => {
        if (self.n.index <= 0) throw t.jvm.throwable("javax/microedition/rms/InvalidRecordIDException");
        return toJavaBytes(recordOrThrow(t, self.n.store.n, self.n.ids[--self.n.index]));
      },
      "reset()V": (_t, [self]) => {
        self.n.index = 0;
      },
      "rebuild()V": (t, [self]) => rebuild(t, self),
      "keepUpdated(Z)V": () => {
      },
      "isKeptUpdated()Z": () => false,
      "destroy()V": () => {
      }
    }
  };
  var iface = (name) => ({ name, flags: ACC_INTERFACE | ACC_ABSTRACT });
  var rmsNatives = [
    recordStoreClass,
    enumerationImpl,
    iface("javax/microedition/rms/RecordEnumeration"),
    iface("javax/microedition/rms/RecordFilter"),
    iface("javax/microedition/rms/RecordComparator"),
    iface("javax/microedition/rms/RecordListener")
  ];

  // work/arc-alt/j2me-web-main/src/jvm/natives/util.ts
  var MULTIPLIER = 0x5deece66dn;
  var MASK = (1n << 48n) - 1n;
  var seedUniquifier = 8682522807148012n;
  function setSeed(peer2, seed) {
    peer2.seed = (seed ^ MULTIPLIER) & MASK;
  }
  function nextBits(peer2, bits2) {
    peer2.seed = peer2.seed * MULTIPLIER + 0xbn & MASK;
    return Number(BigInt.asIntN(32, peer2.seed >> BigInt(48 - bits2)));
  }
  var rnd = (self) => self.n;
  var randomClass = {
    name: "java/util/Random",
    methods: {
      "<init>()V": (_t, [self]) => {
        seedUniquifier = BigInt.asIntN(64, seedUniquifier * 181783497276652981n);
        self.n = { seed: 0n };
        setSeed(self.n, BigInt.asIntN(64, seedUniquifier ^ BigInt(Date.now()) ^ BigInt(Math.floor(performance.now() * 1e3))));
      },
      "<init>(J)V": (_t, [self, seed]) => {
        self.n = { seed: 0n };
        setSeed(self.n, seed);
      },
      "setSeed(J)V": (_t, [self, seed]) => setSeed(rnd(self), seed),
      "nextInt()I": (_t, [self]) => nextBits(rnd(self), 32),
      "nextInt(I)I": (t, [self, bound]) => {
        if (bound <= 0) throw t.jvm.throwable("java/lang/IllegalArgumentException", "n must be positive");
        const peer2 = rnd(self);
        if ((bound & -bound) === bound) return Number(BigInt(bound) * BigInt(nextBits(peer2, 31)) >> 31n);
        let bits2;
        let val;
        do {
          bits2 = nextBits(peer2, 31);
          val = bits2 % bound;
        } while (bits2 - val + (bound - 1) > INT_MAX);
        return val;
      },
      "nextLong()J": (_t, [self]) => {
        const peer2 = rnd(self);
        const hi = BigInt(nextBits(peer2, 32));
        const lo = BigInt(nextBits(peer2, 32));
        return BigInt.asIntN(64, (hi << 32n) + lo);
      },
      "nextFloat()F": (_t, [self]) => nextBits(rnd(self), 24) / (1 << 24),
      "nextDouble()D": (_t, [self]) => {
        const peer2 = rnd(self);
        return (nextBits(peer2, 26) * 2 ** 27 + nextBits(peer2, 27)) / 2 ** 53;
      },
      "nextBoolean()Z": (_t, [self]) => nextBits(rnd(self), 1) !== 0
    }
  };
  var vec = (self) => self.n.a;
  var vectorInit = (_t, [self]) => {
    self.n = { a: [] };
  };
  function aioobe(t, index) {
    return t.jvm.throwable("java/lang/ArrayIndexOutOfBoundsException", String(index));
  }
  function indexOf(t, items, value, from) {
    for (let i = Math.max(0, from); i < items.length; i++) {
      if (value === null ? items[i] === null : javaEquals(t, value, items[i])) return i;
    }
    return -1;
  }
  function newEnumeration(t, items) {
    return newNativeObject(t.jvm, "j2me/NativeEnumeration", { items, i: 0 });
  }
  var vectorClass = {
    name: "java/util/Vector",
    methods: {
      "<init>()V": vectorInit,
      "<init>(I)V": vectorInit,
      "<init>(II)V": vectorInit,
      "size()I": (_t, [self]) => vec(self).length,
      "capacity()I": (_t, [self]) => Math.max(10, vec(self).length),
      "isEmpty()Z": (_t, [self]) => vec(self).length === 0,
      "addElement(Ljava/lang/Object;)V": (_t, [self, v]) => {
        vec(self).push(v);
      },
      "insertElementAt(Ljava/lang/Object;I)V": (t, [self, v, i]) => {
        const a = vec(self);
        if (i < 0 || i > a.length) throw aioobe(t, i);
        a.splice(i, 0, v);
      },
      "elementAt(I)Ljava/lang/Object;": (t, [self, i]) => {
        const a = vec(self);
        if (i < 0 || i >= a.length) throw aioobe(t, i);
        return a[i];
      },
      "setElementAt(Ljava/lang/Object;I)V": (t, [self, v, i]) => {
        const a = vec(self);
        if (i < 0 || i >= a.length) throw aioobe(t, i);
        a[i] = v;
      },
      "removeElementAt(I)V": (t, [self, i]) => {
        const a = vec(self);
        if (i < 0 || i >= a.length) throw aioobe(t, i);
        a.splice(i, 1);
      },
      "removeElement(Ljava/lang/Object;)Z": (t, [self, v]) => {
        const a = vec(self);
        const i = indexOf(t, a, v, 0);
        if (i < 0) return false;
        a.splice(i, 1);
        return true;
      },
      "removeAllElements()V": (_t, [self]) => {
        vec(self).length = 0;
      },
      "contains(Ljava/lang/Object;)Z": (t, [self, v]) => indexOf(t, vec(self), v, 0) >= 0,
      "indexOf(Ljava/lang/Object;)I": (t, [self, v]) => indexOf(t, vec(self), v, 0),
      "indexOf(Ljava/lang/Object;I)I": (t, [self, v, from]) => indexOf(t, vec(self), v, from),
      "lastIndexOf(Ljava/lang/Object;)I": (t, [self, v]) => {
        const a = vec(self);
        for (let i = a.length - 1; i >= 0; i--) if (v === null ? a[i] === null : javaEquals(t, v, a[i])) return i;
        return -1;
      },
      "firstElement()Ljava/lang/Object;": (t, [self]) => {
        const a = vec(self);
        if (!a.length) throw t.jvm.throwable("java/util/NoSuchElementException");
        return a[0];
      },
      "lastElement()Ljava/lang/Object;": (t, [self]) => {
        const a = vec(self);
        if (!a.length) throw t.jvm.throwable("java/util/NoSuchElementException");
        return a[a.length - 1];
      },
      "elements()Ljava/util/Enumeration;": (t, [self]) => newEnumeration(t, vec(self)),
      "copyInto([Ljava/lang/Object;)V": (t, [self, arr]) => {
        const a = vec(self);
        if (arr === null) throw t.jvm.npe();
        if (arr.d.length < a.length) throw aioobe(t, a.length);
        for (let i = 0; i < a.length; i++) arr.d[i] = a[i];
      },
      "setSize(I)V": (t, [self, size]) => {
        if (size < 0) throw aioobe(t, size);
        const a = vec(self);
        const old = a.length;
        a.length = size;
        if (size > old) a.fill(null, old);
      },
      "ensureCapacity(I)V": () => {
      },
      "trimToSize()V": () => {
      },
      "toString()Ljava/lang/String;": (t, [self]) => `[${vec(self).map((v) => t.jvm.stringValueOf(t, v)).join(", ")}]`
    }
  };
  var stackClass = {
    name: "java/util/Stack",
    super: "java/util/Vector",
    methods: {
      "<init>()V": vectorInit,
      "push(Ljava/lang/Object;)Ljava/lang/Object;": (_t, [self, v]) => {
        vec(self).push(v);
        return v;
      },
      "pop()Ljava/lang/Object;": (t, [self]) => {
        const a = vec(self);
        if (!a.length) throw t.jvm.throwable("java/util/EmptyStackException");
        return a.pop();
      },
      "peek()Ljava/lang/Object;": (t, [self]) => {
        const a = vec(self);
        if (!a.length) throw t.jvm.throwable("java/util/EmptyStackException");
        return a[a.length - 1];
      },
      "empty()Z": (_t, [self]) => vec(self).length === 0,
      "search(Ljava/lang/Object;)I": (t, [self, v]) => {
        const a = vec(self);
        for (let i = a.length - 1; i >= 0; i--) if (javaEquals(t, v, a[i])) return a.length - i;
        return -1;
      }
    }
  };
  var nativeEnumeration = {
    name: "j2me/NativeEnumeration",
    interfaces: ["java/util/Enumeration"],
    methods: {
      "hasMoreElements()Z": (_t, [self]) => self.n.i < self.n.items.length,
      "nextElement()Ljava/lang/Object;": (t, [self]) => {
        if (self.n.i >= self.n.items.length) throw t.jvm.throwable("java/util/NoSuchElementException");
        return self.n.items[self.n.i++];
      }
    }
  };
  var table = (self) => self.n.buckets;
  function findEntry(t, buckets, key) {
    if (key === null) throw t.jvm.npe();
    const hash = javaHashCode(t, key);
    const bucket = buckets.get(hash);
    const index = bucket ? bucket.findIndex((e) => e.key === key || javaEquals(t, key, e.key)) : -1;
    return { bucket, index, hash };
  }
  function allEntries(buckets) {
    return [...buckets.values()].flat();
  }
  var hashtableInit = (_t, [self]) => {
    self.n = { buckets: /* @__PURE__ */ new Map() };
  };
  var hashtableClass = {
    name: "java/util/Hashtable",
    methods: {
      "<init>()V": hashtableInit,
      "<init>(I)V": hashtableInit,
      "put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;": (t, [self, key, value]) => {
        if (value === null) throw t.jvm.npe();
        const buckets = table(self);
        const { bucket, index, hash } = findEntry(t, buckets, key);
        if (bucket && index >= 0) {
          const old = bucket[index].value;
          bucket[index].value = value;
          return old;
        }
        if (bucket) bucket.push({ key, value });
        else buckets.set(hash, [{ key, value }]);
        return null;
      },
      "get(Ljava/lang/Object;)Ljava/lang/Object;": (t, [self, key]) => {
        const { bucket, index } = findEntry(t, table(self), key);
        return bucket && index >= 0 ? bucket[index].value : null;
      },
      "remove(Ljava/lang/Object;)Ljava/lang/Object;": (t, [self, key]) => {
        const buckets = table(self);
        const { bucket, index, hash } = findEntry(t, buckets, key);
        if (!bucket || index < 0) return null;
        const [removed] = bucket.splice(index, 1);
        if (!bucket.length) buckets.delete(hash);
        return removed.value;
      },
      "containsKey(Ljava/lang/Object;)Z": (t, [self, key]) => findEntry(t, table(self), key).index >= 0,
      "contains(Ljava/lang/Object;)Z": (t, [self, value]) => {
        if (value === null) throw t.jvm.npe();
        return allEntries(table(self)).some((e) => javaEquals(t, value, e.value));
      },
      "size()I": (_t, [self]) => allEntries(table(self)).length,
      "isEmpty()Z": (_t, [self]) => table(self).size === 0,
      "clear()V": (_t, [self]) => table(self).clear(),
      "keys()Ljava/util/Enumeration;": (t, [self]) => newEnumeration(t, allEntries(table(self)).map((e) => e.key)),
      "elements()Ljava/util/Enumeration;": (t, [self]) => newEnumeration(t, allEntries(table(self)).map((e) => e.value)),
      "rehash()V": () => {
      },
      "toString()Ljava/lang/String;": (t, [self]) => `{${allEntries(table(self)).map((e) => `${t.jvm.stringValueOf(t, e.key)}=${t.jvm.stringValueOf(t, e.value)}`).join(", ")}}`
    }
  };
  var dateClass = {
    name: "java/util/Date",
    methods: {
      "<init>()V": (_t, [self]) => {
        self.n = BigInt(Date.now());
      },
      "<init>(J)V": (_t, [self, ms]) => {
        self.n = ms;
      },
      "getTime()J": (_t, [self]) => self.n,
      "setTime(J)V": (_t, [self, ms]) => {
        self.n = ms;
      },
      "equals(Ljava/lang/Object;)Z": (_t, [self, o]) => o instanceof JObject && o.cls === self.cls && o.n === self.n,
      "hashCode()I": (_t, [self]) => Number(BigInt.asIntN(32, self.n ^ self.n >> 32n)),
      "toString()Ljava/lang/String;": (_t, [self]) => new Date(Number(self.n)).toString()
    }
  };
  var CAL_FIELD = {
    ERA: 0,
    YEAR: 1,
    MONTH: 2,
    WEEK_OF_YEAR: 3,
    WEEK_OF_MONTH: 4,
    DAY_OF_MONTH: 5,
    DAY_OF_YEAR: 6,
    DAY_OF_WEEK: 7,
    DAY_OF_WEEK_IN_MONTH: 8,
    AM_PM: 9,
    HOUR: 10,
    HOUR_OF_DAY: 11,
    MINUTE: 12,
    SECOND: 13,
    MILLISECOND: 14,
    ZONE_OFFSET: 15,
    DST_OFFSET: 16,
    AM: 0,
    PM: 1
  };
  function calendarTime(self) {
    return new Date(Number(self.n));
  }
  var calendarClass = {
    name: "java/util/Calendar",
    flags: ACC_ABSTRACT,
    fields: {
      "ERA:I": 0,
      "YEAR:I": 1,
      "MONTH:I": 2,
      "WEEK_OF_YEAR:I": 3,
      "WEEK_OF_MONTH:I": 4,
      "DAY_OF_MONTH:I": 5,
      "DAY_OF_YEAR:I": 6,
      "DAY_OF_WEEK:I": 7,
      "DAY_OF_WEEK_IN_MONTH:I": 8,
      "AM_PM:I": 9,
      "HOUR:I": 10,
      "HOUR_OF_DAY:I": 11,
      "MINUTE:I": 12,
      "SECOND:I": 13,
      "MILLISECOND:I": 14,
      "ZONE_OFFSET:I": 15,
      "DST_OFFSET:I": 16,
      "AM:I": 0,
      "PM:I": 1
    },
    statics: {
      "getInstance()Ljava/util/Calendar;": (t) => newCalendar(t, "java/util/GregorianCalendar", BigInt(Date.now())),
      "getInstance(Ljava/util/Locale;)Ljava/util/Calendar;": (t) => newCalendar(t, "java/util/GregorianCalendar", BigInt(Date.now())),
      "getInstance(Ljava/lang/String;)Ljava/util/Calendar;": (t) => newCalendar(t, "java/util/GregorianCalendar", BigInt(Date.now())),
      "getInstance(Ljava/util/TimeZone;)Ljava/util/Calendar;": (t) => newCalendar(t, "java/util/GregorianCalendar", BigInt(Date.now()))
    },
    methods: {
      "get(I)I": (_t, [self, field]) => calendarField(calendarTime(self), field),
      "set(I I)V": (_t, [self, field, value]) => {
        const d = calendarTime(self);
        const next = applyField(d, field, value);
        self.n = BigInt(next.getTime());
      },
      "set(Ljava/util/Date;)V": (_t, [self, date]) => {
        self.n = date.n;
      },
      "getTime()J": (_t, [self]) => self.n,
      "setTimeInMillis(J)V": (_t, [self, ms]) => {
        self.n = ms;
      },
      "setTime(Ljava/util/Date;)V": (_t, [self, date]) => {
        if (date === null) throw _t.jvm.npe();
        self.n = date.n;
      },
      "getTimeZone()Ljava/util/TimeZone;": (t, [self]) => {
        const tz = new JObject(t.jvm.loadClass("java/util/TimeZone"));
        tz.n = "Etc/GMT";
        return tz;
      },
      "setTimeZone(Ljava/util/TimeZone;)V": () => {
      },
      "getFirstDayOfWeek()I": () => 1,
      "setFirstDayOfWeek(I)V": () => {
      },
      "getMinimalDaysInFirstWeek()I": () => 1,
      "setMinimalDaysInFirstWeek(I)V": () => {
      },
      "getLenient()Z": () => true,
      "setLenient(Z)V": () => {
      },
      "clear()V": (_t, [self]) => {
        self.n = 0n;
      },
      "isSet(I)Z": () => true,
      "add(I I)V": (_t, [self, field, amount]) => {
        const d = calendarTime(self);
        self.n = BigInt(addField(d, field, amount).getTime());
      },
      "roll(I I)V": (_t, [self, field, amount]) => {
        const d = calendarTime(self);
        self.n = BigInt(rollField(d, field, amount).getTime());
      },
      "clone()Ljava/lang/Object;": (t, [self]) => {
        const c = new JObject(t.jvm.loadClass(self.cls.name));
        c.n = self.n;
        return c;
      },
      "toString()Ljava/lang/String;": (_t, [self]) => {
        const d = calendarTime(self);
        const p = (n) => String(n).padStart(2, "0");
        return `${d.getFullYear()}/${p(d.getMonth() + 1)}/${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`;
      }
    }
  };
  function newCalendar(t, clsName, ms) {
    const c = new JObject(t.jvm.loadClass(clsName));
    c.n = ms;
    return c;
  }
  function calendarField(d, field) {
    switch (field) {
      case CAL_FIELD.ERA:
        return d.getFullYear() > 0 ? 1 : 0;
      case CAL_FIELD.YEAR:
        return d.getFullYear();
      case CAL_FIELD.MONTH:
        return d.getMonth();
      case CAL_FIELD.WEEK_OF_YEAR:
        return weekOfYear(d);
      case CAL_FIELD.WEEK_OF_MONTH:
        return Math.floor((d.getDate() - 1) / 7) + 1;
      case CAL_FIELD.DAY_OF_MONTH:
        return d.getDate();
      case CAL_FIELD.DAY_OF_YEAR:
        return dayOfYear(d);
      case CAL_FIELD.DAY_OF_WEEK:
        return d.getDay();
      case CAL_FIELD.DAY_OF_WEEK_IN_MONTH:
        return Math.ceil(d.getDate() / 7);
      case CAL_FIELD.AM_PM:
        return d.getHours() < 12 ? CAL_FIELD.AM : CAL_FIELD.PM;
      case CAL_FIELD.HOUR:
        return d.getHours() % 12;
      case CAL_FIELD.HOUR_OF_DAY:
        return d.getHours();
      case CAL_FIELD.MINUTE:
        return d.getMinutes();
      case CAL_FIELD.SECOND:
        return d.getSeconds();
      case CAL_FIELD.MILLISECOND:
        return d.getMilliseconds();
      case CAL_FIELD.ZONE_OFFSET:
      case CAL_FIELD.DST_OFFSET:
        return 0;
      // 一律当 UTC+0，浏览器本地时区会随用户改，模拟器固定更可复现
      default:
        return 0;
    }
  }
  function applyField(d, field, value) {
    const y = d.getFullYear();
    const next = new Date(d.getTime());
    switch (field) {
      case CAL_FIELD.YEAR:
        next.setFullYear(value);
        break;
      case CAL_FIELD.MONTH:
        next.setFullYear(y, value);
        break;
      case CAL_FIELD.DAY_OF_MONTH:
        next.setDate(value);
        break;
      case CAL_FIELD.HOUR_OF_DAY:
        next.setHours(value);
        break;
      case CAL_FIELD.HOUR:
        next.setHours(value % 12 + (d.getHours() < 12 ? 0 : 12));
        break;
      case CAL_FIELD.MINUTE:
        next.setMinutes(value);
        break;
      case CAL_FIELD.SECOND:
        next.setSeconds(value);
        break;
      case CAL_FIELD.MILLISECOND:
        next.setMilliseconds(value);
        break;
      case CAL_FIELD.WEEK_OF_MONTH:
        next.setDate(d.getDate() - (d.getDate() - 1) % 7 + (value - 1) * 7);
        break;
      case CAL_FIELD.DAY_OF_YEAR:
        next.setFullYear(y, 0, value);
        break;
      case CAL_FIELD.DAY_OF_WEEK:
        next.setDate(d.getDate() + (value - d.getDay() + 7) % 7);
        break;
      default:
        break;
    }
    return next;
  }
  function addField(d, field, amount) {
    const next = new Date(d.getTime());
    switch (field) {
      case CAL_FIELD.YEAR:
        next.setFullYear(next.getFullYear() + amount);
        break;
      case CAL_FIELD.MONTH:
        next.setMonth(next.getMonth() + amount);
        break;
      case CAL_FIELD.WEEK_OF_YEAR:
      case CAL_FIELD.WEEK_OF_MONTH:
        next.setDate(next.getDate() + amount * 7);
        break;
      case CAL_FIELD.DAY_OF_YEAR:
      case CAL_FIELD.DAY_OF_MONTH:
      case CAL_FIELD.DAY_OF_WEEK:
      case CAL_FIELD.DAY_OF_WEEK_IN_MONTH:
        next.setDate(next.getDate() + amount);
        break;
      case CAL_FIELD.HOUR:
      case CAL_FIELD.HOUR_OF_DAY:
        next.setHours(next.getHours() + amount);
        break;
      case CAL_FIELD.MINUTE:
        next.setMinutes(next.getMinutes() + amount);
        break;
      case CAL_FIELD.SECOND:
        next.setSeconds(next.getSeconds() + amount);
        break;
      case CAL_FIELD.MILLISECOND:
        next.setMilliseconds(next.getMilliseconds() + amount);
        break;
      default:
        break;
    }
    return next;
  }
  function rollField(d, field, amount) {
    const next = new Date(d.getTime());
    switch (field) {
      case CAL_FIELD.MONTH: {
        const total = next.getMonth() + amount;
        const m = (total % 12 + 12) % 12;
        next.setMonth(m);
        next.setFullYear(next.getFullYear() + Math.floor(total / 12));
        break;
      }
      case CAL_FIELD.HOUR_OF_DAY:
        next.setHours(((next.getHours() + amount) % 24 + 24) % 24);
        break;
      case CAL_FIELD.HOUR: {
        const h = next.getHours() % 12;
        const total = h + amount;
        next.setHours((total % 12 + 12) % 12 + (next.getHours() < 12 ? 0 : 12));
        break;
      }
      case CAL_FIELD.MINUTE:
        next.setMinutes(((next.getMinutes() + amount) % 60 + 60) % 60);
        break;
      case CAL_FIELD.SECOND:
        next.setSeconds(((next.getSeconds() + amount) % 60 + 60) % 60);
        break;
      case CAL_FIELD.DAY_OF_MONTH:
        next.setDate(((next.getDate() - 1 + amount) % 31 + 31) % 31 + 1);
        break;
      default:
        return addField(d, field, amount);
    }
    return next;
  }
  function dayOfYear(d) {
    const start = new Date(d.getFullYear(), 0, 1);
    return Math.floor((d.getTime() - start.getTime()) / 864e5) + 1;
  }
  function weekOfYear(d) {
    return Math.floor((dayOfYear(d) + 6 - (new Date(d.getFullYear(), 0, 1).getDay() + 6) % 7) / 7) + 1;
  }
  var gregorianCalendarClass = {
    name: "java/util/GregorianCalendar",
    super: "java/util/Calendar",
    methods: {
      "<init>()V": (_t, [self]) => {
        self.n = BigInt(Date.now());
      },
      "<init>(III)V": (_t, [self, y, m, d]) => {
        self.n = BigInt(new Date(y, m, d, 0, 0, 0, 0).getTime());
      },
      "<init>(IIII)V": (_t, [self, y, m, d, h]) => {
        self.n = BigInt(new Date(y, m, d, h, 0, 0, 0).getTime());
      },
      "<init>(IIIII)V": (_t, [self, y, m, d, h, mi]) => {
        self.n = BigInt(new Date(y, m, d, h, mi, 0, 0).getTime());
      },
      "<init>(IIIIII)V": (_t, [self, y, m, d, h, mi, s]) => {
        self.n = BigInt(new Date(y, m, d, h, mi, s, 0).getTime());
      },
      "<init>(IIIIIII)V": (_t, [self, y, m, d, h, mi, s, ms]) => {
        self.n = BigInt(new Date(y, m, d, h, mi, s, ms).getTime());
      },
      "<init>(Ljava/util/TimeZone;)V": (_t, [self]) => {
        self.n = BigInt(Date.now());
      },
      "<init>(Ljava/util/Locale;)V": (_t, [self]) => {
        self.n = BigInt(Date.now());
      },
      "isLeapYear(I)Z": (_t, [_s, y]) => y % 4 === 0 && y % 100 !== 0 || y % 400 === 0,
      "getActualMaximum(I)I": (_t, [_s, field]) => maxFor(field, false),
      "getActualMinimum(I)I": (_t, [_s, field]) => minFor(field),
      "getMaximum(I)I": (_t, [_s, field]) => maxFor(field, false),
      "getMinimum(I)I": (_t, [_s, field]) => minFor(field)
    }
  };
  function maxFor(field, _inDST) {
    switch (field) {
      case CAL_FIELD.ERA:
        return 1;
      case CAL_FIELD.YEAR:
        return 292278994;
      case CAL_FIELD.MONTH:
        return 11;
      case CAL_FIELD.WEEK_OF_YEAR:
        return 53;
      case CAL_FIELD.WEEK_OF_MONTH:
        return 6;
      case CAL_FIELD.DAY_OF_MONTH:
        return 31;
      case CAL_FIELD.DAY_OF_YEAR:
        return 366;
      case CAL_FIELD.DAY_OF_WEEK:
        return 6;
      case CAL_FIELD.DAY_OF_WEEK_IN_MONTH:
        return 6;
      case CAL_FIELD.AM_PM:
        return 1;
      case CAL_FIELD.HOUR:
        return 11;
      case CAL_FIELD.HOUR_OF_DAY:
        return 23;
      case CAL_FIELD.MINUTE:
        return 59;
      case CAL_FIELD.SECOND:
        return 59;
      case CAL_FIELD.MILLISECOND:
        return 999;
      default:
        return 0;
    }
  }
  function minFor(field) {
    switch (field) {
      case CAL_FIELD.DAY_OF_WEEK_IN_MONTH:
        return 1;
      default:
        return 0;
    }
  }
  var timeZoneClass = {
    name: "java/util/TimeZone",
    statics: {
      "getDefault()Ljava/util/TimeZone;": (t) => {
        const tz = new JObject(t.jvm.loadClass("java/util/TimeZone"));
        tz.n = "Etc/GMT";
        return tz;
      },
      "getTimeZone(Ljava/lang/String;)Ljava/util/TimeZone;": (t) => {
        const tz = new JObject(t.jvm.loadClass("java/util/TimeZone"));
        tz.n = "Etc/GMT";
        return tz;
      }
    },
    methods: {
      "getID()Ljava/lang/String;": (_t, [self]) => self.n ?? "Etc/GMT",
      "getOffset(I)I": () => 0,
      "getRawOffset()I": () => 0,
      "inDaylightTime()Z": () => false,
      "useDaylightTime()Z": () => false
    }
  };
  function scheduleTask(t, timer, task, delay, period, fixedRate) {
    const jvm = t.jvm;
    if (task === null) throw jvm.npe();
    if (delay < 0 || period < 0) throw jvm.throwable("java/lang/IllegalArgumentException");
    if (timer.n.cancelled) throw jvm.throwable("java/lang/IllegalStateException", "Timer already cancelled.");
    const peer2 = task.n;
    if (peer2.handle !== null || peer2.cancelled) throw jvm.throwable("java/lang/IllegalStateException", "Task already scheduled or cancelled");
    timer.n.tasks.add(task);
    let next = performance.now() + delay;
    const fire = () => {
      if (peer2.cancelled || timer.n.cancelled || jvm.halted) return;
      jvm.postEvent((et2) => {
        if (peer2.cancelled || peer2.running) return false;
        const run = jvm.findVirtual(task.cls, "run()V");
        if (!run) return false;
        peer2.running = true;
        peer2.lastRun = BigInt(Date.now());
        jvm.pushCall(et2, run, [task], () => {
          peer2.running = false;
        });
        return true;
      });
      if (period > 0) {
        next = fixedRate ? next + period : performance.now() + period;
        peer2.handle = setTimeout(fire, Math.max(0, next - performance.now()));
      } else {
        peer2.handle = null;
        timer.n.tasks.delete(task);
      }
    };
    peer2.handle = setTimeout(fire, delay);
  }
  var timerClass = {
    name: "java/util/Timer",
    methods: {
      "<init>()V": (_t, [self]) => {
        self.n = { cancelled: false, tasks: /* @__PURE__ */ new Set() };
      },
      "schedule(Ljava/util/TimerTask;J)V": (t, [self, task, delay]) => scheduleTask(t, self, task, Number(delay), 0, false),
      "schedule(Ljava/util/TimerTask;JJ)V": (t, [self, task, delay, period]) => {
        if (period <= 0n) throw t.jvm.throwable("java/lang/IllegalArgumentException");
        scheduleTask(t, self, task, Number(delay), Number(period), false);
      },
      "scheduleAtFixedRate(Ljava/util/TimerTask;JJ)V": (t, [self, task, delay, period]) => {
        if (period <= 0n) throw t.jvm.throwable("java/lang/IllegalArgumentException");
        scheduleTask(t, self, task, Number(delay), Number(period), true);
      },
      "schedule(Ljava/util/TimerTask;Ljava/util/Date;)V": (t, [self, task, date]) => scheduleTask(t, self, task, Math.max(0, Number(date.n) - Date.now()), 0, false),
      "cancel()V": (_t, [self]) => {
        self.n.cancelled = true;
        for (const task of self.n.tasks) {
          const peer2 = task.n;
          if (peer2.handle !== null) clearTimeout(peer2.handle);
          peer2.handle = null;
        }
        self.n.tasks.clear();
      }
    }
  };
  var timerTaskClass = {
    name: "java/util/TimerTask",
    interfaces: ["java/lang/Runnable"],
    flags: ACC_ABSTRACT,
    methods: {
      "<init>()V": (_t, [self]) => {
        self.n = { cancelled: false, handle: null, running: false, lastRun: 0n };
      },
      "cancel()Z": (_t, [self]) => {
        const peer2 = self.n;
        const wasScheduled = peer2.handle !== null && !peer2.cancelled;
        peer2.cancelled = true;
        if (peer2.handle !== null) clearTimeout(peer2.handle);
        peer2.handle = null;
        return wasScheduled;
      },
      "scheduledExecutionTime()J": (_t, [self]) => self.n.lastRun
    }
  };
  var utilNatives = [
    randomClass,
    vectorClass,
    stackClass,
    { name: "java/util/Enumeration", flags: ACC_INTERFACE | ACC_ABSTRACT },
    nativeEnumeration,
    hashtableClass,
    dateClass,
    calendarClass,
    gregorianCalendarClass,
    timeZoneClass,
    timerClass,
    timerTaskClass
  ];

  // work/arc-alt/j2me-web-main/src/jvm/natives/vendor.ts
  var platform2 = (t) => t.jvm.platform;
  var STATUS_STOP = 0;
  var STATUS_PLAY = 1;
  var STATUS_PAUSE = 2;
  function createClip(t, type, data) {
    return { handle: platform2(t).audio.createClip(type, data), status: STATUS_STOP };
  }
  var samsungAudioClip = {
    name: "com/samsung/util/AudioClip",
    fields: { "TYPE_MMF:I": 1, "TYPE_MP3:I": 2, "TYPE_MIDI:I": 3 },
    statics: { "isSupported()Z": () => true },
    methods: {
      "<init>(ILjava/lang/String;)V": (t, [self, type, path]) => {
        if (path === null) throw t.jvm.npe();
        const data = platform2(t).getResource(path);
        if (!data) throw t.jvm.throwable("java/io/IOException", `Audio resource not found: ${path}`);
        self.n = createClip(t, type, data);
      },
      "<init>(I[BII)V": (t, [self, type, bytes, off, len]) => {
        checkArrayRange(t.jvm, bytes, off, len);
        const d = bytes.d;
        self.n = createClip(t, type, new Uint8Array(d.buffer, d.byteOffset + off, len).slice());
      },
      "play(II)V": (t, [self, loops, volume]) => {
        if (loops < -1 || loops > 255) throw t.jvm.throwable("java/lang/IllegalArgumentException", `loop ${loops}`);
        if (volume < 0 || volume > 5) throw t.jvm.throwable("java/lang/IllegalArgumentException", `volume ${volume}`);
        const p = self.n;
        p.handle.play(loops, volume);
        p.status = STATUS_PLAY;
      },
      "pause()V": (_t, [self]) => {
        const p = self.n;
        p.handle.pause();
        p.status = STATUS_PAUSE;
      },
      "resume()V": (_t, [self]) => {
        const p = self.n;
        p.handle.resume();
        p.status = STATUS_PLAY;
      },
      "stop()V": (_t, [self]) => {
        const p = self.n;
        p.handle.stop();
        p.status = STATUS_STOP;
      },
      "getStatus()I": (_t, [self]) => self.n.status
    }
  };
  var samsungVibration = {
    name: "com/samsung/util/Vibration",
    statics: {
      "start(II)V": (t, [duration]) => platform2(t).config.vibrate(Math.min(2e3, Math.max(0, duration) * 1e3)),
      "stop()V": (t) => platform2(t).config.vibrate(0),
      "isSupported()Z": () => true
    }
  };
  var samsungLight = {
    name: "com/samsung/util/LCDLight",
    statics: {
      "on(I)V": () => {
      },
      "off()V": () => {
      },
      "isSupported()Z": () => false
    }
  };
  var vendorNatives = [samsungAudioClip, samsungVibration, samsungLight];

  // work/arc-alt/j2me-web-main/src/jvm/natives/index.ts
  var allNatives = [
    ...langNatives,
    ...ioNatives,
    ...utilNatives,
    ...midletNatives,
    ...lcduiNatives,
    ...mediaNatives,
    ...rmsNatives,
    ...vendorNatives
  ];

  // work/arc-alt/j2me-web-main/src/platform/audio.ts
  var CLIP_MMF = 1;
  var CLIP_MP3 = 2;
  var CLIP_MIDI = 3;
  var AudioService = class {
    constructor(log) {
      this.log = log;
    }
    warned = /* @__PURE__ */ new Set();
    muted = false;
    createClip(type, data) {
      const format = type === CLIP_MMF ? "MMF (SMAF)" : type === CLIP_MP3 ? "MP3" : type === CLIP_MIDI ? "MIDI" : `type ${type}`;
      if (!this.warned.has(format)) {
        this.warned.add(format);
        this.log("info", `Audio clip format ${format} (${data.length} bytes) is not playable yet`);
      }
      return { play() {
      }, pause() {
      }, resume() {
      }, stop() {
      } };
    }
  };

  // work/arc-alt/j2me-web-main/src/platform/display.ts
  var DisplayService = class {
    constructor(platform3) {
      this.platform = platform3;
      this.back = createSurface(platform3.config.width, platform3.config.height, "#ffffff");
    }
    current = null;
    back;
    displayObject = null;
    graphics = null;
    repaintPending = false;
    paintQueued = false;
    painting = false;
    /** Bitmask of game actions currently held / pressed since the last getKeyStates() (GameCanvas). */
    heldActions = 0;
    latchedActions = 0;
    get jvm() {
      return this.platform.jvm;
    }
    get width() {
      return this.platform.config.width;
    }
    get height() {
      return this.platform.config.height;
    }
    isCanvas(obj) {
      return obj !== null && this.jvm.isInstance(obj, "javax/microedition/lcdui/Canvas");
    }
    displayFor() {
      if (!this.displayObject) {
        this.displayObject = new JObject(this.jvm.loadClass("javax/microedition/lcdui/Display"));
        this.displayObject.n = this;
      }
      return this.displayObject;
    }
    /** Graphics bound to the screen back buffer (reset before every paint). */
    screenGraphics() {
      if (!this.graphics) this.graphics = this.platform.newGraphics(this.back);
      this.graphics.n.reset();
      return this.graphics;
    }
    setCurrent(next) {
      if (next === this.current) {
        if (next) this.requestRepaint();
        return;
      }
      const prev = this.current;
      if (next && this.jvm.isInstance(next, "javax/microedition/lcdui/Alert")) {
        const ap = next.n;
        ap.prev = prev;
        ap.timer = null;
        this.current = next;
        if (prev && this.isCanvas(prev)) this.callLater(prev, "hideNotify()V", []);
        this.callLater(next, "showNotify()V", []);
        return;
      }
      this.current = next;
      if (prev && this.isCanvas(prev)) this.callLater(prev, "hideNotify()V", []);
      if (next && this.isCanvas(next)) {
        this.callLater(next, "showNotify()V", []);
        this.requestRepaint();
      } else if (next) {
        this.platform.config.log("warn", `Screen-based UI (${next.cls.name}) is not supported yet`);
      }
    }
    /**
     * 关掉当前显示的 Alert，回到它覆盖的那个 Displayable。
     *
     * Alert 是本模拟器里唯一被真正画出来的非 Canvas Displayable，
     * 所以它不走 setCurrent 的 Screen 分支，而是在这里单独收尾：
     * 记下被覆盖的对象 → 恢复 current → 触发 hideNotify → 重绘。
     *
     * @param fromTimeout true 表示是 setTimeout 到点自动关（不再回传命令）。
     */
    dismissAlert(alert, fromTimeout) {
      if (this.current !== alert) return;
      const peer2 = alert.n;
      if (peer2?.timer) {
        clearTimeout(peer2.timer);
        peer2.timer = null;
      }
      const prev = peer2?.prev ?? null;
      this.current = prev;
      if (prev) {
        if (this.isCanvas(prev)) {
          this.callLater(prev, "showNotify()V", []);
          this.requestRepaint();
        }
      }
      if (!fromTimeout) {
        const listener = prev?.n ? prev.n.listener : null;
        if (listener) {
          const cmd = this.okCommand(listener);
          if (cmd) this.callLater(listener, "commandAction(Ljavax/microedition/lcdui/Command;Ljavax/microedition/lcdui/Displayable;)V", [
            cmd,
            prev
          ]);
        }
      }
    }
    /** 在命令监听器上找 OK 命令（Alert 按键关闭时按 MIDP 规范选它）。 */
    okCommand(listener) {
      const commands = listener.n?.commands ?? [];
      return commands.find(
        (c) => c.n.type === 1
        /* COMMAND_OK */
      ) ?? null;
    }
    callLater(obj, key, args) {
      const jvm = this.jvm;
      jvm.postEvent((t) => {
        const m = jvm.findVirtual(obj.cls, key);
        if (!m) return false;
        if (m.impl) {
          m.impl(t, [obj, ...args]);
          return false;
        }
        jvm.pushCall(t, m, [obj, ...args]);
        return true;
      });
    }
    requestRepaint() {
      this.repaintPending = true;
      if (this.paintQueued) return;
      this.paintQueued = true;
      this.jvm.postEvent((t) => {
        this.paintQueued = false;
        return this.startPaint(t);
      });
    }
    /** Pushes paint(Graphics) on `t`. Returns true when a Java frame was pushed. */
    startPaint(t) {
      if (!this.repaintPending || this.painting) return false;
      const canvas = this.current;
      this.repaintPending = false;
      if (!canvas || !this.isCanvas(canvas)) return false;
      const jvm = this.jvm;
      const paint = jvm.findVirtual(canvas.cls, "paint(Ljavax/microedition/lcdui/Graphics;)V");
      if (!paint) return false;
      this.painting = true;
      jvm.pushCall(t, paint, [canvas, this.screenGraphics()], () => {
        this.painting = false;
        this.present();
        jvm.wake();
      });
      return paint.impl === null;
    }
    serviceRepaints(t) {
      if (!this.repaintPending && !this.painting) return;
      if (t.isEventThread) {
        if (this.painting) return;
        return this.startPaint(t) ? INVOKED : void 0;
      }
      t.state = WAITING;
      t.condition = () => !this.repaintPending && !this.painting;
      this.jvm.wake();
      return BLOCK;
    }
    present() {
      this.platform.config.present(this.back);
    }
    postKey(kind, code) {
      const action = gameActionOf(code);
      if (action) {
        const bit = 1 << action;
        if (kind === "pressed") {
          this.heldActions |= bit;
          this.latchedActions |= bit;
        } else if (kind === "released") {
          this.heldActions &= ~bit;
        }
      }
      const jvm = this.jvm;
      const current = this.current;
      if ((code === KEY_SOFT_LEFT || code === KEY_SOFT_RIGHT) && current) {
        const command = commandForSoftKey(current, code);
        if (command) {
          if (kind === "pressed") {
            const listener = current.n.listener;
            jvm.postEvent((t) => {
              const m = jvm.findVirtual(listener.cls, "commandAction(Ljavax/microedition/lcdui/Command;Ljavax/microedition/lcdui/Displayable;)V");
              if (!m || m.impl) return false;
              jvm.pushCall(t, m, [listener, command, current]);
              return true;
            });
          }
          return;
        }
      }
      const key = kind === "pressed" ? "keyPressed(I)V" : kind === "released" ? "keyReleased(I)V" : "keyRepeated(I)V";
      if (kind === "pressed" && this.current && this.jvm.isInstance(this.current, "javax/microedition/lcdui/Alert")) {
        this.dismissAlert(this.current, false);
        return;
      }
      jvm.postEvent((t) => {
        const canvas = this.current;
        if (!canvas || !this.isCanvas(canvas)) return false;
        const m = jvm.findVirtual(canvas.cls, key);
        if (!m || m.impl) return false;
        jvm.pushCall(t, m, [canvas, code]);
        return true;
      });
    }
    postPointer(kind, x, y) {
      const jvm = this.jvm;
      const key = kind === "pressed" ? "pointerPressed(II)V" : kind === "released" ? "pointerReleased(II)V" : "pointerDragged(II)V";
      jvm.postEvent((t) => {
        const canvas = this.current;
        if (!canvas || !this.isCanvas(canvas)) return false;
        const m = jvm.findVirtual(canvas.cls, key);
        if (!m || m.impl) return false;
        jvm.pushCall(t, m, [canvas, x, y]);
        return true;
      });
    }
    consumeKeyStates() {
      const states = this.heldActions | this.latchedActions;
      this.latchedActions = 0;
      return states;
    }
  };

  // work/arc-alt/j2me-web-main/src/platform/rms.ts
  var RmsService = class {
    prefix;
    memory = /* @__PURE__ */ new Map();
    storageBroken = false;
    constructor(storageId) {
      this.prefix = `j2me-web:rms:${storageId}:`;
    }
    getItem(key) {
      if (!this.storageBroken) {
        try {
          return localStorage.getItem(key);
        } catch {
          this.storageBroken = true;
        }
      }
      return this.memory.get(key) ?? null;
    }
    setItem(key, value) {
      this.memory.set(key, value);
      if (this.storageBroken) return;
      try {
        localStorage.setItem(key, value);
      } catch {
        this.storageBroken = true;
      }
    }
    list() {
      const names = /* @__PURE__ */ new Set();
      try {
        for (let i = 0; i < localStorage.length; i++) {
          const key = localStorage.key(i);
          if (key?.startsWith(this.prefix)) names.add(key.slice(this.prefix.length));
        }
      } catch {
      }
      for (const key of this.memory.keys()) if (key.startsWith(this.prefix)) names.add(key.slice(this.prefix.length));
      return [...names];
    }
    load(name) {
      const raw = this.getItem(this.prefix + name);
      if (raw === null) return null;
      try {
        const json = JSON.parse(raw);
        const records = /* @__PURE__ */ new Map();
        for (const [id, b64] of Object.entries(json.r)) records.set(Number(id), bytesFromBase64(b64));
        return { nextId: json.n, version: json.v, lastModified: json.m, records };
      } catch {
        return null;
      }
    }
    save(name, data) {
      const r = {};
      for (const [id, bytes] of data.records) r[id] = base64FromBytes(bytes);
      this.setItem(this.prefix + name, JSON.stringify({ n: data.nextId, v: data.version, m: data.lastModified, r }));
    }
    delete(name) {
      this.memory.delete(this.prefix + name);
      try {
        localStorage.removeItem(this.prefix + name);
      } catch {
      }
    }
    /** All stores of this suite, e.g. for export. */
    exportAll() {
      const out = {};
      for (const name of this.list()) out[name] = this.getItem(this.prefix + name) ?? "";
      return out;
    }
  };

  // work/arc-alt/j2me-web-main/src/platform/platform.ts
  var Platform = class {
    constructor(config) {
      this.config = config;
      this.display = new DisplayService(this);
      this.rms = new RmsService(config.storageId);
      this.audio = new AudioService(config.log);
      for (const path of config.resources.keys()) this.lowerCaseResources.set(path.toLowerCase(), path);
    }
    jvm;
    display;
    rms;
    audio;
    runtimeObject = null;
    midlet = null;
    fonts = /* @__PURE__ */ new Map();
    lowerCaseResources = /* @__PURE__ */ new Map();
    attach(jvm) {
      this.jvm = jvm;
      jvm.platform = this;
    }
    onMidletCreated(midlet) {
      this.midlet = midlet;
    }
    getResource(path) {
      const clean = path.replace(/^\/+/, "");
      const exact = this.config.resources.get(clean);
      if (exact) return exact;
      const alt = this.lowerCaseResources.get(clean.toLowerCase());
      return alt ? this.config.resources.get(alt) : null;
    }
    appProperty(key) {
      return this.config.manifest.get(key) ?? null;
    }
    systemProperty(key) {
      switch (key) {
        case "microedition.platform":
          return "j2me-web";
        case "microedition.encoding":
          return "ISO-8859-1";
        case "microedition.configuration":
          return "CLDC-1.1";
        case "microedition.profiles":
          return "MIDP-2.0";
        case "microedition.locale":
          return this.config.locale ?? "en-US";
        case "microedition.media.version":
          return "1.1";
        case "supports.mixing":
          return "false";
        default:
          return null;
      }
    }
    font(face, style, size) {
      const key = `${face}:${style}:${size}`;
      let obj = this.fonts.get(key);
      if (!obj) {
        obj = new JObject(this.jvm.loadClass("javax/microedition/lcdui/Font"));
        obj.n = new FontPeer(face, style, size, this.config.fontSizes ?? { small: 12, medium: 14, large: 16 });
        this.fonts.set(key, obj);
      }
      return obj;
    }
    defaultFont() {
      const obj = this.font(0, 0, 0);
      return { peer: obj.n, obj };
    }
    newGraphics(surface) {
      const g = new JObject(this.jvm.loadClass("javax/microedition/lcdui/Graphics"));
      g.n = new GraphicsPeer(surface, () => this.defaultFont());
      return g;
    }
  };

  // work/arc-alt/j2me-web-main/src/player/detect.ts
  var HINT_KEYS = ["MIDxlet-ScreenSize", "Nokia-MIDlet-Original-Display-Size", "SEMC-Screen-Size"];
  function parseSize(value) {
    const m = value?.match(/(\d+)\s*[x,*]\s*(\d+)/i);
    if (!m) return null;
    const width = Number(m[1]);
    const height = Number(m[2]);
    return width >= 64 && height >= 64 && width <= 1024 && height <= 1024 ? { width, height } : null;
  }
  var HEIGHT_FOR_WIDTH = { 128: 128, 176: 220, 208: 208, 240: 320, 320: 240, 352: 416, 480: 800 };
  function detectScreenSize(jar, fileName = "") {
    for (const key of HINT_KEYS) {
      const size = parseSize(jar.manifest.get(key));
      if (size) return size;
    }
    const fromName = parseSize(fileName);
    if (fromName) return fromName;
    const widths = /* @__PURE__ */ new Map();
    for (const [path, bytes] of jar.entries) {
      const lower = path.toLowerCase();
      if (lower.endsWith(".png") && isPng(bytes) && bytes.length >= 24) {
        const w = bytes[16] << 24 | bytes[17] << 16 | bytes[18] << 8 | bytes[19];
        if (HEIGHT_FOR_WIDTH[w]) widths.set(w, (widths.get(w) ?? 0) + 1);
        continue;
      }
      if ((lower.endsWith(".jpg") || lower.endsWith(".jpeg")) && isJpeg(bytes)) {
        const size = jpegSize(bytes);
        if (size && HEIGHT_FOR_WIDTH[size.width]) widths.set(size.width, (widths.get(size.width) ?? 0) + 1);
      }
    }
    const best = [...widths.entries()].sort((a, b) => b[1] - a[1] || b[0] - a[0])[0];
    if (best) {
      const width = best[0];
      let height = HEIGHT_FOR_WIDTH[width];
      if (width === 176 && usesPackage(jar, "com/nokia")) height = 208;
      return { width, height };
    }
    return { width: 240, height: 320 };
  }
  function usesPackage(jar, prefix) {
    const needle = new TextEncoder().encode(prefix);
    for (const [path, bytes] of jar.entries) {
      if (!path.endsWith(".class")) continue;
      outer: for (let i = 0; i + needle.length <= bytes.length; i++) {
        for (let j = 0; j < needle.length; j++) if (bytes[i + j] !== needle[j]) continue outer;
        return true;
      }
    }
    return false;
  }

  // work/arc-alt/j2me-web-main/src/player/presets.ts
  var PRESETS = [
    {
      name: "Forgotten Warrior",
      preset: {
        screen: { width: 176, height: 220 },
        keys: { KeyZ: 53, KeyX: 50, KeyA: 55, KeyS: 57, KeyD: 48 },
        keyHelp: [
          ["\u2190/\u2192 \u6216 4/6", "\u884C\u8D70"],
          ["X \u6216 2", "\u8DF3\u8DC3\uFF08\u8DD1\u52A8\u65F6\u5411\u79FB\u52A8\u65B9\u5411\u8DF3\uFF09"],
          ["Z \u6216 5", "\u653B\u51FB"],
          ["A \u6216 7", "HP \u836F"],
          ["S \u6216 9", "MP \u836F"],
          ["D \u6216 0", "\u5FC5\u6740\u6280"],
          ["\u2191/\u2193", "\u697C\u68AF\u548C\u6D1E\u7A74"]
        ],
        touchActions: [
          { label: "\u653B\u51FB", code: 53 },
          { label: "\u8DF3\u8DC3", code: 50 },
          { label: "HP", code: 55 },
          { label: "MP", code: 57 },
          { label: "\u5FC5\u6740", code: 48 }
        ],
        chords: [
          { held: -3, pressed: 50, send: 49 },
          { held: -4, pressed: 50, send: 51 },
          { held: 52, pressed: 50, send: 49 },
          { held: 54, pressed: 50, send: 51 }
        ],
        repressHeldDirections: true
      }
    }
  ];
  function findPreset(name, vendor) {
    const entry = PRESETS.find((p) => p.name === name && (!p.vendor || p.vendor === vendor));
    return entry?.preset ?? {};
  }

  // work/arc-alt/j2me-web-main/src/player/player.ts
  function inspectJar(jar, fileName) {
    const midlets = listMidlets(jar.manifest);
    const name = jar.manifest.get("MIDlet-Name") ?? midlets[0]?.name ?? fileName.replace(/\.jar$/i, "");
    const vendor = jar.manifest.get("MIDlet-Vendor") ?? "";
    return {
      name,
      vendor,
      version: jar.manifest.get("MIDlet-Version") ?? "",
      size: findPreset(name, vendor).screen ?? detectScreenSize(jar, fileName),
      iconDataUrl: extractIcon(jar, jar.manifest.get("MIDlet-Icon") ?? midlets[0]?.icon ?? "")
    };
  }
  function extractIcon(jar, path) {
    const clean = path.trim().replace(/^\/+/, "");
    if (!clean) return null;
    const entry = [...jar.entries.entries()].find(([p]) => p.toLowerCase() === clean.toLowerCase());
    if (!entry || !isPng(entry[1])) return null;
    try {
      const img = decodePng(entry[1]);
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      canvas.getContext("2d").putImageData(new ImageData(img.data, img.width, img.height), 0, 0);
      return canvas.toDataURL("image/png");
    } catch {
      return null;
    }
  }
  var GamePlayer = class {
    jar;
    info;
    preset;
    /** 实际使用的存档身份。导出/导入必须用它，不能重新推导。 */
    storageId;
    screen;
    jvm;
    platform;
    midletClass;
    screenCtx;
    /** 构造器里建好的带节流日志函数，prepareImages 等异步流程也要用它。 */
    log;
    constructor(bytes, fileName, callbacks = {}, resolution) {
      this.jar = readJar(bytes);
      const midlets = listMidlets(this.jar.manifest);
      if (!midlets.length) throw new Error("JAR \u6E05\u5355\u91CC\u6CA1\u6709 MIDlet-1 \u2014\u2014 \u8FD9\u4E0D\u662F J2ME \u6E38\u620F\uFF1F");
      this.midletClass = midlets[0].className;
      this.info = inspectJar(this.jar, fileName);
      this.preset = findPreset(this.info.name, this.info.vendor);
      const { width, height } = resolution ?? this.info.size;
      this.screen = document.createElement("canvas");
      this.screen.width = width;
      this.screen.height = height;
      this.screen.className = "screen";
      this.screenCtx = this.screen.getContext("2d", { alpha: false });
      this.screenCtx.imageSmoothingEnabled = false;
      this.screenCtx.fillStyle = "#000";
      this.screenCtx.fillRect(0, 0, width, height);
      const REPEAT_LIMIT = 3;
      const REPEAT_EVERY = 1e3;
      const REPEAT_SUMMARIES = 5;
      const seen = /* @__PURE__ */ new Map();
      const log = (level, message) => {
        const key = `${level}|${message}`;
        const rec = seen.get(key);
        if (rec === void 0) {
          seen.set(key, { n: 1, summaries: 0 });
        } else {
          rec.n += 1;
          if (rec.n > REPEAT_LIMIT && rec.n % REPEAT_EVERY !== 0) {
            if (rec.summaries >= REPEAT_SUMMARIES) return;
            rec.summaries += 1;
          }
        }
        const n = rec ? rec.n : 1;
        const suffix = n <= REPEAT_LIMIT ? "" : ` (\xD7${n})`;
        (level === "error" ? console.error : level === "warn" ? console.warn : console.log)(`[j2me] ${message}${suffix}`);
        callbacks.onLog?.(level, message + suffix);
      };
      this.log = log;
      this.storageId = window.__PACK__?.identity?.storageId ?? `${this.info.vendor}|${this.info.name}`;
      this.platform = new Platform({
        width,
        height,
        manifest: this.jar.manifest,
        resources: this.jar.entries,
        // 打包构建会指定 storageId；默认仍从 jar 清单推导。
        // 同域名部署多个游戏包时，推导出的 vendor|name 可能撞车导致存档串档。
        storageId: this.storageId,
        present: (surface) => this.screenCtx.drawImage(surface.canvas, 0, 0),
        vibrate: (ms) => {
          try {
            navigator.vibrate?.(ms);
          } catch {
          }
        },
        log,
        onExit: () => log("info", "MIDlet exited"),
        locale: navigator.language
      });
      this.jvm = new Jvm({ log, onHalt: (reason, message) => callbacks.onHalt?.(reason, message) }, this.jar.entries, allNatives);
      this.platform.attach(this.jvm);
    }
    /**
     * 启动前把 jar 里的 JPEG 全部解码好。
     *
     * 浏览器解码 JPEG 是异步的，而 MIDP 的 `Image.createImage(InputStream)` 是同步的，
     * 所以必须在 MIDlet 跑起来之前把像素准备好，运行时才能同步查表（详见 gfx/jpeg.ts）。
     * 没有 jpg 的游戏这一句是零成本的空转。
     */
    async prepareImages() {
      const result = await prewarmImages(this.jar.entries, (done, total, name) => {
        if (total > 8 && done % 8 !== 0 && done !== total) return;
        this.log("info", `\u9884\u89E3\u7801 JPEG ${done}/${total}\uFF1A${name.split("/").pop()}`);
      });
      if (result.total > 0) {
        this.log(
          "info",
          `JPEG \u9884\u89E3\u7801\u5B8C\u6210\uFF1A${result.decoded}/${result.total} \u5F20\u6210\u529F${result.failed ? `\uFF0C${result.failed} \u5F20\u5931\u8D25` : ""}`
        );
      }
      return result;
    }
    start() {
      this.jvm.startMidlet(this.midletClass);
    }
    stop() {
      this.jvm.halt("exit");
    }
    key(kind, code) {
      if (!this.jvm.halted) this.platform.display.postKey(kind, code);
    }
  };

  // work/arc-alt/j2me-web-main/src/player/input.ts
  var DIRECTIONS = /* @__PURE__ */ new Set([KEY_UP, KEY_DOWN, KEY_LEFT, KEY_RIGHT, KEY_NUM2, KEY_NUM4, KEY_NUM6, KEY_NUM8]);
  var InputManager = class {
    constructor(send, options) {
      this.send = send;
      this.options = options;
    }
    held = [];
    press(source, code) {
      const existing = this.held.find((h) => h.source === source);
      if (existing) {
        this.send("repeated", existing.sent);
        return;
      }
      const chord = this.options.chords.find((c) => c.pressed === code && this.held.some((h) => h.sent === c.held));
      const sent = chord ? chord.send : code;
      const alreadyDown = this.held.some((h) => h.sent === sent);
      this.held.push({ source, code, sent });
      if (!alreadyDown) this.send("pressed", sent);
    }
    release(source) {
      const index = this.held.findIndex((h) => h.source === source);
      if (index < 0) return;
      const [released] = this.held.splice(index, 1);
      if (this.held.some((h) => h.sent === released.sent)) return;
      this.send("released", released.sent);
      if (this.options.repressHeldDirections && !DIRECTIONS.has(released.sent)) {
        for (let i = this.held.length - 1; i >= 0; i--) {
          if (DIRECTIONS.has(this.held[i].sent)) {
            this.send("pressed", this.held[i].sent);
            break;
          }
        }
      }
    }
    releaseAll(prefix = "") {
      for (const h of [...this.held]) if (h.source.startsWith(prefix)) this.release(h.source);
    }
    isHeld(source) {
      return this.held.some((h) => h.source === source);
    }
  };

  // work/arc-alt/j2me-web-main/src/player/keymap.ts
  var DEFAULT_KEYMAP = {
    ArrowUp: KEY_UP,
    ArrowDown: KEY_DOWN,
    ArrowLeft: KEY_LEFT,
    ArrowRight: KEY_RIGHT,
    Enter: KEY_FIRE,
    NumpadEnter: KEY_FIRE,
    Space: KEY_FIRE,
    F1: KEY_SOFT_LEFT,
    KeyQ: KEY_SOFT_LEFT,
    F2: KEY_SOFT_RIGHT,
    KeyE: KEY_SOFT_RIGHT,
    Backspace: KEY_CLEAR,
    NumpadMultiply: KEY_STAR,
    NumpadDivide: KEY_POUND,
    Minus: KEY_STAR,
    Equal: KEY_POUND,
    ...Object.fromEntries(Array.from({ length: 10 }, (_, i) => [`Digit${i}`, 48 + i])),
    ...Object.fromEntries(Array.from({ length: 10 }, (_, i) => [`Numpad${i}`, 48 + i]))
  };

  // work/arc-alt/j2me-web-main/src/player/library.ts
  var DEFAULT_DB_NAME = "j2me-web";
  var STORE = "games";
  function dbName() {
    return window.__PACK__?.identity?.databaseName ?? DEFAULT_DB_NAME;
  }
  function openDb() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(dbName(), 1);
      req.onupgradeneeded = () => {
        req.result.createObjectStore(STORE, { keyPath: "id" });
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }
  async function withStore(mode, fn) {
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, mode);
      const req = fn(tx.objectStore(STORE));
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    }).finally(() => db.close());
  }
  async function gameId(bytes) {
    const digest = await crypto.subtle.digest("SHA-256", bytes);
    return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("").slice(0, 32);
  }
  async function saveGame(record) {
    await withStore("readwrite", (s) => s.put(record));
  }
  async function loadGame(id) {
    return withStore("readonly", (s) => s.get(id));
  }
  async function listGames() {
    const all = await withStore("readonly", (s) => s.getAll());
    return all.map(({ bytes: _bytes, ...summary }) => summary).sort((a, b) => Math.max(b.lastPlayedAt, b.addedAt) - Math.max(a.lastPlayedAt, a.addedAt));
  }
  return __toCommonJS(arcade_exports);
})();
