// Que las manos toquen las cosas de verdad: se apoyan o agarran donde toca y nunca atraviesan
// el suelo, la mesa, el asiento, el respaldo ni la pared. Vale para cualquier ejercicio.
import * as THREE from 'three';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const PALM = V(0, -0.07, 0);
// Puntos de la mano que no pueden hundirse: muñeca, palma, nudillos, punta de los dedos y pulgar [x, y, z, grosor]
const hand = (s) => [[0, 0, 0, 0.032], [0, -0.07, 0, 0.026], [0, -0.12, 0, 0.022], [0, -0.178, 0, 0.012], [-0.07 * s, -0.092, -0.06, 0.012], [0.05 * s, -0.1, 0, 0.018]];
const SIDES = ['L', 'R'];

// Dónde van las manos cuando hay una silla delante o una mesa y la ficha no dice otra cosa
const BACKREST = { L: [['world', 0.15, 1.0, 0.39]], R: [['world', -0.15, 1.0, 0.39]] };
const TABLETOP = { L: [['y', 0.787]], R: [['y', 0.787]] };
function rules(m) {
  if (m.touch) return m.touch;
  if (m.pr?.includes('chairFront')) return BACKREST;
  return m.pr?.includes('table') ? TABLETOP : null;
}

const wpos = (o, local) => (local ? o.localToWorld(local.clone()) : o.getWorldPosition(V()));
const wquat = (o) => o.getWorldQuaternion(new THREE.Quaternion());
const setWorldQuat = (o, q) => { o.quaternion.copy(wquat(o.parent).invert().multiply(q)); o.updateMatrixWorld(true); };

// Giro de la mano para que los dedos miren hacia `f` y la palma hacia `p` (medidos en `frame`, o en el mundo)
function facing({ f, p }, frame) {
  const y = V(...f).negate().normalize(), z = V(...p).negate().normalize();
  const q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(y.clone().cross(z), y, z));
  return frame ? wquat(frame).multiply(q) : q;
}
const WALL = { f: [0, 1, 0], p: [0, 0, 1], flat: true }; // mano plana contra la pared de delante

// Dos huesos: lleva la muñeca a `target` sin cambiar el plano del codo. keep = la mano no cambia de giro.
function reach(J, S, target, keep) {
  const sh = J['sh' + S], el = J['el' + S], wr = J['wr' + S], hand = wquat(wr);
  const s = wpos(sh), e = wpos(el), w = wpos(wr);
  const upper = e.clone().sub(s), fore = w.clone().sub(e), a = upper.length(), b = fore.length();
  const d = THREE.MathUtils.clamp(target.distanceTo(s), Math.abs(a - b) + 0.03, a + b - 0.002);
  const bend = upper.angleTo(fore);
  const want = Math.acos(THREE.MathUtils.clamp((d * d - a * a - b * b) / (2 * a * b), -1, 1));
  // el eje propio del codo: con el brazo casi recto no salta de un lado a otro
  const axis = (el.userData.hinge ?? V(-1, 0, 0)).clone().applyQuaternion(wquat(sh));
  const signed = upper.clone().cross(fore).dot(axis) < 0 ? -bend : bend;
  setWorldQuat(el, new THREE.Quaternion().setFromAxisAngle(axis, want - signed).multiply(wquat(el)));
  const from = wpos(wr).sub(s).normalize(), to = target.clone().sub(s).normalize();
  setWorldQuat(sh, new THREE.Quaternion().setFromUnitVectors(from, to).multiply(wquat(sh)));
  if (keep) setWorldQuat(wr, hand);
}

