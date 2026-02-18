import { useState, useEffect, useCallback, useRef } from 'react';
import type { Voice, PlaybackState } from '@/types';

export function useTTS() {
  const [voices, setVoices] = useState<Voice[]>([]);
  const [selectedVoice, setSelectedVoice] = useState<Voice | null>(null);
  const [playback, setPlayback] = useState<PlaybackState>({
    isPlaying: false,
    currentTime: 0,
    duration: 0,
    speed: 1.0,
    volume: 1.0,
  });
  const [text, setText] = useState('');
  const [utterance, setUtterance] = useState<SpeechSynthesisUtterance | null>(null);
  
  const synthRef = useRef<SpeechSynthesis | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startTimeRef = useRef<number>(0);
  const pausedTimeRef = useRef<number>(0);

  // Initialize speech synthesis
  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      synthRef.current = window.speechSynthesis;
      
      const loadVoices = () => {
        const availableVoices = synthRef.current?.getVoices() || [];
        const mappedVoices: Voice[] = availableVoices.map((v, index) => ({
          id: `${v.lang}-${index}`,
          name: v.name,
          lang: v.lang,
          gender: v.name.toLowerCase().includes('female') ? 'female' : 
                  v.name.toLowerCase().includes('male') ? 'male' : 'neutral',
          flag: getFlagForLang(v.lang),
        }));
        setVoices(mappedVoices);
        
        // Select default voice (prefer English)
        const defaultVoice = mappedVoices.find(v => v.lang.startsWith('en')) || mappedVoices[0];
        if (defaultVoice && !selectedVoice) {
          setSelectedVoice(defaultVoice);
        }
      };

      loadVoices();
      
      // Voices may load asynchronously
      synthRef.current?.addEventListener('voiceschanged', loadVoices);
      
      return () => {
        synthRef.current?.removeEventListener('voiceschanged', loadVoices);
        stop();
      };
    }
  }, []);

  // Get flag emoji for language
  const getFlagForLang = (lang: string): string => {
    const flagMap: Record<string, string> = {
      'en': '🇬🇧',
      'en-US': '🇺🇸',
      'en-GB': '🇬🇧',
      'es': '🇪🇸',
      'fr': '🇫🇷',
      'de': '🇩🇪',
      'it': '🇮🇹',
      'pt': '🇵🇹',
      'ru': '🇷🇺',
      'ja': '🇯🇵',
      'ko': '🇰🇷',
      'zh': '🇨🇳',
      'hi': '🇮🇳',
      'ar': '🇸🇦',
    };
    return flagMap[lang] || '🌐';
  };

  // Create utterance when text or voice changes
  useEffect(() => {
    if (!synthRef.current || !text) return;

    const newUtterance = new SpeechSynthesisUtterance(text);
    
    if (selectedVoice) {
      const voice = synthRef.current.getVoices().find(v => 
        v.name === selectedVoice.name && v.lang === selectedVoice.lang
      );
      if (voice) {
        newUtterance.voice = voice;
      }
    }
    
    newUtterance.rate = playback.speed;
    newUtterance.volume = playback.volume;
    
    newUtterance.onstart = () => {
      setPlayback(prev => ({ ...prev, isPlaying: true }));
      startTimeRef.current = Date.now() - pausedTimeRef.current;
      startTimer();
    };
    
    newUtterance.onend = () => {
      setPlayback(prev => ({ ...prev, isPlaying: false, currentTime: 0 }));
      pausedTimeRef.current = 0;
      stopTimer();
    };
    
    newUtterance.onpause = () => {
      setPlayback(prev => ({ ...prev, isPlaying: false }));
      pausedTimeRef.current = Date.now() - startTimeRef.current;
      stopTimer();
    };
    
    newUtterance.onresume = () => {
      setPlayback(prev => ({ ...prev, isPlaying: true }));
      startTimeRef.current = Date.now() - pausedTimeRef.current;
      startTimer();
    };
    
    newUtterance.onerror = (event) => {
      console.error('Speech synthesis error:', event);
      setPlayback(prev => ({ ...prev, isPlaying: false }));
      stopTimer();
    };

    setUtterance(newUtterance);
    
    // Estimate duration (rough approximation)
    const wordCount = text.split(/\s+/).length;
    const estimatedDuration = (wordCount / 150) * 60; // assuming 150 words per minute
    setPlayback(prev => ({ ...prev, duration: estimatedDuration }));
    
  }, [text, selectedVoice, playback.speed, playback.volume]);

  // Timer for tracking current time
  const startTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      const elapsed = (Date.now() - startTimeRef.current) / 1000;
      setPlayback(prev => ({ ...prev, currentTime: elapsed }));
    }, 100);
  };

  const stopTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  // Play speech
  const play = useCallback(() => {
    if (!synthRef.current || !utterance) return;
    
    if (synthRef.current.paused) {
      synthRef.current.resume();
    } else {
      synthRef.current.cancel(); // Stop any current speech
      synthRef.current.speak(utterance);
    }
  }, [utterance]);

  // Pause speech
  const pause = useCallback(() => {
    if (!synthRef.current) return;
    synthRef.current.pause();
  }, []);

  // Stop speech
  const stop = useCallback(() => {
    if (!synthRef.current) return;
    synthRef.current.cancel();
    setPlayback(prev => ({ ...prev, isPlaying: false, currentTime: 0 }));
    pausedTimeRef.current = 0;
    stopTimer();
  }, []);

  // Toggle play/pause
  const togglePlay = useCallback(() => {
    if (playback.isPlaying) {
      pause();
    } else {
      play();
    }
  }, [playback.isPlaying, play, pause]);

  // Skip forward/backward
  const skip = useCallback((seconds: number) => {
    // Note: Web Speech API doesn't support seeking, so we restart with offset
    // This is a simplified implementation
    const newTime = Math.max(0, Math.min(playback.currentTime + seconds, playback.duration));
    pausedTimeRef.current = newTime * 1000;
    setPlayback(prev => ({ ...prev, currentTime: newTime }));
    
    // Restart speech from new position (approximate)
    if (synthRef.current && text) {
      synthRef.current.cancel();
      
      // Estimate word position
      const words = text.split(/\s+/);
      const wordsPerSecond = 150 / 60;
      const wordIndex = Math.floor(newTime * wordsPerSecond);
      const remainingText = words.slice(wordIndex).join(' ');
      
      if (remainingText) {
        const newUtterance = new SpeechSynthesisUtterance(remainingText);
        if (selectedVoice) {
          const voice = synthRef.current.getVoices().find(v => 
            v.name === selectedVoice.name && v.lang === selectedVoice.lang
          );
          if (voice) newUtterance.voice = voice;
        }
        newUtterance.rate = playback.speed;
        newUtterance.volume = playback.volume;
        
        newUtterance.onstart = () => {
          setPlayback(prev => ({ ...prev, isPlaying: true }));
          startTimeRef.current = Date.now() - pausedTimeRef.current;
          startTimer();
        };
        
        newUtterance.onend = () => {
          setPlayback(prev => ({ ...prev, isPlaying: false, currentTime: 0 }));
          pausedTimeRef.current = 0;
          stopTimer();
        };
        
        synthRef.current.speak(newUtterance);
      }
    }
  }, [playback.currentTime, playback.duration, playback.speed, playback.volume, text, selectedVoice]);

  // Set playback speed
  const setSpeed = useCallback((speed: number) => {
    setPlayback(prev => ({ ...prev, speed }));
    // Restart with new speed if playing
    if (playback.isPlaying && synthRef.current) {
      synthRef.current.cancel();
      setTimeout(() => play(), 50);
    }
  }, [playback.isPlaying, play]);

  // Set volume
  const setVolume = useCallback((volume: number) => {
    setPlayback(prev => ({ ...prev, volume }));
  }, []);

  // Download audio (create a blob from speech - limited browser support)
  const downloadAudio = useCallback(() => {
    // Note: Web Speech API doesn't provide audio data directly
    // This creates a text file with the speech content as a fallback
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'speech-text.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [text]);

  // Format time display
  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return {
    voices,
    selectedVoice,
    setSelectedVoice,
    playback,
    text,
    setText,
    play,
    pause,
    stop,
    togglePlay,
    skip,
    setSpeed,
    setVolume,
    downloadAudio,
    formatTime,
    isSupported: typeof window !== 'undefined' && 'speechSynthesis' in window,
  };
}
