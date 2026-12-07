import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView, Alert } from 'react-native';
import ScreenContainer from '../components/ScreenContainer';
import CustomButton from '../components/CustomButton';
import { mockListings } from '../data/mockListings';
import { theme } from '../theme/theme';

export default function ListingDetailsScreen({ route, navigation }: any) {
    const { listingId } = route?.params || { listingId: '1' };
    const listing = mockListings.find(item => item.id === listingId) || mockListings[0];

    const handleContactSeller = () => {
        Alert.alert('Contact Seller', `Connecting with ${listing.sellerName} for ${listing.title}...`);
    };

    return (
        <ScreenContainer>
            <ScrollView contentContainerStyle={styles.scroll}>
                <Image
                    source={{ uri: listing.image }}
                    style={styles.image}
                    resizeMode="cover"
                />

                <View style={styles.content}>
                    <Text style={styles.category}>{listing.category.toUpperCase()}</Text>
                    <Text style={styles.title}>{listing.title}</Text>
                    <Text style={styles.price}>{listing.price.toLocaleString()} XAF</Text>

                    <View style={styles.divider} />

                    <Text style={styles.sectionHeader}>Description</Text>
                    <Text style={styles.description}>{listing.description}</Text>

                    <View style={styles.divider} />

                    <Text style={styles.sectionHeader}>Seller Information</Text>
                    <View style={styles.sellerCard}>
                        <Text style={styles.sellerName}>👤 {listing.sellerName}</Text>
                        <Text style={styles.location}>📍 Location: {listing.location}</Text>
                        <Text style={styles.date}>📅 Listed on: {listing.createdAt}</Text>
                    </View>

                    <View style={styles.buttonWrapper}>
                        <CustomButton
                            title={`Contact ${listing.sellerName}`}
                            onPress={handleContactSeller}
                        />
                    </View>
                </View>
            </ScrollView>
        </ScreenContainer>
    );
}

const styles = StyleSheet.create({
    scroll: {
        paddingBottom: theme.spacing.xl
    },
    image: {
        width: '100%',
        height: 250,
        borderRadius: theme.radius.medium,
        marginBottom: theme.spacing.md
    },
    content: {
        paddingHorizontal: theme.spacing.xs
    },
    category: {
        fontSize: 12,
        fontWeight: 'bold',
        color: theme.colors.primary,
        letterSpacing: 1,
        marginBottom: 4
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        color: theme.colors.secondary,
        marginBottom: 8
    },
    price: {
        fontSize: 20,
        fontWeight: 'bold',
        color: theme.colors.primary,
        marginBottom: theme.spacing.md
    },
    divider: {
        height: 1,
        backgroundColor: theme.colors.border,
        marginVertical: theme.spacing.md
    },
    sectionHeader: {
        fontSize: 16,
        fontWeight: 'bold',
        color: theme.colors.secondary,
        marginBottom: 8
    },
    description: {
        fontSize: 15,
        lineHeight: 22,
        color: theme.colors.text
    },
    sellerCard: {
        backgroundColor: '#F8FAFC',
        padding: 14,
        borderRadius: theme.radius.small,
        borderWidth: 1,
        borderColor: theme.colors.border,
        gap: 6
    },
    sellerName: {
        fontSize: 15,
        fontWeight: '600',
        color: theme.colors.secondary
    },
    location: {
        fontSize: 14,
        color: theme.colors.muted
    },
    date: {
        fontSize: 12,
        color: theme.colors.muted
    },
    buttonWrapper: {
        marginTop: theme.spacing.lg
    }
});