function anchorPoint(J, [name, x, y, z], palm) {
  if (name === 'world' || name === 'wall') return V(x, y, z);
  if (name === 'x') return V(x, palm.y, palm.z);
  if (name === 'y') return V(palm.x, x, palm.z);
  return J[name].localToWorld(V(x, y, z));
}
function touch(J, S, list, p) {
  const axis = (n) => n === 'x' || n === 'y';
  const [first] = list, turn = first[0] === 'wall' ? WALL : first[5];
  const keep = Boolean(turn) || axis(first[0]) || first[0] === 'world';
  for (let pass = 0; pass < 3; pass++) {
    if (turn) setWorldQuat(J['wr' + S], facing(turn, J[first[0]]));
    const palm = wpos(J['wr' + S], PALM), goal = palm.clone();
    for (const item of list) {
      const key = axis(item[0]) ? item[2] : item[4], w = key ? p[key] ?? 0 : 1;
      if (w > 0) goal.lerp(anchorPoint(J, item, palm), Math.min(w, 1));
    }
    if (goal.distanceTo(palm) < 0.004) return;
    reach(J, S, wpos(J['wr' + S]).add(goal.sub(palm)), keep);
  }
}

// Tableros visibles (con un solo lado fino): mesa, asiento, respaldo y pared. La colchoneta cuenta como suelo.
function boards(props) {
  const out = [];
  for (const [name, o] of Object.entries(props)) {
    if (!o.visible || name === 'mat') continue;
    o.traverse((m) => {
      const g = m.geometry?.parameters;
      if (!g?.depth) return;
      const half = [g.width / 2, g.height / 2, g.depth / 2], axis = half.indexOf(Math.min(...half));
      if (half.filter((h) => h < 0.04).length === 1) out.push({ m, half, axis });
    });
  }
  return out;
}
// Cuánto hay que sacar el punto para que quede apoyado, y hacia dónde (el lado del pecho, que nunca cruza un tablero).
// En los bordes se reparte poco a poco para que el brazo no dé saltos.
const ramp = (v) => THREE.MathUtils.clamp(v, 0, 1);
function pushOut({ m, half, axis }, point, chest, r) {
  const q = m.worldToLocal(point.clone()).toArray(), from = m.worldToLocal(chest.clone()).toArray();
  const side = Math.sign(from[axis]) || 1, depth = half[axis] + r - side * q[axis];
  if (depth <= 0) return null;
  const w = q.reduce((all, v, i) => (i === axis ? all : all * ramp((half[i] + 0.03 - Math.abs(v)) / 0.05)), ramp((0.22 + side * q[axis]) / 0.08));
  if (!w) return null;
  return V().setComponent(axis, side * depth * w).applyQuaternion(wquat(m));
}
function keepOut(J, S, solids, flat) {
  const wr = J['wr' + S];
  // con la mano plana en la pared el pulgar va pegado a ella: no cuenta
  const points = hand(S === 'L' ? 1 : -1).filter(([, , z]) => !flat || z > -0.03);
  for (let pass = 0; pass < 4; pass++) {
    const chest = wpos(J.chest), move = V();
    const grow = (v) => { for (const k of ['x', 'y', 'z']) if (Math.abs(v[k]) > Math.abs(move[k])) move[k] = v[k]; };
    // la mitad del antebrazo también cuenta
    const all = points.map(([x, y, z, r]) => [wpos(wr, V(x, y, z)), r]);
    for (const k of [0.35, 0.65]) all.push([wpos(J['el' + S]).lerp(wpos(wr), k), 0.036]);
    for (const [point, r] of all) {
      // la piel puede hundirse 2 cm (no se ve); más sería atravesar el suelo
      if (r - point.y > 0.02) grow(V(0, r - point.y - 0.02, 0));
      for (const solid of solids) { const v = pushOut(solid, point, chest, r); if (v) grow(v); }
    }
    if (move.length() < 0.003) return;
    reach(J, S, wpos(wr).add(move), true);
  }
}

// J ya tiene la postura y las matrices al día; props ya están en su sitio.
export function contact(J, p, m, props) {
  const want = rules(m), solids = boards(props);
  for (const S of SIDES) {
    if (want?.[S]) touch(J, S, want[S], p);
    const first = want?.[S]?.[0];
    keepOut(J, S, solids, first?.[0] === 'wall' || first?.[5]?.flat);
  }
}
