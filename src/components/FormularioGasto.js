import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, Alert } from 'react-native';

const FormularioGasto = ({ handleGasto }) => {
  const [nombre, setNombre] = useState('');
  const [cantidad, setCantidad] = useState('');

  const agregarGasto = () => {
    // Validar que no haya campos vacíos
     if ([nombre, cantidad].includes('')) {
      Alert.alert('Error', 'Ambos campos son obligatorios');
      return;
    }

    // Validar que la cantidad sea positiva
    if (Number(cantidad) <= 0) {
      Alert.alert('Error', 'La cantidad debe ser mayor a 0');
      return;
    }

    
    handleGasto({ nombre, cantidad });

   
    setNombre('');
    setCantidad(''); 
  };

  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>Nuevo Gasto</Text>

      <TextInput
        style={styles.input}
        placeholder="Nombre del Gasto (Ej. Comida)"
        value={nombre}
        onChangeText={setNombre}
      />

      <TextInput
        style={styles.input}
        placeholder="Cantidad (Ej. 300)"
        keyboardType="numeric"
        value={cantidad}
        onChangeText={setCantidad}
      />

      <Pressable style={styles.boton} onPress={agregarGasto}>
        <Text style={styles.btnText}>Agregar Gasto</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  contenedor: {
    backgroundColor: '#FFF',
    width: '90%',
    borderRadius: 10,
    padding: 20,
    marginTop: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    elevation: 5,
  },
  titulo: {
    textAlign: 'center',
    fontSize: 22,
    color: '#3b82f6',
    marginBottom: 10,
    fontWeight: 'bold',
  },
  input: {
    backgroundColor: '#F5F5F5',
    padding: 10,
    borderRadius: 10,
    marginTop: 15,
  },
  boton: {
    backgroundColor: '#1048A4',
    padding: 10,
    borderRadius: 10,
    marginTop: 20,
  },
  btnText: {
    textAlign: 'center',
    color: '#FFF',
    fontWeight: 'bold',
    textTransform: 'uppercase',
  }
});

export default FormularioGasto;