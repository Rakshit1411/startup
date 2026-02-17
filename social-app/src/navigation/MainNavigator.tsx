import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ActivityIndicator } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import QuestionnaireScreen from '../screens/onboarding/QuestionnaireScreen';
import EventsScreen from '../screens/events/EventsScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';
import ProfileService from '../services/ProfileService';

const Tab = createBottomTabNavigator();

const MainNavigator: React.FC = () => {
    const [loading, setLoading] = useState(true);
    const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);

    useEffect(() => {
        checkOnboardingStatus();

        // Poll onboarding status every 2 seconds to catch completion
        const interval = setInterval(() => {
            checkOnboardingStatus();
        }, 2000);

        return () => clearInterval(interval);
    }, []);

    const checkOnboardingStatus = async () => {
        try {
            const isComplete = await ProfileService.isProfileComplete();
            console.log('[MAIN_NAV] Onboarding complete:', isComplete);
            setHasCompletedOnboarding(isComplete);
            setLoading(false);
        } catch (error) {
            console.error('[MAIN_NAV] Error checking onboarding status:', error);
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <View style={styles.container}>
                <ActivityIndicator size="large" />
            </View>
        );
    }

    // Show questionnaire if onboarding not complete
    if (!hasCompletedOnboarding) {
        return <QuestionnaireScreen />;
    }

    // Show main app with bottom tabs
    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: '#6200ee',
                tabBarInactiveTintColor: '#666',
                tabBarStyle: {
                    paddingBottom: 5,
                    paddingTop: 5,
                    height: 60,
                },
            }}>
            <Tab.Screen
                name="Events"
                component={EventsScreen}
                options={{
                    tabBarIcon: ({ color, size }) => (
                        <Icon name="calendar-star" size={size} color={color} />
                    ),
                }}
            />
            <Tab.Screen
                name="Profile"
                component={ProfileScreen}
                options={{
                    tabBarIcon: ({ color, size }) => (
                        <Icon name="account-circle" size={size} color={color} />
                    ),
                }}
            />
        </Tab.Navigator>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f5f5f5',
        padding: 24,
    },
});

export default MainNavigator;
