"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { 
  Bookmark, 
  Share2, 
  Printer, 
  Download, 
  Quote, 
  Calendar, 
  User, 
  Building, 
  ExternalLink,
  ArrowLeft,
  FileText,
  Tag,
  Edit,
  History,
  BookOpen,
  MapPin,
  Clock
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

// Mock data - in real app, this would come from API
const literatureData = {
  "newari-architecture": {
    id: "newari-architecture",
    title: "Newari Architecture",
    subtitle: "Traditional architectural style of the Kathmandu Valley",
    author: "Cultural Heritage Research Collective",
    institution: "Nepal Heritage Documentation Project",
    lastUpdated: "January 15, 2024",
    abstract: "Newari architecture refers to the traditional building styles developed by the Newar people of the Kathmandu Valley, characterized by intricate wood carvings, pagoda-style temples, and sophisticated urban planning that has evolved over two millennia.",
    content: `
      <p class="lead">Newari architecture is the distinctive architectural style developed by the Newar people of Nepal, particularly in the Kathmandu Valley. This style represents one of the most sophisticated and culturally rich building traditions in South Asia, blending functional design with profound spiritual and cultural symbolism.</p>

      <div class="info-box">
        <h4>Quick Facts</h4>
        <ul>
          <li><strong>Origin:</strong> Kathmandu Valley, Nepal</li>
          <li><strong>Period:</strong> Licchavi to Malla periods (400-1769 CE)</li>
          <li><strong>Key Features:</strong> Pagoda temples, intricate woodwork, brick construction</li>
          <li><strong>UNESCO Status:</strong> Seven Monument Zones inscribed in 1979</li>
        </ul>
      </div>

      <h2>Historical Development</h2>
      <p>The evolution of Newari architecture spans several historical periods, each contributing distinct elements to the style.</p>

      <h3>Licchavi Period (400-750 CE)</h3>
      <p>The foundations of Newari architecture were established during the Licchavi period. Early temples and stupas from this era demonstrate sophisticated understanding of materials and spatial planning<sup><a href="#ref1">[1]</a></sup>.</p>

      <h3>Malla Era (1201-1769 CE)</h3>
      <p>The Malla period marked the golden age of Newari architecture, with extensive temple construction and urban development in the three royal cities of Kathmandu, Patan, and Bhaktapur<sup><a href="#ref2">[2]</a></sup>.</p>

      <h2>Architectural Elements</h2>
      
      <h3>Pagoda Style Temples</h3>
      <p>The multi-tiered pagoda style, characterized by successively receding stories, became the hallmark of Newari religious architecture. The Nyatapola Temple in Bhaktapur (1702 CE) stands as the finest example, rising five stories high<sup><a href="#ref3">[3]</a></sup>.</p>

      <h3>Materials and Construction Techniques</h3>
      <p>Traditional construction utilized locally available materials: fired brick (<em>dachi appa</em>), wood for intricate carvings, and stone for foundations. The use of clay mortar (<em>sukul</em>) created durable structures that have demonstrated remarkable earthquake resistance<sup><a href="#ref4">[4]</a></sup>.</p>

      <h2>Notable Examples</h2>
      
      <h3>Kathmandu Durbar Square</h3>
      <p>The royal palace complex features multiple courtyards, temples, and the iconic Kasthamandap, believed to be built from a single tree in the 12th century.</p>

      <h3>Patan Durbar Square</h3>
      <p>Renowned for its exceptional wood carvings and stone sculptures, Patan represents the pinnacle of Newari architectural achievement.</p>

      <h3>Bhaktapur Durbar Square</h3>
      <p>Home to the 55-window palace and Nyatapola Temple, Bhaktapur preserves the medieval urban fabric most completely.</p>

      <h2>Cultural and Religious Significance</h2>
      <p>Newari architecture is deeply intertwined with religious practices and social organization. The spatial arrangement of buildings often reflects cosmological principles and social hierarchies, with temples positioned according to sacred geography<sup><a href="#ref5">[5]</a></sup>.</p>

      <h2>Contemporary Challenges and Conservation</h2>
      <p>Modern urbanization, changing building codes, and the 2015 earthquake have posed significant threats to traditional Newari architecture. However, recent conservation efforts led by the Department of Archaeology and international organizations show promising results in preserving this living heritage<sup><a href="#ref6">[6]</a></sup>.</p>

      <h2>See Also</h2>
      <ul>
        <li><a href="#">Nepalese Pagoda Architecture</a></li>
        <li><a href="#">Wood Carving in Nepal</a></li>
        <li><a href="#">Kathmandu Valley World Heritage Site</a></li>
        <li><a href="#">Traditional Building Materials of Nepal</a></li>
      </ul>
    `,
    citations: [
      {
        id: "ref1",
        text: "Korn, Wolfgang (2014). The Traditional Architecture of the Kathmandu Valley. Ratna Pustak. ISBN 978-99933-0-123-4.",
        link: "#"
      },
      {
        id: "ref2", 
        text: "Tiwari, Sudarshan Raj (2009). Temples of the Nepal Valley. Himal Books. ISBN 978-99933-0-456-7.",
        link: "#"
      },
      {
        id: "ref3",
        text: "Shakya, Manik (2018). 'The Nyatapola Temple: Architectural Marvel of Bhaktapur'. Journal of Nepalese Studies. 12(3): 45-67.",
        link: "#"
      },
      {
        id: "ref4",
        text: "Department of Archaeology (2020). Traditional Building Techniques of the Kathmandu Valley. Government of Nepal.",
        link: "#"
      },
      {
        id: "ref5",
        text: "Gellner, David N. (2021). 'Religion and Architecture in Newar Society'. In Himalayan Anthropology, pp. 234-256.",
        link: "#"
      },
      {
        id: "ref6",
        text: "UNESCO (2023). State of Conservation Report: Kathmandu Valley World Heritage Site. United Nations.",
        link: "#"
      }
    ],
    infobox: {
      image: "/api/placeholder/300/200",
      caption: "Nyatapola Temple in Bhaktapur",
      data: [
        { label: "Style", value: "Newari Pagoda" },
        { label: "Location", value: "Kathmandu Valley" },
        { label: "Material", value: "Brick, Wood, Stone" },
        { label: "Period", value: "4th century onwards" },
        { label: "UNESCO", value: "World Heritage Site" }
      ]
    },
    tags: ["Architecture", "Newar", "Kathmandu Valley", "Cultural Heritage", "Temples", "Urban Planning"],
    category: "Architecture & Urban Design",
    readTime: "8 min",
    wordCount: "2,450",
    language: "English",
    license: "Creative Commons Attribution-ShareAlike"
  }
};

