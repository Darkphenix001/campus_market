import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, ScrollView } from 'react-native';
import ScreenContainer from '../components/ScreenContainer';
import ListingCard from '../components/ListingCard';
import CategoryChip from '../components/CategoryChip';
import { mockListings } from '../data/mockListings';
import { theme } from '../theme/theme';

const CATEGORIES = ['All', 'Books', 'Electronics', 'Accessories'];

export default function HomeScreen({ navigation }: any) {
    const [search, setSearch] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [favourites, setFavourites] = useState<string[]>([]);

    const toggleFavourite = (id: string) => {
        setFavourites(prev =>
            prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
        );
    };

    const filteredListings = useMemo(() => {
        return mockListings.filter(item => {
            const matchesCategory =
                selectedCategory === 'All' || item.category.toLowerCase() === selectedCategory.toLowerCase();
            const matchesSearch =
                item.title.toLowerCase().includes(search.toLowerCase()) ||
                item.description.toLowerCase().includes(search.toLowerCase());
            return matchesCategory && matchesSearch;
        });
    }, [search, selectedCategory]);

    return (
        <ScreenContainer>
            <View style={styles.header}>
                <Text style={styles.title}>CampusMarket</Text>
                <Text style={styles.subtitle}>Buy and sell products within your campus</Text>
            </View>

            <TextInput
                style={styles.searchInput}
                placeholder="Search campus items..."
                value={search}
                onChangeText={setSearch}
            />

            <View style={styles.categoriesContainer}>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                    {CATEGORIES.map(cat => (
                        <CategoryChip
                            key={cat}
                            title={cat}
                            selected={selectedCategory === cat}
                            onPress={() => setSelectedCategory(cat)}
                        />
                    ))}
                </ScrollView>
            </View>

            <FlatList
                data={filteredListings}
                keyExtractor={item => item.id}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.listContent}
                renderItem={({ item }) => (
                    <ListingCard
                        listing={item}
                        isFavourite={favourites.includes(item.id)}
                        onFavourite={() => toggleFavourite(item.id)}
                        onPress={() => navigation?.navigate?.('ListingDetails', { listingId: item.id })}
                    />
                )}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyText}>No items found matching your criteria</Text>
                    </View>
                }
            />
        </ScreenContainer>
    );
}

const styles = StyleSheet.create({
    header: {
        marginBottom: theme.spacing.md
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
    searchInput: {
        backgroundColor: '#F1F5F9',
        borderWidth: 1,
        borderColor: theme.colors.border,
        borderRadius: theme.radius.medium,
        padding: 12,
        fontSize: 16,
        marginBottom: theme.spacing.md
    },
    categoriesContainer: {
        marginBottom: theme.spacing.md
    },
    listContent: {
        paddingBottom: theme.spacing.lg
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
