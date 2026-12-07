import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import ScreenContainer from '../components/ScreenContainer';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';
import { theme } from '../theme/theme';

export default function LoginScreen({ navigation, onLogin }: any) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState<'buyer' | 'seller'>('buyer');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLogin = () => {
        if (!email.trim() || !password.trim()) {
            setError('Please enter both email and password');
            return;
        }
        setError('');
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            if (onLogin) {
                onLogin({ email, role });
            }
        }, 600);
    };

    return (
        <ScreenContainer>
            <ScrollView contentContainerStyle={styles.scroll}>
                <View style={styles.header}>
                    <Text style={styles.title}>CampusMarket</Text>
                    <Text style={styles.subtitle}>Sign in to buy and sell on campus</Text>
                </View>

                {error ? <Text style={styles.errorBanner}>{error}</Text> : null}

                <CustomInput
                    label="Email Address"
                    value={email}
                    onChangeText={setEmail}
                    placeholder="student@campus.cm"
                    keyboardType="email-address"
                />

                <CustomInput
                    label="Password"
                    value={password}
                    onChangeText={setPassword}
                    placeholder="Enter your password"
                    secureTextEntry
                />

                <Text style={styles.roleLabel}>Select Your Role:</Text>
                <View style={styles.roleContainer}>
                    <Pressable
                        style={[styles.roleButton, role === 'buyer' && styles.roleButtonActive]}
                        onPress={() => setRole('buyer')}
                    >
                        <Text style={[styles.roleText, role === 'buyer' && styles.roleTextActive]}>
                            Buyer
                        </Text>
                    </Pressable>
                    <Pressable
                        style={[styles.roleButton, role === 'seller' && styles.roleButtonActive]}
                        onPress={() => setRole('seller')}
                    >
                        <Text style={[styles.roleText, role === 'seller' && styles.roleTextActive]}>
                            Seller
                        </Text>
                    </Pressable>
                </View>

                <View style={styles.buttonWrapper}>
                    <CustomButton
                        title="Sign In"
                        onPress={handleLogin}
                        loading={loading}
                    />
                </View>

                <Pressable
                    style={styles.switchAuth}
                    onPress={() => navigation?.navigate?.('Register')}
                >
                    <Text style={styles.switchAuthText}>
                        Don't have an account? <Text style={styles.linkText}>Register here</Text>
                    </Text>
                </Pressable>
            </ScrollView>
        </ScreenContainer>
    );
}

const styles = StyleSheet.create({
    scroll: {
        flexGrow: 1,
        justifyContent: 'center',
        paddingVertical: theme.spacing.lg
    },
    header: {
        marginBottom: theme.spacing.xl,
        alignItems: 'center'
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: theme.colors.primary
    },
    subtitle: {
        fontSize: theme.typography.normal,
        color: theme.colors.muted,
        marginTop: theme.spacing.xs
    },
    errorBanner: {
        color: theme.colors.danger,
        backgroundColor: '#FEE2E2',
        padding: 10,
        borderRadius: 8,
        marginBottom: 15,
        textAlign: 'center'
    },
    roleLabel: {
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 8,
        color: theme.colors.text
    },
    roleContainer: {
        flexDirection: 'row',
        marginBottom: theme.spacing.lg,
        gap: 12
    },
    roleButton: {
        flex: 1,
        padding: 12,
        borderRadius: theme.radius.small,
        borderWidth: 1,
        borderColor: theme.colors.border,
        alignItems: 'center',
        backgroundColor: '#000408'
    },
    roleButtonActive: {
        backgroundColor: theme.colors.primary,
        borderColor: theme.colors.primary
    },
    roleText: {
        fontSize: 14,
        fontWeight: '600',
        color: theme.colors.text
    },
    roleTextActive: {
        color: '#FFFFFF'
    },
    buttonWrapper: {
        marginTop: theme.spacing.sm
    },
    switchAuth: {
        marginTop: theme.spacing.xl,
        alignItems: 'center'
    },
    switchAuthText: {
        fontSize: 14,
        color: theme.colors.muted
    },
    linkText: {
        color: theme.colors.primary,
        fontWeight: 'bold'
    }
});
