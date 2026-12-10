export type Difficulty = 'Mudah' | 'Sedang' | 'Sulit';

export type ChapterId =
  | 'spltv'
  | 'eksponen_akar_log'
  | 'barisan_deret'
  | 'trigonometri'
  | 'fungsi_kuadrat';

export type OptionKey = 'A' | 'B' | 'C' | 'D' | 'E';

export type DiagramSpec =
  | {
      kind: 'right-triangle';
      vertexLabels: [string, string, string]; // [top, rightAngle, right]
      sideVertical: string;
      sideHorizontal: string;
      sideHypotenuse: string;
      angleLabel?: string;
    }
  | {
      kind: 'building-elevation';
      distanceLabel: string;
      angleLabel: string;
      heightLabel: string;
      eyeHeightLabel?: string;
      structureName: string;
      structureKind: 'building' | 'tower' | 'flagpole';
    };

export interface QuestionOption {
  key: OptionKey;
  text: string;
}

export interface Question {
  id: string;
  chapterId: ChapterId;
  chapterTitle: string;
  subtopic: string;
  difficulty: Difficulty;
  prompt: string;
  equations?: string[];
  diagram?: DiagramSpec;
  options: QuestionOption[];
  correctKey: OptionKey;
}

export interface SubmissionPayload {
  pin: string;
  nama: string;
  nilai: number;
  waktu: string;
  waktu_pengumpulan: string;
}

export interface SubmissionResult {
  ok: boolean;
  serverResponse?: string;
  errorMessage?: string;
  submittedAt: string;
}

export type ViolationReason =
  | 'tab-switch'
  | 'window-blur'
  | 'window-resize'
  | 'fullscreen-exit';
