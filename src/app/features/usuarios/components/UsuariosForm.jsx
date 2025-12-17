import { View, TextInput, Button, Text } from 'react-native'
import { useState } from 'react'

const UsuarioForm = ({ initialName, onSubmit, onCancel }) => {
    const [nombre, setNombre] = useState(initialName)

    return (
        <View>
            <Text style={{ fontSize: 18, marginBottom: 10 }}>Nombre</Text>

            <TextInput
                value={nombre}
                onChangeText={setNombre}
                style={{
                    borderWidth: 1,
                    padding: 10,
                    marginBottom: 20,
                    borderRadius: 6
                }}
            />

            <Button title='Guardar' onPress={() => onSubmit(nombre)} />

            <View style={{ height: 10 }} />

            <Button title='Cancelar' color='red' onPress={onCancel} />
        </View>
    )
}

export {UsuarioForm}
