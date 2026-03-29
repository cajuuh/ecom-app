import { FlatList, Modal, Pressable, Text, View } from 'react-native';

import { CartItem } from '../types/product';
import { formatCurrency } from '../utils/currency';
import { CartItemRow } from './CartItemRow';
import { EmptyState } from './EmptyState';
import { styles } from './CartModal.styles';

type CartModalProps = {
    visible: boolean;
    items: CartItem[];
    subtotal: number;
    shippingFee: number;
    total: number;
    onClose: () => void;
    onStartCheckout: () => void;
    onIncrease: (item: CartItem) => void;
    onDecrease: (itemId: number) => void;
    onRemove: (itemId: number) => void;
};

export function CartModal({
    visible,
    items,
    subtotal,
    shippingFee,
    total,
    onClose,
    onStartCheckout,
    onIncrease,
    onDecrease,
    onRemove,
}: CartModalProps) {
    return (
        <Modal animationType="slide" onRequestClose={onClose} transparent visible={visible}>
            <Pressable onPress={onClose} style={styles.modalBackdrop}>
                <Pressable onPress={() => { }} style={styles.cartCard}>
                    <Text style={styles.cartTitle}>Seu carrinho</Text>

                    {items.length === 0 ? (
                        <EmptyState
                            description="Adicione itens para iniciar sua compra."
                            title="Carrinho vazio"
                        />
                    ) : (
                        <FlatList
                            data={items}
                            keyExtractor={(item) => String(item.id)}
                            renderItem={({ item }) => {
                                return (
                                    <CartItemRow
                                        item={item}
                                        onDecrease={() => onDecrease(item.id)}
                                        onIncrease={() => onIncrease(item)}
                                        onRemove={() => onRemove(item.id)}
                                    />
                                );
                            }}
                            showsVerticalScrollIndicator={false}
                        />
                    )}

                    <View style={styles.summaryCard}>
                        <View style={styles.summaryLine}>
                            <Text style={styles.summaryLabel}>Subtotal</Text>
                            <Text style={styles.summaryValue}>{formatCurrency(subtotal)}</Text>
                        </View>
                        <View style={styles.summaryLine}>
                            <Text style={styles.summaryLabel}>Frete</Text>
                            <Text style={styles.summaryValue}>{formatCurrency(shippingFee)}</Text>
                        </View>
                        <View style={styles.summaryLine}>
                            <Text style={styles.summaryTotalLabel}>Total</Text>
                            <Text style={styles.summaryTotalValue}>{formatCurrency(total)}</Text>
                        </View>
                    </View>

                    <View style={styles.checkoutRow}>
                        <Pressable onPress={onStartCheckout} style={styles.primaryButton}>
                            <Text style={styles.primaryButtonText}>Checkout</Text>
                        </Pressable>
                    </View>

                    <Pressable onPress={onClose} style={styles.closeCartButton}>
                        <Text style={styles.closeCartButtonText}>Continuar comprando</Text>
                    </Pressable>
                </Pressable>
            </Pressable>
        </Modal>
    );
}