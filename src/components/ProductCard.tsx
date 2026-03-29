import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { Product } from '../types/product';
import { formatCurrency } from '../utils/currency';

type ProductCardProps = {
    product: Product;
    onOpenDetails: () => void;
    onAddToCart: () => void;
};

export function ProductCard({ product, onOpenDetails, onAddToCart }: ProductCardProps) {
    return (
        <View style={styles.card}>
            <Pressable onPress={onOpenDetails} style={styles.imageContainer}>
                <Image source={{ uri: product.image }} style={styles.image} />
            </Pressable>

            <Text numberOfLines={2} style={styles.title}>
                {product.title}
            </Text>

            <Text style={styles.category}>{product.category}</Text>
            <Text style={styles.price}>{formatCurrency(product.price)}</Text>

            <View style={styles.actionsRow}>
                <Pressable onPress={onOpenDetails} style={styles.secondaryButton}>
                    <Text style={styles.secondaryButtonText}>Detalhes</Text>
                </Pressable>

                <Pressable onPress={onAddToCart} style={styles.primaryButton}>
                    <Text style={styles.primaryButtonText}>+ Carrinho</Text>
                </Pressable>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        flex: 1,
        backgroundColor: '#ffffff',
        margin: 6,
        padding: 12,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: '#e2e8f0',
        minHeight: 240,
    },
    imageContainer: {
        height: 120,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#f8fafc',
        borderRadius: 10,
    },
    image: {
        width: '92%',
        height: '92%',
        resizeMode: 'contain',
    },
    title: {
        marginTop: 10,
        color: '#0f172a',
        fontSize: 13,
        fontWeight: '700',
        minHeight: 36,
    },
    category: {
        marginTop: 4,
        fontSize: 12,
        color: '#64748b',
        textTransform: 'capitalize',
    },
    price: {
        marginTop: 8,
        fontSize: 15,
        fontWeight: '700',
        color: '#0f766e',
    },
    actionsRow: {
        marginTop: 10,
        flexDirection: 'row',
        gap: 8,
    },
    primaryButton: {
        flex: 1,
        backgroundColor: '#0f766e',
        minHeight: 36,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
    },
    primaryButtonText: {
        color: '#ffffff',
        fontWeight: '700',
        fontSize: 12,
    },
    secondaryButton: {
        flex: 1,
        backgroundColor: '#e2e8f0',
        minHeight: 36,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
    },
    secondaryButtonText: {
        color: '#1e293b',
        fontWeight: '700',
        fontSize: 12,
    },
});