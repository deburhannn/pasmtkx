import test from 'node:test';
import assert from 'node:assert/strict';
import { EXAM_QUESTIONS } from '../data/questions';
import {
  buildSubmissionPayload,
  calculateScore,
  formatCountdown,
  formatSubmissionTime,
  GOOGLE_SHEETS_ENDPOINT,
  isSignificantResize,
  REQUIRED_PIN,
  submitToGoogleSheets,
  validateStartCredentials,
} from './examLogic';
import { ChapterId, OptionKey } from '../types/exam';

test('exam bank has exactly 30 questions, 6 per chapter, with 3 Mudah / 2 Sedang / 1 Sulit each', () => {
  assert.equal(EXAM_QUESTIONS.length, 30);

  const chapters: ChapterId[] = [
    'spltv',
    'eksponen_akar_log',
    'barisan_deret',
    'trigonometri',
    'fungsi_kuadrat',
  ];

  for (const chapter of chapters) {
    const items = EXAM_QUESTIONS.filter((q) => q.chapterId === chapter);
    assert.equal(items.length, 6, `Chapter ${chapter} must have 6 questions`);
    assert.equal(
      items.filter((q) => q.difficulty === 'Mudah').length,
      3,
      `Chapter ${chapter} must have 3 Mudah questions`
    );
    assert.equal(
      items.filter((q) => q.difficulty === 'Sedang').length,
      2,
      `Chapter ${chapter} must have 2 Sedang questions`
    );
    assert.equal(
      items.filter((q) => q.difficulty === 'Sulit').length,
      1,
      `Chapter ${chapter} must have 1 Sulit question`
    );
  }
});

test('chapter 2 has exactly 2 Eksponen, 2 Bentuk Akar (including sqrt 500), and 2 Logaritma', () => {
  const bab2 = EXAM_QUESTIONS.filter((q) => q.chapterId === 'eksponen_akar_log');
  assert.equal(bab2.filter((q) => q.subtopic === 'Eksponen').length, 2);
  assert.equal(bab2.filter((q) => q.subtopic === 'Bentuk Akar').length, 2);
  assert.equal(bab2.filter((q) => q.subtopic === 'Logaritma').length, 2);
  assert.ok(
    bab2.some((q) => q.prompt.includes('\\sqrt{500}')),
    'Should include sqrt(500) question'
  );
});

test('every question has 5 unique options A-E and a valid correctKey', () => {
  const ids = new Set<string>();
  for (const q of EXAM_QUESTIONS) {
    assert.ok(!ids.has(q.id), `Duplicate id ${q.id}`);
    ids.add(q.id);
    assert.equal(q.options.length, 5);
    const keys = q.options.map((o) => o.key);
    assert.deepEqual(keys, ['A', 'B', 'C', 'D', 'E']);
    assert.ok(keys.includes(q.correctKey), `Invalid correctKey on ${q.id}`);
  }
});

test('PIN and name validation strictly requires non-empty name and PIN 1234', () => {
  assert.equal(REQUIRED_PIN, '1234');

  const emptyBoth = validateStartCredentials('', '');
  assert.equal(emptyBoth.valid, false);
  assert.ok(emptyBoth.nameError);
  assert.ok(emptyBoth.pinError);

  const wrongPin = validateStartCredentials('Ayu Lestari', '4321');
  assert.equal(wrongPin.valid, false);
  assert.equal(wrongPin.nameError, undefined);
  assert.ok(wrongPin.pinError);

  const shortName = validateStartCredentials('A', '1234');
  assert.equal(shortName.valid, false);
  assert.ok(shortName.nameError);

  const ok = validateStartCredentials('  Budi Santoso  ', '1234');
  assert.equal(ok.valid, true);
  assert.equal(ok.nameError, undefined);
  assert.equal(ok.pinError, undefined);
});

