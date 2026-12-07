// Load default classes for tests
import '../IO/Core/DataAccessHelper/HtmlDataAccessHelper';
import '../IO/Core/DataAccessHelper/HttpDataAccessHelper';
import '../IO/Core/DataAccessHelper/JSZipDataAccessHelper';

// Load the rendering pieces we want to use (for both WebGL and WebGPU)
import '../Rendering/Profiles/All';
import '../Rendering/Misc/RenderingAPIs';

// VisualCI: seed Math.random before each test, so the volume mapper's
// jitter texture and shadow kernel are the same on every run.
import { beforeEach } from 'vitest';

beforeEach(() => {
  let seed = 0x9e3779b9;
  Math.random = () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
});
