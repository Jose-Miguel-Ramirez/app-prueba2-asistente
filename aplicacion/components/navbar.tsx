import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function Navbar() {
    return (
        <View style={styles.navbar}>
            <Text style={styles.logo}>Mi asistente de viaje</Text>
            <View style={styles.menu}>
                <TouchableOpacity>
                    <Text style={styles.menuItem}>Explorar</Text>
                </TouchableOpacity>
                <TouchableOpacity>
                    <Text style={styles.menuItem}>Favoritos</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    navbar: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#3b82f6',
        paddingVertical: 15,
        paddingHorizontal: 20,
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 2,
    },
    logo: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#fff',
    },
    menu: {
        flexDirection: 'row',
        gap: 20,
    },
    menuItem: {
        color: '#fff',
        fontSize: 14,
        fontWeight: '500',
    },
});
