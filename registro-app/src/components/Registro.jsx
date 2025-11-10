import SocialButton from './SocialButton';
import Formulario from './Formulario';
import Alert from './Alert';

const Registro = ({ handleAlert, alertMessage, alertType }) => {
return (
    <div className="card p-4" style={{ maxWidth: '400px', margin: 'auto' }}>
    <h2 className="text-center mb-4">Crea una cuenta</h2>
    <div className="d-flex justify-content-around mb-4">
        <SocialButton icon="fab fa-facebook-f" />
        <SocialButton icon="fab fa-github" />
        <SocialButton icon="fab fa-linkedin-in" />
    </div>
    <Formulario handleAlert={handleAlert} />
    <Alert message={alertMessage} type={alertType} />
    </div>
);
};

export default Registro;