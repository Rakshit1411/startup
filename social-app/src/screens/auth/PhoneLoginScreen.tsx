import React, { useState } from 'react';
import {
    View,
    StyleSheet,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
    TextInput,
    Button,
    Text,
    useTheme,
    HelperText,
    Surface,
} from 'react-native-paper';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../types';
import AuthService from '../../services/AuthService';

type PhoneLoginScreenProps = {
    navigation: NativeStackNavigationProp<AuthStackParamList, 'PhoneLogin'>;
};

const PhoneLoginScreen: React.FC<PhoneLoginScreenProps> = ({ navigation }) => {
    const theme = useTheme();
    const [phoneNumber, setPhoneNumber] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const validatePhoneNumber = (phone: string): boolean => {
        // Remove spaces and dashes
        const cleaned = phone.replace(/[\s-]/g, '');
        // Check if it's 10-15 digits
        return /^\+?[1-9]\d{9,14}$/.test(cleaned);
    };

    const handleSendOTP = async () => {
        setError('');

        if (!phoneNumber.trim()) {
            setError('Please enter your phone number');
            return;
        }

        if (!validatePhoneNumber(phoneNumber)) {
            setError('Please enter a valid phone number (10-15 digits)');
            return;
        }

        setLoading(true);

        try {
            const result = await AuthService.sendOTP(phoneNumber);

            if (result.success) {
                // Navigate to OTP verification screen
                navigation.navigate('OTPVerification', { phoneNumber });
            } else {
                setError(result.error || 'Failed to send OTP');
            }
        } catch (err) {
            setError('An unexpected error occurred');
        } finally {
            setLoading(false);
        }
    };

    return (
        <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
            <KeyboardAvoidingView
                style={styles.container}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    keyboardShouldPersistTaps="handled">
                    <View style={styles.content}>
                        {/* Header */}
                        <View style={styles.header}>
                            <Text variant="displaySmall" style={styles.title}>
                                Welcome
                            </Text>
                            <Text variant="bodyLarge" style={styles.subtitle}>
                                Join a safe, curated community for meaningful connections
                            </Text>
                        </View>

                        {/* Privacy Notice */}
                        <Surface style={styles.privacyNotice} elevation={1}>
                            <Text variant="bodyMedium" style={styles.privacyText}>
                                🔒 Your privacy is our priority. Your phone number is encrypted
                                and never shared with other users.
                            </Text>
                        </Surface>

                        {/* Phone Input */}
                        <View style={styles.inputContainer}>
                            <TextInput
                                label="Phone Number"
                                value={phoneNumber}
                                onChangeText={text => {
                                    setPhoneNumber(text);
                                    setError('');
                                }}
                                keyboardType="phone-pad"
                                mode="outlined"
                                placeholder="+1 234 567 8900"
                                left={<TextInput.Icon icon="phone" />}
                                error={!!error}
                                disabled={loading}
                                style={styles.input}
                            />
                            <HelperText type="error" visible={!!error}>
                                {error}
                            </HelperText>
                            <HelperText type="info" visible={!error}>
                                Enter your phone number with country code
                            </HelperText>
                        </View>

                        {/* Send OTP Button */}
                        <Button
                            mode="contained"
                            onPress={handleSendOTP}
                            loading={loading}
                            disabled={loading}
                            style={styles.button}
                            contentStyle={styles.buttonContent}>
                            {loading ? 'Sending OTP...' : 'Continue'}
                        </Button>

                        {/* Info Text */}
                        <Text variant="bodySmall" style={styles.infoText}>
                            By continuing, you agree to our Terms of Service and Privacy Policy.
                            We'll send you a verification code via SMS.
                        </Text>

                        {/* Dummy Mode Notice */}
                        <Surface style={styles.dummyNotice} elevation={0}>
                            <Text variant="bodySmall" style={styles.dummyText}>
                                🧪 Demo Mode: Any phone number and 6-digit OTP will work
                            </Text>
                        </Surface>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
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
    scrollContent: {
        flexGrow: 1,
    },
    content: {
        flex: 1,
        padding: 24,
        justifyContent: 'center',
    },
    header: {
        marginBottom: 32,
        alignItems: 'center',
    },
    title: {
        fontWeight: 'bold',
        marginBottom: 8,
        textAlign: 'center',
    },
    subtitle: {
        textAlign: 'center',
        color: '#666',
        paddingHorizontal: 16,
    },
    privacyNotice: {
        padding: 16,
        borderRadius: 12,
        marginBottom: 24,
        backgroundColor: '#e8f5e9',
    },
    privacyText: {
        color: '#2e7d32',
        textAlign: 'center',
    },
    inputContainer: {
        marginBottom: 16,
    },
    input: {
        backgroundColor: 'white',
    },
    button: {
        marginTop: 8,
        borderRadius: 8,
    },
    buttonContent: {
        paddingVertical: 8,
    },
    infoText: {
        marginTop: 16,
        textAlign: 'center',
        color: '#666',
        paddingHorizontal: 8,
    },
    dummyNotice: {
        marginTop: 24,
        padding: 12,
        borderRadius: 8,
        backgroundColor: '#fff3e0',
    },
    dummyText: {
        color: '#e65100',
        textAlign: 'center',
    },
});

export default PhoneLoginScreen;
