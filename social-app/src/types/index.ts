// User Profile Types
export interface UserProfile {
  id: string;
  phoneNumber: string;
  name: string;
  pronouns: string;
  ageRange: AgeRange;
  genderIdentity: GenderIdentity[];
  interests: Interest[];
  hobbies: string[];
  dietaryPreferences: DietaryPreference[];
  safetyPreferences: SafetyPreferences;
  createdAt: string;
  completedOnboarding: boolean;
}

export enum AgeRange {
  EIGHTEEN_TO_TWENTYFOUR = '18-24',
  TWENTYFIVE_TO_THIRTYFOUR = '25-34',
  THIRTYFIVE_TO_FORTYFOUR = '35-44',
  FORTYFIVE_TO_FIFTYFOUR = '45-54',
  FIFTYFIVE_PLUS = '55+',
}

export enum GenderIdentity {
  TRANS_WOMAN = 'Trans Woman',
  TRANS_MAN = 'Trans Man',
  NON_BINARY = 'Non-Binary',
  GENDERQUEER = 'Genderqueer',
  GENDERFLUID = 'Genderfluid',
  AGENDER = 'Agender',
  TWO_SPIRIT = 'Two-Spirit',
  PREFER_NOT_TO_SAY = 'Prefer not to say',
  OTHER = 'Other',
}

export enum Interest {
  ARTS = 'Arts & Culture',
  ACTIVISM = 'Activism & Advocacy',
  SPORTS = 'Sports & Fitness',
  TECHNOLOGY = 'Technology',
  MUSIC = 'Music',
  FOOD = 'Food & Cooking',
  TRAVEL = 'Travel',
  READING = 'Reading & Writing',
  GAMING = 'Gaming',
  FASHION = 'Fashion & Beauty',
  NATURE = 'Nature & Outdoors',
  FILM = 'Film & Photography',
}

export enum DietaryPreference {
  VEGETARIAN = 'Vegetarian',
  VEGAN = 'Vegan',
  GLUTEN_FREE = 'Gluten-Free',
  HALAL = 'Halal',
  KOSHER = 'Kosher',
  NO_RESTRICTIONS = 'No Restrictions',
  OTHER = 'Other',
}

export interface SafetyPreferences {
  stealthMode: boolean; // Hide profile from public searches
  preferPrivateEvents: boolean;
  shareLocationWithAttendees: boolean;
  requireVerifiedVenues: boolean;
}

// Event Types
export interface Event {
  id: string;
  name: string;
  description: string;
  theme: string;
  date: string;
  time: string;
  venue: Venue;
  maxAttendees: number;
  currentAttendees: number;
  attendeeProfiles: AttendeePreview[];
  compatibilityScore?: number; // Calculated based on user profile
  tags: Interest[];
  isPrivate: boolean;
}

export interface Venue {
  id: string;
  name: string;
  address: string;
  city: string;
  state: string;
  safeSpaceVerified: boolean;
  accessibilityFeatures: string[];
  venueType: VenueType;
  safetyRating: number; // 1-5
}

export enum VenueType {
  RESTAURANT = 'Restaurant',
  CAFE = 'Cafe',
  BAR = 'Bar',
  COMMUNITY_CENTER = 'Community Center',
  PRIVATE_SPACE = 'Private Space',
}

export interface AttendeePreview {
  id: string;
  name: string; // Anonymized until event confirmed
  ageRange: AgeRange;
  sharedInterests: Interest[];
  isAnonymous: boolean;
}

// Authentication Types
export interface AuthState {
  isAuthenticated: boolean;
  user: UserProfile | null;
  sessionToken: string | null;
}

export interface OTPVerification {
  phoneNumber: string;
  otp: string;
}

// Navigation Types
export type RootStackParamList = {
  Auth: undefined;
  Main: undefined;
};

export type AuthStackParamList = {
  PhoneLogin: undefined;
  OTPVerification: { phoneNumber: string };
};

export type OnboardingStackParamList = {
  Questionnaire: undefined;
};

export type MainTabParamList = {
  Events: undefined;
  Profile: undefined;
  Settings: undefined;
};

export type EventsStackParamList = {
  EventsList: undefined;
  EventDetail: { eventId: string };
};

// Questionnaire Types
export interface QuestionnaireStep {
  id: number;
  title: string;
  question: string;
  type: 'text' | 'select' | 'multiselect' | 'toggle';
  options?: string[];
  required: boolean;
  field: keyof UserProfile;
}

export interface QuestionnaireData {
  name?: string;
  pronouns?: string;
  ageRange?: AgeRange;
  genderIdentity?: GenderIdentity[];
  interests?: Interest[];
  hobbies?: string[];
  dietaryPreferences?: DietaryPreference[];
  safetyPreferences?: Partial<SafetyPreferences>;
}
