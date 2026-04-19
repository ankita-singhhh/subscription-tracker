import PostHog from 'posthog-react-native';

// Read from .env (Expo way)
const apiKey = process.env.EXPO_PUBLIC_POSTHOG_PROJECT_TOKEN?.trim();
const host = process.env.EXPO_PUBLIC_POSTHOG_HOST?.trim();

// Check if configured properly
const isPostHogConfigured =
  !!apiKey &&
  apiKey !== '' &&
  apiKey !== 'phc_your_project_token_here';

// Warning (only in dev)
if (!isPostHogConfigured) {
  console.warn(
    'PostHog project token not configured. Analytics will be disabled.'
  );
}

// Create instance
export const posthog = new PostHog(apiKey || 'placeholder_key', {
  ...(host ? { host } : {}),

  // Disable if not configured
  disabled: !isPostHogConfigured,

  // Optional configs (safe defaults)
  captureAppLifecycleEvents: true,
  flushAt: 20,
  flushInterval: 10000,
  maxBatchSize: 100,
  maxQueueSize: 1000,
  preloadFeatureFlags: true,
  sendFeatureFlagEvent: true,
  featureFlagsRequestTimeoutMs: 10000,
  requestTimeout: 10000,
  fetchRetryCount: 3,
  fetchRetryDelay: 3000,
});