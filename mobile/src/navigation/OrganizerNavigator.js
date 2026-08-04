import BrowseStaffScreen from '../screens/organizer/BrowseStaffScreen';
import SettingsScreen from '../screens/settings/SettingsScreen';
import NotificationsScreen from '../screens/common/NotificationsScreen';
import { theme } from '../theme';
import { TouchableOpacity, View } from 'react-native';

const Tab = createBottomTabNavigator();

export default function OrganizerNavigator() {
    return (
        <Tab.Navigator
            screenOptions={({ navigation, route }) => ({
                tabBarIcon: ({ focused, color, size }) => {
                    let iconName;

                    if (route.name === 'Dashboard') {
                        iconName = focused ? 'home' : 'home-outline';
                    } else if (route.name === 'Create Event') {
                        iconName = focused ? 'add-circle' : 'add-circle-outline';
                    } else if (route.name === 'Bookings') {
                        iconName = focused ? 'calendar' : 'calendar-outline';
                    } else if (route.name === 'Staff') {
                        iconName = focused ? 'people' : 'people-outline';
                    } else if (route.name === 'Settings') {
                        iconName = focused ? 'settings' : 'settings-outline';
                    }

                    // You can return any component that you like here!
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
            <Tab.Screen name="Dashboard" component={OrganizerHomeScreen} />
            <Tab.Screen name="Create Event" component={CreateEventScreen} />
            <Tab.Screen name="Bookings" component={BookingManagementScreen} />
            <Tab.Screen name="Staff" component={BrowseStaffScreen} />
            <Tab.Screen name="Settings" component={SettingsScreen} />
            <Tab.Screen
                name="Notifications"
                component={NotificationsScreen}
                options={{
                    tabBarButton: () => null,
                    headerRight: null, // Don't show notification icon on notification screen
                }}
            />
        </Tab.Navigator>
    );
}
tabBarIcon: ({ focused, color, size }) => {
    let iconName;

    if (route.name === 'Dashboard') {
        iconName = focused ? 'home' : 'home-outline';
    } else if (route.name === 'Create Event') {
        iconName = focused ? 'add-circle' : 'add-circle-outline';
    } else if (route.name === 'Bookings') {
        iconName = focused ? 'calendar' : 'calendar-outline';
    } else if (route.name === 'Staff') {
        iconName = focused ? 'people' : 'people-outline';
    } else if (route.name === 'Settings') {
        iconName = focused ? 'settings' : 'settings-outline';
    }

    // You can return any component that you like here!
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
            <Tab.Screen name="Dashboard" component={OrganizerHomeScreen} />
            <Tab.Screen name="Create Event" component={CreateEventScreen} />
            <Tab.Screen name="Bookings" component={BookingManagementScreen} />
            <Tab.Screen name="Staff" component={BrowseStaffScreen} />
            <Tab.Screen name="Settings" component={SettingsScreen} />
        </Tab.Navigator >
    );
}
