  'website-audit': '<svg viewBox="0 0 24 24"><path fill="#F9AB00" d="M12 20V4h3v16h-3z"/><path fill="#E37400" d="M17 20v-8h3v8h-3z"/><path fill="#F9AB00" d="M7 20v-4h3v4H7z"/><path fill="#E37400" d="M2 20v-2h3v2H2z"/></svg>',
  'whatsapp-restaurant': '<svg viewBox="0 0 24 24" fill="#25D366"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2zm0 18.15c-1.49 0-2.94-.4-4.22-1.16l-.3-.18-3.12.82.83-3.04-.2-.31a8.18 8.18 0 01-1.25-4.37c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 012.41 5.82c.01 4.54-3.68 8.24-8.21 8.24zm4.52-6.17c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43s-.56-1.34-.76-1.84c-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.84-.86 2.05s.88 2.38 1 2.54c.12.17 1.73 2.64 4.2 3.7.59.25 1.05.4 1.41.51.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.11-.23-.17-.48-.3z"/></svg>',
  'youtube-thumbnail': '<svg viewBox="0 0 24 24" fill="#FF0000"><path d="M21.6 6.4a2.7 2.7 0 00-1.9-1.9C18 4.1 12 4.1 12 4.1s-6 0-7.7.4A2.7 2.7 0 002.4 6.4C2 8.1 2 12 2 12s0 3.9.4 5.6a2.7 2.7 0 001.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 001.9-1.9C22 15.9 22 12 22 12s0-3.9-.4-5.6zM10 15V9l5.2 3-5.2 3z"/></svg>',
};

const RL_DEFAULT_MARK_SVG = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#4F46E5"/><path d="M12 6L16 14H8L12 6Z" fill="#FFF"/></svg>';

function rlMark(map, type, size) {
  size = size || 'lg';
  const dims = RL_MARK_SIZES[size];
  const icon = map[(type || '').toLowerCase().trim()] || RL_DEFAULT_MARK_SVG;
  return (
    '<div class="rl-mark" style="width:' + dims.box + 'px;height:' + dims.box + 'px;border-radius:' + dims.radius + 'px">' +
      '<span style="width:' + dims.icon + 'px;height:' + dims.icon + 'px">' + icon + '</span>' +
    '</div>'
  );
}

window.RL_serviceMark = function (type, size) { return rlMark(RL_SERVICE_ICON_SVG, type, size); };
window.RL_automationMark = function (type, size) { return rlMark(RL_AUTOMATION_ICON_SVG, type, size); };
