import { useAuth } from "@/_core/hooks/useAuth";
import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { useState } from "react";
import { Plus, Loader2 } from "lucide-react";
import { useLocation } from "wouter";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

export default function Dashboard() {
  const { user } = useAuth({ redirectOnUnauthenticated: true });
  const [, navigate] = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    dateRange: "",
    description: "",
  });

  const { data: trips = [], isLoading, refetch } = trpc.trips.list.useQuery();
  const createMutation = trpc.trips.create.useMutation({
    onSuccess: () => {
      toast.success("Trip created successfully!");
      setFormData({ name: "", dateRange: "", description: "" });
      setIsOpen(false);
      refetch();
    },
    onError: (error) => {
      toast.error(error.message || "Failed to create trip");
    },
  });

  const handleCreateTrip = async () => {
    if (!formData.name || !formData.dateRange) {
      toast.error("Please fill in all required fields");
      return;
    }

    await createMutation.mutateAsync({
      name: formData.name,
      dateRange: formData.dateRange,
      description: formData.description,
    });
  };

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Welcome back, {user?.name || "Traveler"}!</h1>
            <p className="text-muted-foreground mt-2">Manage your trips and get personalized recommendations</p>
          </div>
          <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Plus className="w-4 h-4" />
                New Trip
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create a New Trip</DialogTitle>
                <DialogDescription>
                  Start planning your next adventure with Palate Pilgrim
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Trip Name *</label>
                  <Input
                    placeholder="e.g., Thailand Adventure"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">Date Range *</label>
                  <Input
                    placeholder="e.g., Nov 9 - Nov 20, 2025"
                    value={formData.dateRange}
                    onChange={(e) =>
                      setFormData({ ...formData, dateRange: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">Description</label>
                  <Textarea
                    placeholder="Tell us about your trip..."
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                  />
                </div>
                <Button
                  onClick={handleCreateTrip}
                  disabled={createMutation.isPending}
                  className="w-full"
                >
                  {createMutation.isPending && (
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  )}
                  Create Trip
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Trips Grid */}
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
          </div>
        ) : trips.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <p className="text-muted-foreground mb-4">No trips yet. Create your first one!</p>
              <Dialog open={isOpen} onOpenChange={setIsOpen}>
                <DialogTrigger asChild>
                  <Button>Create Your First Trip</Button>
                </DialogTrigger>
              </Dialog>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {trips.map((trip) => (
              <Card
                key={trip.id}
                className="cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => navigate(`/trip/${trip.id}`)}
              >
                {trip.imageUrl && (
                  <div className="h-40 bg-gradient-to-br from-blue-400 to-purple-500 overflow-hidden">
                    <img
                      src={trip.imageUrl}
                      alt={trip.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <CardHeader>
                  <CardTitle>{trip.name}</CardTitle>
                  <CardDescription>{trip.dateRange}</CardDescription>
                </CardHeader>
                <CardContent>
                  {trip.description && (
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {trip.description}
                    </p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
