import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Card, Text, Chip, Button, useTheme } from 'react-native-paper';
import { Event } from '../../types';

interface EventCardProps {
    event: Event;
    onPress: () => void;
    onJoin: () => void;
}

const EventCard: React.FC<EventCardProps> = ({ event, onPress, onJoin }) => {
    const theme = useTheme();
    const spotsLeft = event.maxAttendees - event.currentAttendees;
    const isFull = spotsLeft === 0;

    return (
        <Card style={styles.card} onPress={onPress}>
            <Card.Content>
                {/* Header with compatibility score */}
                <View style={styles.header}>
                    <View style={styles.titleContainer}>
                        <Text variant="titleLarge" style={styles.title}>
                            {event.name}
                        </Text>
                        {event.isPrivate && (
                            <Chip icon="lock" compact style={styles.privateChip}>
                                Private
                            </Chip>
                        )}
                    </View>
                    {event.compatibilityScore !== undefined && (
                        <View style={styles.scoreContainer}>
                            <Text variant="headlineSmall" style={styles.score}>
                                {event.compatibilityScore}%
                            </Text>
                            <Text variant="bodySmall" style={styles.scoreLabel}>
                                Match
                            </Text>
                        </View>
                    )}
                </View>

                {/* Theme */}
                <Text variant="bodyMedium" style={styles.theme}>
                    {event.theme}
                </Text>

                {/* Description */}
                <Text variant="bodySmall" style={styles.description} numberOfLines={2}>
                    {event.description}
                </Text>

                {/* Date & Time */}
                <View style={styles.infoRow}>
                    <Text variant="bodySmall" style={styles.infoText}>
                        📅 {new Date(event.date).toLocaleDateString('en-US', {
                            weekday: 'short',
                            month: 'short',
                            day: 'numeric',
                        })}
                    </Text>
                    <Text variant="bodySmall" style={styles.infoText}>
                        🕐 {event.time}
                    </Text>
                </View>

                {/* Venue */}
                <View style={styles.venueRow}>
                    {event.venue.safeSpaceVerified && (
                        <Chip icon="shield-check" compact style={styles.safeSpaceChip}>
                            Safe Space
                        </Chip>
                    )}
                    <Text variant="bodySmall" style={styles.venueText}>
                        📍 {event.venue.name}, {event.venue.city}
                    </Text>
                </View>

                {/* Tags */}
                <View style={styles.tagsContainer}>
                    {event.tags.slice(0, 3).map(tag => (
                        <Chip key={tag} compact style={styles.tag}>
                            {tag}
                        </Chip>
                    ))}
                </View>

                {/* Attendees & Join Button */}
                <View style={styles.footer}>
                    <Text
                        variant="bodySmall"
                        style={[styles.spotsText, isFull && styles.spotsFullText]}>
                        {isFull
                            ? 'Event Full'
                            : `${spotsLeft} ${spotsLeft === 1 ? 'spot' : 'spots'} left`}
                    </Text>
                    <Button
                        mode="contained"
                        onPress={e => {
                            e.stopPropagation();
                            onJoin();
                        }}
                        disabled={isFull}
                        compact
                        style={styles.joinButton}>
                        {isFull ? 'Full' : 'Join'}
                    </Button>
                </View>
            </Card.Content>
        </Card>
    );
};

const styles = StyleSheet.create({
    card: {
        marginBottom: 16,
        borderRadius: 12,
        elevation: 2,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 8,
    },
    titleContainer: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        flexWrap: 'wrap',
    },
    title: {
        fontWeight: 'bold',
        flex: 1,
    },
    privateChip: {
        backgroundColor: '#e3f2fd',
    },
    scoreContainer: {
        alignItems: 'center',
        backgroundColor: '#e8f5e9',
        borderRadius: 8,
        padding: 8,
        minWidth: 60,
    },
    score: {
        fontWeight: 'bold',
        color: '#2e7d32',
    },
    scoreLabel: {
        color: '#2e7d32',
        fontSize: 10,
    },
    theme: {
        color: '#666',
        marginBottom: 8,
    },
    description: {
        marginBottom: 12,
        lineHeight: 20,
    },
    infoRow: {
        flexDirection: 'row',
        gap: 16,
        marginBottom: 8,
    },
    infoText: {
        color: '#666',
    },
    venueRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 12,
        flexWrap: 'wrap',
    },
    safeSpaceChip: {
        backgroundColor: '#e8f5e9',
    },
    venueText: {
        color: '#666',
        flex: 1,
    },
    tagsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 6,
        marginBottom: 12,
    },
    tag: {
        backgroundColor: '#f5f5f5',
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 8,
    },
    spotsText: {
        color: '#2e7d32',
        fontWeight: '500',
    },
    spotsFullText: {
        color: '#d32f2f',
    },
    joinButton: {
        borderRadius: 8,
    },
});

export default EventCard;
