// import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import CarritoComprasScreen from '../features/carritocompras/screens/CarritoComprasScreen';
import ProductosScreen from '../features/productos/screens/ProductosScreen';
import UsuariosScreen from '../features/usuarios/screens/UsuariosScreen';
import VentasScreen from '../features/ventas/screens/VentasScreen';

const Tab = createBottomTabNavigator();

export default function HomeScreens() {
    return (

        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarBadgeStyle: { backgroundColor: '#fff' },
                tabBarActiveTintColor: '#261f86ff',
                tabBarInactiveTintColor: '#676464ff'
            }}
        >
            <Tab.Screen
                name='CarritoCompras'
                component={CarritoComprasScreen}
            // options={}
            />
            <Tab.Screen
                name='Productos'
                component={ProductosScreen}
            />

            <Tab.Screen
                name='Usuarios'
                component={UsuariosScreen}
            />

            <Tab.Screen
                name='Ventas'
                component={VentasScreen}
            />

        </Tab.Navigator>
    )
}