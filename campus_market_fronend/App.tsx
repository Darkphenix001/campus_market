import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import RootNavigator from './src/navigation/RootNavigator';

export default function App() {
    const [authenticated, setAuthenticated] = useState(false);
    const [currentUser, setCurrentUser] = useState<any>(null);

    const handleLogin = (user: any) => {
        setCurrentUser(user);
        setAuthenticated(true);
    };

    return (
        <>
            <StatusBar style="auto" />
            <RootNavigator
                authenticated={authenticated}
                onLogin={handleLogin}
            />
        </>
    );
}
