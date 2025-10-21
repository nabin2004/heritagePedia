"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, Filter, Calendar, User, FileText, ArrowUpDown, Grid, List } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// Mock data for literature articles
const literatureArticles = [
  {
    id: "newari-architecture",
    title: "Traditional Newari Architecture: A Comprehensive Study",
    author: "Dr. Sanjay K. Shakya",
    institution: "Tribhuvan University",
    publishDate: "2023-03-15",
    abstract: "This comprehensive study examines the unique architectural styles, construction techniques, and cultural significance of Newari architecture in the Kathmandu Valley.",
    category: "Architecture",
    tags: ["Newari", "Architecture", "Kathmandu Valley"],
    readTime: "15 min",
    pages: 45,
    citationCount: 23,
    image: "/api/placeholder/400/250"
  },
  {
    id: "buddhist-monasteries",
    title: "Buddhist Monasteries of the Himalayas: Preservation Challenges",
    author: "Prof. Mingma Sherpa",
    institution: "Nepal Heritage Society",
    publishDate: "2023-01-20",
    abstract: "An analysis of traditional Buddhist monastery architecture and the modern challenges facing their preservation in the Himalayan region.",
    category: "Religious Architecture",
    tags: ["Buddhist", "Monasteries", "Preservation"],
    readTime: "12 min",
    pages: 32,
    citationCount: 18,
    image: "/api/placeholder/400/250"
  },
  {
    id: "malla-period-art",
    title: "Art and Iconography During the Malla Period",
    author: "Dr. Anjali Vaidya",
    institution: "Kathmandu University",
    publishDate: "2022-11-08",
    abstract: "Exploring the artistic innovations and religious iconography that flourished during the Malla dynasty in Nepal.",
    category: "Art History",
    tags: ["Malla Period", "Iconography", "Art History"],
    readTime: "20 min",
    pages: 58,
    citationCount: 31,
    image: "/api/placeholder/400/250"
  },
  {
    id: "kumari-tradition",
    title: "The Living Goddess: Cultural Anthropology of the Kumari Tradition",
    author: "Dr. Rajani Maharjan",
    institution: "Cultural Anthropology Institute",
    publishDate: "2023-02-28",
    abstract: "A detailed anthropological study of the Kumari tradition, its religious significance, and contemporary relevance.",
    category: "Cultural Studies",
    tags: ["Kumari", "Cultural Anthropology", "Traditions"],
    readTime: "18 min",
    pages: 42,
    citationCount: 27,
    image: "/api/placeholder/400/250"
  },
  {
    id: "wood-carving-techniques",
    title: "Traditional Wood Carving Techniques in Nepali Temples",
    author: "Master Carpenter B. Shilpakar",
    institution: "Traditional Arts Center",
    publishDate: "2022-09-14",
    abstract: "Documentation of traditional wood carving methods passed down through generations of Nepali artisans.",
    category: "Craftsmanship",
    tags: ["Wood Carving", "Temples", "Traditional Crafts"],
    readTime: "14 min",
    pages: 36,
    citationCount: 15,
    image: "/api/placeholder/400/250"
  },
  {
    id: "earthquake-resilience",
    title: "Earthquake Resilience in Traditional Nepali Architecture",
    author: "Dr. Prakash Bhattarai",
    institution: "Engineering College",
    publishDate: "2023-04-10",
    abstract: "Research on how traditional building techniques have provided natural earthquake resistance for centuries.",
    category: "Structural Engineering",
    tags: ["Earthquake", "Resilience", "Engineering"],
    readTime: "16 min",
    pages: 48,
    citationCount: 34,
    image: "/api/placeholder/400/250"
  }
];

const categories = [
  "All",
  "Architecture",
  "Art History",
  "Cultural Studies",
  "Religious Architecture",
  "Craftsmanship",
  "Structural Engineering"
];

