import { RevealImage } from "./Reveal";

type Props = { src: string; alt: string; className?: string; dim?: number; immediate?: boolean; delay?: number; eager?: boolean; noReveal?: boolean };

/** Large feature image with a clean wipe reveal. (Former WebGL depth/glitch effect removed.) */
export function DepthImage({ src, alt, className = "", immediate, delay = 0, eager }: Props) {
  return <RevealImage src={src} alt={alt} className={className} immediate={immediate} delay={delay} eager={eager} />;
}
