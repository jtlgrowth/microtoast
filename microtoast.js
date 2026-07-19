/*!
 * microtoast — a tiny, zero-dependency, accessible toast/notification component.
 * ARIA live regions, stacking, auto-dismiss, pause-on-hover, themeable via CSS
 * variables, reduced-motion aware. No framework, no build step. MIT.
 *
 *   microtoast('Saved!')
 *   microtoast('Could not save', { type: 'error' })
 *   const t = microtoast('Uploading…', { duration: 0 }); // sticky
 *   t.dismiss()
 *
 * Options: type ('info'|'success'|'error'|'warn'), duration (ms, 0 = sticky),
 * dismissible (bool), position ('top-left'|'top-right'|'bottom-left'|'bottom-right').
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory()
  else root.microtoast = factory()
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict'

  var regions = {} // position -> { el, live }

  function region(position) {
    if (regions[position]) return regions[position]
    var el = document.createElement('div')
    el.className = 'microtoast-region microtoast-' + position
    el.setAttribute('role', 'region')
    el.setAttribute('aria-label', 'Notifications')
    // a polite live region announces new toasts to screen readers
    var live = document.createElement('div')
    live.className = 'microtoast-sr'
    live.setAttribute('aria-live', 'polite')
    live.setAttribute('aria-atomic', 'true')
    document.body.appendChild(el)
    document.body.appendChild(live)
    return (regions[position] = { el: el, live: live })
  }

  function microtoast(message, opts) {
    opts = opts || {}
    var type = opts.type || 'info'
    var duration = opts.duration == null ? 4000 : opts.duration
    var dismissible = opts.dismissible !== false
    var position = opts.position || 'bottom-right'
    var r = region(position)

    // error/warn get assertive so they interrupt; info/success stay polite
    r.live.setAttribute('aria-live', (type === 'error' || type === 'warn') ? 'assertive' : 'polite')
    r.live.textContent = message

    var toast = document.createElement('div')
    toast.className = 'microtoast microtoast--' + type
    toast.setAttribute('role', 'status')

    var msg = document.createElement('span')
    msg.className = 'microtoast__msg'
    msg.textContent = message
    toast.appendChild(msg)

    var timer = null, removed = false
    function remove() {
      if (removed) return
      removed = true
      if (timer) clearTimeout(timer)
      toast.setAttribute('data-leaving', '')
      var done = function () { if (toast.parentNode) toast.parentNode.removeChild(toast) }
      // let the leave transition play, but never hang if there isn't one
      var t = setTimeout(done, 260)
      toast.addEventListener('transitionend', function () { clearTimeout(t); done() }, { once: true })
    }
    function start() { if (duration > 0) timer = setTimeout(remove, duration) }
    function pause() { if (timer) { clearTimeout(timer); timer = null } }

    if (dismissible) {
      var btn = document.createElement('button')
      btn.className = 'microtoast__close'
      btn.setAttribute('aria-label', 'Dismiss notification')
      btn.innerHTML = '&times;'
      btn.addEventListener('click', remove)
      toast.appendChild(btn)
    }

    // pause the auto-dismiss while hovered or focused, so it can be read/acted on
    toast.addEventListener('mouseenter', pause)
    toast.addEventListener('mouseleave', start)
    toast.addEventListener('focusin', pause)
    toast.addEventListener('focusout', start)

    // newest nearest the edge the region grows from
    var atTop = position.indexOf('top') === 0
    r.el.insertBefore(toast, atTop ? r.el.firstChild : null)
    // next frame → enter transition
    requestAnimationFrame(function () { toast.setAttribute('data-in', '') })
    start()

    return { dismiss: remove, el: toast }
  }

  return microtoast
}))
