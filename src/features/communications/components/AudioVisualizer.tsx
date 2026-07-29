import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';

interface AudioVisualizerProps {
  stream: MediaStream | null;
  isRecording: boolean;
}

export const AudioVisualizer: React.FC<AudioVisualizerProps> = ({ stream, isRecording }) => {
  const [dataArray, setDataArray] = useState<Uint8Array | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const sourceRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const requestRef = useRef<number | null>(null);

  // 18 bars as per blueprint
  const numBars = 18;

  useEffect(() => {
    if (isRecording && stream) {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      audioContextRef.current = audioCtx;
      
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 64; // Small fft for fewer frequency bins (matches 18 bars nicely)
      analyserRef.current = analyser;

      const source = audioCtx.createMediaStreamSource(stream);
      source.connect(analyser);
      sourceRef.current = source;

      const bufferLength = analyser.frequencyBinCount;
      const dataArr = new Uint8Array(bufferLength);
      
      const update = () => {
        analyser.getByteFrequencyData(dataArr);
        setDataArray(new Uint8Array(dataArr));
        requestRef.current = requestAnimationFrame(update);
      };
      
      update();
    } else {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
      setDataArray(null);
    }

    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
      if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
        audioContextRef.current.close();
      }
    };
  }, [stream, isRecording]);

  // Generate bar heights
  const bars = Array.from({ length: numBars }).map((_, i) => {
    let height = 4; // min height in pixels
    if (dataArray && dataArray.length > i) {
      // Map 0-255 to a decent pixel height (e.g., max 32px)
      height = Math.max(4, (dataArray[i] / 255) * 32);
    }
    return height;
  });

  return (
    <div className="flex items-center justify-center space-x-1 h-8">
      {bars.map((height, i) => (
        <motion.div
          key={i}
          animate={{ height: isRecording ? height : 4 }}
          transition={{ type: 'tween', duration: 0.05 }}
          className="w-1 bg-red-500 rounded-full"
        />
      ))}
    </div>
  );
};
