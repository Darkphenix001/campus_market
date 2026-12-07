import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import ScreenContainer from '../components/ScreenContainer';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';
import { theme } from '../theme/theme';

export default function CreateListingScreen({ navigation }: any) {
    const [title, setTitle] = useState('');
    const [price, setPrice] = useState('');
    const [category, setCategory] = useState('');
    const [description, setDescription] = useState('');
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});

    const validate = () => {
        const newErrors: Record<string, string> = {};
        if (!title.trim()) newErrors.title = 'Title is required';
        if (!price.trim()) {
            newErrors.price = 'Price is required';
        } else if (isNaN(Number(price)) || Number(price) <= 0) {
            newErrors.price = 'Enter a valid positive price';
        }
        if (!category.trim()) newErrors.category = 'Category is required';
        if (!description.trim()) newErrors.description = 'Description is required';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handlePublish = () => {
        if (!validate()) return;

        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            Alert.alert('Success', 'Listing created successfully! It is now visible on CampusMarket.');
            setTitle('');
            setPrice('');
            setCategory('');
            setDescription('');
            navigation?.navigate?.('Home');
        }, 600);
    };

    return (
        <ScreenContainer>
            <ScrollView contentContainerStyle={styles.scroll}>
                <View style={styles.header}>
                    <Text style={styles.title}>Post New Listing</Text>
                    <Text style={styles.subtitle}>Sell your textbook, gadget or accessory</Text>
                </View>

                <CustomInput
                    label="Item Title"
                    value={title}
                    onChangeText={setTitle}
                    placeholder="e.g. Physics for Engineers 3rd Ed."
                    error={errors.title}
                />

                <CustomInput
                    label="Price (XAF)"
                    value={price}
                    onChangeText={setPrice}
                    placeholder="e.g. 5000"
                    keyboardType="numeric"
                    error={errors.price}
                />

                <CustomInput
                    label="Category"
                    value={category}
                    onChangeText={setCategory}
                    placeholder="e.g. Books, Electronics, Accessories"
                    error={errors.category}
                />

                <CustomInput
                    label="Item Description"
                    value={description}
                    onChangeText={setDescription}
                    placeholder="Describe condition, pickup campus location..."
                    error={errors.description}
                />

                <View style={styles.buttonWrapper}>
                    <CustomButton
                        title="Publish Listing"
                        onPress={handlePublish}
                        loading={loading}
                    />
                </View>
            </ScrollView>
        </ScreenContainer>
    );
}

const styles = StyleSheet.create({
    scroll: {
        paddingBottom: theme.spacing.xl
    },
    header: {
        marginBottom: theme.spacing.lg
    },
    title: {
        fontSize: theme.typography.heading,
        fontWeight: 'bold',
        color: theme.colors.secondary
    },
    subtitle: {
        fontSize: theme.typography.normal,
        color: theme.colors.muted,
        marginTop: theme.spacing.xs
    },
    buttonWrapper: {
        marginTop: theme.spacing.md
    }
});
