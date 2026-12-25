'use client';

import { useEffect, useState } from 'react';
import { useParams, useSearchParams } from 'next/navigation';
import { ShoppingCart } from 'lucide-react';
import {
  INVITE_APP_STORE_URL,
  INVITE_COPY,
  INVITE_GOOGLE_PLAY_URL,
} from '@/functions/_lib/inviteCopy';

function InviteContent() {
  const params = useParams();
  const searchParams = useSearchParams();
  const invitationId = params.id as string;
  const copy = INVITE_COPY[params.locale as keyof typeof INVITE_COPY] ?? INVITE_COPY.en;
  const [loading, setLoading] = useState(true);
  const listName = searchParams.get('listName');

  useEffect(() => {
    const timers: number[] = [];
    // Try to open the app immediately
    const openApp = () => {
      const appUrl = `zulist://invite?id=${invitationId}`;
      
      // Try multiple methods to open the app
      try {
        window.location.href = appUrl;
      } catch (e) {
        console.log('Method 1 failed:', e);
      }

      // Create hidden iframe as fallback
      try {
        const iframe = document.createElement('iframe');
        iframe.style.display = 'none';
        iframe.src = appUrl;
        document.body.appendChild(iframe);
        timers.push(window.setTimeout(() => iframe.remove(), 2000));
      } catch (e) {
        console.log('Method 2 failed:', e);
      }

      // If app doesn't open within 3 seconds, show fallback
      timers.push(window.setTimeout(() => setLoading(false), 3000));
    };

    // Auto-try to open app when page loads
    timers.push(window.setTimeout(openApp, 1000));
    return () => timers.forEach((id) => window.clearTimeout(id));
  }, [invitationId]);

  const handleOpenApp = () => {
    setLoading(true);
    const appUrl = `zulist://invite?id=${invitationId}`;
    
    try {
      window.location.href = appUrl;
    } catch (e) {
      console.error('Failed to open app:', e);
    }

    setTimeout(() => {
      setLoading(false);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-blue-50 to-purple-50 flex items-center justify-center p-4">
      <div className="bg-blue-50 rounded-2xl shadow-xl p-8 md:p-12 text-center max-w-md w-full">
        <div className="w-24 h-24 mx-auto mb-6 bg-blue-600 rounded-2xl flex items-center justify-center">
          <ShoppingCart className="w-12 h-12 text-white" />
        </div>
        
        <h1 className="text-2xl font-bold text-gray-900 mb-4">{copy.title}</h1>
        <p className="text-gray-700 mb-6">{copy.body}</p>
        {listName && (
          <p className="text-gray-600 mb-6">{copy.list}: <strong>{listName}</strong></p>
        )}
        
        {loading && (
          <div className="mb-6">
            <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-600">{copy.opening}</p>
          </div>
        )}
        
        <button
          onClick={handleOpenApp}
          className="bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl w-full"
        >
          {copy.open}
        </button>
        
        <p className="mt-8 text-sm text-gray-600">
          {copy.noApp}<br />
          <a
            href={INVITE_APP_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block py-1.5 text-blue-700 hover:underline"
          >
            {copy.appStore}
          </a>
          <br />
          <a
            href={INVITE_GOOGLE_PLAY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block py-1.5 text-blue-700 hover:underline"
          >
            {copy.googlePlay}
          </a>
        </p>
      </div>
    </div>
  );
}

export default function InvitePageClient() {
  return <InviteContent />;
}

