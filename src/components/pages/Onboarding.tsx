import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Sparkles } from "lucide-react";
import creativesImage from "@/assets/creatives-pack.png";
import missionImage from "@/assets/mission-pack.png";
import { supabase } from "@/components/integrations_supabase/client";
import { getOrCreateProfileId } from "@/lib/profile-id";

const interestOptions = [
  "Design",
  "Indie Music",
  "Bouldering",
  "Board Games",
  "Coffee Tastings",
  "Urban Sketching",
  "Running",
  "Yoga",
  "Cooking",
  "Photography",
  "Hiking",
  "Dancing",
  "Reading",
  "Gaming",
  "Cycling",
];

export default function Onboarding() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [location, setLocation] = useState("");
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const toggleInterest = (interest: string) => {
    setSelectedInterests((prev) =>
      prev.includes(interest)
        ? prev.filter((i) => i !== interest)
        : [...prev, interest]
    );
  };

  const handleContinue = async () => {
    if (step === 1) {
      setStep(2);
    } else if (step === 2) {
      setStep(3);
    } else {
      // Final step: save profile to Supabase
      if (isSubmitting) return;
      setIsSubmitting(true);

      const profileId = getOrCreateProfileId();

      const { error } = await supabase.from("profiles").upsert({
        id: profileId,
        full_name: name.trim(),
        email: email.trim(),
        location: location.trim(),
        interests: selectedInterests,
      });

      if (error) {
        console.error("Error saving profile:", error);
        // (Optional) surface this in the UI instead of just logging
        setIsSubmitting(false);
        return;
      }

      navigate("/home");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-peach via-background to-sky/30 pb-20 px-4">
      <div className="max-w-lg mx-auto pt-12">
        {/* Progress indicator */}
        <div className="flex gap-2 mb-8">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className={`h-1 flex-1 rounded-full transition-all ${
                i <= step ? "bg-primary" : "bg-border"
              }`}
            />
          ))}
        </div>

        {step === 1 && (
          <div className="space-y-6 animate-fade-in">
            <div className="space-y-2">
              <h1 className="text-4xl font-bold">Welcome to SeedLink</h1>
              <p className="text-muted-foreground text-lg">
                Find your people, faster.
              </p>
            </div>

            <div className="bg-card/80 backdrop-blur-sm rounded-2xl p-6 space-y-4 shadow-[var(--shadow-soft)]">
              <div className="space-y-2">
                <label className="text-sm font-medium">What's your name?</label>
                <Input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Chen"
                  className="h-12 rounded-xl"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Email</label>
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@example.com"
                  className="h-12 rounded-xl"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">
                  Where are you moving to?
                </label>
                <Input
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="San Francisco, CA"
                  className="h-12 rounded-xl"
                />
              </div>
            </div>

            <div className="flex items-center gap-2 text-sm text-muted-foreground bg-secondary/50 rounded-xl p-4">
              <Sparkles className="w-4 h-4 text-primary" />
              <span>
                SeedLink is <strong>free to use</strong> for all new grads
              </span>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6 animate-fade-in">
            <div className="space-y-2">
              <h1 className="text-4xl font-bold">What are you into?</h1>
              <p className="text-muted-foreground text-lg">
                Pick a few interests so we can find the perfect events for you
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {interestOptions.map((interest) => (
                <Badge
                  key={interest}
                  variant={
                    selectedInterests.includes(interest) ? "default" : "outline"
                  }
                  className="px-4 py-2 text-sm cursor-pointer rounded-full"
                  onClick={() => toggleInterest(interest)}
                >
                  {interest}
                </Badge>
              ))}
            </div>

            <div className="bg-card/80 backdrop-blur-sm rounded-2xl p-6 space-y-3 shadow-[var(--shadow-soft)]">
              <label className="text-sm font-medium">
                Or tell us in your own words
              </label>
              <textarea
                placeholder="I love trying new coffee shops, going to indie concerts, and meeting creative people..."
                className="w-full h-24 px-4 py-3 rounded-xl border border-input bg-background resize-none"
              />
              <p className="text-xs text-muted-foreground flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                AI will help us understand your interests better
              </p>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6 animate-fade-in">
            <div className="space-y-2">
              <h1 className="text-4xl font-bold">You're all set! 🎉</h1>
              <p className="text-muted-foreground text-lg">
                We've selected communities just for you based on your interests
              </p>
            </div>

            <div className="space-y-3">
              <div className="bg-card rounded-2xl overflow-hidden shadow-[var(--shadow-colorful)]">
                <div className="relative h-32 overflow-hidden">
                  <img
                    src={creativesImage}
                    alt="Creatives"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-semibold text-lg mb-1">Creatives</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    3 curated events · Design, Coffee, Art
                  </p>
                  <div className="flex -space-x-2">
                    {["A", "B", "C"].map((l, i) => (
                      <div
                        key={i}
                        className="w-8 h-8 rounded-full border-2 border-card bg-gradient-to-br from-purple to-magenta flex items-center justify-center text-white text-xs font-medium"
                      >
                        {l}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-card rounded-2xl overflow-hidden shadow-[var(--shadow-colorful)]">
                <div className="relative h-32 overflow-hidden">
                  <img
                    src={missionImage}
                    alt="Mission Neighborhood"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-semibold text-lg mb-1">
                    Mission Neighborhood
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    4 curated events · Food, Music, Community
                  </p>
                  <div className="flex -space-x-2">
                    {["D", "E", "F", "G"].map((l, i) => (
                      <div
                        key={i}
                        className="w-8 h-8 rounded-full border-2 border-card bg-gradient-to-br from-purple to-magenta flex items-center justify-center text-white text-xs font-medium"
                      >
                        {l}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        <Button
          onClick={handleContinue}
          disabled={
            isSubmitting ||
            (step === 1 && (!name || !email || !location)) ||
            (step === 2 && selectedInterests.length === 0)
          }
          className="w-full h-12 rounded-xl text-base font-semibold mt-8"
          size="lg"
        >
          {step === 3 ? "Explore Events" : "Continue"}
        </Button>
      </div>
    </div>
  );
}
