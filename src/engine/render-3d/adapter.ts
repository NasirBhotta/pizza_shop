/**
 * Optional Lazy 3D Extension Contract (ADR-007).
 * Intentionally carries ZERO Three.js/WebGL runtime dependency in V1.
 * Future Level C brand extensions requiring 3D implement this interface behind next/dynamic({ ssr: false }).
 */
export interface Render3DAdapter {
  readonly extensionId: string;
  readonly maxDpr: number; // Enforced <= 1.5
  probeCapability(): boolean;
  mount(canvas: HTMLCanvasElement): Promise<void>;
  setProgress(progress: number): void;
  suspend(): void;
  resume(): void;
  dispose(): void;
}

