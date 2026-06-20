import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, Alert, ScrollView, Modal, Pressable, Text } from 'react-native';
import { useState, useEffect } from 'react';
import { generarId } from './src/helpers';

import Header from './src/components/header';
import NuevoPresupuesto from './src/components/NuevoPresupuesto';
import ControlPresupuesto from './src/components/ControlPresupuesto';
import FormularioGasto from './src/components/FormularioGasto';
import ListaGastos from './src/components/ListaGastos';

export default function App() {
  const [presupuesto, setPresupuesto] = useState('');
  const [isValidPresupuesto, setIsValidPresupuesto] = useState(false);
  const [gastos, setGastos] = useState([]);
  
  const [modalVisible, setModalVisible] = useState(false);
  const [gasto, setGasto] = useState({});

  const [filtro, setFiltro] = useState('');
  const [gastosFiltrados, setGastosFiltrados] = useState([]);

  useEffect(() => {
    if(filtro === '') {
      setGastosFiltrados([]);
    } else {
      const gastosFiltradosActualizados = gastos.filter(gasto => gasto.categoria === filtro);
      setGastosFiltrados(gastosFiltradosActualizados);
    }
  }, [filtro]);

  const handlePresupuesto = () => {
    if (!presupuesto || Number(presupuesto) <= 0) {
      Alert.alert('Error', 'El Presupuesto no puede ser 0 o menor');
      return;
    }
    setIsValidPresupuesto(true);
  };

  const handleGasto = (gastoObj) => {
    if(gastoObj.id) {
      // Editar
      const gastosActualizados = gastos.map( g => g.id === gastoObj.id ? gastoObj : g );
      setGastos(gastosActualizados);
    } else {
      // Nuevo Gasto
      gastoObj.id = generarId();
      gastoObj.fecha = Date.now();
      setGastos([...gastos, gastoObj]);
    }
    setModalVisible(!modalVisible);
    setGasto({});
  };

  const eliminarGasto = id => {
    const gastosActualizados = gastos.filter( g => g.id !== id );
    setGastos(gastosActualizados);
    setGasto({});
  };

  const resetearApp = () => {
    Alert.alert(
      '¿Deseas resetear la app?',
      'Esto eliminará presupuesto y gastos',
      [
        { text: 'No', style: 'cancel' },
        { text: 'Sí, Eliminar', onPress: () => {
            setPresupuesto('');
            setGastos([]);
            setIsValidPresupuesto(false);
        }}
      ]
    )
  }

  return (
    <View style={styles.container}>
      <ScrollView>
        <View style={styles.header}>
          <Header />
          {isValidPresupuesto ? (
            <ControlPresupuesto 
              presupuesto={presupuesto} 
              gastos={gastos} 
              resetearApp={resetearApp}
            />
          ) : (
            <NuevoPresupuesto
              presupuesto={presupuesto}
              setPresupuesto={setPresupuesto}
              handlePresupuesto={handlePresupuesto}
            />
          )}
        </View>

        {isValidPresupuesto && (
          <ListaGastos 
              gastos={gastos} 
              setModalVisible={setModalVisible}
              setGasto={setGasto}
              filtro={filtro}
              setFiltro={setFiltro}
              gastosFiltrados={gastosFiltrados}
          />
        )}
      </ScrollView>

      {isValidPresupuesto && (
        <Pressable style={styles.btnAgregar} onPress={() => setModalVisible(true)}>
          <Text style={styles.iconoAgregar}>+</Text>
        </Pressable>
      )}

      {modalVisible && (
        <Modal animationType='slide' visible={modalVisible}>
            <FormularioGasto 
                setModalVisible={setModalVisible}
                handleGasto={handleGasto}
                gasto={gasto}
                setGasto={setGasto}
                eliminarGasto={eliminarGasto}
            />
        </Modal>
      )}

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    backgroundColor: '#3b82f6',
    alignItems: 'center',
    paddingBottom: 40,
    minHeight: 250
  },
  btnAgregar: {
    position: 'absolute',
    bottom: 40,
    right: 30,
    backgroundColor: '#3b82f6',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.30,
    shadowRadius: 4.65,
    elevation: 8,
  },
  iconoAgregar: {
    color: '#FFF',
    fontSize: 40,
    fontWeight: 'bold',
    lineHeight: 45 
  }
});