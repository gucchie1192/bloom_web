import { isLocalPreview } from './publication';

// 2026-12-24: 管理者承認済み。対象は /courses/ielts のB2/C1構成のみ。
// falseを明示すれば従来版へ戻せる。他ページの承認状態には影響しない。
export const ieltsAcademicEnabled = isLocalPreview || process.env.IELTS_ACADEMIC_CONTENT_APPROVED !== 'false';
