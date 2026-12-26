/*
 * ذخیرهٔ بارنامه‌ها (localStorage) - مشترک بین صفحهٔ فرم و صفحهٔ لیست
 * - صفحهٔ فرم (index.php): ذخیرهٔ بارنامهٔ فعلی بعد از خروجی PDF/JPG
 *   و بارگذاری بارنامه‌ای که از صفحهٔ لیست انتخاب شده
 * - صفحهٔ لیست (bills.html): در bills-list.js
 */
(function () {
    'use strict';

    var KEY = 'gb_bills_v1';
    var PENDING = 'gb_pending_load';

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

    // نرمال‌سازی برای جستجو: ارقام فارسی/عربی، «ي/ك» عربی، فاصله‌ها
    function normalize(text) {
        return String(text || '')
            .replace(/[\u06F0-\u06F9]/g, function (c) { return String(c.charCodeAt(0) - 0x06F0); })
            .replace(/[\u0660-\u0669]/g, function (c) { return String(c.charCodeAt(0) - 0x0660); })
            .replace(/\u064A/g, '\u06CC')
            .replace(/\u0643/g, '\u06A9')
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

    // ذخیرهٔ بارنامهٔ فعلی؛ اگر شمارهٔ تکراری باشد همان رکورد به‌روز می‌شود
    function saveCurrent() {
        var data = formValues();
        var number = normalize(data.in_a);
        var list = readAll();

        var record = {
            id: String(Date.now()) + Math.random().toString(36).slice(2, 7),
            savedAt: new Date().toISOString(),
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
    }

    // فقط در صفحهٔ فرم اجرا شود
    $(function () {
        if (!document.getElementById('barname')) { return; }

        var pendingId = localStorage.getItem(PENDING);
        if (pendingId) {
            localStorage.removeItem(PENDING);
            var rec = readAll().filter(function (r) { return r.id === pendingId; })[0];
            if (rec) {
                fillForm(rec.data);
                window.scrollTo(0, 0);
                return;
            }
        }
        if (typeof updateSpanValues === 'function') {
            updateSpanValues();
        }
    });

    window.gbBills = {
        readAll: readAll,
        writeAll: writeAll,
        normalize: normalize,
        saveCurrent: saveCurrent,
        fillForm: fillForm,
        PENDING: PENDING
    };
})();
