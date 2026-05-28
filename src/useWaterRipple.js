import { useEffect, useRef } from "react";

const VS = `
attribute vec2 a_pos;
varying vec2 v_uv;

void main() {
  v_uv = vec2(a_pos.x * 0.5 + 0.5, 1.0 - (a_pos.y * 0.5 + 0.5));
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FS = `
precision highp float;

varying vec2 v_uv;

uniform sampler2D u_tex;
uniform vec2 u_mouse;
uniform float u_time;
uniform float u_strength;

void main() {
  vec2 uv = v_uv;

  vec2 diff = uv - u_mouse;
  float dist = length(diff);

  float wave = sin(dist * 40.0 - u_time * 6.0) * u_strength;
  float atten = exp(-dist * 6.0);

  vec2 offset =
    normalize(diff + 0.0001) *
    wave *
    atten *
    0.018;

  uv += offset;

  gl_FragColor = texture2D(u_tex, uv);
}
`;

export default function useWaterRipple(canvasRef, imageRef) {
  const state = useRef({
    mx: 0.5,
    my: 0.5,
    tx: 0.5,
    ty: 0.5,
    strength: 0,
    targetStrength: 0,
    time: 0,
    raf: null,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const image = imageRef.current;

    if (!canvas || !image) return;

    const gl = canvas.getContext("webgl");

    if (!gl) return;

    // -------------------------
    // Helpers
    // -------------------------

    const createShader = (type, source) => {
      const shader = gl.createShader(type);

      gl.shaderSource(shader, source);
      gl.compileShader(shader);

      return shader;
    };

    const createProgram = () => {
      const program = gl.createProgram();

      gl.attachShader(
        program,
        createShader(gl.VERTEX_SHADER, VS)
      );

      gl.attachShader(
        program,
        createShader(gl.FRAGMENT_SHADER, FS)
      );

      gl.linkProgram(program);

      return program;
    };

    // -------------------------
    // Program
    // -------------------------

    const program = createProgram();

    gl.useProgram(program);

    // -------------------------
    // Geometry
    // -------------------------

    const vertices = new Float32Array([
      -1, -1,
       1, -1,
      -1,  1,
       1,  1,
    ]);

    const buffer = gl.createBuffer();

    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);

    gl.bufferData(
      gl.ARRAY_BUFFER,
      vertices,
      gl.STATIC_DRAW
    );

    const aPos = gl.getAttribLocation(program, "a_pos");

    gl.enableVertexAttribArray(aPos);

    gl.vertexAttribPointer(
      aPos,
      2,
      gl.FLOAT,
      false,
      0,
      0
    );

    // -------------------------
    // Uniforms
    // -------------------------

    const uMouse = gl.getUniformLocation(program, "u_mouse");
    const uTime = gl.getUniformLocation(program, "u_time");
    const uStrength = gl.getUniformLocation(program, "u_strength");
    const uTex = gl.getUniformLocation(program, "u_tex");

    // -------------------------
    // Texture
    // -------------------------

    const texture = gl.createTexture();

    gl.bindTexture(gl.TEXTURE_2D, texture);

    gl.texParameteri(
      gl.TEXTURE_2D,
      gl.TEXTURE_WRAP_S,
      gl.CLAMP_TO_EDGE
    );

    gl.texParameteri(
      gl.TEXTURE_2D,
      gl.TEXTURE_WRAP_T,
      gl.CLAMP_TO_EDGE
    );

    gl.texParameteri(
      gl.TEXTURE_2D,
      gl.TEXTURE_MIN_FILTER,
      gl.LINEAR
    );

    gl.texParameteri(
      gl.TEXTURE_2D,
      gl.TEXTURE_MAG_FILTER,
      gl.LINEAR
    );

    const uploadTexture = () => {
      gl.bindTexture(gl.TEXTURE_2D, texture);

      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        image
      );
    };

    if (image.complete) {
      uploadTexture();
    } else {
      image.onload = uploadTexture;
    }

    // -------------------------
    // Animation
    // -------------------------

    const s = state.current;

    const render = () => {
      s.raf = requestAnimationFrame(render);

      s.time += 0.016;

      s.mx += (s.tx - s.mx) * 0.08;
      s.my += (s.ty - s.my) * 0.08;

      s.strength +=
        (s.targetStrength - s.strength) * 0.05;

      gl.viewport(0, 0, canvas.width, canvas.height);

      gl.uniform2f(uMouse, s.mx, s.my);
      gl.uniform1f(uTime, s.time);
      gl.uniform1f(uStrength, s.strength);
      gl.uniform1i(uTex, 0);

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    render();

    return () => {
      cancelAnimationFrame(s.raf);
    };
  }, [canvasRef, imageRef]);

  const onMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();

    const s = state.current;

    s.tx = (e.clientX - rect.left) / rect.width;

    s.ty = (e.clientY - rect.top) / rect.height;  // ← remove the "1.0 - " part

    s.targetStrength = 1.0;
  };

  const onMouseLeave = () => {
    state.current.targetStrength = 0;
  };

  return {
    onMouseMove,
    onMouseLeave,
  };
}