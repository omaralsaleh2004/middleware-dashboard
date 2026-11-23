
export interface AuditMessage {
  id: number;
  messageId: string;
  messageType: string;
  sourceSystem: string;
  destinationSystem: string;
  status: "Pending" | "Completed" | "Failed";
  direction: string;
  errorMessage: string | null;
  receivedAt: string;
  completedAt: string | null;
}

export interface AuditSummary {
  total: number;
  completed: number;
  pending: number;
  failed: number;
}

export interface MessageActivity {
  day: string;
  completed: number;
  failed: number;
}

export interface AuditMessagesResponse {
  data: AuditMessage[];
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
}

export interface AuditMessageFilters {
  page?: number;
  pageSize?: number;
  status?: string;
  direction?: string;
  search?: string;
}


const API_BASE_URL = "https://localhost:44329/api/Audit";

export async function getRecentMessages(
  count: number = 5
): Promise<AuditMessage[]> {
  const response = await fetch(
    `${API_BASE_URL}/recent?count=${count}`
  );

  if (!response.ok) {
    throw new Error("Failed to retrieve audit messages.");
  }

  return response.json();
}

export async function getAuditSummary(): Promise<AuditSummary> {
  const response = await fetch(`${API_BASE_URL}/summary`);

  if (!response.ok) {
    throw new Error("Failed to retrieve audit summary.");
  }

  return response.json();
}

export async function getMessageActivity(
  days: number = 7
): Promise<MessageActivity[]> {
  const response = await fetch(
    `${API_BASE_URL}/activity?days=${days}`
  );

  if (!response.ok) {
    throw new Error("Failed to retrieve message activity.");
  }

  return response.json();
}


export async function getAllMessages(
  filters: AuditMessageFilters = {}
): Promise<AuditMessagesResponse> {
  const params = new URLSearchParams();

  if (filters.page) params.append("page", filters.page.toString());
  if (filters.pageSize) params.append("pageSize", filters.pageSize.toString());
  if (filters.status) params.append("status", filters.status);
  if (filters.direction) params.append("direction", filters.direction);
  if (filters.search) params.append("search", filters.search);

  const response = await fetch(
    `${API_BASE_URL}?${params.toString()}`
  );

  if (!response.ok) {
    throw new Error("Failed to retrieve audit messages.");
  }

  return response.json();
}