import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthState, UserProfile, OTPVerification } from '../types';

const AUTH_TOKEN_KEY = '@social_app_auth_token';
const USER_PROFILE_KEY = '@social_app_user_profile';

/**
 * AuthService - Handles authentication logic
 * Currently implements dummy authentication
 * Ready for Firebase Phone Auth integration
 */
class AuthService {
    /**
     * Send OTP to phone number (Dummy implementation)
     * In production: Integrate with Firebase Phone Auth
     */
    async sendOTP(phoneNumber: string): Promise<{ success: boolean; error?: string }> {
        try {
            // Validate phone number format
            const phoneRegex = /^\+?[1-9]\d{9,14}$/;
            if (!phoneRegex.test(phoneNumber.replace(/[\s-]/g, ''))) {
                return { success: false, error: 'Invalid phone number format' };
            }

            // Simulate API delay
            await new Promise(resolve => setTimeout(resolve, 1000));

            // Dummy: Always return success
            console.log(`[DUMMY] OTP sent to ${phoneNumber}: 123456`);
            return { success: true };
        } catch (error) {
            return { success: false, error: 'Failed to send OTP' };
        }
    }

    /**
     * Verify OTP (Dummy implementation)
     * In production: Verify with Firebase
     */
    async verifyOTP(
        verification: OTPVerification,
    ): Promise<{ success: boolean; token?: string; error?: string }> {
        try {
            // Validate OTP format (6 digits)
            if (!/^\d{6}$/.test(verification.otp)) {
                return { success: false, error: 'OTP must be 6 digits' };
            }

            // Simulate API delay
            await new Promise(resolve => setTimeout(resolve, 1500));

            // Dummy: Accept any 6-digit OTP
            const token = `dummy_token_${Date.now()}`;
            await AsyncStorage.setItem(AUTH_TOKEN_KEY, token);

            console.log(`[DUMMY] OTP verified for ${verification.phoneNumber}`);
            return { success: true, token };
        } catch (error) {
            return { success: false, error: 'Failed to verify OTP' };
        }
    }

    /**
     * Create initial user profile after authentication
     */
    async createUserProfile(phoneNumber: string): Promise<UserProfile> {
        const profile: UserProfile = {
            id: `user_${Date.now()}`,
            phoneNumber,
            name: '',
            pronouns: '',
            ageRange: '' as any,
            genderIdentity: [],
            interests: [],
            hobbies: [],
            dietaryPreferences: [],
            safetyPreferences: {
                stealthMode: false,
                preferPrivateEvents: false,
                shareLocationWithAttendees: true,
                requireVerifiedVenues: true,
            },
            createdAt: new Date().toISOString(),
            completedOnboarding: false,
        };

        await AsyncStorage.setItem(USER_PROFILE_KEY, JSON.stringify(profile));
        return profile;
    }

    /**
     * Get current authentication state
     */
    async getAuthState(): Promise<AuthState> {
        try {
            const token = await AsyncStorage.getItem(AUTH_TOKEN_KEY);
            const profileData = await AsyncStorage.getItem(USER_PROFILE_KEY);

            if (!token) {
                return { isAuthenticated: false, user: null, sessionToken: null };
            }

            const user = profileData ? JSON.parse(profileData) : null;

            return {
                isAuthenticated: true,
                user,
                sessionToken: token,
            };
        } catch (error) {
            console.error('Error getting auth state:', error);
            return { isAuthenticated: false, user: null, sessionToken: null };
        }
    }

    /**
     * Logout user
     */
    async logout(): Promise<void> {
        try {
            await AsyncStorage.multiRemove([AUTH_TOKEN_KEY, USER_PROFILE_KEY]);
            console.log('[AUTH] User logged out');
        } catch (error) {
            console.error('Error logging out:', error);
        }
    }

    /**
     * Check if user has completed onboarding
     */
    async hasCompletedOnboarding(): Promise<boolean> {
        try {
            const profileData = await AsyncStorage.getItem(USER_PROFILE_KEY);
            if (!profileData) return false;

            const profile: UserProfile = JSON.parse(profileData);
            return profile.completedOnboarding;
        } catch (error) {
            return false;
        }
    }
}

export default new AuthService();
