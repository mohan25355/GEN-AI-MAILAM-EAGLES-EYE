import { motion } from "framer-motion";
import { Leaf, Plus, Search } from "lucide-react";
import { Link } from "react-router-dom";
import { TopHeader, BottomNav } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PlantCard, PlantData } from "@/components/PlantCard";

// Mock saved plants data
const savedPlants: PlantData[] = [
  {
    id: "1",
    commonName: "Peace Lily",
    scientificName: "Spathiphyllum wallisii",
    confidence: 94,
    imageUrl: "https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?w=800",
    scannedAt: new Date("2024-01-15"),
    isSaved: true
  },
  {
    id: "2",
    commonName: "Snake Plant",
    scientificName: "Dracaena trifasciata",
    confidence: 97,
    imageUrl: "https://images.unsplash.com/photo-1572688484438-313a6e50c333?w=800",
    scannedAt: new Date("2024-01-10"),
    isSaved: true
  },
  {
    id: "3",
    commonName: "Monstera",
    scientificName: "Monstera deliciosa",
    confidence: 91,
    imageUrl: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=800",
    scannedAt: new Date("2024-01-05"),
    isSaved: true
  }
];

const MyPlantsPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <TopHeader />
      
      <main className="container px-4 py-6 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold flex items-center gap-2">
                <Leaf className="h-6 w-6 text-eco-leaf" />
                My Plants
              </h1>
              <p className="text-muted-foreground text-sm">
                {savedPlants.length} plants in your collection
              </p>
            </div>
            <Link to="/scan">
              <Button variant="eco" size="icon">
                <Plus className="h-5 w-5" />
              </Button>
            </Link>
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search your plants..."
              className="w-full pl-11 pr-4 py-3 rounded-xl bg-muted border border-border/50 focus:outline-none focus:ring-2 focus:ring-eco-leaf/50 text-sm"
            />
          </div>

          {/* Plants Grid */}
          {savedPlants.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {savedPlants.map((plant, index) => (
                <PlantCard key={plant.id} plant={plant} index={index} />
              ))}
            </div>
          ) : (
            <Card variant="glass" className="text-center py-12">
              <CardContent>
                <div className="inline-flex p-4 rounded-full bg-eco-mint/50 mb-4">
                  <Leaf className="h-8 w-8 text-eco-leaf" />
                </div>
                <h3 className="text-lg font-semibold mb-2">No plants yet</h3>
                <p className="text-muted-foreground mb-4">
                  Start scanning to build your plant collection
                </p>
                <Link to="/scan">
                  <Button variant="eco">
                    Scan First Plant
                  </Button>
                </Link>
              </CardContent>
            </Card>
          )}
        </motion.div>
      </main>
      
      <BottomNav />
    </div>
  );
};

export default MyPlantsPage;
