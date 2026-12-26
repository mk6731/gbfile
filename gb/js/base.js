function updateSpanValues() {

    var price = remaining = parseInt(0);

    $('input').each(function() {

        var inputName = $(this).attr("name");
        if(inputName != undefined)
        {
            var nameWithoutPrefix = inputName.substring(3);
            var spanId = 'ou_' + nameWithoutPrefix;
            $('#' + spanId).val($(this).val());
        }

    });

    if ($('input[name="in_1g"').val() !== "") { price += parseInt($('input[name="in_1g').val()); }
    if ($('input[name="in_1h').val() !== "") { price += parseInt($('input[name="in_1h').val()); }
    if ($('input[name="in_1i').val() !== "") { price += parseInt($('input[name="in_1i').val()); }
    if ($('input[name="in_1j').val() !== "") { price += parseInt($('input[name="in_1j').val()); }
    if ($('input[name="in_1k').val() !== "") { price += parseInt($('input[name="in_1k').val()); }
    if ($('input[name="in_1l').val() !== "") { price += parseInt($('input[name="in_1l').val()); }
    if ($('input[name="in_1m').val() !== "") { price += parseInt($('input[name="in_1m').val()); }
    if ($('input[name="in_1o').val() !== "") { price += parseInt($('input[name="in_1o').val()); }
    if ($('input[name="in_1p').val() !== "") { price += parseInt($('input[name="in_1p').val()); }

    if ($('input[name="in_1n"]').val() !== "") { remaining = price - ($('input[name="in_1n"]').val());}

    //$('#ou_price_n,#ou_price_1n').val(price);
    //$('#ou_remaining,#ou_1remaining').val(remaining);
    

    $('#ou_price_char').val(Num2persian(price) + ' ریال');

}

$('.copy').on('keyup', updateSpanValues);





