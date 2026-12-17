import {
  observeResize,
  prefersReducedMotion,
  runWhileVisible,
} from "./motion-gate";

const STILL_MS = 2500;

let disposers: (() => void)[] = [];

function animate(
  el: Element,
  tick: (timestamp: number) => void,
  still: () => void,
  intervalMs = 0,
) {
  if (!prefersReducedMotion()) return runWhileVisible(el, tick, intervalMs);
  still();
  return () => {};
}

function renderGrid(
  container: HTMLElement,
  style: Partial<CSSStyleDeclaration>,
  count: number,
  createCell: () => HTMLElement,
): HTMLElement[] {
  Object.assign(container.style, { display: "grid" }, style);
  const fragment = document.createDocumentFragment();
  const cells = Array.from({ length: count }, () => {
    const cell = createCell();
    fragment.appendChild(cell);
    return cell;
  });
  container.replaceChildren(fragment);
  return cells;
}

function styledCell(cssText: string) {
  return () => {
    const cell = document.createElement("div");
    cell.style.cssText = cssText;
    return cell;
  };
}

function buildFixedGrid(
  container: HTMLElement,
  cellSize: number,
  cellStyle: string,
) {
  const cols = Math.max(1, Math.ceil(container.clientWidth / cellSize));
  const rows = Math.max(1, Math.ceil(container.clientHeight / cellSize));
  const cells = renderGrid(
    container,
    {
      gridTemplateColumns: `repeat(${cols}, ${cellSize}px)`,
      gridTemplateRows: `repeat(${rows}, ${cellSize}px)`,
      placeContent: "center",
    },
    cols * rows,
    styledCell(cellStyle),
  );
  return { cols, rows, cells };
}

