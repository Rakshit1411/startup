import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserProfile, QuestionnaireData } from '../types';

const USER_PROFILE_KEY = '@social_app_user_profile';

/**
 * ProfileService - Manages user profile data
 */
class ProfileService {
    /**
     * Get user profile from storage
     */
    async getProfile(): Promise<UserProfile | null> {
        try {
            const profileData = await AsyncStorage.getItem(USER_PROFILE_KEY);
            if (!profileData) return null;
            return JSON.parse(profileData);
        } catch (error) {
            console.error('Error getting profile:', error);
            return null;
        }
    }

    /**
     * Update user profile with questionnaire data
     */
    async updateProfile(data: Partial<UserProfile>): Promise<boolean> {
        try {
            const currentProfile = await this.getProfile();
            if (!currentProfile) {
                console.error('No profile found to update');
                return false;
            }

            const updatedProfile: UserProfile = {
                ...currentProfile,
                ...data,
            };

            await AsyncStorage.setItem(
                USER_PROFILE_KEY,
                JSON.stringify(updatedProfile),
            );
            console.log('[PROFILE] Profile updated successfully');
            return true;
        } catch (error) {
            console.error('Error updating profile:', error);
            return false;
        }
    }

    /**
     * Complete onboarding and mark profile as complete
     */
    async completeOnboarding(
        questionnaireData: QuestionnaireData,
    ): Promise<boolean> {
        try {
            const currentProfile = await this.getProfile();
            if (!currentProfile) {
                console.error('No profile found');
                return false;
            }

            const updatedProfile: UserProfile = {
                ...currentProfile,
                name: questionnaireData.name || currentProfile.name,
                pronouns: questionnaireData.pronouns || currentProfile.pronouns,
                ageRange: questionnaireData.ageRange || currentProfile.ageRange,
                genderIdentity:
                    questionnaireData.genderIdentity || currentProfile.genderIdentity,
                interests: questionnaireData.interests || currentProfile.interests,
                hobbies: questionnaireData.hobbies || currentProfile.hobbies,
                dietaryPreferences:
                    questionnaireData.dietaryPreferences ||
                    currentProfile.dietaryPreferences,
                safetyPreferences: {
                    ...currentProfile.safetyPreferences,
                    ...questionnaireData.safetyPreferences,
                },
                completedOnboarding: true,
            };

            await AsyncStorage.setItem(
                USER_PROFILE_KEY,
                JSON.stringify(updatedProfile),
            );
            console.log('[PROFILE] Onboarding completed');
            return true;
        } catch (error) {
            console.error('Error completing onboarding:', error);
            return false;
        }
    }

    /**
     * Check if profile is complete
     */
    async isProfileComplete(): Promise<boolean> {
        try {
            const profile = await this.getProfile();
            return profile?.completedOnboarding || false;
        } catch (error) {
            return false;
        }
    }

    /**
     * Clear profile data (for logout)
     */
    async clearProfile(): Promise<void> {
        try {
            await AsyncStorage.removeItem(USER_PROFILE_KEY);
            console.log('[PROFILE] Profile cleared');
        } catch (error) {
            console.error('Error clearing profile:', error);
        }
    }
}

export default new ProfileService();
