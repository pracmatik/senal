// Movimientos del muñeco 3D. Ángulos en grados.
// Claves: P posición de la pelvis · pl pelvis [inclinar, lado, girar] · sp/ch/nk espalda baja, pecho, cuello [doblar adelante, lado izq., girar izq.]
// sL/sR hombro [subir al frente, abrir al lado, rotar hacia dentro] · eL/eR codo [doblar, girar antebrazo] · wL/wR muñeca · fL/fR cerrar dedos
// hL/hR cadera [subir al frente, abrir al lado, rotar] · kL/kR rodilla · aL/aR tobillo [punta abajo, girar] · tL/tR dedos del pie
// ikL/ikR posición del tobillo (el pie se queda clavado) · ftL/ftR inclinación final del pie · br respiración 0-1 · R giro del cuerpo entero
// Cada ejercicio: b postura base · d segundos por ciclo · hi partes que trabajan · pr objetos · all cambios fijos · f fotogramas · pk fotograma de la sombra final
const SIT_POSE = { P: [0, 0.5, 0], hL: [90, 4], hR: [90, 4], kL: 90, kR: 90, sL: [8, 12], sR: [8, 12], eL: 25, eR: 25 };
const STAND_POSE = { P: [0, 0.93, 0], sL: [0, 7], sR: [0, 7], eL: 8, eR: 8 };
const LIE_POSE = { W: [0, 0.13, 0], R: [-90, 90, 0], P: [0, 0, 0], sL: [0, 10], sR: [0, 10] };
const QUAD_POSE = { W: [0, 0.5, 0], R: [76, 90, 0], P: [0, 0, 0], hL: [79, 4], hR: [79, 4], kL: 94, kR: 94, sL: [76, 4], sR: [76, 4], eL: 0, eR: 0, wL: -70, wR: -70, aL: [66], aR: [66], nk: [-20] };
const PRONE_POSE = { W: [0, 0.13, 0], R: [90, 90, 0], P: [0, 0, 0], sL: [0, 10], sR: [0, 10], aL: [45], aR: [45] };

export const BASES = {
  sit: { pose: SIT_POSE, cam: { t: [0, 0.62, 0.12], d: 3.1, el: 12, az: 38 } },
  stand: { pose: STAND_POSE, cam: { t: [0, 0.86, 0.1], d: 4, el: 9, az: 38 } },
  standChair: { pose: { ...STAND_POSE, sL: [38, 4], sR: [38, 4], eL: 22, eR: 22 }, cam: { t: [0, 0.82, 0.15], d: 4, el: 10, az: 42 } },
  lie: { lie: 1, pose: LIE_POSE, cam: { t: [0.1, 0.22, 0], d: 3.5, el: 30, az: 22 } },
  quad: { lie: 1, pose: QUAD_POSE, cam: { t: [0.2, 0.38, 0], d: 3.7, el: 14, az: 20 } },
  prone: { lie: 1, pose: PRONE_POSE, cam: { t: [0.1, 0.18, 0], d: 4.4, el: 24, az: 20 } },
};

const HOLD = { sL: [-4, 16], sR: [-4, 16], eL: 6, eR: 6 };
const HOOK = { ikL: [0.1, -0.55, -0.03], ikR: [-0.1, -0.55, -0.03], ftL: 90, ftR: 90 };
const HOOKA = { hL: [45, 4], hR: [45, 4], kL: 90, kR: 90, aL: [45], aR: [45] };
const FEET = (x = 0.1, y = 0.06, z = 0.02) => ({ ikL: [x, y, z], ikR: [-x, y, z], ftL: 0, ftR: 0 });
const side = (o, hold = true) => (hold ? [{}, o, o, {}] : [{}, o]);

const LAP = { sL: [15, 10], sR: [15, 10], eL: 50, eR: 50 };
const TABLE = { sL: [30, 10], sR: [30, 10], eL: 72, eR: 72 };
const CROSS = { hR: [193, 83, 56], kR: 118, aR: [5] }; // tobillo derecho sobre la rodilla izquierda
const SIDE = { W: [0, 0.17, 0], R: [0, 0, -90] };
const SOFT = FEET(0.11, 0.06, 0.02);
const BEHIND = { chair: [0, 0, -0.5] };
const HANDCAM = { t: [-0.12, 0.85, 0.4], d: 1.35, el: 40, az: 30 };

