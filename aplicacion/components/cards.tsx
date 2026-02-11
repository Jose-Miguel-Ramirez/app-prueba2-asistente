import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

interface PlaceCardProps {
    name: string;
    type: string;
    rating: number;
    distance: string;
    status: string;
}

const PlaceCard = ({ name, type, rating, distance, status }: PlaceCardProps) => (
    <View style={styles.card}>
        <View style={styles.imagePlaceholder} />
        <View style={{ flex: 1 }}>
            <Text style={styles.name}>{name} • <Text style={status === 'Abierto' ? styles.open : styles.closed}>{status}</Text></Text>
            <Text style={styles.sub}>{type} | {rating} | {distance}</Text>
            <TouchableOpacity style={styles.btn}>
                <Text style={{ fontSize: 12 }}>Ir ahora</Text>
            </TouchableOpacity>
        </View>
    </View>
);

export default function Cards() {
    const places = [
        { name: "Cafe Espresso", type: "Cafeteria", rating: 4.8, distance: "0.3 km", status: "Abierto" },
        { name: "La Pizza Nostra", type: "Restaurante", rating: 4.5, distance: "1.2 km", status: "Abierto" },
        { name: "Biblioteca", type: "Público", rating: 4.9, distance: "0.8 km", status: "Cerrado" },
    ];

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Recomendados</Text>
            {places.map((p, i) => <PlaceCard key={i} {...p} />)}
        </View>
    );
}

const styles = StyleSheet.create({
    container: { padding: 20 },
    title: { fontSize: 20, fontWeight: 'bold', marginBottom: 15 },
    card: {
        flexDirection: 'row',
        marginBottom: 20,
        alignItems: 'center'
    },
    imagePlaceholder: {
        width: 50,
        height: 50,
        backgroundColor: '#eee',
        borderRadius: 8,
        marginRight: 12
    },
    name: { fontSize: 16, fontWeight: '600' },
    sub: { color: '#666', marginVertical: 4, fontSize: 13 },
    open: { color: 'green', fontSize: 12 },
    closed: { color: 'red', fontSize: 12 },
    btn: {
        backgroundColor: '#f0f0f0',
        padding: 5,
        width: 70,
        alignItems: 'center',
        borderRadius: 5
    }
});