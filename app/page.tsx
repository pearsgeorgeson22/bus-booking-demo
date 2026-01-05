import { Search, MapPin, Calendar, Bus, ArrowRight, CreditCard, Ticket, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function BusBooking() {
  return (
    <div className="min-h-screen bg-background font-sans">
      {/* Navigation */}
      <nav className="border-b bg-background/95 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-primary-foreground font-bold text-xl italic">
              V
            </div>
            <span className="text-xl font-bold tracking-tight">V-BUS</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#" className="hover:text-primary transition-colors">
              Schedules
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Bookings
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Support
            </a>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" className="hidden sm:inline-flex">
              Login
            </Button>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Sign up</Button>
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-4 py-8 space-y-12">
        {/* Step 1: Search Route */}
        <section className="space-y-6">
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-balance">Find your next journey</h1>
            <p className="text-muted-foreground text-lg">Compare and book bus tickets at the best prices</p>
          </div>

          <Card className="max-w-4xl mx-auto shadow-xl border-2">
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                    <MapPin className="w-3 h-3" /> From
                  </label>
                  <Input placeholder="Origin City" className="bg-secondary/50 border-none h-12 text-base" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                    <MapPin className="w-3 h-3 text-destructive" /> To
                  </label>
                  <Input placeholder="Destination City" className="bg-secondary/50 border-none h-12 text-base" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                    <Calendar className="w-3 h-3" /> Date
                  </label>
                  <Input type="date" className="bg-secondary/50 border-none h-12 text-base" />
                </div>
                <div className="flex items-end">
                  <Button className="w-full h-12 text-lg font-semibold gap-2 shadow-lg shadow-primary/20">
                    <Search className="w-5 h-5" /> Search
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Step 2: Select Route & Seats */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <Bus className="w-6 h-6 text-primary" /> Available Buses
              </h2>
              <Badge variant="secondary" className="px-3 py-1 text-sm font-medium">
                12 Results found
              </Badge>
            </div>

            {[1, 2].map((i) => (
              <Card key={i} className="hover:border-primary/50 transition-all group overflow-hidden">
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row gap-6 justify-between">
                    <div className="space-y-4 flex-1">
                      <div className="flex items-center gap-3">
                        <span className="font-bold text-lg">Express Liner {i}</span>
                        <Badge variant="outline" className="text-[10px] uppercase tracking-widest">
                          Premium
                        </Badge>
                      </div>
                      <div className="flex items-center gap-8 text-sm">
                        <div className="text-center">
                          <p className="font-bold text-xl">08:00 AM</p>
                          <p className="text-muted-foreground">NYC</p>
                        </div>
                        <div className="flex-1 border-b-2 border-dashed relative flex justify-center">
                          <span className="absolute -top-3 px-2 bg-background text-[10px] font-bold text-muted-foreground">
                            4h 30m
                          </span>
                        </div>
                        <div className="text-center">
                          <p className="font-bold text-xl">12:30 PM</p>
                          <p className="text-muted-foreground">Boston</p>
                        </div>
                      </div>
                    </div>
                    <div className="md:w-px md:h-24 bg-border" />
                    <div className="flex flex-col justify-between items-end gap-4">
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground line-through">$45.00</p>
                        <p className="text-3xl font-bold text-primary">$35.00</p>
                      </div>
                      <Button size="lg" className="gap-2">
                        Select Seats <ArrowRight className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Seat Selection Sidebar */}
          <Card className="sticky top-24 border-2">
            <CardHeader className="bg-secondary/30">
              <CardTitle className="text-lg">Select Seats</CardTitle>
              <CardDescription>Click on a seat to select</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-4 gap-3 max-w-[200px] mx-auto">
                {Array.from({ length: 20 }).map((_, i) => (
                  <button
                    key={i}
                    className={`h-8 w-8 rounded-md flex items-center justify-center text-[10px] font-bold transition-colors
                      ${
                        i === 2 || i === 5
                          ? "bg-primary text-primary-foreground"
                          : i === 0 || i === 1
                            ? "bg-muted text-muted-foreground cursor-not-allowed opacity-50"
                            : "bg-secondary hover:bg-primary/20"
                      }`}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
              <div className="mt-8 space-y-4">
                <div className="flex justify-around text-xs font-medium text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-secondary rounded-sm" /> Available
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-primary rounded-sm" /> Selected
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-muted rounded-sm opacity-50" /> Booked
                  </div>
                </div>
                <div className="pt-4 border-t space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Seats Selected:</span>
                    <span className="font-bold">3, 6</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total Amount:</span>
                    <span className="text-primary">$70.00</span>
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full py-6 text-lg">Continue to Payment</Button>
            </CardFooter>
          </Card>
        </section>

        {/* Step 3: Payment & Ticket */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-12 border-t">
          <div className="space-y-6">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <CreditCard className="w-6 h-6 text-primary" /> Secure Payment
            </h2>
            <Card>
              <CardContent className="p-6 space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase text-muted-foreground">Card Number</label>
                    <div className="relative">
                      <Input placeholder="0000 0000 0000 0000" className="h-12 pl-12" />
                      <CreditCard className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase text-muted-foreground">Expiry Date</label>
                      <Input placeholder="MM/YY" className="h-12" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase text-muted-foreground">CVV</label>
                      <Input placeholder="***" className="h-12" />
                    </div>
                  </div>
                </div>
                <Button className="w-full h-12 text-lg font-bold">Pay $70.00 Now</Button>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <Ticket className="w-6 h-6 text-primary" /> Your Ticket
            </h2>
            <div className="relative">
              <Card className="overflow-hidden border-2 border-primary/20 bg-primary/5">
                <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-background rounded-full border-r-2 border-primary/20" />
                <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-background rounded-full border-l-2 border-primary/20" />
                <CardHeader className="border-b border-dashed border-primary/20 pb-6">
                  <div className="flex justify-between items-start">
                    <div className="space-y-1">
                      <CardTitle className="text-2xl font-black italic tracking-tighter">V-BUS PASS</CardTitle>
                      <CardDescription className="text-primary font-bold">CONFIRMED</CardDescription>
                    </div>
                    <CheckCircle2 className="w-8 h-8 text-primary" />
                  </div>
                </CardHeader>
                <CardContent className="p-8 space-y-8">
                  <div className="grid grid-cols-2 gap-8">
                    <div>
                      <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Passenger</p>
                      <p className="font-bold text-lg">Alex Johnson</p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Date</p>
                      <p className="font-bold text-lg">June 25, 2026</p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">From</p>
                      <p className="font-bold text-lg">New York City</p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">To</p>
                      <p className="font-bold text-lg">Boston Central</p>
                    </div>
                  </div>
                  <div className="pt-8 border-t border-dashed border-primary/20 flex justify-between items-center">
                    <div className="flex gap-4">
                      <div>
                        <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Seats</p>
                        <p className="font-bold text-xl">3, 6</p>
                      </div>
                      <div>
                        <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Gate</p>
                        <p className="font-bold text-xl">B-12</p>
                      </div>
                    </div>
                    <div className="w-24 h-24 bg-white p-2 rounded-lg border">
                      <img src="/qr-code.png" alt="QR Code" className="w-full h-full grayscale" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
            <div className="flex gap-4">
              <Button variant="outline" className="flex-1 h-12 gap-2 bg-transparent">
                Download PDF
              </Button>
              <Button className="flex-1 h-12 gap-2">Email Ticket</Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-secondary/50 border-t mt-24 py-12">
        <div className="container mx-auto px-4 text-center space-y-4">
          <div className="flex items-center justify-center gap-2 grayscale opacity-50">
            <div className="w-6 h-6 bg-foreground rounded flex items-center justify-center text-background font-bold text-xs italic">
              V
            </div>
            <span className="font-bold tracking-tight">V-BUS</span>
          </div>
          <p className="text-muted-foreground text-sm">© 2026 V-Bus Reservations. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