export const MOVES = {
  _: { b: 'sit', pr: ['chair'], f: [{}] },
  'resp-abdominal-sentado': { b: 'sit', d: 10, hi: ['torso'], pr: ['chair'], ghost: false, all: { sL: [18, 8, 70], sR: [18, 8, 70], eL: 95, eR: 95 }, f: [{ br: 0 }, { br: 1 }] },
  'pecho-abrir-sentado': { b: 'sit', d: 7, hi: ['arms', 'torso'], pr: ['chair'], f: [{ sL: [70, 10], sR: [70, 10], eL: 20, eR: 20 }, { sL: [-10, 80, -20], sR: [-10, 80, -20], eL: 10, eR: 10, ch: [-12], nk: [-10] }, { sL: [-10, 80, -20], sR: [-10, 80, -20], eL: 10, eR: 10, ch: [-12], nk: [-10] }] },
  'giro-tronco-sentado': { b: 'sit', d: 9, hi: ['torso'], pr: ['chair'], all: { sL: [75, 15, 75], sR: [75, 15, 75], eL: 135, eR: 135 }, f: [{}, { ch: [0, 0, 35], sp: [0, 0, 12], nk: [0, 0, 15] }, {}, { ch: [0, 0, -35], sp: [0, 0, -12], nk: [0, 0, -15] }] },
  'marcha-rodillas-sentado': { b: 'sit', d: 4, hi: ['legs'], pr: ['chair'], all: HOLD, f: [{}, { hL: [122, 4], kL: 95 }, {}, { hR: [122, 4], kR: 95 }] },
  'tobillo-punta-flexion-sentado': { b: 'sit', d: 3, hi: ['footL'], pr: ['chair'], cam: { az: 70 }, all: { ...HOLD, hL: [95, 4], kL: 8 }, f: [{ aL: [35] }, { aL: [-22] }] },
  'giro-cuello-sentado': { b: 'sit', d: 10, hi: ['neck'], pr: ['chair'], cam: { t: [0, 0.98, 0], d: 1.9, az: 25 }, f: [{}, { nk: [0, 0, 60] }, { nk: [0, 0, 60] }, {}, { nk: [0, 0, -60] }, { nk: [0, 0, -60] }] },
  'inclinar-cuello-sentado': { b: 'sit', d: 10, hi: ['neck'], pr: ['chair'], cam: { t: [0, 0.98, 0], d: 1.9, az: 15 }, all: { sR: [-4, 16], eR: 6 }, f: [{}, { nk: [0, -35] }, { nk: [0, -35] }, {}, { nk: [0, 35] }, { nk: [0, 35] }] },
  'circulos-tobillo-sentado': { b: 'sit', d: 3.2, hi: ['footL'], pr: ['chair'], ghost: false, cam: { az: 60 }, all: { ...HOLD, hL: [102, 4], kL: 70 }, f: [{ aL: [30, 0] }, { aL: [0, 22] }, { aL: [-20, 0] }, { aL: [0, -22] }] },
  'dedos-pies-abrir-cerrar': { b: 'sit', d: 2.4, hi: ['feet'], pr: ['chair'], cam: { t: [0, 0.12, 0.42], d: 1.4, el: 28, az: 40 }, f: [{ tL: 35, tR: 35 }, { tL: -30, tR: -30 }] },
  'pelota-toalla-apretar': { b: 'sit', d: 5, hi: ['handR'], pr: ['chair', 'ball'], cam: { t: [-0.14, 0.86, 0.3], d: 1.8, az: 40, el: 10 }, all: { sR: [45, 6, 25], eR: [60, 90] }, f: [{ fR: 0 }, { fR: 85 }, { fR: 85 }, { fR: 0 }] },
  'marcha-sitio-sentado': { b: 'sit', d: 2.4, hi: ['legs'], pr: ['chair'], all: HOLD, f: [{}, { hL: [118, 4], kL: 92 }, {}, { hR: [118, 4], kR: 92 }] },
  'extension-rodilla-sentado': { b: 'sit', d: 9, hi: ['legs'], pr: ['chair'], cam: { az: 60 }, all: HOLD, f: [{}, { kL: 4 }, { kL: 4 }, {}, { kR: 4 }, { kR: 4 }] },
  'curl-biceps-sentado': { b: 'sit', d: 4, hi: ['arms'], pr: ['chair', 'bottle'], all: { sL: [0, 16], sR: [0, 16] }, f: [{ eL: [8, 180], eR: [8, 180] }, { eL: [135, 180], eR: [135, 180], sL: [12, 16], sR: [12, 16] }] },
  'estirar-muneca-dedos': { b: 'sit', d: 8, hi: ['handL', 'armL'], pr: ['chair'], cam: { t: [0.05, 1.0, 0.45], d: 1.7, az: 50 }, all: { sL: [88, 4], eL: [0, 180], sR: [55, 4, 40], eR: [70, 0] }, f: side({ wL: -55 }) },
  'estirar-gemelo-toalla-sentado': { b: 'sit', d: 6, hi: ['legL'], pr: ['chair', 'towel'], cam: { az: 62 }, all: { hL: [64, 4], kL: 2, sL: [38, 6], sR: [38, 6] }, f: [{ aL: [5], eL: 35, eR: 35 }, { aL: [-22], eL: 80, eR: 80, sp: [-6] }] },
  'automasaje-manos': { b: 'sit', d: 1.6, hi: ['hands'], pr: ['chair'], ghost: false, cam: { t: [0, 0.85, 0.35], d: 1.4, az: 30 }, all: { sL: [42, 4, 55], eL: [75, 90], sR: [42, 4, 55], eR: [75, 90] }, f: [{ sR: [38, 4, 55] }, { sR: [50, 4, 62] }] },
  'automasaje-pies': { b: 'sit', d: 1.6, hi: ['footL', 'hands'], pr: ['chair'], ghost: false, all: { hL: [193, 83, 56], kL: 118, sL: [45, 10, 30], eL: 70, sR: [55, 0, 45], ch: [18], sp: [8] }, f: [{ eR: 55 }, { eR: 72 }] },
  'yoga-silla': { b: 'sit', d: 8, hi: ['torso'], pr: ['chair'], all: { sL: [42, 6], sR: [42, 6], eL: 15, eR: 15 }, f: [{ ch: [-14], nk: [-14], sp: [-4] }, { ch: [24], nk: [28], sp: [12] }] },
  'resp-abdominal-tumbado': { b: 'lie', d: 10, hi: ['torso'], pr: ['mat'], ghost: false, all: { ...HOOKA, sL: [0, 25], sR: [0, 25], eL: [5, 180], eR: [5, 180] }, f: [{ br: 0 }, { br: 1 }] },
  'bombeo-tobillos-tumbado': { b: 'lie', d: 2.4, hi: ['feet'], pr: ['mat'], f: [{ aL: [35], aR: [35] }, { aL: [-25], aR: [-25] }] },
  'pies-en-alto': { b: 'lie', d: 6, hi: ['feet'], pr: ['mat', 'pillow'], all: { hL: [28, 4], hR: [28, 4], kL: 22, kR: 22 }, f: [{ aL: [10], aR: [10] }, { aL: [-15], aR: [-15], tL: 20, tR: 20 }] },
  'pierna-estirada-tumbado': { b: 'lie', d: 6, hi: ['legL'], pr: ['mat'], all: { hR: [45, 4], kR: 90, aR: [45] }, f: side({ hL: [38, 2] }) },
  'puente-gluteos': { b: 'lie', d: 6, hi: ['torso', 'legs'], pr: ['mat'], all: HOOK, f: side({ P: [0, 0, 0.2], pl: [-18] }) },
  'rodillas-pecho': { b: 'lie', d: 12, hi: ['legs'], pr: ['mat'], all: HOOKA, f: [{}, { hL: [115, 6], kL: 125, sL: [75, 12, 20], sR: [75, 12, 20], eL: 100, eR: 100, nk: [15] }, { hL: [115, 6], kL: 125, sL: [75, 12, 20], sR: [75, 12, 20], eL: 100, eR: 100, nk: [15] }, {}, { hR: [115, 6], kR: 125, sL: [75, 12, 20], sR: [75, 12, 20], eL: 100, eR: 100, nk: [15] }, { hR: [115, 6], kR: 125, sL: [75, 12, 20], sR: [75, 12, 20], eL: 100, eR: 100, nk: [15] }] },
  'giro-rodillas-tumbado': { b: 'lie', d: 10, hi: ['legs', 'torso'], pr: ['mat'], all: HOOKA, f: [{}, { pl: [0, 0, 35], sp: [0, 0, -35] }, {}, { pl: [0, 0, -35], sp: [0, 0, 35] }] },
  'bicicleta-tumbado': { b: 'lie', d: 2.8, hi: ['legs'], pr: ['mat'], ghost: false, f: [{ hL: [110], kL: 110, hR: [60], kR: 60 }, { hL: [75], kL: 45, hR: [95], kR: 130 }, { hL: [60], kL: 60, hR: [110], kR: 110 }, { hL: [95], kL: 130, hR: [75], kR: 45 }] },
  'relajacion-muscular': { b: 'lie', d: 8, pr: ['mat'], f: [{ hi: [] }, { hi: ['all'], fL: 90, fR: 90, aL: [30], aR: [30] }, { hi: ['all'], fL: 90, fR: 90, aL: [30], aR: [30] }, { hi: [] }] },
  'escaneo-corporal': { b: 'lie', d: 15, pr: ['mat'], ghost: false, f: [{ hi: ['feet'], br: 0 }, { hi: ['legs'], br: 1 }, { hi: ['torso'], br: 0 }, { hi: ['arms'], br: 1 }, { hi: ['neck'], br: 0 }] },
  'sentarse-levantarse': { b: 'sit', d: 9, pk: 3, hi: ['legs'], pr: ['chair'], cam: { t: [0, 0.78, 0.2], d: 4, az: 60 }, all: { ikL: [0.1, 0.06, 0.42], ikR: [-0.1, 0.06, 0.42], ftL: 0, ftR: 0 },
    f: [{ sL: [20, 8], sR: [20, 8] }, { P: [0, 0.5, 0.05], sp: [35], nk: [-20], sL: [60, 8], sR: [60, 8] }, { P: [0, 0.72, 0.28], sp: [30], nk: [-15], sL: [55, 8], sR: [55, 8] }, { P: [0, 0.92, 0.38], sp: [2], sL: [10, 8], sR: [10, 8] }, { P: [0, 0.92, 0.38], sp: [2], sL: [10, 8], sR: [10, 8] }, { P: [0, 0.72, 0.28], sp: [30], nk: [-15], sL: [55, 8], sR: [55, 8] }, { P: [0, 0.5, 0.05], sp: [35], nk: [-20], sL: [60, 8], sR: [60, 8] }] },
  'mini-sentadilla': { b: 'standChair', d: 5, hi: ['legs'], pr: ['chairFront'], all: FEET(), f: [{}, { P: [0, 0.83, -0.06], sp: [16], sL: [48, 4], sR: [48, 4], eL: 30, eR: 30 }] },
  'elevar-talones': { b: 'standChair', d: 4, hi: ['feet', 'legs'], pr: ['chairFront'], cam: { az: 70 }, all: FEET(), f: [{}, { P: [0, 1.0, 0], ikL: [0.1, 0.13, 0.02], ikR: [-0.1, 0.13, 0.02], ftL: 38, ftR: 38, tL: -38, tR: -38 }] },
  'pierna-lateral-silla': { b: 'standChair', d: 4, hi: ['legL'], pr: ['chairFront'], cam: { az: 20 }, f: [{}, { hL: [0, 28], P: [-0.03, 0.93, 0], ch: [0, -4] }] },
  'pierna-atras-silla': { b: 'standChair', d: 7, hi: ['legL'], pr: ['chairFront'], cam: { az: 75 }, f: side({ hL: [-28, 2], kL: 6, sp: [8] }) },
  'flexion-pared': { b: 'stand', d: 4, hi: ['arms'], pr: ['wall'], po: { wall: [0, 1.05, 1.105] }, cam: { t: [0, 0.9, 0.45], az: 90 }, f: [{ R: [23], aL: [-18], aR: [-18], sL: [72, 12], sR: [72, 12], eL: 0, eR: 0, wL: -70, wR: -70 }, { R: [30], aL: [-30], aR: [-30], sL: [62, 30], sR: [62, 30], eL: 95, eR: 95, wL: -40, wR: -40 }] },
  'gemelo-pared': { b: 'stand', d: 6, hi: ['legR'], pr: ['wall'], po: { wall: [0, 1.05, 0.675] }, cam: { t: [0, 0.85, 0.2], az: 90 }, all: { P: [0, 0.86, 0.08], ikL: [0.1, 0.06, 0.38], ikR: [-0.1, 0.06, -0.3], ftL: 0, ftR: 0, wL: -70, wR: -70 }, f: [{ sL: [94, 8], sR: [94, 8], eL: 0, eR: 0, sp: [4] }, { P: [0, 0.845, 0.125], sp: [12], sL: [70, 12], sR: [70, 12], eL: 45, eR: 45 }] },
  'inclinacion-lateral-pie': { b: 'stand', d: 10, hi: ['torso'], cam: { az: 12 }, f: [{}, { sp: [0, 18], ch: [0, 8], sL: [0, 4], eL: 0, sR: [0, 22], eR: 10 }, { sp: [0, 18], ch: [0, 8], sL: [0, 4], eL: 0, sR: [0, 22], eR: 10 }, {}, { sp: [0, -18], ch: [0, -8], sR: [0, 4], eR: 0, sL: [0, 22], eL: 10 }, { sp: [0, -18], ch: [0, -8], sR: [0, 4], eR: 0, sL: [0, 22], eL: 10 }] },
  'paso-lateral': { b: 'stand', d: 8, hi: ['legs'], ghost: false, cam: { t: [0.1, 0.86, 0.1], az: 15 }, all: { ftL: 0, ftR: 0 },
    f: [{ P: [0, 0.9, 0], ikL: [0.1, 0.06, 0.03], ikR: [-0.1, 0.06, 0.03] }, { P: [0.03, 0.9, 0], ikL: [0.2, 0.13, 0.03], ikR: [-0.1, 0.06, 0.03] }, { P: [0.1, 0.9, 0], ikL: [0.32, 0.06, 0.03], ikR: [-0.1, 0.06, 0.03] }, { P: [0.2, 0.9, 0], ikL: [0.32, 0.06, 0.03], ikR: [0.05, 0.12, 0.03] }, { P: [0.22, 0.9, 0], ikL: [0.32, 0.06, 0.03], ikR: [0.12, 0.06, 0.03] }, { P: [0.19, 0.9, 0], ikL: [0.22, 0.12, 0.03], ikR: [0.12, 0.06, 0.03] }, { P: [0.1, 0.9, 0], ikL: [0.1, 0.06, 0.03], ikR: [0.12, 0.06, 0.03] }, { P: [0.03, 0.9, 0], ikL: [0.1, 0.06, 0.03], ikR: [-0.02, 0.12, 0.03] }] },
  'peso-lado-taichi': { b: 'stand', d: 10, hi: ['legs'], pr: ['chairSide'], cam: { az: 20 }, all: { ...FEET(0.2, 0.06, 0.03), sL: [50, 20, 40], sR: [50, 20, 40], eL: 60, eR: 60 }, f: [{ P: [0, 0.88, 0] }, { P: [0.11, 0.87, 0] }, { P: [0, 0.88, 0] }, { P: [-0.11, 0.87, 0] }] },
  saludo: { b: 'stand', d: 1.6, hi: ['armR'], ghost: false, cam: { az: 20 }, all: { ...FEET(0.1, 0.06, 0.02), sL: [0, 8], eL: 10, nk: [0, 4, -6] }, f: [{ sR: [90, 90, 0], eR: 70, wR: 10, ch: [0, 3] }, { sR: [90, 90, 0], eR: 110, wR: -10, ch: [0, 5] }] },
  'mapa-dolor': { b: 'stand', ghost: false, cam: { t: [0, 0.88, 0.06], d: 3.75, el: 2, az: 0 }, all: { ...FEET(0.12, 0.06, 0.02), sL: [0, 16], sR: [0, 16], eL: 6, eR: 6 }, f: [{}] },
  celebra: { b: 'stand', d: 1.4, hi: ['arms'], ghost: false, cam: { t: [0, 1.0, 0.1], d: 4.8, az: 25 }, all: FEET(0.12, 0.06, 0.02), f: [{ sL: [25, 150], sR: [25, 150], eL: 20, eR: 20, fL: 1, fR: 1, nk: [-8] }, { P: [0, 0.96, 0], sL: [20, 165], sR: [20, 165], eL: 5, eR: 5, fL: 1, fR: 1, nk: [-14] }] },
  // ---- Movimientos tomados como idea de ejercicios.sermef.es ----
  'iso-tobillo-fuera-sentado': { b: 'sit', d: 8, hi: ['footL', 'footR'], pr: ['chair'], ghost: false, cam: { t: [0, 0.27, 0.4], d: 2.1, el: 22, az: 22 }, all: HOLD, f: side({ aL: [0, -14], aR: [0, -14] }) },
  'iso-tobillo-dentro-sentado': { b: 'sit', d: 8, hi: ['footL', 'footR'], pr: ['chair'], ghost: false, cam: { t: [0, 0.27, 0.4], d: 2.1, el: 22, az: 22 }, all: { ...HOLD, hL: [90, 0], hR: [90, 0] }, f: side({ aL: [0, 14], aR: [0, 14] }) },
  'iso-tobillo-arriba-sentado': { b: 'sit', d: 8, hi: ['footL', 'footR'], pr: ['chair'], ghost: false, cam: { t: [0, 0.18, 0.46], d: 1.7, el: 20, az: 55 }, all: { ...HOLD, ikL: [0.03, 0.06, 0.4], ftL: 0, ftR: 8 }, f: [{ ikR: [0.04, 0.19, 0.48] }, { ikR: [0.04, 0.17, 0.48], ftL: -12 }, { ikR: [0.04, 0.17, 0.48], ftL: -12 }, { ikR: [0.04, 0.19, 0.48] }] },
  'iso-cuello-frente-sentado': { b: 'sit', d: 8, hi: ['neck'], pr: ['chair'], ghost: false, cam: { t: [0, 0.95, 0.1], d: 2.2, el: 8, az: 60 }, all: { ...LAP, sR: [93, 36, 56], eR: [120, -28], wR: 26 }, f: side({ nk: [2] }) },
  'iso-cuello-atras-sentado': { b: 'sit', d: 8, hi: ['neck'], pr: ['chair'], ghost: false, cam: { t: [0, 0.98, 0], d: 2.3, el: 10, az: 62 }, all: { sL: [142, 47, 55], eL: [134, -29], wL: 34, sR: [142, 47, 55], eR: [134, -29], wR: 34 }, f: side({ nk: [-3] }) },
  'iso-cuello-lado-sentado': { b: 'sit', d: 8, hi: ['neck'], pr: ['chair'], ghost: false, cam: { t: [0, 0.95, 0.05], d: 2.2, el: 8, az: -20 }, all: { ...LAP, sR: [112, 0, 26], eR: [143, -5], wR: 43 }, f: side({ nk: [0, -3] }) },
  'estirar-cuello-diagonal-sentado': { b: 'sit', d: 9, pk: 2, hi: ['neck'], pr: ['chair'], cam: { t: [0, 0.95, 0.05], d: 2.3, el: 12, az: 28 }, all: LAP, f: [{}, { sR: [101, 81, 64], eR: [120, 90], wR: -37 }, { sR: [101, 81, 64], eR: [120, 90], wR: -37, nk: [28, 0, -35] }, { sR: [101, 81, 64], eR: [120, 90], wR: -37, nk: [28, 0, -35] }] },
  'encoger-hombros-botella-sentado': { b: 'sit', d: 5, hi: ['arms', 'neck'], pr: ['chair', 'bottle'], ghost: false, cam: { t: [0, 0.8, 0.1], d: 2.7, el: 10, az: 14 }, all: { sL: [0, 14], sR: [0, 14], eL: 6, eR: 6, fL: 75, fR: 75 }, f: side({ uL: 0.07, uR: 0.07 }) },
  'estirar-soleo-pared': { b: 'stand', d: 8, hi: ['legR'], pr: ['wall'], po: { wall: [0, 1.05, 0.675] }, cam: { t: [0, 0.8, 0.2], az: 90 }, all: { ikL: [0.1, 0.06, 0.34], ikR: [-0.1, 0.06, -0.08], ftL: 0, ftR: 0, wL: -70, wR: -70, sp: [6] }, f: [{ P: [0, 0.9, 0.08], sL: [88, 8], sR: [88, 8], eL: 12, eR: 12 }, { P: [0, 0.8, 0.1], sL: [90, 10], sR: [90, 10], eL: 22, eR: 22 }, { P: [0, 0.8, 0.1], sL: [90, 10], sR: [90, 10], eL: 22, eR: 22 }] },
  'encoger-abdomen-tumbado': { b: 'lie', d: 6, hi: ['torso'], pr: ['mat'], all: HOOK, f: side({ sp: [16], ch: [22], nk: [10], sL: [52, 8], sR: [52, 8], eL: 4, eR: 4 }) },
  'abdomen-cruzado-tumbado': { b: 'lie', d: 9, hi: ['torso'], pr: ['mat'], all: { ...HOOK, sL: [150, 55], eL: 140, sR: [150, 55], eR: 140 }, f: [{}, { sp: [14], ch: [20, 0, 28], nk: [10] }, {}, { sp: [14], ch: [20, 0, -28], nk: [10] }] },
  'puente-una-pierna-tumbado': { b: 'lie', d: 7, hi: ['torso', 'legs'], pr: ['mat'], all: { ikR: HOOK.ikR, ftR: 90 }, f: [{ hL: [45, 4], kL: 90, aL: [45] }, { P: [0, 0, 0.2], pl: [-18], hL: [45, 4], kL: 90, aL: [45] }, { P: [0, 0, 0.2], pl: [-18], hL: [16, 2], kL: 4, aL: [10] }, { P: [0, 0, 0.2], pl: [-18], hL: [16, 2], kL: 4, aL: [10] }] },
  'gato-camello-cuatro-patas': { b: 'quad', d: 8, hi: ['torso'], pr: ['mat'], f: [{ R: [60, 90, 0], hL: [62, 4], hR: [62, 4], sL: [94, 4], sR: [94, 4], wL: -83, wR: -83, sp: [16], ch: [18], nk: [20] }, { R: [92, 90, 0], hL: [95, 4], hR: [95, 4], sL: [69, 4], sR: [69, 4], wL: -72, wR: -72, sp: [-14], ch: [-10], nk: [-34] }] },
  'brazo-cuatro-patas': { b: 'quad', d: 10, hi: ['armR', 'torso'], pr: ['mat'], f: [{}, { sR: [166, 6], wR: 0 }, { sR: [166, 6], wR: 0 }, {}, { sL: [166, 6], wL: 0 }, { sL: [166, 6], wL: 0 }] },
  'pierna-cuatro-patas': { b: 'quad', d: 10, hi: ['legL', 'torso'], pr: ['mat'], f: [{}, { hL: [-8, 3], kL: 6 }, { hL: [-8, 3], kL: 6 }, {}, { hR: [-8, 3], kR: 6 }, { hR: [-8, 3], kR: 6 }] },
  'brazo-pierna-cuatro-patas': { b: 'quad', d: 12, hi: ['armR', 'legL', 'torso'], pr: ['mat'], f: [{}, { sR: [166, 6], wR: 0, hL: [-8, 3], kL: 6 }, { sR: [166, 6], wR: 0, hL: [-8, 3], kL: 6 }, {}, { sL: [166, 6], wL: 0, hR: [-8, 3], kR: 6 }, { sL: [166, 6], wL: 0, hR: [-8, 3], kR: 6 }] },
  'levantar-pecho-boca-abajo': { b: 'prone', d: 8, hi: ['torso'], pr: ['mat'], all: { sL: [0, 14], sR: [0, 14], nk: [4] }, f: side({ sp: [-12], ch: [-14], nk: [2] }) },
  'brazo-pierna-boca-abajo': { b: 'prone', d: 12, hi: ['torso', 'armR', 'legL'], pr: ['mat'], all: { sL: [170, 14], sR: [170, 14], eL: 5, eR: 5 }, f: [{}, { sR: [188, 14], hL: [-16, 3] }, { sR: [188, 14], hL: [-16, 3] }, {}, { sL: [188, 14], hR: [-16, 3] }, { sL: [188, 14], hR: [-16, 3] }] },
  // ---- Ejercicios nuevos (85) ----
  'elevacion-frontal-botella-sentado': { b: 'sit', d: 5, hi: ['arms'], pr: ['chair', 'bottle'], all: { eL: 8, eR: 8, fL: 70, fR: 70 }, f: [{ sL: [2, 8], sR: [2, 8] }, { sL: [88, 6], sR: [88, 6] }] },
  'elevacion-lateral-botella-sentado': { b: 'sit', d: 5, hi: ['arms'], pr: ['chair', 'bottle'], cam: { az: 15 }, all: { eL: 10, eR: 10, fL: 70, fR: 70 }, f: [{ sL: [0, 8], sR: [0, 8] }, { sL: [0, 85], sR: [0, 85] }] },
  'rotacion-hombro-botella-sentado': { b: 'sit', d: 5, hi: ['armR'], pr: ['chair', 'bottle'], cam: { el: 30, az: 20 }, all: { ...LAP, eR: [90, 90], fR: 70 }, f: [{ sR: [0, 5, 0, 15] }, { sR: [0, 5, 0, -60] }] },
  'remo-goma-puerta-sentado': { b: 'sit', d: 5, hi: ['arms', 'torso'], pr: ['chair'], cam: { az: 70 }, all: { fL: 80, fR: 80 }, f: [{ sL: [85, 8], sR: [85, 8], eL: 5, eR: 5 }, { sL: [-15, 12], sR: [-15, 12], eL: 105, eR: 105, ch: [-6] }] },
  'isometrico-brazo-pared-sentado': { b: 'sit', d: 8, hi: ['armR'], pr: ['chair', 'wall'], po: { wall: [-0.4, 1.05, 0.1, 90] }, cam: { az: 10 }, all: { ...LAP, eR: [90, 90] }, f: side({ sR: [0, 12] }) },
  'circulos-brazos-sentado': { b: 'sit', d: 3, hi: ['arms'], pr: ['chair'], cam: { az: 20 }, ghost: false, all: { eL: 12, eR: 12 }, f: [{ sL: [12, 45], sR: [12, 45] }, { sL: [0, 56], sR: [0, 56] }, { sL: [-12, 45], sR: [-12, 45] }, { sL: [0, 34], sR: [0, 34] }] },
  'apretar-omoplatos-sentado': { b: 'sit', d: 5, hi: ['arms', 'torso'], pr: ['chair'], cam: { el: 35, az: 150 }, all: { eL: 90, eR: 90 }, f: [{ sL: [0, 20, 0, 0], sR: [0, 20, 0, 0] }, { sL: [-12, 22, 0, -35], sR: [-12, 22, 0, -35], ch: [-6] }] },
  'abrir-codos-nuca-sentado': { b: 'sit', d: 6, hi: ['arms', 'torso'], pr: ['chair'], cam: { az: 25, el: 25 }, all: { eL: 140, eR: 140 }, f: [{ sL: [110, 10, 0, 40], sR: [110, 10, 0, 40] }, { sL: [10, 90, 0, -90], sR: [10, 90, 0, -90], ch: [-8], nk: [-6] }] },
  'deslizar-manos-mesa-sentado': { b: 'sit', d: 6, hi: ['arms', 'torso'], pr: ['chair', 'table'], cam: { az: 60 }, f: [{ ...TABLE }, { sL: [62, 8], sR: [62, 8], eL: 22, eR: 22, sp: [14], ch: [10] }] },
  'apretar-almohada-rodillas-sentado': { b: 'sit', d: 6, hi: ['legs'], pr: ['chair'], cam: { az: 10, el: 25 }, all: HOLD, f: side({ hL: [90, 0], hR: [90, 0] }) },
  'empujar-rodillas-fuera-sentado': { b: 'sit', d: 6, hi: ['legs'], pr: ['chair'], cam: { az: 10, el: 25 }, all: { sL: [42, 16], sR: [42, 16], eL: 12, eR: 12 }, f: side({ hL: [90, 15], hR: [90, 15] }) },
  'inclinar-pelvis-sentado': { b: 'sit', d: 5, hi: ['torso'], pr: ['chair'], cam: { az: 85 }, all: LAP, f: [{ pl: [-10], sp: [10] }, { pl: [10], sp: [-10] }] },
  'numero-4-sentado': { b: 'sit', d: 8, hi: ['legR', 'torso'], pr: ['chair'], cam: { az: 20, el: 20 }, all: { ...LAP, hR: [193, 83, 56], kR: 118, aR: [10] }, f: side({ sp: [18], ch: [8] }) },
  'rodilla-al-pecho-sentado': { b: 'sit', d: 8, hi: ['legs'], pr: ['chair'], cam: { az: 60 }, f: [{ ...LAP }, { hL: [120, 4], kL: 118, sL: [55, 8], sR: [55, 8], eL: 85, eR: 85 }, { hL: [120, 4], kL: 118, sL: [55, 8], sR: [55, 8], eL: 85, eR: 85 }, { ...LAP }, { hR: [120, 4], kR: 118, sL: [55, 8], sR: [55, 8], eL: 85, eR: 85 }, { hR: [120, 4], kR: 118, sL: [55, 8], sR: [55, 8], eL: 85, eR: 85 }], pk: 1 },
  'estirar-planta-pie-sentado': { b: 'sit', d: 6, hi: ['footR'], pr: ['chair'], cam: { t: [-0.1, 0.62, 0.3], d: 2, el: 25, az: 15 }, all: { ...CROSS, sR: [40, 6], eR: 55, fR: 60, sL: [15, 10], eL: 50, sp: [16], nk: [8] }, f: side({ aR: [-25], tR: -40 }) },
  'revisar-planta-pie-sentado': { b: 'sit', d: 6, hi: ['footR'], pr: ['chair'], cam: { t: [-0.1, 0.65, 0.3], d: 2, el: 25, az: 15 }, all: { ...CROSS, sR: [40, 6], eR: 55, sL: [45, 0, 20], eL: 50 }, f: side({ aR: [0, 35], nk: [32, 0, -10], sp: [14] }) },
  'mover-tobillo-con-mano-sentado': { b: 'sit', d: 5, hi: ['footR'], pr: ['chair'], ghost: false, cam: { t: [-0.1, 0.62, 0.3], d: 2, el: 25, az: 15 }, all: { ...CROSS, sR: [40, 6], eR: 55, sL: [45, 0, 20], eL: 50, sp: [18], nk: [8] }, f: [{ aR: [22, 0] }, { aR: [0, 22] }, { aR: [-22, 0] }, { aR: [0, -22] }] },
  'deslizar-tendones-mano-sentado': { b: 'sit', d: 8, hi: ['handR'], pr: ['chair', 'table'], cam: HANDCAM, all: { ...TABLE, eR: [82, 90] }, f: [{ fR: 0 }, { fR: 50 }, { fR: 100 }, { fR: 35, wR: 10 }] },
  'pulgar-toca-dedos-sentado': { b: 'sit', d: 4, hi: ['handR'], pr: ['chair', 'table'], cam: HANDCAM, all: { ...TABLE, eR: [82, 140] }, f: [{ fR: 5 }, { fR: 45 }] },
  'levantar-dedos-mesa-sentado': { b: 'sit', d: 3, hi: ['handR'], pr: ['chair', 'table'], cam: HANDCAM, all: TABLE, f: [{ fR: 0 }, { fR: -25, wR: -5 }] },
  'abrir-dedos-mesa-sentado': { b: 'sit', d: 3, hi: ['handR'], pr: ['chair', 'table'], cam: HANDCAM, all: TABLE, f: [{ fR: 5 }, { fR: -20 }] },
  'puno-suave-rodar-dedos-sentado': { b: 'sit', d: 4, hi: ['handR'], pr: ['chair', 'table'], cam: HANDCAM, all: { ...TABLE, eR: [82, 90] }, f: [{ fR: 0 }, { fR: 100 }] },
  'doblar-dedos-lado-sentado': { b: 'sit', d: 3, hi: ['handR'], pr: ['chair', 'table'], cam: HANDCAM, all: { ...TABLE, eR: [82, 90] }, f: [{ fR: 0 }, { fR: 65 }] },
  'dedos-en-l-mesa-sentado': { b: 'sit', d: 3, hi: ['handR'], pr: ['chair', 'table'], cam: HANDCAM, all: { ...TABLE, eR: [82, 90] }, f: [{ fR: 0 }, { fR: 80 }] },
  'juntar-toalla-con-dedos-mesa': { b: 'sit', d: 4, hi: ['handR'], pr: ['chair', 'table'], cam: HANDCAM, all: TABLE, f: [{ fR: -10 }, { fR: 75 }] },
  'giro-antebrazo-sentado': { b: 'sit', d: 4, hi: ['armR'], pr: ['chair', 'bottle'], cam: { el: 25, az: 25 }, all: { ...LAP, sR: [0, 5], fR: 70 }, f: [{ eR: [90, 0] }, { eR: [90, 180] }] },
  'saludo-muneca-lado-sentado': { b: 'sit', d: 4, hi: ['handR'], pr: ['chair', 'table'], cam: HANDCAM, all: { ...TABLE, eR: [82, 90] }, f: [{ wR: 30 }, { wR: -30 }] },
  'deslizar-nervio-mediano-sentado': { b: 'sit', d: 6, hi: ['armR', 'neck'], pr: ['chair'], cam: { az: 10, el: 15 }, all: { ...LAP, sR: [0, 88], wR: -50 }, f: [{ eR: [90, 0] }, { eR: [8, 0], nk: [0, 25] }] },
  'deslizar-nervio-cubital-sentado': { b: 'sit', d: 6, hi: ['armR'], pr: ['chair'], cam: { az: 50 }, all: LAP, f: [{ sR: [80, 10], eR: 5, wR: -40 }, { sR: [75, 35, 0, -40], eR: 130, wR: -60 }] },
  'pinzas-ropa-pellizcar-sentado': { b: 'sit', d: 3, hi: ['handR'], pr: ['chair', 'table'], cam: HANDCAM, all: { ...TABLE, eR: [82, 90] }, f: [{ fR: 20 }, { fR: 60 }] },
  'recoger-objetos-pequenos-sentado': { b: 'sit', d: 4, hi: ['armR', 'handR'], pr: ['chair', 'table'], cam: { az: 40, el: 25 }, all: { sL: [30, 10], eL: 72 }, f: [{ sR: [35, 18], eR: 50, fR: 0 }, { sR: [35, 18], eR: 50, fR: 55 }, { sR: [25, 0], eR: 85, fR: 55 }, { sR: [25, 0], eR: 85, fR: 0 }] },
  'estirar-pulgar-palma-sentado': { b: 'sit', d: 6, hi: ['handR'], pr: ['chair'], cam: { az: 25 }, all: { sR: [70, 10], eR: [12, 0], sL: [55, 0, 30], eL: 70 }, f: side({ wR: -55 }) },
  'retraccion-cuello-sentado': { b: 'sit', d: 5, hi: ['neck'], pr: ['chair'], cam: { t: [0, 0.9, 0.1], d: 2.6, az: 55 }, all: LAP, f: side({ nk: [-10], ch: [-3] }) },
  'asentir-cuello-sentado': { b: 'sit', d: 6, hi: ['neck'], pr: ['chair'], cam: { t: [0, 0.9, 0.1], d: 2.6, az: 50 }, all: LAP, f: [{}, { nk: [32] }, {}, { nk: [-12] }], pk: 1 },
  'circulos-hombros-sentado': { b: 'sit', d: 4, hi: ['arms', 'torso'], pr: ['chair'], ghost: false, cam: { az: 70 }, all: { eL: 10, eR: 10 }, f: [{ sL: [10, 8], sR: [10, 8] }, { sL: [0, 14], sR: [0, 14], ch: [4] }, { sL: [-12, 8], sR: [-12, 8], ch: [-6] }, { sL: [0, 4], sR: [0, 4] }] },
  'inclinacion-lateral-silla': { b: 'sit', d: 8, hi: ['torso', 'armR'], pr: ['chair'], cam: { az: 0, el: 10 }, all: { sL: [-4, 16], eL: 6 }, f: side({ sR: [0, 165], eR: 15, sp: [0, 12], ch: [0, 16], nk: [0, 8] }) },
  'nino-silla': { b: 'sit', d: 8, hi: ['torso'], pr: ['chair'], cam: { az: 75 }, f: [{ ...LAP }, { sp: [34], ch: [30], nk: [18], sL: [62, 10], sR: [62, 10], eL: 10, eR: 10 }, { sp: [34], ch: [30], nk: [18], sL: [62, 10], sR: [62, 10], eL: 10, eR: 10 }, { ...LAP }], pk: 1 },
  'montana-silla': { b: 'sit', d: 8, hi: ['torso'], pr: ['chair'], ghost: false, all: LAP, f: [{ br: 0 }, { br: 1, ch: [-4], nk: [-4] }] },
  'qigong-sostener-cielo-sentado': { b: 'sit', d: 9, hi: ['arms'], pr: ['chair'], cam: { az: 25 }, f: [{ sL: [25, 10, 0, 70], sR: [25, 10, 0, 70], eL: [95, 180], eR: [95, 180] }, { sL: [100, 8, 0, 70], sR: [100, 8, 0, 70], eL: [120, 180], eR: [120, 180] }, { sL: [172, 8], sR: [172, 8], eL: [8, 180], eR: [8, 180], wL: -70, wR: -70, ch: [-5], nk: [-10] }, { sL: [172, 8], sR: [172, 8], eL: [8, 180], eR: [8, 180], wL: -70, wR: -70, ch: [-5], nk: [-10] }], pk: 2 },
  'qigong-abrir-arco-sentado': { b: 'sit', d: 10, hi: ['arms'], pr: ['chair'], cam: { az: 10, el: 15 }, f: [{ sL: [80, 0, 0, 70], sR: [80, 0, 0, 70], eL: 120, eR: 120 }, { sL: [0, 88], eL: 5, wL: -60, sR: [0, 85, 0, 60], eR: 140, nk: [0, 0, 45] }, { sL: [0, 88], eL: 5, wL: -60, sR: [0, 85, 0, 60], eR: 140, nk: [0, 0, 45] }, { sL: [80, 0, 0, 70], sR: [80, 0, 0, 70], eL: 120, eR: 120 }, { sR: [0, 88], eR: 5, wR: -60, sL: [0, 85, 0, 60], eL: 140, nk: [0, 0, -45] }, { sR: [0, 88], eR: 5, wR: -60, sL: [0, 85, 0, 60], eL: 140, nk: [0, 0, -45] }], pk: 1 },
  'taichi-grulla-alas-sentado': { b: 'sit', d: 8, hi: ['arms'], pr: ['chair'], cam: { az: 20 }, f: [{ sR: [55, 10, 0, 60], eR: 90, sL: [30, 10, 0, 60], eL: 70, wL: -20 }, { sR: [150, 22, 0, 20], eR: 45, wR: -10, sL: [8, 18], eL: 18, wL: -60 }] },
  'taichi-nubes-manos-sentado': { b: 'sit', d: 7, hi: ['arms', 'torso'], pr: ['chair'], ghost: false, cam: { az: 15 }, f: [{ sL: [90, 10, 0, 70], eL: 100, sR: [40, 10, 0, 60], eR: 75, ch: [0, 0, 22], sp: [0, 0, 8] }, { sR: [90, 10, 0, 70], eR: 100, sL: [40, 10, 0, 60], eL: 75, ch: [0, 0, -22], sp: [0, 0, -8] }] },
  'taichi-empujar-olas-sentado': { b: 'sit', d: 7, hi: ['arms'], pr: ['chair'], cam: { az: 60 }, all: { wL: -55, wR: -55 }, f: [{ sL: [35, 15, 0, 30], sR: [35, 15, 0, 30], eL: 115, eR: 115 }, { sL: [85, 10], sR: [85, 10], eL: 12, eR: 12, sp: [6] }] },
  'resp-labios-fruncidos-sentado': { b: 'sit', d: 6, hi: ['torso'], pr: ['chair'], ghost: false, all: LAP, f: [{ br: 0 }, { br: 1 }, { br: 0.5 }, { br: 0 }] },
  'resp-cuadrada-sentado': { b: 'sit', d: 16, hi: ['torso'], pr: ['chair'], ghost: false, all: LAP, f: [{ br: 0 }, { br: 1 }, { br: 1 }, { br: 0 }, { br: 0 }] },
  'resp-4-7-8-sentado': { b: 'sit', d: 19, hi: ['torso'], pr: ['chair'], ghost: false, all: LAP, f: [{ br: 0 }, { br: 1 }, { br: 1 }, { br: 0.6 }, { br: 0 }] },
  'resp-nariz-alterna-sentado': { b: 'sit', d: 12, hi: ['torso'], pr: ['chair'], ghost: false, cam: { az: 25 }, all: { sL: [15, 10], eL: 50, sR: [40, 5, 0, 70], eR: 140, fR: 50 }, f: [{ br: 0 }, { br: 1 }, { br: 0 }] },
  'resp-suspiro-ciclico-sentado': { b: 'sit', d: 10, hi: ['torso'], pr: ['chair'], ghost: false, all: LAP, f: [{ br: 0 }, { br: 0.8 }, { br: 1 }, { br: 0 }, { br: 0 }] },
  'resp-rectangulo-ojos-sentado': { b: 'sit', d: 10, hi: ['torso', 'neck'], pr: ['chair'], ghost: false, all: LAP, f: [{ br: 0, nk: [-4, 0, 8] }, { br: 1, nk: [-4, 0, -8] }, { br: 1, nk: [4, 0, -8] }, { br: 0, nk: [4, 0, 8] }] },
  'resp-cinco-dedos-sentado': { b: 'sit', d: 10, hi: ['handL', 'handR'], pr: ['chair'], ghost: false, cam: { az: 20 }, all: { sL: [40, 10, 0, 50], eL: 100, wL: -10, sR: [40, 10, 0, 40], eR: 105, fR: 60 }, f: [{ br: 0, sR: [40, 10, 0, 40] }, { br: 1, sR: [48, 4, 0, 40] }, { br: 0, sR: [40, 16, 0, 40] }] },
  'inclinar-pelvis-tumbado': { b: 'lie', d: 5, hi: ['torso'], pr: ['mat'], cam: { az: 5, el: 15 }, all: HOOK, f: [{ pl: [-8] }, { pl: [8] }] },
  'hundir-ombligo-tumbado': { b: 'lie', d: 6, hi: ['torso'], pr: ['mat'], ghost: false, all: { ...HOOK, sR: [30, 10, 0, 60], eR: 100 }, f: [{ br: 1 }, { br: 0 }, { br: 0 }] },
  'deslizar-talon-tumbado': { b: 'lie', d: 6, hi: ['legR'], pr: ['mat'], f: [{ hR: [0, 4], kR: 0 }, { hR: [62, 4], kR: 115, aR: [25] }] },
  'deslizar-pierna-lado-tumbado': { b: 'lie', d: 6, hi: ['legR'], pr: ['mat'], cam: { el: 50, az: 10 }, f: [{ hR: [0, 4] }, { hR: [0, 30] }] },
  'concha-lado-tumbado': { b: 'lie', d: 6, hi: ['legR'], pr: ['mat'], cam: { el: 50, az: 30 }, all: { ...SIDE, hL: [45, 4], hR: [45, 4], kL: 90, kR: 90, sL: [165, 10], eL: 40, sR: [40, 0], eR: 50 }, f: [{ hR: [45, 4] }, { hR: [45, 32, -20] }] },
  'elevar-pierna-lado-tumbado': { b: 'lie', d: 6, hi: ['legR'], pr: ['mat'], cam: { el: 25, az: 15 }, all: { ...SIDE, hL: [35, 4], kL: 60, sL: [165, 10], eL: 40, sR: [40, 0], eR: 50 }, f: [{ hR: [0, 4] }, { hR: [0, 32] }] },
  'apretar-gluteos-tumbado': { b: 'lie', d: 6, hi: ['legs'], pr: ['mat'], ghost: false, all: HOOK, f: side({ pl: [-3] }) },
  'cuadriceps-toalla-tumbado': { b: 'lie', d: 6, hi: ['legR'], pr: ['mat'], cam: { az: 40, el: 20 }, f: side({ hR: [12, 4], kR: 0, aR: [-25] }).map((o, i) => (i % 3 ? o : { hR: [12, 4], kR: 16, aR: [10] })) },
  'estirar-isquios-tumbado': { b: 'lie', d: 8, hi: ['legR'], pr: ['mat'], cam: { az: 40, el: 20 }, all: { ...HOOKA, hR: [90, 4], sL: [70, 12], sR: [70, 12], eL: 45, eR: 45 }, f: side({ kR: 15, aR: [-10] }).map((o, i) => (i % 3 ? o : { kR: 90 })) },
  'numero-4-tumbado': { b: 'lie', d: 8, hi: ['legR'], pr: ['mat'], cam: { az: 55, el: 36 }, all: { ...HOOKA, hR: [124, 66, 63], kR: 102, sL: [40, 14], sR: [40, 14], eL: 60, eR: 60 }, f: side({ hL: [85, 4], hR: [150, 53, 61] }) },
  'brazos-arriba-tumbado': { b: 'lie', d: 7, hi: ['arms'], pr: ['mat'], all: HOOK, f: [{ sL: [0, 8], sR: [0, 8] }, { sL: [170, 8], sR: [170, 8] }] },
  'empujar-omoplatos-suelo-tumbado': { b: 'lie', d: 6, hi: ['torso', 'arms'], pr: ['mat'], ghost: false, all: { ...HOOK, eL: [0, 180], eR: [0, 180] }, f: side({ ch: [-6], sL: [-5, 14], sR: [-5, 14] }) },
  'angel-nieve-tumbado': { b: 'lie', d: 7, hi: ['arms'], pr: ['mat'], cam: { el: 55, az: 10 }, all: { ...HOOK, eL: [12, 180], eR: [12, 180] }, f: [{ sL: [0, 10], sR: [0, 10] }, { sL: [0, 125], sR: [0, 125] }] },
  'bicho-muerto-brazos-tumbado': { b: 'lie', d: 8, hi: ['arms'], pr: ['mat'], all: { ...HOOK, sL: [90, 6], sR: [90, 6] }, f: [{}, { sL: [170, 6] }, {}, { sR: [170, 6] }], pk: 1 },
  'bicho-muerto-piernas-tumbado': { b: 'lie', d: 8, hi: ['legs'], pr: ['mat'], all: { hL: [90, 4], hR: [90, 4], kL: 90, kR: 90, sL: [90, 6], sR: [90, 6] }, f: [{}, { hL: [40, 4], kL: 75 }, {}, { hR: [40, 4], kR: 75 }], pk: 1 },
  'inclinacion-lateral-tumbado': { b: 'lie', d: 8, hi: ['torso'], pr: ['mat'], cam: { el: 60, az: 10 }, all: { sL: [170, 8], sR: [170, 8], eL: 20, eR: 20 }, f: side({ sp: [0, 10], ch: [0, 12], hL: [0, -6], hR: [0, 10] }) },
  'mariposa-tumbado': { b: 'lie', d: 8, hi: ['legs'], pr: ['mat'], cam: { el: 40, az: 15 }, f: [{ hL: [60, 22, -20], hR: [60, 22, -20], kL: 120, kR: 120 }, { hL: [60, 45, -35], hR: [60, 45, -35], kL: 120, kR: 120 }] },
  'resp-costillas-tumbado': { b: 'lie', d: 8, hi: ['torso'], pr: ['mat'], ghost: false, all: { ...HOOK, sL: [20, 25, 0, 60], sR: [20, 25, 0, 60], eL: 110, eR: 110 }, f: [{ br: 0 }, { br: 1 }, { br: 0 }] },
  'resp-exhalar-largo-tumbado': { b: 'lie', d: 10, hi: ['torso'], pr: ['mat'], ghost: false, all: { ...HOOK, sR: [30, 10, 0, 60], eR: 100 }, f: [{ br: 0 }, { br: 1 }, { br: 0.4 }, { br: 0 }] },
  'elevar-brazo-botella-tumbado': { b: 'lie', d: 6, hi: ['armR'], pr: ['mat', 'bottle'], all: { ...HOOK, fR: 70, fL: 70 }, f: [{ sR: [0, 8] }, { sR: [125, 8] }] },
  'rotacion-externa-hombro-tumbado': { b: 'lie', d: 5, hi: ['armR'], pr: ['mat', 'bottleR'], cam: { el: 25, az: 15 }, all: { ...SIDE, hL: [40, 4], hR: [40, 4], kL: 50, kR: 50, sL: [165, 10], eL: 40, sR: [0, 4], eR: 90, fR: 70 }, f: [{ sR: [0, 4, 0, 30] }, { sR: [0, 4, 0, -50] }] },
  'qigong-cielo-y-tierra-de-pie': { b: 'stand', d: 10, hi: ['arms'], pr: ['chair'], po: BEHIND, all: SOFT, f: [{ sL: [30, 10, 0, 60], sR: [30, 10, 0, 60], eL: 90, eR: 90 }, { sR: [172, 8], eR: 8, wR: -70, sL: [0, 14], eL: 5, wL: -70 }, { sL: [30, 10, 0, 60], sR: [30, 10, 0, 60], eL: 90, eR: 90 }, { sL: [172, 8], eL: 8, wL: -70, sR: [0, 14], eR: 5, wR: -70 }], pk: 1 },
  'qigong-puno-lento-de-pie': { b: 'stand', d: 8, hi: ['arms'], pr: ['chair'], po: BEHIND, all: { ...SOFT, fL: 100, fR: 100 }, f: [{ sL: [-10, 10], sR: [-10, 10], eL: [120, 90], eR: [120, 90] }, { sL: [85, 6], eL: [5, 0], sR: [-10, 10], eR: [120, 90] }, { sL: [-10, 10], sR: [-10, 10], eL: [120, 90], eR: [120, 90] }, { sR: [85, 6], eR: [5, 0], sL: [-10, 10], eL: [120, 90] }], pk: 1 },
  'taichi-comienzo-brazos-de-pie': { b: 'stand', d: 9, hi: ['arms', 'legs'], pr: ['chair'], po: BEHIND, cam: { az: 60 }, all: SOFT, f: [{ sL: [0, 8], sR: [0, 8], eL: 8, eR: 8 }, { sL: [85, 8], sR: [85, 8], eL: 10, eR: 10, wL: 20, wR: 20 }, { sL: [35, 8], sR: [35, 8], eL: 55, eR: 55, wL: -30, wR: -30, P: [0, 0.88, 0] }], pk: 1 },
  'taichi-abrazar-esfera-de-pie': { b: 'stand', d: 8, hi: ['arms'], pr: ['chair'], po: BEHIND, ghost: false, cam: { az: 30 }, all: SOFT, f: [{ br: 0, sL: [75, 28, 0, 60], sR: [75, 28, 0, 60], eL: 70, eR: 70 }, { br: 1, sL: [82, 40, 0, 60], sR: [82, 40, 0, 60], eL: 60, eR: 60 }] },
  'qigong-balanceo-brazos-de-pie': { b: 'stand', d: 4, hi: ['arms', 'torso'], pr: ['chair'], po: BEHIND, ghost: false, cam: { az: 15, el: 20 }, all: SOFT, f: [{ ch: [0, 0, 28], sp: [0, 0, 14], sL: [-20, 25], sR: [30, 25], eL: 30, eR: 30 }, { ch: [0, 0, -28], sp: [0, 0, -14], sR: [-20, 25], sL: [30, 25], eL: 30, eR: 30 }] },
  'angel-pared-de-pie': { b: 'stand', d: 7, hi: ['arms'], pr: ['wall'], po: { wall: [0, 1.05, -0.2] }, cam: { az: 20 }, all: SOFT, f: [{ sL: [0, 60, 0, -90], sR: [0, 60, 0, -90], eL: 95, eR: 95 }, { sL: [0, 150, 0, -90], sR: [0, 150, 0, -90], eL: 25, eR: 25 }] },
  'estirar-pecho-puerta': { b: 'stand', d: 8, hi: ['arms', 'torso'], pr: ['wall'], po: { wall: [0, 1.05, -0.2] }, cam: { az: 60, el: 20 }, all: { ...SOFT, sL: [0, 90, 0, -90], sR: [0, 90, 0, -90], eL: 90, eR: 90 }, f: side({ ch: [-10], P: [0, 0.93, 0.06] }) },
  'inclinarse-mesa-de-pie': { b: 'stand', d: 8, hi: ['torso', 'arms'], pr: ['table'], po: { table: [0, 0, 0.75] }, cam: { az: 80 }, all: FEET(0.1, 0.06, 0.02), f: [{ sL: [40, 8], sR: [40, 8], eL: 10, eR: 10 }, { sp: [40], ch: [35], nk: [10], sL: [120, 8], sR: [120, 8], eL: 5, eR: 5, P: [0, 0.9, -0.08] }, { sp: [40], ch: [35], nk: [10], sL: [120, 8], sR: [120, 8], eL: 5, eR: 5, P: [0, 0.9, -0.08] }, { sL: [40, 8], sR: [40, 8], eL: 10, eR: 10 }], pk: 1 },
  'pies-juntos-silla': { b: 'standChair', d: 8, hi: ['legs', 'feet'], pr: ['chairFront'], cam: { az: 20, el: 20 }, f: [{ ...FEET(0.1) }, { ...FEET(0.045) }, { ...FEET(0.045) }, { ...FEET(0.1) }], pk: 1 },
  'pies-en-linea-pared': { b: 'stand', d: 8, hi: ['legs', 'feet'], pr: ['wall'], po: { wall: [0.66, 1.05, 0, 90] }, cam: { az: -12, el: 16 }, all: { sL: [0, 40], eL: 15, sR: [0, 8] }, f: [{ ...FEET(0.1) }, { ikL: [0.02, 0.06, 0.12], ikR: [-0.02, 0.06, -0.12], ftL: 0, ftR: 0 }, { ikL: [0.02, 0.06, 0.12], ikR: [-0.02, 0.06, -0.12], ftL: 0, ftR: 0 }, { ...FEET(0.1) }], pk: 1 },
  'apoyo-un-pie-pared-de-pie': { b: 'stand', d: 8, hi: ['legs'], pr: ['wall'], po: { wall: [0, 1.05, 0.555] }, cam: { az: 90 }, all: { sL: [80, 10], sR: [80, 10], eL: 10, eR: 10, wL: -70, wR: -70 }, f: [{ ...FEET(0.1) }, { ikL: [0.1, 0.06, 0.02], ikR: [-0.1, 0.18, -0.06], ftL: 0, ftR: 10, P: [0.03, 0.93, 0] }, { ikL: [0.1, 0.06, 0.02], ikR: [-0.1, 0.18, -0.06], ftL: 0, ftR: 10, P: [0.03, 0.93, 0] }, { ...FEET(0.1) }], pk: 1 },
  'isometrico-codo-pared-de-pie': { b: 'stand', d: 8, hi: ['armR'], pr: ['wall'], po: { wall: [-0.42, 1.05, 0, 90] }, cam: { az: 10 }, all: { ...SOFT, sL: [0, 8], eL: 8, eR: [90, 90] }, f: side({ sR: [0, 14] }) },
  'empujar-mesa-detras-de-pie': { b: 'stand', d: 6, hi: ['arms'], pr: ['table'], po: { table: [0, 0, -0.55] }, cam: { az: 80 }, all: { ...FEET(0.1), fL: -10, fR: -10, wL: -60, wR: -60 }, f: [{ sL: [-35, 10], sR: [-35, 10], eL: 50, eR: 50, P: [0, 0.88, 0] }, { sL: [-30, 10], sR: [-30, 10], eL: 5, eR: 5, P: [0, 0.93, 0] }] },
  'estirar-cuadriceps-pared-de-pie': { b: 'stand', d: 8, hi: ['legL'], pr: ['wall'], po: { wall: [-0.66, 1.05, 0, 90] }, cam: { az: 55 }, all: { sR: [0, 40], eR: 15 }, f: [{ ikR: [-0.1, 0.06, 0.02], ftR: 0, sL: [0, 8], eL: 8 }, { ikR: [-0.1, 0.06, 0.02], ftR: 0, hL: [-5, 4], kL: 142, aL: [30], sL: [-38, 6], eL: 6, fL: 70 }, { ikR: [-0.1, 0.06, 0.02], ftR: 0, hL: [-5, 4], kL: 142, aL: [30], sL: [-38, 6], eL: 6, fL: 70 }, { ikR: [-0.1, 0.06, 0.02], ftR: 0, sL: [0, 8], eL: 8 }], pk: 1 },
};

