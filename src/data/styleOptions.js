// Size & beauty choices for each gender (the same lists as the backend StyleOptions).
const SIZES_XS_XXL = ['XS', 'S', 'M', 'L', 'XL', 'XXL']
const HAIR_TYPES = ['STRAIGHT', 'WAVY', 'CURLY', 'COILY']
const HAIR_LENGTHS = ['SHORT', 'MEDIUM', 'LONG']
const SKIN_TYPES = ['NORMAL', 'OILY', 'DRY', 'COMBINATION', 'SENSITIVE']
const SKIN_TONES = ['FAIR', 'LIGHT', 'MEDIUM', 'TAN', 'DEEP']
const SKIN_CONCERNS = ['ACNE', 'PIGMENTATION', 'DARK_CIRCLES', 'DULLNESS', 'FINE_LINES', 'SENSITIVITY']

const MALE = {
  topSizes: ['S', 'M', 'L', 'XL', 'XXL'], dressSizes: [], bottomWaist: { min: 28, max: 44 }, shoeSizeUk: { min: 5, max: 13 },
  measurements: ['chestCm', 'waistCm'], fitPreferences: ['SLIM', 'REGULAR', 'RELAXED'],
  hairTypes: HAIR_TYPES, hairLengths: HAIR_LENGTHS,
  hairConcerns: ['HAIR_FALL', 'THINNING', 'DANDRUFF', 'PREMATURE_GREYING', 'DRYNESS', 'OILY_SCALP'],
  beardStyles: ['NONE', 'STUBBLE', 'SHORT', 'FULL'], beardConcerns: ['PATCHY', 'ITCHY', 'DRY', 'GREYING'],
  skinTypes: SKIN_TYPES, skinTones: SKIN_TONES, skinConcerns: SKIN_CONCERNS,
}
const FEMALE = {
  topSizes: SIZES_XS_XXL, dressSizes: SIZES_XS_XXL, bottomWaist: { min: 24, max: 40 }, shoeSizeUk: { min: 3, max: 9 },
  measurements: ['bustCm', 'waistCm', 'hipCm'], fitPreferences: ['FITTED', 'REGULAR', 'LOOSE'],
  hairTypes: HAIR_TYPES, hairLengths: HAIR_LENGTHS,
  hairConcerns: ['HAIR_FALL', 'DANDRUFF', 'FRIZZ', 'SPLIT_ENDS', 'COLOUR_TREATED', 'DRYNESS', 'OILY_SCALP'],
  beardStyles: [], beardConcerns: [],
  skinTypes: SKIN_TYPES, skinTones: SKIN_TONES, skinConcerns: SKIN_CONCERNS,
}
const NEUTRAL = {
  topSizes: SIZES_XS_XXL, dressSizes: [], bottomWaist: { min: 24, max: 44 }, shoeSizeUk: { min: 3, max: 13 },
  measurements: ['chestCm', 'waistCm'], fitPreferences: ['SLIM', 'FITTED', 'REGULAR', 'RELAXED', 'LOOSE'],
  hairTypes: HAIR_TYPES, hairLengths: HAIR_LENGTHS,
  hairConcerns: ['HAIR_FALL', 'THINNING', 'DANDRUFF', 'FRIZZ', 'SPLIT_ENDS', 'PREMATURE_GREYING', 'COLOUR_TREATED', 'DRYNESS', 'OILY_SCALP'],
  beardStyles: [], beardConcerns: [],
  skinTypes: SKIN_TYPES, skinTones: SKIN_TONES, skinConcerns: SKIN_CONCERNS,
}

export const STYLE_OPTIONS = { MALE, FEMALE, OTHER: NEUTRAL, PREFER_NOT_TO_SAY: NEUTRAL }
