import { useEffect, useState } from 'react';
import { ActivityIndicator, Image, Modal, Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';

import { formatCurrency } from '../utils/currency';
import { CHECKOUT_MOCK_HTML } from './CheckoutMockHtml';
import { styles as checkoutStyles } from './CheckoutModal.styles';

type CheckoutModalProps = {
    visible: boolean;
    total: number;
    onClose: () => void;
    onFinish: () => void;
};

const successImageUrl = 'https://consorciomagalu.com.br/wp-content/uploads/2020/07/verificado-1.png';

export function CheckoutModal({ visible, total, onClose, onFinish }: CheckoutModalProps) {
    const [isWebViewLoading, setIsWebViewLoading] = useState(true);
    const [hasWebViewError, setHasWebViewError] = useState(false);
    const [isCheckoutComplete, setIsCheckoutComplete] = useState(false);
    const insets = useSafeAreaInsets();

    useEffect(() => {
        if (!visible) {
            // Aguarda a animação de fechar terminar antes de resetar o estado
            setTimeout(() => {
                setIsCheckoutComplete(false);
                setHasWebViewError(false);
                setIsWebViewLoading(true);
            }, 500);
        }
    }, [visible]);

    const handleFinishTrigger = () => {
        setIsWebViewLoading(false);
        setHasWebViewError(false);
        setIsCheckoutComplete(true);
    };

    const handleConfirmAndClose = () => {
        onFinish();
        onClose();
    };

    // inserção do total na página de checkout mockada, para simular o processo real de checkout web
    const injectionScript = `
        document.getElementById('total-amount').innerText = '${formatCurrency(total)}';
        true;
    `;

    return (
        <Modal animationType="slide" onRequestClose={onClose} visible={visible}>
            <View style={[checkoutStyles.checkoutPage, { paddingTop: insets.top + 10 }]}>
                <View style={checkoutStyles.checkoutHeader}>
                    <Text style={checkoutStyles.checkoutTitle}>
                        {isCheckoutComplete ? 'Pedido Confirmado' : 'Pagamento'}
                    </Text>
                    {!isCheckoutComplete && (
                        <Pressable onPress={onClose}>
                            <Text style={checkoutStyles.secondaryButtonText}>Fechar</Text>
                        </Pressable>
                    )}
                </View>

                {isCheckoutComplete ? (
                    <View style={checkoutStyles.successContainer}>
                        <Image source={{ uri: successImageUrl }} style={checkoutStyles.successImage} />
                        <Text style={checkoutStyles.successTitle}>Pedido efetuado com sucesso!</Text>
                        <Text style={checkoutStyles.successDescription}>Agradecemos a sua preferência!</Text>
                    </View>
                ) : hasWebViewError ? (
                    <View style={checkoutStyles.fallbackContainer}>
                        <Text style={checkoutStyles.fallbackTitle}>Nao foi possivel abrir o checkout web.</Text>
                        <Text style={checkoutStyles.fallbackText}>
                            Total da compra: {formatCurrency(total)}. Voce pode concluir pelo fluxo
                            demonstrativo abaixo.
                        </Text>
                    </View>
                ) : (
                    <>
                        {isWebViewLoading && (
                            <View style={checkoutStyles.loaderOverlay}>
                                <ActivityIndicator color="#0f766e" size="large" />
                                <Text style={checkoutStyles.loaderText}>Carregando checkout...</Text>
                            </View>
                        )}
                        <WebView
                            onError={() => {
                                setHasWebViewError(true);
                                setIsWebViewLoading(false);
                            }}
                            onHttpError={() => {
                                setHasWebViewError(true);
                                setIsWebViewLoading(false);
                            }}
                            onLoadEnd={() => setIsWebViewLoading(false)}
                            onMessage={(event) => {
                                if (event.nativeEvent.data === 'FINISH_CHECKOUT') {
                                    handleFinishTrigger();
                                }
                            }}
                            source={{ html: CHECKOUT_MOCK_HTML }}
                            injectedJavaScript={injectionScript}
                            style={checkoutStyles.webview}
                        />
                    </>
                )}

                <View style={checkoutStyles.checkoutFooter}>
                    {isCheckoutComplete ? (
                        <Pressable onPress={handleConfirmAndClose} style={checkoutStyles.primaryButton}>
                            <Text style={checkoutStyles.primaryButtonText}>Voltar para a loja</Text>
                        </Pressable>
                    ) : (
                        <>
                            <Text style={checkoutStyles.checkoutHint}>
                                Fluxo de checkout demonstrativo para o assessment.
                            </Text>
                            <Pressable onPress={handleFinishTrigger} style={checkoutStyles.primaryButton}>
                                <Text style={checkoutStyles.primaryButtonText}>Finalizar compra</Text>
                            </Pressable>
                        </>
                    )}
                </View>
            </View>
        </Modal>
    );
}