/* ---------- dónde ponen las manos ---------- */
// touch: { L: [[sitio, x, y, z, peso]], R: [...] }. El sitio es una articulación (la mano va con ella),
// 'world' (un punto fijo), 'wall' (palma apoyada en la pared de delante) o 'x' / 'y' (solo se fija esa medida). Lo aplica contacto.js.
const both = (name, x, y, z) => ({ L: [[name, x, y, z]], R: [[name, -x, y, z]] });
const onFoot = (right, foot = 'anR') => ({ L: [[foot, 0.045, -0.02, 0.04]], R: [right] });
const knees = (y, z) => ({
  L: [['knL', 0.05, y, z, 'ga'], ['knR', 0.05, y, z, 'gb']],
  R: [['knL', -0.05, y, z, 'ga'], ['knR', -0.05, y, z, 'gb']],
});
const TOUCH = {
  'flexion-pared': both('wall', 0.22, 1.24, 1.05),
  'gemelo-pared': both('wall', 0.18, 1.27, 0.62),
  'estirar-soleo-pared': both('wall', 0.18, 1.27, 0.62),
  'apoyo-un-pie-pared-de-pie': both('wall', 0.18, 1.3, 0.5),
  // de lado a la pared: pulgar arriba (empujar) o palma apoyada (sujetarse)
  'isometrico-brazo-pared-sentado': { R: [['x', -0.325, null, null, null, { f: [0, 0, 1], p: [1, 0, 0] }]] },
  'isometrico-codo-pared-de-pie': { R: [['x', -0.3, null, null, null, { f: [0, 0, 1], p: [1, 0, 0] }]] },
  'estirar-cuadriceps-pared-de-pie': {
    R: [['x', -0.61, null, null, null, { f: [0, 1, 0], p: [-1, 0, 0], flat: true }]],
    L: [['anL', 0.02, 0.02, -0.02, 'ga']],
  },
  'pies-en-linea-pared': { L: [['x', 0.605, null, null, null, { f: [0, 1, 0], p: [1, 0, 0], flat: true }]] },
  'resp-abdominal-sentado': both('spine', 0.05, 0.06, 0.14),
  'resp-costillas-tumbado': both('chest', 0.09, 0.02, 0.14),
  'hundir-ombligo-tumbado': { R: [['spine', -0.04, 0.06, 0.14]] },
  // en la cabeza se dice además hacia dónde miran los dedos (f) y la palma (p)
  'iso-cuello-frente-sentado': { R: [['head', -0.005, 0.06, 0.18, null, { f: [1, 0.2, 0], p: [0, 0, -1] }]] },
  'iso-cuello-atras-sentado': {
    L: [['head', 0.04, 0.03, -0.055, null, { f: [-1, 0.2, 0], p: [0, 0, 1] }]],
    R: [['head', -0.04, 0.03, -0.055, null, { f: [1, 0.2, 0], p: [0, 0, 1] }]],
  },
  'iso-cuello-lado-sentado': { R: [['head', -0.1, 0.035, 0.065, null, { f: [0, 1, 0], p: [1, 0, 0] }]] },
  'estirar-cuello-diagonal-sentado': { R: [['head', -0.02, 0.14, 0.05, null, { f: [1, 0, 0], p: [0, -1, 0] }]] },
  'abdomen-cruzado-tumbado': {
    L: [['head', 0.115, 0.03, 0.03, null, { f: [0, 1, 0], p: [-1, 0, 0] }]],
    R: [['head', -0.115, 0.03, 0.03, null, { f: [0, 1, 0], p: [1, 0, 0] }]],
  },
  'automasaje-pies': onFoot(['anL', -0.045, -0.02, 0.04], 'anL'),
  'revisar-planta-pie-sentado': onFoot(['anR', -0.045, -0.01, 0.02]),
  'mover-tobillo-con-mano-sentado': onFoot(['toR', -0.02, 0, 0.02]),
  'estirar-planta-pie-sentado': onFoot(['toR', 0, 0.01, 0.04]),
  'numero-4-sentado': { R: [['knR', 0, 0.09, 0]], L: [['anR', 0, 0.07, 0]] },
  'rodilla-al-pecho-sentado': knees(-0.07, 0.08),
  'rodillas-pecho': knees(-0.07, 0.08),
  'estirar-isquios-tumbado': both('hipR', 0.07, -0.2, -0.07),
  'numero-4-tumbado': { L: [['hipL', 0.07, -0.19, -0.07, 'ga']], R: [['hipL', -0.07, -0.19, -0.07, 'ga']] },
};
for (const [id, touch] of Object.entries(TOUCH)) {
  if (!MOVES[id]) throw new Error('No existe el movimiento ' + id);
  MOVES[id].touch = touch;
}
// En qué pasos agarran: ga en unos, gb en otros
const grip = (id, a, b = []) => {
  MOVES[id].f = MOVES[id].f.map((f, i) => ({ ...f, ga: a.includes(i) ? 1 : 0, gb: b.includes(i) ? 1 : 0 }));
};
grip('rodilla-al-pecho-sentado', [1, 2], [4, 5]);
grip('rodillas-pecho', [1, 2], [4, 5]);
grip('numero-4-tumbado', [1, 2]);
grip('estirar-cuadriceps-pared-de-pie', [1, 2]);

