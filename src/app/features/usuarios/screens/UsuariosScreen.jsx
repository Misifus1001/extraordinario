
import { useContext } from 'react'
import { UsuariosView } from '../components/UsuariosView'
import { UsuarioContext } from '../context/UsuarioContext'

export default function UsuariosScreen() {

    const {usuarios} = useContext(UsuarioContext);
    
    return (
        <UsuariosView />
    )
}