export type DiagramType =
  | 'browser-server'
  | 'frontend-backend'
  | 'api-lifecycle'
  | 'database-relations'
  | 'auth-flow'
  | 'dev-lifecycle'
  | 'ai-workflow';

export interface ConceptItem {
  term: string;
  definition: string;
  analogy?: string;
}

export interface WorkflowStep {
  step: number;
  title: string;
  description: string;
}

export interface PromptTemplate {
  id: string;
  title: string;
  tool: 'ChatGPT' | 'Claude' | 'Gemini' | 'Google Stitch' | 'Google AI Studio';
  useCase: string;
  prompt: string;
}

export interface KnowledgeCheck {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface PhilosophyBreakdown {
  whatItIs: string;
  whyItMatters: string;
  howItWorks: string;
  whereItIsUsed: string;
  howAiHelps: string;
  whatCanGoWrong: string;
  howToEvaluate: string;
  whenToUse: string;
}

export interface UploadedDiagram {
  id: string;
  url: string;
  caption: string;
}

export interface LessonContent {
  summary: string;
  philosophy?: PhilosophyBreakdown;
  keyConcepts: ConceptItem[];
  diagramType?: DiagramType;
  uploadedDiagrams?: UploadedDiagram[];
  workflowSteps?: WorkflowStep[];
  realWorldExample?: {
    title: string;
    scenario: string;
    outcome: string;
  };
  prompts?: PromptTemplate[];
  warnings?: string[];
  commonMistakes?: string[];
  practicalExercise?: {
    title: string;
    instructions: string[];
    expectedResult: string;
  };
  knowledgeChecks?: KnowledgeCheck[];
  takeaways: string[];
}

export interface Lesson {
  id: string;
  moduleId: string;
  order: number;
  title: string;
  description: string;
  durationMinutes: number;
  isFree: boolean;
  status: 'published' | 'outline';
  learningObjectives: string[];
  content: LessonContent;
}

export interface LessonPreview {
  id: string;
  moduleId: string;
  order: number;
  title: string;
  description: string;
  durationMinutes: number;
  isFree: boolean;
  status: 'published' | 'outline';
  learningObjectives: string[];
  locked: boolean;
  content?: LessonContent;
}

export interface VideoResource {
  id: string;
  moduleId: string;
  title: string;
  creator: string;
  youtubeUrl: string;
  videoId: string;
  whatYouWillLearn: string;
}

export interface Module {
  id: string;
  number: number;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  learningObjectives: string[];
  videos: VideoResource[];
  lessons: Lesson[];
}

export interface PublicModule {
  id: string;
  number: number;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  learningObjectives: string[];
  videos: VideoResource[];
  lessons: LessonPreview[];
}

export interface PracticalProject {
  id: string;
  order: number;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Capstone';
  title: string;
  subtitle: string;
  imageUrl?: string;
  brief: string;
  learningObjectives: string[];
  clientRequirements: string[];
  websitePlanning: string[];
  designDirection: string;
  aiPrompts: PromptTemplate[];
  stepByStepImplementation: string[];
  testingChecklist: string[];
  deployment: string[];
  finalDeliverables: string[];
}

export interface CoursePricing {
  currency: 'NGN';
  standardPriceNgn: number;
  introductoryPriceNgn: number;
  introductoryOfferLabel: string;
  introductoryOfferActive: boolean;
  paystackEnabled: boolean;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'admin';
  hasPremiumAccess: boolean;
  accessSource?: 'free' | 'paystack' | 'manual_grant';
  accessNote?: string;
  completedLessonIds: string[];
  projectChecklistProgress: Record<string, number[]>;
  lastLessonId?: string;
  createdAt: string;
}

export interface PaymentRecord {
  id: string;
  reference: string;
  userId: string;
  userName: string;
  userEmail: string;
  amountNgn: number;
  currency: 'NGN';
  status: 'verified' | 'manual_grant' | 'revoked';
  provider: 'paystack' | 'manual';
  note?: string;
  verifiedAt: string;
}

export interface PublicCourseData {
  courseTitle: string;
  courseSubtitle: string;
  pricing: CoursePricing;
  modules: PublicModule[];
  projects: PracticalProject[];
  promptLibrary: PromptTemplate[];
  paystackConfigured: boolean;
  adminClaimed: boolean;
}
