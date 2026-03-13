import React, { useEffect, useState } from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Skeleton } from '../components/ui/Skeleton';

const Toggle = ({ checked, onChange }) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    onClick={() => onChange(!checked)}
    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-teal-500 ${checked ? 'bg-accent' : 'bg-surface2 border border-border'
      }`}
  >
    <span
      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200 ${checked ? 'translate-x-6' : 'translate-x-1'
        }`}
    />
  </button>
);

const SettingRow = ({ label, description, children }) => (
  <div className="flex items-center justify-between gap-4 py-3">
    <div className="min-w-0">
      <p className="text-sm font-medium text-text">{label}</p>
      {description && (
        <p className="text-xs text-muted mt-0.5">{description}</p>
      )}
    </div>
    <div className="flex-shrink-0">{children}</div>
  </div>
);

const SectionTitle = ({ children }) => (
  <h2 className="text-xs font-semibold uppercase tracking-wider text-muted mb-2">
    {children}
  </h2>
);

const Settings = () => {
  const [darkMode, setDarkMode] = useState(true);
  const [streaming, setStreaming] = useState(true);
  const [sounds, setSounds] = useState(false);
  const [memory, setMemory] = useState(true);
  const [analytics, setAnalytics] = useState(false);
  const [model, setModel] = useState('gemini-pro');
  const [language, setLanguage] = useState('en');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const id = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(id);
  }, []);

  return (
    <div className="relative min-h-screen">
      <div className="ai-bg-glow" />
      <div className="relative z-10 flex-1 flex flex-col pb-10">
        <div className="w-full max-w-[760px] mx-auto pt-10 px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Header */}
          <div>
            <h1 className="text-4xl font-semibold tracking-tight">Settings</h1>
            <p className="mt-2 text-gray-300 text-sm">
              Manage your CDMA preferences, model configuration, and privacy controls.
            </p>
          </div>

          {loading ? (
            <div className="space-y-4">
              <Skeleton className="h-4 w-40" />
              <Skeleton className="h-24 w-full" />
              <Skeleton className="h-24 w-full" />
              <Skeleton className="h-24 w-full" />
            </div>
          ) : (
            <>
              {/* Appearance */}
              <Card className="px-5 py-4 space-y-1">
                <SectionTitle>Appearance</SectionTitle>
                <SettingRow label="Dark mode" description="Use the dark theme across CDMA">
                  <Toggle checked={darkMode} onChange={setDarkMode} />
                </SettingRow>
                <SettingRow label="Language">
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="bg-surface2 border border-border rounded-lg px-3 py-1.5 text-xs text-text focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all duration-200"
                  >
                    <option value="en">English</option>
                    <option value="es">Spanish</option>
                    <option value="fr">French</option>
                    <option value="de">German</option>
                    <option value="hi">Hindi</option>
                  </select>
                </SettingRow>
              </Card>

              {/* Model & Chat */}
              <Card className="px-5 py-4 space-y-1">
                <SectionTitle>Model &amp; Chat</SectionTitle>
                <SettingRow label="Default model" description="Choose your default AI model">
                  <select
                    value={model}
                    onChange={(e) => setModel(e.target.value)}
                    className="bg-surface2 border border-border rounded-lg px-3 py-1.5 text-xs text-text focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all duration-200"
                  >
                    <option value="gemini-pro">Gemini Pro</option>
                    <option value="gemini-flash">Gemini Flash</option>
                    <option value="gemini-ultra">Gemini Ultra</option>
                  </select>
                </SettingRow>
                <SettingRow label="Streaming responses" description="Show AI responses as they're generated">
                  <Toggle checked={streaming} onChange={setStreaming} />
                </SettingRow>
                <SettingRow label="Sound effects" description="Play sounds for messages and notifications">
                  <Toggle checked={sounds} onChange={setSounds} />
                </SettingRow>
              </Card>

              {/* Privacy & Data */}
              <Card className="px-5 py-4 space-y-1">
                <SectionTitle>Privacy &amp; Data</SectionTitle>
                <SettingRow label="Memory" description="Allow CDMA to remember context across chats">
                  <Toggle checked={memory} onChange={setMemory} />
                </SettingRow>
                <SettingRow label="Usage analytics" description="Share anonymised usage data to improve CDMA">
                  <Toggle checked={analytics} onChange={setAnalytics} />
                </SettingRow>
              </Card>

              {/* Danger Zone */}
              <Card className="px-5 py-4 space-y-3">
                <SectionTitle>Danger zone</SectionTitle>
                <div className="flex flex-wrap gap-3">
                  <Button variant="outline" size="sm" className="text-red-400 border-red-400/30 hover:bg-red-400/10 transition-all duration-200">
                    Clear all chats
                  </Button>
                  <Button variant="outline" size="sm" className="text-red-400 border-red-400/30 hover:bg-red-400/10 transition-all duration-200">
                    Reset memory
                  </Button>
                  <Button variant="outline" size="sm" className="text-red-400 border-red-400/30 hover:bg-red-400/10 transition-all duration-200">
                    Delete account
                  </Button>
                </div>
              </Card>
            </>
          )}

          {/* Footer info */}
          <p className="text-[11px] text-gray-400 text-center">
            CDMA v0.1.0 · Contextual Digital Memory Assistant
          </p>
        </div>
      </div>
    </div>
  );
};

export default Settings;