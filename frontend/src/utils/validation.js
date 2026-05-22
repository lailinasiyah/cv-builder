export function validateCv(cv) {
  const errors = {};

  ['fullName', 'furigana', 'birthDate', 'gender', 'nationality', 'address'].forEach((field) => {
    if (!cv.biodata?.[field]?.trim()) {
      errors[`biodata.${field}`] = 'Required';
    }
  });

  if (!cv.education?.[0]?.school?.trim()) errors.education = 'At least one education row is required';
  if (!cv.workExperience?.[0]?.company?.trim()) errors.workExperience = 'At least one work experience is required';
  if (!cv.familyStructure?.[0]?.name?.trim()) errors.familyStructure = 'At least one family member is required';
  if (!cv.other?.purpose?.trim()) errors['other.purpose'] = 'Required';
  if (!cv.selfPromotion?.trim()) errors.selfPromotion = 'Required';

  return errors;
}
