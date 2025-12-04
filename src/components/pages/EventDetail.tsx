import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { ArrowLeft, Share2, MapPin, Calendar, Users, Heart, Sparkles } from "lucide-react";
import { eventsData } from "@/data/events";

export default function EventDetail() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [rsvpOpen, setRsvpOpen] = useState(false);

  const event = id ? eventsData[id] : null;

  if (!event) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-2">Event not found</h1>
          <Button onClick={() => navigate("/home")}>Go back home</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Hero Image */}
      <div className="relative h-72 overflow-hidden">
        <img 
          src={event.image}
          alt={event.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        
        {/* Back & Share buttons */}
        <div className="absolute top-4 left-0 right-0 px-4 flex items-center justify-between">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 rounded-full bg-card/90 backdrop-blur-sm shadow-lg flex items-center justify-center"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <button className="w-10 h-10 rounded-full bg-card/90 backdrop-blur-sm shadow-lg flex items-center justify-center">
            <Share2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="px-4 -mt-8 relative z-10">
        <div className="max-w-lg mx-auto">
          {/* Event Title Card */}
          <div className="bg-card rounded-2xl p-6 shadow-[var(--shadow-elevated)] space-y-4">
            <div className="flex items-start justify-between gap-3">
              <h1 className="text-3xl font-bold flex-1">{event.title}</h1>
              <Badge className="rounded-full">{event.price}</Badge>
            </div>

            {/* Event Details */}
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Calendar className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <p className="font-medium">{event.date}</p>
                  <p className="text-sm text-muted-foreground">{event.time} - {event.endTime}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <p className="font-medium">{event.location}</p>
                  <p className="text-sm text-muted-foreground">{event.locationDetails}</p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-3 border-t border-border">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple to-magenta flex items-center justify-center text-white text-lg font-semibold">
                {event.host.initial}
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Hosted by</p>
                <p className="font-semibold">{event.host.name}</p>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="mt-6 space-y-4">
            <div className="flex flex-wrap gap-2">
              {event.tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="rounded-full">
                  {tag}
                </Badge>
              ))}
            </div>

            <div className="space-y-3">
              {event.description.map((paragraph, index) => (
                <p key={index} className="text-foreground leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Guest List Preview */}
          <div className="mt-6 bg-card rounded-2xl p-5 shadow-[var(--shadow-soft)]">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <Users className="w-5 h-5" />
                Guest List
              </h3>
              <button
                onClick={() => navigate("/event/1/guests")}
                className="text-sm text-primary font-medium"
              >
                View all
              </button>
            </div>

            <div className="flex items-center gap-3 mb-4">
              <div className="flex -space-x-3">
                {event.attendees.slice(0, 6).map((attendee, i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full border-2 border-card bg-gradient-to-br from-purple to-magenta flex items-center justify-center text-white text-sm font-semibold"
                  >
                    {attendee.initial}
                  </div>
                ))}
              </div>
              <div>
                <p className="text-sm font-medium">{event.attendeeCount} going · {event.maybeCount} maybe</p>
              </div>
            </div>
          </div>

          {/* Buddy Mode CTA */}
          <div className="mt-6 bg-gradient-to-br from-purple/10 to-magenta/10 rounded-2xl p-5 border border-purple/30">
            <div className="flex items-start gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple to-magenta flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold mb-1">Going solo?</h3>
                <p className="text-sm text-muted-foreground">
                  We'll match you with someone who shares your interests
                </p>
              </div>
            </div>
            <Button
              onClick={() => navigate("/buddy-mode")}
              variant="outline"
              className="w-full rounded-xl border-primary/50 hover:bg-primary/5"
            >
              Find me a buddy
            </Button>
          </div>
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border p-4 z-50">
        <div className="max-w-lg mx-auto flex gap-3">
          <Button
            variant="outline"
            size="icon"
            className="h-12 w-12 rounded-xl"
          >
            <Heart className="w-5 h-5" />
          </Button>
          
          <Sheet open={rsvpOpen} onOpenChange={setRsvpOpen}>
            <SheetTrigger asChild>
              <Button className="flex-1 h-12 rounded-xl text-base font-semibold">
                Save my spot
              </Button>
            </SheetTrigger>
            <SheetContent side="bottom" className="rounded-t-2xl">
              <SheetHeader>
                <SheetTitle>RSVP for {event.title}</SheetTitle>
              </SheetHeader>
              <div className="space-y-4 mt-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Response</label>
                  <div className="grid grid-cols-3 gap-2">
                    {["Going 👍", "Maybe 🤔", "Can't Go 😢"].map(option => (
                      <button
                        key={option}
                        className="p-3 text-sm font-medium border-2 border-primary bg-primary/5 rounded-xl"
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Reminder</label>
                  <select className="w-full h-12 px-4 rounded-xl border border-input bg-background">
                    <option>1 day before</option>
                    <option>1 hour before</option>
                    <option>30 min before</option>
                  </select>
                </div>

                <Button
                  onClick={() => {
                    setRsvpOpen(false);
                    navigate("/home");
                  }}
                  className="w-full h-12 rounded-xl text-base font-semibold"
                >
                  Confirm RSVP
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </div>
  );
}
