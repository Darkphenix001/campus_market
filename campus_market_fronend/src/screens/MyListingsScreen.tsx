import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, Alert } from 'react-native';
import ScreenContainer from '../components/ScreenContainer';
import ListingCard from '../components/ListingCard';
import CustomButton from '../components/CustomButton';
import { mockListings } from '../data/mockListings';
import { theme } from '../theme/theme';

export default function MyListingsScreen({ navigation }: any) {
    // Current user's listings (e.g. sellerId 'u1')
    const [userListings, setUserListings] = useState(
        mockListings.filter(item => item.sellerId === 'u1')
    );

    const handleDelete = (id: string) => {
        Alert.alert(
            'Confirm Delete',
            'Are you sure you want to remove this listing?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: () => {
                        setUserListings(prev => prev.filter(item => item.id !== id));
                    }
                }
            ]
        );
    };

    return (
        <ScreenContainer>
            <View style={styles.header}>
                <Text style={styles.title}>My Listings</Text>
                <Text style={styles.subtitle}>Manage your active marketplace listings</Text>
            </View>

            <FlatList
                data={userListings}
                keyExtractor={item => item.id}
                showsVerticalScrollIndicator={false}
                renderItem={({ item }) => (
                    <View style={styles.cardWrapper}>
                        <ListingCard
                            listing={item}
                            onPress={() => navigation?.navigate?.('ListingDetails', { listingId: item.id })}
                        />
                        <View style={styles.actions}>
                            <View style={styles.buttonFlex}>
                                <CustomButton
                                    title="Delete Listing"
                                    onPress={() => handleDelete(item.id)}
                                />
                            </View>
                        </View>
                    </View>
                )}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyText}>You haven't posted any listings yet.</Text>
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
    cardWrapper: {
        marginBottom: theme.spacing.md
    },
    actions: {
        flexDirection: 'row',
        marginTop: -8,
        marginBottom: theme.spacing.md
    },
    buttonFlex: {
        flex: 1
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
