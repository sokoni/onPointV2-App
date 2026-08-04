import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, RefreshControl } from 'react-native';
import { eventsAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { theme } from '../../theme';
import { format } from 'date-fns';

const OrganizerHomeScreen = ({ navigation }) => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(false);
    const { user, logout } = useAuth(); // Ensure AuthContext exports logout, if not, check.

    useEffect(() => {
        fetchEvents();
    }, []);

    const fetchEvents = async () => {
        setLoading(true);
        try {
            const response = await eventsAPI.getMyEvents();
            setEvents(response.data);
        } catch (error) {
            console.error('Error fetching events:', error);
        } finally {
            setLoading(false);
        }
    };

    const renderEvent = ({ item }) => (
        <View style={styles.eventCard}>
            <Text style={styles.eventTitle}>{item.title}</Text>
            <Text style={styles.eventDetail}>📍 {item.location}</Text>
            <Text style={styles.eventDetail}>
                📅 {format(new Date(item.startTime), 'MMM dd, yyyy - HH:mm')}
            </Text>
            <Text style={styles.eventDetail}>👥 {item.attendees} attendees</Text>
            <Text style={styles.eventDetail}>💰 ${item.baseRate}/hr</Text>
            <View style={[styles.statusBadge, { backgroundColor: item.status === 'OPEN' ? theme.colors.success : theme.colors.textSecondary }]}>
                <Text style={styles.statusText}>{item.status}</Text>
                <View style={styles.actionRow}>
                    <TouchableOpacity
                        style={styles.assignButton}
                        onPress={() => navigation.navigate('Staff', { eventId: item.id })}
                    >
                        <Text style={styles.assignButtonText}>Assign Staff</Text>
                    </TouchableOpacity>
                </View>
            </View>
            );

            return (
            <View style={styles.container}>
                <View style={styles.header}>
                    <Text style={styles.greeting}>Welcome, {user?.firstName || 'Organizer'}!</Text>
                    <TouchableOpacity onPress={logout} style={styles.logoutButton}>
                        <Text style={styles.logoutText}>Logout</Text>
                    </TouchableOpacity>
                </View>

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
                            <Text style={styles.emptyText}>No events yet</Text>
                            <Text style={styles.emptySubtext}>Create your first event to get started!</Text>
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
            header: {
                flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: theme.spacing.md,
            backgroundColor: theme.colors.surface,
    },
            greeting: {
                fontSize: theme.typography.h3.fontSize,
            fontWeight: theme.typography.h3.fontWeight,
            color: theme.colors.text,
    },
            logoutButton: {
                padding: theme.spacing.sm,
    },
            logoutText: {
                color: theme.colors.primary,
            fontWeight: '600',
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
            marginBottom: theme.spacing.sm,
    },
            eventDetail: {
                fontSize: theme.typography.bodySmall.fontSize,
            fontWeight: theme.typography.bodySmall.fontWeight,
            color: theme.colors.textSecondary,
            marginBottom: theme.spacing.xs,
    },
            statusBadge: {
                alignSelf: 'flex-start',
            paddingHorizontal: theme.spacing.sm,
            paddingVertical: 4,
            borderRadius: theme.borderRadius.sm,
            marginTop: theme.spacing.sm,
    },
            statusText: {
                color: '#fff',
            fontSize: 12,
            fontWeight: '600',
    },
            emptyState: {
                alignItems: 'center',
            marginTop: theme.spacing.xxl,
    },
            const styles = StyleSheet.create({
                container: {
                flex: 1,
            backgroundColor: theme.colors.background,
    },
            header: {
                flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: theme.spacing.md,
            backgroundColor: theme.colors.surface,
    },
            greeting: {
                fontSize: theme.typography.h3.fontSize,
            fontWeight: theme.typography.h3.fontWeight,
            color: theme.colors.text,
    },
            logoutButton: {
                padding: theme.spacing.sm,
    },
            logoutText: {
                color: theme.colors.primary,
            fontWeight: '600',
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
            marginBottom: theme.spacing.sm,
    },
            eventDetail: {
                fontSize: theme.typography.bodySmall.fontSize,
            fontWeight: theme.typography.bodySmall.fontWeight,
            color: theme.colors.textSecondary,
            marginBottom: theme.spacing.xs,
    },
            statusBadge: {
                alignSelf: 'flex-start',
            paddingHorizontal: theme.spacing.sm,
            paddingVertical: 4,
            borderRadius: theme.borderRadius.sm,
            marginTop: theme.spacing.sm,
    },
            statusText: {
                color: '#fff',
            fontSize: 12,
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
            emptySubtext: {
                fontSize: theme.typography.body.fontSize,
            fontWeight: theme.typography.body.fontWeight,
            color: theme.colors.textSecondary,
            marginTop: theme.spacing.sm,
    },
            actionRow: {
                marginTop: theme.spacing.md,
            flexDirection: 'row',
            justifyContent: 'flex-end',
    },
            assignButton: {
                backgroundColor: theme.colors.primary,
            paddingHorizontal: theme.spacing.md,
            paddingVertical: 8,
            borderRadius: theme.borderRadius.sm,
    },
            assignButtonText: {
                color: '#fff',
            fontSize: 14,
            fontWeight: '600',
    },
});

            export default OrganizerHomeScreen;
