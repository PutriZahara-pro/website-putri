"use client";

import { liquidMetalFragmentShader, ShaderMount } from "@paper-design/shaders";
import { useEffect, useRef } from "react";

/**
 * Le shader liquid metal de l'ancien bouton, reduit a un fond anime: il se
 * glisse derriere un Glass pour lui donner une matiere qui bouge a refracter.
 * Reglages repris tels quels de liquid-metal-button.tsx.
 */
export function LiquidMetalBackdrop({
  radius     = 12,
  speed      = 0.5,
  opacity    = 0.35,
  brightness = 0.45,
}: {
  radius?:  number;
  speed?:   number;
  /** Laisse l'artwork traverser: le metal n'est qu'un reflet anime, pas un fond plein. */
  opacity?: number;
  /** Assombrit le reflet: en dessous de 1 le metal cesse de manger le label. */
  brightness?: number;
}) {
  const host  = useRef<HTMLDivElement>(null);
  const mount = useRef<ShaderMount | null>(null);

  useEffect(() => {
    if (!host.current) return;
    const instance = new ShaderMount(
      host.current,
      liquidMetalFragmentShader,
      {
        u_repetition: 4,
        u_softness:   0.5,
        u_shiftRed:   0.3,
        u_shiftBlue:  0.3,
        u_distortion: 0,
        u_contour:    0,
        u_angle:      45,
        u_scale:      8,
        u_shape:      1,
        u_offsetX:    0.1,
        u_offsetY:    -0.1,
      },
      undefined,
      speed,
    );
    mount.current = instance;
    // dispose(), pas destroy(): l'ancien bouton appelait destroy?.() via un any,
    // donc ne liberait jamais son contexte WebGL.
    return () => {
      instance.dispose();
      mount.current = null;
    };
    // Monte une seule fois: la vitesse se regle sans recreer le contexte WebGL.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    mount.current?.setSpeed(speed);
  }, [speed]);

  return (
    <div
      ref={host}
      className="lmb-shader"
      aria-hidden
      style={{
        position:     "absolute",
        inset:        0,
        borderRadius: radius,
        overflow:     "hidden",
        pointerEvents:"none",
        opacity,
        filter:       `brightness(${brightness})`,
      }}
    />
  );
}
