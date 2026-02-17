import React, { useState } from 'react';
import {
    View,
    StyleSheet,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
    Text,
    Button,
    TextInput,
    ProgressBar,
    Surface,
    Chip,
    Switch,
    useTheme,
} from 'react-native-paper';
import { questionnaireSteps, totalSteps } from '../../utils/questionnaireConfig';
import { QuestionnaireData, AgeRange, GenderIdentity, Interest, DietaryPreference } from '../../types';
import ProfileService from '../../services/ProfileService';

const QuestionnaireScreen: React.FC = () => {
    const theme = useTheme();
    const [currentStep, setCurrentStep] = useState(0);
    const [formData, setFormData] = useState<QuestionnaireData>({});
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const step = questionnaireSteps[currentStep];
    const progress = (currentStep + 1) / totalSteps;

    const handleNext = async () => {
        setError('');

        // Validation
        if (step.required) {
            const value = formData[step.field as keyof QuestionnaireData];
            if (!value || (Array.isArray(value) && value.length === 0)) {
                setError('This field is required');
                return;
            }
        }

        // If last step, complete onboarding
        if (currentStep === totalSteps - 1) {
            await handleComplete();
        } else {
            setCurrentStep(currentStep + 1);
        }
    };

    const handleBack = () => {
        if (currentStep > 0) {
            setCurrentStep(currentStep - 1);
            setError('');
        }
    };

    const handleSkip = () => {
        if (!step.required) {
            if (currentStep === totalSteps - 1) {
                handleComplete();
            } else {
                setCurrentStep(currentStep + 1);
            }
        }
    };

    const handleComplete = async () => {
        setLoading(true);
        try {
            const success = await ProfileService.completeOnboarding(formData);
            if (success) {
                // Navigation will be handled by App.tsx auth state listener
                console.log('[QUESTIONNAIRE] Onboarding completed');
            } else {
                setError('Failed to save profile. Please try again.');
            }
        } catch (err) {
            setError('An unexpected error occurred');
        } finally {
            setLoading(false);
        }
    };

    const updateFormData = (field: string, value: any) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        setError('');
    };

    const renderInput = () => {
        switch (step.type) {
            case 'text':
                if (step.field === 'hobbies') {
                    return (
                        <TextInput
                            mode="outlined"
                            placeholder="e.g., Photography, Hiking, Cooking"
                            value={
                                Array.isArray(formData.hobbies)
                                    ? formData.hobbies.join(', ')
                                    : ''
                            }
                            onChangeText={text => {
                                const hobbies = text.split(',').map(h => h.trim()).filter(Boolean);
                                updateFormData('hobbies', hobbies);
                            }}
                            multiline
                            numberOfLines={3}
                            style={styles.input}
                        />
                    );
                }
                return (
                    <TextInput
                        mode="outlined"
                        placeholder={`Enter your ${step.title.toLowerCase()}`}
                        value={(formData[step.field as keyof QuestionnaireData] as string) || ''}
                        onChangeText={text => updateFormData(step.field, text)}
                        style={styles.input}
                    />
                );

            case 'select':
                return (
                    <View style={styles.optionsContainer}>
                        {step.options?.map(option => {
                            const isSelected = formData[step.field as keyof QuestionnaireData] === option;
                            return (
                                <Chip
                                    key={option}
                                    selected={isSelected}
                                    onPress={() => updateFormData(step.field, option)}
                                    style={[styles.chip, isSelected && styles.chipSelected]}
                                    textStyle={isSelected && styles.chipTextSelected}>
                                    {option}
                                </Chip>
                            );
                        })}
                    </View>
                );

            case 'multiselect':
                return (
                    <View style={styles.optionsContainer}>
                        {step.options?.map(option => {
                            const selectedValues = (formData[step.field as keyof QuestionnaireData] as string[]) || [];
                            const isSelected = selectedValues.includes(option);
                            return (
                                <Chip
                                    key={option}
                                    selected={isSelected}
                                    onPress={() => {
                                        const newValues = isSelected
                                            ? selectedValues.filter(v => v !== option)
                                            : [...selectedValues, option];
                                        updateFormData(step.field, newValues);
                                    }}
                                    style={[styles.chip, isSelected && styles.chipSelected]}
                                    textStyle={isSelected && styles.chipTextSelected}>
                                    {option}
                                </Chip>
                            );
                        })}
                    </View>
                );

            case 'toggle':
                return (
                    <View style={styles.toggleContainer}>
                        <View style={styles.toggleRow}>
                            <View style={styles.toggleTextContainer}>
                                <Text variant="bodyLarge">Stealth Mode</Text>
                                <Text variant="bodySmall" style={styles.toggleDescription}>
                                    Hide your profile from public searches
                                </Text>
                            </View>
                            <Switch
                                value={formData.safetyPreferences?.stealthMode || false}
                                onValueChange={value =>
                                    updateFormData('safetyPreferences', {
                                        ...formData.safetyPreferences,
                                        stealthMode: value,
                                    })
                                }
                            />
                        </View>
                        <View style={styles.toggleRow}>
                            <View style={styles.toggleTextContainer}>
                                <Text variant="bodyLarge">Prefer Private Events</Text>
                                <Text variant="bodySmall" style={styles.toggleDescription}>
                                    Show only private, invite-only events
                                </Text>
                            </View>
                            <Switch
                                value={formData.safetyPreferences?.preferPrivateEvents || false}
                                onValueChange={value =>
                                    updateFormData('safetyPreferences', {
                                        ...formData.safetyPreferences,
                                        preferPrivateEvents: value,
                                    })
                                }
                            />
                        </View>
                        <View style={styles.toggleRow}>
                            <View style={styles.toggleTextContainer}>
                                <Text variant="bodyLarge">Verified Venues Only</Text>
                                <Text variant="bodySmall" style={styles.toggleDescription}>
                                    Only show events at verified safe spaces
                                </Text>
                            </View>
                            <Switch
                                value={formData.safetyPreferences?.requireVerifiedVenues ?? true}
                                onValueChange={value =>
                                    updateFormData('safetyPreferences', {
                                        ...formData.safetyPreferences,
                                        requireVerifiedVenues: value,
                                    })
                                }
                            />
                        </View>
                    </View>
                );

            default:
                return null;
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
                    {/* Progress Bar */}
                    <View style={styles.progressContainer}>
                        <Text variant="bodySmall" style={styles.progressText}>
                            Step {currentStep + 1} of {totalSteps}
                        </Text>
                        <ProgressBar progress={progress} style={styles.progressBar} />
                    </View>

                    {/* Question Card */}
                    <Surface style={styles.questionCard} elevation={2}>
                        <Text variant="headlineSmall" style={styles.title}>
                            {step.title}
                        </Text>
                        <Text variant="bodyLarge" style={styles.question}>
                            {step.question}
                        </Text>

                        {renderInput()}

                        {error ? (
                            <Text variant="bodySmall" style={styles.errorText}>
                                {error}
                            </Text>
                        ) : null}
                    </Surface>

                    {/* Navigation Buttons */}
                    <View style={styles.buttonContainer}>
                        {currentStep > 0 && (
                            <Button
                                mode="outlined"
                                onPress={handleBack}
                                style={styles.backButton}
                                disabled={loading}>
                                Back
                            </Button>
                        )}

                        <View style={styles.rightButtons}>
                            {!step.required && (
                                <Button
                                    mode="text"
                                    onPress={handleSkip}
                                    disabled={loading}>
                                    Skip
                                </Button>
                            )}
                            <Button
                                mode="contained"
                                onPress={handleNext}
                                loading={loading}
                                disabled={loading}
                                style={styles.nextButton}>
                                {currentStep === totalSteps - 1 ? 'Complete' : 'Next'}
                            </Button>
                        </View>
                    </View>

                    {/* Privacy Notice */}
                    <Surface style={styles.privacyNotice} elevation={0}>
                        <Text variant="bodySmall" style={styles.privacyText}>
                            🔒 Your information is encrypted and stored securely. You can
                            update these preferences anytime in settings.
                        </Text>
                    </Surface>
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
        padding: 20,
    },
    progressContainer: {
        marginBottom: 24,
    },
    progressText: {
        marginBottom: 8,
        color: '#666',
    },
    progressBar: {
        height: 8,
        borderRadius: 4,
    },
    questionCard: {
        padding: 24,
        borderRadius: 16,
        backgroundColor: 'white',
        marginBottom: 24,
    },
    title: {
        fontWeight: 'bold',
        marginBottom: 8,
    },
    question: {
        marginBottom: 24,
        color: '#333',
    },
    input: {
        backgroundColor: 'white',
        marginBottom: 8,
    },
    optionsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    chip: {
        marginBottom: 8,
    },
    chipSelected: {
        backgroundColor: '#6200ee',
    },
    chipTextSelected: {
        color: 'white',
    },
    toggleContainer: {
        gap: 16,
    },
    toggleRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 8,
    },
    toggleTextContainer: {
        flex: 1,
        marginRight: 16,
    },
    toggleDescription: {
        color: '#666',
        marginTop: 4,
    },
    errorText: {
        color: '#b00020',
        marginTop: 8,
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    backButton: {
        flex: 1,
        marginRight: 8,
    },
    rightButtons: {
        flexDirection: 'row',
        gap: 8,
        flex: 1,
        justifyContent: 'flex-end',
    },
    nextButton: {
        minWidth: 100,
    },
    privacyNotice: {
        padding: 16,
        borderRadius: 12,
        backgroundColor: '#e8f5e9',
    },
    privacyText: {
        color: '#2e7d32',
        textAlign: 'center',
    },
});

export default QuestionnaireScreen;
