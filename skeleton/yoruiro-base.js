/* Yoruiro Ledger Kit — shared skeleton (YBase)
   Store / settings / aggregation / CSV / formatting / small UI helpers.
   Plain script, no modules, so apps work from file:// as well as HTTP. */
(function (global) {
  'use strict';

  function uid() {
    return 'r' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  }

  /* ---------- Store: localStorage-backed record list, namespaced per app ---------- */
  function Store(namespace) {
    this.key = 'ybase:' + namespace + ':records';
  }
  Store.prototype.all = function () {
    try {
      var v = JSON.parse(localStorage.getItem(this.key));
      return Array.isArray(v) ? v : [];
    } catch (e) { return []; }
  };
  Store.prototype._saveAll = function (list) {
    localStorage.setItem(this.key, JSON.stringify(list));
  };
  Store.prototype.add = function (record) {
    var list = this.all();
    record.id = record.id || uid();
    record.createdAt = record.createdAt || Date.now();
    list.push(record);
    this._saveAll(list);
    return record;
  };
  Store.prototype.update = function (id, patch) {
    var list = this.all();
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) {
        for (var k in patch) { if (Object.prototype.hasOwnProperty.call(patch, k)) list[i][k] = patch[k]; }
        list[i].updatedAt = Date.now();
        this._saveAll(list);
        return list[i];
      }
    }
    return null;
  };
  Store.prototype.remove = function (id) {
    this._saveAll(this.all().filter(function (r) { return r.id !== id; }));
  };
  Store.prototype.get = function (id) {
    var list = this.all();
    for (var i = 0; i < list.length; i++) { if (list[i].id === id) return list[i]; }
    return null;
  };
  Store.prototype.clear = function () { this._saveAll([]); };

  /* ---------- Settings: one object per app ---------- */
  function settings(namespace, patch) {
    var key = 'ybase:' + namespace + ':settings';
    var cur = {};
    try { cur = JSON.parse(localStorage.getItem(key)) || {}; } catch (e) { cur = {}; }
    if (patch) {
      for (var k in patch) { if (Object.prototype.hasOwnProperty.call(patch, k)) cur[k] = patch[k]; }
      localStorage.setItem(key, JSON.stringify(cur));
    }
    return cur;
  }

  /* ---------- Aggregation ---------- */
  function sumBy(list, fn) {
    var s = 0;
    for (var i = 0; i < list.length; i++) { var v = Number(fn(list[i])) || 0; s += v; }
    return s;
  }
  function groupBy(list, keyFn) {
    var out = {};
    for (var i = 0; i < list.length; i++) {
      var k = keyFn(list[i]);
      if (!out[k]) out[k] = [];
      out[k].push(list[i]);
    }
    return out;
  }
  function monthKey(dateStr) { return (dateStr || '').slice(0, 7); } /* YYYY-MM */
  function dayKey(dateStr) { return (dateStr || '').slice(0, 10); }   /* YYYY-MM-DD */

  /* ---------- Formatting ---------- */
  function yen(n) { return '¥' + (Math.round(Number(n) || 0)).toLocaleString('ja-JP'); }
  function num(n) { return (Number(n) || 0).toLocaleString('ja-JP'); }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function today() {
    var d = new Date();
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }
  function thisMonth() { return today().slice(0, 7); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  /* ---------- CSV ---------- */
  function csvCell(v) {
    v = v == null ? '' : String(v);
    return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v;
  }
  function toCSV(rows, columns) {
    var lines = [columns.map(function (c) { return csvCell(c.label); }).join(',')];
    rows.forEach(function (r) {
      lines.push(columns.map(function (c) { return csvCell(r[c.key]); }).join(','));
    });
    return '\uFEFF' + lines.join('\r\n'); /* BOM so Excel reads UTF-8 */
  }
  function parseCSV(text) {
    text = String(text || '').replace(/^\uFEFF/, '');
    var rows = [], row = [], cell = '', inQ = false, i, ch;
    for (i = 0; i < text.length; i++) {
      ch = text[i];
      if (inQ) {
        if (ch === '"') {
          if (text[i + 1] === '"') { cell += '"'; i++; } else { inQ = false; }
        } else { cell += ch; }
      } else if (ch === '"') { inQ = true; }
      else if (ch === ',') { row.push(cell); cell = ''; }
      else if (ch === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; }
      else if (ch !== '\r') { cell += ch; }
    }
    if (cell !== '' || row.length) { row.push(cell); rows.push(row); }
    return rows.filter(function (r) { return r.length > 1 || (r[0] && r[0] !== ''); });
  }
  function download(filename, text) {
    var blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 300);
  }

  /* ---------- UI helpers ---------- */
  function toast(msg) {
    var el = document.getElementById('yb-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'yb-toast';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(el._t);
    el._t = setTimeout(function () { el.classList.remove('show'); }, 2200);
  }
  function confirmDialog(msg) { return window.confirm(msg); }

  global.YBase = {
    uid: uid, Store: Store, settings: settings,
    sumBy: sumBy, groupBy: groupBy, monthKey: monthKey, dayKey: dayKey,
    yen: yen, num: num, today: today, thisMonth: thisMonth, esc: esc,
    toCSV: toCSV, parseCSV: parseCSV, download: download,
    toast: toast, confirmDialog: confirmDialog
  };
})(window);
