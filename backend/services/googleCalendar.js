import { google } from "googleapis";

export async function createGoogleCalendarEvent(oauthClient, eventData) {
  const calendar = google.calendar({ version: "v3", auth: oauthClient });

  const result = await calendar.events.insert({
    calendarId: "primary",
    requestBody: {
      summary: eventData.title,
      start: { dateTime: eventData.start },
      end: { dateTime: eventData.end }
    }
  });

  return result.data;
}
