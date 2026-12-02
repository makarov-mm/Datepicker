/**
 * A simple jQuery datepicker.
 *
 * createDatepicker(onSelect, initialDate) builds a calendar popup and returns it
 * as a jQuery element; the caller is responsible for positioning it and adding
 * it to the page. The popup removes itself once a day has been picked.
 */
(function (global, $) {
    'use strict';

    const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'];
    const WEEK_DAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
    const DAYS_IN_WEEK = 7;

    // The multi-argument Date constructor maps years 0 through 99 to 1900 through 1999.
    function localDate(year, month, day) {
        const date = new Date(2000, 0, 1);
        date.setFullYear(year, month, day);
        return date;
    }

    function getDaysInMonth(year, month) {
        // Day 0 of the next month is the last day of the requested one.
        return localDate(year, month + 1, 0).getDate();
    }

    /**
     * @param {function(Date): void} [onSelect] Called with the picked date.
     * @param {Date} [initialDate] Month to show first; defaults to today.
     * @returns {jQuery} The datepicker element.
     */
    function createDatepicker(onSelect, initialDate) {
        const start = initialDate instanceof Date && !isNaN(initialDate) ? initialDate : new Date();
        let year = start.getFullYear();
        let month = start.getMonth();

        const picker = $('<div>').addClass('datepicker-window');
        const title = $('<span>');
        const daysTable = $('<table>').addClass('datepicker-window-table');

        function render() {
            title.text(`${MONTH_NAMES[month]} ${year}`);
            daysTable.empty();

            const today = new Date();
            const todayDay = today.getFullYear() === year && today.getMonth() === month
                ? today.getDate()
                : 0;
            const daysCount = getDaysInMonth(year, month);
            // Monday-based index of the first day of the month (0 = Mo ... 6 = Su).
            const firstDayOffset = (localDate(year, month, 1).getDay() + 6) % DAYS_IN_WEEK;

            for (let day = 1 - firstDayOffset; day <= daysCount;) {
                const row = $('<tr>').appendTo(daysTable);

                for (let i = 0; i < DAYS_IN_WEEK; ++i, ++day) {
                    const cell = $('<td>').appendTo(row);

                    if (day < 1 || day > daysCount) {
                        continue;
                    }

                    cell.text(day)
                        .addClass('datepicker-day')
                        .toggleClass('datepicker-today', day === todayDay)
                        .data('day', day);
                }
            }
        }

        function shiftMonth(delta) {
            const shifted = localDate(year, month + delta, 1);
            year = shifted.getFullYear();
            month = shifted.getMonth();
            render();
        }

        function createNavButton(label, delta) {
            return $('<a>')
                .attr({ href: '#', role: 'button', 'aria-label': label, title: label })
                // Keep focus where it is, so the picker can be used from a focused input.
                .on('mousedown', (e) => e.preventDefault())
                .on('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    shiftMonth(delta);
                });
        }

        const header = $('<div>')
            .addClass('datepicker-window-header')
            .append(createNavButton('Previous month', -1), title, createNavButton('Next month', 1));

        const weekDaysTable = $('<table>')
            .addClass('datepicker-window-days')
            .append($('<tr>').append(WEEK_DAYS.map((name) => $('<td>').text(name))));

        daysTable.on('click', '.datepicker-day', function () {
            const date = localDate(year, month, $(this).data('day'));
            picker.remove();

            if (typeof onSelect === 'function') {
                onSelect(date);
            }
        });

        picker.append(header, weekDaysTable, daysTable);
        render();

        return picker;
    }

    global.createDatepicker = createDatepicker;
})(window, jQuery);
