import { defineConfig } from '@rsbuild/core';
import { pluginVue } from '@rsbuild/plugin-vue';
import { pluginTailwindcss } from '@rsbuild/plugin-tailwindcss';
import { pluginModuleFederation } from '@module-federation/rsbuild-plugin';
import createHostMfConfig from './module-federation.config';

const SERVER_PORT = process.env.SERVER_PORT || '3000';

function ensureEnv(envKey: string): string {
  const envValue = process.env[envKey]?.trim();
  if (!envValue) {
    throw new Error(`Missing required environment variable: ${envKey}`);
  }
  return envValue;
}

const MF_PROFILE_REMOTE_URL = ensureEnv('MF_PROFILE_REMOTE_URL');
const MF_CV_REMOTE_URL = ensureEnv('MF_CV_REMOTE_URL');

// Docs: https://rsbuild.rs/config/
export default defineConfig({
  plugins: [
    pluginVue(),
    pluginTailwindcss(),
    pluginModuleFederation(
      createHostMfConfig({
        profileManifestUrl: `${MF_PROFILE_REMOTE_URL}/mf-manifest.json`,
        cvManifestUrl: `${MF_CV_REMOTE_URL}/mf-manifest.json`,
      }),
    ),
  ],
});
