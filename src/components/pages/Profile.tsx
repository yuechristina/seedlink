import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { BottomNav } from "@/components/BottomNav";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Settings, Edit, Calendar, Heart, Users } from "lucide-react";
import { supabase } from "@/components/integrations_supabase/client";
import { getExistingProfileId } from "@/lib/profile-id";

type ProfileRow = {
  id: string;
  full_name: string | null;
  email: string | null;
  location: string | null;
  interests: string[] | null;
};

export default function Profile() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState<ProfileRow | null>(null);
  const [loading, setLoading] = useState(true);

  const stats = [
    { label: "Events Attended", value: "12", icon: Calendar },
    { label: "Connections", value: "38", icon: Users },
    { label: "Saved Events", value: "5", icon: Heart },
  ];

  useEffect(() => {
    const loadProfile = async () => {
      const profileId = getExistingProfileId();
      if (!profileId) {
        setLoading(false);
        return;
      }

      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", profileId)
        .maybeSingle();

      if (error) {
        console.error("Error loading profile:", error);
      } else if (data) {
        setProfile(data as ProfileRow);
      }

      setLoading(false);
    };

    loadProfile();
  }, []);

  const fullName = profile?.full_name || "Your Name";
  const location = profile?.location || "Your City";
  const interests = profile?.interests || [
    "Design",
    "Coffee",
    "Indie Music",
    "Bouldering",
    "Urban Sketching",
  ];

  const avatarInitial =
    fullName.trim().charAt(0).toUpperCase() || "A";

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header gradient */}
      <div className="bg-gradient-to-br from-coral via-sunshine to-peach h-40 relative">
        <div className="absolute top-4 right-4">
          <button className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white">
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="px-4 -mt-16 relative z-10">
        <div className="max-w-lg mx-auto">
          {/* Profile Card */}
          <div className="bg-card rounded-2xl p-6 shadow-[var(--shadow-elevated)] space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-purple to-magenta flex items-center justify-center text-white text-3xl font-bold border-4 border-card shadow-lg">
                {avatarInitial}
              </div>
              <div className="flex-1 pt-2">
                <h1 className="text-2xl font-bold mb-1">
                  {loading ? "Loading..." : fullName}
                </h1>
                <p className="text-muted-foreground mb-2">
                  {loading ? "" : location}
                </p>
                <Badge variant="secondary" className="rounded-full">
                  New to the city
                </Badge>
              </div>
              <Button
                variant="outline"
                size="icon"
                className="rounded-full"
                onClick={() => navigate("/onboarding")}
              >
                <Edit className="w-4 h-4" />
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-muted/50 rounded-xl p-3 flex flex-col items-center gap-1"
                >
                  <stat.icon className="w-4 h-4 text-primary mb-1" />
                  <span className="font-semibold">{stat.value}</span>
                  <span className="text-xs text-muted-foreground text-center">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Interests */}
            <div>
              <h2 className="font-semibold mb-2">Interests</h2>
              <div className="flex flex-wrap gap-2">
                {interests.map((interest) => (
                  <Badge
                    key={interest}
                    variant="outline"
                    className="rounded-full"
                  >
                    {interest}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-2">
              <button
                className="w-full p-4 bg-primary text-primary-foreground rounded-xl font-medium hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                onClick={() => navigate("/onboarding")}
              >
                <Edit className="w-4 h-4" />
                Edit Profile
              </button>
              <button className="w-full p-4 bg-card rounded-xl text-sm text-muted-foreground hover:bg-secondary/50 transition-colors flex items-center justify-between">
                <span className="font-medium">Settings &amp; Privacy</span>
                <Settings className="w-5 h-5 text-muted-foreground" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
