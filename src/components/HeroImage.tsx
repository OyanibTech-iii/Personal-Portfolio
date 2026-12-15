import { useRef, useState, useCallback, useEffect, type MouseEvent as ReactMouseEvent } from 'react';
import normalImg from '@/assets/hero/normal.png';
import robotImg from '@/assets/hero/robot_form.png';
import { isImageCached, loadedImagesCache, preloadImage } from '@/lib/image-cache';
import './HeroImage.css';

interface HeroImageProps {
  className?: string;
  revealSize?: number;
}

const HERO_SILHOUETTE_PATH =
  'M221.5 485.5Q219.0 486.5 215.5 485.5Q212.0 484.5 209.8 480.8Q207.5 477.0 207.5 469.5Q207.5 462.0 209.0 456.5Q210.5 451.0 209.0 449.0Q207.5 447.0 207.0 442.5Q206.5 438.0 204.5 436.0Q202.5 434.0 201.0 430.5Q199.5 427.0 198.5 417.0Q197.5 407.0 193.5 395.0Q189.5 383.0 180.0 375.0Q170.5 367.0 169.5 364.0Q168.5 361.0 161.5 354.5Q154.5 348.0 152.2 344.8Q150.0 341.5 146.0 341.0Q142.0 340.5 139.0 339.0Q136.0 337.5 133.2 334.2Q130.5 331.0 125.5 298.5Q120.5 266.0 122.0 262.5Q123.5 259.0 125.0 247.5Q126.5 236.0 133.5 229.5Q140.5 223.0 142.8 219.8Q145.0 216.5 149.5 214.0Q154.0 211.5 163.2 203.8Q172.5 196.0 163.0 184.0Q153.5 172.0 148.5 160.5Q143.5 149.0 145.5 142.0Q147.5 135.0 146.0 133.5Q144.5 132.0 144.0 128.0Q143.5 124.0 141.5 122.0Q139.5 120.0 139.5 113.5Q139.5 107.0 142.0 87.5Q144.5 68.0 153.0 53.5Q161.5 39.0 164.8 37.2Q168.0 35.5 173.0 29.5Q178.0 23.5 181.0 24.0Q184.0 24.5 185.5 22.5Q187.0 20.5 188.5 20.5Q190.0 20.5 191.5 18.0Q193.0 15.5 196.0 15.5Q199.0 15.5 202.0 13.5Q205.0 11.5 210.0 12.0Q215.0 12.5 216.5 11.5Q218.0 10.5 220.5 10.5Q223.0 10.5 226.0 11.5Q229.0 12.5 233.0 11.5Q237.0 10.5 248.5 12.0Q260.0 13.5 267.0 17.0Q274.0 20.5 280.5 28.0Q287.0 35.5 292.5 39.0Q298.0 42.5 303.2 47.8Q308.5 53.0 308.5 55.0Q308.5 57.0 312.5 62.5Q316.5 68.0 316.5 70.0Q316.5 72.0 321.2 75.2Q326.0 78.5 327.8 81.8Q329.5 85.0 332.5 97.5Q335.5 110.0 336.0 123.5Q336.5 137.0 336.0 138.5Q335.5 140.0 332.2 142.8Q329.0 145.5 319.0 147.5Q309.0 149.5 309.2 153.8Q309.5 158.0 314.2 160.8Q319.0 163.5 329.5 165.0Q340.0 166.5 351.5 171.0Q363.0 175.5 368.5 176.5Q374.0 177.5 384.8 186.8Q395.5 196.0 400.0 210.5Q404.5 225.0 401.0 238.0Q397.5 251.0 396.0 261.5Q394.5 272.0 392.5 277.0Q390.5 282.0 387.2 284.8Q384.0 287.5 379.5 288.5Q375.0 289.5 372.8 291.2Q370.5 293.0 364.0 305.0Q357.5 317.0 356.0 321.5Q354.5 326.0 346.5 337.0Q338.5 348.0 335.0 359.0Q331.5 370.0 327.0 377.0Q322.5 384.0 316.5 397.0Q310.5 410.0 302.5 419.5Q294.5 429.0 296.5 435.5Q298.5 442.0 297.5 449.5Q296.5 457.0 293.8 459.2Q291.0 461.5 287.0 461.0Q283.0 460.5 278.2 454.2Q273.5 448.0 272.5 441.5Q271.5 435.0 270.5 433.5Q269.5 432.0 264.8 429.2Q260.0 426.5 255.2 438.2Q250.5 450.0 248.2 452.2Q246.0 454.5 240.2 456.8Q234.5 459.0 233.5 465.5Q232.5 472.0 231.0 475.0Q229.5 478.0 226.8 481.2Q224.0 484.5 221.5 485.5Z M310.5 74.0Q312.5 74.0 313.0 73.0Q313.5 72.0 312.5 69.5Q311.5 67.0 309.2 64.2Q307.0 61.5 307.8 67.8Q308.5 74.0 310.5 74.0Z M151.5 132.5Q153.5 133.0 154.0 131.0Q154.5 129.0 153.0 126.5Q151.5 124.0 149.8 123.2Q148.0 122.5 148.8 127.2Q149.5 132.0 151.5 132.5Z';

