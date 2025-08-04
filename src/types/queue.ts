export interface QueueEntry {
  queueEntryDate: string;
  queueEntryDni: number;
  queueEntryType: number;
}

export interface ApiResponse {
  message: string;
  data: QueueEntry | QueueEntry[];
}

export interface QueueFormData {
  queueEntryDni: number;
  queueEntryType: number;
}
