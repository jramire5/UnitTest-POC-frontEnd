import { QueueEntry } from "@/types/queue";

// Utility functions to test
export const getTypeLabel = (type: number): string => {
  switch (type) {
    case 1:
      return "Regular";
    case 2:
      return "Prioridad";
    case 3:
      return "VIP";
    default:
      return "Desconocido";
  }
};

export const getTypeColor = (type: number): string => {
  switch (type) {
    case 1:
      return "bg-gray-100 text-gray-800";
    case 2:
      return "bg-yellow-100 text-yellow-800";
    case 3:
      return "bg-purple-100 text-purple-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

export const formatDate = (dateString: string): string => {
  return new Date(dateString).toLocaleString();
};

export const sortQueueEntries = (entries: QueueEntry[]): QueueEntry[] => {
  return entries.sort(
    (a, b) =>
      new Date(a.queueEntryDate).getTime() -
      new Date(b.queueEntryDate).getTime()
  );
};

describe("Queue Utils", () => {
  describe("getTypeLabel", () => {
    it("returns correct labels for valid types", () => {
      expect(getTypeLabel(1)).toBe("Regular");
      expect(getTypeLabel(2)).toBe("Prioridad");
      expect(getTypeLabel(3)).toBe("VIP");
    });

    it("returns Unknown for invalid types", () => {
      expect(getTypeLabel(0)).toBe("Desconocido");
      expect(getTypeLabel(4)).toBe("Desconocido");
      expect(getTypeLabel(-1)).toBe("Desconocido");
    });
  });

  describe("getTypeColor", () => {
    it("returns correct colors for valid types", () => {
      expect(getTypeColor(1)).toBe("bg-gray-100 text-gray-800");
      expect(getTypeColor(2)).toBe("bg-yellow-100 text-yellow-800");
      expect(getTypeColor(3)).toBe("bg-purple-100 text-purple-800");
    });

    it("returns default color for invalid types", () => {
      expect(getTypeColor(0)).toBe("bg-gray-100 text-gray-800");
      expect(getTypeColor(4)).toBe("bg-gray-100 text-gray-800");
    });
  });

  describe("formatDate", () => {
    it("formats date string correctly", () => {
      const dateString = "2024-01-15T10:30:00.000Z";
      const formatted = formatDate(dateString);

      // Should return a formatted date string
      expect(typeof formatted).toBe("string");
      expect(formatted.length).toBeGreaterThan(0);
    });

    it("handles different date formats", () => {
      const date1 = "2024-01-15T10:30:00.000Z";
      const date2 = "2024-12-25T15:45:30.000Z";

      expect(formatDate(date1)).not.toBe(formatDate(date2));
    });
  });

  describe("sortQueueEntries", () => {
    it("sorts entries by date in ascending order", () => {
      const entries: QueueEntry[] = [
        {
          queueEntryDate: "2024-01-15T11:00:00.000Z",
          queueEntryDni: 2,
          queueEntryType: 1,
        },
        {
          queueEntryDate: "2024-01-15T10:00:00.000Z",
          queueEntryDni: 1,
          queueEntryType: 1,
        },
        {
          queueEntryDate: "2024-01-15T12:00:00.000Z",
          queueEntryDni: 3,
          queueEntryType: 1,
        },
      ];

      const sorted = sortQueueEntries(entries);

      expect(sorted[0].queueEntryDni).toBe(1);
      expect(sorted[1].queueEntryDni).toBe(2);
      expect(sorted[2].queueEntryDni).toBe(3);
    });

    it("returns empty array for empty input", () => {
      expect(sortQueueEntries([])).toEqual([]);
    });

    it("returns same array for single entry", () => {
      const entry: QueueEntry = {
        queueEntryDate: "2024-01-15T10:00:00.000Z",
        queueEntryDni: 1,
        queueEntryType: 1,
      };

      expect(sortQueueEntries([entry])).toEqual([entry]);
    });
  });
});
