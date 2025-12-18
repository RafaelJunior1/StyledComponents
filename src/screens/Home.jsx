import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";

export default function TelaStyleSheet() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Tela Com StyleSheet</Text>
            <Button title="Clique Aqui" onPress={() => alert("Você clicou!")}/>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
        backgroundColor: "#1d01f1ff",
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 20,
    },
});