import { useState } from 'react';

const Formulario = ({ handleAlert }) => {
const [nombre, setNombre] = useState('');
const [email, setEmail] = useState('');
const [password, setPassword] = useState('');
const [confirmPassword, setConfirmPassword] = useState('');


const validarDatos = (e) => {
    e.preventDefault();
    if (nombre === '' || email === '' || password === '' || confirmPassword === '') {
    handleAlert('Todos los campos son obligatorios', 'danger');
    return;
    }
    if (!email.includes('@')) {
    handleAlert('El email debe contener un @', 'danger');
    return;
    }
    if (password !== confirmPassword) {
    handleAlert('Las contraseñas no coinciden', 'danger');
    return;
    }
    handleAlert('Registro exitoso', 'success');
    setNombre('');
    setEmail('');
    setPassword('');
    setConfirmPassword('');
};

return (
    <form className="formulario" onSubmit={validarDatos}>
    <div className="form-group">
        <label>Nombre</label>
        <input
        type="text"
        name="nombre"
        className="form-control"
        onChange={(e) => setNombre(e.target.value)}
        value={nombre}
        />
    </div>
    <div className="form-group">
        <label>Email</label>
        <input
        type="email"
        name="email"
        className="form-control"
        onChange={(e) => setEmail(e.target.value)}
        value={email}
        />
    </div>
    <div className="form-group">
        <label>Contraseña</label>
        <input
        type="password"
        name="password"
        className="form-control"
        onChange={(e) => setPassword(e.target.value)}
        value={password}
        />
    </div>
    <div className="form-group">
        <label>Confirma contraseña</label>
        <input
        type="password"
        name="confirmPassword"
        className="form-control"
        onChange={(e) => setConfirmPassword(e.target.value)}
        value={confirmPassword}
        />
    </div>
    <button type="submit" className="btn btn-success w-100">
        Registrarse
    </button>
    </form>
);
};

export default Formulario;