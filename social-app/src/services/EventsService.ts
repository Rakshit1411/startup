import { Event, Venue, VenueType, Interest, AttendeePreview, AgeRange } from '../types';

/**
 * Dummy events data for the app
 * In production, this would come from a backend API
 */

const dummyVenues: Venue[] = [
    {
        id: 'venue_1',
        name: 'Rainbow Bistro',
        address: '123 Pride Street',
        city: 'San Francisco',
        state: 'CA',
        safeSpaceVerified: true,
        accessibilityFeatures: ['Wheelchair accessible', 'Gender-neutral restrooms', 'ASL interpreter available'],
        venueType: VenueType.RESTAURANT,
        safetyRating: 5,
    },
    {
        id: 'venue_2',
        name: 'The Inclusive Table',
        address: '456 Equality Ave',
        city: 'New York',
        state: 'NY',
        safeSpaceVerified: true,
        accessibilityFeatures: ['Wheelchair accessible', 'Gender-neutral restrooms'],
        venueType: VenueType.RESTAURANT,
        safetyRating: 5,
    },
    {
        id: 'venue_3',
        name: 'Community Hub Cafe',
        address: '789 Solidarity Blvd',
        city: 'Portland',
        state: 'OR',
        safeSpaceVerified: true,
        accessibilityFeatures: ['Wheelchair accessible', 'Gender-neutral restrooms', 'Quiet space available'],
        venueType: VenueType.CAFE,
        safetyRating: 5,
    },
    {
        id: 'venue_4',
        name: 'Unity Lounge',
        address: '321 Diversity Lane',
        city: 'Seattle',
        state: 'WA',
        safeSpaceVerified: true,
        accessibilityFeatures: ['Wheelchair accessible', 'Gender-neutral restrooms'],
        venueType: VenueType.BAR,
        safetyRating: 4,
    },
    {
        id: 'venue_5',
        name: 'Trans Community Center',
        address: '555 Safe Haven Dr',
        city: 'Austin',
        state: 'TX',
        safeSpaceVerified: true,
        accessibilityFeatures: ['Wheelchair accessible', 'Gender-neutral restrooms', 'Private rooms', 'Security on-site'],
        venueType: VenueType.COMMUNITY_CENTER,
        safetyRating: 5,
    },
];

const dummyAttendees: AttendeePreview[] = [
    {
        id: 'attendee_1',
        name: 'Alex',
        ageRange: AgeRange.TWENTYFIVE_TO_THIRTYFOUR,
        sharedInterests: [Interest.ARTS, Interest.MUSIC],
        isAnonymous: true,
    },
    {
        id: 'attendee_2',
        name: 'Jordan',
        ageRange: AgeRange.TWENTYFIVE_TO_THIRTYFOUR,
        sharedInterests: [Interest.TECHNOLOGY, Interest.GAMING],
        isAnonymous: true,
    },
    {
        id: 'attendee_3',
        name: 'Taylor',
        ageRange: AgeRange.THIRTYFIVE_TO_FORTYFOUR,
        sharedInterests: [Interest.FOOD, Interest.TRAVEL],
        isAnonymous: true,
    },
];

