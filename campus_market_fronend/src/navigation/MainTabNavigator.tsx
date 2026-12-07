import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/HomeScreen';
import FavouritesScreen from '../screens/FavouritesScreen';
import CreateListingScreen from '../screens/CreateListingScreen';
import MyListingsScreen from '../screens/MyListingsScreen';
import { MainTabParamList } from './types';

const Tab = createBottomTabNavigator<MainTabParamList>();

export default function MainTabNavigator() {
    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: true,
                tabBarActiveTintColor: '#2563EB'
            }}
        >
            <Tab.Screen
                name="Home"
                component={HomeScreen}
            />
            <Tab.Screen
                name="Favourites"
                component={FavouritesScreen}
            />
            <Tab.Screen
                name="CreateListing"
                component={CreateListingScreen}
                options={{ title: 'Sell' }}
            />
            <Tab.Screen
                name="MyListings"
                component={MyListingsScreen}
                options={{ title: 'My Listings' }}
            />
        </Tab.Navigator>
    );
}
