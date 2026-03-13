import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Skeleton } from '../components/ui/Skeleton';
import { useAuth } from '../hooks/useAuth';

const Onboarding = () => {
  const { completeOnboarding } = useAuth();
  const navigate = useNavigate();
  const [prefResearch, setPrefResearch] = useState(true);
  const [prefCoding, setPrefCoding] = useState(true);
  const [loading, setLoading] = useState(false);

  const handleFinish = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      completeOnboarding();
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen">
      <div className="ai-bg-glow" />
      <div className="relative z-10 flex items-center justify-center py-10">
        <div className="w-full max-w-[760px] mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="px-6 py-6 space-y-4">
            <h1 className="text-4xl font-semibold tracking-tight">
              Set your CDMA preferences
            </h1>
            <p className="text-sm text-gray-300">
              Choose how you want CDMA to support your work. You can change these later in Settings.
            </p>

            <form onSubmit={handleFinish} className="space-y-4">
              <label className="flex items-start gap-3 text-sm rounded-lg p-3 hover:bg-surface2/50 transition-colors cursor-pointer">
                <input
                  type="checkbox"
                  className="mt-1 accent-accent"
                  checked={prefResearch}
                  onChange={(e) => setPrefResearch(e.target.checked)}
                />
                <span>
                  <span className="font-medium text-gray-200">Research assistant</span>
                  <br />
                  <span className="text-gray-400">
                    Help me explore topics, summarize content, and answer questions.
                  </span>
                </span>
              </label>

              <label className="flex items-start gap-3 text-sm rounded-lg p-3 hover:bg-surface2/50 transition-colors cursor-pointer">
                <input
                  type="checkbox"
                  className="mt-1 accent-accent"
                  checked={prefCoding}
                  onChange={(e) => setPrefCoding(e.target.checked)}
                />
                <span>
                  <span className="font-medium text-gray-200">Coding companion</span>
                  <br />
                  <span className="text-gray-400">
                    Help me write, review, and debug code across my projects.
                  </span>
                </span>
              </label>

              <div>
                <Button
                  type="submit"
                  variant="solid"
                  size="lg"
                  className="w-full mt-2"
                  disabled={loading}
                >
                  {loading ? 'Saving preferences…' : 'Finish onboarding'}
                </Button>
              </div>
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;