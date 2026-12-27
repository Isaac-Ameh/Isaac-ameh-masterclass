export type DiagramType =
  | 'browser-server'
  | 'frontend-backend'
  | 'api-lifecycle'
  | 'database-relations'
  | 'auth-flow'
  | 'dev-lifecycle'
  | 'ai-workflow';

export type MockupType =
  | 'responsive-viewport'
  | 'devtools-network'
  | 'stitch-hierarchy'
  | 'env-audit'
  | 'github-timeline';

export type ToolLogoKey =
  | 'chatgpt'
  | 'claude'
  | 'gemini'
  | 'stitch'
  | 'aistudio'
  | 'supabase'
  | 'clerk'
  | 'github'
  | 'paystack'
  | 'resend'
  | 'mdn'
  | 'react';

export type DesignMoodKey = 'dark-luxury' | 'warm-editorial' | 'crisp-minimal' | 'bold-vibrant';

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

export interface PromptComparison {
  title: string;
  weakPrompt: string;
  weakOutcome: string;
  strongPrompt: string;
  strongOutcome: string;
  whyItWorks: string;
}

export interface TroubleshootingQA {
  id: string;
  question: string;
  context: string;
  errorSnippet?: string;
  votes: number;
  tags: string[];
  askerRole: string;
  acceptedAnswer: string;
  fixSteps: string[];
}

export interface OfficialDocResource {
  tool: string;
  logoKey: ToolLogoKey;
  title: string;
  description: string;
  url: string;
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

export interface WorkshopIterationPrompt {
  id: string;
  title: string;
  scenario: string;
  prompt: string;
}

export interface WorkshopDesignExperienceSpec {
  navbarItems: string[];
  dedicatedPages: string[];
  heroImageryDirection: string;
  scrollAnimations: string;
  footerStructure: string;
  customizationNote: string;
}

export interface WorkshopStage {
  stageNumber: 1 | 2 | 3 | 4 | 5 | 6;
  title: string;
  tool: string;
  goal: string;
  whyThisStageMatters: string;
  stepByStepInstructions: string[];
  designExperienceSpec?: WorkshopDesignExperienceSpec;
  promptTemplate: string;
  expectedAiOutput: string;
  stitchExportSteps?: string[];
  iterationPrompts?: WorkshopIterationPrompt[];
  actionChecklist: string[];
}

export interface GuidedBuildWorkshop {
  buildId: string;
  buildOrder: number;
  level: 'Beginner' | 'Intermediate' | 'Intermediate–Advanced' | 'Advanced' | 'Capstone Assignment';
  isStudentAssignment?: boolean;
  heroImageUrl: string;
  defaultBrandName: string;
  defaultLocation: string;
  defaultSignatureOffer: string;
  defaultDesignMood: DesignMoodKey;
  clientBrief: string;
  stages: WorkshopStage[];
  assignmentRubric?: string[];
}

export interface WorkshopSubmission {
  brandName: string;
  location: string;
  signatureOffer: string;
  designMood: DesignMoodKey;
  customTaste: string;
  liveUrl: string;
  notes: string;
  updatedAt: string;
}

export interface LessonContent {
  summary: string;
  philosophy?: PhilosophyBreakdown;
  keyConcepts: ConceptItem[];
  diagramType?: DiagramType;
  mockupType?: MockupType;
  uploadedDiagrams?: UploadedDiagram[];
  promptComparison?: PromptComparison;
  troubleshootingQA?: TroubleshootingQA[];
  officialDocs?: OfficialDocResource[];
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
  workshop?: GuidedBuildWorkshop;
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
  requiresAuth?: boolean;
  content?: LessonContent;
}

export interface VideoResource {
  id: string;
  moduleId: string;
  lessonId?: string;
  title: string;
  creator: string;
  youtubeUrl: string;
  videoId: string;
  whatYouWillLearn: string;
  verified?: boolean;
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
  lessonId?: string;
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

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export interface Coupon {
  id: string;
  code: string;
  description: string;
  discountType: 'fixed_price' | 'fixed_off' | 'percent_off';
  value: number;
  maxUses: number;
  usedCount: number;
  expiresAt?: string;
  active: boolean;
  createdAt: string;
}

export interface CouponValidationResult {
  valid: boolean;
  code: string;
  description: string;
  originalPriceNgn: number;
  finalPriceNgn: number;
  savingsNgn: number;
}

export interface CouponUsageLog {
  id: string;
  couponCode: string;
  userId: string;
  userName: string;
  userEmail: string;
  originalPriceNgn: number;
  finalPriceNgn: number;
  status: 'applied' | 'redeemed';
  createdAt: string;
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
  workshopProgress: Record<string, string[]>;
  workshopSubmissions: Record<string, WorkshopSubmission>;
  lastLessonId?: string;
  lastLoginAt?: string;
  loginCount?: number;
  createdAt: string;
}

export interface PaymentRecord {
  id: string;
  reference: string;
  userId: string;
  userName: string;
  userEmail: string;
  originalAmountNgn?: number;
  amountNgn: number;
  couponCode?: string;
  currency: 'NGN';
  status: 'verified' | 'manual_grant' | 'revoked';
  provider: 'paystack' | 'manual';
  note?: string;
  verifiedAt: string;
}

export interface CertificateRecord {
  id: string;
  certificateCode: string;
  userId: string;
  recipientName: string;
  courseTitle: string;
  instructorName: string;
  portfolioUrl: string;
  completedLessonsCount: number;
  totalLessonsCount: number;
  skillsLearned: string[];
  projectsCompleted: string[];
  issuedAt: string;
  revoked?: boolean;
  revokedReason?: string;
}

export interface CertificateEligibility {
  eligible: boolean;
  hasPremiumAccess: boolean;
  completedLessonsCount: number;
  totalLessonsCount: number;
  allLessonsCompleted: boolean;
  portfolioUrl: string;
  hasPortfolioUrl: boolean;
}

export interface PublicCourseData {
  courseTitle: string;
  courseSubtitle: string;
  instructorName: string;
  adminEmail: string;
  pricing: CoursePricing;
  modules: PublicModule[];
  projects: PracticalProject[];
  promptLibrary: PromptTemplate[];
  faqs: FaqItem[];
  paystackConfigured: boolean;
  supabaseConfigured: boolean;
  clerkConfigured: boolean;
  clerkPublishableKey?: string;
  adminClaimed: boolean;
}
