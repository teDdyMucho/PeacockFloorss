import type { WebhookResponse, ParsedPayload, DashboardResponse } from '../types/dashboard';

const WEBHOOK_URL = 'https://primary-production-a010.up.railway.app/webhook/website-n8n-ghlgettags-peacockfloors';

export async function fetchDashboardData(signal?: AbortSignal): Promise<DashboardResponse> {
  const response = await fetch(WEBHOOK_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({}),
    signal,
  });

  if (!response.ok) {
    throw new Error(`API request failed: ${response.status}`);
  }

  const webhookData: WebhookResponse = await response.json();
  
  if (!webhookData.data || webhookData.data.length === 0) {
    throw new Error('No data received from webhook');
  }

  // Parse all stringified JSON outputs
  const parsedPayloads: ParsedPayload[] = [];
  for (const item of webhookData.data) {
    try {
      const payload = JSON.parse(item.output) as ParsedPayload;
      if (payload && payload.brand && payload.metrics) {
        parsedPayloads.push(payload);
      }
    } catch (error) {
      console.warn('Failed to parse webhook payload:', error);
    }
  }

  if (parsedPayloads.length === 0) {
    throw new Error('No valid payloads found in webhook response');
  }

  // Sort by last_updated and select the most recent
  parsedPayloads.sort((a, b) => 
    new Date(b.last_updated).getTime() - new Date(a.last_updated).getTime()
  );

  const latestPayload = parsedPayloads[0];
  
  return {
    brand: latestPayload.brand,
    metrics: latestPayload.metrics,
    timeline: latestPayload.timeline,
    records: latestPayload.records,
    last_updated: latestPayload.last_updated,
  };
}
