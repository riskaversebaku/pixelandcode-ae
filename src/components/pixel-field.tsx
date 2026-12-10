"use client";

import { useEffect, useId, useRef, useState, type CSSProperties } from "react";

const points = [
  [18, 34], [32, 71], [54, 40], [74, 23], [92, 61], [111, 35], [135, 70],
  [158, 46], [177, 27], [203, 59], [228, 38], [249, 73], [274, 44], [296, 22],
  [322, 62], [344, 37], [365, 69], [391, 28], [416, 54], [442, 76], [470, 39],
  [496, 64], [522, 30], [548, 52],
] as const;

const pixelClusters = [
  [0, 0],
  [430, 110],
  [860, -8],
] as const;

const codeLines = [
  'import { useEffect, useState } from "react";',
  'type BuildStatus = "idea" | "shipping" | "live";',
  "interface ProductProps { status: BuildStatus; onLaunch(): void; }",
  "export function Product({ status, onLaunch }: ProductProps) {",
  "const [ready, setReady] = useState(false);",
  "useEffect(() => setReady(status === \"live\"), [status]);",
  "return <button onClick={onLaunch} data-ready={ready}>Ship product</button>;",
  "}",
  'const release = await build({ target: "web" });',
  "if (release.ready) await deploy(release);",
  "const response = await fetch('/api/products');",
  "const products: Product[] = await response.json();",
] as const;

const codeTexture = Array.from({ length: 8 }, (_, index) => [
  codeLines[index % codeLines.length],
  codeLines[(index + 4) % codeLines.length],
  codeLines[(index + 8) % codeLines.length],
]);

const codeTokenPattern = /("(?:\\.|[^"])*"|'(?:\\.|[^'])*'|\b(?:import|from|type|interface|export|function|const|await|if|return|useEffect)\b|\b(?:string|void|BuildStatus|ProductProps|Product)\b|\b(?:useState|setReady|build|deploy|fetch|json)\b|[{}()[\]<>:=;,.|/]+)/g;

function tokenClassName(token: string) {
  if (/^["']/.test(token)) return "code-token-string";
  if (/^(import|from|type|interface|export|function|const|await|if|return|useEffect)$/.test(token)) return "code-token-keyword";
  if (/^(string|void|BuildStatus|ProductProps|Product)$/.test(token)) return "code-token-type";
  if (/^(useState|setReady|build|deploy|fetch|json)$/.test(token)) return "code-token-function";
  if (/^[{}()[\]<>:=;,.|/]+$/.test(token)) return "code-token-punctuation";
  return "code-token-plain";
}

function tokensFor(parts: readonly string[]) {
  return parts.flatMap((part, partIndex) => [
    ...part.split(codeTokenPattern).filter(Boolean),
    ...(partIndex < parts.length - 1 ? [" "] : []),
  ]);
}

function highlightedCode(parts: readonly string[]) {
  return tokensFor(parts).map((token, index) => (
    <span key={`${index}-${token}`} className={tokenClassName(token)}>{token}</span>
  ));
}

function highlightedSvgCode(parts: readonly string[]) {
  return tokensFor(parts).map((token, index) => (
    <tspan key={`${index}-${token}`} className={tokenClassName(token)}>{token}</tspan>
  ));
}

type CodeLineStyle = CSSProperties & {
  "--characters": number;
  "--line-delay": string;
};

export function PixelField({ variant = "hero" }: { variant?: "hero" | "drawer" }) {
  const [motionAllowed, setMotionAllowed] = useState(false);
  const [inView, setInView] = useState(true);
  const [documentVisible, setDocumentVisible] = useState(true);
  const fieldRef = useRef<HTMLDivElement>(null);
  const patternId = `code-pattern-${useId().replace(/:/g, "")}`;

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => {
      setMotionAllowed(!reduced.matches);
    };
    syncMotion();
    reduced.addEventListener("change", syncMotion);

    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.15 });
    if (fieldRef.current) observer.observe(fieldRef.current);
    const onVisibilityChange = () => setDocumentVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", syncMotion);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  useEffect(() => {
    const field = fieldRef.current;
    const hero = field?.parentElement;
    if (!field || !hero || !motionAllowed || !inView || !documentVisible || !window.matchMedia("(pointer: fine)").matches) return;

    let currentX = 72;
    let currentY = 34;
    let targetX = currentX;
    let targetY = currentY;
    let frame = 0;

    const follow = () => {
      currentX += (targetX - currentX) * 0.075;
      currentY += (targetY - currentY) * 0.075;
      field.style.setProperty("--pointer-x", `${currentX}%`);
      field.style.setProperty("--pointer-y", `${currentY}%`);
      if (Math.abs(targetX - currentX) > 0.05 || Math.abs(targetY - currentY) > 0.05) {
        frame = window.requestAnimationFrame(follow);
      } else {
        frame = 0;
      }
    };
    const move = (event: PointerEvent) => {
      const bounds = hero.getBoundingClientRect();
      targetX = ((event.clientX - bounds.left) / bounds.width) * 100;
      targetY = ((event.clientY - bounds.top) / bounds.height) * 100;
      if (!frame) frame = window.requestAnimationFrame(follow);
    };

    hero.addEventListener("pointermove", move, { passive: true });
    return () => {
      hero.removeEventListener("pointermove", move);
      window.cancelAnimationFrame(frame);
    };
  }, [documentVisible, inView, motionAllowed]);

  return (
      <div aria-hidden="true" ref={fieldRef} className={`pixel-field pixel-field--${variant} ${motionAllowed && inView && documentVisible ? "is-running" : ""}`}>
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 1440 900"
        className="pixel-code-canvas"
        preserveAspectRatio="xMidYMid slice"
      >
        <path className="pixel-orbit pixel-orbit-one" d="M22 742h178v-96h164v-112h228v-86h224v-118h282v-104h310" />
        <path className="pixel-orbit pixel-orbit-two" d="M88 96h188v92h206v126h228v116h216v148h246v112h236" />
        <g className="pixel-grid">
          {pixelClusters.flatMap(([offsetX, offsetY], clusterIndex) =>
            points.map(([x, y], index) => (
              <rect
                key={`${clusterIndex}-${x}-${y}`}
                className="pixel-pixel"
                x={x + offsetX}
                y={y + offsetY + (index % 5) * 55}
                width={index % 5 === 0 ? 5 : 3.5}
                height={index % 5 === 0 ? 5 : 3.5}
              />
            )),
          )}
        </g>
      </svg>
      <div className="code-stream" dir="ltr">
        <svg className="code-pattern-canvas" aria-hidden="true">
          <defs>
            <pattern id={patternId} width="760" height="104" patternUnits="userSpaceOnUse">
              {codeTexture.map((parts, index) => (
                <text key={`${index}-${parts[0]}`} x={index % 2 === 0 ? 0 : -90} y={11 + index * 13}>
                  {highlightedSvgCode(parts)}
                </text>
              ))}
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${patternId})`} />
        </svg>
        <div className="typing-code">
          {codeLines.slice(0, 4).map((line, index) => (
            <code
              key={line}
              className={`typing-line typing-line-${index + 1}`}
              style={{
                "--characters": line.length,
                "--line-delay": `${index * 0.8}s`,
              } as CodeLineStyle}
            >
              {highlightedCode([line])}
            </code>
          ))}
        </div>
      </div>
      </div>
  );
}
