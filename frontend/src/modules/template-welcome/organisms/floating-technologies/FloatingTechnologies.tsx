"use client";

import {
  siAxios,
  siLaravel,
  siNextdotjs,
  siPhp,
  siReact,
  siStyledcomponents,
  siTestinglibrary,
  siTypescript,
  siVite,
  siVitest,
} from "simple-icons";
import { FloatingTechLogo } from "../../atoms/floating-tech-logo";
import type { FloatingTechnologyConfig } from "../../types/welcome.types";
import { ConstellationLayer } from "./FloatingTechnologies.styles";

// Official vector paths not bundled in simple-icons v16:
// PHPStan from phpstan.org (#516CB3) and PHPUnit from phpunit.de/img/phpunit.svg
const PHPSTAN_PATH =
  "M17.616 1.78a3.3 3.3 0 0 0-.752.108c-.468.122-.879.361-1.278.628v.098c.241.114 1.062.579.627.893-.268.193-.656-.218-.873-.351-.744-.458-1.553-.688-2.407-.831-1.109-.186-2.358.01-3.389.43a5.7 5.7 0 0 0-1.08.601c-.138.099-.304.257-.489.198-.175-.056-.26-.241-.167-.4.137-.234.438-.391.655-.539-.247-.277-.594-.447-.933-.587C5.767 1.3 4 2.313 2.767 3.544.531 5.777-.464 8.926.205 12.01c.173.798.485 1.564.928 2.251.197.304.405.619.703.832.263-1.268 1.365-2.228 2.702-1.863.532.145.887.483 1.326.787.057-.147.2-.369.135-.53-.083-.209-.419-.39-.578-.547-.382-.376-.711-.756-.975-1.223a5.05 5.05 0 0 1-.299-4.306 5.1 5.1 0 0 1 1.069-1.662c2.21-2.339 6.111-2.029 7.929.634.672.984.921 2.104.87 3.278-.082 1.879-1.449 3.564-3.142 4.286-.39.166-.808.293-1.228.349-.197.026-.538-.01-.703.113-.178.134-.227.532-.297.733-.188.539-.391 1.074-.572 1.615-.068.203-.221.467-.207.684.01.157.143.248.257.338.213.168.437.327.637.509.115.105.271.252.194.423-.083.182-.278.201-.438.118-.303-.159-.566-.423-.835-.632-.215-.167-.427-.34-.64-.509.758-1.735 1.421-3.365 1.213-3.433-.901-.298-.62-.201-1.669-.602-.026.013-.608 1.266-1.26 2.673l-.098-.078c-.284-.227-.833-.518-.979-.861-.075-.179.097-.4.29-.384.239.02.484.315.688.433.108-.203.367-.591.305-.828-.053-.203-.341-.353-.502-.465-.677-.473-1.564-.534-2.152.119-.831.921-.365 2.342.068 3.327.259.588.59 1.189.986 1.754-.333.722-.59 1.276-.671 1.441-.634 1.298 1.535 2.093 2.101.714.049-.119.112-.267.183-.429.931.717 2.032 1.146 3.268 1.014 1.241-.132 2.207-.89 2.996-1.802 1.354-1.566 2.337-3.493 3.151-5.383.38-.883.703-1.78 1.008-2.692.079-.238.172-.789.507-.789.235 0 .297.265.257.447-.107.483-.341.936-.454 1.419.3-.088.549-.277.785-.477 1.184-1.008 1.216-2.736 1.046-4.171-.04-.338-.01-.688-.014-1.028 0-.16-.051-.331-.033-.489.018-.159.146-.359.327-.355.321.008.332.522.342.746.037.843.071 1.701.05 2.545-.023.935-.162 1.83-.748 2.593a4.4 4.4 0 0 1-.872.857c-.147.109-.37.209-.376.417-.014.413.38.919.622 1.221 1.221 1.527 3.318 1.312 4.665.09.915-.831 1.472-2.084 1.729-3.27.583-2.693-.132-5.498-1.867-7.633-1.042-1.285-2.587-2.595-4.317-2.547zM9.033 5.979q-.29-.013-.566.029c-.516.08-.996.253-1.424.552-1.833 1.279-1.833 4.083 0 5.362.342.239.723.4 1.129.493.379.087.791.119 1.178.059a3.4 3.4 0 0 0 1.473-.576c1.856-1.303 1.762-4.139-.098-5.386a3.2 3.2 0 0 0-1.129-.463 3.6 3.6 0 0 0-.563-.07m-.008 1.529c1.513.064 2.214 2.225.865 3.121a1.85 1.85 0 0 1-.786.285c-1.734.224-2.585-2.112-1.178-3.096.239-.167.499-.254.786-.294q.161-.022.313-.016m6.941.84c.319-.002.682.159.886.384.173.189.203.567-.137.598-.265.025-.425-.307-.688-.338-.35-.041-.588.504-.926.312-.18-.102-.168-.325-.069-.48.161-.252.51-.419.799-.467q.067-.01.134-.011z";

