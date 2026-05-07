// --- Enums ---

export enum TechnologyType {
    Frontend = 1,
    Backend = 2,
    FullStack = 3
}

export enum CandidateStatus {
    New = 1,
    HomeAssignmentSent = 2,
    WaitingForReview = 3
}

export enum AssignmentDifficulty {
    Easy = 1,
    Medium = 2,
    Hard = 3
}

export enum AssignmentStatus {
    NotSent = 1,
    Sent = 2,
    Submitted = 3
}

export enum RecommendationType {
    Reject = 1,
    Maybe = 2,
    Continue = 3,
    StrongContinue = 4
}

// --- Interfaces ---

export interface Candidate {
    id: number;
    fullName: string;
    email: string;
    phone: string;
    technology: TechnologyType;
    yearsOfExperience: number;
    initialNotes?: string;
    status: CandidateStatus;
    assignmentId: number;
}

export interface HomeAssignment {
    id: number;
    title: string;
    description: string;
    dueDate: Date;
    sentDate?: Date;
    submissionDate?: Date;
    difficulty: AssignmentDifficulty;
    status: AssignmentStatus;
    submissionUrl?: string;
    candidateNotes?: string;
    isLate: boolean;
    // ציונים
    codeScore: number;
    architectureScore: number;
    uiScore: number;
    requirementsScore: number;
    reviewerNotes?: string;
    recommendation?: RecommendationType;
    finalScore: number;
}