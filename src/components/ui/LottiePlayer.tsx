import { useEffect, useState } from 'react';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import type { DotLottie } from '@lottiefiles/dotlottie-react';
import { useInView } from '../../hooks/useInView';

interface LottiePlayerProps {
  src: string;
  className?: string;
  loop?: boolean;
  speed?: number;
  autoplay?: boolean;
}

export default function LottiePlayer({
  src,
  className = '',
  loop = true,
  speed = 1,
  autoplay = false,
}: LottiePlayerProps) {
  const { ref, isInView } = useInView<HTMLDivElement>({ threshold: 0.1 });
  const [dotLottie, setDotLottie] = useState<DotLottie | null>(null);

  useEffect(() => {
    if (!dotLottie) return;
    if (autoplay || isInView) {
      dotLottie.play();
    } else {
      dotLottie.pause();
    }
  }, [dotLottie, autoplay, isInView]);

  return (
    <div ref={ref} className={`w-full h-full ${className}`}>
      <DotLottieReact
        src={src}
        loop={loop}
        speed={speed}
        autoplay={autoplay}
        dotLottieRefCallback={setDotLottie}
      />
    </div>
  );
}
