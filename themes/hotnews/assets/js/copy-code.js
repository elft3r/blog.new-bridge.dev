// Adds a "Copy" button to every code block.
(function () {
  var blocks = document.querySelectorAll('.story-body pre');
  if (!blocks.length) return;

  function copy(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (resolve, reject) {
      var area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      try { document.execCommand('copy') ? resolve() : reject(); } catch (e) { reject(e); }
      document.body.removeChild(area);
    });
  }

  blocks.forEach(function (pre) {
    var wrap = document.createElement('div');
    wrap.className = 'code-block';
    pre.parentNode.insertBefore(wrap, pre);
    wrap.appendChild(pre);

    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'copy-button';
    button.textContent = 'Copy';
    button.setAttribute('aria-label', 'Copy code to clipboard');
    wrap.appendChild(button);

    var timer;
    button.addEventListener('click', function () {
      var code = pre.querySelector('code') || pre;
      copy(code.innerText.replace(/\n$/, '')).then(function () {
        button.textContent = 'Copied';
      }, function () {
        button.textContent = 'Failed';
      }).then(function () {
        clearTimeout(timer);
        timer = setTimeout(function () { button.textContent = 'Copy'; }, 2000);
      });
    });
  });
})();
