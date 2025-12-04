import { useNavigate } from "react-router-dom";
import { BottomNav } from "@/components/BottomNav";
import { EventCard } from "@/components/EventCard";
import { Badge } from "@/components/ui/badge";
import { Sparkles } from "lucide-react";
export default function Home() {
  const navigate = useNavigate();
  const featuredEvents = [{
    id: "indie-night",
    title: "Indie Night at The Chapel",
    date: "Fri, Nov 22",
    time: "8:00 PM",
    location: "The Chapel, Mission",
    distance: "1.2 mi",
    price: "15",
    attendeeCount: 24,
    attendeeAvatars: ["S", "L", "K"],
    tags: ["Music", "Nightlife"],
    image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80"
  }, {
    id: "designer-coffee",
    title: "Designer Coffee Chat",
    date: "Sat, Nov 23",
    time: "10:00 AM",
    location: "Blue Bottle, SoMa",
    distance: "0.8 mi",
    price: "Free",
    attendeeCount: 8,
    attendeeAvatars: ["A", "M", "J"],
    tags: ["Coffee", "Networking"],
    image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800&q=80"
  }, {
    id: "street-tacos",
    title: "Street Taco Tour",
    date: "Sun, Nov 24",
    time: "2:00 PM",
    location: "Mission District",
    distance: "1.5 mi",
    price: "25",
    attendeeCount: 12,
    attendeeAvatars: ["R", "P", "T"],
    tags: ["Food", "Walking Tour"],
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800&q=80"
  }, {
    id: "yoga-park",
    title: "Yoga in the Park",
    date: "Sun, Nov 24",
    time: "9:00 AM",
    location: "Dolores Park",
    distance: "1.8 mi",
    price: "Free",
    attendeeCount: 15,
    attendeeAvatars: ["L", "D", "N"],
    tags: ["Wellness", "Outdoor"],
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80"
  }];
  return <div className="min-h-screen bg-background pb-24 lg:pb-0">
      {/* Header */}
      <div className="bg-gradient-to-br from-purple/20 via-background to-magenta/10 px-4 lg:px-8 pt-12 pb-6 border-slate-900 py-[30px]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="font-bold text-xl">Hey Alex! 👋</h1>
              <p className="text-muted-foreground mt-1 text-xs">Welcome to San Francisco</p>
            </div>
            <Badge variant="secondary" className="rounded-full px-3 py-1">
              <Sparkles className="w-3 h-3 mr-1" />
              Free
            </Badge>
          </div>

          {/* Neighborhood tabs */}
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            {["SoMa", "Mission", "North Beach", "Berkeley"].map(hood => <button key={hood} className="px-4 py-2 rounded-full bg-card font-medium whitespace-nowrap shadow-sm hover:bg-primary/10 hover:text-primary transition-colors text-xs">
                {hood}
              </button>)}
          </div>
        </div>
      </div>

      {/* Two Column Layout */}
      <div className="px-4 lg:px-8 py-[16px] bg-[#040a18]">
        <div className="max-w-7xl mx-auto">
          
          {/* Featured Events */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Happening This Week</h2>
              <button onClick={() => navigate("/explore")} className="text-sm text-primary hover:underline font-medium">
                See All
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {featuredEvents.map(event => <EventCard key={event.id} title={event.title} date={event.date} time={event.time} location={event.location} distance={event.distance} price={event.price} attendeeCount={event.attendeeCount} attendeeAvatars={event.attendeeAvatars} tags={event.tags} image={event.image} onClick={() => navigate(`/event/${event.id}`)} />)}
            </div>
          </div>

        </div>
      </div>

      <BottomNav />
    </div>;
}