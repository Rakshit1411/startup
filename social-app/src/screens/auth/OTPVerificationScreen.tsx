import React, { useState, useRef, useEffect } from 'react';
import {
    View,
    StyleSheet,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    TextInput as RNTextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
    TextInput,
    Button,
    Text,
    useTheme,
    HelperText,
    Surface,
    IconButton,
} from 'react-native-paper';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { AuthStackParamList } from '../../types';
import AuthService from '../../services/AuthService';

type OTPVerificationScreenProps = {
    navigation: NativeStackNavigationProp<AuthStackParamList, 'OTPVerification'>;
    route: RouteProp<AuthStackParamList, 'OTPVerification'>;
};

const OTPVerificationScreen: React.FC<OTPVerificationScreenProps> = ({
    navigation,
    route,
}) => {
    const { phoneNumber } = route.params;
    const theme = useTheme();

    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [resendTimer, setResendTimer] = useState(60);
    const [canResend, setCanResend] = useState(false);

    const inputRefs = useRef<(RNTextInput | null)[]>([]);

    // Countdown timer for resend
    useEffect(() => {
        if (resendTimer > 0) {
            const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
            return () => clearTimeout(timer);
        } else {
            setCanResend(true);
        }
    }, [resendTimer]);

    const handleOtpChange = (value: string, index: number) => {
        // Only allow digits
        if (value && !/^\d$/.test(value)) return;

        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);
        setError('');

        // Auto-focus next input
        if (value && index < 5) {
            inputRefs.current[index + 1]?.focus();
        }

        // Auto-verify when all 6 digits are entered
        if (newOtp.every(digit => digit !== '') && index === 5) {
            handleVerifyOTP(newOtp.join(''));
        }
    };

    const handleKeyPress = (key: string, index: number) => {
        // Handle backspace
        if (key === 'Backspace' && !otp[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    const handleVerifyOTP = async (otpCode?: string) => {
        const otpToVerify = otpCode || otp.join('');

        if (otpToVerify.length !== 6) {
            setError('Please enter all 6 digits');
            return;
        }

        setLoading(true);
        setError('');

        try {
            console.log('[OTP] Verifying OTP:', otpToVerify);
            const result = await AuthService.verifyOTP({
                phoneNumber,
                otp: otpToVerify,
            });

            console.log('[OTP] Verification result:', result);

            if (result.success) {
                // Create initial user profile
                console.log('[OTP] Creating user profile...');
                await AuthService.createUserProfile(phoneNumber);
                console.log('[OTP] Profile created, auth state should update');
                // App.tsx will detect auth state change via navigation listener
            } else {
                setError(result.error || 'Invalid OTP');
                setOtp(['', '', '', '', '', '']);
                inputRefs.current[0]?.focus();
            }
        } catch (err) {
            console.error('[OTP] Verification Error:', err);
            setError('An unexpected error occurred');
            setOtp(['', '', '', '', '', '']);
            inputRefs.current[0]?.focus();
        } finally {
            setLoading(false);
        }
    };

    const handleResendOTP = async () => {
        if (!canResend) return;

        setCanResend(false);
        setResendTimer(60);
        setError('');

        const result = await AuthService.sendOTP(phoneNumber);
        if (!result.success) {
            setError(result.error || 'Failed to resend OTP');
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
                        {/* Back Button */}
                        <IconButton
                            icon="arrow-left"
                            size={24}
                            onPress={() => navigation.goBack()}
                            style={styles.backButton}
                        />

                        {/* Header */}
                        <View style={styles.header}>
                            <Text variant="displaySmall" style={styles.title}>
                                Verify Code
                            </Text>
                            <Text variant="bodyLarge" style={styles.subtitle}>
                                We sent a code to {phoneNumber}
                            </Text>
                        </View>

                        {/* OTP Input */}
                        <View style={styles.otpContainer}>
                            {otp.map((digit, index) => (
                                <TextInput
                                    key={index}
                                    ref={ref => (inputRefs.current[index] = ref)}
                                    value={digit}
                                    onChangeText={value => handleOtpChange(value, index)}
                                    onKeyPress={({ nativeEvent }) =>
                                        handleKeyPress(nativeEvent.key, index)
                                    }
                                    keyboardType="number-pad"
                                    maxLength={1}
                                    mode="outlined"
                                    style={styles.otpInput}
                                    textAlign="center"
                                    error={!!error}
                                    disabled={loading}
                                    autoFocus={index === 0}
                                />
                            ))}
                        </View>

                        <HelperText type="error" visible={!!error} style={styles.errorText}>
                            {error}
                        </HelperText>

                        {/* Resend OTP */}
                        <View style={styles.resendContainer}>
                            {canResend ? (
                                <Button mode="text" onPress={handleResendOTP}>
                                    Resend Code
                                </Button>
                            ) : (
                                <Text variant="bodyMedium" style={styles.timerText}>
                                    Resend code in {resendTimer}s
                                </Text>
                            )}
                        </View>

                        {/* Verify Button */}
                        <Button
                            mode="contained"
                            onPress={() => handleVerifyOTP()}
                            loading={loading}
                            disabled={loading || otp.some(digit => !digit)}
                            style={styles.button}
                            contentStyle={styles.buttonContent}>
                            {loading ? 'Verifying...' : 'Verify'}
                        </Button>

                        {/* Dummy Mode Notice */}
                        <Surface style={styles.dummyNotice} elevation={0}>
                            <Text variant="bodySmall" style={styles.dummyText}>
                                🧪 Demo Mode: Any 6-digit code will work (try 123456)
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
    backButton: {
        position: 'absolute',
        top: 16,
        left: 8,
    },
    header: {
        marginBottom: 40,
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
    },
    otpContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
        gap: 8,
    },
    otpInput: {
        flex: 1,
        fontSize: 24,
        fontWeight: 'bold',
        backgroundColor: 'white',
    },
    errorText: {
        textAlign: 'center',
    },
    resendContainer: {
        alignItems: 'center',
        marginVertical: 16,
    },
    timerText: {
        color: '#666',
    },
    button: {
        marginTop: 8,
        borderRadius: 8,
    },
    buttonContent: {
        paddingVertical: 8,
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

export default OTPVerificationScreen;
