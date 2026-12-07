import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MainTabNavigator from './MainTabNavigator';
import ListingDetailsScreen from '../screens/ListingDetailsScreen';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';

const Stack = createNativeStackNavigator<any>();

interface RootNavigatorProps {
    authenticated: boolean;
    onLogin?: (user: any) => void;
}

export default function RootNavigator({
    authenticated,
    onLogin
}: RootNavigatorProps) {
    return (
        <NavigationContainer>
            {authenticated ? (
                <Stack.Navigator>
                    <Stack.Screen
                        name="MainTabs"
                        component={MainTabNavigator}
                        options={{ headerShown: false }}
                    />
                    <Stack.Screen
                        name="ListingDetails"
                        component={ListingDetailsScreen}
                        options={{ title: 'Listing Details' }}
                    />
                </Stack.Navigator>
            ) : (
                <Stack.Navigator>
                    <Stack.Screen
                        name="Login"
                        options={{ headerShown: false }}
                    >
                        {(props) => <LoginScreen {...props} onLogin={onLogin} />}
                    </Stack.Screen>
                    <Stack.Screen
                        name="Register"
                        options={{ title: 'Registration' }}
                    >
                        {(props) => <RegisterScreen {...props} onRegister={onLogin} />}
                    </Stack.Screen>
                </Stack.Navigator>
            )}
        </NavigationContainer>
    );
}
