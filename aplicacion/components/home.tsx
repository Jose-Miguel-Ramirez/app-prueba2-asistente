import { ScrollView, StyleSheet, View } from 'react-native';
import Navbar from './navbar';
import Header from './header';
import Cards from './cards';

export default function Home() {
    return (
        <View style={styles.container}>
            <Navbar />
            <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
                <Header />
                <Cards />
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f9fafb',
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        paddingBottom: 20,
    },
});