function initGuestbookGrid(id = "guestbook-grid") {
  const el = document.getElementById(id);
  if (!el) return;
  const container = el as HTMLElement;

  const TILE_SIZE = 26;
  const PLANKS_PER_TILE = 2;
  const PLANK_GAP = 3;
  const TURN_MS = 350;
  const SETTLE_DELAY_MS = 900;
  const TURN_STAGGER_MS = 140;
  const SETTLE_STAGGER_MS = 450;
  const WAVE_FRAME_MS = 33;
  let cols = 1;
  let rows = 1;
  let side = 0;
  let tiles: HTMLElement[] = [];
  let turns: { angle: number; settle?: ReturnType<typeof setTimeout> }[] = [];

  /* Basket-weave parquet: tiles of parallel planks alternate direction like a
     checkerboard, and the whole floor is turned 45deg. */
  const floor = document.createElement("div");
  floor.style.cssText =
    "position:absolute;top:50%;left:50%;transform:translate(-50%,-50%) rotate(45deg);";
  container.replaceChildren(floor);

  function rebuild() {
    const w = container.clientWidth;
    const h = container.clientHeight;
    if (!w || !h) return;
    // The rotated floor must cover the card's diagonal to leave no corners bare.
    const nextSide = Math.ceil(Math.hypot(w, h) / TILE_SIZE) * TILE_SIZE;
    if (nextSide === side) return;
    side = nextSide;
    floor.style.width = `${side}px`;
    floor.style.height = `${side}px`;
    cols = rows = side / TILE_SIZE;
    tiles = renderGrid(
      floor,
      {
        gridTemplateColumns: `repeat(${cols}, ${TILE_SIZE}px)`,
        gridTemplateRows: `repeat(${rows}, ${TILE_SIZE}px)`,
      },
      cols * rows,
      () => document.createElement("div"),
    );
    tiles.forEach((tile, i) => {
      const flipped = (i % cols) % 2 !== Math.floor(i / cols) % 2;
      tile.style.cssText = `display:flex;flex-direction:${flipped ? "column" : "row"};gap:${PLANK_GAP}px;padding:${PLANK_GAP / 2}px;box-sizing:border-box;transition:transform ${TURN_MS}ms ease-out;`;
      for (let p = 0; p < PLANKS_PER_TILE; p++) {
        const plank = document.createElement("div");
        plank.style.cssText =
          "flex:1;border-radius:2px;background:var(--primary-500);";
        tile.appendChild(plank);
      }
    });
    turns.forEach((turn) => clearTimeout(turn.settle));
    turns = tiles.map(() => ({ angle: 0 }));
  }

  /* A hovered tile turns 90deg, then keeps going to 180deg, which looks
     identical to where it started, so the floor settles back by itself. */
  function turnTile(index: number) {
    const tile = tiles[index];
    const turn = turns[index];
    if (!tile || !turn || turn.angle % 180 !== 0 || prefersReducedMotion())
      return;
    turn.angle += 90;
    // Random per-tile delays keep a sweep from turning and settling in lockstep.
    const turnDelay = Math.random() * TURN_STAGGER_MS;
    tile.style.transitionDelay = `${turnDelay}ms`;
    tile.style.transform = `rotate(${turn.angle}deg)`;
    turn.settle = setTimeout(
      () => {
        turn.angle += 90;
        tile.style.transitionDelay = "0ms";
        tile.style.transform = `rotate(${turn.angle}deg)`;
      },
      turnDelay + SETTLE_DELAY_MS + Math.random() * SETTLE_STAGGER_MS,
    );
  }

  const card = container.closest<HTMLElement>(".card");
  let lastIndex = -1;
  const onMove = (e: MouseEvent) => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const rect = container.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    // Undo the floor's 45deg turn to find the tile under the cursor.
    const x = (dx + dy) * Math.SQRT1_2 + side / 2;
    const y = (dy - dx) * Math.SQRT1_2 + side / 2;
    const col = Math.floor(x / TILE_SIZE);
    const row = Math.floor(y / TILE_SIZE);
    if (col < 0 || row < 0 || col >= cols || row >= rows) return;
    const index = row * cols + col;
    if (index === lastIndex) return;
    lastIndex = index;
    turnTile(index);
  };
  const onLeave = () => (lastIndex = -1);
  card?.addEventListener("mousemove", onMove);
  card?.addEventListener("mouseleave", onLeave);
  disposers.push(() => {
    card?.removeEventListener("mousemove", onMove);
    card?.removeEventListener("mouseleave", onLeave);
    turns.forEach((turn) => clearTimeout(turn.settle));
  });

  const wave = (timestamp: number) => {
    const time = timestamp * 0.001;
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const tile = tiles[row * cols + col];
        if (!tile) continue;
        const wave1 = Math.cos(time * 1.1 + col * 0.9 + row * 0.6);
        const wave2 = Math.cos(time * 0.7 - col * 0.5 + row * 1.1);
        tile.style.opacity = (
          Math.max(0, (wave1 + wave2 + 2) / 4) * 0.45
        ).toFixed(3);
      }
    }
  };

  const still = () => wave(STILL_MS);

  rebuild();
  disposers.push(
    observeResize(container, () => {
      rebuild();
      if (prefersReducedMotion()) still();
    }),
  );
  disposers.push(animate(container, wave, still, WAVE_FRAME_MS));
}

function initWorksGrid() {
  const container = document.getElementById("works-bg");
  if (!container) return;

  const { cols, rows, cells } = buildFixedGrid(
    container,
    16,
    "margin:3px;border-radius:2px;box-sizing:border-box;background:var(--primary-500);opacity:0;",
  );

  const span = cols + rows;
  const sweep = (timestamp: number) => {
    const head = ((timestamp * 0.004) % (span + 8)) - 4;
    for (let i = 0; i < cells.length; i++) {
      const diagonal = (i % cols) + Math.floor(i / cols);
      const dist = Math.abs(diagonal - head);
      cells[i].style.opacity = Math.max(0, 0.4 - dist * 0.12).toFixed(3);
    }
  };

  const still = () => sweep((span / 2 + 4) / 0.004);
  disposers.push(animate(container, sweep, still));
}

function teardown() {
  disposers.forEach((dispose) => dispose());
  disposers = [];
}

let gridsInitialized = false;

export function initCardGrids(): void {
  if (gridsInitialized) return;
  gridsInitialized = true;

  document.addEventListener("astro:page-load", () => {
    teardown();
    initGuestbookGrid("musicstation-grid");
    initGuestbookGrid();
    initWorksGrid();
  });

  document.addEventListener("astro:before-swap", teardown);
}
