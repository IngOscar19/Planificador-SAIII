import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';

//recibe los props desde app
const ControlPresupuesto = ({ presupuesto, gastos }) => {
  const [disponible, setDisponible] = useState(0);
  const [gastado, setGastado] = useState(0);

 
  useEffect(() => {
    //suma los gastos
    const totalGastado = gastos.reduce(
      (total, gasto) => total + Number(gasto.cantidad),
      0
    );
    const totalDisponible = Number(presupuesto) - totalGastado;

    setGastado(totalGastado);
    setDisponible(totalDisponible);
  }, [gastos, presupuesto]);

  return (
    <View style={styles.contenedor}>
        <Text style={styles.titulo}>Progreso de Gastos</Text>
      <Text style={styles.texto}>
        <Text style={styles.label}>Presupuesto: </Text>${presupuesto}
      </Text>
      <Text style={styles.texto}>
        <Text style={styles.label}>Disponible: </Text>${disponible}
      </Text>
      <Text style={styles.texto}>
        <Text style={styles.label}>Gastado: </Text>${gastado}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
    titulo:{
        fontSize: 28,
        fontWeight: '600',
        color: '#002b6b',
        textAlign: 'center',
        marginTop: 20,
        marginBottom: 24,
    },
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