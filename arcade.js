"use strict";
const $ = (id) => document.getElementById(id);
const keys = {
  ...JavaME.DEFAULT_KEYMAP,
  KeyW: -1,
  KeyS: -2,
  KeyA: -3,
  KeyD: -4,
  Escape: -7,
};
const games = new Map();
let selected,
  player,
  input,
  frame,
  paused = false,
  busy = false;
const notice = (msg) => ($("notice").textContent = msg);
function describe(bytes, fileName) {
  const jar = JavaME.readJar(new Uint8Array(bytes));
  if (!JavaME.listMidlets(jar.manifest).length) throw Error("MIDlet");
  const info = JavaME.inspectJar(jar, fileName);
  return { ...info, fileName, bytes, addedAt: Date.now(), lastPlayedAt: 0 };
}
function library() {
  $("count").textContent = games.size + " JAR";
  $("games").replaceChildren(
    ...Array.from(games.values(), (game) => {
      const b = document.createElement("button");
      b.className = "game";
      b.disabled = busy || !!player;
      b.setAttribute("aria-pressed", game === selected);
      const img = new Image();
      img.src = game.iconDataUrl || "icon.svg";
      img.alt = "";
      const name = document.createElement("strong");
      name.textContent = game.name;
      const meta = document.createElement("span");
      meta.textContent = game.vendor || "Java ME";
      b.append(img, name, meta);
      b.onclick = () => select(game);
      return b;
    }),
  );
  if (!games.size) $("games").textContent = "Здесь появятся ваши игры";
}
function select(game) {
  selected = game;
  $("launch").textContent = "▶ Играть";
  $("title").textContent = game.name;
  $("vendor").textContent = [game.vendor, game.version]
    .filter(Boolean)
    .join(" · ");
  const size = game.size.width + "x" + game.size.height;
  if (![...$("size").options].some((o) => o.value === size))
    $("size").add(new Option(size.replace("x", " × "), size));
  $("size").value = size;
  notice("");
  library();
}
function refresh() {
  const active = !!player;
  $("cover").hidden = busy || active;
  $("overlay").hidden = !busy && !paused;
  $("overlayTitle").textContent = busy ? "Загрузка…" : "Пауза";
  $("resume").hidden = !paused;
  $("upload").disabled = $("size").disabled = busy || active;
  $("stop").disabled = $("pause").disabled = !active || busy;
  $("pause").textContent = paused ? "Продолжить" : "Пауза";
  $("state").textContent = busy
    ? "Открываем игру…"
    : active
      ? selected.name + (paused ? " · Пауза" : "")
      : selected
        ? "Готова к запуску"
        : "Выберите игру для Java ME";
  document
    .querySelectorAll("[data-key]")
    .forEach((b) => (b.disabled = !active || busy || paused));
  library();
}
function drawGem() {
  const g = $("crystal").getContext("2d");
  g.scale(4, 4);
  const vertices = [
    [17, 14],
    [25, 6],
    [45, 6],
    [53, 14],
    [35, 35],
    [29, 14],
    [41, 14],
    [35, 6],
  ];
  const facets = [
    [0, 1, 5],
    [1, 7, 5],
    [5, 7, 6],
    [7, 2, 6],
    [2, 3, 6],
    [0, 5, 4],
    [5, 6, 4],
    [6, 3, 4],
  ];
  const palette = [
    "#a967f0",
    "#e8f3ff",
    "#b795ff",
    "#e9dbff",
    "#c190ff",
    "#7341b0",
    "#ac70ff",
    "#633593",
  ];
  for (const [i, face] of facets.entries()) {
    g.fillStyle = palette[i];
    g.beginPath();
    for (const v of face) g.lineTo(...vertices[v]);
    g.closePath();
    g.fill();
  }
  for (const [x, y] of [
    [13, 9],
    [56, 23],
    [23, 29],
    [50, 4],
  ]) {
    g.fillStyle = "#e8f3ff";
    g.fillRect(x - 1, y, 3, 1);
    g.fillRect(x, y - 1, 1, 3);
  }
}
function release() {
  input?.releaseAll();
  document.querySelectorAll(".held").forEach((b) => b.classList.remove("held"));
}
function stop() {
  release();
  const old = player;
  player = null;
  input = null;
  paused = false;
  busy = false;
  old?.stop();
  const audio = frame?.contentWindow.JavaME?.audioProbe().ctx;
  if (audio && audio.state !== "closed") audio.close().catch(() => {});
  frame?.remove();
  frame = null;
  $("surface").replaceChildren();
  refresh();
}
async function launch() {
  if (player || busy) return;
  if (!selected) return $("file").click();
  busy = true;
  refresh();
  notice("");
  try {
    const game = selected.bytes ? selected : await JavaME.loadGame(selected.id);
    if (!game) throw Error("Missing JAR");
    // Each session owns its timers and audio context. Discard the realm on exit.
    frame = document.createElement("iframe");
    frame.hidden = true;
    frame.title = "Java ME";
    document.body.append(frame);
    const doc = frame.contentDocument;
    await new Promise((resolve, reject) => {
      const script = doc.createElement("script");
      script.onload = resolve;
      script.onerror = reject;
      script.src = new URL("vendor/j2me.js?v=2", document.baseURI).href;
      doc.head.append(script);
    });
    const api = frame.contentWindow.JavaME;
    const [width, height] = $("size").value.split("x").map(Number);
    const instance = new api.GamePlayer(
      new Uint8Array(game.bytes),
      game.fileName,
      {
        onHalt(reason, message) {
          if (player !== instance) return;
          stop();
          notice(
            reason === "error"
              ? "Эта версия игры не поддерживается."
              : "Игра завершена.",
          );
        },
      },
      { width, height },
    );
    player = instance;
    input = new JavaME.InputManager(
      (kind, code) => {
        instance.key(kind, code);
        document
          .querySelector('[data-key="' + code + '"]')
          ?.classList.toggle("held", kind !== "released");
      },
      { repressHeldDirections: true, chords: [] },
    );
    await instance.prepareImages();
    $("surface").append(instance.screen);
    instance.start();
    busy = false;
    refresh();
    $("stage").focus({ preventScroll: true });
  } catch (error) {
    console.error(error);
    stop();
    notice(
      "Не удалось запустить игру. Проверьте, что это JAR для Java ME, или попробуйте другое разрешение.",
    );
  }
}
function togglePause() {
  if (!player || busy) return;
  release();
  paused = !paused;
  player.jvm.paused = paused;
  const audio = frame.contentWindow.JavaME.audioProbe().ctx;
  if (paused) audio?.suspend().catch(() => {});
  else {
    player.jvm.wake();
    audio?.resume().catch(() => {});
  }
  refresh();
  $("stage").focus({ preventScroll: true });
}
async function openJar(file) {
  if (!file || busy || player) return;
  busy = true;
  refresh();
  try {
    if (!file.size || file.size > 32 * 1024 * 1024) throw Error();
    const bytes = await file.arrayBuffer(),
      game = describe(bytes, file.name);
    game.id = await JavaME.gameId(bytes);
    if (game.id === (await localId)) {
      select(builtIn);
      return;
    }
    if (games.has(game.id)) {
      select(games.get(game.id));
      return;
    }
    games.set(game.id, game);
    select(game);
    try {
      await JavaME.saveGame(game);
    } catch {
      notice(
        "Игра доступна в текущей вкладке. Браузер запретил постоянное хранение.",
      );
    }
  } catch {
    notice("Откройте мобильную игру в формате JAR размером до 32 МБ.");
  } finally {
    busy = false;
    refresh();
  }
}
$("launch").onclick = launch;
$("stop").onclick = stop;
$("resume").onclick = $("pause").onclick = togglePause;
$("upload").onclick = () => $("file").click();
$("file").onchange = (e) => {
  openJar(e.target.files[0]);
  e.target.value = "";
};
document.addEventListener("dragover", (e) => e.preventDefault());
document.addEventListener("drop", (e) => {
  e.preventDefault();
  openJar(e.dataTransfer.files[0]);
});
$("full").onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await $("stage").requestFullscreen();
  } catch {
    notice("Полноэкранный режим недоступен в этом браузере.");
  }
};
for (const char of "123456789*0#") {
  const b = document.createElement("button");
  b.textContent = char;
  b.dataset.key = char.charCodeAt(0);
  $("numbers").append(b);
}
for (const b of document.querySelectorAll("[data-key]")) {
  b.onpointerdown = (e) => {
    e.preventDefault();
    b.setPointerCapture(e.pointerId);
    input?.press("pointer" + e.pointerId, +b.dataset.key);
  };
  b.onlostpointercapture =
    b.onpointerup =
    b.onpointercancel =
      (e) => input?.release("pointer" + e.pointerId);
  b.oncontextmenu = (e) => e.preventDefault();
}
window.addEventListener("keydown", (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey || busy) return;
  if (!player) {
    if (e.code === "Enter" && ["BODY", "DIV"].includes(e.target.tagName)) {
      e.preventDefault();
      launch();
    }
    return;
  }
  if (e.code === "KeyP") {
    e.preventDefault();
    if (!e.repeat) togglePause();
    return;
  }
  if (paused) {
    if (e.code === "Enter" && !e.repeat) {
      e.preventDefault();
      togglePause();
    }
    return;
  }
  const code = keys[e.code];
  if (code === undefined) return;
  e.preventDefault();
  input.press(e.code, code);
});
window.addEventListener("keyup", (e) => input?.release(e.code));
window.addEventListener("blur", release);
document.addEventListener("visibilitychange", () => {
  if (document.hidden && player && !paused) togglePause();
});
drawGem();
let builtIn;
let localId = Promise.resolve(null);
if (window.localGame) {
  const bytes = Uint8Array.from(atob(window.localGame), (c) =>
    c.charCodeAt(0),
  ).buffer;
  delete window.localGame;
  builtIn = describe(bytes, "Diamond Rush.jar");
  builtIn.id = "local";
  games.set("local", builtIn);
  select(builtIn);
  localId = JavaME.gameId(bytes).catch(() => null);
}
refresh();
Promise.all([JavaME.listGames(), localId])
  .then(([items, id]) => {
    for (const item of items)
      if (item.id !== id && !games.has(item.id)) games.set(item.id, item);
    if (!selected && games.size) select(games.values().next().value);
    refresh();
  })
  .catch(() => {});
