'use client';

import { useTaskContext } from '@/context/TaskContext';

export default function TimeTravel() {
  const { state, dispatch, canUndo, canRedo } = useTaskContext();
  const { history, currentIndex } = state;

  if (history.length <= 1) {
    return (
      <div className="bg-white rounded-lg shadow p-4 mb-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-2">Time Travel</h2>
        <p className="text-sm text-gray-400">Make changes to enable time travel</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow p-4 mb-6">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg font-semibold text-gray-800">Time Travel</h2>
        <div className="flex gap-2">
          <button
            onClick={() => dispatch({ type: 'UNDO' })}
            disabled={!canUndo}
            className="px-3 py-1 text-sm bg-gray-100 rounded hover:bg-gray-200 disabled:opacity-30 disabled:cursor-not-allowed transition-colors text-gray-700"
          >
            ← Undo
          </button>
          <button
            onClick={() => dispatch({ type: 'REDO' })}
            disabled={!canRedo}
            className="px-3 py-1 text-sm bg-gray-100 rounded hover:bg-gray-200 disabled:opacity-30 disabled:cursor-not-allowed transition-colors text-gray-700"
          >
            Redo →
          </button>
        </div>
      </div>

      <input
        type="range"
        min={0}
        max={history.length - 1}
        value={currentIndex}
        onChange={e => dispatch({ type: 'TIME_TRAVEL', payload: { index: Number(e.target.value) } })}
        className="w-full accent-blue-600"
      />

      <div className="flex justify-between text-xs text-gray-500 mt-1 mb-3">
        <span>Step {currentIndex + 1} of {history.length}</span>
        <span>{history[currentIndex].action}</span>
      </div>

      {/* History log */}
      <div className="max-h-32 overflow-y-auto border-t border-gray-100 pt-2">
        {history.map((entry, i) => (
          <button
            key={i}
            onClick={() => dispatch({ type: 'TIME_TRAVEL', payload: { index: i } })}
            className={`block w-full text-left text-xs px-2 py-1 rounded transition-colors ${
              i === currentIndex
                ? 'bg-blue-50 text-blue-700 font-medium'
                : i > currentIndex
                  ? 'text-gray-300 hover:bg-gray-50'
                  : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <span className="mr-2">{i + 1}.</span>
            {entry.action}
          </button>
        ))}
      </div>
    </div>
  );
}
