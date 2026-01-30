export interface DashboardMetrics {
  total_sent: number;
  total_responded: number;
  response_rate: number;
  sent_today: number;
  responded_today: number;
}

export interface TimelineDataPoint {
  date: string;
  sent: number;
  responded: number;
}

export interface ContactRecord {
  contact_id: string;
  email: string;
  status: 'sent' | 'responded';
  tag: 'cold-email' | 'ai-warm-lead';
  date: string;
}

export interface WebhookResponse {
  data: Array<{
    output: string;
  }>;
}

export interface ParsedPayload {
  brand: string;
  metrics: DashboardMetrics;
  timeline: TimelineDataPoint[];
  records: ContactRecord[];
  last_updated: string;
}

export interface DashboardResponse {
  brand: string;
  metrics: DashboardMetrics;
  timeline: TimelineDataPoint[];
  records: ContactRecord[];
  last_updated: string;
}
