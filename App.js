import React from 'react';
import {
    SectionList,
    Image,
    TouchableOpacity,
    StyleSheet,
    Text,
    View,
    StatusBar,
    Button,
    Alert,
} from 'react-native';

const pokemonSections = [
    {
        title: '🐉 Dragon',
        color: '#f1064d',
        data: [
            {
                name: 'Mega Latias EX',
                cardUrl: 'https://assets.pokemon.com/static-assets/content-assets/cms2/img/cards/web/MEP/MEP_EN_11.png',
            },
            {
                name: 'M Latios EX',
                cardUrl: 'https://assets.pokemon.com/static-assets/content-assets/cms2/img/cards/web/XY6/XY6_EN_59.png',
            },
        ],
    },
    {
        title: '🪄 Physic',
        color: '#9071df',
        data: [
            {
                name: 'MewTwo V',
                cardUrl: 'https://assets.pokemon.com/static-assets/content-assets/cms2/img/cards/web/SWSHP/SWSHP_EN_SWSH223.png',
            },
            {
                name: 'Galarian Rapidash V',
                cardUrl: 'https://assets.pokemon.com/static-assets/content-assets/cms2/img/cards/web/SWSHP/SWSHP_EN_SWSH111.png',
            },
        ],
    },
];

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: 30,
    },
    addButtonContainer: {
        marginHorizontal: 30,
        marginBottom: 10,
        alignItems: 'center',
    },
    addButton: {
        backgroundColor: '#007AFF',
        borderRadius: 8,
        paddingHorizontal: 18,
        paddingVertical: 10,
    },
    addButtonText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 18,
    },
    sectionHeader: {
        paddingVertical: 10,
        alignItems: 'center',
    },
    sectionHeaderText: {
        fontWeight: 'bold',
        fontSize: 20,
        letterSpacing: 2,
    },
    itemContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginHorizontal: 10,
        marginVertical: 4,
        backgroundColor: '#f4f4f4',
        borderRadius: 12,
        padding: 10,
        borderWidth: 2,
        borderColor: '#ececec',
    },
    pokemonName: {
        flex: 1,
        fontSize: 16,
        textAlign: 'left',
        minWidth: 90,
        fontWeight: '500',
    },
    cardImage: {
        width: 100,
        height: 140,
        resizeMode: 'contain',
        marginLeft: 10,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#bdbdbd',
        backgroundColor: '#fff',
    },
    topSpacer: {
        height: 10,
    },
});

const handleAddPokemon = () => {
    Alert.alert('Add Pokemon', 'Functionality coming soon!');
};

const App = () => (
    <View style={styles.container}>
        <StatusBar barStyle="dark-content" />
        <View style={styles.addButtonContainer}>
            <TouchableOpacity style={styles.addButton} onPress={handleAddPokemon}>
                <Text style={styles.addButtonText}>ADD POKEMON</Text>
            </TouchableOpacity>
        </View>
        <View style={styles.topSpacer} />
        <SectionList
            sections={pokemonSections}
            keyExtractor={(item) => item.name}
            renderItem={({ item }) => (
                <TouchableOpacity style={styles.itemContainer} onPress={() => Alert.alert(item.name)}>
                    <Text style={styles.pokemonName}>{item.name}</Text>
                    <Image source={{ uri: item.cardUrl }} style={styles.cardImage} />
                </TouchableOpacity>
            )}
            renderSectionHeader={({ section: { title, color } }) => (
                <View style={[styles.sectionHeader, { backgroundColor: color }]}>
                    <Text style={styles.sectionHeaderText}>{title}</Text>
                </View>
            )}
        />
    </View>
);

export default App;