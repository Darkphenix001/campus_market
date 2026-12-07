import React from 'react';
import {
    View,
    Text,
    TextInput,
    StyleSheet
} from 'react-native';

interface CustomInputProps {
    label: string;
    value: string;
    onChangeText: (text: string) => void;
    placeholder?: string;
    secureTextEntry?: boolean;
    keyboardType?: 'default' | 'email-address' | 'numeric';
    error?: string;
}

export default function CustomInput({
    label,
    value,
    onChangeText,
    placeholder,
    secureTextEntry = false,
    keyboardType = 'default',
    error
}: CustomInputProps) {
    return (
        <View style={styles.container}>
            <Text style={styles.label}>{label}</Text>
            <TextInput
                value={value}
                onChangeText={onChangeText}
                placeholder={placeholder}
                secureTextEntry={secureTextEntry}
                keyboardType={keyboardType}
                autoCapitalize={
                    keyboardType === 'email-address'
                        ? 'none'
                        : 'sentences'
                }
                style={[
                    styles.input,
                    error ? styles.inputError : null
                ]}
            />
            {error ? (
                <Text style={styles.error}>{error}</Text>
            ) : null}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginBottom: 15
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 6
    },
    input: {
        borderWidth: 1,
        borderColor: '#CBD5E1',
        borderRadius: 8,
        padding: 12,
        fontSize: 16
    },
    inputError: {
        borderColor: '#DC2626'
    },
    error: {
        color: '#DC2626',
        marginTop: 5,
        fontSize: 12
    }
});
