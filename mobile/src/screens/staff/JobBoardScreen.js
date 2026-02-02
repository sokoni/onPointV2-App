import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, RefreshControl, Alert } from 'react-native';
// import { eventsAPI, bookingsAPI } from '../../services/api';
import { theme } from '../../theme';
import { format } from 'date-fns';

const MOCK_EVENTS = [
    {
        id: '1',
        title: 'Security Guard needed',
        description: 'Night shift security for a private event.',
        location: 'Downtown',
        startTime: new Date().toISOString(),
        endTime: new Date(new Date().getTime() + 4 * 60 * 60 * 1000).toISOString(),
        attendees: 50,
        baseRate: 25,
        eventType: 'Private Party',
        requirements: ['SIA Badge', 'Black Suit'],
    },
    {
        id: '2',
        title: 'Bartender for Wedding',
        description: 'Experienced bartender needed for a wedding reception.',
        location: 'West End',
        startTime: new Date(new Date().getTime() + 24 * 60 * 60 * 1000).toISOString(),
        endTime: new Date(new Date().getTime() + 30 * 60 * 60 * 1000).toISOString(),
        attendees: 150,
        baseRate: 30,
        eventType: 'Wedding',
        requirements: ['Mixology Experience'],
    }
];

const JobBoardScreen = ({ navigation }) => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchEvents();
    }, []);

    const fetchEvents = async () => {
        setLoading(true);
        try {
            // const response = await eventsAPI.getAll();
            // setEvents(response.data);
            setTimeout(() => {
                setEvents(MOCK_EVENTS);
                setLoading(false);
            }, 1000);
        } catch (error) {
            console.error('Error fetching events:', error);
            setLoading(false);
        }
    };

    const handleApply = async (eventId, baseRate) => {
        try {
            // await bookingsAPI.create({
            //     eventId,
            //     proposedRate: baseRate,
            //     staffNotes: 'Looking forward to working this event!',
            // });
            console.log(`Applied to event ${eventId} at rate ${baseRate}`);
            Alert.alert('Success', 'Booking request sent!');
            fetchEvents();
        } catch (error) {
            Alert.alert('Error', error.response?.data?.message || 'Failed to apply');
        }
    };

    const renderEvent = ({ item }) => (
        <View style={styles.eventCard}>
            <Text style={styles.eventTitle}>{item.title}</Text>
            <Text style={styles.eventDescription}>{item.description}</Text>
            <Text style={styles.eventDetail}>📍 {item.location}</Text>
            <Text style={styles.eventDetail}>
                📅 {format(new Date(item.startTime), 'MMM dd, yyyy')}
            </Text>
            <Text style={styles.eventDetail}>
                ⏰ {format(new Date(item.startTime), 'HH:mm')} - {format(new Date(item.endTime), 'HH:mm')}
            </Text>
            <Text style={styles.eventDetail}>👥 {item.attendees} attendees</Text>
            <Text style={styles.eventDetail}>💰 ${item.baseRate}/hr</Text>
            <Text style={styles.eventDetail}>🎯 {item.eventType}</Text>

            {item.requirements && item.requirements.length > 0 && (
                <View style={styles.requirementsContainer}>
                    <Text style={styles.requirementsTitle}>Requirements:</Text>
                    {item.requirements.map((req, index) => (
                        <Text key={index} style={styles.requirement}>• {req}</Text>
                    ))}
                </View>
            )}

            <TouchableOpacity
                style={styles.applyButton}
                onPress={() => handleApply(item.id, item.baseRate)}
            >
                <Text style={styles.applyButtonText}>Apply Now</Text>
            </TouchableOpacity>
        </View>
    );

    return (
        <View style={styles.container}>
            <FlatList
                data={events}
                renderItem={renderEvent}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.list}
                refreshControl={
                    <RefreshControl refreshing={loading} onRefresh={fetchEvents} tintColor={theme.colors.primary} />
                }
                ListEmptyComponent={
                    <View style={styles.emptyState}>
                        <Text style={styles.emptyText}>No events available</Text>
                    </View>
                }
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    list: {
        padding: theme.spacing.md,
    },
    eventCard: {
        backgroundColor: '#fff',
        borderRadius: theme.borderRadius.lg,
        padding: theme.spacing.md,
        marginBottom: theme.spacing.md,
        ...theme.shadows.md,
    },
    eventTitle: {
        fontSize: theme.typography.h3.fontSize,
        fontWeight: theme.typography.h3.fontWeight,
        color: theme.colors.text,
        marginBottom: theme.spacing.xs,
    },
    eventDescription: {
        fontSize: theme.typography.body.fontSize,
        fontWeight: theme.typography.body.fontWeight,
        color: theme.colors.textSecondary,
        marginBottom: theme.spacing.sm,
    },
    eventDetail: {
        fontSize: theme.typography.bodySmall.fontSize,
        fontWeight: theme.typography.bodySmall.fontWeight,
        color: theme.colors.textSecondary,
        marginBottom: theme.spacing.xs,
    },
    requirementsContainer: {
        marginTop: theme.spacing.sm,
        padding: theme.spacing.sm,
        backgroundColor: theme.colors.surface,
        borderRadius: theme.borderRadius.sm,
    },
    requirementsTitle: {
        fontSize: theme.typography.bodySmall.fontSize,
        fontWeight: '600',
        color: theme.colors.text,
        marginBottom: theme.spacing.xs,
    },
    requirement: {
        fontSize: theme.typography.bodySmall.fontSize,
        fontWeight: theme.typography.bodySmall.fontWeight,
        color: theme.colors.textSecondary,
    },
    applyButton: {
        backgroundColor: theme.colors.primary,
        padding: theme.spacing.md,
        borderRadius: theme.borderRadius.md,
        alignItems: 'center',
        marginTop: theme.spacing.md,
    },
    applyButtonText: {
        color: '#fff',
        fontWeight: '600',
    },
    emptyState: {
        alignItems: 'center',
        marginTop: theme.spacing.xxl,
    },
    emptyText: {
        fontSize: theme.typography.h3.fontSize,
        fontWeight: theme.typography.h3.fontWeight,
        color: theme.colors.textSecondary,
    },
});

export default JobBoardScreen;
