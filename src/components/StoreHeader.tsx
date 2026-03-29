import { Pressable, Text, View } from 'react-native';

import { styles } from './StoreHeader.styles';

type StoreHeaderProps = {
    profileName: string;
    cartItemsCount: number;
    onOpenCart: () => void;
    onLogout: () => void;
};

export function StoreHeader({ profileName, cartItemsCount, onOpenCart, onLogout }: StoreHeaderProps) {
    return (
        <View style={styles.header}>
            <View>
                <Text style={styles.heading}>Ola, {profileName}</Text>
                <Text style={styles.subheading}>Catalogo com carrinho e checkout</Text>
            </View>

            <View style={styles.headerActions}>
                <Pressable onPress={onOpenCart} style={styles.cartButton}>
                    <Text style={styles.cartButtonText}>Carrinho ({cartItemsCount})</Text>
                </Pressable>
                <Pressable onPress={onLogout} style={styles.logoutButton}>
                    <Text style={styles.logoutButtonText}>Sair</Text>
                </Pressable>
            </View>
        </View>
    );
}