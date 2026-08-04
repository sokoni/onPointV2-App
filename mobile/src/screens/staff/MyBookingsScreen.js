import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, RefreshControl, Alert } from 'react-native';
import { bookingsAPI } from '../../services/api';
import { theme } from '../../theme';
import { useAuth } from '../../context/AuthContext';
import { format } from 'date-fns';

const BookingStatus = {
    PENDING: 'PENDING',
    ACCEPTED: 'ACCEPTED',
    REJECTED: 'REJECTED',
    COMPLETED: 'COMPLETED',
    CANCELLED: 'CANCELLED'
};

const MyBookingsScreen = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(false);
    const { user } = useAuth();

    useEffect(() => {
        if (user) {
            fetchBookings();
        }
    }, [user]);

    const fetchBookings = async () => {
        setLoading(true);
        try {
            const response = await bookingsAPI.getAll();
            setBookings(response.data);
        } catch (error) {
            console.error('Error fetching bookings:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleStatusUpdate = async (bookingId, status) => {
        try {
            await bookingsAPI.updateStatus(bookingId, { status });
            Alert.alert('Success', `Booking ${status.toLowerCase()}`);
            fetchBookings();
        } catch (error) {
            Alert.alert('Error', error.response?.data?.message || 'Failed to update booking');
        }
    };

    const handleCancel = async (bookingId) => {
        Alert.alert(
            'Cancel Booking',
            'Are you sure you want to cancel this booking?',
            [
                { text: 'No', style: 'cancel' },
                {
                    text: 'Yes',
                    onPress: async () => {
                        try {
                            await bookingsAPI.updateStatus(bookingId, { status: BookingStatus.CANCELLED });
                            Alert.alert('Success', 'Booking cancelled');
                            fetchBookings();
                        } catch (error) {
                            Alert.alert('Error', error.response?.data?.message || 'Failed to cancel booking');
                        }
                    },
                },
            ]
        );
    };

    const getStatusColor = (status) => {
        switch (status) {
            case BookingStatus.ACCEPTED: return theme.colors.success;
            case BookingStatus.REJECTED: return theme.colors.error;
            case BookingStatus.COMPLETED: return theme.colors.primary;
            case BookingStatus.CANCELLED: return theme.colors.textSecondary;
            default: return theme.colors.warning;
        }
    };

    const renderBooking = ({ item }) => (
        <View style={styles.bookingCard}>
            <Text style={styles.bookingTitle}>{item.event?.title}</Text>
            <Text style={styles.bookingDetail}>📍 {item.event?.location}</Text>
            <Text style={styles.bookingDetail}>
                📅 {item.event?.startTime && format(new Date(item.event.startTime), 'MMM dd, yyyy - HH:mm')}
            </Text>
            <Text style={styles.bookingDetail}>💰 ${item.proposedRate}/hr</Text>
            <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) }]}>
                <Text style={styles.statusText}>{item.status}</Text>
            </View>

            {item.status === 'PENDING' && (
                <View style={styles.actionRow}>
                    <TouchableOpacity
                        style={[styles.actionButton, styles.acceptButton]}
                        onPress={() => handleStatusUpdate(item.id, BookingStatus.ACCEPTED)}
                    >
                        <Text style={styles.actionText}>Accept</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.actionButton, styles.declineButton]}
                        onPress={() => handleStatusUpdate(item.id, BookingStatus.REJECTED)}
                    >
                        <Text style={styles.actionText}>Decline</Text>
                    </TouchableOpacity>
                </View>
            )}
        </View>
    );

    return (
        <View style={styles.container}>
            <FlatList
                data={bookings}
                renderItem={renderBooking}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.list}
                refreshControl={
                    <RefreshControl refreshing={loading} onRefresh={fetchBookings} tintColor={theme.colors.primary} />
                }
                ListEmptyComponent={
                    <View style={styles.emptyState}>
                        <Text style={styles.emptyText}>No bookings yet</Text>
                        <Text style={styles.emptySubtext}>Apply to events to get started!</Text>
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
    bookingCard: {
        backgroundColor: '#fff',
        borderRadius: theme.borderRadius.lg,
        padding: theme.spacing.md,
        marginBottom: theme.spacing.md,
        ...theme.shadows.md,
    },
    bookingTitle: {
        fontSize: theme.typography.h3.fontSize,
        fontWeight: theme.typography.h3.fontWeight,
        color: theme.colors.text,
        marginBottom: theme.spacing.sm,
    },
    bookingDetail: {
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
    cancelButton: {
        marginTop: theme.spacing.md,
        padding: theme.spacing.sm,
        borderWidth: 1,
        borderColor: theme.colors.error,
        borderRadius: theme.borderRadius.md,
        alignItems: 'center',
    },
    cancelText: {
        color: theme.colors.error,
        fontWeight: '600',
    },
    actionRow: {
        flexDirection: 'row',
        gap: theme.spacing.md,
        marginTop: theme.spacing.md,
    },
    actionButton: {
        flex: 1,
        padding: theme.spacing.sm,
        borderRadius: theme.borderRadius.md,
        alignItems: 'center',
    },
    acceptButton: {
        backgroundColor: theme.colors.success,
    },
    declineButton: {
        backgroundColor: theme.colors.error,
    },
    actionText: {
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
    emptySubtext: {
        fontSize: theme.typography.body.fontSize,
        fontWeight: theme.typography.body.fontWeight,
        color: theme.colors.textSecondary,
        marginTop: theme.spacing.sm,
    },
});

export default MyBookingsScreen;
