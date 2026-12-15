
import { useEffect, useState } from 'react';
import { CheckCircle, AlertCircle, Vote } from 'lucide-react';
import api from '../services/api';

function VotingForm() {
    const [document, setDocument] = useState('');
    const [candidateId, setCandidateId] = useState('');
    const [candidates, setCandidates] = useState([]);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState(null);

    useEffect(() => {
        loadCandidates();
    }, []);

    const loadCandidates = async () => {
    try {
        const response = await api.get('/candidates');

        console.log('Respuesta de candidatos:', response.data);

        const data = response.data;

        const candidatesList = Array.isArray(data)
            ? data
            : Array.isArray(data.data)
                ? data.data
                : Array.isArray(data.candidates)
                    ? data.candidates
                    : [];

        setCandidates(candidatesList);

    } catch (error) {
        console.error('Error cargando candidatos:', error.response?.data || error);

        setMessage({
            type: 'error',
            text: 'No fue posible cargar los candidatos.'
        });
    }
};

    const handleVote = async (e) => {
        e.preventDefault();
        setMessage(null);

        if (!document.trim() || !candidateId) {
            setMessage({
                type: 'error',
                text: 'Completa todos los campos.'
            });
            return;
        }

        try {
            setLoading(true);

            const votersResponse = await api.get('/voters');
            const voters = votersResponse.data.data || votersResponse.data;

            const voter = voters.find(
                (item) => String(item.document).trim() === document.trim()
            );

            if (!voter) {
                setMessage({
                    type: 'error',
                    text: 'No existe un votante registrado con ese documento.'
                });
                return;
            }

            await api.post('/votes', {
                voter_id: voter.id,
                candidate_id: Number(candidateId)
            });

            setMessage({
                type: 'success',
                text: '¡Tu voto fue registrado correctamente!'
            });

            setDocument('');
            setCandidateId('');

        } catch (error) {
            setMessage({
                type: 'error',
                text: error.response?.data?.message ||
                    'No fue posible registrar el voto.'
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="voting-card">
            <div className="section-heading">
                <Vote size={28} />
                <h2>Emite tu voto</h2>
                <p>Ingresa tu documento y selecciona tu candidato.</p>
            </div>

            <form onSubmit={handleVote}>
                <div className="form-group">
                    <label htmlFor="document">Número de documento</label>
                    <input
                        id="document"
                        type="text"
                        value={document}
                        onChange={(e) => setDocument(e.target.value)}
                        placeholder="Ej. 1000000001"
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="candidate">Selecciona un candidato</label>
                    <select
                        id="candidate"
                        value={candidateId}
                        onChange={(e) => setCandidateId(e.target.value)}
                    >
                        <option value="">Seleccionar candidato</option>

                        {candidates.map((candidate) => (
                            <option key={candidate.id} value={candidate.id}>
                                {candidate.name} - {candidate.party}
                            </option>
                        ))}
                    </select>
                </div>

                {message && (
                    <div className={`message ${message.type}`}>
                        {message.type === 'success'
                            ? <CheckCircle size={18} />
                            : <AlertCircle size={18} />
                        }
                        <span>{message.text}</span>
                    </div>
                )}

                <button
                    type="submit"
                    className="submit-button"
                    disabled={loading}
                >
                    {loading ? 'Registrando...' : 'Registrar voto'}
                </button>
            </form>
        </section>
    );
}

export default VotingForm;
