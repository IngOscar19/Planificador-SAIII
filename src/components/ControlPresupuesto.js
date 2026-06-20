import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { formatearCantidad } from '../helpers';

const ControlPresupuesto = ({ presupuesto, gastos, resetearApp }) => {
  const [disponible, setDisponible] = useState(0);
  const [gastado, setGastado] = useState(0);

  useEffect(() => {
    const totalGastado = gastos.reduce((total, gasto) => total + Number(gasto.cantidad), 0);
    const totalDisponible = Number(presupuesto) - totalGastado;

    setGastado(totalGastado);
    setDisponible(totalDisponible);
  }, [gastos, presupuesto]);

  return (
    <View style={styles.contenedor}>
      
     <View style={styles.centrarGrafica}>
        <View style={styles.graficaFalsa}>
            <Text style={styles.porcentaje}>0%</Text>
            <Text style={styles.textoGastado}>Gastado</Text>
        </View>
      </View>

      <View style={styles.contenedorTextos}>
        <Pressable style={styles.botonReset} onPress={resetearApp}>
            <Text style={styles.textoBotonReset}>Reiniciar App</Text>
        </Pressable>

        <Text style={styles.texto}>
          <Text style={styles.label}>Presupuesto: </Text>
          {formatearCantidad(presupuesto)}
        </Text>
        <Text style={styles.texto}>
          <Text style={styles.label}>Disponible: </Text>
          {formatearCantidad(disponible)}
        </Text>
        <Text style={styles.texto}>
          <Text style={styles.label}>Gastado: </Text>
          {formatearCantidad(gastado)}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  contenedor: {
    backgroundColor: '#FFF',
    width: '90%',
    borderRadius: 10,
    padding: 20,
    marginTop: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    elevation: 5,
  },
  centrarGrafica: {
      alignItems: 'center'
  },
  graficaFalsa: {
      width: 200,
      height: 200,
      borderRadius: 100, 
      borderWidth: 20, 
      borderColor: '#F5F5F5',
      justifyContent: 'center',
      alignItems: 'center',
  },
  porcentaje: {
      fontSize: 50,
      color: '#3b82f6',
      fontWeight: '900',
      textAlign: 'center'
  },
  contenedorTextos: {
      marginTop: 20
  },
  botonReset: {
      backgroundColor: '#DB2777',
      padding: 10,
      borderRadius: 5,
      marginBottom: 20
  },
  textoBotonReset: {
      textAlign: 'center',
      color: '#FFF',
      fontWeight: 'bold',
      textTransform: 'uppercase'
  },
  texto: {
    fontSize: 20,
    textAlign: 'center',
    marginBottom: 10,
    color: '#333',
  },
  label: {
    fontWeight: 'bold',
    color: '#3b82f6',
  }
});

export default ControlPresupuesto;