import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { BottomNav } from "@/components/BottomNav";
import { EventCard } from "@/components/EventCard";
import { FilterPill } from "@/components/FilterPill";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Search, SlidersHorizontal, X, Heart, MapPin, Clock, DollarSign, Users, Info, ChevronDown, ChevronUp, Send, ChevronRight, Sparkles } from "lucide-react";
import creativesImage from "@/assets/creatives-pack.png";
import missionImage from "@/assets/mission-pack.png";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export default function Explore() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("communities");
  const [activeFilters, setActiveFilters] = useState<string[]>(["This Week"]);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [selectedEventDetail, setSelectedEventDetail] = useState<any>(null);
  const [likedEvents, setLikedEvents] = useState<any[]>([]);
  const [filtersExpanded, setFiltersExpanded] = useState(false);

  const toggleFilter = (filter: string) => {
    setActiveFilters(prev =>
      prev.includes(filter) ? prev.filter(f => f !== filter) : [...prev, filter]
    );
  };

  const events = [
    {
      title: "Indie Night",
      date: "Fri, Nov 22",
      time: "8:00 PM",
      location: "The Chapel",
      distance: "1.2 mi",
      price: "15",
      attendeeCount: 24,
      attendeeAvatars: ["S", "L", "K"],
      tags: ["Music", "Nightlife"],
      image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&auto=format&fit=crop",
    },
    {
      title: "Designer Coffee Chat",
      date: "Sat, Nov 23",
      time: "10:00 AM",
      location: "Blue Bottle, SoMa",
      distance: "0.8 mi",
      price: "Free",
      attendeeCount: 8,
      attendeeAvatars: ["A", "M", "J"],
      tags: ["Design", "Coffee"],
      image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&auto=format&fit=crop",
    },
    {
      title: "Beginner Bouldering Social",
      date: "Sun, Nov 24",
      time: "3:00 PM",
      location: "Mission Cliffs",
      distance: "0.5 mi",
      price: "Free",
      attendeeCount: 15,
      attendeeAvatars: ["R", "P", "T"],
      tags: ["Sports", "Active"],
      image: "https://images.unsplash.com/photo-1522163182402-834f871fd851?w=800&auto=format&fit=crop",
    },
  ];

  const discoverEvents = [
    {
      id: 1,
      title: "Rooftop Sunset Yoga",
      date: "Thu, Nov 28",
      time: "6:00 PM - 7:30 PM",
      location: "Skyloft Studios, Downtown",
      distance: "2.1 mi",
      price: "20",
      attendeeCount: 18,
      tags: ["Wellness", "Outdoor"],
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&auto=format&fit=crop",
      description: "Join us for a peaceful yoga session as the sun sets over the city. Perfect for all skill levels.",
    },
    {
      id: 2,
      title: "Tech Startup Mixer",
      date: "Fri, Nov 29",
      time: "7:00 PM - 10:00 PM",
      location: "TechHub SF, SoMa",
      distance: "0.6 mi",
      price: "Free",
      attendeeCount: 45,
      tags: ["Networking", "Tech"],
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop",
      description: "Connect with fellow entrepreneurs and tech enthusiasts. Light refreshments provided.",
    },
    {
      id: 3,
      title: "Paint & Sip Night",
      date: "Sat, Nov 30",
      time: "7:30 PM - 9:30 PM",
      location: "Canvas Lounge, Mission",
      distance: "1.5 mi",
      price: "35",
      attendeeCount: 12,
      tags: ["Art", "Social"],
      image: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800&auto=format&fit=crop",
      description: "Unleash your creativity while enjoying wine and good company. No experience needed!",
    },
    {
      id: 4,
      title: "Sunday Morning Run Club",
      date: "Sun, Dec 1",
      time: "8:00 AM - 9:00 AM",
      location: "Golden Gate Park",
      distance: "3.2 mi",
      price: "Free",
      attendeeCount: 32,
      tags: ["Fitness", "Outdoor"],
      image: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=800&auto=format&fit=crop",
      description: "Start your Sunday with an energizing run through the park. All paces welcome!",
    },
    {
      id: 5,
      title: "Trivia Night: 90s Edition",
      date: "Wed, Dec 4",
      time: "8:00 PM - 10:00 PM",
      location: "Brewhouse Pub, Castro",
      distance: "1.8 mi",
      price: "10",
      attendeeCount: 28,
      tags: ["Social", "Games"],
      image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&auto=format&fit=crop",
      description: "Test your knowledge of everything 90s! Teams of 4-6. Prizes for winners!",
    },
  ];

  const filters = [
    "This Week",
    "This Weekend",
    "Free",
    "< 1 mi",
    "Social",
    "Solo-friendly",
  ];

  const communities = [{
    id: "mission-neighborhood",
    title: "Mission Neighborhood",
    description: "Food, Music, Community",
    image: missionImage,
    events: [{
      title: "Indie Night",
      date: "Fri, Nov 22",
      time: "8:00 PM",
      location: "The Chapel",
      attendeeAvatars: ["S", "L", "K"],
      attendeeCount: 24,
      image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80"
    }, {
      title: "Street Taco Tour",
      date: "Sun, Nov 24",
      time: "2:00 PM",
      location: "Mission District",
      attendeeAvatars: ["R", "P", "T"],
      attendeeCount: 12,
      image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800&q=80"
    }]
  }, {
    id: "creatives",
    title: "Creatives",
    description: "Design, Coffee, Art",
    image: creativesImage,
    events: [{
      title: "Designer Coffee Chat",
      date: "Sat, Nov 23",
      time: "10:00 AM",
      location: "Blue Bottle, SoMa",
      attendeeAvatars: ["A", "M", "J"],
      attendeeCount: 8,
      image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800&q=80"
    }]
  }];

  const handleSwipe = (direction: "left" | "right") => {
    const currentEventData = discoverEvents[currentCardIndex];
    
    if (direction === "right") {
      // Add to liked events to show in Events tab
      const newLikedEvent = {
        title: currentEventData.title,
        date: currentEventData.date,
        time: currentEventData.time.split(" - ")[0], // Get start time only
        location: currentEventData.location.split(",")[0], // Get venue name only
        distance: currentEventData.distance,
        price: currentEventData.price,
        attendeeCount: currentEventData.attendeeCount,
        attendeeAvatars: ["A", "B", "C"],
        tags: currentEventData.tags,
        image: currentEventData.image,
      };
      setLikedEvents(prev => [...prev, newLikedEvent]);
    }
    
    if (currentCardIndex < discoverEvents.length - 1) {
      setCurrentCardIndex(currentCardIndex + 1);
    } else {
      // Reset or show "no more events" message
      setCurrentCardIndex(0);
    }
  };

  const currentEvent = discoverEvents[currentCardIndex];

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="bg-gradient-to-br from-purple/20 via-background to-magenta/10 px-4 pt-12 pb-6 sticky top-0 z-40">
        <div className="max-w-lg mx-auto space-y-4">
          <h1 className="text-3xl font-bold">Explore</h1>

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search events, groups, or people..."
              className="h-12 pl-12 pr-12 rounded-xl bg-card"
            />
            <button className="absolute right-4 top-1/2 -translate-y-1/2">
              <SlidersHorizontal className="w-5 h-5 text-muted-foreground" />
            </button>
          </div>

          {/* Tabs */}
          <div className="flex gap-2">
            {["communities", "discover", "events", "people"].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-full text-sm font-medium capitalize transition-all ${
                  activeTab === tab
                    ? "bg-primary text-primary-foreground"
                    : "bg-card text-foreground"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Filters - only show for non-discover tabs */}
          {activeTab !== "discover" && (
            <div className="space-y-2">
              <button
                onClick={() => setFiltersExpanded(!filtersExpanded)}
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <span>Filters</span>
                {filtersExpanded ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>
              
              {filtersExpanded && (
                <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 animate-accordion-down">
                  {filters.map(filter => (
                    <FilterPill
                      key={filter}
                      label={filter}
                      active={activeFilters.includes(filter)}
                      onClick={() => toggleFilter(filter)}
                    />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Discover Tab - Swipeable Cards */}
      {activeTab === "discover" && (
        <div className="px-4 py-6">
          <div className="max-w-lg mx-auto">
            <p className="text-sm text-muted-foreground mb-6 text-center">
              Swipe right if you're interested, left to pass
            </p>
            
            <div className="relative h-[500px] flex items-center justify-center">
              {currentCardIndex < discoverEvents.length ? (
                <Card className="w-full max-w-sm overflow-hidden animate-scale-in">
                  {/* Event Image */}
                  <div className="relative h-64">
                    <img
                      src={currentEvent.image}
                      alt={currentEvent.title}
                      className="w-full h-full object-cover"
                    />
                    <button
                      onClick={() => setSelectedEventDetail(currentEvent)}
                      className="absolute top-4 right-4 w-10 h-10 bg-background/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-background transition-colors"
                    >
                      <Info className="w-5 h-5" />
                    </button>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <h2 className="text-2xl font-bold text-white mb-2">{currentEvent.title}</h2>
                      <div className="flex gap-2 flex-wrap">
                        {currentEvent.tags.map(tag => (
                          <span key={tag} className="px-2 py-1 bg-white/20 backdrop-blur-sm text-white text-xs rounded-full">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Event Info */}
                  <div className="p-6 space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 text-sm">
                        <Clock className="w-4 h-4 text-muted-foreground" />
                        <span>{currentEvent.date} at {currentEvent.time}</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <MapPin className="w-4 h-4 text-muted-foreground" />
                        <span>{currentEvent.location} • {currentEvent.distance}</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <DollarSign className="w-4 h-4 text-muted-foreground" />
                        <span>{currentEvent.price === "Free" ? "Free" : `$${currentEvent.price}`}</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <Users className="w-4 h-4 text-muted-foreground" />
                        <span>{currentEvent.attendeeCount} attending</span>
                      </div>
                    </div>

                    {/* Swipe Buttons */}
                    <div className="flex gap-4 pt-4">
                      <Button
                        variant="outline"
                        size="lg"
                        className="flex-1 h-14 rounded-full border-2 hover:border-red-500 hover:bg-red-500/10 transition-all"
                        onClick={() => handleSwipe("left")}
                      >
                        <X className="w-6 h-6 text-red-500" />
                      </Button>
                      <Button
                        variant="outline"
                        size="lg"
                        className="flex-1 h-14 rounded-full border-2 hover:border-green-500 hover:bg-green-500/10 transition-all"
                        onClick={() => handleSwipe("right")}
                      >
                        <Heart className="w-6 h-6 text-green-500" />
                      </Button>
                    </div>
                  </div>
                </Card>
              ) : (
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto">
                    <Heart className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">That's all for now!</h3>
                    <p className="text-muted-foreground">Check back later for more events</p>
                  </div>
                  <Button onClick={() => setCurrentCardIndex(0)}>
                    Start Over
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Events List Tab */}
      {activeTab === "events" && (
        <div className="px-4 py-6">
          <div className="max-w-lg mx-auto space-y-6">
            {/* Liked Events Section */}
            {likedEvents.length > 0 && (
              <div>
                <h2 className="text-lg font-semibold mb-3 flex items-center gap-2">
                  <Heart className="w-5 h-5 text-primary fill-primary" />
                  Events You're Interested In
                </h2>
                <div className="space-y-4">
                  {likedEvents.map((event, i) => (
                    <EventCard
                      key={`liked-${i}`}
                      {...event}
                      onClick={() => navigate("/event/1")}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Original Events Section */}
            {likedEvents.length > 0 && events.length > 0 && (
              <div className="border-t border-border pt-6">
                <h2 className="text-lg font-semibold mb-3">Recommended Events</h2>
              </div>
            )}
            
            <div className="space-y-4">
              {events.map((event, i) => (
                <EventCard
                  key={i}
                  {...event}
                  onClick={() => navigate("/event/1")}
                />
              ))}
            </div>

            {/* AI Suggested Events */}
            <div className="border-t border-border pt-6">
              <h2 className="text-lg font-semibold mb-3 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary" />
                SeedLink AI suggests...
              </h2>
              <div className="space-y-4">
                <EventCard
                  title="Creative Writing Workshop"
                  date="Mon, Nov 25"
                  time="6:30 PM"
                  location="The Writers Room"
                  distance="1.1 mi"
                  price="Free"
                  attendeeCount={9}
                  attendeeAvatars={["W", "E", "L"]}
                  tags={["Creative", "Workshop"]}
                  image="https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&auto=format&fit=crop"
                  onClick={() => navigate("/event/1")}
                />
                <EventCard
                  title="Pottery for Beginners"
                  date="Tue, Nov 26"
                  time="7:00 PM"
                  location="Clay Studio SF"
                  distance="0.9 mi"
                  price="25"
                  attendeeCount={6}
                  attendeeAvatars={["C", "L", "A"]}
                  tags={["Art", "Hands-on"]}
                  image="https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=800&auto=format&fit=crop"
                  onClick={() => navigate("/event/1")}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Groups and People Tabs */}
      {activeTab === "communities" && (
        <div className="px-4 py-6">
          <div className="max-w-lg mx-auto space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <h2 className="font-bold text-lg">Your Communities</h2>
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <button className="text-muted-foreground hover:text-foreground transition-colors">
                        <Info className="w-5 h-5" />
                      </button>
                    </TooltipTrigger>
                    <TooltipContent className="max-w-xs">
                      <p className="text-sm">These communities have been selected for you based on your interests from onboarding. You can join new communities or leave these ones anytime.</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
              <button onClick={() => navigate("/communities")} className="text-sm text-primary hover:underline font-medium">
                Manage
              </button>
            </div>

            {communities.map(pack => (
              <div key={pack.id} className="bg-card rounded-2xl overflow-hidden shadow-[var(--shadow-colorful)] hover:scale-[1.02] transition-transform">
                {/* Hero Image */}
                <div className="relative h-48 overflow-hidden">
                  <img src={pack.image} alt={pack.title} className="w-full h-full object-cover" />
                </div>
                
                {/* Pack Info */}
                <div className="p-5 border-b border-border rounded-none">
                  <h3 className="text-xl font-bold mb-1">{pack.title}</h3>
                  <p className="text-sm text-muted-foreground">{pack.description}</p>
                </div>

                {/* Events List */}
                <div className="space-y-2.5">
                  {pack.events.map((event, i) => {
                    const eventId = event.title === "Designer Coffee Chat" ? "designer-coffee" : event.title === "Indie Night" ? "indie-night" : "1";
                    return (
                      <div key={i} onClick={() => navigate(`/event/${eventId}`)} className="relative h-28 w-full overflow-hidden cursor-pointer hover:scale-[1.02] transition-transform group">
                        {/* Background Image */}
                        <img src={event.image} alt={event.title} className="absolute inset-0 w-full h-full object-cover" />
                        
                        {/* Dark Overlay for readability */}
                        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/60" />
                        
                        {/* Content */}
                        <div className="relative h-full flex flex-col justify-between p-4 rounded-none shadow-none">
                          {/* Event Title */}
                          <h4 className="font-bold text-lg text-white drop-shadow-lg">{event.title}</h4>
                          
                          {/* Bottom Row */}
                          <div className="flex items-end justify-between">
                            {/* Date/Time Pill - Bottom Left */}
                            <div className="backdrop-blur-sm rounded-full px-3 py-1.5 bg-slate-900 opacity-70">
                              <p className="text-xs text-foreground font-light">
                                {event.date} · {event.time}
                              </p>
                            </div>
                            
                            {/* Attendee Avatars - Bottom Right */}
                            <div className="flex items-center gap-2">
                              <div className="flex -space-x-2">
                                {event.attendeeAvatars.map((avatar, j) => (
                                  <div key={j} className="w-7 h-7 rounded-full bg-gradient-to-br from-purple to-magenta flex items-center justify-center text-white text-xs font-medium shadow-lg border border-slate-950 bg-[#310233]">
                                    {avatar}
                                  </div>
                                ))}
                              </div>
                              <span className="text-xs font-medium text-white drop-shadow-lg">
                                +{event.attendeeCount - event.attendeeAvatars.length}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  <button className="w-full py-2 text-primary font-medium text-sm flex items-center justify-center gap-1 hover:underline">
                    Explore all events
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "people" && (
        <div className="px-4 py-6">
          <div className="max-w-lg mx-auto text-center py-12">
            <p className="text-muted-foreground">Coming soon...</p>
          </div>
        </div>
      )}

      {/* Event Detail Dialog */}
      <Dialog open={!!selectedEventDetail} onOpenChange={() => setSelectedEventDetail(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{selectedEventDetail?.title}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <img
              src={selectedEventDetail?.image}
              alt={selectedEventDetail?.title}
              className="w-full h-48 object-cover rounded-lg"
            />
            <p className="text-sm text-muted-foreground">{selectedEventDetail?.description}</p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-muted-foreground" />
                <span>{selectedEventDetail?.date} at {selectedEventDetail?.time}</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-muted-foreground" />
                <span>{selectedEventDetail?.location}</span>
              </div>
              <div className="flex items-center gap-3">
                <DollarSign className="w-4 h-4 text-muted-foreground" />
                <span>{selectedEventDetail?.price === "Free" ? "Free" : `$${selectedEventDetail?.price}`}</span>
              </div>
              <div className="flex items-center gap-3">
                <Users className="w-4 h-4 text-muted-foreground" />
                <span>{selectedEventDetail?.attendeeCount} attending</span>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <BottomNav />
    </div>
  );
}
