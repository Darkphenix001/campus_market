export type AuthStackParamList = {
    Login: undefined;
    Register: undefined;
};

export type MainTabParamList = {
    Home: undefined;
    Favourites: undefined;
    CreateListing: undefined;
    MyListings: undefined;
};

export type MainStackParamList = {
    MainTabs: undefined;
    ListingDetails: {
        listingId: string;
    };
};
