/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { AuthScreen } from './components/AuthScreen';
import { PollList } from './components/PollList';
import { AdminDashboard } from './components/AdminDashboard';
import { PollForm } from './components/PollForm';
import { VoteModal } from './components/VoteModal';
import { ResultsModal } from './components/ResultsModal';
import { useFirebase } from './hooks/useFirebase';
import { Poll } from './types';

export default function App() {
  const { 
    user, 
    polls, 
    userVotes, 
    loading, 
    authLoading, 
    login, 
    logout, 
    createPoll, 
    togglePoll, 
    deletePoll, 
    vote 
  } = useFirebase();

  const [activeTab, setActiveTab] = useState<'polls' | 'admin'>('polls');
  const [showPollForm, setShowPollForm] = useState(false);
  const [selectedPollForVote, setSelectedPollForVote] = useState<Poll | null>(null);
  const [selectedPollForResults, setSelectedPollForResults] = useState<Poll | null>(null);
  const [isActionLoading, setIsActionLoading] = useState(false);

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#E4E3E0] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-[#141414] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) {
    return <AuthScreen onLogin={login} isLoading={authLoading} />;
  }

  const handleCreatePoll = async (data: { title: string; description: string; options: string[] }) => {
    setIsActionLoading(true);
    try {
      await createPoll(data);
      setShowPollForm(false);
    } finally {
      setIsActionLoading(false);
    }
  };

  const handleVote = async (optionId: string) => {
    if (!selectedPollForVote) return;
    setIsActionLoading(true);
    try {
      await vote(selectedPollForVote.id, optionId);
      setSelectedPollForVote(null);
    } finally {
      setIsActionLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#E4E3E0]">
      <Layout 
        user={user} 
        onLogout={logout} 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
      >
        {activeTab === 'polls' ? (
          <PollList 
            polls={polls} 
            onVote={(id) => setSelectedPollForVote(polls.find(p => p.id === id) || null)}
            onViewResults={(id) => setSelectedPollForResults(polls.find(p => p.id === id) || null)}
            userVotes={userVotes}
          />
        ) : (
          <AdminDashboard 
            polls={polls}
            onCreatePoll={() => setShowPollForm(true)}
            onTogglePoll={togglePoll}
            onDeletePoll={deletePoll}
            onViewResults={(id) => setSelectedPollForResults(polls.find(p => p.id === id) || null)}
          />
        )}

        {showPollForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-[#141414]/80 backdrop-blur-sm">
            <div className="max-w-2xl w-full">
              <PollForm 
                onSubmit={handleCreatePoll} 
                onCancel={() => setShowPollForm(false)} 
                isLoading={isActionLoading}
              />
            </div>
          </div>
        )}

        {selectedPollForVote && (
          <VoteModal 
            poll={selectedPollForVote} 
            onClose={() => setSelectedPollForVote(null)} 
            onVote={handleVote}
            isLoading={isActionLoading}
          />
        )}

        {selectedPollForResults && (
          <ResultsModal 
            poll={selectedPollForResults} 
            onClose={() => setSelectedPollForResults(null)} 
          />
        )}
      </Layout>
    </div>
  );
}
