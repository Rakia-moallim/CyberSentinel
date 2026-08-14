export type ComponentStatus = 'healthy' | 'unhealthy' | 'degraded';

export interface SystemHealthResponse {
  status: ComponentStatus;
  database: ComponentStatus;
  redis: ComponentStatus;
  timestamp?: string;
  version?: string;
}

export type UserRole = 'ADMIN' | 'SECURITY_ANALYST' | 'VIEWER';

export type EventSeverity = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export type AlertStatus = 'OPEN' | 'INVESTIGATING' | 'RESOLVED' | 'FALSE_POSITIVE';

export interface SecurityEventNormalized {
  event_id: string;
  timestamp: string;
  source: string;
  event_type: string;
  severity: EventSeverity;
  username?: string | null;
  source_ip?: string | null;
  destination_ip?: string | null;
  hostname?: string | null;
  status: string;
  message?: string | null;
  metadata?: Record<string, unknown>;
}
