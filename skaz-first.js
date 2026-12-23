(function () {
    'use strict';
    if (window.skazFirstActive) return;
    function prioritize(item) {
        if (!item || typeof item.url !== 'string' || typeof item.url_reserve !== 'string') return;
        if (!/^https?:\/\/(?:[a-z0-9-]+\.)*(?:phncdn|ebacdn)\.com\//i.test(item.url)) return;
        if (!/^https?:\/\/si\.skaz\.tv\/proxy\//i.test(item.url_reserve)) return;
        var direct = item.url;
        item.url = item.url_reserve;
        item.url_reserve = direct;
    }
    Lampa.Player.listener.follow('start', prioritize);
    window.skazFirstActive = true;
}());
