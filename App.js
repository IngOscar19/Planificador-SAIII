import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, Alert, SafeAreaView } from 'react-native';
import { useState } from 'react';

import Header from './src/components/header';
import NuevoPresupuesto from './src/components/NuevoPresupuesto';
import ControlPresupuesto from './src/components/ControlPresupuesto';
import FormularioGasto from './src/components/FormularioGasto';

export default function App() {
  const [presupuesto, setPresupuesto] = useState('');
  const [isValidPresupuesto, setIsValidPresupuesto] = useState(false);
  const [gastos, setGastos] = useState([]);

  const handlePresupuesto = () => {
    if (!presupuesto || Number(presupuesto) <= 0) {
      Alert.alert('Error', 'El presupuesto debe ser un número mayor a 0');
      return;
    }
    setIsValidPresupuesto(true);
  };

  const handleGasto = (gasto) => {
    setGastos([...gastos, { ...gasto, id: Date.now() }]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Header />
        {isValidPresupuesto ? (
          <ControlPresupuesto presupuesto={presupuesto} gastos={gastos} />
        ) : (
          <NuevoPresupuesto
            presupuesto={presupuesto}
            setPresupuesto={setPresupuesto}
            handlePresupuesto={handlePresupuesto}
          />
        )}
      </View>

      {isValidPresupuesto && (
        <FormularioGasto handleGasto={handleGasto} />
      )}

      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
  },
  header: {
    backgroundColor: '#3b82f6',
    width: '100%',
    alignItems: 'center',
    paddingBottom: 30,
  },
});