import {
  Brain,
  CheckCircle,
  Gift,
  MessageCircle,
  MessageSquare,
  Sparkles,
  Target,
} from "lucide-react";
import { useState } from "react";
import { Badge } from "./components/magicui/badge";
import { BackgroundBeams } from "./components/ui/background-beams";
import { Button } from "./components/ui/button";
import { WobbleCard } from "./components/ui/wobble-card";
import { MagicCard } from "./components/magicui/magic-card";
import { Card } from "./components/ui/card";
import { HoverEffect } from "./components/magicui/hover-cards";
import { Input } from "./components/ui/input";

const App = () => {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleWaitlistSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address");
      setIsLoading(false);
      return;
    }

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const res = await fetch(
        "https://api.freewaitlists.com/waitlists/cmesr7wll0002q801kl0jb9dm",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email, meta: { source: "landing-page" } }),
        }
      );

      if (res.ok) {
        setIsSubmitted(true);
        setEmail("");
      } else if (res.status === 409) {
        setError("This email is already on the waitlist!");
      } else {
        setError("Something went wrong. Please try again.");
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <div>
      <main>
        <header className="fixed top-3 left-1/2 -translate-x-1/2 flex gap-5 items-center z-[60] w-max">
          <div className="backdrop-blur-sm border p-2 rounded-full shadow-lg">
            <img src="/logo.svg" alt="Bachat AI Logo" className="h-8 mr-1" />
          </div>
          <nav className="py-2 backdrop-blur-sm border rounded-full shadow-lg md:flex hidden items-center gap-6 pl-6 pr-2">
            {[
              { label: "Home", target: "home" },
              { label: "Problem", target: "problem" },
              { label: "Solution", target: "solution" },
              { label: "How It Works", target: "how" },
            ].map(({ label, target }) => (
              <button
                key={label}
                className="text-white h-8 whitespace-nowrap"
                onClick={() => {
                  const el = document.getElementById(target);
                  if (el) {
                    el.scrollIntoView({ behavior: "smooth" });
                  }
                }}
              >
                {label}
              </button>
            ))}
            <Button
              className="h-8 rounded-full whitespace-nowrap px-3"
              variant="secondary"
              onClick={() => {
                const el = document.getElementById("join-waitlist");
                if (el) {
                  el.scrollIntoView({ behavior: "smooth" });
                }
              }}
            >
              Join Waitlist
            </Button>
          </nav>
        </header>

        <section
          id="home"
          className="min-h-screen container mx-auto flex flex-col-reverse md:flex-row items-center justify-center gap-8 md:gap-16 px-5 md:px-0 pt-32 md:pt-0"
        >
          <BackgroundBeams />
          <img
            src="/app-mock.png"
            alt="App Mockup"
            className="w-64 md:block hidden z-[60]"
          />
          <div className="z-20 text-center md:text-left w-full max-w-xl">
            <Badge text="AI-Powered Financial Coach" />
            <h1 className="text-4xl md:text-6xl font-bold z-10 leading-tight md:leading-[1.1]">
              Your AI powered
              <br />
              <span className="">financial coach</span>
            </h1>
            <p className="mt-6 md:mt-10 text-gray-400 z-10 max-w-2xl text-lg md:text-xl mx-auto md:mx-0">
              Let our AI analyze market data and recommend the best stocks for
              your portfolio. Make data-driven investment decisions with
              confidence.
            </p>
            <div className="flex gap-4 mt-8 md:mt-10 z-10 items-center justify-center md:justify-start">
              <Button
                onClick={() => {
                  const el = document.getElementById("join-waitlist");
                  if (el) {
                    el.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                className="w-max"
              >
                Join Waitlist
              </Button>
              <Button
                className="w-max"
                variant="outline"
                onClick={() => {
                  const el = document.getElementById("problem");
                  if (el) {
                    el.scrollIntoView({ behavior: "smooth" });
                  }
                }}
              >
                Learn More
              </Button>
            </div>
          </div>
        </section>

        <section
          id="problem"
          className="container mx-auto my-24 md:my-32 text-center px-5"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Where does all your money go?
          </h2>
          <p className="text-gray-400 mb-10 md:mb-14 max-w-2xl mx-auto text-base md:text-lg">
            With UPI and credit cards, spending feels invisible. We overspend on
            food, coffee, lifestyle… and only realize when it's too late.
            Tracking manually? Not possible.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
            <WobbleCard containerClassName="bg-pink-800">
              <p className="text-6xl mb-2">💳</p>
              <h3 className="text-2xl font-semibold mb-2">
                Invisible Spending
              </h3>
              <p>UPI makes spending too easy</p>
            </WobbleCard>

            <WobbleCard containerClassName="bg-orange-800">
              <p className="text-6xl mb-2">☕</p>
              <h3 className="text-2xl font-semibold mb-2">Small Leaks</h3>
              <p>Coffee, food delivery, impulse buys</p>
            </WobbleCard>

            <WobbleCard>
              <p className="text-6xl mb-2">📉</p>
              <h3 className="text-2xl font-semibold mb-2">No Tracking</h3>
              <p>Manual budgeting is too hard</p>
            </WobbleCard>
          </div>
        </section>

        <section
          id="solution"
          className="container mx-auto my-32 md:my-56 text-center px-5"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Meet Bachat AI – Your AI Financial Coach
          </h2>
          <p className="text-gray-400 mb-10 md:mb-14 max-w-4xl mx-auto text-base md:text-lg">
            Bachat AI reads your SMS/email transaction alerts (securely,
            on-device), analyzes your spending, and gives you personalized
            challenges, nudges, and rewards to help you save smarter.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 max-w-6xl mx-auto">
            <div className="grid gap-8 md:gap-12">
              <MagicCard className="rounded-lg">
                <div className="grid grid-cols-[auto_1fr] gap-5 p-5">
                  <div className="h-14 w-14 rounded-lg bg-blue-500 flex items-center justify-center">
                    <MessageCircle className="h-7 w-7 text-white" />
                  </div>
                  <div className="text-left">
                    <h3 className="text-2xl font-semibold mb-2">
                      Smart SMS Analysis
                    </h3>
                    <p>
                      AI reads your transaction alerts automatically and
                      categorizes every expense with precision
                    </p>
                  </div>
                </div>
              </MagicCard>

              <MagicCard className="rounded-lg">
                <div className="grid grid-cols-[auto_1fr] gap-5 p-5">
                  <div className="h-14 w-14 rounded-lg bg-green-500 flex items-center justify-center">
                    <Brain className="h-7 w-7 text-white" />
                  </div>
                  <div className="text-left">
                    <h3 className="text-2xl font-semibold mb-2">
                      Intelligent Insights
                    </h3>
                    <p>
                      Get personalized recommendations based on your unique
                      spending patterns and financial goals
                    </p>
                  </div>
                </div>
              </MagicCard>

              <MagicCard className="rounded-lg">
                <div className="grid grid-cols-[auto_1fr] gap-5 p-5">
                  <div className="h-14 w-14 rounded-lg bg-pink-500 flex items-center justify-center">
                    <Gift className="h-7 w-7 text-white" />
                  </div>
                  <div className="text-left">
                    <h3 className="text-2xl font-semibold mb-2">
                      Rewarding Experience
                    </h3>
                    <p>
                      Earn points, unlock achievements, and get real discounts
                      for saving money and completing challenges
                    </p>
                  </div>
                </div>
              </MagicCard>
            </div>
            <div className="flex h-full items-center justify-center mt-8 md:mt-0">
              <Card className="w-full max-w-sm p-5 gap-0 mx-auto">
                <img
                  src="/logo.svg"
                  alt="Bachat AI Logo"
                  className="mx-auto h-14"
                />
                <div className="p-5 mt-5 space-y-3 text-left">
                  <div className="flex items-center">
                    <CheckCircle className="h-6 w-6 text-green-500 mr-2" />
                    <p className="text-gray-400">Analyzed 847 transactions</p>
                  </div>
                  <div className="flex items-center mt-2">
                    <CheckCircle className="h-6 w-6 text-green-500 mr-2" />
                    <p className="text-gray-400">
                      Identified ₹3,200 in savings
                    </p>
                  </div>
                  <div className="flex items-center mt-2">
                    <CheckCircle className="h-6 w-6 text-green-500 mr-2" />
                    <p className="text-gray-400">
                      Created 5 personalized challenges
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </section>

        <section
          id="how"
          className="container mx-auto my-32 md:my-56 text-center px-5"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">How It Works</h2>
          <p className="text-gray-400 mb-10 md:mb-14 max-w-4xl mx-auto text-base md:text-lg">
            Three simple steps to smarter money management
          </p>

          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-10">
              {/* Step 1 */}
              <MagicCard className="rounded-lg h-full flex flex-col items-center justify-center p-8">
                <div className="relative mb-4 flex items-center justify-center">
                  <div className="h-16 w-16 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                    <MessageSquare className="h-8 w-8 text-white" />
                  </div>
                  <span className="absolute -top-2 -left-2 flex items-center justify-center h-7 w-7 rounded-full bg-blue-600 text-white text-sm font-bold shadow-md border-2 border-white">
                    1
                  </span>
                </div>
                <h3 className="text-2xl font-semibold mb-2">
                  Connect SMS/Email
                </h3>
                <p className="text-gray-400">
                  AI reads transaction alerts securely on your device
                </p>
              </MagicCard>

              {/* Step 2 */}
              <MagicCard className="rounded-lg h-full flex flex-col items-center justify-center p-8">
                <div className="relative mb-4 flex items-center justify-center">
                  <div className="h-16 w-16 rounded-lg bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center">
                    <Sparkles className="h-8 w-8 text-white" />
                  </div>
                  <span className="absolute -top-2 -left-2 flex items-center justify-center h-7 w-7 rounded-full bg-green-600 text-white text-sm font-bold shadow-md border-2 border-white">
                    2
                  </span>
                </div>
                <h3 className="text-2xl font-semibold mb-2">
                  AI Analyzes Spending
                </h3>
                <p className="text-gray-400">
                  Categorizes food, lifestyle, bills, and more automatically
                </p>
              </MagicCard>

              {/* Step 3 */}
              <MagicCard className="rounded-lg h-full flex flex-col items-center justify-center p-8">
                <div className="relative mb-4 flex items-center justify-center">
                  <div className="h-16 w-16 rounded-lg bg-gradient-to-br from-pink-400 to-pink-600 flex items-center justify-center">
                    <Target className="h-8 w-8 text-white" />
                  </div>
                  <span className="absolute -top-2 -left-2 flex items-center justify-center h-7 w-7 rounded-full bg-pink-600 text-white text-sm font-bold shadow-md border-2 border-white">
                    3
                  </span>
                </div>
                <h3 className="text-2xl font-semibold mb-2">
                  Get Challenges & Rewards
                </h3>
                <p className="text-gray-400">
                  Save money, earn points, win offers and discounts
                </p>
              </MagicCard>
            </div>
          </div>
        </section>

        <section
          id="why"
          className="container mx-auto my-32 md:my-56 text-center px-5"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Why Bachat AI is Different
          </h2>
          <p className="text-gray-400 mb-10 md:mb-14 max-w-4xl mx-auto text-base md:text-lg">
            Making financial wellness engaging and rewarding
          </p>

          <div className="max-w-6xl mx-auto">
            <HoverEffect />
          </div>
        </section>

        <section
          id="join-waitlist"
          className="container mx-auto my-32 md:my-56 max-w-3xl px-5"
        >
          <WobbleCard containerClassName="bg-slate-800">
            <div className="flex flex-col items-center justify-center p-6 md:p-10">
              {isSubmitted ? (
                <div className="text-center">
                  <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                  <h2 className="text-2xl md:text-4xl font-bold text-white mb-4 drop-shadow-lg">
                    You're on the list! 🎉
                  </h2>
                  <p className="text-base md:text-lg text-gray-200 mb-6">
                    Thank you for joining! We'll notify you as soon as Bachat AI
                    is ready.
                  </p>
                </div>
              ) : (
                <>
                  <h2 className="text-2xl md:text-5xl font-bold text-white mb-4 drop-shadow-lg text-center">
                    Join the Waitlist
                  </h2>
                  <p className="text-base md:text-lg text-gray-200 mb-6 md:mb-8 max-w-xl text-center">
                    Be the first to experience Bachat AI! Enter your email below
                    and get early access, updates, and exclusive rewards.
                  </p>
                  <form
                    className="flex flex-col sm:flex-row gap-3 md:gap-4 w-full max-w-xl items-center justify-center z-50"
                    onSubmit={handleWaitlistSubmit}
                  >
                    <Input
                      type="email"
                      required
                      placeholder="Enter your email"
                      className="w-full"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      disabled={isLoading}
                    />
                    <Button
                      type="submit"
                      className="w-full sm:w-auto"
                      disabled={isLoading || !email.trim()}
                    >
                      {isLoading ? "Joining..." : "Join Waitlist"}
                    </Button>
                  </form>
                  {error && (
                    <p className="text-red-400 text-sm mt-3 text-center">
                      {error}
                    </p>
                  )}
                  <p className="text-xs text-gray-400 mt-2 text-center">
                    No spam. Unsubscribe anytime.
                  </p>
                </>
              )}
            </div>
          </WobbleCard>
        </section>

        <footer className="py-8 md:py-10 border-t mt-10 md:mt-20">
          <div className="container mx-auto text-center px-5">
            <p className="text-xs md:text-base">
              &copy; {new Date().getFullYear()} Bachat AI. All rights reserved.
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default App;
