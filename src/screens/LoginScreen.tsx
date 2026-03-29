import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type LoginScreenProps = {
    onLogin: (name: string) => void;
};

export function LoginScreen({ onLogin }: LoginScreenProps) {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const insets = useSafeAreaInsets();

    const canSubmit = useMemo(() => {
        const isNameValid = name.trim().length >= 2;
        const isEmailValid = email.trim().length > 0;
        const isPasswordValid = password.length >= 6;

        if (!isNameValid) {
            return false;
        }

        if (!isEmailValid) {
            return false;
        }

        if (!isPasswordValid) {
            return false;
        }

        return true;
    }, [email, name, password]);

    const handleSubmit = () => {
        const normalizedEmail = email.trim();
        const normalizedName = name.trim();
        const isEmailLike = normalizedEmail.includes('@') && normalizedEmail.includes('.');

        if (normalizedName.length < 2) {
            setErrorMessage('Informe seu nome com pelo menos 2 caracteres.');
            return;
        }

        if (!isEmailLike) {
            setErrorMessage('Informe um e-mail valido.');
            return;
        }

        if (password.length < 6) {
            setErrorMessage('A senha precisa ter pelo menos 6 caracteres.');
            return;
        }

        setErrorMessage('');
        onLogin(normalizedName);
    };

    return (
        <View style={[styles.safeArea, { paddingTop: insets.top + 10 }]}>
            <View style={styles.page}>
                <Text style={styles.brand}>Ecom Assessment</Text>
                <Text style={styles.subtitle}>Entre para acessar o catalogo e o checkout.</Text>

                <View style={styles.formCard}>
                    <Text style={styles.inputLabel}>Nome</Text>
                    <TextInput
                        autoCapitalize="words"
                        onChangeText={setName}
                        placeholder="Seu nome"
                        placeholderTextColor="#94a3b8"
                        style={styles.input}
                        value={name}
                    />

                    <Text style={styles.inputLabel}>E-mail</Text>
                    <TextInput
                        autoCapitalize="none"
                        keyboardType="email-address"
                        onChangeText={setEmail}
                        placeholder="voce@email.com"
                        placeholderTextColor="#94a3b8"
                        style={styles.input}
                        value={email}
                    />

                    <Text style={styles.inputLabel}>Senha</Text>
                    <TextInput
                        autoCapitalize="none"
                        onChangeText={setPassword}
                        placeholder="Minimo de 6 caracteres"
                        placeholderTextColor="#94a3b8"
                        secureTextEntry
                        style={styles.input}
                        value={password}
                    />

                    {errorMessage.length > 0 && <Text style={styles.errorText}>{errorMessage}</Text>}

                    <Pressable
                        onPress={handleSubmit}
                        style={[styles.submitButton, !canSubmit && styles.submitButtonDisabled]}
                    >
                        <Text style={styles.submitButtonText}>Entrar</Text>
                    </Pressable>

                    <Text style={styles.hintText}>Login para testes.</Text>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#f1f5f9',
    },
    page: {
        flex: 1,
        justifyContent: 'center',
        paddingHorizontal: 20,
    },
    brand: {
        fontSize: 32,
        fontWeight: '700',
        color: '#0f172a',
        textAlign: 'center',
        marginBottom: 6,
    },
    subtitle: {
        color: '#475569',
        textAlign: 'center',
        marginBottom: 24,
    },
    formCard: {
        backgroundColor: '#ffffff',
        borderRadius: 18,
        padding: 18,
        borderWidth: 1,
        borderColor: '#e2e8f0',
    },
    inputLabel: {
        color: '#334155',
        fontWeight: '600',
        marginBottom: 6,
        marginTop: 8,
    },
    input: {
        height: 48,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#d2dce5',
        backgroundColor: '#ffffff',
        paddingHorizontal: 12,
        color: '#0f172a',
    },
    errorText: {
        marginTop: 12,
        color: '#b91c1c',
        fontWeight: '600',
    },
    submitButton: {
        marginTop: 16,
        minHeight: 44,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#0f766e',
    },
    submitButtonDisabled: {
        opacity: 0.6,
    },
    submitButtonText: {
        color: '#ffffff',
        fontWeight: '700',
        fontSize: 15,
    },
    hintText: {
        marginTop: 12,
        color: '#64748b',
        textAlign: 'center',
        fontSize: 12,
    },
});