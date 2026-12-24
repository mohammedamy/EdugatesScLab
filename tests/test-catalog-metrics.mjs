import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { NAV_SUBJECTS, VIRTUAL_LABS_REGISTRY, getClassifiedVirtualLabs, normalizeLabId, registerVirtualLab, renderClassifiedLabNavHTML } from '../app.js';
import { EXPERIMENT_CATALOG } from '../components/experiment-card.js';
import { getCurriculumMetrics } from '../data/curriculum-metrics.js';

const curricula = ['chem', 'bio', 'phys'];
const total = getCurriculumMetrics();
assert.equal(total.modules, curricula.reduce((sum, id) => sum + getCurriculumMetrics(id).modules, 0));
assert.equal(total.lessons, curricula.reduce((sum, id) => sum + getCurriculumMetrics(id).lessons, 0));
for (const id of curricula) {
  assert.equal(Number(NAV_SUBJECTS.find(subject => subject.id === id).badge), getCurriculumMetrics(id).modules);
}
const labIds = new Set(VIRTUAL_LABS_REGISTRY.map(lab => lab.id));
assert.equal(labIds.size, VIRTUAL_LABS_REGISTRY.length);
assert.equal(labIds.size, Object.values(getClassifiedVirtualLabs()).flat().length);
const selected = new Set(EXPERIMENT_CATALOG.map(exp => normalizeLabId(exp.launchHref.replace('#labs/', ''))));
assert.equal(selected.size, EXPERIMENT_CATALOG.length);
assert.ok(selected.size < labIds.size);
for (const id of selected) assert.ok(labIds.has(id), `Explorer entry must point to a registered lab: ${id}`);

// A registry change updates navigation and the classified total without another hard-coded number.
registerVirtualLab({ id: 'test-catalog-metric', title: 'Test workbench', subject: 'phys' });
const updatedTotal = labIds.size + 1;
assert.equal(NAV_SUBJECTS.find(subject => subject.id === 'labs').badge, `${updatedTotal} Labs`);
assert.ok(renderClassifiedLabNavHTML('circuits').includes(`class="lab-filter-badge">${updatedTotal}<`));
for (const worker of ['service-worker.js', 'sw.js']) {
  const code = readFileSync(new URL(`../${worker}`, import.meta.url), 'utf8');
  assert.ok(code.includes('"./data/lab-registry.js"'));
  assert.ok(code.includes('"./data/curriculum-metrics.js"'));
}
console.log('Catalog metrics, selected entries, dynamic registry updates, and offline shell entries passed.');