const HeroImage = ({ className = '', revealSize = 180 }: HeroImageProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const baseImgRef = useRef<HTMLImageElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isLoaded, setIsLoaded] = useState(() => isImageCached(normalImg));

  useEffect(() => {
    if (isImageCached(normalImg)) {
      setIsLoaded(true);
      return;
    }

    if (baseImgRef.current?.complete && baseImgRef.current.naturalWidth > 0) {
      loadedImagesCache.add(normalImg);
      setIsLoaded(true);
      return;
    }

    // Preload robot form in the background so reveal transition is seamless
    preloadImage(robotImg);
  }, []);

  const handleBaseLoad = useCallback(() => {
    loadedImagesCache.add(normalImg);
    setIsLoaded(true);
    preloadImage(robotImg);
  }, []);

  const handleMouseMove = useCallback((e: ReactMouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  }, []);

  const handleMouseEnter = useCallback(() => {
    if (isLoaded) {
      setIsHovering(true);
    }
  }, [isLoaded]);

  const handleMouseLeave = useCallback(() => {
    setIsHovering(false);
  }, []);

  const revealMask = (isHovering && isLoaded)
    ? `radial-gradient(circle ${revealSize}px at ${mousePos.x}px ${mousePos.y}px, black 0%, black 70%, transparent 100%)`
    : `radial-gradient(circle 0px at ${mousePos.x}px ${mousePos.y}px, black 0%, black 70%, transparent 100%)`;

  return (
    <div
      ref={containerRef}
      className={`hero-image-container ${className} ${!isLoaded ? 'hero-image-container--loading' : ''}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Shape-Matched Skeleton Loading */}
      {!isLoaded && (
        <svg
          viewBox="0 0 500 500"
          width="500"
          height="500"
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-label="Loading hero portrait"
          className="hero-image-skeleton animate-pulse text-neutral-200 dark:text-neutral-800"
        >
          <path
            fill="currentColor"
            fillRule="evenodd"
            d={HERO_SILHOUETTE_PATH}
          />
        </svg>
      )}

      {/* Base layer: normal image */}
      <img
        ref={baseImgRef}
        src={normalImg}
        alt="Pacifico Oyanib III"
        loading="eager"
        fetchPriority="high"
        decoding="async"
        onLoad={handleBaseLoad}
        className={`hero-image-base transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0 absolute pointer-events-none'}`}
        draggable={false}
      />

      {/* Reveal layer: robot form, masked by cursor circle */}
      {isLoaded && (
        <img
          src={robotImg}
          alt="Pacifico Oyanib III - Robot Form"
          loading="eager"
          decoding="async"
          className="hero-image-reveal"
          draggable={false}
          style={{
            WebkitMaskImage: revealMask,
            maskImage: revealMask,
            opacity: isHovering ? 1 : 0,
          }}
        />
      )}

      {/* Cursor ring indicator */}
      {isLoaded && (
        <span
          className={`hero-image-cursor ${isHovering ? 'hero-image-cursor--visible' : ''}`}
          style={{
            width: revealSize * 2,
            height: revealSize * 2,
            transform: `translate(${mousePos.x - revealSize}px, ${mousePos.y - revealSize}px)`,
          }}
        />
      )}
    </div>
  );
};

export default HeroImage;

