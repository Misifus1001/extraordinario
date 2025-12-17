import { View, Text, Button, FlatList, Modal } from 'react-native'
import { useState, useContext } from 'react'
import { UsuarioContext } from '../context/UsuarioContext'

import {UsuarioForm} from './UsuariosForm'


const UsuariosView = () => {
    const { registrarUsuario, usuarios, editarUsuario, deleteUsuario } = useContext(UsuarioContext)

    const [modalVisible, setModalVisible] = useState(false)
    const [editingUser, setEditingUser] = useState(null)

    return (
        <View style={{ marginTop: 50, padding: 20 }}>

            <Button
                title='Crear usuario'
                onPress={() => {
                    setEditingUser(null)
                    setModalVisible(true)
                }}
            />

            <FlatList
                data={usuarios}
                keyExtractor={(usuario) => usuario.id.toString()}
                renderItem={({ item }) => (
                    <View style={{ marginVertical: 10, padding: 10, borderWidth: 1 }}>
                        <Text>ID: {item.id}</Text>
                        <Text>Nombre: {item.nombre}</Text>

                        <View style={{ flexDirection: 'row', marginTop: 10, gap: 10 }}>
                            <Button
                                title='Editar'
                                onPress={() => {
                                    setEditingUser(item)
                                    setModalVisible(true)
                                }}
                            />

                            <Button
                                title='Eliminar'
                                color='red'
                                onPress={() => deleteUsuario(item.id)}
                            />
                        </View>
                    </View>
                )}
            />

            <Modal visible={modalVisible} animationType="slide" transparent>
                <View style={{ flex: 1, justifyContent: 'center', padding: 20, backgroundColor: '#00000077' }}>
                    <View style={{ backgroundColor: 'white', padding: 20, borderRadius: 10 }}>
                        <UsuarioForm
                            initialName={editingUser?.nombre || ''}
                            onSubmit={(nombre) => {
                                if (editingUser) {
                                    editarUsuario(editingUser.id, nombre)
                                } else {
                                    registrarUsuario(nombre)
                                }
                                setModalVisible(false)
                            }}
                            onCancel={() => setModalVisible(false)}
                        />
                    </View>
                </View>
            </Modal>
        </View>
    )
}

export { UsuariosView }
