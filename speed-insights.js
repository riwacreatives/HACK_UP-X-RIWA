/**
 * Vercel Speed Insights Integration
 * Tracks web performance metrics for Hack Uttar Pradesh 2026
 */
import { injectSpeedInsights } from '@vercel/speed-insights';

// Initialize Speed Insights
injectSpeedInsights({
  debug: false,
  sampleRate: 1
});