// El pie no se hunde al bascular la pelvis
Object.assign((MOVES['inclinar-pelvis-sentado'].all ??= {}), { ikL: [0.12, 0.06, 0.43], ikR: [-0.12, 0.06, 0.43], ftL: 0, ftR: 0 });

// Las paredes de lado son paneles estrechos justo donde se apoya
for (const [id, z] of [['isometrico-brazo-pared-sentado', 0.32], ['isometrico-codo-pared-de-pie', 0.06], ['pies-en-linea-pared', 0.07], ['estirar-cuadriceps-pared-de-pie', 0.07]]) {
  MOVES[id].po.wall[2] = z; MOVES[id].wallW = 0.42; MOVES[id].cam = { az: id.includes('cuadriceps') ? 48 : 6, el: 14 };
}

// La goma se engancha en el pomo de una puerta delante
Object.assign(MOVES['remo-goma-puerta-sentado'], {
  pr: ['chair', 'wall', 'knob'], po: { wall: [0, 1.05, 0.9], knob: [0, 0.98, 0.84] }, wallW: 0.7, cam: { az: 68, t: [0, 0.8, 0.3], d: 2.9 },
});

// Lo que hay que apretar se ve
for (const [id, joint] of [['isometrico-brazo-pared-sentado', 'wrR'], ['isometrico-codo-pared-de-pie', 'elR']]) {
  Object.assign(MOVES[id], { pr: [...MOVES[id].pr, 'pad'], pad: joint });
}
for (const [id, thing] of [['apretar-almohada-rodillas-sentado', 'cushion'], ['iso-tobillo-dentro-sentado', 'cushionFeet'], ['iso-tobillo-fuera-sentado', 'band']]) {
  MOVES[id].pr = [...MOVES[id].pr, thing];
}
