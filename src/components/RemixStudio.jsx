import React, { useState } from 'react';
import { Upload, Image, Music, Video, Palette, Share2 } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

const RemixStudio = () => {
  const [selectedContent, setSelectedContent] = useState(null);
  const [remixTools, setRemixTools] = useState('filters');
  const [paid, setPaid] = useState(false);
  const { createSession } = usePaymentContext();

  const handlePaywall = async () => {
    try {
      await createSession();
      setPaid(true);
    } catch (error) {
      console.error('Payment failed:', error);
    }
  };

  const contentTypes = [
    { id: 'image', name: 'Images', icon: Image, count: 24 },
    { id: 'video', name: 'Videos', icon: Video, count: 12 },
    { id: 'audio', name: 'Audio', icon: Music, count: 8 }
  ];

  const remixOptions = [
    { id: 'filters', name: 'Filters', icon: Palette },
    { id: 'overlay', name: 'Overlay', icon: Image },
    { id: 'effects', name: 'Effects', icon: Video }
  ];

  if (!paid) {
    return (
      <div className="py-6 space-y-6">
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Palette className="w-8 h-8 text-accent" />
          </div>
          <h2 className="text-xl font-bold mb-2">Access Remix Studio</h2>
          <p className="text-text/70 mb-6 px-4">
            Unlock powerful remix tools to create and monetize derivative content
          </p>
          <button
            onClick={handlePaywall}
            className="bg-accent text-bg px-6 py-3 rounded-lg font-semibold hover:bg-accent/90 transition-colors"
          >
            Pay $0.001 to Access
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="py-6 space-y-6">
      <div className="text-center">
        <h2 className="text-xl font-bold mb-2">Remix Studio</h2>
        <p className="text-text/70">Create, modify, and enhance content</p>
      </div>

      {/* Content Type Selection */}
      <div className="space-y-4">
        <h3 className="font-semibold">Select Content Type</h3>
        <div className="grid grid-cols-3 gap-3">
          {contentTypes.map((type) => (
            <button
              key={type.id}
              onClick={() => setSelectedContent(type.id)}
              className={`p-4 rounded-lg border transition-all ${
                selectedContent === type.id
                  ? 'border-accent bg-accent/10'
                  : 'border-border hover:border-accent/50'
              }`}
            >
              <type.icon className="w-6 h-6 mx-auto mb-2" />
              <div className="text-sm font-medium">{type.name}</div>
              <div className="text-xs text-text/60">{type.count} available</div>
            </button>
          ))}
        </div>
      </div>

      {/* Upload Area */}
      <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-accent/50 transition-colors">
        <Upload className="w-8 h-8 mx-auto mb-3 text-text/60" />
        <p className="font-medium mb-1">Upload your content</p>
        <p className="text-sm text-text/60">Drag and drop or click to select</p>
      </div>

      {/* Remix Tools */}
      {selectedContent && (
        <div className="space-y-4">
          <h3 className="font-semibold">Remix Tools</h3>
          <div className="flex gap-2">
            {remixOptions.map((tool) => (
              <button
                key={tool.id}
                onClick={() => setRemixTools(tool.id)}
                className={`flex-1 p-3 rounded-lg border transition-all ${
                  remixTools === tool.id
                    ? 'border-accent bg-accent/10'
                    : 'border-border hover:border-accent/50'
                }`}
              >
                <tool.icon className="w-5 h-5 mx-auto mb-1" />
                <div className="text-xs">{tool.name}</div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex gap-3">
        <button className="flex-1 bg-primary text-white py-3 rounded-lg font-medium hover:bg-primary/90 transition-colors">
          Create Remix
        </button>
        <button className="p-3 border border-border rounded-lg hover:border-accent transition-colors">
          <Share2 className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default RemixStudio;