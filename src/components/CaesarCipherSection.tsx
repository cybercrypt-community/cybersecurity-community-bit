import { useEffect, useRef, useState } from 'react';
import { communityData } from '../data/community';
import { useInViewOnce, usePrefersReducedMotion } from '../hooks/useMotion';

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const STEP_DEG = 360 / 26;

function caesarShift(input: string, shift: number): string {
  return input.replace(/[A-Z]/g, (char) =>
    String.fromCharCode(((char.charCodeAt(0) - 65 + shift + 26) % 26) + 65)
  );
}

export function CaesarCipherSection() {
  const { cipher } = communityData;
  const reduced = usePrefersReducedMotion();

  const [msg, setMsg] = useState(cipher.defaultMessage);
  const [shiftKey, setShiftKey] = useState(cipher.defaultKey);
  const [guess, setGuess] = useState<number | null>(null);
  const [done, setDone] = useState(false);

  const crackTimerRef = useRef<number | null>(null);
  const [sectionRef, visible] = useInViewOnce<HTMLDivElement>();

  const clearCrackTimer = () => {
    if (crackTimerRef.current !== null) {
      window.clearInterval(crackTimerRef.current);
      crackTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearCrackTimer();
  }, []);

  const secret = caesarShift(msg, shiftKey);
  const isCracking = guess !== null;
  const displayedKey = isCracking ? guess : shiftKey;
  const rotationDeg = -displayedKey * STEP_DEG;

  const outLabel = done
    ? 'Message found'
    : isCracking
      ? `Trying key ${guess}`
      : 'Cipher text';

  const outputText = isCracking ? caesarShift(secret, -guess) : secret;

  const statusNote = done
    ? `Cracked in ${guess} ${guess === 1 ? 'try' : 'tries'}. With only 25 keys, this cipher keeps no secrets.`
    : cipher.idleNote;

  const handleMessageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    clearCrackTimer();
    const cleaned = event.target.value.toUpperCase().replace(/[^A-Z ]/g, '');
    setGuess(null);
    setDone(false);
    setMsg(cleaned);
  };

  const handleKeyChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    clearCrackTimer();
    setGuess(null);
    setDone(false);
    setShiftKey(Number(event.target.value));
  };

  const handleCrack = () => {
    clearCrackTimer();
    if (reduced) {
      setGuess(shiftKey);
      setDone(true);
      return;
    }
    let currentGuess = 1;
    setGuess(currentGuess);
    setDone(currentGuess === shiftKey);
    if (currentGuess === shiftKey) {
      return;
    }
    crackTimerRef.current = window.setInterval(() => {
      currentGuess += 1;
      setGuess(currentGuess);
      if (currentGuess >= shiftKey) {
        setDone(true);
        clearCrackTimer();
      }
    }, 240);
  };

  return (
    <section
      id="cipher"
      className="ccc-dark-surface overflow-hidden bg-[#0E1746] text-white"
    >
      <div
        ref={sectionRef}
        className="mx-auto flex max-w-[1440px] flex-wrap items-center gap-x-16 gap-y-12 px-5 py-16 sm:px-8 lg:flex-nowrap lg:px-12 lg:py-20"
      >
        <div
          className={`ccc-rise mx-auto w-full max-w-[440px] flex-1 basis-[300px] lg:flex-none lg:w-[440px] ${
            visible ? '' : 'ccc-wait'
          }`}
        >
          <svg
            role="img"
            aria-label="Caesar cipher wheel. Outer letters are your message, inner letters are the cipher text."
            viewBox="-260 -260 520 520"
            preserveAspectRatio="xMidYMid meet"
            className="block h-auto w-full font-mono font-medium"
            textAnchor="middle"
          >
            <circle r={256} fill="#16246B" stroke="#D9BC62" strokeWidth={3} />

            {ALPHABET.map((letter, idx) => (
              <text
                key={`outer-${letter}`}
                transform={`rotate(${(idx * STEP_DEG).toFixed(2)})`}
                y={-219}
                fontSize={27}
                fill="#FFFFFF"
              >
                {letter}
              </text>
            ))}

            <g
              className="ccc-wheel"
              style={{ transform: `rotate(${rotationDeg.toFixed(3)}deg)` }}
            >
              <circle r={200} fill="#26389A" stroke="#AEBBEE" strokeWidth={1.5} />
              <g stroke="#AEBBEE" strokeWidth={2}>
                {ALPHABET.map((letter, idx) => (
                  <path
                    key={`tick-${letter}`}
                    d="M0 -196V-206"
                    transform={`rotate(${(idx * STEP_DEG + STEP_DEG / 2).toFixed(2)})`}
                  />
                ))}
              </g>
              {ALPHABET.map((letter, idx) => (
                <text
                  key={`inner-${letter}`}
                  transform={`rotate(${(idx * STEP_DEG).toFixed(2)})`}
                  y={-163}
                  fontSize={25}
                  fill="#F0DA94"
                >
                  {letter}
                </text>
              ))}
            </g>

            <path
              d="M-17 -254H17V-146H-17Z"
              fill="none"
              stroke="#D9BC62"
              strokeWidth={4}
              strokeLinejoin="round"
            />
            <circle r={128} fill="#0E1746" stroke="#D9BC62" strokeWidth={2} />
            <text y={-34} className="font-sans" fontSize={24} fill="#DCE2FA">
              Key
            </text>
            <text
              y={58}
              className="ccc-tabular font-sans"
              fontSize={92}
              fontWeight={750}
              fill="#FFFFFF"
            >
              {displayedKey}
            </text>
          </svg>
        </div>

        <div
          className={`ccc-rise min-w-0 flex-1 basis-[420px] ${
            visible ? '' : 'ccc-wait'
          }`}
          style={{ animationDelay: '0.15s' }}
        >
          <h2
            className="ccc-wipe ccc-balance m-0 font-bold tracking-[-0.015em] text-white"
            style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.65rem)', lineHeight: 1.08 }}
          >
            {cipher.heading}
          </h2>
          <p className="mt-3.5 mb-6 max-w-[540px] text-[17px] text-[#DCE2FA]">
            {cipher.description}
          </p>

          <label
            htmlFor="ccc-cipher-msg"
            className="block text-[16px] font-semibold text-white"
          >
            {cipher.inputLabel}
          </label>
          <input
            id="ccc-cipher-msg"
            type="text"
            maxLength={cipher.maxLength}
            autoComplete="off"
            spellCheck={false}
            value={msg}
            onChange={handleMessageChange}
            className="mt-1.5 box-border min-h-[48px] w-full rounded-none border-2 border-[#AEBBEE] bg-[#16246B] px-3.5 py-2.5 font-mono text-[19px] font-medium text-white placeholder-[#AEBBEE]/70 sm:text-[20px]"
          />

          <div className="mt-5 flex items-center justify-between gap-4">
            <label
              htmlFor="ccc-cipher-key"
              className="text-[16px] font-semibold text-white"
            >
              {cipher.keyLabel}
            </label>
            <span className="ccc-tabular font-mono text-[16px] font-medium text-[#F0DA94]">
              {shiftKey} / 25
            </span>
          </div>
          <input
            id="ccc-cipher-key"
            type="range"
            min={1}
            max={25}
            step={1}
            value={shiftKey}
            onChange={handleKeyChange}
            className="ccc-range h-[44px] w-full cursor-pointer"
          />

          <div className="mt-2 bg-[#16246B] p-4 sm:p-5">
            <div className="text-[14px] font-medium text-[#DCE2FA]">{outLabel}</div>
            <div className="mt-1 min-h-[34px] overflow-wrap-anywhere break-words font-mono text-[22px] font-medium leading-[1.4] text-[#F0DA94] sm:text-[24px]">
              {outputText || '\u00A0'}
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
            <button
              type="button"
              onClick={handleCrack}
              className="ccc-btn min-h-[50px] shrink-0 cursor-pointer whitespace-nowrap border-0 bg-[#D9BC62] px-6 py-3 font-sans text-[16px] font-bold text-[#0E1746] hover:bg-[#E5CC79]"
            >
              {cipher.crackButtonLabel}
            </button>
            <p
              aria-live="polite"
              className="m-0 min-w-0 flex-1 basis-[240px] text-[15px] leading-relaxed text-[#DCE2FA]"
            >
              {statusNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
