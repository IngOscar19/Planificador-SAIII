import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, Alert, SafeAreaView, Keyboard, TouchableWithoutFeedback } from 'react-native';
import { Picker } from '@react-native-picker/picker';

const FormularioGasto = ({ setModalVisible, handleGasto, gasto, setGasto, eliminarGasto }) => {
  const [nombre, setNombre] = useState('');
  const [cantidad, setCantidad] = useState('');
  const [categoria, setCategoria] = useState('');
  const [id, setId] = useState('');
  const [fecha, setFecha] = useState('');

  useEffect(() => {
    if(Object.keys(gasto).length > 0) {
      setNombre(gasto.nombre);
      setCantidad(gasto.cantidad.toString());
      setCategoria(gasto.categoria);
      setId(gasto.id);
      setFecha(gasto.fecha);
    }
  }, [gasto]);

  const guardarGasto = () => {
    Keyboard.dismiss();
    if ([nombre, cantidad, categoria].includes('')) {
      Alert.alert('Error', 'Todos los campos son obligatorios');
      return;
    }
    handleGasto({ nombre, cantidad, categoria, id, fecha });
    setModalVisible(false);
  };

  const confirmarEliminar = () => {
    Alert.alert(
        '¿Deseas eliminar este gasto?',
        'Un gasto eliminado no se puede recuperar',
        [
            { text: 'No', style: 'cancel' },
            { text: 'Sí, Eliminar', onPress: () => {
                eliminarGasto(id);
                setModalVisible(false);
            }}
        ]
    );
  };

  return (
    <SafeAreaView style={styles.contenedor}>
      
      <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
        <View style={{ flex: 1 }}> 
          
          <View style={styles.contenedorBotones}>
            <Pressable style={[styles.btn, styles.btnCancelar]} onPress={() => {
                setModalVisible(false);
                setGasto({});
            }}>
              <Text style={styles.btnTexto}>Cancelar</Text>
            </Pressable>

            {!!id && (
                <Pressable style={[styles.btn, styles.btnEliminar]} onPress={confirmarEliminar}>
                    <Text style={styles.btnTexto}>Eliminar</Text>
                </Pressable>
            )}
          </View>

          <View style={styles.formulario}>
            <Text style={styles.titulo}>{gasto?.nombre ? 'Editar Gasto' : 'Nuevo Gasto'}</Text>

            <View style={styles.campo}>
                <Text style={styles.label}>Nombre Gasto</Text>
                <TextInput
                style={styles.input}
                placeholder="Ej. Comida"
                value={nombre}
                onChangeText={setNombre}
                />
            </View>

            <View style={styles.campo}>
                <Text style={styles.label}>Cantidad Gasto</Text>
                <TextInput
                style={styles.input}
                placeholder="Ej. 300"
                keyboardType="numeric"
                value={cantidad}
                onChangeText={setCantidad}
                />
            </View>

            <View style={styles.campo}>
                <Text style={styles.label}>Categoría Gasto</Text>
                <View style={styles.pickerContainer}>
                    <Picker
                        selectedValue={categoria}
                        onValueChange={(valor) => setCategoria(valor)}
                    >
                        {/* Tus opciones del Picker */}
                        <Picker.Item label="-- Seleccione --" value="" />
                        <Picker.Item label="Ahorro" value="ahorro" />
                        <Picker.Item label="Comida" value="comida" />
                        <Picker.Item label="Casa" value="casa" />
                        <Picker.Item label="Gastos Varios" value="gastos" />
                        <Picker.Item label="Ocio" value="ocio" />
                        <Picker.Item label="Salud" value="salud" />
                        <Picker.Item label="Suscripciones" value="suscripciones" />
                    </Picker>
                </View>
            </View>

            <Pressable style={styles.botonSubmit} onPress={guardarGasto}>
              <Text style={styles.btnSubmitText}>{gasto?.nombre ? 'Guardar Cambios Gasto' : 'Agregar Gasto'}</Text>
            </Pressable>
          </View>
          
        </View>
      </TouchableWithoutFeedback>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  contenedor: {
    backgroundColor: '#1E40AF',
    flex: 1,
  },
  contenedorBotones: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingHorizontal: 20,
      marginTop: 20
  },
  btn: {
      padding: 10,
      marginTop: 20,
      borderRadius: 5,
      width: '45%'
  },
  btnCancelar: {
      backgroundColor: '#DB2777',
  },
  btnEliminar: {
      backgroundColor: '#EF4444'
  },
  btnTexto: {
      textAlign: 'center',
      color: '#FFF',
      fontWeight: 'bold',
      textTransform: 'uppercase'
  },
  formulario: {
      backgroundColor: '#FFF',
      marginHorizontal: 20,
      borderRadius: 10,
      paddingVertical: 40,
      paddingHorizontal: 20,
      marginTop: 30,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 6 },
      elevation: 5,
  },
  titulo: {
    textAlign: 'center',
    fontSize: 28,
    color: '#64748B',
    marginBottom: 30,
    fontWeight: 'bold',
  },
  campo: {
      marginVertical: 10
  },
  label: {
      color: '#64748B',
      textTransform: 'uppercase',
      fontSize: 16,
      fontWeight: 'bold'
  },
  input: {
    backgroundColor: '#F5F5F5',
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
  },
  pickerContainer: {
      backgroundColor: '#F5F5F5',
      borderRadius: 10,
      marginTop: 10
  },
  botonSubmit: {
    backgroundColor: '#1048A4',
    padding: 15,
    borderRadius: 10,
    marginTop: 30,
  },
  btnSubmitText: {
    textAlign: 'center',
    color: '#FFF',
    fontWeight: 'bold',
    textTransform: 'uppercase',
  }
});

export default FormularioGasto;