test('score calculation computes exact 0-100 score', () => {
  const allCorrect: Record<string, OptionKey> = {};
  for (const q of EXAM_QUESTIONS) {
    allCorrect[q.id] = q.correctKey;
  }
  assert.equal(calculateScore(EXAM_QUESTIONS, allCorrect), 100);

  const halfCorrect: Record<string, OptionKey> = {};
  for (let i = 0; i < 15; i += 1) {
    halfCorrect[EXAM_QUESTIONS[i].id] = EXAM_QUESTIONS[i].correctKey;
  }
  assert.equal(calculateScore(EXAM_QUESTIONS, halfCorrect), 50);
  assert.equal(calculateScore(EXAM_QUESTIONS, {}), 0);
});

test('timestamp and countdown formatting', () => {
  const d = new Date(2026, 11, 9, 8, 5, 3);
  assert.equal(formatSubmissionTime(d), '09/12/2026 08:05:03');
  assert.equal(formatCountdown(90 * 60), '90:00');
  assert.equal(formatCountdown(65), '01:05');
  assert.equal(formatCountdown(-5), '00:00');
});

test('anti-cheat resize detector ignores minor jitter but catches maximize/split-screen', () => {
  assert.equal(
    isSignificantResize({ width: 1440, height: 900 }, { width: 1440, height: 860 }),
    false
  );
  assert.equal(
    isSignificantResize({ width: 1440, height: 900 }, { width: 1000, height: 900 }),
    true
  );
  assert.equal(
    isSignificantResize({ width: 1440, height: 900 }, { width: 1440, height: 700 }),
    true
  );
});

test('submitToGoogleSheets sends pin, nama, nilai, waktu and succeeds on OK response', async () => {
  let capturedUrl = '';
  let capturedInit: RequestInit | undefined;

  const mockFetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    capturedUrl = String(input);
    capturedInit = init;
    return new Response('OK', { status: 200 });
  }) as typeof fetch;

  const payload = buildSubmissionPayload(
    'Siti Rahma',
    80,
    '1234',
    new Date(2026, 11, 9, 10, 30, 0)
  );
  const result = await submitToGoogleSheets(payload, GOOGLE_SHEETS_ENDPOINT, mockFetch);

  assert.equal(result.ok, true);
  assert.equal(result.serverResponse, 'OK');
  assert.ok(capturedUrl.startsWith(GOOGLE_SHEETS_ENDPOINT));
  const parsedUrl = new URL(capturedUrl);
  assert.equal(parsedUrl.searchParams.get('pin'), '1234');
  assert.equal(parsedUrl.searchParams.get('nama'), 'Siti Rahma');
  assert.equal(parsedUrl.searchParams.get('nilai'), '80');
  assert.equal(parsedUrl.searchParams.get('waktu'), '09/12/2026 10:30:00');

  assert.equal(capturedInit?.method, 'POST');
  assert.equal(capturedInit?.redirect, 'follow');
  const parsedBody = JSON.parse(String(capturedInit?.body));
  assert.equal(parsedBody.pin, '1234');
  assert.equal(parsedBody.nama, 'Siti Rahma');
  assert.equal(parsedBody.nilai, 80);
  assert.equal(parsedBody.waktu, '09/12/2026 10:30:00');
});

test('submitToGoogleSheets fails cleanly when Apps Script returns PIN_SALAH', async () => {
  const pinRejectedFetch = (async () => {
    return new Response('PIN_SALAH', { status: 200 });
  }) as typeof fetch;

  const payload = buildSubmissionPayload('Siti Rahma', 80, '9999');
  const result = await submitToGoogleSheets(
    payload,
    GOOGLE_SHEETS_ENDPOINT,
    pinRejectedFetch
  );
  assert.equal(result.ok, false);
  assert.equal(result.serverResponse, 'PIN_SALAH');
  assert.ok(result.errorMessage?.includes('PIN'));
});

test('submitToGoogleSheets returns error state when network throws', async () => {
  const failingFetch = (async () => {
    throw new TypeError('Failed to fetch');
  }) as typeof fetch;

  const payload = buildSubmissionPayload('Siti Rahma', 80, '1234');
  const result = await submitToGoogleSheets(payload, GOOGLE_SHEETS_ENDPOINT, failingFetch);
  assert.equal(result.ok, false);
  assert.ok(result.errorMessage);
});
