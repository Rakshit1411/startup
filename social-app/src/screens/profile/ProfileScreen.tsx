import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
    Text,
    Button,
    Surface,
    Divider,
    ActivityIndicator,
    List,
    Avatar,
} from 'react-native-paper';
import ProfileService from '../../services/ProfileService';
import AuthService from '../../services/AuthService';
import { UserProfile } from '../../types';

const ProfileScreen: React.FC = () => {
    const [profile, setProfile] = useState<UserProfile | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadProfile();
    }, []);

    const loadProfile = async () => {
        try {
            const userProfile = await ProfileService.getProfile();
            setProfile(userProfile);
        } catch (error) {
            console.error('Error loading profile:', error);
            Alert.alert('Error', 'Failed to load profile');
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        Alert.alert(
            'Logout',
            'Are you sure you want to logout?',
            [
                {
                    text: 'Cancel',
                    style: 'cancel',
                },
                {
                    text: 'Logout',
                    style: 'destructive',
                    onPress: async () => {
                        await AuthService.logout();
                        // Navigation will be handled by App.tsx auth state listener
                    },
                },
            ],
        );
    };

    if (loading) {
        return (
            <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
                <View style={styles.loadingContainer}>
                    <ActivityIndicator size="large" />
                    <Text variant="bodyMedium" style={styles.loadingText}>
                        Loading profile...
                    </Text>
                </View>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
            <ScrollView style={styles.container}>
                {/* Header */}
                <Surface style={styles.header} elevation={2}>
                    <Avatar.Text
                        size={80}
                        label={profile?.name?.charAt(0).toUpperCase() || 'U'}
                        style={styles.avatar}
                    />
                    <Text variant="headlineMedium" style={styles.name}>
                        {profile?.name || 'User'}
                    </Text>
                    <Text variant="bodyMedium" style={styles.phone}>
                        {profile?.phoneNumber || 'No phone number'}
                    </Text>
                </Surface>

                {/* About Me Section */}
                <Surface style={styles.section} elevation={1}>
                    <Text variant="titleLarge" style={styles.sectionTitle}>
                        About Me
                    </Text>
                    <Divider style={styles.divider} />

                    <List.Item
                        title="Age Range"
                        description={profile?.ageRange || 'Not specified'}
                        left={props => <List.Icon {...props} icon="cake-variant" />}
                    />
                    <List.Item
                        title="Gender Identity"
                        description={profile?.genderIdentity || 'Not specified'}
                        left={props => <List.Icon {...props} icon="gender-transgender" />}
                    />
                    <List.Item
                        title="Location"
                        description={profile?.location || 'Not specified'}
                        left={props => <List.Icon {...props} icon="map-marker" />}
                    />
                </Surface>

                {/* Interests Section */}
                {profile?.interests && profile.interests.length > 0 && (
                    <Surface style={styles.section} elevation={1}>
                        <Text variant="titleLarge" style={styles.sectionTitle}>
                            Interests
                        </Text>
                        <Divider style={styles.divider} />
                        <View style={styles.interestsContainer}>
                            {profile.interests.map((interest, index) => (
                                <Surface key={index} style={styles.interestChip} elevation={0}>
                                    <Text variant="bodyMedium">{interest}</Text>
                                </Surface>
                            ))}
                        </View>
                    </Surface>
                )}

                {/* Hobbies Section */}
                {profile?.hobbies && profile.hobbies.length > 0 && (
                    <Surface style={styles.section} elevation={1}>
                        <Text variant="titleLarge" style={styles.sectionTitle}>
                            Hobbies
                        </Text>
                        <Divider style={styles.divider} />
                        <View style={styles.interestsContainer}>
                            {profile.hobbies.map((hobby, index) => (
                                <Surface key={index} style={styles.interestChip} elevation={0}>
                                    <Text variant="bodyMedium">{hobby}</Text>
                                </Surface>
                            ))}
                        </View>
                    </Surface>
                )}

                {/* Dietary Preferences */}
                {profile?.dietaryPreferences && profile.dietaryPreferences.length > 0 && (
                    <Surface style={styles.section} elevation={1}>
                        <Text variant="titleLarge" style={styles.sectionTitle}>
                            Dietary Preferences
                        </Text>
                        <Divider style={styles.divider} />
                        <View style={styles.interestsContainer}>
                            {profile.dietaryPreferences.map((pref, index) => (
                                <Surface key={index} style={styles.interestChip} elevation={0}>
                                    <Text variant="bodyMedium">{pref}</Text>
                                </Surface>
                            ))}
                        </View>
                    </Surface>
                )}

                {/* Logout Button */}
                <Button
                    mode="contained"
                    onPress={handleLogout}
                    style={styles.logoutButton}
                    buttonColor="#d32f2f"
                    icon="logout">
                    Logout
                </Button>

                {/* Privacy Notice */}
                <Surface style={styles.privacyNotice} elevation={0}>
                    <Text variant="bodySmall" style={styles.privacyText}>
                        🔒 Your data is encrypted and secure. You can update your
                        preferences anytime.
                    </Text>
                </Surface>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    container: {
        flex: 1,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    loadingText: {
        marginTop: 16,
        color: '#666',
    },
    header: {
        padding: 24,
        alignItems: 'center',
        backgroundColor: 'white',
        marginBottom: 16,
    },
    avatar: {
        backgroundColor: '#6200ee',
        marginBottom: 16,
    },
    name: {
        fontWeight: 'bold',
        marginBottom: 4,
    },
    phone: {
        color: '#666',
    },
    section: {
        padding: 16,
        backgroundColor: 'white',
        marginBottom: 16,
        marginHorizontal: 16,
        borderRadius: 12,
    },
    sectionTitle: {
        fontWeight: 'bold',
        marginBottom: 8,
    },
    divider: {
        marginBottom: 8,
    },
    interestsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
        marginTop: 8,
    },
    interestChip: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 16,
        backgroundColor: '#e8f5e9',
    },
    logoutButton: {
        marginHorizontal: 16,
        marginVertical: 24,
        borderRadius: 8,
    },
    privacyNotice: {
        marginHorizontal: 16,
        marginBottom: 24,
        padding: 16,
        borderRadius: 12,
        backgroundColor: '#e3f2fd',
    },
    privacyText: {
        color: '#1565c0',
        textAlign: 'center',
    },
});

export default ProfileScreen;
