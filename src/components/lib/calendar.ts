// src/lib/calendar.ts

import { supabase } from "@/components/integrations_supabase/client";
import { getOrCreateProfileId } from "@/lib/profile-id";

/**
 * Parse display date/time like "Fri, Nov 22" + "8:00 PM"
 * into start/end Date objects (2-hour event by default).
 *
 * If parsing fails (e.g. unexpected format), falls back to:
 *   start = now
 *   end   = now + durationHours
 */
export function parseEventDateTime(
  dateStr: string,
  timeStr: string,
  durationHours = 2
): { start: Date; end: Date } {
  const currentYear = new Date().getFullYear();

  // Example combined string: "Fri, Nov 22 2025 8:00 PM"
  const combined = `${dateStr} ${currentYear} ${timeStr}`;
  const parsed = new Date(combined);

  if (Number.isNaN(parsed.getTime())) {
    // Fallback: use "now → now + duration"
    const now = new Date();
    return {
      start: now,
      end: new Date(now.getTime() + durationHours * 60 * 60 * 1000),
    };
  }

  return {
    start: parsed,
    end: new Date(parsed.getTime() + durationHours * 60 * 60 * 1000),
  };
}

type AddEventOptions = {
  title: string;
  location?: string;
  description?: string;
  /**
   * Optional explicit start/end. If omitted, we default:
   *   start = now
   *   end   = start + 1 hour
   */
  startTime?: Date;
  endTime?: Date;
  /**
   * Free-form string like "community_event", "message_event", etc.
   */
  eventType?: string;
};

/**
 * Insert an event into the calendar_events table for the
 * current pseudo-user (profile id stored in localStorage).
 *
 * Returns:
 *   true  → insert succeeded
 *   false → insert failed (error logged to console)
 */
export async function addEventToCalendar(
  options: AddEventOptions
): Promise<boolean> {
  try {
    const userId = getOrCreateProfileId();

    const now = new Date();
    const start = options.startTime ?? now;
    const end =
      options.endTime ?? new Date(start.getTime() + 60 * 60 * 1000); // +1h

    const { error } = await supabase.from("calendar_events").insert({
      user_id: userId,
      title: options.title,
      description: options.description ?? null,
      location: options.location ?? null,
      event_type: options.eventType ?? "community_event",
      // NOTE: event_id is a uuid in your DB; we leave it null for now
      start_time: start.toISOString(),
      end_time: end.toISOString(),
      reminders: null,
      repeat_pattern: null,
    });

    if (error) {
      console.error("Error adding event to calendar:", error);
      return false;
    }

    return true;
  } catch (err) {
    console.error("Unexpected error adding event to calendar:", err);
    return false;
  }
}
