import { Calendar, MapPin, Users, Plus, Send } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { addEventToCalendar, parseEventDateTime } from "@/lib/calendar";

interface EventCardProps {
  title: string;
  date: string;
  time: string;
  location: string;
  distance?: string;
  price?: string;
  attendeeCount?: number;
  attendeeAvatars?: string[];
  tags?: string[];
  image?: string;
  onClick?: () => void;
}

export const EventCard = ({
  title,
  date,
  time,
  location,
  distance,
  price,
  attendeeCount = 0,
  attendeeAvatars = [],
  tags = [],
  image,
  onClick,
}: EventCardProps) => {
  return (
    <div className="bg-card rounded-2xl overflow-hidden shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-colorful)] hover:scale-[1.01] transition-all cursor-pointer relative group">
      {image && (
        <div className="h-48 overflow-hidden relative">
          <img src={image} alt={title} className="w-full h-full object-cover" />

          {/* Send to Friends Button */}
          <Button
            size="icon"
            className="absolute top-3 left-3 h-9 w-9 rounded-full bg-card/90 backdrop-blur-sm hover:bg-card shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
            onClick={(e) => {
              e.stopPropagation();
              console.log("Send to friends:", title);
            }}
          >
            <Send className="h-4 w-4 text-primary" />
          </Button>

          {/* Add to Calendar Button */}
          <Button
            size="icon"
            className="absolute top-3 right-3 h-9 w-9 rounded-full bg-card/90 backdrop-blur-sm hover:bg-card shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
            onClick={async (e) => {
              e.stopPropagation();

              // Try to derive a reasonable start/end from the card's date/time
              const { start, end } = parseEventDateTime(date, time, 2);

              const ok = await addEventToCalendar({
                title,
                location,
                startTime: start,
                endTime: end,
                eventType: "community_event",
              });

              if (ok) {
                // Simple UX for now — you can replace with a toast/snackbar later
                alert("Added to your schedule ✅");
              } else {
                alert("Something went wrong adding this event. Check the console.");
              }
            }}
          >
            <Plus className="h-4 w-4 text-primary" />
          </Button>
        </div>
      )}

      <div className="p-4 space-y-3" onClick={onClick}>
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-lg leading-tight flex-1">{title}</h3>
          {price && (
            <Badge variant="secondary" className="rounded-full">
              {price === "Free" ? "Free" : `$${price}`}
            </Badge>
          )}
        </div>

        <div className="space-y-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            <span>
              {date} · {time}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            <span className="flex-1 truncate">{location}</span>
            {distance && <span className="text-xs">{distance}</span>}
          </div>
        </div>

        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-2">
            {attendeeAvatars.length > 0 && (
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {attendeeAvatars.slice(0, 4).map((avatar, i) => (
                    <div
                      key={i}
                      className="w-8 h-8 rounded-full border-2 border-card bg-gradient-to-br from-purple to-magenta flex items-center justify-center text-white text-xs font-medium"
                    >
                      {avatar}
                    </div>
                  ))}
                </div>
                {attendeeCount > 4 && (
                  <span className="text-xs text-muted-foreground">
                    +{attendeeCount - 4}
                  </span>
                )}
              </div>
            )}
          </div>

          {tags.length > 0 && (
            <div className="flex gap-1 flex-wrap">
              {tags.slice(0, 2).map((tag, i) => (
                <Badge key={i} variant="outline" className="rounded-full text-xs">
                  {tag}
                </Badge>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