export default function LiteraturePage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("newest");

  const filteredArticles = literatureArticles.filter(article => 
    selectedCategory === "All" || article.category === selectedCategory
  );

  const sortedArticles = [...filteredArticles].sort((a, b) => {
    switch (sortBy) {
      case "newest":
        return new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime();
      case "oldest":
        return new Date(a.publishDate).getTime() - new Date(b.publishDate).getTime();
      case "citations":
        return b.citationCount - a.citationCount;
      default:
        return 0;
    }
  });

  return (
    <div className="max-w-7xl mx-auto">
      {/* Page Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-900 via-red-700 to-orange-600 bg-clip-text text-transparent mb-4">
          Literature & Research
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Explore comprehensive research papers, academic studies, and cultural documentation 
          on Nepal's rich heritage and traditions.
        </p>
      </div>

      {/* Filters and Controls */}
      <div className="flex flex-col lg:flex-row gap-6 mb-8">
        {/* Category Filter */}
        <div className="flex-1">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => setSelectedCategory(category)}
                className={
                  selectedCategory === category 
                    ? "bg-red-600 hover:bg-red-700 text-white" 
                    : ""
                }
                size="sm"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Sort and View Controls */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <ArrowUpDown className="w-4 h-4 text-gray-500" />
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent border-0 text-sm focus:ring-0"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="citations">Most Cited</option>
            </select>
          </div>
          
          <div className="flex border rounded-lg p-1">
            <Button
              variant={viewMode === "grid" ? "default" : "ghost"}
              size="sm"
              onClick={() => setViewMode("grid")}
              className={viewMode === "grid" ? "bg-red-600 hover:bg-red-700 text-white" : ""}
            >
              <Grid className="w-4 h-4" />
            </Button>
            <Button
              variant={viewMode === "list" ? "default" : "ghost"}
              size="sm"
              onClick={() => setViewMode("list")}
              className={viewMode === "list" ? "bg-red-600 hover:bg-red-700 text-white" : ""}
            >
              <List className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-6">
        <p className="text-gray-600">
          Showing {filteredArticles.length} of {literatureArticles.length} research papers
        </p>
      </div>

      {/* Articles Grid/List */}
      <div className={
        viewMode === "grid" 
          ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          : "space-y-6"
      }>
        {sortedArticles.map((article) => (
          <Card 
            key={article.id} 
            className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-200 bg-white/80 backdrop-blur-sm overflow-hidden"
          >
            <CardHeader className="pb-4">
              <div className="flex items-start justify-between mb-3">
                <Badge className="bg-gradient-to-r from-red-500 to-orange-400 text-white border-0">
                  {article.category}
                </Badge>
                <div className="flex items-center text-sm text-gray-500">
                  <FileText className="w-4 h-4 mr-1" />
                  {article.pages}p
                </div>
              </div>
              
              <CardTitle className="text-xl leading-tight group-hover:text-red-600 transition-colors">
                <Link href={`/literature/${article.id}`}>
                  {article.title}
                </Link>
              </CardTitle>
              
              <CardDescription className="mt-3 line-clamp-3">
                {article.abstract}
              </CardDescription>
            </CardHeader>

            <CardContent className="pb-4">
              <div className="flex items-center text-sm text-gray-600 mb-3">
                <User className="w-4 h-4 mr-2" />
                <span>{article.author}</span>
              </div>
              <div className="flex items-center text-sm text-gray-600 mb-4">
                <Calendar className="w-4 h-4 mr-2" />
                <span>{new Date(article.publishDate).toLocaleDateString()}</span>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {article.tags.slice(0, 3).map((tag, index) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    {tag}
                  </Badge>
                ))}
                {article.tags.length > 3 && (
                  <Badge variant="secondary" className="text-xs">
                    +{article.tags.length - 3}
                  </Badge>
                )}
              </div>
            </CardContent>

            <CardFooter className="flex justify-between items-center pt-4 border-t border-gray-100">
              <div className="flex items-center text-sm text-gray-500">
                <span>📚 {article.citationCount} citations</span>
              </div>
              <Button 
                asChild
                size="sm"
                className="bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600"
              >
                <Link href={`/literature/${article.id}`}>
                  Read Paper
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {filteredArticles.length === 0 && (
        <div className="text-center py-16">
          <div className="text-gray-400 mb-4">
            <Search className="w-16 h-16 mx-auto" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No articles found</h3>
          <p className="text-gray-600">Try adjusting your filters or search terms</p>
        </div>
      )}
    </div>
  );
}