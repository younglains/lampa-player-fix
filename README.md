(function () {
    'use strict';

    function install() {
        var player = window.Lampa && window.Lampa.Player;
        if (!player || typeof player.play !== 'function' || player.play.lampaSkipPreroll) return;

        var originalPlay = player.play;
        function play(item) {
            if (item && typeof item === 'object' && item.vast_url) {
                var withoutPreroll = {};
                Object.keys(item).forEach(function (key) {
                    withoutPreroll[key] = item[key];
                });
                withoutPreroll.vast_url = '';
                withoutPreroll.vast_msg = '';
                arguments[0] = withoutPreroll;
            }

            return originalPlay.apply(this, arguments);
        }

        play.lampaSkipPreroll = true;
        player.play = play;
    }

    if (window.appready) {
        install();
    } else if (window.Lampa && window.Lampa.Listener) {
        window.Lampa.Listener.follow('app', function (event) {
            if (event.type === 'ready') install();
        });
    }
}());
