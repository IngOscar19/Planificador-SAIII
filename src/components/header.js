import { View, Text, StyleSheet } from 'react-native';
import React from 'react';

const Header = () => {
  return (
    <View style={styles.header}>
      <Text style={styles.texto}>Planificador de Gastos</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#3b82f6',
  },
  texto: {
    textAlign: 'center',
    fontSize: 22,
    color: '#FFF',
    textTransform: 'uppercase',
    fontWeight: 'bold',
    paddingTop: 70,
  }
});

export default Header;