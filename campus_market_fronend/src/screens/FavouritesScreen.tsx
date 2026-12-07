import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import ScreenContainer from '../components/ScreenContainer';
import ListingCard from '../components/ListingCard';
import { mockListings } from '../data/mockListings';
import { theme } from '../theme/theme';

export default function FavouritesScreen({ navigation }: any) {
    // Show sample saved listings (first 2 mock listings)
    const savedListings = mockListings.slice(0, 2);

    return (
        <ScreenContainer>
            <View style={styles.header}>
                <Text style={styles.title}>Saved Listings</Text>
                <Text style={styles.subtitle}>Items you have bookmarked to check later</Text>
            </View>

            <FlatList
                data={savedListings}
                keyExtractor={item => item.id}
                showsVerticalScrollIndicator={false}
                renderItem={({ item }) => (
                    <ListingCard
                        listing={item}
                        isFavourite={true}
                        onPress={() => navigation?.navigate?.('ListingDetails', { listingId: item.id })}
                    />
                )}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyText}>You haven't saved any listings yet.</Text>
                    </View>
                }
            />
        </ScreenContainer>
    );
}

const styles = StyleSheet.create({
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
    emptyContainer: {
        padding: theme.spacing.xl,
        alignItems: 'center'
    },
    emptyText: {
        color: theme.colors.muted,
        fontSize: theme.typography.normal
    }
});
