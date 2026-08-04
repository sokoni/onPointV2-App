import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, RefreshControl, TouchableOpacity, Alert } from 'react-native';
import { usersAPI, bookingsAPI } from '../../services/api';
import { theme } from '../../theme';

const BrowseStaffScreen = ({ navigation, route }) => {
    const [staff, setStaff] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchStaff();
    }, []);

    const fetchStaff = async () => {
        setLoading(true);
        try {
            const response = await usersAPI.findStaff();
            setStaff(response.data);
        } catch (error) {
            console.error('Error fetching staff:', error);
        } finally {
            setLoading(false);
        }
    };

    const { eventId } = route.params || {};

    const handleAssign = (staff) => {
        Alert.alert(
            'Assign Staff',
            `Assign ${staff.firstName} to this event?`,
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Assign',
                    onPress: async () => {
                        try {
                            await bookingsAPI.create({
                                eventId: parseInt(eventId),
                                staffId: parseInt(staff.id),
                                role: staff.staffProfile?.skills?.[0] || 'Staff',
                                proposedRate: staff.staffProfile?.hourlyRate,
                                status: 'PENDING'
                            });
                            Alert.alert('Success', 'Staff assigned successfully');
                            navigation.goBack();
                        } catch (error) {
                            Alert.alert('Error', 'Failed to assign staff');
                        }
                    }
                }
            ]
        );
    };

    const renderStaff = ({ item }) => (
        <View style={styles.staffCard}>
            <View style={styles.headerRow}>
                <Text style={styles.staffName}>{item.firstName} {item.lastName}</Text>
                {eventId && (
                    <TouchableOpacity
                        style={styles.assignButton}
                        onPress={() => handleAssign(item)}
                    >
                        <Text style={styles.assignButtonText}>Assign</Text>
                    </TouchableOpacity>
                )}
            </View>

            <Text style={styles.staffDetail}>⭐ {item.staffProfile?.rating.toFixed(1) || 'N/A'} ({item.staffProfile?.totalReviews || 0} reviews)</Text>
            <Text style={styles.staffDetail}>💰 ${item.staffProfile?.hourlyRate}/hr</Text>
            <Text style={styles.staffDetail}>📋 {item.staffProfile?.yearsOfExperience || 0} years experience</Text>
            {item.staffProfile?.skills && item.staffProfile.skills.length > 0 && (
                <View style={styles.skillsContainer}>
                    {item.staffProfile.skills.map((skill, index) => (
                        <View key={index} style={styles.skillBadge}>
                            <Text style={styles.skillText}>{skill}</Text>
                        </View>
                    ))}
                </View>
            )}
        </View>
    );

    return (
        <View style={styles.container}>
            <FlatList
                data={staff}
                renderItem={renderStaff}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.list}
                refreshControl={
                    <RefreshControl refreshing={loading} onRefresh={fetchStaff} tintColor={theme.colors.primary} />
                }
                ListEmptyComponent={
                    <View style={styles.emptyState}>
                        <Text style={styles.emptyText}>No staff available</Text>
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
    staffCard: {
        backgroundColor: '#fff',
        borderRadius: theme.borderRadius.lg,
        padding: theme.spacing.md,
        marginBottom: theme.spacing.md,
        ...theme.shadows.md,
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: theme.spacing.sm,
    },
    staffName: {
        fontSize: theme.typography.h3.fontSize,
        fontWeight: theme.typography.h3.fontWeight,
        color: theme.colors.text,
        flex: 1,
    },
    assignButton: {
        backgroundColor: theme.colors.primary,
        paddingHorizontal: theme.spacing.md,
        paddingVertical: 6,
        borderRadius: theme.borderRadius.sm,
    },
    assignButtonText: {
        color: '#fff',
        fontSize: 12,
        fontWeight: '600',
    },
    staffDetail: {
        fontSize: theme.typography.bodySmall.fontSize,
        fontWeight: theme.typography.bodySmall.fontWeight,
        color: theme.colors.textSecondary,
        marginBottom: theme.spacing.xs,
    },
    skillsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginTop: theme.spacing.sm,
    },
    skillBadge: {
        backgroundColor: theme.colors.primaryLight,
        paddingHorizontal: theme.spacing.sm,
        paddingVertical: 4,
        borderRadius: theme.borderRadius.sm,
        marginRight: theme.spacing.xs,
        marginBottom: theme.spacing.xs,
    },
    skillText: {
        color: theme.colors.primaryDark,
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
});

export default BrowseStaffScreen;
