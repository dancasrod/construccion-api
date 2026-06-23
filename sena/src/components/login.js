import React, { useState } from 'react';
import axios from 'axios';

const Login = () => {
    // 1. Estado para manejar los datos del formulario
    const [credenciales, setCredenciales] = useState({ usuario: '', password: '' });
    const [mensaje, setMensaje] = useState('');

    // 2. Función que se ejecuta al enviar el formulario
    const handleLogin = async (e) => {
        e.preventDefault(); // Evita que la página se recargue al enviar
        try {
            // Realizamos la petición POST al backend (Spring Boot)
            const res = await axios.post('http://localhost:8080/api/auth/login', credenciales);
            setMensaje(res.data); // "Autenticación satisfactoria"
        } catch (error) {
            // Si el servidor responde con error (401), entramos aquí
            setMensaje("Error en la autenticación");
        }
    };

    return (
        <div style={{ maxWidth: '300px', margin: '50px auto' }}>
            <h2>Iniciar Sesión</h2>
            <form onSubmit={handleLogin}>
                <div>
                    <label>Usuario:</label>
                    <input 
                        type="text" 
                        onChange={(e) => setCredenciales({...credenciales, usuario: e.target.value})} 
                        required 
                    />
                </div>
                <div>
                    <label>Contraseña:</label>
                    <input 
                        type="password" 
                        onChange={(e) => setCredenciales({...credenciales, password: e.target.value})} 
                        required 
                    />
                </div>
                <button type="submit">Ingresar</button>
            </form>
            {/* Mensaje de feedback para el usuario */}
            <p>{mensaje}</p>
        </div>
    );
};

export default Login;