export default function LiteraturePage() {
  const params = useParams();
  const articleId = params.id as string;
  const article = literatureData[articleId as keyof typeof literatureData];
  const [isBookmarked, setIsBookmarked] = useState(false);

  if (!article) {
    return (
      <div className="text-center py-16">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Article Not Found</h1>
        <p className="text-gray-600 mb-8">The requested article could not be found.</p>
        <Link href="/literature">
          <Button className="bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Literature
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      {/* Breadcrumb */}
      <nav className="flex items-center space-x-2 text-sm text-gray-600 mb-6">
        <Link href="/" className="hover:text-red-600 transition-colors">Home</Link>
        <span>/</span>
        <Link href="/literature" className="hover:text-red-600 transition-colors">Literature</Link>
        <span>/</span>
        <span className="text-gray-900">{article.category}</span>
      </nav>

      {/* Article Header */}
      <div className="bg-white rounded-lg border border-gray-200 mb-6">
        <div className="p-6 border-b border-gray-200">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
            <div className="flex-1">
              <div className="flex items-center gap-4 mb-3">
                <Badge className="bg-gradient-to-r from-red-500 to-orange-400 text-white border-0">
                  {article.category}
                </Badge>
                <div className="flex items-center text-sm text-gray-500">
                  <Clock className="w-4 h-4 mr-1" />
                  {article.readTime} read
                </div>
              </div>
              
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2 leading-tight">
                {article.title}
              </h1>
              
              {article.subtitle && (
                <p className="text-xl text-gray-600 mb-4 italic">{article.subtitle}</p>
              )}
              
              <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-4">
                <div className="flex items-center space-x-2">
                  <User className="w-4 h-4" />
                  <span>Contributors: {article.author}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4" />
                  <span>Last updated: {article.lastUpdated}</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-row lg:flex-col gap-2 flex-wrap">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setIsBookmarked(!isBookmarked)}
                className="flex items-center space-x-2"
              >
                <Bookmark className={`w-4 h-4 ${isBookmarked ? "fill-current" : ""}`} />
                <span>{isBookmarked ? "Saved" : "Save"}</span>
              </Button>
              <Button variant="outline" size="sm" className="flex items-center space-x-2">
                <Share2 className="w-4 h-4" />
                <span>Share</span>
              </Button>
              <Button variant="outline" size="sm" className="flex items-center space-x-2">
                <Printer className="w-4 h-4" />
                <span>Print</span>
              </Button>
              <Button variant="outline" size="sm" className="flex items-center space-x-2">
                <Edit className="w-4 h-4" />
                <span>Edit</span>
              </Button>
            </div>
          </div>

          {/* Abstract */}
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mt-4">
            <div className="flex items-start space-x-3">
              <Quote className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-gray-700 leading-relaxed">{article.abstract}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Article Actions */}
        <div className="px-6 py-3 bg-gray-50 flex justify-between items-center text-sm">
          <div className="flex items-center space-x-4 text-gray-600">
            <span>{article.wordCount} words</span>
            <span>•</span>
            <span>{article.language}</span>
            <span>•</span>
            <span>{article.license}</span>
          </div>
          <Button variant="ghost" size="sm" className="flex items-center space-x-2">
            <History className="w-4 h-4" />
            <span>View history</span>
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Table of Contents Sidebar */}
        <div className="lg:w-64 flex-shrink-0">
          <div className="sticky top-24 bg-white rounded-lg border border-gray-200 p-4">
            <h3 className="font-semibold text-gray-900 mb-3">Contents</h3>
            <nav className="space-y-2">
              {[
                "Historical Development",
                "Architectural Elements", 
                "Notable Examples",
                "Cultural Significance",
                "Contemporary Challenges",
                "See Also",
                "References"
              ].map((item, index) => (
                <a 
                  key={index}
                  href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
                  className="block text-sm text-gray-600 hover:text-red-600 transition-colors py-1"
                >
                  {item}
                </a>
              ))}
            </nav>
          </div>
        </div>

        {/* Article Content */}
        <div className="flex-1">
          <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
            <div className="flex flex-col lg:flex-row gap-6">
              {/* Main Article */}
              <div className="flex-1">
                <div 
                  className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-p:text-gray-700 prose-li:text-gray-700 prose-strong:text-gray-900 prose-em:text-gray-600 prose-ul:list-disc prose-ol:list-decimal prose-a:text-red-600 prose-a:no-underline hover:prose-a:underline prose-blockquote:border-l-red-300 prose-blockquote:bg-gray-50 prose-blockquote:italic prose-blockquote:py-1"
                  dangerouslySetInnerHTML={{ __html: article.content }}
                />
              </div>

              {/* Info Box */}
              <div className="lg:w-80 flex-shrink-0">
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 sticky top-24">
                  <h4 className="font-semibold text-gray-900 mb-3 border-b pb-2">Newari Architecture</h4>
                  <div className="mb-3">
                    <div className="bg-gray-200 rounded w-full h-48 flex items-center justify-center text-gray-500 mb-2">
                      <BookOpen className="w-8 h-8" />
                    </div>
                    <p className="text-sm text-gray-600 text-center">{article.infobox.caption}</p>
                  </div>
                  <dl className="space-y-2 text-sm">
                    {article.infobox.data.map((item, index) => (
                      <div key={index} className="flex border-b border-gray-100 pb-2">
                        <dt className="text-gray-600 font-medium w-24 flex-shrink-0">{item.label}</dt>
                        <dd className="text-gray-900">{item.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>
          </div>

          {/* Tags */}
          <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
            <h3 className="font-semibold text-gray-900 mb-3 flex items-center space-x-2">
              <Tag className="w-4 h-4" />
              <span>Categories</span>
            </h3>
            <div className="flex flex-wrap gap-2">
              {article.tags.map((tag, index) => (
                <Badge key={index} variant="secondary" className="cursor-pointer hover:bg-gray-200">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>

          {/* References */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
              <FileText className="w-6 h-6 text-red-600" />
              <span>References</span>
            </h2>
            <ol className="space-y-3 text-sm">
              {article.citations.map((citation, index) => (
                <li key={index} id={citation.id} className="text-gray-700 leading-relaxed">
                  <span className="text-red-600 font-medium mr-2">[{index + 1}]</span>
                  {citation.text}
                  <a href={citation.link} className="text-red-600 ml-2 hover:underline">
                    <ExternalLink className="w-3 h-3 inline" />
                  </a>
                </li>
              ))}
            </ol>
          </div>

          {/* Footer Actions */}
          <div className="flex justify-between items-center mt-6 pt-6 border-t border-gray-200">
            <Button variant="outline" className="flex items-center space-x-2">
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Literature</span>
            </Button>
            <div className="flex items-center space-x-4 text-sm text-gray-600">
              <span>Article • {article.license}</span>
              <Button variant="ghost" size="sm" className="flex items-center space-x-2">
                <Download className="w-4 h-4" />
                <span>Download PDF</span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}