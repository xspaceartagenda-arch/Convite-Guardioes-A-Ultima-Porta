import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ATABAQUE_STEPS_PER_CYCLE,
  UMBANDA_SUBTLE_PATTERN,
  getEventsForStep,
  getStepDurationSeconds,
} from './atabaquePattern';

test('getStepDurationSeconds clamps BPM and computes 12/8 subdivision duration', () => {
  const duration = getStepDurationSeconds(78);
  assert.ok(duration > 0.24 && duration < 0.27);
  assert.equal(getStepDurationSeconds(10), getStepDurationSeconds(40));
  assert.equal(getStepDurationSeconds(300), getStepDurationSeconds(140));
});

test('getEventsForStep wraps cycle indices and anchors downbeat with Rum bass drum', () => {
  const downbeat = getEventsForStep(0);
  assert.ok(downbeat.some((ev) => ev.voice === 'rum'));

  const wrapped = getEventsForStep(ATABAQUE_STEPS_PER_CYCLE);
  assert.deepEqual(wrapped, downbeat);

  const restStep = getEventsForStep(1);
  assert.equal(restStep.length, 0);
});

test('all pattern events stay within subtle velocity and valid step bounds', () => {
  for (const step of UMBANDA_SUBTLE_PATTERN) {
    assert.ok(step.stepIndex >= 0 && step.stepIndex < ATABAQUE_STEPS_PER_CYCLE);
    assert.ok(step.velocity > 0 && step.velocity <= 0.8);
    assert.ok(step.pitchHz > 50);
    assert.ok(step.decaySec > 0.02);
  }
});
