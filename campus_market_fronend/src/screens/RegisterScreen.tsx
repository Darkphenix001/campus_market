import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView, Alert } from 'react-native';
import ScreenContainer from '../components/ScreenContainer';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';
import { theme } from '../theme/theme';

export default function RegisterScreen({ navigation, onRegister }: any) {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState<'buyer' | 'seller'>('buyer');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleRegister = () => {
        if (!name.trim() || !email.trim() || !password.trim()) {
            setError('Please fill in all required fields');
            return;
        }
        setError('');
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            Alert.alert('Success', 'Account created successfully! You can now log in.');
            if (onRegister) {
                onRegister({ name, email, role });
            } else {
                navigation?.navigate?.('Login');
            }
        }, 600);
    };

    return (
        <ScreenContainer>
            <ScrollView contentContainerStyle={styles.scroll}>
                <View style={styles.header}>
                    <Text style={styles.title}>Create Account</Text>
                    <Text style={styles.subtitle}>Join the CampusMarket student community</Text>
                </View>

                {error ? <Text style={styles.errorBanner}>{error}</Text> : null}

                <CustomInput
                    label="Full Name"
                    value={name}
                    onChangeText={setName}
                    placeholder="Alice Johnson"
                />

                <CustomInput
                    label="Email Address"
                    value={email}
                    onChangeText={setEmail}
                    placeholder="alice@student.cm"
                    keyboardType="email-address"
                />

                <CustomInput
                    label="Password"
                    value={password}
                    onChangeText={setPassword}
                    placeholder="Create a strong password"
                    secureTextEntry
                />

                <Text style={styles.roleLabel}>I want to:</Text>
                <View style={styles.roleContainer}>
                    <Pressable
                        style={[styles.roleButton, role === 'buyer' && styles.roleButtonActive]}
                        onPress={() => setRole('buyer')}
                    >
                        <Text style={[styles.roleText, role === 'buyer' && styles.roleTextActive]}>
                            Buy Items
                        </Text>
                    </Pressable>
                    <Pressable
                        style={[styles.roleButton, role === 'seller' && styles.roleButtonActive]}
                        onPress={() => setRole('seller')}
                    >
                        <Text style={[styles.roleText, role === 'seller' && styles.roleTextActive]}>
                            Sell Items
                        </Text>
                    </Pressable>
                </View>

                <View style={styles.buttonWrapper}>
                    <CustomButton
                        title="Register"
                        onPress={handleRegister}
                        loading={loading}
                    />
                </View>

                <Pressable
                    style={styles.switchAuth}
                    onPress={() => navigation?.navigate?.('Login')}
                >
                    <Text style={styles.switchAuthText}>
                        Already registered? <Text style={styles.linkText}>Sign in</Text>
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
        fontSize: 28,
        fontWeight: 'bold',
        color: theme.colors.secondary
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
        backgroundColor: '#F8FAFC'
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
