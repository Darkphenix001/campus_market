import React from 'react';
import {
    SafeAreaView,
    StyleSheet,
    ViewProps
} from 'react-native';

interface ScreenContainerProps extends ViewProps {
    children: React.ReactNode;
}

export default function ScreenContainer({
    children,
    style
}: ScreenContainerProps) {
    return (
        <SafeAreaView style={styles.container}>
            <SafeAreaView style={[styles.content, style]}>
                {children}
            </SafeAreaView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF'
    },
    content: {
        flex: 1,
        padding: 16
    }
});
