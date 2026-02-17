/* ============================================
   R4Y-OPS — Strict TypeScript Type Definitions
   ============================================ */

// ─── Core SOP Types ─────────────────────────

export interface SOP {
    id: string;
    slug: string;
    title: string;
    description: string;
    category: SOPCategory;
    tags: string[];
    steps: SOPStep[];
    metadata: SOPMetadata;
    createdAt: string;
    updatedAt: string;
    createdBy: User;
    version: number;
    isPublished: boolean;
    language: 'nl' | 'fr' | 'en';
    estimatedDuration: number; // minutes
    difficulty: 'beginner' | 'intermediate' | 'advanced';
    chapters?: SOPChapter[];
    roles?: string[]; // Department/Role associations
}

export interface SOPChapter {
    id: string;
    title: string;
    description?: string;
    steps: SOPStep[];
}

export interface SOPStep {
    id: string;
    order: number;
    title: string;
    description: string;
    media: StepMedia[];
    checklist?: string[];
    warning?: string;
    tip?: string;
    duration?: number; // estimated minutes
    requiresPhoto: boolean;
    requiresSignature: boolean;
    assignedRole?: string;
}

export interface StepMedia {
    id: string;
    type: 'image' | 'video';
    url: string;
    thumbnail?: string;
    caption?: string;
}

export interface SOPMetadata {
    equipment: string[];
    location: string;
    frequency: 'daily' | 'weekly' | 'monthly' | 'once' | 'as-needed';
    timeOfDay?: 'opening' | 'closing' | 'prep' | 'service' | 'any';
    certifications?: string[];
}

export interface SOPCategory {
    id: string;
    name: string;
    slug: string;
    icon: string; // Lucide icon name
    color: string;
    description: string;
}

// ─── Execution Types ────────────────────────

export interface Execution {
    id: string;
    sopId: string;
    sop: SOP;
    startedAt: string;
    completedAt?: string;
    status: 'in-progress' | 'completed' | 'paused' | 'abandoned';
    currentStepIndex: number;
    completedSteps: CompletedStep[];
    assignedTo?: User;
    notes?: string;
}

export interface CompletedStep {
    stepId: string;
    completedAt: string;
    photos?: string[];
    signature?: string;
    notes?: string;
    verifiedBy?: User;
}

// ─── AI Types ───────────────────────────────

export interface AIGenerationRequest {
    prompt: string;
    category?: string;
    difficulty?: string;
    includePhotos: boolean;
    language: string;
}

export interface AIGenerationResult {
    title: string;
    description: string;
    steps: Omit<SOPStep, 'id' | 'media'>[];
    suggestedTags: string[];
    suggestedEquipment: string[];
}

// ─── User Types ─────────────────────────────

export interface User {
    id: string;
    name: string;
    email: string;
    avatar?: string;
    role: 'owner' | 'manager' | 'staff';
    permissions: Permission[];
}

export interface Permission {
    resource: string;
    action: 'create' | 'read' | 'update' | 'delete' | 'execute';
}

// ─── UI State Types ─────────────────────────

export type ModalType =
    | 'search'
    | 'execute'
    | 'ai-generate'
    | 'team'
    | 'settings'
    | 'media-upload';

export interface Toast {
    id: string;
    type: 'success' | 'error' | 'warning' | 'info';
    title: string;
    message?: string;
    duration?: number;
}

export interface TabRoute {
    key: string;
    label: string;
    icon: string;
    href: string;
}
