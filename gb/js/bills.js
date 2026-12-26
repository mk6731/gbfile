/*
 * لیست بارنامه‌های ثبت‌شده (ذخیرهٔ مرورگر - localStorage)
 * - هر بار خروجی PDF/JPG گرفته شود، بارنامه ذخیره می‌شود
 * - اگر شمارهٔ بارنامه (in_a) تکراری باشد، همان رکورد به‌روز می‌شود
 * - جستجو روی همهٔ فیلدها، با نرمال‌سازی ارقام و حروف فارسی/عربی
 */
(function () {
    'use strict';

    var KEY = 'gb_bills_v1';

    // ---------- ذخیره‌سازی ----------
    function readAll() {
        try {
            var list = JSON.parse(localStorage.getItem(KEY) || '[]');
            return Array.isArray(list) ? list : [];
        } catch (e) {
            return [];
        }
    }

    function writeAll(list) {
        localStorage.setItem(KEY, JSON.stringify(list));
    }

    // ---------- کمک‌ها ----------
    function normalize(text) {
        return String(text || '')
            .replace(/[\u06F0-\u06F9]/g, function (c) { return String(c.charCodeAt(0) - 0x06F0); })
            .replace(/[\u0660-\u0669]/g, function (c) { return String(c.charCodeAt(0) - 0x0660); })
            .replace(/\u064A/g, '\u06CC')   // ي -> ی
            .replace(/\u0643/g, '\u06A9')   // ك -> ک
            .replace(/[\u200C\u200B\u00A0]/g, ' ')
            .replace(/\s+/g, ' ')
            .trim()
            .toLowerCase();
    }

    function formValues() {
        var data = {};
        $('#barname input[name]').each(function () {
            data[this.name] = this.value;
        });
        return data;
    }

    function fillForm(data) {
        $('#barname input[name]').each(function () {
            this.value = Object.prototype.hasOwnProperty.call(data, this.name) ? data[this.name] : '';
        });
        if (typeof updateSpanValues === 'function') {
            updateSpanValues();
        }
    }

    function formatSaved(iso) {
        try {
            var d = new Date(iso);
            return d.toLocaleString('fa-IR', { timeZone: 'Asia/Tehran' });
        } catch (e) {
            return iso;
        }
    }

    // ---------- ذخیرهٔ بارنامهٔ فعلی ----------
    function saveCurrent() {
        var data = formValues();
        var number = normalize(data.in_a);
        var list = readAll();
        var now = new Date().toISOString();

        var record = {
            id: String(Date.now()) + Math.random().toString(36).slice(2, 7),
            savedAt: now,
            number: data.in_a || '',
            date: data.in_b || '',
            data: data
        };

        var idx = -1;
        if (number !== '') {
            for (var i = 0; i < list.length; i++) {
                if (normalize(list[i].number) === number) { idx = i; break; }
            }
        }

        if (idx >= 0) {
            record.id = list[idx].id;
            list[idx] = record;
        } else {
            list.unshift(record);
        }
        writeAll(list);
        render();
    }

    // ---------- جدول و جستجو ----------
    function searchText(rec) {
        var parts = [rec.number, rec.date];
        Object.keys(rec.data || {}).forEach(function (k) { parts.push(rec.data[k]); });
        return normalize(parts.join(' | '));
    }

    function description(rec) {
        var d = rec.data || {};
        var text = [d.in_i, d.in_m].filter(function (v) { return v && String(v).trim() !== ''; }).join(' — ');
        return text.length > 80 ? text.slice(0, 80) + '…' : text;
    }

    function cell(text) {
        var td = document.createElement('td');
        td.textContent = text || '—';
        return td;
    }

    function button(label, cls, handler) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'btn btn-sm ' + cls;
        b.textContent = label;
        b.addEventListener('click', handler);
        return b;
    }

    function render() {
        var query = normalize($('#bills_search').val());
        var tokens = query === '' ? [] : query.split(' ');
        var list = readAll();

        var filtered = list.filter(function (rec) {
            if (tokens.length === 0) { return true; }
            var hay = searchText(rec);
            return tokens.every(function (t) { return hay.indexOf(t) !== -1; });
        });

        var body = document.getElementById('bills_body');
        body.textContent = '';

        filtered.forEach(function (rec) {
            var tr = document.createElement('tr');
            tr.appendChild(cell(rec.number));
            tr.appendChild(cell(rec.date));
            tr.appendChild(cell(formatSaved(rec.savedAt)));
            tr.appendChild(cell(description(rec)));

            var actions = document.createElement('td');
            actions.className = 'bills-actions';
            actions.appendChild(button('بارگذاری در فرم', 'btn-primary', function () {
                fillForm(rec.data);
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }));
            actions.appendChild(button('حذف', 'btn-outline-danger', function () {
                if (!window.confirm('این بارنامه از لیست حذف شود؟')) { return; }
                writeAll(readAll().filter(function (r) { return r.id !== rec.id; }));
                render();
            }));
            tr.appendChild(actions);
            body.appendChild(tr);
        });

        document.getElementById('bills_count').textContent = String(filtered.length);
        document.getElementById('bills_empty').style.display = list.length === 0 ? '' : 'none';
    }

    // ---------- راه‌اندازی ----------
    $(function () {
        $('#bills_search').on('input', render);
        render();
        // مقادیر فرم (اگر مرورگر بازیابی کرده باشد) را در فیلدهای خروجی هم نشان بده
        if (typeof updateSpanValues === 'function') {
            updateSpanValues();
        }
    });

    window.gbBills = { saveCurrent: saveCurrent, render: render };
})();
