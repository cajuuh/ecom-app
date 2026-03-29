import { useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { CartModal } from '../components/CartModal';
import { CheckoutModal } from '../components/CheckoutModal';
import { EmptyState } from '../components/EmptyState';
import { ProductCard } from '../components/ProductCard';
import { ProductDetailsModal } from '../components/ProductDetailsModal';
import { StoreHeader } from '../components/StoreHeader';
import { useBatteryLevel } from '../hooks/useBatteryLevel';
import { useProducts } from '../hooks/useProducts';
import { useCartStore } from '../store/cartStore';
import { Product } from '../types/product';
import { CartItem } from '../types/product';
import { formatCurrency } from '../utils/currency';
import { getBatteryText } from '../utils/battery';
import { styles } from './StoreScreen.styles';

type StoreScreenProps = {
    profileName: string;
    onLogout: () => void;
};

export function StoreScreen({ profileName, onLogout }: StoreScreenProps) {
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [isCartVisible, setIsCartVisible] = useState(false);
    const [isCheckoutVisible, setIsCheckoutVisible] = useState(false);
    const insets = useSafeAreaInsets();

    const battery = useBatteryLevel();
    const {
        products,
        isLoading,
        isRefreshing,
        errorMessage,
        reloadProducts,
        refreshProducts,
    } = useProducts();

    const items = useCartStore((state) => state.items);
    const addItem = useCartStore((state) => state.addItem);
    const decreaseItem = useCartStore((state) => state.decreaseItem);
    const removeItem = useCartStore((state) => state.removeItem);
    const clearCart = useCartStore((state) => state.clearCart);

    const cartItemsCount = items.reduce((total, item) => total + item.quantity, 0);
    const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0);

    let shippingFee = 0;
    if (items.length > 0 && subtotal < 350) {
        shippingFee = 24.9;
    }

    const total = subtotal + shippingFee;

    const filteredProducts = useMemo(() => {
        const normalizedTerm = searchTerm.trim().toLowerCase();

        if (normalizedTerm.length === 0) {
            return products;
        }

        return products.filter((product) => {
            return (
                product.title.toLowerCase().includes(normalizedTerm) ||
                product.category.toLowerCase().includes(normalizedTerm)
            );
        });
    }, [products, searchTerm]);

    const openDetails = (product: Product) => {
        setSelectedProduct(product);
    };

    const closeDetails = () => {
        setSelectedProduct(null);
    };

    const startCheckout = () => {
        if (items.length === 0) {
            return;
        }

        setIsCheckoutVisible(true);
    };

    const finishCheckout = () => {
        setIsCheckoutVisible(false);
        clearCart();
        setIsCartVisible(false);
    };

    const batteryText = getBatteryText(battery.level, battery.charging);

    return (
        <View style={[styles.safeArea, { paddingTop: insets.top + 10 }]}>
            <View style={styles.page}>
                <StoreHeader
                    cartItemsCount={cartItemsCount}
                    onLogout={onLogout}
                    onOpenCart={() => setIsCartVisible(true)}
                    profileName={profileName}
                />

                <TextInput
                    autoCapitalize="none"
                    onChangeText={setSearchTerm}
                    placeholder="Buscar por produto ou categoria"
                    placeholderTextColor="#64748b"
                    style={styles.searchInput}
                    value={searchTerm}
                />

                <View style={styles.metricsRow}>
                    <Text style={styles.metricLabel}>{batteryText}</Text>
                    <Text style={styles.metricLabel}>Total parcial: {formatCurrency(total)}</Text>
                </View>

                {isLoading ? (
                    <View style={styles.centeredBlock}>
                        <ActivityIndicator size="large" color="#0f766e" />
                        <Text style={styles.loadingText}>Carregando produtos...</Text>
                    </View>
                ) : null}

                {!isLoading && errorMessage.length > 0 ? (
                    <View style={styles.centeredBlock}>
                        <Text style={styles.errorText}>{errorMessage}</Text>
                        <Pressable onPress={reloadProducts} style={styles.retryButton}>
                            <Text style={styles.retryButtonText}>Tentar novamente</Text>
                        </Pressable>
                    </View>
                ) : null}

                {!isLoading && errorMessage.length === 0 && filteredProducts.length === 0 ? (
                    <EmptyState
                        description="Tente outro termo de busca para encontrar produtos."
                        title="Nenhum produto encontrado"
                    />
                ) : null}

                {!isLoading && errorMessage.length === 0 && filteredProducts.length > 0 ? (
                    <FlatList
                        contentContainerStyle={styles.productsGrid}
                        data={filteredProducts}
                        keyExtractor={(item) => String(item.id)}
                        numColumns={2}
                        onRefresh={refreshProducts}
                        refreshing={isRefreshing}
                        renderItem={({ item }) => {
                            return (
                                <ProductCard
                                    onAddToCart={() => addItem(item)}
                                    onOpenDetails={() => openDetails(item)}
                                    product={item}
                                />
                            );
                        }}
                        showsVerticalScrollIndicator={false}
                    />
                ) : null}
            </View>

            <ProductDetailsModal
                onAddToCart={(product) => addItem(product)}
                onClose={closeDetails}
                product={selectedProduct}
                visible={selectedProduct !== null}
            />

            <CartModal
                items={items}
                onClose={() => setIsCartVisible(false)}
                onDecrease={(itemId) => decreaseItem(itemId)}
                onIncrease={(item: CartItem) => addItem(item)}
                onRemove={(itemId) => removeItem(itemId)}
                onStartCheckout={startCheckout}
                shippingFee={shippingFee}
                subtotal={subtotal}
                total={total}
                visible={isCartVisible}
            />

            <CheckoutModal
                onClose={() => setIsCheckoutVisible(false)}
                onFinish={finishCheckout}
                total={total}
                visible={isCheckoutVisible}
            />
        </View>
    );
}
