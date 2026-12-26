/*
 * خروجی PDF / JPG از فرم بارنامه
 * - قبل از ساخت تصویر صبر می‌کند همهٔ تصاویر (از جمله مهرها) کامل لود شوند
 * - دکمه‌ها و استایل‌های موقت بعد از خروجی (حتی در صورت خطا) برمی‌گردند
 * - نسبت تصویر فرم حفظ می‌شود (کشیده نمی‌شود)
 * - بعد از خروجی موفق، بارنامه در لیست ذخیره می‌شود (bills.js)
 */
(function () {
    'use strict';

    var FORM_ID = 'barname';
    var SCALE = 2;          // کیفیت بالاتر برای خروجی (عرض/ارتفاع دو برابر)
    var JPEG_QUALITY = 0.95;

    function getJsPDF() {
        return (window.jspdf && window.jspdf.jsPDF) || window.jsPDF;
    }

    function fileBaseName() {
        var el = document.querySelector('input[name="in_a"]');
        var name = el ? String(el.value || '').trim() : '';
        name = name.replace(/[\\\/:*?"<>|\r\n]+/g, '_');
        return name || 'barname';
    }

    // منتظر می‌ماند همهٔ تصاویر داخل فرم کامل لود شوند (مهرها و ...)
    // حداکثر ۱۰ ثانیه صبر می‌کند؛ اگر تصویری دیر لود شود، خروجی با همان وضعیت ساخته می‌شود
    var IMAGE_WAIT_MS = 10000;

    function waitForImages(root) {
        var imgs = [].slice.call(root.querySelectorAll('img'));
        var pending = imgs.map(function (img) {
            if (img.complete && img.naturalWidth > 0) {
                return Promise.resolve();
            }
            return new Promise(function (resolve) {
                img.addEventListener('load', resolve, { once: true });
                img.addEventListener('error', resolve, { once: true });
            });
        });
        var timeout = new Promise(function (resolve) {
            setTimeout(resolve, IMAGE_WAIT_MS);
        });
        return Promise.race([Promise.all(pending), timeout]);
    }

    function capture() {
        var el = document.getElementById(FORM_ID);
        return waitForImages(el).then(function () {
            return html2canvas(el, { scale: SCALE, logging: false });
        });
    }

    function canvasToJpegBlob(canvas) {
        return new Promise(function (resolve, reject) {
            canvas.toBlob(function (blob) {
                if (blob) { resolve(blob); } else { reject(new Error('ساخت JPG ناموفق بود')); }
            }, 'image/jpeg', JPEG_QUALITY);
        });
    }

    function makePdf(canvas, name) {
        var JsPDF = getJsPDF();
        var pdf = new JsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait' });
        var pageW = 210;
        var pageH = 297;
        // اندازه را طوری محاسبه می‌کنیم که نسبت تصویر حفظ شود و از صفحه بیرون نزند
        var w = pageW;
        var h = pageW * canvas.height / canvas.width;
        if (h > pageH) {
            h = pageH;
            w = pageH * canvas.width / canvas.height;
        }
        var x = (pageW - w) / 2;
        pdf.addImage(canvas.toDataURL('image/jpeg', JPEG_QUALITY), 'JPEG', x, 0, w, h);
        saveAs(pdf.output('blob'), name + '.pdf');
    }

    function makeJpg(canvas, name) {
        return canvasToJpegBlob(canvas).then(function (blob) {
            saveAs(blob, name + '.jpg');
        });
    }

    function run(kind) {
        var $btns = $('#pdf_btn, #jpg_btn');
        var name = fileBaseName();

        $btns.hide();
        document.body.classList.add('capturing');
        if (kind === 'jpg') {
            document.body.classList.add('capturing-bg');
        }

        return capture()
            .then(function (canvas) {
                if (kind === 'pdf') {
                    makePdf(canvas, name);
                } else {
                    return makeJpg(canvas, name);
                }
            })
            .then(function () {
                // ذخیره در لیست؛ خطای آن نباید خروجی را خراب کند
                try {
                    if (window.gbBills) { window.gbBills.saveCurrent(); }
                } catch (e) {
                    console.error(e);
                }
            })
            .catch(function (err) {
                console.error(err);
                if (window.swal) {
                    swal('خطا', 'ساخت فایل انجام نشد. لطفاً دوباره تلاش کنید.', 'error');
                } else {
                    alert('ساخت فایل انجام نشد. لطفاً دوباره تلاش کنید.');
                }
            })
            .finally(function () {
                document.body.classList.remove('capturing', 'capturing-bg');
                $btns.css('display', '');
            });
    }

    window.pdf = function () { return run('pdf'); };
    window.jpg = function () { return run('jpg'); };
})();
