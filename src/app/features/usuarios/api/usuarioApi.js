import axios from "axios";

const api = axios.create({
    baseURL: 'https://unkneaded-deepeningly-sandra.ngrok-free.dev',
    timeout: 10000
});

const obtenerUsuarios = () => api.get('/usuarios');

const crearUsuario = (usuarioDto) => {
    console.log(usuarioDto);
    
    return api.post('/usuarios', usuarioDto);
};

const actualizarUsuario = (id, usuarioDto) => {
    return api.put(`/usuarios/edit/${id}`, usuarioDto);
};

const eliminarUsuario = (id) => api.post(`/usuarios/delete/${id}`);
export {
    obtenerUsuarios,
    crearUsuario,
    actualizarUsuario,
    eliminarUsuario
};
