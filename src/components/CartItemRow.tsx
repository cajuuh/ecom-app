import { Pressable, Text, View } from 'react-native';

import { CartItem } from '../types/product';
import { formatCurrency } from '../utils/currency';
import { styles } from './CartItemRow.styles';

type CartItemRowProps = {
    item: CartItem;
    onIncrease: () => void;
    onDecrease: () => void;
    onRemove: () => void;
};

export function CartItemRow({ item, onIncrease, onDecrease, onRemove }: CartItemRowProps) {
    const lineTotal = item.price * item.quantity;

    return (
        <View style={styles.container}>
            <View style={styles.infoSection}>
                <Text numberOfLines={2} style={styles.title}>
                    {item.title}
                </Text>
                <Text style={styles.category}>{item.category}</Text>
                <Text style={styles.price}>{formatCurrency(lineTotal)}</Text>
            </View>

            <View style={styles.actionsSection}>
                <View style={styles.quantityRow}>
                    <Pressable onPress={onDecrease} style={styles.counterButton}>
                        <Text style={styles.counterText}>-</Text>
                    </Pressable>

                    <Text style={styles.quantityText}>{item.quantity}</Text>

                    <Pressable onPress={onIncrease} style={styles.counterButton}>
                        <Text style={styles.counterText}>+</Text>
                    </Pressable>
                </View>

                <Pressable onPress={onRemove} style={styles.removeButton}>
                    <Text style={styles.removeText}>Remover</Text>
                </Pressable>
            </View>
        </View>
    );
}