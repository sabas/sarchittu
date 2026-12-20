/*
 * Bootstrap Image Gallery JS Demo 3.0.1
 * https://github.com/blueimp/Bootstrap-Image-Gallery
 *
 * Copyright 2013, Sebastian Tschan
 * https://blueimp.net
 *
 * Licensed under the MIT license:
 * http://www.opensource.org/licenses/MIT
 */

/*jslint unparam: true */
/*global blueimp, $ */

$(function () {
    'use strict';
    $.getJSON('../foto.json', function (result) {
        var linksContainer = $('#links'), baseUrl;
        $.each(result, function (index, photo) {
            $('<a/>')
                .append($('<img>').prop('src', photo['th']))
                .prop('href', photo['img'])
                .attr('data-gallery', '')
                .appendTo(linksContainer);
        });
});
});
