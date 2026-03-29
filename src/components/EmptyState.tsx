import { StyleSheet, Text, View } from 'react-native';

type EmptyStateProps = {
    title: string;
    description: string;
};

export function EmptyState({ title, description }: EmptyStateProps) {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.description}>{description}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        width: '100%',
        borderRadius: 14,
        backgroundColor: '#f8fafc',
        padding: 16,
        alignItems: 'center',
        justifyContent: 'center',
        marginVertical: 8,
    },
    title: {
        fontSize: 16,
        fontWeight: '700',
        color: '#0f172a',
        marginBottom: 4,
    },
    description: {
        color: '#475569',
        textAlign: 'center',
        lineHeight: 20,
    },
});