import { z } from 'zod';

// ==========================================
// Auth Contracts
// ==========================================
export const LoginSchema = z.object({
  loginId: z.string().min(1, 'Login ID or Registration No is required'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});
export type LoginInput = z.infer<typeof LoginSchema>;

// ==========================================
// 10-15s Learning Feedback Contracts
// ==========================================
export const FeedbackSubmitSchema = z.object({
  sessionId: z.string().uuid(),
  topicId: z.string().uuid(),
  rating: z.number().int().min(1).max(5), // 1 to 5
  needsHelp: z.boolean().default(false),
  message: z.string().max(500).optional(),
});
export type FeedbackSubmitInput = z.infer<typeof FeedbackSubmitSchema>;

export const RatingScoreMap: Record<number, number> = {
  1: 20,
  2: 40,
  3: 60,
  4: 80,
  5: 100,
};

// ==========================================
// Dynamic QR Attendance Contracts
// ==========================================
export const QrChallengeGenerateSchema = z.object({
  sessionId: z.string().uuid(),
  validitySeconds: z.number().int().min(15).max(300).default(60),
});
export type QrChallengeGenerateInput = z.infer<typeof QrChallengeGenerateSchema>;

export const QrVerifySchema = z.object({
  sessionId: z.string().uuid(),
  tokenHash: z.string().min(10),
});
export type QrVerifyInput = z.infer<typeof QrVerifySchema>;

// ==========================================
// Help Request Triage Contracts
// ==========================================
export const HelpRequestUpdateSchema = z.object({
  status: z.enum(['PENDING', 'IN_PROGRESS', 'RESOLVED']),
  resolutionNote: z.string().max(1000).optional(),
});
export type HelpRequestUpdateInput = z.infer<typeof HelpRequestUpdateSchema>;

// ==========================================
// Manual Attendance Correction
// ==========================================
export const AttendanceCorrectionSchema = z.object({
  sessionId: z.string().uuid(),
  studentId: z.string().uuid(),
  status: z.enum(['PRESENT', 'LATE', 'ABSENT', 'APPROVED_LEAVE']),
  reason: z.string().min(5, 'Mandatory reason required for attendance correction'),
});
export type AttendanceCorrectionInput = z.infer<typeof AttendanceCorrectionSchema>;
