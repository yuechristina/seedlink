import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, MessageCircle, Sparkles, Shield } from "lucide-react";

export default function BuddyMode() {
  const navigate = useNavigate();
  const [currentMatch, setCurrentMatch] = useState(0);

  const matches = [
    {
      initial: "A",
      name: "Alex",
      bio: "UX Designer, new to SF, loves bouldering",
      interests: ["Design", "Coffee", "Bouldering"],
      matchReason: "Both interested in design and coffee culture",
    },
    {
      initial: "M",
      name: "Maya",
      bio: "PM, indie music fan, exploring the city",
      interests: ["Music", "Food", "Hiking"],
      matchReason: "You both enjoy indie music scenes",
    },
  ];

  const match = matches[currentMatch];

  const handleSwap = () => {
    if (currentMatch < matches.length - 1) {
      setCurrentMatch(currentMatch + 1);
    } else {
      setCurrentMatch(0);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-peach via-background to-sky/20 pb-20">
      <div className="max-w-lg mx-auto px-4 pt-12">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 rounded-full bg-card shadow-sm flex items-center justify-center"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl font-bold">Buddy Mode</h1>
            <p className="text-sm text-muted-foreground">For Designer Coffee Chat</p>
          </div>
        </div>

        {/* Safety Notice */}
        <div className="bg-secondary/50 rounded-xl p-4 mb-6 flex items-start gap-3">
          <Shield className="w-5 h-5 text-primary mt-0.5" />
          <div className="flex-1 text-sm">
            <p className="font-medium mb-1">Meet safely</p>
            <p className="text-muted-foreground text-xs">
              Always meet in public places and share your plans with a friend
            </p>
          </div>
        </div>

        {/* Match Card */}
        <div className="bg-card rounded-2xl overflow-hidden shadow-[var(--shadow-elevated)] mb-6 animate-fade-in">
          <div className="h-48 bg-gradient-to-br from-coral via-sunshine to-sky flex items-center justify-center">
            <div className="w-32 h-32 rounded-full bg-white/20 backdrop-blur-sm border-4 border-white flex items-center justify-center text-white text-5xl font-bold">
              {match.initial}
            </div>
          </div>

          <div className="p-6 space-y-4">
            <div>
              <h2 className="text-2xl font-bold mb-1">{match.name}</h2>
              <p className="text-muted-foreground">{match.bio}</p>
            </div>

            <div className="flex flex-wrap gap-2">
              {match.interests.map((interest, i) => (
                <Badge key={i} variant="secondary" className="rounded-full">
                  {interest}
                </Badge>
              ))}
            </div>

            <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl p-4 flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-primary mt-0.5" />
              <div className="flex-1 text-sm">
                <p className="font-medium mb-1">Great match!</p>
                <p className="text-muted-foreground">{match.matchReason}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-3">
          <Button
            onClick={() => navigate("/messages")}
            className="w-full h-12 rounded-xl text-base font-semibold"
          >
            <MessageCircle className="w-5 h-5 mr-2" />
            Start Chat
          </Button>

          <div className="flex gap-3">
            <Button
              onClick={handleSwap}
              variant="outline"
              className="flex-1 h-12 rounded-xl"
            >
              See Another Match
            </Button>
            <Button
              onClick={() => navigate("/event/1")}
              variant="outline"
              className="flex-1 h-12 rounded-xl"
            >
              Skip for Now
            </Button>
          </div>
        </div>

        {/* How it works */}
        <div className="mt-8 space-y-3">
          <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">
            How Buddy Mode Works
          </h3>
          <div className="space-y-2 text-sm text-muted-foreground">
            <p>• We match you based on shared interests and event preferences</p>
            <p>• Start a chat to coordinate meetup details</p>
            <p>• Both of you will receive pre-event reminders</p>
            <p>• Always meet at the event venue first</p>
          </div>
        </div>
      </div>
    </div>
  );
}
