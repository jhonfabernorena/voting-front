
import { Vote, BarChart3, UserPlus } from 'lucide-react';

function Navbar({ activeTab, setActiveTab }) {
    return (
        <nav className="navbar">
            <div className="navbar-brand">
                <Vote size={26} />
                <span>Voting System</span>
            </div>

            <div className="navbar-links">
                <button
                    className={activeTab === 'vote' ? 'active' : ''}
                    onClick={() => setActiveTab('vote')}
                >
                    <Vote size={18} />
                    Votar
                </button>

                <button
                    className={activeTab === 'register' ? 'active' : ''}
                    onClick={() => setActiveTab('register')}
                >
                    <UserPlus size={18} />
                    Registrarme
                </button>

                <button
                    className={activeTab === 'results' ? 'active' : ''}
                    onClick={() => setActiveTab('results')}
                >
                    <BarChart3 size={18} />
                    Resultados
                </button>
            </div>
        </nav>
    );
}

export default Navbar;