export const dummyEvents: Event[] = [
    {
        id: 'event_1',
        name: 'Arts & Culture Dinner',
        description: 'Join fellow art enthusiasts for an evening of creative conversation and delicious food. Share your favorite artists, discuss current exhibitions, and connect with like-minded individuals.',
        theme: 'Arts & Culture',
        date: '2026-02-15',
        time: '7:00 PM',
        venue: dummyVenues[0],
        maxAttendees: 6,
        currentAttendees: 3,
        attendeeProfiles: dummyAttendees.slice(0, 3),
        tags: [Interest.ARTS, Interest.MUSIC, Interest.FOOD],
        isPrivate: false,
    },
    {
        id: 'event_2',
        name: 'Tech Talk & Tacos',
        description: 'Calling all tech lovers! Discuss the latest in technology, share your projects, and enjoy great tacos. From coding to AI, all tech topics welcome.',
        theme: 'Technology & Innovation',
        date: '2026-02-18',
        time: '6:30 PM',
        venue: dummyVenues[1],
        maxAttendees: 6,
        currentAttendees: 2,
        attendeeProfiles: dummyAttendees.slice(0, 2),
        tags: [Interest.TECHNOLOGY, Interest.GAMING, Interest.FOOD],
        isPrivate: false,
    },
    {
        id: 'event_3',
        name: 'Activism & Action Brunch',
        description: 'Connect with fellow activists over brunch. Discuss current social justice issues, share organizing strategies, and build community power together.',
        theme: 'Activism & Advocacy',
        date: '2026-02-20',
        time: '11:00 AM',
        venue: dummyVenues[2],
        maxAttendees: 6,
        currentAttendees: 4,
        attendeeProfiles: dummyAttendees,
        tags: [Interest.ACTIVISM, Interest.READING],
        isPrivate: false,
    },
    {
        id: 'event_4',
        name: 'Music Lovers Meetup',
        description: 'Share your favorite songs, discover new artists, and connect with fellow music enthusiasts. All genres welcome!',
        theme: 'Music & Sound',
        date: '2026-02-22',
        time: '7:30 PM',
        venue: dummyVenues[3],
        maxAttendees: 6,
        currentAttendees: 1,
        attendeeProfiles: dummyAttendees.slice(0, 1),
        tags: [Interest.MUSIC, Interest.ARTS],
        isPrivate: false,
    },
    {
        id: 'event_5',
        name: 'Foodie Adventure',
        description: 'For those who love to eat! Share recipes, restaurant recommendations, and culinary adventures. Dietary restrictions accommodated.',
        theme: 'Food & Cooking',
        date: '2026-02-25',
        time: '6:00 PM',
        venue: dummyVenues[0],
        maxAttendees: 6,
        currentAttendees: 5,
        attendeeProfiles: dummyAttendees,
        tags: [Interest.FOOD, Interest.TRAVEL],
        isPrivate: false,
    },
    {
        id: 'event_6',
        name: 'Private Community Gathering',
        description: 'An intimate, invite-only gathering for trans community members. Safe space to share experiences and build meaningful connections.',
        theme: 'Community Building',
        date: '2026-02-27',
        time: '5:00 PM',
        venue: dummyVenues[4],
        maxAttendees: 6,
        currentAttendees: 2,
        attendeeProfiles: dummyAttendees.slice(0, 2),
        tags: [Interest.ACTIVISM],
        isPrivate: true,
    },
    {
        id: 'event_7',
        name: 'Outdoor Enthusiasts Dinner',
        description: 'Love hiking, camping, or just being in nature? Connect with fellow outdoor lovers and plan future adventures together.',
        theme: 'Nature & Outdoors',
        date: '2026-03-01',
        time: '6:30 PM',
        venue: dummyVenues[2],
        maxAttendees: 6,
        currentAttendees: 3,
        attendeeProfiles: dummyAttendees,
        tags: [Interest.NATURE, Interest.SPORTS, Interest.TRAVEL],
        isPrivate: false,
    },
    {
        id: 'event_8',
        name: 'Book Club Dinner',
        description: 'Discuss your current reads, share book recommendations, and enjoy thoughtful conversation with fellow bibliophiles.',
        theme: 'Reading & Literature',
        date: '2026-03-05',
        time: '7:00 PM',
        venue: dummyVenues[1],
        maxAttendees: 6,
        currentAttendees: 4,
        attendeeProfiles: dummyAttendees,
        tags: [Interest.READING, Interest.ARTS],
        isPrivate: false,
    },
    {
        id: 'event_9',
        name: 'Fashion & Style Night',
        description: 'Express yourself! Share fashion tips, discuss personal style, and celebrate self-expression through clothing and beauty.',
        theme: 'Fashion & Beauty',
        date: '2026-03-08',
        time: '7:30 PM',
        venue: dummyVenues[3],
        maxAttendees: 6,
        currentAttendees: 2,
        attendeeProfiles: dummyAttendees.slice(0, 2),
        tags: [Interest.FASHION, Interest.ARTS],
        isPrivate: false,
    },
    {
        id: 'event_10',
        name: 'Gaming & Geek Culture',
        description: 'Gamers unite! Discuss your favorite games, share gaming stories, and connect with fellow geeks over dinner.',
        theme: 'Gaming & Pop Culture',
        date: '2026-03-12',
        time: '6:00 PM',
        venue: dummyVenues[0],
        maxAttendees: 6,
        currentAttendees: 3,
        attendeeProfiles: dummyAttendees,
        tags: [Interest.GAMING, Interest.TECHNOLOGY, Interest.FILM],
        isPrivate: false,
    },
];

/**
 * EventsService - Manages events data and operations
 */
class EventsService {
    /**
     * Get all events
     */
    async getAllEvents(): Promise<Event[]> {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 500));
        return dummyEvents;
    }

    /**
     * Get event by ID
     */
    async getEventById(eventId: string): Promise<Event | null> {
        await new Promise(resolve => setTimeout(resolve, 300));
        return dummyEvents.find(event => event.id === eventId) || null;
    }

    /**
     * Filter events by interest tags
     */
    async filterEventsByInterests(interests: Interest[]): Promise<Event[]> {
        await new Promise(resolve => setTimeout(resolve, 300));
        return dummyEvents.filter(event =>
            event.tags.some(tag => interests.includes(tag)),
        );
    }

    /**
     * Calculate compatibility score based on user interests
     * Simple algorithm: percentage of matching interests
     */
    calculateCompatibilityScore(
        userInterests: Interest[],
        eventTags: Interest[],
    ): number {
        if (userInterests.length === 0) return 0;

        const matchingInterests = eventTags.filter(tag =>
            userInterests.includes(tag),
        );
        const score = (matchingInterests.length / userInterests.length) * 100;
        return Math.round(score);
    }

    /**
     * Get events with compatibility scores
     */
    async getEventsWithScores(userInterests: Interest[]): Promise<Event[]> {
        const events = await this.getAllEvents();
        return events.map(event => ({
            ...event,
            compatibilityScore: this.calculateCompatibilityScore(
                userInterests,
                event.tags,
            ),
        })).sort((a, b) => (b.compatibilityScore || 0) - (a.compatibilityScore || 0));
    }

    /**
     * Join an event (dummy implementation)
     */
    async joinEvent(eventId: string): Promise<{ success: boolean; error?: string }> {
        await new Promise(resolve => setTimeout(resolve, 500));

        const event = dummyEvents.find(e => e.id === eventId);
        if (!event) {
            return { success: false, error: 'Event not found' };
        }

        if (event.currentAttendees >= event.maxAttendees) {
            return { success: false, error: 'Event is full' };
        }

        // In a real app, this would update the backend
        event.currentAttendees += 1;
        console.log(`[EVENTS] Joined event: ${event.name}`);
        return { success: true };
    }
}

export default new EventsService();
