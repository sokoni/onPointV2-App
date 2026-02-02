import React from 'react';
import { View, ActivityIndicator } from 'react-native';
import { useAuth } from '../context/AuthContext';
import AuthNavigator from './AuthNavigatorNew';
import OrganizerNavigator from './OrganizerNavigator';
import StaffNavigator from './StaffNavigator';
import { theme } from '../theme';

export default function RootNavigator() {
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size="large" color={theme.colors.primary} />
            </View>
        );
    }

    // If user is not logged in, show Auth flow
    if (!user) {
        return <AuthNavigator />;
    }

    // Role-based routing
    return user.role === 'ORGANIZER' ? <OrganizerNavigator /> : <StaffNavigator />;
}
