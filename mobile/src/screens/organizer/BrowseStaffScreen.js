import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, RefreshControl } from 'react-native';
import { usersAPI } from '../../services/api';
import { theme } from '../../theme';

const BrowseStaffScreen = () => {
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

    const renderStaff = ({ item }) => (
        <View style={styles.staffCard}>
            <Text style={styles.staffName}>{item.firstName} {item.lastName}</Text>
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
    staffName: {
        fontSize: theme.typography.h3.fontSize,
        fontWeight: theme.typography.h3.fontWeight,
        color: theme.colors.text,
        marginBottom: theme.spacing.sm,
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
