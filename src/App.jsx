import { useState } from 'react';
import { PROMPT_DATA, promptFor } from './prompts.js';
import { makePicture } from './make-picture.js';

// ============================================
// MAKEREAL V2 - LAKE PATTERN IMAGE GENERATOR
// ============================================

// ============================================
// MAIN COMPONENT
// ============================================

export default function App() {
  const [sector, setSector] = useState(null);
  const [application, setApplication] = useState(null);
  const [material, setMaterial] = useState(null);
  const [color, setColor] = useState("golden");
  const [generatedPrompt, setGeneratedPrompt] = useState("");
  const [imageUrl, setImageUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const selectedSector = PROMPT_DATA.sectors.find(s => s.id === sector);
  const selectedApplication = selectedSector?.applications.find(a => a.id === application);

  const handleGenerate = async () => {
    const choice = { sector, application, material, color };
    const made = promptFor(choice);
    if (!made) return;
    setGeneratedPrompt(made.prompt);
    setLoading(true);
    setError(null);
    setImageUrl(null);
    try { setImageUrl(await makePicture(choice)); } catch (err) { setError(err.message); }
    setLoading(false);
  };

  const copyPrompt = () => {
    navigator.clipboard.writeText(generatedPrompt);
  };

  const reset = () => {
    setSector(null);
    setApplication(null);
    setMaterial(null);
    setColor("golden");
    setGeneratedPrompt("");
    setImageUrl(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100">
      
      {/* Header */}
      <header className="border-b border-stone-800 bg-stone-950/90 backdrop-blur-sm sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-600 to-amber-800 flex items-center justify-center">
              <span className="text-lg font-bold text-white">M|R</span>
            </div>
            <div>
              <h1 className="text-lg font-semibold text-stone-100">MakeReal</h1>
              <p className="text-xs text-stone-500">Lake Pattern Generator</p>
            </div>
          </div>
          {(sector || application || material) && (
            <button onClick={reset} className="text-xs px-3 py-1.5 text-stone-400 hover:text-stone-200 transition-colors">
              Reset
            </button>
          )}
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          
          {/* Left: Selection Panel */}
          <div className="space-y-6">
            
            {/* Step 1: Sector */}
            <section>
              <h2 className="text-xs uppercase tracking-wider text-stone-500 mb-3">1. Sector</h2>
              <div className="grid grid-cols-3 gap-2">
                {PROMPT_DATA.sectors.map(s => (
                  <button
                    key={s.id}
                    onClick={() => { setSector(s.id); setApplication(null); }}
                    className={`px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                      sector === s.id 
                        ? 'bg-amber-600 text-white' 
                        : 'bg-stone-900 border border-stone-800 text-stone-300 hover:border-stone-600'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </section>

            {/* Step 2: Application */}
            {selectedSector && (
              <section>
                <h2 className="text-xs uppercase tracking-wider text-stone-500 mb-3">2. Application</h2>
                <div className="grid grid-cols-2 gap-2">
                  {selectedSector.applications.map(a => (
                    <button
                      key={a.id}
                      onClick={() => setApplication(a.id)}
                      className={`px-4 py-3 rounded-lg text-sm font-medium transition-all text-left ${
                        application === a.id 
                          ? 'bg-amber-600 text-white' 
                          : 'bg-stone-900 border border-stone-800 text-stone-300 hover:border-stone-600'
                      }`}
                    >
                      {a.label}
                    </button>
                  ))}
                </div>
              </section>
            )}

            {/* Step 3: Material */}
            {selectedApplication && (
              <section>
                <h2 className="text-xs uppercase tracking-wider text-stone-500 mb-3">3. Material</h2>
                <div className="grid grid-cols-3 gap-2">
                  {PROMPT_DATA.materials.map(m => (
                    <button
                      key={m.id}
                      onClick={() => setMaterial(m.id)}
                      className={`px-4 py-3 rounded-lg text-sm transition-all text-left ${
                        material === m.id 
                          ? 'bg-amber-600 text-white' 
                          : 'bg-stone-900 border border-stone-800 text-stone-300 hover:border-stone-600'
                      }`}
                    >
                      <div className="font-medium">{m.label}</div>
                      <div className={`text-xs mt-0.5 ${material === m.id ? 'text-amber-100' : 'text-stone-500'}`}>
                        {m.description}
                      </div>
                    </button>
                  ))}
                </div>
              </section>
            )}

            {/* Step 4: Backlight Color */}
            {material === "backlit" && (
              <section>
                <h2 className="text-xs uppercase tracking-wider text-stone-500 mb-3">4. Backlight Color</h2>
                <div className="grid grid-cols-3 gap-2">
                  {PROMPT_DATA.colors.map(c => (
                    <button
                      key={c.id}
                      onClick={() => setColor(c.id)}
                      className={`px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                        color === c.id 
                          ? c.id === 'golden' ? 'bg-amber-600 text-white'
                          : c.id === 'pink' ? 'bg-pink-600 text-white'
                          : 'bg-blue-600 text-white'
                          : 'bg-stone-900 border border-stone-800 text-stone-300 hover:border-stone-600'
                      }`}
                    >
                      {c.label}
                    </button>
                  ))}
                </div>
              </section>
            )}

            {/* Generate Button */}
            {material && (
              <section className="pt-4">
                <button
                  onClick={handleGenerate}
                  disabled={loading}
                  className="w-full py-4 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white rounded-xl font-semibold text-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Generating...
                    </span>
                  ) : (
                    "Generate Image"
                  )}
                </button>
              </section>
            )}

            

          </div>

          {/* Right: Preview Panel */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="aspect-video bg-stone-900 border border-stone-800 rounded-xl overflow-hidden flex items-center justify-center">
              {loading ? (
                <div className="text-center">
                  <div className="w-12 h-12 border-2 border-amber-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
                  <p className="text-sm text-stone-500">Generating your vision...</p>
                </div>
              ) : imageUrl ? (
                <img src={imageUrl} alt="Generated" className="w-full h-full object-cover" />
              ) : error ? (
                <div className="text-center px-6">
                  <p className="text-red-400 text-sm mb-2">{error}</p>
                </div>
              ) : (
                <div className="text-center px-6">
                  <div className="w-16 h-16 rounded-full bg-stone-800 flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-stone-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <p className="text-stone-500 text-sm">Select options to generate</p>
                  <p className="text-stone-600 text-xs mt-1">Lake pattern • Horizontal wave ridges</p>
                </div>
              )}
            </div>

            {imageUrl && (
              <div className="mt-4 flex gap-2">
                <a 
                  href={imageUrl} 
                  download="makereal-lake.jpg"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2 bg-stone-800 hover:bg-stone-700 text-stone-300 rounded-lg text-sm font-medium text-center transition-colors"
                >
                  Download
                </a>
                <button 
                  onClick={handleGenerate}
                  className="flex-1 py-2 bg-stone-800 hover:bg-stone-700 text-stone-300 rounded-lg text-sm font-medium transition-colors"
                >
                  Regenerate
                </button>
              </div>
            )}

            {/* Selection Summary */}
            {(sector || application || material) && (
              <div className="mt-4 p-4 bg-stone-900/50 border border-stone-800 rounded-lg">
                <h3 className="text-xs uppercase tracking-wider text-stone-500 mb-2">Selection</h3>
                <div className="flex flex-wrap gap-2">
                  {sector && (
                    <span className="text-xs px-2 py-1 bg-stone-800 text-stone-300 rounded">
                      {selectedSector?.label}
                    </span>
                  )}
                  {application && (
                    <span className="text-xs px-2 py-1 bg-stone-800 text-stone-300 rounded">
                      {selectedApplication?.label}
                    </span>
                  )}
                  {material && (
                    <span className="text-xs px-2 py-1 bg-stone-800 text-stone-300 rounded">
                      {PROMPT_DATA.materials.find(m => m.id === material)?.label}
                    </span>
                  )}
                  {material === "backlit" && (
                    <span className={`text-xs px-2 py-1 rounded ${
                      color === 'golden' ? 'bg-amber-900/50 text-amber-300'
                      : color === 'pink' ? 'bg-pink-900/50 text-pink-300'
                      : 'bg-blue-900/50 text-blue-300'
                    }`}>
                      {PROMPT_DATA.colors.find(c => c.id === color)?.label}
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-stone-800 mt-16">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <p className="text-xs text-stone-600 text-center">
            MR Walls • Lake Pattern LoRA • Powered by Flux
          </p>
        </div>
      </footer>
    </div>
  );
}
