import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Switch,
    TouchableOpacity,
    Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../context/AuthContext';
import { theme } from '../../theme';
import { settingsAPI } from '../../services/api';

const SettingsScreen = ({ navigation }) => {
    const { user, logout } = useAuth();
    const isStaff = user?.role === 'STAFF';

    const [pushEnabled, setPushEnabled] = useState(true);
    const [emailEnabled, setEmailEnabled] = useState(true);
    const [darkMode, setDarkMode] = useState(false);

    // Staff specific
    const [isOnline, setIsOnline] = useState(true);

    const toggleSwitch = (key, value, setter) => {
        setter(value);
        // TODO: Call API to persist
        console.log(`Updated ${key} to ${value}`);
    };

    const handleLogout = () => {
        Alert.alert(
            'Logout',
            'Are you sure you want to log out?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Logout',
                    style: 'destructive',
                    onPress: () => logout()
                },
            ]
        );
    };

    const SettingItem = ({ icon, label, type = 'arrow', value, onValueChange, onPress, danger }) => (
        <TouchableOpacity
            style={styles.item}
            onPress={onPress}
            disabled={type === 'switch'}
        >
            <View style={styles.itemLeft}>
                <View style={[styles.iconContainer, danger && styles.dangerIcon]}>
                    <Ionicons name={icon} size={20} color={danger ? theme.colors.error : theme.colors.primary} />
                </View>
                <Text style={[styles.itemLabel, danger && styles.dangerText]}>{label}</Text>
            </View>

            {type === 'switch' && (
                <Switch
                    trackColor={{ false: '#767577', true: theme.colors.primary }}
                    thumbColor={value ? '#fff' : '#f4f3f4'}
                    onValueChange={onValueChange}
                    value={value}
                />
            )}

            {type === 'arrow' && (
                <Ionicons name="chevron-forward" size={20} color={theme.colors.textSecondary} />
            )}

            {type === 'text' && (
                <Text style={styles.valueText}>{value}</Text>
            )}
        </TouchableOpacity>
    );

    const SectionHeader = ({ title }) => (
        <Text style={styles.sectionHeader}>{title}</Text>
    );

    return (
        <ScrollView style={styles.container}>
            <View style={styles.header}>
                <View style={styles.avatar}>
                    <Text style={styles.avatarText}>
                        {user?.firstName?.[0] || 'U'}{user?.lastName?.[0] || ''}
                    </Text>
                </View>
                <Text style={styles.name}>{user?.firstName} {user?.lastName}</Text>
                <Text style={styles.roleBadge}>{user?.role}</Text>
            </View>

            <View style={styles.section}>
                <SectionHeader title="Account Settings" />
                <SettingItem
                    icon="person-outline"
                    label="Edit Profile"
                    onPress={() => navigation.navigate('Profile')}
                />
                <SettingItem
                    icon="lock-closed-outline"
                    label="Change Password"
                    onPress={() => Alert.alert('Coming Soon', 'Password change flow')}
                />
            </View>

            {isStaff && (
                <View style={styles.section}>
                    <SectionHeader title="Staff Preferences" />
                    <SettingItem
                        icon="radio-button-on-outline"
                        label="Available for Work"
                        type="switch"
                        value={isOnline}
                        onValueChange={(val) => toggleSwitch('isOnline', val, setIsOnline)}
                    />
                    <SettingItem
                        icon="map-outline"
                        label="Work Radius"
                        type="text"
                        value="25 km"
                        onPress={() => Alert.alert('Work Radius', 'Radius slider placeholder')}
                    />
                </View>
            )}

            <View style={styles.section}>
                <SectionHeader title="Notifications" />
                <SettingItem
                    icon="notifications-outline"
                    label="Push Notifications"
                    type="switch"
                    value={pushEnabled}
                    onValueChange={(val) => toggleSwitch('push', val, setPushEnabled)}
                />
                <SettingItem
                    icon="mail-outline"
                    label="Email Notifications"
                    type="switch"
                    value={emailEnabled}
                    onValueChange={(val) => toggleSwitch('email', val, setEmailEnabled)}
                />
            </View>

            <View style={styles.section}>
                <SectionHeader title="Support & Legal" />
                <SettingItem
                    icon="help-circle-outline"
                    label="Help & FAQ"
                    onPress={() => { }}
                />
                <SettingItem
                    icon="document-text-outline"
                    label="Terms of Service"
                    onPress={() => { }}
                />
                <SettingItem
                    icon="shield-checkmark-outline"
                    label="Privacy Policy"
                    onPress={() => { }}
                />
            </View>

            <View style={styles.section}>
                <SettingItem
                    icon="log-out-outline"
                    label="Log Out"
                    danger
                    onPress={handleLogout}
                />
            </View>

            <View style={styles.footer}>
                <Text style={styles.versionText}>Version 1.0.0</Text>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    header: {
        alignItems: 'center',
        padding: theme.spacing.xl,
        paddingBottom: theme.spacing.lg,
    },
    avatar: {
        width: 70,
        height: 70,
        borderRadius: 35,
        backgroundColor: theme.colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: theme.spacing.sm,
    },
    avatarText: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#fff',
    },
    name: {
        fontSize: 18,
        fontWeight: 'bold',
        color: theme.colors.text,
    },
    roleBadge: {
        fontSize: 12,
        color: theme.colors.textSecondary,
        backgroundColor: theme.colors.surface,
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 10,
        marginTop: 4,
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    section: {
        marginTop: theme.spacing.lg,
        paddingHorizontal: theme.spacing.md,
    },
    sectionHeader: {
        fontSize: 14,
        fontWeight: '600',
        color: theme.colors.textSecondary,
        marginBottom: theme.spacing.xs,
        marginLeft: theme.spacing.xs,
        textTransform: 'uppercase',
    },
    item: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#fff',
        padding: theme.spacing.md,
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.border,
    },
    itemLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconContainer: {
        width: 32,
        height: 32,
        borderRadius: 6,
        backgroundColor: theme.colors.surface,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: theme.spacing.md,
    },
    dangerIcon: {
        backgroundColor: '#FEE2E2', // Light red
    },
    itemLabel: {
        fontSize: 16,
        color: theme.colors.text,
    },
    dangerText: {
        color: theme.colors.error,
    },
    valueText: {
        fontSize: 16,
        color: theme.colors.textSecondary,
    },
    footer: {
        padding: theme.spacing.xl,
        alignItems: 'center',
    },
    versionText: {
        color: theme.colors.textSecondary,
        fontSize: 12,
    },
});

export default SettingsScreen;
