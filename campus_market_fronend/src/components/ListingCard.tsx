import React from 'react';
import {
    View,
    Text,
    Image,
    Pressable,
    StyleSheet
} from 'react-native';
import { Listing } from '../types';

interface ListingCardProps {
    listing: Listing;
    onPress: () => void;
    onFavourite?: () => void;
    isFavourite?: boolean;
}

export default function ListingCard({
    listing,
    onPress,
    onFavourite,
    isFavourite = false
}: ListingCardProps) {
    return (
        <Pressable
            style={styles.card}
            onPress={onPress}
            accessibilityRole="button"
            accessibilityLabel={`View ${listing.title}`}
        >
            <Image
                source={{ uri: listing.image }}
                style={styles.image}
                resizeMode="cover"
            />
            <View style={styles.content}>
                <Text style={styles.title}>
                    {listing.title}
                </Text>
                <Text style={styles.price}>
                    {listing.price.toLocaleString()} XAF
                </Text>
                <Text style={styles.category}>
                    {listing.category}
                </Text>
                <Text style={styles.seller}>
                    Seller: {listing.sellerName}
                </Text>
                {onFavourite ? (
                    <Pressable
                        accessibilityRole="button"
                        accessibilityLabel={
                            isFavourite
                                ? 'Remove from favourites'
                                : 'Add to favourites'
                        }
                        onPress={event => {
                            event.stopPropagation();
                            onFavourite();
                        }}
                    >
                        <Text>
                            {isFavourite ? '♥ Saved' : '♡ Favourite'}
                        </Text>
                    </Pressable>
                ) : null}
            </View>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 10,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        overflow: 'hidden'
    },
    image: {
        width: '100%',
        height: 170
    },
    content: {
        padding: 12
    },
    title: {
        fontSize: 17,
        fontWeight: 'bold'
    },
    price: {
        color: '#2563EB',
        fontWeight: 'bold',
        marginTop: 6
    },
    category: {
        color: '#64748B',
        marginTop: 5
    },
    seller: {
        marginTop: 5,
        fontSize: 12
    }
});
