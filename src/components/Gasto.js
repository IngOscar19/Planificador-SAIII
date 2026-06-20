import React from 'react';
import { View, Text, StyleSheet, Pressable, Image } from 'react-native';
import { formatearCantidad, formatearFecha } from '../helpers';

const diccionarioIconos = {
    ahorro: require('../img/icono_ahorro.png'),
    comida: require('../img/icono_comida.png'),
    casa: require('../img/icono_casa.png'),
    gastos: require('../img/icono_gastos.png'),
    ocio: require('../img/icono_ocio.png'),
    salud: require('../img/icono_salud.png'),
    suscripciones: require('../img/icono_suscripciones.png')
};

const Gasto = ({ gasto, setModalVisible, setGasto }) => {
    const { nombre, cantidad, categoria, fecha } = gasto;

    const handleAccion = () => {
        setModalVisible(true);
        setGasto(gasto);
    }

    return (
        <Pressable onPress={handleAccion}>
            <View style={styles.contenedor}>
                <View style={styles.contenido}>
                    
                    <Image 
                        style={styles.icono}
                        source={diccionarioIconos[categoria]}
                    />
                    
                    <View style={styles.contenedorTexto}>
                        <Text style={styles.categoria}>{categoria}</Text>
                        <Text style={styles.nombre}>{nombre}</Text>
                        <Text style={styles.fecha}>{formatearFecha(fecha)}</Text>
                    </View>
                </View>
                <Text style={styles.cantidad}>{formatearCantidad(cantidad)}</Text>
            </View>
        </Pressable>
    );
};

const styles = StyleSheet.create({
    contenedor: {
        backgroundColor: '#FFF',
        marginBottom: 20,
        padding: 20,
        borderRadius: 10,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.23,
        shadowRadius: 2.62,
        elevation: 4,
    },
    contenido: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1
    },
    // 3. Ajustamos el estilo del icono para que la imagen se vea bien
    icono: {
        width: 50,
        height: 50,
        marginRight: 15,
    },
    contenedorTexto: {
        flex: 1,
    },
    categoria: {
        color: '#94A3B8',
        fontSize: 14,
        fontWeight: 'bold',
        textTransform: 'uppercase',
        marginBottom: 5
    },
    nombre: {
        fontSize: 18,
        color: '#334155',
        marginBottom: 5
    },
    fecha: {
        fontWeight: 'bold',
        color: '#DB2777',
    },
    cantidad: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#000'
    }
});

export default Gasto;