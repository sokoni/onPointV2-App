import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    Alert,
} from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { usersAPI } from '../../services/api';
import { theme } from '../../theme';

const ProfileScreen = () => {
    const { user, logout } = useAuth();
    const [editing, setEditing] = useState(false);
    const [formData, setFormData] = useState({
        bio: user?.staffProfile?.bio || '',
        hourlyRate: user?.staffProfile?.hourlyRate?.toString() || '',
        yearsOfExperience: user?.staffProfile?.yearsOfExperience?.toString() || '',
        skills: user?.staffProfile?.skills?.join(', ') || '',
        certifications: user?.staffProfile?.certifications?.join(', ') || '',
    });

    useEffect(() => {
        if (user) {
            setFormData({
                bio: user?.staffProfile?.bio || 'Experienced event professional ready to work.',
                hourlyRate: user?.staffProfile?.hourlyRate?.toString() || '25',
                yearsOfExperience: user?.staffProfile?.yearsOfExperience?.toString() || '3',
                skills: user?.staffProfile?.skills?.join(', ') || 'Security, Crowd Control',
                certifications: user?.staffProfile?.certifications?.join(', ') || 'SIA Badge',
            });
        }
    }, [user]);

    const handleSave = async () => {
        try {
            await usersAPI.updateStaffProfile({
                bio: formData.bio,
                hourlyRate: parseFloat(formData.hourlyRate),
                yearsOfExperience: parseInt(formData.yearsOfExperience),
                skills: formData.skills.split(',').map(s => s.trim()).filter(s => s),
                certifications: formData.certifications.split(',').map(c => c.trim()).filter(c => c),
            });
            Alert.alert('Success', 'Profile updated successfully!');
            setEditing(false);
        } catch (error) {
            Alert.alert('Error', error.response?.data?.message || 'Failed to update profile');
        }
    };

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            <View style={styles.header}>
                <View style={styles.avatar}>
                    <Text style={styles.avatarText}>
                        {user?.firstName?.[0] || 'U'}{user?.lastName?.[0] || ''}
                    </Text>
                </View>
                <Text style={styles.name}>{user?.firstName} {user?.lastName}</Text>
                <Text style={styles.email}>{user?.email}</Text>
            </View>

            <View style={styles.statsContainer}>
                <View style={styles.statCard}>
                    <Text style={styles.statValue}>⭐ {user?.staffProfile?.rating?.toFixed(1) || 'N/A'}</Text>
                    <Text style={styles.statLabel}>Rating</Text>
                </View>
                <View style={styles.statCard}>
                    <Text style={styles.statValue}>{user?.staffProfile?.totalReviews || 0}</Text>
                    <Text style={styles.statLabel}>Reviews</Text>
                </View>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Professional Information</Text>

                {editing ? (
                    <>
                        <Text style={styles.label}>Bio</Text>
                        <TextInput
                            style={[styles.input, styles.textArea]}
                            placeholder="Tell us about yourself..."
                            value={formData.bio}
                            onChangeText={(text) => setFormData({ ...formData, bio: text })}
                            multiline
                            numberOfLines={4}
                        />

                        <Text style={styles.label}>Hourly Rate ($)</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="25"
                            value={formData.hourlyRate}
                            onChangeText={(text) => setFormData({ ...formData, hourlyRate: text })}
                            keyboardType="numeric"
                        />

                        <Text style={styles.label}>Years of Experience</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="5"
                            value={formData.yearsOfExperience}
                            onChangeText={(text) => setFormData({ ...formData, yearsOfExperience: text })}
                            keyboardType="numeric"
                        />

                        <Text style={styles.label}>Skills (comma-separated)</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Security, Event Management, First Aid"
                            value={formData.skills}
                            onChangeText={(text) => setFormData({ ...formData, skills: text })}
                        />

                        <Text style={styles.label}>Certifications (comma-separated)</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="CPR Certified, Security License"
                            value={formData.certifications}
                            onChangeText={(text) => setFormData({ ...formData, certifications: text })}
                        />

                        <View style={styles.buttonRow}>
                            <TouchableOpacity
                                style={[styles.button, styles.cancelButton]}
                                onPress={() => setEditing(false)}
                            >
                                <Text style={styles.cancelButtonText}>Cancel</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={[styles.button, styles.saveButton]}
                                onPress={handleSave}
                            >
                                <Text style={styles.saveButtonText}>Save</Text>
                            </TouchableOpacity>
                        </View>
                    </>
                ) : (
                    <>
                        {formData.bio && (
                            <View style={styles.infoItem}>
                                <Text style={styles.infoLabel}>Bio</Text>
                                <Text style={styles.infoValue}>{formData.bio}</Text>
                            </View>
                        )}

                        <View style={styles.infoItem}>
                            <Text style={styles.infoLabel}>Hourly Rate</Text>
                            <Text style={styles.infoValue}>${formData.hourlyRate || 0}/hr</Text>
                        </View>

                        <View style={styles.infoItem}>
                            <Text style={styles.infoLabel}>Experience</Text>
                            <Text style={styles.infoValue}>{formData.yearsOfExperience || 0} years</Text>
                        </View>

                        {formData.skills && (
                            <View style={styles.infoItem}>
                                <Text style={styles.infoLabel}>Skills</Text>
                                <View style={styles.skillsContainer}>
                                    {formData.skills.split(',').map((skill, index) => (
                                        <View key={index} style={styles.skillBadge}>
                                            <Text style={styles.skillText}>{skill.trim()}</Text>
                                        </View>
                                    ))}
                                </View>
                            </View>
                        )}

                        <TouchableOpacity
                            style={styles.editButton}
                            onPress={() => setEditing(true)}
                        >
                            <Text style={styles.editButtonText}>Edit Profile</Text>
                        </TouchableOpacity>
                    </>
                )}
            </View>

            <TouchableOpacity style={styles.logoutButton} onPress={logout}>
                <Text style={styles.logoutButtonText}>Logout</Text>
            </TouchableOpacity>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    content: {
        padding: theme.spacing.md,
    },
    header: {
        alignItems: 'center',
        marginBottom: theme.spacing.lg,
    },
    avatar: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: theme.colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: theme.spacing.sm,
    },
    avatarText: {
        fontSize: theme.typography.h1.fontSize,
        fontWeight: theme.typography.h1.fontWeight,
        color: '#fff',
    },
    name: {
        fontSize: theme.typography.h2.fontSize,
        fontWeight: theme.typography.h2.fontWeight,
        color: theme.colors.text,
    },
    email: {
        fontSize: theme.typography.body.fontSize,
        color: theme.colors.textSecondary,
    },
    statsContainer: {
        flexDirection: 'row',
        gap: theme.spacing.sm,
        marginBottom: theme.spacing.lg,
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
        color: theme.colors.textSecondary,
        marginTop: theme.spacing.xs,
    },
    section: {
        backgroundColor: '#fff',
        borderRadius: theme.borderRadius.lg,
        padding: theme.spacing.md,
        marginBottom: theme.spacing.md,
        ...theme.shadows.sm,
    },
    sectionTitle: {
        fontSize: theme.typography.h3.fontSize,
        fontWeight: theme.typography.h3.fontWeight,
        color: theme.colors.text,
        marginBottom: theme.spacing.md,
    },
    infoItem: {
        marginBottom: theme.spacing.md,
    },
    infoLabel: {
        fontSize: theme.typography.bodySmall.fontSize,
        color: theme.colors.textSecondary,
        marginBottom: theme.spacing.xs,
    },
    infoValue: {
        fontSize: theme.typography.body.fontSize,
        color: theme.colors.text,
    },
    skillsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: theme.spacing.xs,
        marginTop: theme.spacing.xs,
    },
    skillBadge: {
        backgroundColor: theme.colors.primaryLight,
        paddingHorizontal: theme.spacing.sm,
        paddingVertical: 4,
        borderRadius: theme.borderRadius.sm,
    },
    skillText: {
        color: theme.colors.primaryDark,
        fontSize: 12,
        fontWeight: '600',
    },
    label: {
        fontSize: theme.typography.bodySmall.fontSize,
        color: theme.colors.text,
        marginBottom: theme.spacing.xs,
        marginTop: theme.spacing.sm,
    },
    input: {
        backgroundColor: theme.colors.surface,
        borderWidth: 1,
        borderColor: theme.colors.border,
        borderRadius: theme.borderRadius.md,
        padding: theme.spacing.md,
        marginBottom: theme.spacing.sm,
        fontSize: 16,
    },
    textArea: {
        height: 100,
        textAlignVertical: 'top',
    },
    buttonRow: {
        flexDirection: 'row',
        gap: theme.spacing.sm,
        marginTop: theme.spacing.md,
    },
    button: {
        flex: 1,
        padding: theme.spacing.md,
        borderRadius: theme.borderRadius.md,
        alignItems: 'center',
    },
    cancelButton: {
        backgroundColor: theme.colors.surface,
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    cancelButtonText: {
        color: theme.colors.text,
        fontWeight: '600',
    },
    saveButton: {
        backgroundColor: theme.colors.primary,
    },
    saveButtonText: {
        color: '#fff',
        fontWeight: '600',
    },
    editButton: {
        backgroundColor: theme.colors.primary,
        padding: theme.spacing.md,
        borderRadius: theme.borderRadius.md,
        alignItems: 'center',
        marginTop: theme.spacing.md,
    },
    editButtonText: {
        color: '#fff',
        fontWeight: '600',
    },
    logoutButton: {
        backgroundColor: theme.colors.error,
        padding: theme.spacing.md,
        borderRadius: theme.borderRadius.md,
        alignItems: 'center',
        marginBottom: theme.spacing.xl,
    },
    logoutButtonText: {
        color: '#fff',
        fontWeight: '600',
    },
});

export default ProfileScreen;
