import React from 'react';
import {
    Pressable,
    Text,
    StyleSheet
} from 'react-native';

interface CategoryChipProps {
    title: string;
    selected: boolean;
    onPress: () => void;
}

export default function CategoryChip({
    title,
    selected,
    onPress
}: CategoryChipProps) {
    return (
        <Pressable
            onPress={onPress}
            accessibilityRole="button"
            accessibilityState={{ selected }}
            style={[
                styles.chip,
                selected && styles.selected
            ]}
        >
            <Text
                style={[
                    styles.text,
                    selected && styles.selectedText
                ]}
            >
                {title}
            </Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    chip: {
        paddingVertical: 9,
        paddingHorizontal: 16,
        backgroundColor: '#E2E8F0',
        borderRadius: 20,
        marginRight: 8
    },
    selected: {
        backgroundColor: '#2563EB'
    },
    text: {
        color: '#334155'
    },
    selectedText: {
        color: '#FFFFFF',
        fontWeight: 'bold'
    }
});
