import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';
import React from 'react';

// Recibe presupuesto, setPresupuesto y handlePresupuesto como props desde App.js
const NuevoPresupuesto = ({ presupuesto, setPresupuesto, handlePresupuesto }) => {

  return (
    <View style={styles.contenedor}>
      <Text style={styles.label}>Agregar Presupuesto</Text>

      <TextInput
        style={styles.input}
        keyboardType='numeric'
        placeholder='Agrega tu presupuesto: Ej 5000'
        placeholderTextColor="#bababa"
        value={presupuesto}
        onChangeText={setPresupuesto}  // Actualiza el estado en App.js
      />

      
      <Pressable style={styles.boton} onPress={handlePresupuesto}>
        <Text style={styles.btnText}>Agregar Presupuesto</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    paddingHorizontal: 20,
    backgroundColor: '#FFF',
    borderRadius: 10,
    paddingVertical: 40,
    width: '90%',
    marginTop: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    elevation: 5,
  },
  label: {
    textAlign: 'center',
    fontSize: 24,
    color: "#3b82f6",
    marginBottom: 10,
  },
  input: {
    backgroundColor: '#F5F5F5',
    padding: 10,
    borderRadius: 10,
    textAlign: "center",
    marginTop: 30,
  },
  boton: {
    marginTop: 30,
    backgroundColor: '#1048A4',
    padding: 10,
    borderRadius: 10,
  },
  btnText: {
    color: '#FFF',
    textAlign: 'center',
    textTransform: 'uppercase',
    fontWeight: 'bold',
  }
});

export default NuevoPresupuesto;