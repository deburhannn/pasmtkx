import { useCallback, useEffect, useRef, useState } from 'react';
import { EXAM_QUESTIONS } from './data/questions';
import { ExamScreen } from './components/ExamScreen';
import { HomeScreen } from './components/HomeScreen';
import { SubmittedScreen, SubmitStatus } from './components/SubmittedScreen';
import {
  OptionKey,
  SubmissionPayload,
  ViolationReason,
} from './types/exam';
import {
  buildSubmissionPayload,
  calculateScore,
  getViolationMessage,
  REQUIRED_PIN,
  submitToGoogleSheets,
} from './utils/examLogic';

type AppScreen = 'home' | 'exam' | 'submitted';

export default function App() {
  const [screen, setScreen] = useState<AppScreen>('home');
  const [studentName, setStudentName] = useState('');
  const [enteredPin, setEnteredPin] = useState(REQUIRED_PIN);
  const [examSessionKey, setExamSessionKey] = useState(0);
  const [violationMessage, setViolationMessage] = useState<string | null>(null);

  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>('submitting');
  const [submittedAt, setSubmittedAt] = useState('');
  const [submitError, setSubmitError] = useState<string | undefined>();
  const pendingPayloadRef = useRef<SubmissionPayload | null>(null);

  const [disableAntiCheat] = useState<boolean>(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('noanticheat') === '1';
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const autostart = params.get('autostart');
    if (autostart === '1' || autostart === 'exam') {
      setStudentName('Peserta Ujian');
      setEnteredPin(REQUIRED_PIN);
      setExamSessionKey((k) => k + 1);
      setScreen('exam');
    }
  }, []);

  const handleStartExam = useCallback((name: string, pin: string) => {
    setStudentName(name);
    setEnteredPin(pin);
    setViolationMessage(null);
    pendingPayloadRef.current = null;
    setExamSessionKey((k) => k + 1);
    setScreen('exam');

    const rootEl = document.documentElement;
    if (rootEl.requestFullscreen) {
      rootEl.requestFullscreen().catch(() => {
        // Ignore if blocked by iframe sandbox or browser policy
      });
    }
  }, []);

  const handleViolation = useCallback((reason: ViolationReason) => {
    if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {
        // Ignore fullscreen exit errors
      });
    }
    pendingPayloadRef.current = null;
    setViolationMessage(getViolationMessage(reason));
    setExamSessionKey((k) => k + 1);
    setScreen('home');
  }, []);

  const executeSubmission = useCallback(async (payload: SubmissionPayload) => {
    setSubmitStatus('submitting');
    setSubmitError(undefined);
    setSubmittedAt(payload.waktu);

    const result = await submitToGoogleSheets(payload);
    if (result.ok) {
      setSubmitStatus('submitted');
      pendingPayloadRef.current = null;
    } else {
      setSubmitStatus('error');
      setSubmitError(result.errorMessage);
    }
  }, []);

  const handleSubmitExam = useCallback(
    (answers: Record<string, OptionKey>) => {
      const computedScore = calculateScore(EXAM_QUESTIONS, answers);
      const payload = buildSubmissionPayload(
        studentName,
        computedScore,
        enteredPin
      );
      pendingPayloadRef.current = payload;
      setScreen('submitted');
      void executeSubmission(payload);
    },
    [studentName, enteredPin, executeSubmission]
  );

  const handleRetrySubmit = useCallback(() => {
    if (pendingPayloadRef.current) {
      void executeSubmission(pendingPayloadRef.current);
    }
  }, [executeSubmission]);

  const handleReturnHome = useCallback(() => {
    pendingPayloadRef.current = null;
    setStudentName('');
    setEnteredPin(REQUIRED_PIN);
    setViolationMessage(null);
    setSubmitError(undefined);
    setScreen('home');
  }, []);

  if (screen === 'exam') {
    return (
      <ExamScreen
        key={examSessionKey}
        studentName={studentName}
        questions={EXAM_QUESTIONS}
        disableAntiCheat={disableAntiCheat}
        onViolation={handleViolation}
        onSubmitExam={handleSubmitExam}
      />
    );
  }

  if (screen === 'submitted') {
    return (
      <SubmittedScreen
        studentName={studentName}
        status={submitStatus}
        submittedAt={submittedAt}
        errorMessage={submitError}
        onRetry={handleRetrySubmit}
        onReturnHome={handleReturnHome}
      />
    );
  }

  return (
    <HomeScreen
      initialName={studentName}
      violationMessage={violationMessage}
      onDismissViolation={() => setViolationMessage(null)}
      onStart={handleStartExam}
    />
  );
}
