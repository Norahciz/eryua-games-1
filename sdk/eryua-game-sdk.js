/* Eryua V27 Plug-and-Play Game Bridge (drop into any external HTML5 game) */
(function () {
  var q = new URLSearchParams(location.search);
  var p = window.ERYUA_PLAYER = {
    uid: q.get('uid') || 'guest',
    name: q.get('name') || 'خواننده اریوآ',
    elo: +(q.get('elo') || 1000)
  };
  var parentWin = window.opener || (window.parent !== window ? window.parent : null);
  var send = function (type, payload) {
    if (parentWin) parentWin.postMessage(Object.assign({ source: 'eryua-game', type: type }, payload || {}), '*');
  };
  window.addEventListener('message', function (e) {
    var d = e.data;
    if (d && (d.type === 'ERYUA_GAME_INIT' || d.type === 'ERYUA_PLAYER') && d.uid) {
      Object.assign(p, { uid: d.uid, name: d.name || p.name, elo: +(d.elo != null ? d.elo : p.elo), appwriteConfig: d.appwriteConfig || null });
      window.dispatchEvent(new CustomEvent('eryua:player', { detail: Object.assign({}, p) }));
    }
  });
  window.eryuaReportResult = function (r) {
    r = r || {};
    send('ERYUA_GAME_RESULT', {
      uid: p.uid,
      gameId: r.gameId || '',
      category: r.category || 'duel',
      won: typeof r.won === 'boolean' ? r.won : undefined,
      eloDelta: +(r.eloDelta || 0),
      score: +(r.score || 0),
      wisdomDelta: +(r.wisdomDelta || 0),
      powerDelta: +(r.powerDelta || 0),
      xp: +(r.xp || 0),
      fighterId: r.fighterId || ''
    });
  };
  send('ERYUA_GAME_READY', { href: location.href, uid: p.uid });
})();
