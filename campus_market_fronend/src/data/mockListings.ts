import { Listing } from '../types';

export const mockListings: Listing[] = [
    {
        id: '1',
        title: 'Java Programming Textbook',
        description: 'A used Java programming textbook in good condition.',
        price: 5000,
        category: 'Books',
        image: 'https://picsum.photos/seed/java/500/400',
        sellerId: 'u1',
        sellerName: 'Alice',
        location: 'Main Campus',
        createdAt: '2026-11-08'
    },
    {
        id: '2',
        title: 'Scientific Calculator',
        description: 'Scientific calculator suitable for engineering students.',
        price: 8000,
        category: 'Electronics',
        image: 'https://picsum.photos/seed/calculator/500/400',
        sellerId: 'u2',
        sellerName: 'Bob',
        location: 'Engineering Campus',
        createdAt: '2026-11-09'
    },
    {
        id: '3',
        title: 'Networking Study Notes',
        description: 'Networking revision notes covering TCP/IP and subnetting.',
        price: 1500,
        category: 'Books',
        image: 'https://picsum.photos/seed/networking/500/400',
        sellerId: 'u1',
        sellerName: 'Alice',
        location: 'Main Campus',
        createdAt: '2026-11-07'
    },
    {
        id: '4',
        title: 'Wireless Headphones',
        description: 'Wireless headphones in excellent working condition.',
        price: 12000,
        category: 'Electronics',
        image: 'https://picsum.photos/seed/headphones/500/400',
        sellerId: 'u3',
        sellerName: 'David',
        location: 'North Campus',
        createdAt: '2026-11-06'
    },
    {
        id: '5',
        title: 'Student Backpack',
        description: 'A spacious backpack suitable for everyday campus use.',
        price: 6500,
        category: 'Accessories',
        image: 'https://picsum.photos/seed/backpack/500/400',
        sellerId: 'u2',
        sellerName: 'Bob',
        location: 'Engineering Campus',
        createdAt: '2026-11-05'
    }
];
