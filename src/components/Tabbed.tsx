import { useState } from 'react';

export default function TabbedWindow() {
  const [activeTab, setActiveTab] = useState<'one' | 'two'>('one');

  return (
    <div className="w-full max-w-2xl bg-white rounded-lg shadow-xl overflow-hidden flex flex-col">
      <div className="flex border-b border-slate-200">
        <button
          onClick={() => setActiveTab('one')}
          className={`flex-1 py-4 px-6 font-semibold transition-all ${
            activeTab === 'one'
              ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
              : 'text-slate-600 hover:text-slate-800'
          }`}
        >
          Section One
        </button>
        <button
          onClick={() => setActiveTab('two')}
          className={`flex-1 py-4 px-6 font-semibold transition-all ${
            activeTab === 'two'
              ? 'text-emerald-600 border-b-2 border-emerald-600 bg-emerald-50'
              : 'text-slate-600 hover:text-slate-800'
          }`}
        >
          Section Two
        </button>
      </div>

      <div className="p-8 flex flex-col items-center justify-center flex-1">
        {activeTab === 'one' && (
          <div className="animate-fadeIn w-full">
            <h2 className="text-3xl font-bold text-slate-800 mb-4 text-center">Section One</h2>
            <p className="text-slate-600 mb-8 text-center">
              This is the first section of the tabbed interface. Click the "Section Two" tab to switch views.
            </p>
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-12 flex items-center justify-center min-h-64">
              <div className="text-center">
                <div className="w-20 h-20 bg-blue-500 rounded-full mx-auto mb-4"></div>
                <h3 className="text-2xl font-semibold text-slate-700">Content Area One</h3>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'two' && (
          <div className="animate-fadeIn w-full">
            <h2 className="text-3xl font-bold text-slate-800 mb-4 text-center">Section Two</h2>
            <p className="text-slate-600 mb-8 text-center">
              This is the second section of the tabbed interface. Click the "Section One" tab to return.
            </p>
            <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-lg p-12 flex items-center justify-center min-h-64">
              <div className="text-center">
                <div className="w-20 h-20 bg-emerald-500 rounded-full mx-auto mb-4"></div>
                <h3 className="text-2xl font-semibold text-slate-700">Content Area Two</h3>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
