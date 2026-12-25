import test from 'node:test';
import assert from 'node:assert/strict';
import { INITIAL_SECTIONS } from './sections';
import {
  BIBLIOGRAPHY,
  CYBER_QUEST_SCRATCH_URL,
  KAMAL_SCRATCH_URL,
  WORLD_CONFIGS,
  WORLD_ORDER,
  WORLD_SCRATCH_LINKS,
  computeTopicPosition,
  getAdjacentTopicId,
  getWorldTopicProgress,
  markTopicVisited,
} from './worldTopics';

test('all 7 worlds match INITIAL_SECTIONS ids in exact order', () => {
  assert.equal(WORLD_ORDER.length, 7);
  assert.deepEqual(
    WORLD_ORDER,
    INITIAL_SECTIONS.map((s) => s.id),
  );
  for (const id of WORLD_ORDER) {
    assert.ok(WORLD_CONFIGS[id], `missing config for ${id}`);
  }
});

test('each world has 4-5 distinct topics with unique ids and non-empty Kazakh titles', () => {
  for (const id of WORLD_ORDER) {
    const cfg = WORLD_CONFIGS[id];
    assert.ok(cfg.topics.length >= 4 && cfg.topics.length <= 5, `${id} should have 4-5 topics`);
    const ids = new Set<string>();
    const titles = new Set<string>();
    for (const topic of cfg.topics) {
      assert.ok(!ids.has(topic.id), `duplicate topic id ${topic.id} in ${id}`);
      assert.ok(!titles.has(topic.title), `duplicate topic title ${topic.title} in ${id}`);
      assert.ok(topic.title.trim().length > 0);
      assert.ok(topic.hint.trim().length > 0);
      ids.add(topic.id);
      titles.add(topic.title);
    }
  }
});

test('floating topics stay inside safe viewport bounds and avoid central island overlap', () => {
  for (const id of WORLD_ORDER) {
    const points = WORLD_CONFIGS[id].topics.map((t) => ({
      id: t.id,
      p: computeTopicPosition(t),
    }));

    for (const { id: tid, p } of points) {
      assert.ok(p.xPct >= 14 && p.xPct <= 86, `${id}/${tid} xPct out of bounds: ${p.xPct}`);
      assert.ok(p.yPct >= 20 && p.yPct <= 85, `${id}/${tid} yPct out of bounds: ${p.yPct}`);
      assert.ok(p.scale >= 0.85 && p.scale <= 1.2, `${id}/${tid} scale out of bounds: ${p.scale}`);
      const distFromCenter = Math.hypot(p.xPct - 50, p.yPct - 51);
      assert.ok(distFromCenter >= 24, `${id}/${tid} too close to center island: ${distFromCenter.toFixed(1)}`);
    }

    // Check pairwise spacing so crystals never sit directly on top of each other
    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        const d = Math.hypot(points[i].p.xPct - points[j].p.xPct, points[i].p.yPct - points[j].p.yPct);
        assert.ok(d >= 16, `${id} topics ${points[i].id} & ${points[j].id} too close: ${d.toFixed(1)}`);
      }
    }
  }
});

test('visited topic tracking is immutable and accurate', () => {
  const initial: Record<string, string[]> = {};
  const v1 = markTopicVisited(initial, 'scratch-intro', 'research-goal');
  assert.deepEqual(initial, {});
  assert.deepEqual(v1['scratch-intro'], ['research-goal']);

  const v2 = markTopicVisited(v1, 'scratch-intro', 'research-goal');
  assert.equal(v2, v1); // idempotent reference equality

  const v3 = markTopicVisited(v2, 'scratch-intro', 'scratch-history');
  assert.deepEqual(getWorldTopicProgress(v3, 'scratch-intro'), { done: 2, total: 5 });
  assert.deepEqual(getWorldTopicProgress(v3, 'qamal-project'), { done: 0, total: 4 });
});

test('adjacent topic cycling wraps cleanly in both directions', () => {
  const first = WORLD_CONFIGS['block-programming'].topics[0].id;
  const second = WORLD_CONFIGS['block-programming'].topics[1].id;
  const last = WORLD_CONFIGS['block-programming'].topics[3].id;

  assert.equal(getAdjacentTopicId('block-programming', first, 1), second);
  assert.equal(getAdjacentTopicId('block-programming', first, -1), last);
  assert.equal(getAdjacentTopicId('block-programming', last, 1), first);
  assert.equal(getAdjacentTopicId('block-programming', 'nonexistent', 1), null);
});

test('bibliography contains all 9 official sources from PDF page 13', () => {
  assert.equal(BIBLIOGRAPHY.length, 9);
  assert.equal(BIBLIOGRAPHY[6].url, 'https://scratch.mit.edu');
  assert.equal(BIBLIOGRAPHY[8].url, 'https://adilet.zan.kz/kaz/docs/V2200029031');
});

test('Scratch project links are configured only for qamal-project and cyber-quest', () => {
  assert.equal(KAMAL_SCRATCH_URL, 'https://scratch.mit.edu/projects/1382481579');
  assert.equal(CYBER_QUEST_SCRATCH_URL, 'https://scratch.mit.edu/projects/1445099963');
  assert.equal(WORLD_SCRATCH_LINKS['qamal-project']?.url, KAMAL_SCRATCH_URL);
  assert.equal(WORLD_SCRATCH_LINKS['qamal-project']?.buttonLabel, 'Ойынды Scratch-та ашу');
  assert.equal(WORLD_SCRATCH_LINKS['cyber-quest']?.url, CYBER_QUEST_SCRATCH_URL);
  assert.equal(WORLD_SCRATCH_LINKS['cyber-quest']?.buttonLabel, 'Ойынды Scratch-та ашу');
  assert.equal(WORLD_SCRATCH_LINKS['scratch-intro'], undefined);
  assert.equal(WORLD_SCRATCH_LINKS['conclusion'], undefined);
});
