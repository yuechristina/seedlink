import { BottomNav } from "@/components/BottomNav";
import { ChevronLeft, ChevronRight, Plus, Users } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useState } from "react";

type ViewMode = "day" | "week" | "month";

export default function Schedule() {
  const [viewMode, setViewMode] = useState<ViewMode>("week");
  const [selectedFriend, setSelectedFriend] = useState<string | null>(null);
  const [friendsDialogOpen, setFriendsDialogOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const currentDate = new Date();
  const currentDay = currentDate.getDate();
  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();
  
  // Get week dates first (needed for placeholder events)
  const getWeekDates = () => {
    const start = new Date(currentDate);
    start.setDate(start.getDate() - start.getDay());
    return Array.from({ length: 7 }, (_, i) => {
      const date = new Date(start);
      date.setDate(start.getDate() + i);
      return date;
    });
  };

  const weekDates = getWeekDates();
  
  // Generate actual calendar days for the current month
  const getDaysInMonth = () => {
    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const days = [];
    
    // Add empty cells for days before month starts
    for (let i = 0; i < firstDay; i++) {
      days.push(null);
    }
    
    // Add actual days
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }
    
    return days;
  };

  const monthDays = getDaysInMonth();
  
  // Placeholder events - spread throughout the current week
  const placeholderEvents = [
    // Sunday
    { day: weekDates[0].getDate(), date: new Date(weekDates[0].getFullYear(), weekDates[0].getMonth(), weekDates[0].getDate(), 10, 0), title: "Brunch with Friends", duration: 2, owner: "me" },
    { day: weekDates[0].getDate(), date: new Date(weekDates[0].getFullYear(), weekDates[0].getMonth(), weekDates[0].getDate(), 15, 0), title: "Park Hangout", duration: 1.5, owner: "me" },
    // Monday
    { day: weekDates[1].getDate(), date: new Date(weekDates[1].getFullYear(), weekDates[1].getMonth(), weekDates[1].getDate(), 9, 0), title: "Morning Standup", duration: 0.5, owner: "me" },
    { day: weekDates[1].getDate(), date: new Date(weekDates[1].getFullYear(), weekDates[1].getMonth(), weekDates[1].getDate(), 14, 0), title: "Designer Coffee Chat", duration: 2, owner: "me" },
    { day: weekDates[1].getDate(), date: new Date(weekDates[1].getFullYear(), weekDates[1].getMonth(), weekDates[1].getDate(), 18, 0), title: "Gym Session", duration: 1, owner: "me" },
    // Tuesday
    { day: weekDates[2].getDate(), date: new Date(weekDates[2].getFullYear(), weekDates[2].getMonth(), weekDates[2].getDate(), 10, 30), title: "Client Meeting", duration: 1, owner: "me" },
    { day: weekDates[2].getDate(), date: new Date(weekDates[2].getFullYear(), weekDates[2].getMonth(), weekDates[2].getDate(), 16, 0), title: "Team Sync", duration: 1.5, owner: "me" },
    // Wednesday
    { day: weekDates[3].getDate(), date: new Date(weekDates[3].getFullYear(), weekDates[3].getMonth(), weekDates[3].getDate(), 8, 0), title: "Morning Yoga", duration: 1, owner: "me" },
    { day: weekDates[3].getDate(), date: new Date(weekDates[3].getFullYear(), weekDates[3].getMonth(), weekDates[3].getDate(), 13, 0), title: "Lunch Meeting", duration: 1.5, owner: "me" },
    { day: weekDates[3].getDate(), date: new Date(weekDates[3].getFullYear(), weekDates[3].getMonth(), weekDates[3].getDate(), 19, 0), title: "Indie Night @ The Chapel", duration: 3, owner: "me" },
    // Thursday
    { day: weekDates[4].getDate(), date: new Date(weekDates[4].getFullYear(), weekDates[4].getMonth(), weekDates[4].getDate(), 11, 0), title: "Workshop: Design Thinking", duration: 2, owner: "me" },
    { day: weekDates[4].getDate(), date: new Date(weekDates[4].getFullYear(), weekDates[4].getMonth(), weekDates[4].getDate(), 17, 30), title: "Happy Hour Meetup", duration: 2, owner: "me" },
    // Friday
    { day: weekDates[5].getDate(), date: new Date(weekDates[5].getFullYear(), weekDates[5].getMonth(), weekDates[5].getDate(), 9, 30), title: "Sprint Planning", duration: 1.5, owner: "me" },
    { day: weekDates[5].getDate(), date: new Date(weekDates[5].getFullYear(), weekDates[5].getMonth(), weekDates[5].getDate(), 15, 0), title: "Code Review Session", duration: 1, owner: "me" },
    { day: weekDates[5].getDate(), date: new Date(weekDates[5].getFullYear(), weekDates[5].getMonth(), weekDates[5].getDate(), 20, 0), title: "Friday Night Out", duration: 3, owner: "me" },
    // Saturday
    { day: weekDates[6].getDate(), date: new Date(weekDates[6].getFullYear(), weekDates[6].getMonth(), weekDates[6].getDate(), 11, 0), title: "Farmers Market", duration: 2, owner: "me" },
    { day: weekDates[6].getDate(), date: new Date(weekDates[6].getFullYear(), weekDates[6].getMonth(), weekDates[6].getDate(), 18, 0), title: "Dinner Party", duration: 3, owner: "me" },
  ];

  // Bob's schedule (friend's events)
  const bobEvents = [
    // Monday
    { day: weekDates[1].getDate(), date: new Date(weekDates[1].getFullYear(), weekDates[1].getMonth(), weekDates[1].getDate(), 13, 0), title: "Bob: Lunch Break", duration: 1, owner: "Bob" },
    { day: weekDates[1].getDate(), date: new Date(weekDates[1].getFullYear(), weekDates[1].getMonth(), weekDates[1].getDate(), 17, 0), title: "Bob: Basketball", duration: 2, owner: "Bob" },
    // Tuesday
    { day: weekDates[2].getDate(), date: new Date(weekDates[2].getFullYear(), weekDates[2].getMonth(), weekDates[2].getDate(), 10, 0), title: "Bob: Team Meeting", duration: 1.5, owner: "Bob" },
    { day: weekDates[2].getDate(), date: new Date(weekDates[2].getFullYear(), weekDates[2].getMonth(), weekDates[2].getDate(), 15, 0), title: "Bob: Project Work", duration: 2, owner: "Bob" },
    // Wednesday
    { day: weekDates[3].getDate(), date: new Date(weekDates[3].getFullYear(), weekDates[3].getMonth(), weekDates[3].getDate(), 9, 0), title: "Bob: Dentist", duration: 1, owner: "Bob" },
    { day: weekDates[3].getDate(), date: new Date(weekDates[3].getFullYear(), weekDates[3].getMonth(), weekDates[3].getDate(), 18, 0), title: "Bob: Guitar Lesson", duration: 1.5, owner: "Bob" },
    // Thursday
    { day: weekDates[4].getDate(), date: new Date(weekDates[4].getFullYear(), weekDates[4].getMonth(), weekDates[4].getDate(), 11, 0), title: "Bob: Coffee with Sarah", duration: 1, owner: "Bob" },
    { day: weekDates[4].getDate(), date: new Date(weekDates[4].getFullYear(), weekDates[4].getMonth(), weekDates[4].getDate(), 16, 30), title: "Bob: Study Session", duration: 2.5, owner: "Bob" },
    // Friday
    { day: weekDates[5].getDate(), date: new Date(weekDates[5].getFullYear(), weekDates[5].getMonth(), weekDates[5].getDate(), 14, 0), title: "Bob: Doctor Appointment", duration: 1.5, owner: "Bob" },
    { day: weekDates[5].getDate(), date: new Date(weekDates[5].getFullYear(), weekDates[5].getMonth(), weekDates[5].getDate(), 19, 30), title: "Bob: Movie Night", duration: 3, owner: "Bob" },
  ];

  // Combine events if friend is selected
  const allEvents = selectedFriend === "Bob" ? [...placeholderEvents, ...bobEvents] : placeholderEvents;

  // Dummy friends list
  const friends = [
    { id: "1", name: "Bob", mutual: 12 },
    { id: "2", name: "Sarah", mutual: 8 },
    { id: "3", name: "Mike", mutual: 5 },
  ];

  const filteredFriends = friends.filter(friend => 
    friend.name.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  // Check if a day has events
  const hasEvents = (day: number | null) => {
    if (!day) return false;
    return allEvents.some(e => e.day === day);
  };
  
  // Generate hours for day/week view
  const hours = Array.from({ length: 24 }, (_, i) => {
    const hour = i % 12 || 12;
    const period = i < 12 ? "AM" : "PM";
    return `${hour} ${period}`;
  });
  
  // Get events for a specific hour and day (for week/day view)
  const getEventsForSlot = (hour: number, date: Date) => {
    return allEvents.filter(e => {
      const eventHour = e.date.getHours();
      const sameDay = e.date.getDate() === date.getDate() && 
                      e.date.getMonth() === date.getMonth();
      return sameDay && eventHour === hour;
    });
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="px-4 pt-12">
        <div className="max-w-lg mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-bold">My Schedule</h1>
            <div className="flex items-center gap-2">
              {viewMode !== "month" && (
                <>
                  <Dialog open={friendsDialogOpen} onOpenChange={setFriendsDialogOpen}>
                    <DialogTrigger asChild>
                      <button className="flex items-center gap-2 px-4 py-2 bg-secondary text-foreground rounded-lg hover:bg-secondary/80 transition-colors">
                        <Users className="w-5 h-5" />
                        <span className="font-medium">Friends</span>
                      </button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>View Friend's Schedule</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4 pt-4">
                        <Input
                          placeholder="Search friends..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        <div className="space-y-2 max-h-64 overflow-y-auto">
                          {filteredFriends.map(friend => (
                            <button
                              key={friend.id}
                              onClick={() => {
                                setSelectedFriend(friend.name);
                                setFriendsDialogOpen(false);
                                setSearchQuery("");
                              }}
                              className={`w-full flex items-center justify-between p-3 rounded-lg hover:bg-secondary/80 transition-colors ${
                                selectedFriend === friend.name ? "bg-secondary" : ""
                              }`}
                            >
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                                  <Users className="w-5 h-5 text-primary" />
                                </div>
                                <div className="text-left">
                                  <div className="font-medium">{friend.name}</div>
                                  <div className="text-sm text-muted-foreground">{friend.mutual} mutual friends</div>
                                </div>
                              </div>
                              {selectedFriend === friend.name && (
                                <span className="text-xs text-primary font-medium">Viewing</span>
                              )}
                            </button>
                          ))}
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                  <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
                    <Plus className="w-5 h-5" />
                    <span className="font-medium">New Event</span>
                  </button>
                </>
              )}
            </div>
          </div>
          
          {selectedFriend && (
            <div className="mb-4 p-3 bg-secondary/50 rounded-lg flex items-center justify-between">
              <span className="text-sm">Viewing <span className="font-semibold">{selectedFriend}'s</span> schedule</span>
              <button
                onClick={() => setSelectedFriend(null)}
                className="text-sm text-primary hover:underline"
              >
                Clear
              </button>
            </div>
          )}
          
          {/* View Mode Selector */}
          <div className="flex gap-2 mb-4">
            <button
              onClick={() => setViewMode("day")}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                viewMode === "day"
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-foreground hover:bg-secondary/80"
              }`}
            >
              Day
            </button>
            <button
              onClick={() => setViewMode("week")}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                viewMode === "week"
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-foreground hover:bg-secondary/80"
              }`}
            >
              Week
            </button>
            <button
              onClick={() => setViewMode("month")}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                viewMode === "month"
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-foreground hover:bg-secondary/80"
              }`}
            >
              Month
            </button>
          </div>

          <Card className="p-4 mb-4">
            {/* Navigation Header */}
            <div className="flex items-center justify-between mb-4">
              <button className="p-2 hover:bg-secondary rounded-lg transition-colors">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <h2 className="text-lg font-semibold">
                {viewMode === "day" && currentDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
                {viewMode === "week" && `Week of ${weekDates[0].toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`}
                {viewMode === "month" && currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
              </h2>
              <button className="p-2 hover:bg-secondary rounded-lg transition-colors">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Month View */}
            {viewMode === "month" && (
              <>
                <div className="grid grid-cols-7 gap-2 mb-2">
                  {daysOfWeek.map(day => (
                    <div key={day} className="text-center text-sm text-muted-foreground font-medium">
                      {day}
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-7 gap-2">
                  {monthDays.map((day, idx) => (
                    <div
                      key={idx}
                      className={`aspect-square flex flex-col items-center justify-center rounded-lg text-sm relative ${
                        day === null 
                          ? "" 
                          : day === currentDay
                          ? "bg-primary text-primary-foreground font-semibold"
                          : "hover:bg-secondary/50 cursor-pointer"
                      }`}
                    >
                      {day}
                      {day && hasEvents(day) && (
                        <div className="absolute bottom-1 w-1 h-1 bg-primary rounded-full" />
                      )}
                    </div>
                  ))}
                </div>
              </>
            )}

            {/* Week View */}
            {viewMode === "week" && (
              <div className="overflow-x-auto">
                <div className="min-w-full">
                  {/* Week header with dates */}
                  <div className="grid grid-cols-8 gap-1 mb-2 sticky top-0 bg-card z-10">
                    <div className="text-xs text-muted-foreground"></div>
                    {weekDates.map((date, i) => (
                      <div key={i} className="text-center">
                        <div className="text-xs text-muted-foreground">{daysOfWeek[i]}</div>
                        <div className={`text-sm font-medium ${
                          date.getDate() === currentDay && date.getMonth() === currentMonth ? "text-primary" : ""
                        }`}>
                          {date.getDate()}
                        </div>
                      </div>
                    ))}
                  </div>
                  {/* Time slots */}
                  <div className="space-y-1">
                    {hours.map((hour, i) => (
                      <div key={i} className="grid grid-cols-8 gap-1">
                        <div className="text-xs text-muted-foreground pr-2 text-right">
                          {hour}
                        </div>
                        {weekDates.map((date, dayIndex) => {
                          const events = getEventsForSlot(i, date);
                          return (
                            <div
                              key={dayIndex}
                              className="h-12 border border-border/50 rounded hover:bg-secondary/30 cursor-pointer transition-colors relative"
                            >
                              {events.map((event, eventIdx) => (
                                <div
                                  key={eventIdx}
                                  className={`absolute inset-0 rounded p-1 text-xs overflow-hidden ${
                                    event.owner === "me" 
                                      ? "bg-primary/80 text-primary-foreground" 
                                      : "bg-accent/60 text-accent-foreground border-2 border-accent"
                                  }`}
                                  style={{ height: `${event.duration * 3}rem` }}
                                >
                                  <div className="font-medium truncate">{event.title}</div>
                                </div>
                              ))}
                            </div>
                          );
                        })}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Day View */}
            {viewMode === "day" && (
              <div className="space-y-1">
                {hours.map((hour, i) => {
                  const events = getEventsForSlot(i, currentDate);
                  return (
                    <div key={i} className="flex gap-2 items-start">
                      <div className="text-xs text-muted-foreground w-16 text-right pt-1">
                        {hour}
                      </div>
                      <div className="flex-1 h-16 border border-border/50 rounded hover:bg-secondary/30 cursor-pointer transition-colors relative">
                        {events.map((event, eventIdx) => (
                          <div
                            key={eventIdx}
                            className={`absolute inset-0 rounded p-2 overflow-hidden ${
                              event.owner === "me" 
                                ? "bg-primary/80 text-primary-foreground" 
                                : "bg-accent/60 text-accent-foreground border-2 border-accent"
                            }`}
                            style={{ height: `${event.duration * 4}rem` }}
                          >
                            <div className="font-medium">{event.title}</div>
                            <div className="text-xs opacity-90 mt-1">
                              {event.date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </Card>

          {/* Events List Placeholder */}
          {viewMode === "month" && (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No events scheduled for this month</p>
            </div>
          )}
        </div>
      </div>
      <BottomNav />
    </div>
  );
}
