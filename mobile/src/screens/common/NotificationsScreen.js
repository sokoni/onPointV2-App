import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, RefreshControl, TouchableOpacity } from 'react-native';
import { notificationsAPI } from '../../services/api'; // Ensure this is exported in api.js
import { theme } from '../../theme';
import { useAuth } from '../../context/AuthContext';
import { format } from 'date-fns';
import { Ionicons } from '@expo/vector-icons';

const NotificationsScreen = ({ navigation }) => {
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(false);
    const { user } = useAuth();

    useEffect(() => {
        if (user) {
            fetchNotifications();
        }
    }, [user]);

    const fetchNotifications = async () => {
        setLoading(true);
        try {
            const response = await notificationsAPI.getNotifications();
            setNotifications(response.data);
        } catch (error) {
            console.error('Error fetching notifications:', error);
        } finally {
            setLoading(false);
        }
    };

    const handlePress = async (notification) => {
        if (!notification.isRead) {
            try {
                await notificationsAPI.markAsRead(notification.id);
                // Update local state to show read
                setNotifications(prev => prev.map(n => n.id === notification.id ? { ...n, isRead: true } : n));
            } catch (error) {
                console.error('Error marking as read:', error);
            }
        }

        // Navigate based on type
        if (notification.type === 'ASSIGNMENT' && notification.relatedId) {
            // Navigate to Booking details or MyBookings
            navigation.navigate('My Bookings'); // Or specific detail screen if available
        }
    };

    const renderNotification = ({ item }) => (
        <TouchableOpacity
            style={[styles.card, !item.isRead && styles.unreadCard]}
            onPress={() => handlePress(item)}
        >
            <View style={styles.iconContainer}>
                <Ionicons
                    name={item.type === 'ASSIGNMENT' ? 'calendar' : 'notifications'}
                    size={24}
                    color={theme.colors.primary}
                />
            </View>
            <View style={styles.content}>
                <Text style={[styles.title, !item.isRead && styles.unreadText]}>{item.title}</Text>
                <Text style={styles.message}>{item.message}</Text>
                <Text style={styles.time}>{format(new Date(item.createdAt), 'MMM dd, HH:mm')}</Text>
            </View>
            {!item.isRead && <View style={styles.dot} />}
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <FlatList
                data={notifications}
                renderItem={renderNotification}
                keyExtractor={(item) => item.id.toString()}
                contentContainerStyle={styles.list}
                refreshControl={
                    <RefreshControl refreshing={loading} onRefresh={fetchNotifications} tintColor={theme.colors.primary} />
                }
                ListEmptyComponent={
                    <View style={styles.emptyState}>
                        <Text style={styles.emptyText}>No notifications</Text>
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
    card: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        padding: theme.spacing.md,
        borderRadius: theme.borderRadius.md,
        marginBottom: theme.spacing.sm,
        alignItems: 'center',
        ...theme.shadows.sm,
    },
    unreadCard: {
        backgroundColor: theme.colors.surface, // Slightly different 
        borderLeftWidth: 4,
        borderLeftColor: theme.colors.primary,
    },
    iconContainer: {
        marginRight: theme.spacing.md,
    },
    content: {
        flex: 1,
    },
    title: {
        fontSize: 16,
        fontWeight: '600',
        color: theme.colors.text,
        marginBottom: 4,
    },
    unreadText: {
        fontWeight: 'bold',
    },
    message: {
        fontSize: 14,
        color: theme.colors.textSecondary,
        marginBottom: 4,
    },
    time: {
        fontSize: 12,
        color: theme.colors.textSecondary,
    },
    dot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: theme.colors.primary,
        marginLeft: theme.spacing.sm,
    },
    emptyState: {
        alignItems: 'center',
        marginTop: theme.spacing.xxl,
    },
    emptyText: {
        fontSize: 16,
        color: theme.colors.textSecondary,
    },
});

export default NotificationsScreen;