/**
 * Configuracao centralizada de distribuicao, tamanho e animacao de cada logotipo flutuante.
 * Edite `desktop`, `tablet` ou `mobile` de cada tecnologia para ajustar livremente a composicao.
 */
export const FLOATING_TECHNOLOGIES_CONFIG: readonly FloatingTechnologyConfig[] = [
  {
    id: "react",
    label: "React",
    viewBox: "0 0 24 24",
    renderSvgContent: () => <path d={siReact.path} fill={`#${siReact.hex}`} />,
    animationDuration: "12.4s",
    animationDelay: "-1.8s",
    orbitStops: [
      [0, 0, 0, -2],
      [18, 9, -8, 1.4],
      [37, 13, 4, 2.4],
      [56, 3, 10, 0.4],
      [76, -9, 5, -2.2],
      [90, -5, -5, -1.6],
      [100, 0, 0, -2],
    ],
    desktop: { top: "8%", left: "3%", width: "2.25rem" },
    tablet: { top: "6%", left: "5%", width: "1.875rem" },
    mobile: { top: "4%", left: "5%", width: "1.45rem" },
  },
  {
    id: "vite",
    label: "Vite",
    viewBox: "0 0 24 24",
    renderSvgContent: () => <path d={siVite.path} fill={`#${siVite.hex}`} />,
    animationDuration: "14.2s",
    animationDelay: "-4.6s",
    orbitStops: [
      [0, 0, 0, 1.8],
      [21, -9, 6, -0.8],
      [43, -12, -7, -2.3],
      [64, 4, -10, 0.6],
      [84, 10, -3, 2.1],
      [100, 0, 0, 1.8],
    ],
    desktop: { top: "4%", left: "36%", width: "2.125rem" },
    tablet: { top: "18%", left: "28%", width: "1.75rem" },
    mobile: { top: "14%", left: "29%", width: "1.4rem" },
  },
  {
    id: "typescript",
    label: "TypeScript",
    viewBox: "0 0 24 24",
    renderSvgContent: () => (
      <path d={siTypescript.path} fill={`#${siTypescript.hex}`} />
    ),
    animationDuration: "11.6s",
    animationDelay: "-2.9s",
    orbitStops: [
      [0, 0, 0, 0.8],
      [16, 10, 7, 2.5],
      [38, 5, -9, -1.1],
      [58, -8, -11, -2.2],
      [79, -10, 5, -0.5],
      [100, 0, 0, 0.8],
    ],
    desktop: { top: "49%", left: "2%", width: "2.125rem" },
    tablet: { top: "68%", left: "7%", width: "1.75rem" },
    mobile: { top: "73%", left: "6%", width: "1.4rem" },
  },
  {
    id: "styled-components",
    label: "Styled Components",
    viewBox: "0 0 24 24",
    renderSvgContent: () => (
      <path
        d={siStyledcomponents.path}
        fill={`#${siStyledcomponents.hex}`}
      />
    ),
    animationDuration: "15.1s",
    animationDelay: "-6.2s",
    orbitStops: [
      [0, 0, 0, -2.1],
      [22, -8, -9, 0.5],
      [44, 7, -10, 2.4],
      [66, 11, 5, 1.1],
      [85, -4, 8, -1.6],
      [100, 0, 0, -2.1],
    ],
    desktop: { top: "25%", left: "16%", width: "2.125rem" },
    tablet: { top: "28%", left: "11%", width: "1.75rem" },
    mobile: { top: "21%", left: "7%", width: "1.4rem" },
  },
  {
    id: "vitest",
    label: "Vitest",
    viewBox: "0 0 24 24",
    renderSvgContent: () => (
      <path d={siVitest.path} fill={`#${siVitest.hex}`} />
    ),
    animationDuration: "13.3s",
    animationDelay: "-3.4s",
    orbitStops: [
      [0, 0, 0, 1.4],
      [19, 11, -5, 2.7],
      [41, 6, 9, -0.6],
      [62, -9, 7, -2.1],
      [83, -7, -7, 0.2],
      [100, 0, 0, 1.4],
    ],
    desktop: { top: "76%", left: "7%", width: "2.125rem" },
    tablet: { top: "86%", left: "19%", width: "1.75rem" },
    mobile: { top: "87%", left: "16%", width: "1.4rem" },
  },
  {
    id: "testing-library",
    label: "Testing Library",
    viewBox: "0 0 24 24",
    renderSvgContent: () => (
      <path d={siTestinglibrary.path} fill={`#${siTestinglibrary.hex}`} />
    ),
    animationDuration: "16s",
    animationDelay: "-5.1s",
    orbitStops: [
      [0, 0, 0, -1.3],
      [24, -10, -5, -2.5],
      [47, -4, 9, 1],
      [70, 10, 6, 2.2],
      [88, 7, -7, 0.3],
      [100, 0, 0, -1.3],
    ],
    desktop: { top: "84%", left: "31%", width: "2.125rem" },
    tablet: { top: "82%", left: "62%", width: "1.75rem" },
    mobile: { top: "90%", left: "51%", width: "1.4rem" },
  },
  {
    id: "nextjs",
    label: "Next.js",
    viewBox: "0 0 24 24",
    renderSvgContent: () => (
      <path d={siNextdotjs.path} fill={`#${siNextdotjs.hex}`} />
    ),
    animationDuration: "13.8s",
    animationDelay: "-7.3s",
    orbitStops: [
      [0, 0, 0, 1.2],
      [20, -10, -7, -1.5],
      [40, 6, -10, -2.3],
      [63, 11, 3, 0.9],
      [84, -3, 9, 2],
      [100, 0, 0, 1.2],
    ],
    desktop: { top: "16%", left: "68%", width: "2.125rem" },
    tablet: { top: "4%", left: "58%", width: "1.75rem" },
    mobile: { top: "3%", left: "56%", width: "1.4rem" },
  },
  {
    id: "laravel",
    label: "Laravel",
    viewBox: "0 0 24 24",
    renderSvgContent: () => (
      <path d={siLaravel.path} fill={`#${siLaravel.hex}`} />
    ),
    animationDuration: "12.9s",
    animationDelay: "-2.1s",
    orbitStops: [
      [0, 0, 0, -1.6],
      [17, 9, -8, 1.2],
      [39, -6, -6, 2.4],
      [61, -11, 7, 0.3],
      [82, 5, 10, -2],
      [100, 0, 0, -1.6],
    ],
    desktop: { top: "6%", right: "3.5%", width: "2.25rem" },
    tablet: { top: "13%", right: "5%", width: "1.875rem" },
    mobile: { top: "11%", right: "4%", width: "1.45rem" },
  },
  {
    id: "php",
    label: "PHP",
    viewBox: "0 0 24 24",
    renderSvgContent: () => <path d={siPhp.path} fill={`#${siPhp.hex}`} />,
    animationDuration: "15.6s",
    animationDelay: "-8.4s",
    orbitStops: [
      [0, 0, 0, 2.1],
      [23, -8, 9, 0.2],
      [46, 7, 11, -1.8],
      [68, 11, -4, -2.4],
      [87, -2, -9, 0.8],
      [100, 0, 0, 2.1],
    ],
    desktop: { top: "38%", right: "5%", width: "2.25rem" },
    tablet: { top: "27%", right: "9%", width: "1.875rem" },
    mobile: { top: "21%", left: "68%", width: "1.45rem" },
  },
  {
    id: "phpstan",
    label: "PHPStan",
    viewBox: "0 0 24 24",
    renderSvgContent: () => <path d={PHPSTAN_PATH} fill="#516CB3" />,
    animationDuration: "14.7s",
    animationDelay: "-4.1s",
    orbitStops: [
      [0, 0, 0, -0.9],
      [19, 10, 7, -2.3],
      [42, 4, -8, 0.6],
      [65, -9, -10, 2.1],
      [86, -7, 6, 1],
      [100, 0, 0, -0.9],
    ],
    desktop: { top: "82%", left: "58%", width: "2.125rem" },
    tablet: { top: "69%", right: "7%", width: "1.75rem" },
    mobile: { top: "73%", right: "5%", width: "1.4rem" },
  },
  {
    id: "axios",
    label: "Axios",
    viewBox: "0 0 24 24",
    renderSvgContent: () => <path d={siAxios.path} fill={`#${siAxios.hex}`} />,
    animationDuration: "12.1s",
    animationDelay: "-6.7s",
    orbitStops: [
      [0, 0, 0, 1.6],
      [21, -11, -4, 2.5],
      [45, -5, 10, -0.4],
      [69, 9, 7, -2.2],
      [89, 7, -6, 0.4],
      [100, 0, 0, 1.6],
    ],
    desktop: { top: "63%", right: "14%", width: "2.125rem" },
    tablet: { top: "72%", left: "46%", width: "1.75rem" },
    mobile: { top: "75%", left: "48%", width: "1.4rem" },
  },
  {
    id: "phpunit",
    label: "PHPUnit",
    viewBox: "0 0 37.81 9.65",
    renderSvgContent: () => (
      <g transform="translate(-9.37,-6.47)">
        <rect x="32.09" y="6.47" width="1.97" height="1.77" fill="#356388" />
        <rect x="40.93" y="6.47" width="1.93" height="1.88" fill="#39B54A" />
        <rect x="35.05" y="14.09" width="1.93" height="1.88" fill="#39B54A" />
        <rect x="32.09" y="8.8" width="1.97" height="1.88" fill="#39B54A" />
        <path
          fill="#356388"
          d="m 32.09,11.24 v 2.22 c 0,0.52 -0.28,0.84 -0.75,0.84 -0.44,0 -0.76,-0.28 -0.76,-0.85 V 6.47 H 30.3 c -1.18,0 -1.81,0.76 -1.81,2.24 v 4.8 c 0,1.8 1.03,2.61 2.73,2.61 1.6,0 2.85,-0.92 2.84,-2.65 v -2.22 h -1.97 z"
        />
        <path
          fill="#3C9CD7"
          d="M 25.25,6.47 H 24 c -1.18,0 -1.81,0.76 -1.81,2.24 v 7.27 h 2.08 V 12.6 h 0.92 c 1.72,0 2.45,-1.2 2.45,-3.19 0,-1.94 -0.83,-2.94 -2.39,-2.94 z m -0.38,4.44 h -0.6 V 8.18 h 0.61 c 0.49,0 0.73,0.37 0.73,1.29 0,0.98 -0.26,1.44 -0.74,1.44 z"
        />
        <path
          fill="#3C9CD7"
          d="M 12.43,6.47 H 11.18 C 10,6.47 9.37,7.23 9.37,8.71 v 7.27 h 2.08 V 12.6 h 0.92 c 1.72,0 2.45,-1.2 2.45,-3.19 0,-1.94 -0.83,-2.94 -2.39,-2.94 z m -0.39,4.44 h -0.6 V 8.18 h 0.61 c 0.49,0 0.73,0.37 0.73,1.29 0.01,0.98 -0.26,1.44 -0.74,1.44 z"
        />
        <path
          fill="#3C9CD7"
          d="m 20.89,6.47 c -1.18,0 -1.81,0.76 -1.81,2.24 v 1.36 0.19 H 17.6 v -0.19 -3.6 h -0.27 c -1.18,0 -1.81,0.76 -1.81,2.24 v 7.27 h 2.08 v -3.65 -0.19 0 h 1.48 v 0 0.19 3.65 h 2.07 v -9.5 h -0.26 z"
        />
        <path
          fill="#356388"
          d="M 47.18,10.36 V 8.87 H 46.21 V 7.26 H 45.6 c -0.85,0 -1.31,0.55 -1.31,1.61 h -0.63 v 1.49 h 0.63 v 4.2 c 0,1.05 0.75,1.52 1.69,1.52 0.37,0 0.84,-0.07 1.19,-0.19 v -1.53 c -0.15,0.03 -0.36,0.04 -0.56,0.04 -0.31,0 -0.4,-0.15 -0.4,-0.41 v -3.63 z"
        />
        <path
          fill="#356388"
          d="m 38.46,8.64 c -0.63,0 -1.13,0.27 -1.48,0.77 V 8.8 h -0.63 c -0.85,0 -1.31,0.55 -1.31,1.61 v 3.12 h 1.93 V 11 c 0,-0.43 0.21,-0.75 0.53,-0.75 0.43,0 0.52,0.33 0.52,0.63 v 5.09 h 1.92 V 10.16 C 39.96,9.22 39.29,8.64 38.46,8.64 Z"
        />
        <path
          fill="#356388"
          d="m 42.24,8.87 c -0.85,0 -1.31,0.55 -1.31,1.61 v 5.49 h 1.93 v -7.1 z"
        />
      </g>
    ),
    animationDuration: "16.8s",
    animationDelay: "-9.2s",
    orbitStops: [
      [0, 0, 0, -1.5],
      [18, 8, -7, 0.8],
      [40, -7, -9, 2],
      [64, -9, 6, 0.2],
      [85, 6, 8, -1.9],
      [100, 0, 0, -1.5],
    ],
    desktop: { top: "85%", right: "4%", width: "3.5rem", height: "1.35rem" },
    tablet: { top: "89%", right: "8%", width: "3rem", height: "1.15rem" },
    mobile: { top: "86%", right: "4%", width: "2.5rem", height: "1rem" },
  },
] as const;

export function FloatingTechnologies() {
  return (
    <ConstellationLayer aria-label="Core technologies">
      {FLOATING_TECHNOLOGIES_CONFIG.map((item) => (
        <FloatingTechLogo
          key={item.id}
          label={item.label}
          viewBox={item.viewBox}
          desktop={item.desktop}
          tablet={item.tablet}
          mobile={item.mobile}
          animationDuration={item.animationDuration}
          animationDelay={item.animationDelay}
          orbitStops={item.orbitStops}
        >
          {item.renderSvgContent()}
        </FloatingTechLogo>
      ))}
    </ConstellationLayer>
  );
}
