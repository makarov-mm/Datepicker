# Datepicker

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![jQuery](https://img.shields.io/badge/jQuery-0769AD?logo=jquery&logoColor=white)

[![GitHub Sponsors](https://img.shields.io/github/sponsors/makarov-mm?style=flat&logo=github)](https://github.com/sponsors/makarov-mm)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?logo=linkedin&logoColor=white)](https://www.linkedin.com/in/makarov-mm/)
[![Threads](https://img.shields.io/badge/Threads-000000?logo=threads&logoColor=white)](https://www.threads.net/@m.m.makarov)
[![Instagram](https://img.shields.io/badge/Instagram-E4405F?logo=instagram&logoColor=white)](https://www.instagram.com/m.m.makarov/)

A simple, lightweight datepicker built on jQuery.

![Datepicker](datepicker.png)

## Features

- Month calendar with a Monday-first week and a highlighted weekend column
- Previous / next month navigation
- Today's date is highlighted
- Returns a native `Date` through a callback
- Single dependency: jQuery (bundled as `jquery.js`)

## Demo

Open `index.html` in a browser and click the input field.

## Usage

Include the styles and scripts:

```html
<link href="datepicker.css" rel="stylesheet" />
<script src="jquery.js"></script>
<script src="datepicker.js"></script>
```

Create a datepicker, position it and add it to the page:

```js
const input = $('#date');
const offset = input.offset();

createDatepicker((date) => input.val(date.toLocaleDateString()))
    .css({ left: offset.left, top: offset.top + input.outerHeight() })
    .appendTo('body');
```

## API

### `createDatepicker(onSelect, initialDate)`

| Parameter     | Type                   | Description                                         |
| ------------- | ---------------------- | --------------------------------------------------- |
| `onSelect`    | `(date: Date) => void` | Optional. Called with the date the user picked.     |
| `initialDate` | `Date`                 | Optional. Month to show first. Defaults to today.   |

Returns the datepicker as a jQuery element with the `datepicker-window` class.
It is absolutely positioned, so set `left` / `top` before showing it. The element
removes itself from the page after a day is picked.

## Files

| File                    | Description                    |
| ----------------------- | ------------------------------ |
| `datepicker.js`         | The datepicker                 |
| `datepicker.css`        | Styles                         |
| `datepicker-arrows.png` | Navigation arrows sprite       |
| `index.html`            | Demo page                      |
| `jquery.js`             | jQuery 2.1.3                   |

## Support

If you found this project interesting or useful, you can [support my work on GitHub Sponsors](https://github.com/sponsors/makarov-mm).
