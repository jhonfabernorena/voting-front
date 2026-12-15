
import { useState } from 'react';
import { UserPlus } from 'lucide-react';
import api from '../services/api';

function VoterRegistration() {
    const [form, setForm] = useState({
        name: '',
        document: ''
    });

    const [message, setMessage] = useState({
        type: '',
        text: ''
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage({ type: '', text: '' });

        if (!form.name.trim() || !form.document.trim()) {
            setMessage({
                type: 'error',
                text: 'Completa todos los campos.'
            });
            return;
        }

        try {
            setLoading(true);

            const response = await api.post('/voters', {
                name: form.name.trim(),
                document: form.document.trim()
            });

            setMessage({
                type: 'success',
                text: response.data.message || 'Votante registrado correctamente.'
            });

            setForm({
                name: '',
                document: ''
            });
        } catch (error) {
            setMessage({
                type: 'error',
                text: error.response?.data?.message ||
                    'No fue posible registrar el votante.'
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="card">
            <div className="card-header">
                <UserPlus size={24} />
                <h2>Registro de votantes</h2>
            </div>

            <p>Registra tus datos para poder participar en la votación.</p>

            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Nombre completo</label>
                    <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Ingresa tu nombre completo"
                    />
                </div>

                <div className="form-group">
                    <label>Documento de identidad</label>
                    <input
                        type="text"
                        name="document"
                        value={form.document}
                        onChange={handleChange}
                        placeholder="Ingresa tu documento"
                    />
                </div>

                {message.text && (
                    <div className={`message ${message.type}`}>
                        {message.text}
                    </div>
                )}

                <button type="submit" disabled={loading}>
                    {loading ? 'Registrando...' : 'Registrarme como votante'}
                </button>
            </form>
        </section>
    );
}

export default VoterRegistration;
