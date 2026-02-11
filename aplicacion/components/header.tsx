import { View, Text, StyleSheet, TextInput } from 'react-native';

export default function Header() {
    return (
        <View style={styles.header}>
            <Text style={styles.greeting}>¿A donde vamos hoy?</Text>
            <View style={styles.searchContainer}>
                <Text style={styles.searchLabel}>Buscar:</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Ej: Café, Restaurante..."
                    placeholderTextColor="#999"
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    header: {
        backgroundColor: '#fff',
        paddingVertical: 20,
        paddingHorizontal: 20,
    },
    greeting: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 10,
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#f0f0f0',
        borderRadius: 8,
        paddingHorizontal: 10,
        height: 40,
    },
    searchLabel: {
        fontSize: 14,
        color: '#666',
        marginRight: 8,
    },
    input: {
        flex: 1,
        fontSize: 14,
        color: '#333',
    },
});