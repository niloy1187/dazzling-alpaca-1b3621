import { useAuth } from "@/_core/hooks/useAuth";
import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { trpc } from "@/lib/trpc";
import { useLocation } from "wouter";
import { ArrowLeft, Loader2, MapPin, Calendar, Utensils, Activity, Hotel, Plane } from "lucide-react";
import { AIChatBox } from "@/components/AIChatBox";
import { useState } from "react";
import { toast } from "sonner";

function ConciergeChat({ tripId }: { tripId: number }) {
  const [messages, setMessages] = useState<Array<{ role: string; text: string }>>([]);
  const [isLoading, setIsLoading] = useState(false);
  const chatMutation = trpc.concierge.chat.useMutation({
    onSuccess: (data) => {
      setMessages((prev) => [...prev, { role: "ai", text: data.message }]);
      setIsLoading(false);
    },
    onError: (error) => {
      toast.error(error.message || "Failed to send message");
      setIsLoading(false);
    },
  });

  const handleSendMessage = (content: string) => {
    setMessages((prev) => [...prev, { role: "user", text: content }]);
    setIsLoading(true);
    chatMutation.mutate({ tripId, message: content });
  };

  return (
    <AIChatBox
      messages={messages.map((m) => ({ role: m.role as any, content: m.text }))}
      onSendMessage={handleSendMessage}
      isLoading={isLoading}
      placeholder="Ask your concierge for recommendations..."
    />
  );
}

export default function TripDetail({ params }: any) {
  const tripId = params.tripId;
  const { user } = useAuth({ redirectOnUnauthenticated: true });
  const [, navigate] = useLocation();
  const tripIdNum = parseInt(tripId, 10);

  const { data: trip, isLoading: tripLoading } = trpc.trips.get.useQuery({ tripId: tripIdNum });
  const { data: itinerary = [], isLoading: itineraryLoading } = trpc.itinerary.list.useQuery({ tripId: tripIdNum });
  const { data: bookings = [] } = trpc.bookings.list.useQuery({ tripId: tripIdNum });
  const { data: packingList = [] } = trpc.packingList.list.useQuery({ tripId: tripIdNum });
  const { data: chatHistory = [] } = trpc.concierge.history.useQuery({ tripId: tripIdNum });

  const togglePackingItem = trpc.packingList.toggle.useMutation({
    onSuccess: () => {
      toast.success("Packing list updated");
    },
  });

  const getItemIcon = (type: string) => {
    switch (type) {
      case "Flight":
        return <Plane className="w-4 h-4" />;
      case "Hotel":
        return <Hotel className="w-4 h-4" />;
      case "Restaurant":
        return <Utensils className="w-4 h-4" />;
      case "Activity":
        return <Activity className="w-4 h-4" />;
      default:
        return null;
    }
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (tripLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
        </div>
      </DashboardLayout>
    );
  }

  if (!trip) {
    return (
      <DashboardLayout>
        <div className="text-center py-12">
          <p className="text-muted-foreground">Trip not found</p>
          <Button onClick={() => navigate("/")} className="mt-4">
            Back to Dashboard
          </Button>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate("/")}>
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold">{trip.name}</h1>
            <div className="flex items-center gap-2 text-muted-foreground mt-2">
              <Calendar className="w-4 h-4" />
              <span>{trip.dateRange}</span>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="itinerary" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="itinerary">Itinerary</TabsTrigger>
            <TabsTrigger value="bookings">Bookings</TabsTrigger>
            <TabsTrigger value="packing">Packing</TabsTrigger>
            <TabsTrigger value="concierge">Concierge</TabsTrigger>
          </TabsList>

          {/* Itinerary Tab */}
          <TabsContent value="itinerary" className="space-y-4">
            {itineraryLoading ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="w-6 h-6 animate-spin" />
              </div>
            ) : itinerary.length === 0 ? (
              <Card>
                <CardContent className="py-8 text-center text-muted-foreground">
                  No itinerary items yet. Add your first activity!
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-3">
                {itinerary.map((item) => (
                  <Card key={item.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="pt-6">
                      <div className="flex gap-4">
                        <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600">
                          {getItemIcon(item.type)}
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold">{item.title}</h3>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                            <MapPin className="w-3 h-3" />
                            <span>{item.location}</span>
                          </div>
                          <p className="text-sm mt-2">{item.description}</p>
                          <div className="text-xs text-muted-foreground mt-2">
                            {formatDate(item.startTime)} - {formatDate(item.endTime)}
                          </div>
                          {item.bookingConfirmationNumber && (
                            <div className="text-xs mt-2 bg-green-50 text-green-700 p-2 rounded">
                              Confirmation: {item.bookingConfirmationNumber}
                            </div>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Bookings Tab */}
          <TabsContent value="bookings" className="space-y-4">
            {bookings.length === 0 ? (
              <Card>
                <CardContent className="py-8 text-center text-muted-foreground">
                  No bookings yet. Ask your AI concierge for recommendations!
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-3">
                {bookings.map((booking) => (
                  <Card key={booking.id}>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg">{booking.type}</CardTitle>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          booking.status === "confirmed" ? "bg-green-100 text-green-700" :
                          booking.status === "pending" ? "bg-yellow-100 text-yellow-700" :
                          "bg-red-100 text-red-700"
                        }`}>
                          {booking.status}
                        </span>
                      </div>
                      {booking.confirmationNumber && (
                        <CardDescription>
                          Confirmation: {booking.confirmationNumber}
                        </CardDescription>
                      )}
                    </CardHeader>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Packing Tab */}
          <TabsContent value="packing" className="space-y-4">
            {packingList.length === 0 ? (
              <Card>
                <CardContent className="py-8 text-center text-muted-foreground">
                  No packing items yet. Ask your AI concierge for packing suggestions!
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-3">
                {packingList.map((item) => (
                  <div key={item.id} className="flex items-center gap-3 p-3 border rounded-lg hover:bg-muted/50">
                    <input
                      type="checkbox"
                      checked={item.packed === 1}
                      onChange={(e) =>
                        togglePackingItem.mutate({
                          itemId: item.id,
                          packed: e.target.checked,
                        })
                      }
                      className="w-4 h-4 rounded"
                    />
                    <div className="flex-1">
                      <p className={item.packed === 1 ? "line-through text-muted-foreground" : ""}>
                        {item.text}
                      </p>
                      <p className="text-xs text-muted-foreground">{item.category}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Concierge Tab */}
          <TabsContent value="concierge">
            <ConciergeChat tripId={tripIdNum} />
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
