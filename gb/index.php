<?php 
date_default_timezone_set('Asia/Tehran');
require "lib/jdf.php";
?>
<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">

    <title>Bar name</title>

    <link rel="stylesheet" href="css/base.css?v=41">
    <link rel="stylesheet" href="lib/bootstrap.rtl.min.css">
    <script src="lib/jquery-3.7.0.min.js"></script>
    <script src="lib/bootstrap.bundle.min.js"></script>
    <script src="lib/sweetalert.min.js"></script>
    <script src="lib/jspdf.min.js"></script>    
    <script src="lib/num2char.js"></script>    
    <script src="lib/html2canvas.min.js"></script>    
    <script src="lib/dom-to-image.min.js"></script>    
    <script src="lib/FileSaver.min.js"></script>


</head>
<body>

    <form id="barname">
        <input type="text" class="copy" name="in_a">
        <input type="text" class="copy" name="in_b" value="<?php echo jdate("y/m/d - H:i:s") ?>">
        <input type="text" class="copy" name="in_c">
        <input type="text" class="copy" name="in_d">
        <input type="text" class="copy" name="in_e">
        <input type="text" class="copy" name="in_f">
        <input type="text" class="copy" name="in_g">
        <input type="text" class="copy" name="in_h">
        <input type="text" class="copy" name="in_i">
        <input type="text" class="copy" name="in_j">
        <input type="text" class="copy" name="in_k">
        <input type="text" class="copy" name="in_l">
        <input type="text" class="copy" name="in_m">
        <input type="text" class="copy" name="in_n">
        <input type="text" class="copy" name="in_o">
        <input type="text" class="copy" name="in_p">
        <input type="text" class="copy" name="in_q">
        <input type="text" class="copy" name="in_r">
        <input type="text" class="copy" name="in_s">
        <input type="text" class="copy" name="in_t">
        <input type="text" class="copy" name="in_u">
        <input type="text" class="copy" name="in_v">
        <input type="text" class="copy" name="in_w">
        <input type="text" class="copy" name="in_w_1">
        <input type="text" class="copy" name="in_w_2">
        <input type="text" class="copy" name="in_w_3">
        <input type="text" class="copy" name="in_x">
        <input type="text" class="copy" name="in_y">
        <input type="text" class="copy" name="in_z">
        <input type="text" class="copy" name="in_1a">
        <input type="text" class="copy" name="in_1b">
        <input type="text" class="copy" name="in_1c">
        <input type="text" class="copy" name="in_1d">
        <input type="text" class="copy" name="in_1e">
        <input type="text" class="copy" name="in_1f">
        <input type="number " class="copy" name="in_1g">
        <input type="number " class="copy" name="in_1h">
        <input type="number " class="copy" name="in_1i">
        <input type="number " class="copy" name="in_1j">
        <input type="number " class="copy" name="in_1k">
        <input type="number " class="copy" name="in_1l">
        <input type="number " class="copy" name="in_1m">
        <input type="number " class="copy" name="in_1n">
        <input type="text" class="copy" name="in_1o">
        <input type="text" class="copy" name="in_1p">
        <input type="text" class="copy" name="in_1q">
        <input type="text" class="copy" name="in_1r">
        <input type="text" class="copy" name="in_1s">

        <input type="text" id="ou_a">
        <input type="text" id="ou_b" value="<?php echo jdate("y/m/d - H:i:s") ?>">
        <input type="text" id="ou_f">
        <input type="text" id="ou_g">
        <input type="text" id="ou_h">
        <input type="text" id="ou_i">
        <input type="text" id="ou_j">
        <input type="text" id="ou_k">
        <input type="text" id="ou_l">
        <input type="text" id="ou_m">
        <input type="text" id="ou_n">
        <input type="text" id="ou_o">
        <input type="text" id="ou_p">
        <input type="text" id="ou_q">
        <input type="text" id="ou_r">
        <input type="text" id="ou_s">
        <input type="text" id="ou_t">
        <input type="text" id="ou_u">
        <input type="text" id="ou_v">
        <input type="text" id="ou_w">
        <input type="text" id="ou_w_1">
        <input type="text" id="ou_w_2">
        <input type="text" id="ou_w_3">

        <input type="text" id="ou_y">
        <input type="text" id="ou_z">
        <input type="text" id="ou_1a">
        <input type="text" id="ou_1b">
        <input type="text" id="ou_1c">
        <input type="text" id="ou_1d">
        <input type="text" id="ou_1e">
        <input type="text" id="ou_1f">
        <input type="text" id="ou_1g">
        <input type="text" id="ou_1h">
        <input type="text" id="ou_1i">
        <input type="text" id="ou_1j">
        <input type="text" id="ou_1k">
        <input type="text" id="ou_1l">
        <input type="text" id="ou_1m">
        <input type="text" id="ou_1n">
        <input type="text" id="ou_1o">
        <input type="text" id="ou_1p">
        <input type="text" id="ou_1q">
        <input type="text" id="ou_1s">

        <input type="text" id="ou_price_n">
        <input type="text" id="ou_price_1n">
        <input type="text" id="ou_price_char">

        <input type="text" id="ou_remaining">
        <input type="text" id="ou_1remaining">

        <input type="text" id="ou_daryafty_driver">
        <input type="text" id="ou_arzeshe_kala">

        <div id="pdf_btn"  class="btn btn-primary mb-5 px-3 ltr" onclick="pdf()">PDF دانلود نسخه</div>
        <div id="jpg_btn"  class="btn btn-primary mb-5 px-3 ltr" onclick="jpg()">JPG دانلود نسخه</div>


        <img class="stamp" id="stamp_company" src="media/stamps/company-seal.png?v=2" alt="">
        <img class="stamp" id="stamp_manager" src="media/stamps/manager-stamp.png?v=2" alt="">

    </form>
    <div id="imageContainer">
    </div>

    <img id="logo" src="https://iran-barr.com/wp-content/uploads/2023/06/30-1.png">

    <section id="bills">
        <div class="bills-card">
            <h5 class="bills-title">بارنامه‌های ثبت‌شده</h5>
            <input type="search" id="bills_search" placeholder="جستجو: شماره، تاریخ، نام، کد ملی، پلاک، ...">
            <div class="bills-meta"><span id="bills_count">0</span> مورد</div>
            <div class="bills-scroll">
                <table class="bills-table">
                    <thead>
                        <tr>
                            <th>شماره بارنامه</th>
                            <th>تاریخ</th>
                            <th>ذخیره شده در</th>
                            <th>توضیح</th>
                            <th>عملیات</th>
                        </tr>
                    </thead>
                    <tbody id="bills_body"></tbody>
                </table>
            </div>
            <div class="bills-empty" id="bills_empty">بارنامه‌ای ذخیره نشده است.</div>
        </div>
    </section>

    <script src="js/base.js?v=33"></script>
    <script src="js/bills.js?v=1"></script>

    <script src="js/export.js?v=1"></script>

</body>
</html>