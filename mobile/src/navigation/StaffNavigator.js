import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import StaffHomeScreen from '../screens/staff/StaffHomeScreen';
import JobBoardScreen from '../screens/staff/JobBoardScreen';
import JobDetailScreen from '../screens/staff/JobDetailScreen';
import MyBookingsScreen from '../screens/staff/MyBookingsScreen';
import ProfileScreen from '../screens/staff/ProfileScreen';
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

export default function StaffNavigator() {
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                tabBarIcon: ({ focused, color, size }) => {
                    let iconName;

                    if (route.name === 'Dashboard') {
                        iconName = focused ? 'home' : 'home-outline';
                    } else if (route.name === 'Find Jobs') {
                        iconName = focused ? 'search' : 'search-outline';
                    } else if (route.name === 'My Bookings') {
                        iconName = focused ? 'calendar' : 'calendar-outline';
                    } else if (route.name === 'Profile') {
                        iconName = focused ? 'person' : 'person-outline';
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
            })}
        >
            <Tab.Screen name="Dashboard" component={StaffHomeScreen} />
            <Tab.Screen name="Find Jobs" component={JobsStack} options={{ headerShown: false }} />
            <Tab.Screen name="My Bookings" component={MyBookingsScreen} />
            <Tab.Screen name="Profile" component={ProfileScreen} />
        </Tab.Navigator>
    );
}
