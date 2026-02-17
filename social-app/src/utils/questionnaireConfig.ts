import {
    QuestionnaireStep,
    AgeRange,
    GenderIdentity,
    Interest,
    DietaryPreference,
} from '../types';

/**
 * Questionnaire configuration
 * Defines all steps in the onboarding flow
 */
export const questionnaireSteps: QuestionnaireStep[] = [
    {
        id: 1,
        title: 'Welcome!',
        question: 'What should we call you?',
        type: 'text',
        required: true,
        field: 'name',
    },
    {
        id: 2,
        title: 'Pronouns',
        question: 'What are your pronouns?',
        type: 'text',
        required: false,
        field: 'pronouns',
    },
    {
        id: 3,
        title: 'Age Range',
        question: 'Which age range are you in?',
        type: 'select',
        options: Object.values(AgeRange),
        required: true,
        field: 'ageRange',
    },
    {
        id: 4,
        title: 'Gender Identity',
        question: 'How do you identify? (Select all that apply)',
        type: 'multiselect',
        options: Object.values(GenderIdentity),
        required: true,
        field: 'genderIdentity',
    },
    {
        id: 5,
        title: 'Interests',
        question: 'What are you interested in? (Select all that apply)',
        type: 'multiselect',
        options: Object.values(Interest),
        required: true,
        field: 'interests',
    },
    {
        id: 6,
        title: 'Hobbies',
        question: 'Tell us about your hobbies',
        type: 'text',
        required: false,
        field: 'hobbies',
    },
    {
        id: 7,
        title: 'Dietary Preferences',
        question: 'Any dietary preferences we should know about?',
        type: 'multiselect',
        options: Object.values(DietaryPreference),
        required: false,
        field: 'dietaryPreferences',
    },
    {
        id: 8,
        title: 'Privacy Settings',
        question: 'Would you like to enable stealth mode?',
        type: 'toggle',
        required: false,
        field: 'safetyPreferences' as any,
    },
];

export const totalSteps = questionnaireSteps.length;
