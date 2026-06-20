import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Gasto from './Gasto';
import { Picker } from '@react-native-picker/picker';

const ListaGastos = ({ gastos, setModalVisible, setGasto, filtro, setFiltro, gastosFiltrados }) => {
    return (
        <View style={styles.contenedor}>
            <View style={styles.filtroContainer}>
                <Text style={styles.tituloFiltro}>Filtrar Gastos</Text>
                <Picker
                    selectedValue={filtro}
                    onValueChange={(valor) => setFiltro(valor)}
                >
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

            <Text style={styles.tituloPrincipal}>Gastos</Text>

            {filtro ? (
                gastosFiltrados.map(gasto => (
                    <Gasto key={gasto.id} gasto={gasto} setModalVisible={setModalVisible} setGasto={setGasto} />
                ))
            ) : (
                gastos.map(gasto => (
                    <Gasto key={gasto.id} gasto={gasto} setModalVisible={setModalVisible} setGasto={setGasto} />
                ))
            )}

            {(gastos.length === 0 || (filtro && gastosFiltrados.length === 0)) && (
                <Text style={styles.noGastos}>No Hay Gastos</Text>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    contenedor: {
        marginTop: 30,
        marginBottom: 100,
        marginHorizontal: 20
    },
    filtroContainer: {
        backgroundColor: '#FFF',
        padding: 20,
        borderRadius: 10,
        marginBottom: 30,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        elevation: 4,
    },
    tituloFiltro: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#3b82f6',
        marginBottom: 10
    },
    tituloPrincipal: {
        color: '#64748B',
        fontSize: 24,
        textAlign: 'center',
        fontWeight: 'bold',
        marginBottom: 20
    },
    noGastos: {
        marginVertical: 20,
        textAlign: 'center',
        fontSize: 20,
        color: '#000'
    }
});

export default ListaGastos;