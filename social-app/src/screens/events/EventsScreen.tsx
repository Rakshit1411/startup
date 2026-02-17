import React, { useEffect, useState } from 'react';
import {
    View,
    StyleSheet,
    ScrollView,
    RefreshControl,
    Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
    Text,
    Searchbar,
    Chip,
    FAB,
    ActivityIndicator,
    Surface,
} from 'react-native-paper';
import EventCard from '../../components/EventCard';
import EventsService from '../../services/EventsService';
import ProfileService from '../../services/ProfileService';
import { Event, Interest } from '../../types';

const EventsScreen: React.FC = () => {
    const [events, setEvents] = useState<Event[]>([]);
    const [filteredEvents, setFilteredEvents] = useState<Event[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedFilter, setSelectedFilter] = useState<Interest | null>(null);
    const [userInterests, setUserInterests] = useState<Interest[]>([]);

    useEffect(() => {
        loadEvents();
        loadUserProfile();
    }, []);

    useEffect(() => {
        filterEvents();
    }, [searchQuery, selectedFilter, events]);

    const loadUserProfile = async () => {
        try {
            const profile = await ProfileService.getProfile();
            if (profile?.interests) {
                setUserInterests(profile.interests);
            }
        } catch (error) {
            console.error('Error loading user profile:', error);
        }
    };

    const loadEvents = async () => {
        try {
            setLoading(true);
            const profile = await ProfileService.getProfile();
            const interests = profile?.interests || [];

            const eventsWithScores = await EventsService.getEventsWithScores(interests);
            setEvents(eventsWithScores);
            setFilteredEvents(eventsWithScores);
        } catch (error) {
            console.error('Error loading events:', error);
            Alert.alert('Error', 'Failed to load events');
        } finally {
            setLoading(false);
        }
    };

    const handleRefresh = async () => {
        setRefreshing(true);
        await loadEvents();
        setRefreshing(false);
    };

    const filterEvents = () => {
        let filtered = [...events];

        // Filter by search query
        if (searchQuery) {
            filtered = filtered.filter(
                event =>
                    event.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    event.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    event.theme.toLowerCase().includes(searchQuery.toLowerCase()),
            );
        }

        // Filter by selected interest
        if (selectedFilter) {
            filtered = filtered.filter(event => event.tags.includes(selectedFilter));
        }

        setFilteredEvents(filtered);
    };

    const handleJoinEvent = async (eventId: string) => {
        try {
            const result = await EventsService.joinEvent(eventId);
            if (result.success) {
                Alert.alert('Success!', 'You\'ve joined the event. Check your email for details.');
                await loadEvents(); // Refresh to show updated attendee count
            } else {
                Alert.alert('Error', result.error || 'Failed to join event');
            }
        } catch (error) {
            Alert.alert('Error', 'An unexpected error occurred');
        }
    };

    const handleEventPress = (event: Event) => {
        // For now, just show an alert with event details
        // In a full implementation, this would navigate to EventDetailScreen
        Alert.alert(
            event.name,
            `${event.description}\n\nVenue: ${event.venue.name}\nDate: ${event.date}\nTime: ${event.time}`,
            [
                { text: 'Close', style: 'cancel' },
                { text: 'Join Event', onPress: () => handleJoinEvent(event.id) },
            ],
        );
    };

    const uniqueInterests = Array.from(
        new Set(events.flatMap(event => event.tags)),
    );

    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" />
                <Text variant="bodyMedium" style={styles.loadingText}>
                    Finding events for you...
                </Text>
            </View>
        );
    }

    return (
        <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
            <View style={styles.container}>
                {/* Header */}
                <Surface style={styles.header} elevation={2}>
                    <Text variant="headlineMedium" style={styles.headerTitle}>
                        Discover Events
                    </Text>
                    <Text variant="bodyMedium" style={styles.headerSubtitle}>
                        Curated dinner experiences for meaningful connections
                    </Text>
                </Surface>

                {/* Search */}
                <View style={styles.searchContainer}>
                    <Searchbar
                        placeholder="Search events..."
                        onChangeText={setSearchQuery}
                        value={searchQuery}
                        style={styles.searchbar}
                    />
                </View>

                {/* Interest Filters */}
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    style={styles.filtersContainer}
                    contentContainerStyle={styles.filtersContent}>
                    <Chip
                        selected={selectedFilter === null}
                        onPress={() => setSelectedFilter(null)}
                        style={styles.filterChip}>
                        All Events
                    </Chip>
                    {uniqueInterests.map(interest => (
                        <Chip
                            key={interest}
                            selected={selectedFilter === interest}
                            onPress={() =>
                                setSelectedFilter(selectedFilter === interest ? null : interest)
                            }
                            style={styles.filterChip}>
                            {interest}
                        </Chip>
                    ))}
                </ScrollView>

                {/* Events List */}
                <ScrollView
                    style={styles.eventsContainer}
                    contentContainerStyle={styles.eventsContent}
                    refreshControl={
                        <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
                    }>
                    {filteredEvents.length === 0 ? (
                        <View style={styles.emptyContainer}>
                            <Text variant="titleLarge" style={styles.emptyTitle}>
                                No events found
                            </Text>
                            <Text variant="bodyMedium" style={styles.emptyText}>
                                {searchQuery || selectedFilter
                                    ? 'Try adjusting your filters'
                                    : 'Check back soon for new events!'}
                            </Text>
                        </View>
                    ) : (
                        <>
                            <Text variant="bodySmall" style={styles.resultsText}>
                                {filteredEvents.length} {filteredEvents.length === 1 ? 'event' : 'events'} found
                            </Text>
                            {filteredEvents.map(event => (
                                <EventCard
                                    key={event.id}
                                    event={event}
                                    onPress={() => handleEventPress(event)}
                                    onJoin={() => handleJoinEvent(event.id)}
                                />
                            ))}
                        </>
                    )}
                </ScrollView>

                {/* Privacy Notice FAB */}
                <FAB
                    icon="shield-check"
                    label="Safe Spaces"
                    style={styles.fab}
                    onPress={() =>
                        Alert.alert(
                            'Safe Space Verification',
                            'All venues are verified as trans-friendly safe spaces with inclusive policies and trained staff.',
                        )
                    }
                />
            </View>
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
        backgroundColor: '#f5f5f5',
    },
    loadingText: {
        marginTop: 16,
        color: '#666',
    },
    header: {
        padding: 20,
        backgroundColor: 'white',
    },
    headerTitle: {
        fontWeight: 'bold',
        marginBottom: 4,
    },
    headerSubtitle: {
        color: '#666',
    },
    searchContainer: {
        padding: 16,
        paddingBottom: 8,
    },
    searchbar: {
        elevation: 2,
    },
    filtersContainer: {
        maxHeight: 60,
        paddingLeft: 16,
    },
    filtersContent: {
        gap: 8,
        paddingRight: 16,
        paddingBottom: 8,
    },
    filterChip: {
        marginBottom: 8,
    },
    eventsContainer: {
        flex: 1,
    },
    eventsContent: {
        padding: 16,
        paddingTop: 8,
    },
    resultsText: {
        color: '#666',
        marginBottom: 12,
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 60,
    },
    emptyTitle: {
        fontWeight: 'bold',
        marginBottom: 8,
    },
    emptyText: {
        color: '#666',
        textAlign: 'center',
    },
    fab: {
        position: 'absolute',
        right: 16,
        bottom: 16,
        backgroundColor: '#e8f5e9',
    },
});

export default EventsScreen;
