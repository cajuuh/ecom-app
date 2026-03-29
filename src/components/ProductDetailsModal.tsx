import { Image, Modal, Pressable, ScrollView, Text, View } from 'react-native';

import { Product } from '../types/product';
import { formatCurrency } from '../utils/currency';
import { styles } from './ProductDetailsModal.styles';

type ProductDetailsModalProps = {
    product: Product | null;
    visible: boolean;
    onClose: () => void;
    onAddToCart: (product: Product) => void;
};

export function ProductDetailsModal({ product, visible, onClose, onAddToCart }: ProductDetailsModalProps) {
    return (
        <Modal animationType="slide" onRequestClose={onClose} transparent visible={visible}>
            <View style={styles.modalBackdrop}>
                <View style={styles.modalCard}>
                    <ScrollView showsVerticalScrollIndicator={false}>
                        {product ? (
                            <>
                                <Image source={{ uri: product.image }} style={styles.modalImage} />
                                <Text style={styles.modalTitle}>{product.title}</Text>
                                <Text style={styles.modalCategory}>{product.category}</Text>
                                <Text style={styles.modalPrice}>{formatCurrency(product.price)}</Text>
                                <Text style={styles.modalDescription}>{product.description}</Text>
                            </>
                        ) : null}
                    </ScrollView>

                    <View style={styles.modalActions}>
                        <Pressable onPress={onClose} style={styles.secondaryButton}>
                            <Text style={styles.secondaryButtonText}>Fechar</Text>
                        </Pressable>

                        <Pressable
                            onPress={() => {
                                if (product) {
                                    onAddToCart(product);
                                }
                            }}
                            style={styles.primaryButton}
                        >
                            <Text style={styles.primaryButtonText}>Adicionar ao carrinho</Text>
                        </Pressable>
                    </View>
                </View>
            </View>
        </Modal>
    );
}