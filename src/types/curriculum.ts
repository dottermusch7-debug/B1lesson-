export type GrammaticalRole =
  | "SUBJ"
  | "VERB"
  | "REFL"
  | "PREP"
  | "OBJ"
  | "KONJ"
  | "END"
  | "NEG";

export interface SentenceToken {
  text: string;
  role: GrammaticalRole;
  note?: string;
}

export interface GrammarPattern {
  id: string;
  label: string;
  english: string;
  fullSentence: string;
  tokens: SentenceToken[];
}

export interface GrammarTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface GrammarTopic {
  id: string;
  title: string;
  summary: string;
  ruleFormula: string;
  patterns: GrammarPattern[];
  table: GrammarTable;
  tip: string;
}

export interface DialogueTurn {
  id: string;
  speaker: string;
  voiceName: "Kore" | "Puck" | "Charon" | "Fenrir" | "Zephyr";
  german: string;
  english: string;
}

export interface KeyPhrase {
  id: string;
  german: string;
  english: string;
  grammarNote: string;
}

export interface AudioSection {
  title: string;
  setting: string;
  turns: DialogueTurn[];
  keyPhrases: KeyPhrase[];
}

export interface FillBlankQuestion {
  id: string;
  promptBefore: string;
  promptAfter: string;
  englishHint: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  fullSentence: string;
}

export interface SentenceBuilderTask {
  id: string;
  instruction: string;
  englishMeaning: string;
  targetWords: string[];
  distractorWords?: string[];
  grammarHint: string;
}

export interface ListeningQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface ListeningDrill {
  title: string;
  speakerStyle: string;
  spokenText: string;
  transcriptEnglish: string;
  questions: ListeningQuestion[];
}

export interface ChapterUnit {
  id: string;
  kind: "chapter" | "haltestelle";
  numberLabel: string; // "10", "11", ... or "E", "F", "G"
  title: string;
  page: number;
  subtitle: string;
  cefrLevel: string;
  grammarTopics: GrammarTopic[];
  audioSection: AudioSection;
  fillBlanks: FillBlankQuestion[];
  sentenceBuilders: SentenceBuilderTask[];
  listeningDrill: ListeningDrill;
}

export interface UnitProgress {
  completedFillIds: string[];
  completedBuilderIds: string[];
  completedListeningIds: string[];
  audioListened: boolean;
}

export type ProgressMap = Record<string, UnitProgress>;
