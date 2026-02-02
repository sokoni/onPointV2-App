import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, RefreshControl, Alert } from 'react-native';
import { bookingsAPI } from '../../services/api';
import { theme } from '../../theme';
import { useAuth } from '../../context/AuthContext';

// Mock Enum
const BookingStatus = {
    PENDING: 'PENDING',
    ACCEPTED: 'ACCEPTED',
    REJECTED: 'REJECTED',
    COMPLETED: 'COMPLETED',
    CANCELLED: 'CANCELLED'
};

const BookingManagementScreen = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(false);
    const { user } = useAuth();

    useEffect(() => {
        fetchBookings();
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

    const handleUpdateStatus = async (bookingId, status) => {
        try {
            await bookingsAPI.updateStatus(bookingId, { status });
            Alert.alert('Success', `Booking ${status.toLowerCase()}`);
            fetchBookings();
        } catch (error) {
            Alert.alert('Error', error.response?.data?.message || 'Failed to update booking');
        }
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
            <Text style={styles.bookingDetail}>
                Staff: {item.staff?.firstName} {item.staff?.lastName}
            </Text>
            <Text style={styles.bookingDetail}>Rate: ${item.proposedRate}/hr</Text>
            <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) }]}>
                <Text style={styles.statusText}>{item.status}</Text>
            </View>

            {item.status === 'PENDING' && (
                <View style={styles.actions}>
                    <TouchableOpacity
                        style={[styles.actionButton, { backgroundColor: theme.colors.success }]}
                        onPress={() => handleUpdateStatus(item.id, BookingStatus.ACCEPTED)}
                    >
                        <Text style={styles.actionText}>Accept</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.actionButton, { backgroundColor: theme.colors.error }]}
                        onPress={() => handleUpdateStatus(item.id, BookingStatus.REJECTED)}
                    >
                        <Text style={styles.actionText}>Reject</Text>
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
    actions: {
        flexDirection: 'row',
        marginTop: theme.spacing.md,
        gap: theme.spacing.sm,
    },
    actionButton: {
        flex: 1,
        padding: theme.spacing.sm,
        borderRadius: theme.borderRadius.md,
        alignItems: 'center',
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
});

export default BookingManagementScreen;
