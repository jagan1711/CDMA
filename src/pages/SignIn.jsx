import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { TextInput } from '../components/ui/TextInput';
import { Button } from '../components/ui/Button';
import { Skeleton } from '../components/ui/Skeleton';
import { useAuth } from '../hooks/useAuth';

const SignIn = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    try {
      await login({ email });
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
          <Card className="px-6 py-6">
            <h1 className="text-4xl font-semibold tracking-tight mb-3">
              Sign in
            </h1>
            <p className="text-sm text-gray-300 mb-6">
              Continue to your contextual memory workspace.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <TextInput
                  type="email"
                  label="Email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div>
                <Button
                  type="submit"
                  variant="solid"
                  size="lg"
                  className="w-full"
                  disabled={!email || loading}
                >
                  {loading ? 'Signing in…' : 'Continue'}
                </Button>
              </div>
            </form>

            <p className="mt-4 text-xs text-gray-400">
              Don&apos;t have an account?{' '}
              <Link to="/register" className="text-accent hover:underline">
                Create one
              </Link>
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default SignIn;