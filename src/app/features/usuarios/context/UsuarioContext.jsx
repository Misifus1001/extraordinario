import { createContext, useEffect, useState } from "react";
import { obtenerUsuarios, crearUsuario, actualizarUsuario, eliminarUsuario } from "../api/usuarioApi";

export const UsuarioContext = createContext();

export const UsuarioProvider = ({ children }) => {

    const [usuarios, setUsuarios] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const cargarUsuarios = async () => {
        setLoading(true);

        try {
            const response = await obtenerUsuarios();
            setUsuarios(response.data);
        } catch (error) {
            setError('Error al cargar usuarios');
            console.error(error);

        } finally {
            setLoading(false);
        }
    }

    const registrarUsuario = async (nombre) => {
        setLoading(true);

        console.log(nombre);
        
        try {
            const response = await crearUsuario({ nombre });
            setUsuarios([...usuarios, response.data]);
        } catch (error) {
            console.error(error);
            setError('Error al guardar usuario');
        } finally {
            setLoading(false);
        }
    };

    const editarUsuario = async (id, newName) => {

        console.log({id});
        console.log({newName});

        setLoading(true);

        try {
            const response = await actualizarUsuario(id, { nombre: newName });
            setUsuarios(usuarios.map((u) => u.id === id ? response.data : u));
            // setUsuarios([...usuarios, response.data]);
        } catch (error) {
            console.error(error);

            setError('Error al actualizar usuario');
        } finally {
            setLoading(false);
        }

    }

    const deleteUsuario = async (id) => {

        setLoading(true);

        try {
            const response = await eliminarUsuario(id);
            // setUsuarios(usuarios.filter((u) => u.id !== id));
            cargarUsuarios();
            // setUsuarios([...usuarios, response.data]);
        } catch (error) {
            console.error(error);
            setError('Error al eliminar usuario');
        } finally {
            setLoading(false);
        }

    }

    useEffect(() => {

        cargarUsuarios();

    }, []);

    return (
        <UsuarioContext.Provider
            value={{
                usuarios,
                loading,
                error,
                registrarUsuario,
                editarUsuario,
                deleteUsuario,
                recargar: cargarUsuarios

            }}
        >
            {children}
        </UsuarioContext.Provider>
    )

}