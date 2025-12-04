import { BottomNav } from "@/components/BottomNav";
import { Users, ArrowLeft, Send, Calendar, MapPin, Clock } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addEventToCalendar, parseEventDateTime } from "@/lib/calendar";

export default function Messages() {
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null);
  const [messageInput, setMessageInput] = useState("");
  const navigate = useNavigate();

  const conversations = [
    {
      id: "1",
      name: "Happy Hour Crew 🍻",
      isGroup: true,
      participants: 5,
      lastMessage: "Sarah: Can't wait for Friday!",
      timestamp: "2m ago",
      unread: 3,
      avatar: null,
    },
    {
      id: "2",
      name: "Bob",
      isGroup: false,
      lastMessage: "Hey! Want to grab coffee tomorrow?",
      timestamp: "1h ago",
      unread: 1,
      avatar: null,
    },
    {
      id: "3",
      name: "Emma",
      isGroup: false,
      lastMessage: "Thanks for coming to the event!",
      timestamp: "Yesterday",
      unread: 0,
      avatar: null,
    },
  ];

  const [happyHourMessages, setHappyHourMessages] = useState([
    {
      id: "1",
      sender: "Sarah",
      message: "Hey everyone! Who's free this Friday?",
      timestamp: "10:30 AM",
      isSelf: false,
    },
    {
      id: "2",
      sender: "Mike",
      message: "I'm in! What time?",
      timestamp: "10:32 AM",
      isSelf: false,
    },
    {
      id: "3",
      sender: "You",
      message: "Count me in too!",
      timestamp: "10:35 AM",
      isSelf: true,
    },
    {
      id: "4",
      sender: "Bob",
      message: "Perfect timing! Check this out:",
      timestamp: "10:40 AM",
      isSelf: false,
    },
    {
      id: "5",
      sender: "Bob",
      message: "",
      timestamp: "10:40 AM",
      isSelf: false,
      eventData: {
        title: "Indie Night @ The Chapel",
        date: "Friday, Nov 29",
        time: "7:00 PM - 10:00 PM",
        location: "The Chapel, Mission District",
        image: "/placeholder.svg",
        eventId: "indie-night",
        rsvps: {
          going: 2,
          notGoing: 1,
          noResponse: 2,
          total: 5,
        },
      },
    },
    {
      id: "6",
      sender: "Sarah",
      message: "Can't wait for Friday!",
      timestamp: "10:42 AM",
      isSelf: false,
    },
  ]);

  const selectedConvo = conversations.find((c) => c.id === selectedConversation);

  const handleSend = () => {
    const trimmed = messageInput.trim();
    if (!trimmed) return;

    setHappyHourMessages((prev) => {
      const nextId = (prev.length + 1).toString();
      return [
        ...prev,
        {
          id: nextId,
          sender: "You",
          message: trimmed,
          timestamp: "Just now",
          isSelf: true,
        },
      ];
    });

    setMessageInput("");
  };

  if (selectedConversation === "1") {
    return (
      <div className="min-h-screen bg-background pb-24 flex flex-col">
        {/* Chat Header */}
        <div className="sticky top-0 bg-card border-b border-border z-10 px-4 py-4">
          <div className="max-w-lg mx-auto flex items-center gap-3">
            <button
              onClick={() => setSelectedConversation(null)}
              className="p-2 hover:bg-secondary rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
              <Users className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h2 className="font-semibold">{selectedConvo?.name}</h2>
              <p className="text-xs text-muted-foreground">
                {selectedConvo?.participants} members
              </p>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-6">
          <div className="max-w-lg mx-auto space-y-4">
            {happyHourMessages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.isSelf ? "justify-end" : "justify-start"}`}
              >
                <div className={`max-w-[75%] ${msg.isSelf ? "" : "space-y-1"}`}>
                  {!msg.isSelf && msg.sender && (
                    <p className="text-xs text-muted-foreground px-3">
                      {msg.sender}
                    </p>
                  )}

                  {msg.eventData ? (
                    <Card className="p-4 space-y-3">
                      <div
                        className="relative h-32 rounded-lg overflow-hidden cursor-pointer hover:opacity-90 transition-opacity"
                        onClick={() =>
                          navigate(`/event/${msg.eventData.eventId}`)
                        }
                      >
                        <img
                          src={msg.eventData.image}
                          alt={msg.eventData.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        <h3 className="absolute bottom-2 left-3 text-white font-bold text-lg">
                          {msg.eventData.title}
                        </h3>
                      </div>

                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Calendar className="w-4 h-4" />
                          <span>{msg.eventData.date}</span>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Clock className="w-4 h-4" />
                          <span>{msg.eventData.time}</span>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <MapPin className="w-4 h-4" />
                          <span>{msg.eventData.location}</span>
                        </div>
                      </div>

                      <Button
                        className="w-full"
                        onClick={async () => {
                          if (!msg.eventData) return;

                          // Extract the start time from a range like "7:00 PM - 10:00 PM"
                          const [startTimeStr] = msg.eventData.time
                            .split("-")
                            .map((s) => s.trim());

                          const { start, end } = parseEventDateTime(
                            msg.eventData.date,
                            startTimeStr,
                            3
                          );

                          const ok = await addEventToCalendar({
                            title: msg.eventData.title,
                            location: msg.eventData.location,
                            startTime: start,
                            endTime: end,
                            eventType: "community_event",
                          });

                          if (ok) {
                            alert("Added to your schedule ✅");
                            // Optional: navigate to event details
                            navigate(`/event/${msg.eventData.eventId}`);
                          } else {
                            alert(
                              "Could not add to calendar. Check the console for details."
                            );
                          }
                        }}
                      >
                        <Calendar className="w-4 h-4 mr-2" />
                        Add to Calendar
                      </Button>

                      {/* RSVP Stats */}
                      <div className="pt-3 border-t border-border space-y-2">
                        <p className="text-xs font-medium text-muted-foreground">
                          Group RSVPs
                        </p>
                        <div className="flex items-center gap-4 text-xs">
                          <div className="flex items-center gap-1">
                            <div className="w-2 h-2 rounded-full bg-green-500" />
                            <span className="text-muted-foreground">
                              {msg.eventData.rsvps.going} Going
                            </span>
                          </div>
                          <div className="flex items-center gap-1">
                            <div className="w-2 h-2 rounded-full bg-red-500" />
                            <span className="text-muted-foreground">
                              {msg.eventData.rsvps.notGoing} Not Going
                            </span>
                          </div>
                          <div className="flex items-center gap-1">
                            <div className="w-2 h-2 rounded-full bg-muted-foreground" />
                            <span className="text-muted-foreground">
                              {msg.eventData.rsvps.noResponse} No Response
                            </span>
                          </div>
                        </div>
                      </div>
                    </Card>
                  ) : msg.message && (
                    <div
                      className={`rounded-2xl px-4 py-2 ${
                        msg.isSelf
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary text-foreground"
                      }`}
                    >
                      <p className="text-sm">{msg.message}</p>
                    </div>
                  )}

                  <p
                    className={`text-xs text-muted-foreground px-3 ${
                      msg.isSelf ? "text-right" : ""
                    }`}
                  >
                    {msg.timestamp}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Message Input */}
        <div className="sticky bottom-0 bg-card border-t border-border px-4 py-4 pb-24">
          <div className="max-w-lg mx-auto flex items-center gap-2">
            <Input
              placeholder="Type a message..."
              value={messageInput}
              onChange={(e) => setMessageInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              className="flex-1"
            />
            <Button
              size="icon"
              onClick={handleSend}
              disabled={!messageInput.trim()}
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <BottomNav />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="px-4 pt-12">
        <div className="max-w-lg mx-auto">
          <h1 className="text-3xl font-bold mb-6">Messages</h1>

          <div className="space-y-2">
            {conversations.map((conversation) => (
              <Card
                key={conversation.id}
                className="p-4 hover:bg-secondary/50 cursor-pointer transition-colors"
                onClick={() => setSelectedConversation(conversation.id)}
              >
                <div className="flex items-start gap-3">
                  {/* Avatar */}
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                    {conversation.isGroup ? (
                      <Users className="w-6 h-6 text-primary" />
                    ) : (
                      <span className="text-lg font-semibold text-primary">
                        {conversation.name.charAt(0)}
                      </span>
                    )}
                  </div>

                  {/* Message Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold truncate">
                          {conversation.name}
                        </h3>
                        {conversation.isGroup && (
                          <span className="text-xs text-muted-foreground">
                            {conversation.participants} members
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-muted-foreground flex-shrink-0">
                        {conversation.timestamp}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm text-muted-foreground truncate">
                        {conversation.lastMessage}
                      </p>
                      {conversation.unread > 0 && (
                        <span className="bg-primary text-primary-foreground text-xs font-semibold rounded-full w-5 h-5 flex items-center justify-center flex-shrink-0">
                          {conversation.unread}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
      <BottomNav />
    </div>
  );
}
