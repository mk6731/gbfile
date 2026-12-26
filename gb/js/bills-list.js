/*
 * صفحهٔ لیست بارنامه‌ها: جستجو، صفحه‌بندی (هر صفحه ۱۰ مورد)، بارگذاری و حذف
 */
(function () {
    'use strict';

    var PAGE_SIZE = 10;
    var page = 1;

    function $id(id) { return document.getElementById(id); }

    function el(tag, cls, text) {
        var node = document.createElement(tag);
        if (cls) { node.className = cls; }
        if (text !== undefined && text !== null) { node.textContent = text; }
        return node;
    }

    function formatSaved(iso) {
        try {
            return new Date(iso).toLocaleString('fa-IR', { timeZone: 'Asia/Tehran' });
        } catch (e) {
            return iso;
        }
    }

    function description(rec) {
        var d = rec.data || {};
        var text = [d.in_i, d.in_m]
            .filter(function (v) { return v && String(v).trim() !== ''; })
            .join(' — ');
        return text.length > 80 ? text.slice(0, 80) + '…' : text;
    }

    function searchText(rec) {
        var parts = [rec.number, rec.date];
        Object.keys(rec.data || {}).forEach(function (k) { parts.push(rec.data[k]); });
        return window.gbBills.normalize(parts.join(' | '));
    }

    function matches(rec, tokens) {
        if (tokens.length === 0) { return true; }
        var hay = searchText(rec);
        return tokens.every(function (t) { return hay.indexOf(t) !== -1; });
    }

    function loadRecord(rec) {
        localStorage.setItem(window.gbBills.PENDING, rec.id);
        window.location.href = 'index.php';
    }

    function deleteRecord(rec) {
        if (!window.confirm('این بارنامه از لیست حذف شود؟')) { return; }
        window.gbBills.writeAll(window.gbBills.readAll().filter(function (r) { return r.id !== rec.id; }));
        render();
    }

    function buildRow(rec) {
        var tr = el('tr');
        tr.appendChild(el('td', '', rec.number || '—'));
        tr.appendChild(el('td', '', rec.date || '—'));
        tr.appendChild(el('td', '', formatSaved(rec.savedAt)));
        tr.appendChild(el('td', 'desc', description(rec) || '—'));

        var actions = el('td', 'actions');
        var loadBtn = el('button', 'btn btn-primary', 'بارگذاری در فرم');
        loadBtn.type = 'button';
        loadBtn.addEventListener('click', function () { loadRecord(rec); });
        var delBtn = el('button', 'btn btn-danger', 'حذف');
        delBtn.type = 'button';
        delBtn.addEventListener('click', function () { deleteRecord(rec); });
        actions.appendChild(loadBtn);
        actions.appendChild(delBtn);
        tr.appendChild(actions);
        return tr;
    }

    function renderPager(totalPages) {
        var pager = $id('bills_pager');
        pager.textContent = '';
        if (totalPages <= 1) { return; }

        function pageBtn(label, target, disabled) {
            var b = el('button', 'btn btn-outline-secondary', label);
            b.type = 'button';
            b.disabled = disabled;
            b.addEventListener('click', function () {
                page = target;
                render();
            });
            return b;
        }

        pager.appendChild(pageBtn('قبلی', page - 1, page <= 1));
        pager.appendChild(el('span', 'pager-info', 'صفحه ' + page + ' از ' + totalPages));
        pager.appendChild(pageBtn('بعدی', page + 1, page >= totalPages));
    }

    function render() {
        var query = window.gbBills.normalize($id('bills_search').value);
        var tokens = query === '' ? [] : query.split(' ');
        var all = window.gbBills.readAll();
        var filtered = all.filter(function (rec) { return matches(rec, tokens); });

        var totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
        if (page > totalPages) { page = totalPages; }
        if (page < 1) { page = 1; }

        var start = (page - 1) * PAGE_SIZE;
        var slice = filtered.slice(start, start + PAGE_SIZE);

        var body = $id('bills_body');
        body.textContent = '';
        slice.forEach(function (rec) { body.appendChild(buildRow(rec)); });

        $id('bills_count').textContent = String(filtered.length);
        $id('bills_empty').style.display = all.length === 0 ? '' : 'none';
        $id('bills_nomatch').style.display = (all.length > 0 && filtered.length === 0) ? '' : 'none';
        renderPager(totalPages);
    }

    document.addEventListener('DOMContentLoaded', function () {
        $id('bills_search').addEventListener('input', function () {
            page = 1;
            render();
        });
        render();
    });
})();
