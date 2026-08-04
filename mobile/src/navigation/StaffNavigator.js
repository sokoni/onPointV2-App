import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { TouchableOpacity } from 'react-native';
import StaffHomeScreen from '../screens/staff/StaffHomeScreen';
import JobBoardScreen from '../screens/staff/JobBoardScreen';
import JobDetailScreen from '../screens/staff/JobDetailScreen';
import MyBookingsScreen from '../screens/staff/MyBookingsScreen';
import ProfileScreen from '../screens/staff/ProfileScreen';
import SettingsScreen from '../screens/settings/SettingsScreen';
import NotificationsScreen from '../screens/common/NotificationsScreen';
import { theme } from '../theme';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

function JobsStack() {
    return (
        <Stack.Navigator>
            <Stack.Screen name="JobBoard" component={JobBoardScreen} options={{ title: 'Find Jobs' }} />
            <Stack.Screen name="JobDetail" component={JobDetailScreen} options={{ title: 'Job Details' }} />
        </Stack.Navigator>
    );
}

function SettingsStack() {
    return (
        <Stack.Navigator>
            <Stack.Screen name="MainSettings" component={SettingsScreen} options={{ title: 'Settings' }} />
            <Stack.Screen name="Profile" component={ProfileScreen} options={{ title: 'My Profile' }} />
        </Stack.Navigator>
    );
}

export default function StaffNavigator() {
    return (
        <Tab.Navigator
            screenOptions={({ navigation, route }) => ({
                tabBarIcon: ({ focused, color, size }) => {
                    let iconName;

                    if (route.name === 'Dashboard') {
                        iconName = focused ? 'home' : 'home-outline';
                    } else if (route.name === 'Find Jobs') {
                        iconName = focused ? 'search' : 'search-outline';
                    } else if (route.name === 'My Bookings') {
                        iconName = focused ? 'calendar' : 'calendar-outline';
                    } else if (route.name === 'Settings') {
                        iconName = focused ? 'settings' : 'settings-outline';
                    }

                    return <Ionicons name={iconName} size={size} color={color} />;
                },
                tabBarActiveTintColor: theme.colors.primary,
                tabBarInactiveTintColor: theme.colors.textSecondary,
                headerShown: true,
                headerStyle: {
                    backgroundColor: theme.colors.primary,
                },
                headerTintColor: '#fff',
                headerRight: () => (
                    <TouchableOpacity onPress={() => navigation.navigate('Notifications')} style={{ marginRight: 15 }}>
                        <Ionicons name="notifications-outline" size={24} color="#fff" />
                    </TouchableOpacity>
                ),
            })}
        >
            <Tab.Screen name="Dashboard" component={StaffHomeScreen} />
            <Tab.Screen name="Find Jobs" component={JobsStack} options={{ headerShown: false }} />
            <Tab.Screen name="My Bookings" component={MyBookingsScreen} />
            <Tab.Screen
                name="Settings"
                component={SettingsStack}
                options={{
                    headerShown: false,
                    tabBarIcon: ({ focused, color, size }) => (
                        <Ionicons name={focused ? 'settings' : 'settings-outline'} size={size} color={color} />
                    )
                }}
            />
            <Tab.Screen
                name="Notifications"
                component={NotificationsScreen}
                options={{
                    tabBarButton: () => null,
                    headerRight: null,
                }}
            />
        </Tab.Navigator>
    );
}
