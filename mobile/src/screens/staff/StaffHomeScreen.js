import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, RefreshControl, TouchableOpacity } from 'react-native';
import { eventsAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { theme } from '../../theme';
import { format } from 'date-fns';

const StaffHomeScreen = () => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(false);
    const { user, logout } = useAuth(); // Ensure AuthContext exports logout

    useEffect(() => {
        fetchEvents();
    }, []);

    const fetchEvents = async () => {
        setLoading(true);
        try {
            const response = await eventsAPI.getAll();
            setEvents(response.data.slice(0, 5)); // Show top 5 available events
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
            <Text style={styles.eventDetail}>💰 ${item.baseRate}/hr</Text>
            <Text style={styles.eventDetail}>🎯 {item.eventType}</Text>
        </View>
    );

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <View>
                    <Text style={styles.greeting}>Welcome, {user?.firstName || 'Staff'}!</Text>
                    <Text style={styles.subGreeting}>Find your next gig</Text>
                </View>
                <TouchableOpacity onPress={logout} style={styles.logoutButton}>
                    <Text style={styles.logoutText}>Logout</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.statsContainer}>
                <View style={styles.statCard}>
                    <Text style={styles.statValue}>⭐ {user?.staffProfile?.rating.toFixed(1) || 'N/A'}</Text>
                    <Text style={styles.statLabel}>Rating</Text>
                </View>
                <View style={styles.statCard}>
                    <Text style={styles.statValue}>{user?.staffProfile?.totalReviews || 0}</Text>
                    <Text style={styles.statLabel}>Reviews</Text>
                </View>
                <View style={styles.statCard}>
                    <Text style={styles.statValue}>${user?.staffProfile?.hourlyRate || 0}</Text>
                    <Text style={styles.statLabel}>Rate/hr</Text>
                </View>
            </View>

            <Text style={styles.sectionTitle}>Available Events</Text>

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
    subGreeting: {
        fontSize: theme.typography.bodySmall.fontSize,
        fontWeight: theme.typography.bodySmall.fontWeight,
        color: theme.colors.textSecondary,
    },
    logoutButton: {
        padding: theme.spacing.sm,
    },
    logoutText: {
        color: theme.colors.primary,
        fontWeight: '600',
    },
    statsContainer: {
        flexDirection: 'row',
        padding: theme.spacing.md,
        gap: theme.spacing.sm,
    },
    statCard: {
        flex: 1,
        backgroundColor: '#fff',
        borderRadius: theme.borderRadius.md,
        padding: theme.spacing.md,
        alignItems: 'center',
        ...theme.shadows.sm,
    },
    statValue: {
        fontSize: theme.typography.h2.fontSize,
        fontWeight: theme.typography.h2.fontWeight,
        color: theme.colors.primary,
    },
    statLabel: {
        fontSize: theme.typography.caption.fontSize,
        fontWeight: theme.typography.caption.fontWeight,
        color: theme.colors.textSecondary,
        marginTop: theme.spacing.xs,
    },
    sectionTitle: {
        fontSize: theme.typography.h3.fontSize,
        fontWeight: theme.typography.h3.fontWeight,
        color: theme.colors.text,
        paddingHorizontal: theme.spacing.md,
        marginBottom: theme.spacing.sm,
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

export default StaffHomeScreen;
