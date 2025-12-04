import { useNavigate } from "react-router-dom";
import { ArrowLeft, Users, MapPin, Calendar, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import creativesImage from "@/assets/creatives-pack.png";
import missionImage from "@/assets/mission-pack.png";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

export default function Communities() {
  const navigate = useNavigate();

  const communities = [
    {
      id: "creatives",
      title: "Creatives",
      description: "Design, Coffee, Art",
      image: creativesImage,
      memberCount: 156,
      eventCount: 8,
      upcomingEvent: "Designer Coffee Chat",
      location: "SoMa",
    },
    {
      id: "mission-neighborhood",
      title: "Mission Neighborhood",
      description: "Food, Music, Community",
      image: missionImage,
      memberCount: 203,
      eventCount: 12,
      upcomingEvent: "Indie Night",
      location: "Mission District",
    },
  ];

  const handleLeaveCommunity = (communityName: string) => {
    // Handle leave community logic here
    console.log(`Leaving community: ${communityName}`);
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="bg-gradient-to-br from-purple/20 via-background to-magenta/10 px-4 pt-12 pb-6">
        <div className="max-w-lg mx-auto">
          <button
            onClick={() => navigate("/home")}
            className="mb-6 flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back
          </button>

          <h1 className="text-3xl font-bold mb-2">Your Communities</h1>
          <p className="text-muted-foreground">
            Manage your personalized communities
          </p>
        </div>
      </div>

      {/* Info Section */}
      <div className="px-4 py-6">
        <div className="max-w-lg mx-auto">
          <div className="bg-secondary/50 rounded-2xl p-5 mb-6 flex gap-3">
            <Info className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
            <div className="space-y-2 text-sm">
              <p className="font-medium">How communities work</p>
              <p className="text-muted-foreground">
                These communities were selected based on your interests from onboarding. Each community includes curated events and connects you with like-minded people in specific neighborhoods or interest areas.
              </p>
              <p className="text-muted-foreground">
                You can leave these communities anytime or join new ones from the Discover page.
              </p>
            </div>
          </div>

          {/* Communities List */}
          <div className="space-y-4">
            {communities.map((community) => (
              <div
                key={community.id}
                className="bg-card rounded-2xl overflow-hidden shadow-[var(--shadow-colorful)]"
              >
                {/* Hero Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={community.image}
                    alt={community.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Community Info */}
                <div className="p-5 space-y-4">
                  <div>
                    <h3 className="text-xl font-bold mb-1">{community.title}</h3>
                    <p className="text-sm text-muted-foreground mb-3">
                      {community.description}
                    </p>

                    <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1.5">
                        <Users className="w-4 h-4" />
                        {community.memberCount} members
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4" />
                        {community.eventCount} events
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-4 h-4" />
                        {community.location}
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-border">
                    <p className="text-sm text-muted-foreground mb-2">
                      Next event: <span className="text-foreground font-medium">{community.upcomingEvent}</span>
                    </p>
                    
                    <div className="flex gap-2">
                      <Button
                        onClick={() => navigate("/home")}
                        className="flex-1"
                        variant="default"
                      >
                        View Events
                      </Button>
                      
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button variant="outline" className="flex-1">
                            Leave Community
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Leave {community.title}?</AlertDialogTitle>
                            <AlertDialogDescription>
                              You'll no longer see events from this community on your home feed. You can always rejoin later from the Discover page.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction
                              onClick={() => handleLeaveCommunity(community.title)}
                              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                            >
                              Leave Community
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Join More CTA */}
          <div className="mt-6 bg-primary rounded-2xl p-6 text-white shadow-[var(--shadow-colorful)]">
            <h3 className="text-xl font-bold mb-2">Discover More Communities</h3>
            <p className="text-sm opacity-90 mb-4">
              Explore other communities based on your interests and location
            </p>
            <Button
              onClick={() => navigate("/discover")}
              className="w-full bg-white text-purple hover:bg-white/90"
            >
              Browse Communities
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
