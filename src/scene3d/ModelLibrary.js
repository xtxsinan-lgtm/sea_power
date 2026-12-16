// Loads extracted Sea Power prefabs (data/models/<Resources path>.glb).
// Missing files fall back to the procedural hulls in Models.js.
// Frame: glTF is Y-up, bow along +Z after the Unity → right-handed bake.
// The stage turns the model 180° so it faces -Z, matching the procedural hulls.
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const loader = new GLTFLoader();
const cache = new Map();

const MODEL_ALIASES = {
  'autogen/resources/staging/coral/coralrocks': 'staging/coral/coralrocks',
  'autogen/resources/staging/grass/lpw_grass_a1_50cm_01': 'staging/grass/lpw_grass_a1_50cm_01',
  'autogen/resources/staging/trees/corner': 'staging/trees/corner',
  'autogen/resources/staging/trees/sm_pine4_4': 'staging/trees/sm_pine4_4',
  'autogen/resources/staging/trees/tree_quad': 'staging/trees/tree_quad',
  'aircraft/arg_dagger/arg_dagger_fx_meshes': 'aircraft/fr_mirage_iii/fr_mirage_iii_fx_meshes',
  'aircraft/raf_scout/raf_scout setup': 'aircraft/rn_scout/rn_scout setup',
  'ground objects/wp_t-55m/wp_t-55m': 'ground objects/wp_t-55/wp_t-55',
  'ships/usn_ssn_sturgeon/usn_ssn_bqr_25_stass': 'ships/usn_ssn_sturgeon/usn_ssn_sturgeon_stass',
  'weapons/pla_pl-2/pla_pl-2': 'weapons/wp_aa-2a/wp_aa-2a',
};

export function modelFile(key) {
  const norm = key.replace(/\\/g, '/').replace(/^\/+|\/+$/g, '');
  const target = MODEL_ALIASES[norm] || norm;
  return 'data/models/' + target.replaceAll('/', '__') + '.glb';
}

/** @returns {Promise<import('three').Object3D|null>} a template to clone */
export function loadModelTemplate(key) {
  if (!key) return Promise.resolve(null);
  if (cache.has(key)) return cache.get(key);
  const p = loader.loadAsync(modelFile(key)).then((g) => g.scene).catch(() => null);
  cache.set(key, p);
  return p;
}
