
import { useEffect, useState } from 'react';
import { BarChart3, RefreshCw, Trophy } from 'lucide-react';
import api from '../services/api';

function ResultsPanel() {
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const loadResults = async () => {
    try {
        setLoading(true);
        setError('');

        const response = await api.get('/votes/results');

        console.log('Respuesta de resultados:', response.data);

        const data = response.data;

        const resultsList = Array.isArray(data)
            ? data
            : Array.isArray(data.data)
                ? data.data
                : Array.isArray(data.results)
                    ? data.results
                    : [];

        setResults(resultsList);

    } catch (error) {
        console.error('Error cargando resultados:', error.response?.data || error);

        setError(
            error.response?.data?.message ||
            'No fue posible cargar los resultados.'
        );
    } finally {
        setLoading(false);
    }
};

    useEffect(() => {
        loadResults();
    }, []);

    const totalVotes = results.reduce(
        (total, candidate) => total + Number(candidate.total_votes || 0),
        0
    );

    return (
        <section className="results-card">
            <div className="results-header">
                <div>
                    <h2>
                        <BarChart3 size={25} />
                        Resultados electorales
                    </h2>
                    <p>Resumen de los votos registrados.</p>
                </div>

                <button
                    className="refresh-button"
                    onClick={loadResults}
                    disabled={loading}
                    title="Actualizar resultados"
                >
                    <RefreshCw size={18} />
                </button>
            </div>

            {loading ? (
                <p className="empty-state">Cargando resultados...</p>
            ) : error ? (
                <p className="error-text">{error}</p>
            ) : results.length === 0 ? (
                <p className="empty-state">
                    Todavía no hay votos registrados.
                </p>
            ) : (
                <>
                    <div className="total-votes">
                        <span>Total de votos</span>
                        <strong>{totalVotes}</strong>
                    </div>

                    <div className="results-list">
                        {results.map((candidate, index) => {
                            const votes = Number(candidate.total_votes || 0);
                            const percentage = totalVotes > 0
                                ? (votes / totalVotes) * 100
                                : 0;

                            return (
                                <div
                                    className="result-item"
                                    key={candidate.candidate_id || candidate.id}
                                >
                                    <div className="result-info">
                                        <div>
                                            <h3>
                                                {index === 0 && (
                                                    <Trophy size={17} />
                                                )}
                                                {candidate.name}
                                            </h3>
                                            <span>{candidate.party}</span>
                                        </div>

                                        <strong>{votes} votos</strong>
                                    </div>

                                    <div className="progress-bar">
                                        <div
                                            className="progress-fill"
                                            style={{
                                                width: `${percentage}%`
                                            }}
                                        />
                                    </div>

                                    <span className="percentage">
                                        {percentage.toFixed(1)}%
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                </>
            )}
        </section>
    );
}

export default ResultsPanel;
