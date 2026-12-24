export const isLocalPreview = process.env.NODE_ENV === 'development' && process.env.BLOOM_LOCAL_PREVIEW === '1';
export const privacyApproved = process.env.NEXT_PUBLIC_ANALYTICS_PRIVACY_APPROVED === 'true';
