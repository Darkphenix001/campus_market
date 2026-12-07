import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import { AuthStackParamList } from './types';

const Stack = createNativeStackNavigator<AuthStackParamList>();

export default function AuthNavigator({ onLogin }: any) {
    return (
        <Stack.Navigator initialRouteName="Login">
            <Stack.Screen
                name="Login"
                options={{ title: 'Login' }}
            >
                {(props) => <LoginScreen {...props} onLogin={onLogin} />}
            </Stack.Screen>
            <Stack.Screen
                name="Register"
                options={{ title: 'Create Account' }}
            >
                {(props) => <RegisterScreen {...props} onRegister={onLogin} />}
            </Stack.Screen>
        </Stack.Navigator>
    );
}
