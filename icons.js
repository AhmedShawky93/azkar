/* طمأنينة — أيقونات خطية واحدة الشكل.
   كلها على شبكة 24، بسماكة 1.7، وبلون النص نفسه، فلا تختلف من جهاز لجهاز
   ولا تكسر هدوء الواجهة كما تفعل الرموز التعبيرية. */

(function () {
  const PATHS = {
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    back: '<path d="M10 6l6 6-6 6"/>',
    go: '<path d="M14 6l-6 6 6 6"/>',
    chevron: '<path d="M9 6l6 6-6 6"/>',

    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4"/>',
    moon: '<path d="M20 14.6A8.4 8.4 0 0 1 9.4 4 8.5 8.5 0 1 0 20 14.6z"/>',
    moonstar: '<path d="M19 14.2A7.6 7.6 0 0 1 9.8 5 7.7 7.7 0 1 0 19 14.2z"/><path d="M16.5 4.2l.6 1.6 1.6.6-1.6.6-.6 1.6-.6-1.6-1.6-.6 1.6-.6z"/>',
    sunrise: '<path d="M12 4.5v3.5M5.8 9.3 7 10.5M18.2 9.3 17 10.5M3 18h18"/><path d="M7.8 14.2a4.2 4.2 0 0 1 8.4 0"/>',
    mosque: '<path d="M12 3.6c2.3 1.9 3.3 3.3 3.3 4.7H8.7c0-1.4 1-2.8 3.3-4.7z"/><path d="M6.2 20v-6.6a5.8 5.8 0 0 1 11.6 0V20"/><path d="M3.5 20h17M3.5 20v-6.4M20.5 20v-6.4"/>',
    drop: '<path d="M12 3.4c3 3.6 5 6.2 5 8.8a5 5 0 0 1-10 0c0-2.6 2-5.2 5-8.8z"/>',
    house: '<path d="M4 10.6 12 4l8 6.6"/><path d="M6.2 9.4V20h11.6V9.4"/><path d="M10 20v-5.2h4V20"/>',
    cup: '<path d="M6.2 5h8.6v6.6a4.3 4.3 0 0 1-8.6 0z"/><path d="M14.8 6.8h2a2.6 2.6 0 0 1 0 5.2h-2"/><path d="M4.6 20h11.4"/>',
    route: '<path d="M12 3.6 20 20l-8-3.9L4 20z"/>',
    heart: '<path d="M12 20.2s-7.2-4.4-7.2-9.4A4.1 4.1 0 0 1 12 8.2a4.1 4.1 0 0 1 7.2 2.6c0 5-7.2 9.4-7.2 9.4z"/>',
    medical: '<rect x="4" y="4" width="16" height="16" rx="4.5"/><path d="M12 8.4v7.2M8.4 12h7.2"/>',
    dove: '<path d="M3.8 15.4c3.6 0 5.6-1.9 7.3-3.7C12.7 9.9 14.4 8.2 17 8.2c-1 1.6-1.4 2.7-1.4 4.3 0 2.9-2.1 5.4-5.2 5.4H7.6z"/><path d="M9.6 12.6 8.2 15"/>',
    kaaba: '<path d="M4 8.4 12 4l8 4.4v9L12 21.8 4 17.4z"/><path d="M4 11.2 12 15.6l8-4.4"/><path d="M12 15.6v6.2"/>',
    family: '<circle cx="8.2" cy="8" r="2.6"/><circle cx="16.2" cy="9.6" r="2.1"/><path d="M3.6 19.4c0-2.6 2-4.6 4.6-4.6s4.6 2 4.6 4.6"/><path d="M13.6 19.4c0-2.2 1.5-3.8 3.5-3.8s3.3 1.6 3.3 3.8"/>',
    cloud: '<path d="M7.2 17.8a3.9 3.9 0 0 1-.4-7.8 5 5 0 0 1 9.6-1.3 3.7 3.7 0 0 1 1.1 7.3"/><path d="M8.4 20.6 7.6 22M12.4 20.6l-.8 1.4M16.4 20.6l-.8 1.4"/>',
    book: '<path d="M7 4h9.4a1.6 1.6 0 0 1 1.6 1.6V20H8.6A1.6 1.6 0 0 1 7 18.4z"/><path d="M7 17.6h11"/><path d="M10.4 8h4.4"/>',
    bookopen: '<path d="M12 7.2C10.4 5.9 8.4 5.4 6 5.4v12c2.4 0 4.4.5 6 1.8 1.6-1.3 3.6-1.8 6-1.8v-12c-2.4 0-4.4.5-6 1.8z"/><path d="M12 7.2v12"/>',
    books: '<rect x="3.6" y="5" width="4.2" height="14" rx="1.2"/><rect x="9.6" y="5" width="4.2" height="14" rx="1.2"/><path d="M16.4 6.3l3.1.9-3.2 11.5-3.1-.9z"/>',
    sparkles: '<path d="M11.6 3.8l1.3 3.5 3.5 1.3-3.5 1.3-1.3 3.5-1.3-3.5L6.8 8.6l3.5-1.3z"/><path d="M17.4 14l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>',
    bell: '<path d="M6.6 16.2V11a5.4 5.4 0 0 1 10.8 0v5.2l1.4 2.4H5.2z"/><path d="M10 20.4a2 2 0 0 0 4 0"/>',
    pin: '<path d="M12 21.4s6.4-5.6 6.4-10.4a6.4 6.4 0 0 0-12.8 0C5.6 15.8 12 21.4 12 21.4z"/><circle cx="12" cy="10.8" r="2.3"/>',
    compass: '<circle cx="12" cy="12" r="8.2"/><path d="M15.2 8.8l-1.9 4.4-4.4 1.9 1.9-4.4z"/>',
    shield: '<path d="M12 3.6 19 6v6.1c0 4-3 6.9-7 8.3-4-1.4-7-4.3-7-8.3V6z"/>',
    leaf: '<path d="M5 19c0-8.2 6.2-13.2 14-13.2 0 8.2-5 14.2-13.2 14.2"/><path d="M5 19c3-4.2 6-6.4 10.2-7.4"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    beads: '<circle cx="12" cy="12" r="7.6"/><circle cx="12" cy="3.6" r="1.5" fill="currentColor" stroke="none"/><circle cx="20.4" cy="12" r="1.5" fill="currentColor" stroke="none"/><circle cx="12" cy="20.4" r="1.5" fill="currentColor" stroke="none"/><circle cx="3.6" cy="12" r="1.5" fill="currentColor" stroke="none"/>',
    chart: '<path d="M4 20h16"/><path d="M7.5 20v-5.6M12 20V9.4M16.5 20v-3.4"/>',
    gear: '<circle cx="12" cy="12" r="3.1"/><path d="M12 3.4v2.2M12 18.4v2.2M3.4 12h2.2M18.4 12h2.2M5.9 5.9 7.5 7.5M16.5 16.5l1.6 1.6M18.1 5.9 16.5 7.5M7.5 16.5 5.9 18.1"/>',
    check: '<path d="M5 12.6l4.6 4.6L19 7.2"/>',
    reset: '<path d="M5.6 12a6.4 6.4 0 1 1 2 4.6"/><path d="M5.4 6.6v5h5"/>',
    star: '<path d="M12 4.2l2.4 4.9 5.4.8-3.9 3.8.9 5.4-4.8-2.6-4.8 2.6.9-5.4-3.9-3.8 5.4-.8z"/>',
    copy: '<rect x="8.4" y="8.4" width="11" height="11" rx="2.2"/><path d="M15.6 5.6H6.8a2 2 0 0 0-2 2v8.8"/>',
    trash: '<path d="M5.6 7.4h12.8"/><path d="M9.4 7.4V5.6h5.2v1.8"/><path d="M7 7.4 7.9 20h8.2l.9-12.6"/>',
    play: '<path d="M8.6 5.8 18 12l-9.4 6.2z"/>',
    pause: '<path d="M9.2 5.6v12.8M14.8 5.6v12.8"/>',
    listen: '<path d="M4 9.4v5.2h2.8L11 18V6L6.8 9.4z"/><path d="M15.2 8.8a4.8 4.8 0 0 1 0 6.4"/><path d="M17.8 6.4a8 8 0 0 1 0 11.2"/>',
    tafsir: '<path d="M12 6.6C10.5 5.4 8.6 4.9 6 4.9v13c2.6 0 4.5.5 6 1.7 1.5-1.2 3.4-1.7 6-1.7v-13c-2.6 0-4.5.5-6 1.7z"/><path d="M12 6.6v13"/>',
    share: '<rect x="3.6" y="3.6" width="16.8" height="16.8" rx="3.4"/><circle cx="8.6" cy="8.6" r="1.4"/><path d="M20.4 15l-4.6-4.6L7 19"/>',
    shareNode: '<circle cx="17.6" cy="5.4" r="2.6"/><circle cx="6.4" cy="12" r="2.6"/><circle cx="17.6" cy="18.6" r="2.6"/><path d="M8.8 10.8l6.4-3.6M8.8 13.2l6.4 3.6"/>',
    mark: '<path d="M6.6 4h10.8a1 1 0 0 1 1 1v15.2L12 16.4l-6.4 3.8V5a1 1 0 0 1 1-1z"/>',
    font: '<path d="M6 18 11 6l5 12"/><path d="M7.8 14h6.4"/>'
  };

  function svg(name, size) {
    const box = document.createElement("div");
    const s = size || 20;
    box.innerHTML =
      '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s +
      '" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" ' +
      'stroke-linejoin="round" aria-hidden="true" focusable="false">' +
      (PATHS[name] || PATHS.sparkles) + "</svg>";
    return box.firstElementChild;
  }

  function html(name, size) {
    const s = size || 20;
    return (
      '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s +
      '" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" ' +
      'stroke-linejoin="round" aria-hidden="true" focusable="false">' +
      (PATHS[name] || PATHS.sparkles) + "</svg>"
    );
  }

  window.Icons = { svg, html, has: name => Object.hasOwn(PATHS, name) };
})();
