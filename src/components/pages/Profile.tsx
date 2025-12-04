import { BottomNav } from "@/components/BottomNav";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Settings, Edit, Calendar, Heart, Users } from "lucide-react";

export default function Profile() {
  const stats = [
    { label: "Events Attended", value: "12", icon: Calendar },
    { label: "Connections", value: "38", icon: Users },
    { label: "Saved Events", value: "5", icon: Heart },
  ];

  const interests = ["Design", "Coffee", "Indie Music", "Bouldering", "Urban Sketching"];

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header with gradient */}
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
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-sky to-peach flex items-center justify-center text-white text-3xl font-bold border-4 border-card shadow-lg">
                A
              </div>
              <div className="flex-1 pt-2">
                <h1 className="text-2xl font-bold mb-1">Alex Chen</h1>
                <p className="text-muted-foreground mb-2">San Francisco, CA</p>
                <Badge variant="secondary" className="rounded-full">
                  New to the city
                </Badge>
              </div>
              <Button variant="outline" size="icon" className="rounded-full">
                <Edit className="w-4 h-4" />
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
              {stats.map(({ label, value, icon: Icon }) => (
                <div key={label} className="text-center">
                  <Icon className="w-5 h-5 text-primary mx-auto mb-1" />
                  <p className="text-2xl font-bold">{value}</p>
                  <p className="text-xs text-muted-foreground">{label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Interests */}
          <div className="mt-6 space-y-3">
            <h2 className="text-lg font-semibold">Interests</h2>
            <div className="flex flex-wrap gap-2">
              {interests.map(interest => (
                <Badge key={interest} variant="secondary" className="px-4 py-2 text-sm rounded-full">
                  {interest}
                </Badge>
              ))}
              <button className="px-4 py-2 border-2 border-dashed border-border rounded-full text-sm font-medium text-muted-foreground hover:border-primary hover:text-primary transition-colors">
                + Add more
              </button>
            </div>
          </div>

          {/* About */}
          <div className="mt-6 space-y-3">
            <h2 className="text-lg font-semibold">About</h2>
            <p className="text-muted-foreground leading-relaxed">
              UX designer who just moved to SF! Love exploring coffee shops, indie music venues, 
              and trying new outdoor activities. Always up for meeting creative people and discovering 
              hidden gems in the city.
            </p>
          </div>

          {/* Quick Actions */}
          <div className="mt-6 space-y-2">
            <button className="w-full p-4 bg-card rounded-xl text-left hover:bg-secondary/50 transition-colors flex items-center justify-between">
              <span className="font-medium">Edit Profile</span>
              <Edit className="w-5 h-5 text-muted-foreground" />
            </button>
            <button className="w-full p-4 bg-card rounded-xl text-left hover:bg-secondary/50 transition-colors flex items-center justify-between">
              <span className="font-medium">Settings & Privacy</span>
              <Settings className="w-5 h-5 text-muted-foreground" />
            </button>
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
