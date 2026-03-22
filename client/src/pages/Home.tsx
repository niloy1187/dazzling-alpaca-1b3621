import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { getLoginUrl, APP_LOGO, APP_TITLE } from "@/const";

export default function Home() {
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    // Router will redirect to dashboard
  }

  return isAuthenticated ? null : (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col items-center justify-center px-4">
      <div className="max-w-2xl text-center space-y-8">
        {/* Logo and Title */}
        <div className="space-y-4">
          {APP_LOGO && (
            <img
              src={APP_LOGO}
              alt={APP_TITLE}
              className="h-16 w-auto mx-auto"
            />
          )}
          <h1 className="text-5xl font-bold text-white">
            {APP_TITLE}
          </h1>
          <p className="text-xl text-slate-300">
            Your Personal Travel Concierge
          </p>
        </div>

        {/* Description */}
        <div className="space-y-4 text-slate-300">
          <p className="text-lg">
            Experience personalized luxury travel planning with your AI-powered concierge. Manage your itinerary, bookings, and get expert recommendations—all in one place.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 py-8">
            <div className="bg-slate-700/50 p-6 rounded-lg">
              <div className="text-2xl mb-2">📅</div>
              <h3 className="font-semibold text-white mb-2">Itinerary Management</h3>
              <p className="text-sm">Organize your flights, hotels, activities, and dining reservations</p>
            </div>
            <div className="bg-slate-700/50 p-6 rounded-lg">
              <div className="text-2xl mb-2">🤖</div>
              <h3 className="font-semibold text-white mb-2">AI Concierge</h3>
              <p className="text-sm">Get personalized recommendations and instant assistance 24/7</p>
            </div>
            <div className="bg-slate-700/50 p-6 rounded-lg">
              <div className="text-2xl mb-2">✅</div>
              <h3 className="font-semibold text-white mb-2">Packing Lists</h3>
              <p className="text-sm">Never forget anything with smart packing list suggestions</p>
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <div className="pt-8">
          <a href={getLoginUrl()}>
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg">
              Get Started
            </Button>
          </a>
          <p className="text-sm text-slate-400 mt-4">
            We got you—no booking fees, round-the-clock support
          </p>
        </div>
      </div>
    </div>
  );
}
