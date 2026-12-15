
import { useState } from 'react';
import Navbar from './components/Navbar';
import VotingForm from './components/VotingForm';
import ResultsPanel from './components/ResultsPanel';
import VoterRegistration from './components/VoterRegistration';


function App() {
    const [activeTab, setActiveTab] = useState('vote');

    return (
        <div className="app">
            <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

            <main className="main-content">
                {activeTab === 'vote' && <VotingForm />}
                {activeTab === 'results' && <ResultsPanel />}
                {activeTab === 'register' && <VoterRegistration />}
            </main>

            <footer className="footer">
                <p>Voting System © 2026 - Sistema de votaciones</p>
            </footer>
        </div>
    );
}

export default App;

