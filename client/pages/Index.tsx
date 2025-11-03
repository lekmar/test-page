import { ArrowRight, Newspaper, ChevronLeft, ChevronRight, Search, Tag } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { Link } from "react-router-dom";
import { useState, useMemo } from "react";

interface NewsStory {
  id: number;
  title: string;
  excerpt: string;
  categories: string[];
  date: string;
  readTime: string;
  image: string;
  content?: string;
  featured?: boolean;
}

const newsStories: NewsStory[] = [
  {
    id: 1,
    title: "The Future of Artificial Intelligence in 2024",
    excerpt:
      "Exploring the latest breakthroughs in AI technology and how they're reshaping industries across the globe.",
    categories: ["Technology", "Business"],
    date: "Mar 15, 2024",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1677442d019cecf8b13b3b63f7346438?w=800&q=80",
    content: "Artificial intelligence is experiencing an unprecedented boom. In 2024, we're witnessing breakthroughs that seemed impossible just a few years ago. Large language models continue to evolve, becoming more sophisticated and capable. Companies are investing billions into AI research and development.\n\nThe applications are vast - from healthcare diagnostics to creative content generation. However, with great power comes great responsibility. Regulators worldwide are working to establish frameworks that ensure AI development benefits humanity while minimizing risks.\n\nLooking ahead, the integration of AI into everyday tools will accelerate. We'll see more personalized experiences, improved productivity tools, and innovative solutions to complex problems. Yet experts remind us that thoughtful implementation and ethical considerations remain paramount.",
    featured: true,
  },
  {
    id: 2,
    title: "Climate Action: New Renewable Energy Records",
    excerpt:
      "Global renewable energy capacity reaches new milestone with solar and wind leading the charge.",
    categories: ["Environment", "Science"],
    date: "Mar 14, 2024",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1509391366360-2e938d440dbb?w=800&q=80",
    content: "The world is making tangible progress in the transition to renewable energy. In the past year, renewable energy sources have reached record capacity levels globally. Solar and wind power continue to lead this charge, becoming increasingly cost-competitive with traditional fossil fuels.\n\nThis transition is driven by a combination of factors: climate awareness, technological advances, and supportive policy frameworks. Countries across all continents are investing in renewable infrastructure. Battery storage technology is improving, addressing one of the main challenges of renewable energy adoption.\n\nWhile challenges remain in transitioning energy grids and managing intermittency, the trajectory is clear. Renewable energy is no longer a future aspiration - it's becoming the present reality of global energy production.",
  },
  {
    id: 3,
    title: "Digital Innovation Transforms Healthcare",
    excerpt:
      "From AI diagnostics to telemedicine platforms, technology is revolutionizing patient care.",
    categories: ["Healthcare", "Technology"],
    date: "Mar 13, 2024",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1576091160550-112173f7f869?w=800&q=80",
    content: "Healthcare is undergoing a digital revolution that's making medical services more accessible and efficient. Artificial intelligence is now assisting in diagnostic imaging, identifying patterns that might escape human observation. Telemedicine platforms have grown exponentially, bringing healthcare to remote areas.\n\nElectronic health records are becoming standardized, allowing for better coordination between providers. Wearable devices continuously monitor patient health, enabling preventive care. These technologies are not replacing doctors - they're enhancing their capabilities.\n\nThe integration of digital tools in healthcare promises better outcomes, reduced costs, and improved patient experiences. However, data privacy and cybersecurity remain critical considerations as healthcare systems increasingly digitize.",
  },
  {
    id: 4,
    title: "Space Exploration: Missions Beyond Earth",
    excerpt:
      "New space initiatives aim to establish sustainable lunar colonies and Mars exploration.",
    categories: ["Science", "Technology"],
    date: "Mar 12, 2024",
    readTime: "9 min read",
    image: "https://images.unsplash.com/photo-1446776877081-d282a0f896e2?w=800&q=80",
    content: "Humanity's ambitions for space exploration have entered a new era. Government space agencies and private companies are working together to return humans to the Moon and eventually reach Mars. Recent missions have demonstrated capabilities that were considered science fiction just decades ago.\n\nThe goal is not just to visit these celestial bodies, but to establish sustainable human presence. This requires developing new technologies for life support, resource utilization, and transportation. The scientific discoveries from these missions will advance our understanding of planetary science and the universe.\n\nSpace exploration inspires innovation and pushes the boundaries of human achievement. The technologies developed for space missions often find applications in everyday life. This exciting frontier represents humanity's collective curiosity and determination.",
  },
  {
    id: 5,
    title: "Startup Ecosystem Flourishes Globally",
    excerpt:
      "Record funding and innovative ideas drive the next wave of entrepreneurship.",
    categories: ["Business", "Technology"],
    date: "Mar 11, 2024",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
    content: "The global startup ecosystem is thriving with unprecedented levels of innovation and investment. Entrepreneurs from diverse backgrounds are solving real-world problems with creative solutions. Venture capital continues to flow into promising ventures, supporting the next generation of industry disruptors.\n\nKey trends in the startup world include sustainability-focused businesses, artificial intelligence applications, and biotech innovations. Remote work has expanded the talent pool, allowing startups to recruit globally. Accelerators and incubators are helping turn ideas into successful businesses.\n\nWhile not every startup succeeds, the ecosystem as a whole is creating jobs, driving innovation, and transforming industries. This entrepreneurial spirit is reshaping how we work and live.",
  },
  {
    id: 6,
    title: "Cybersecurity Threats on the Rise",
    excerpt:
      "Organizations adapt to new security challenges in an increasingly digital world.",
    categories: ["Security", "Technology"],
    date: "Mar 10, 2024",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=80",
    content: "As organizations increasingly digitize their operations, cybersecurity threats have become more sophisticated. Ransomware attacks, data breaches, and phishing campaigns are growing in frequency and complexity. Cybercriminals are exploiting vulnerabilities in systems and human behavior.\n\nOrganizations are responding by implementing robust security frameworks, conducting regular training, and investing in advanced threat detection systems. Zero-trust security models are becoming standard practice. Regular security audits and penetration testing help identify weaknesses before attackers can exploit them.\n\nCybersecurity is not a one-time implementation but an ongoing process. As threats evolve, defenses must evolve too. Collaboration between organizations and government agencies helps share threat intelligence and coordinate responses.",
  },
  {
    id: 7,
    title: "Quantum Computing Breakthroughs Expected",
    excerpt:
      "Scientists announce major progress toward practical quantum computers that could solve previously impossible problems.",
    categories: ["Technology", "Science"],
    date: "Mar 9, 2024",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1635070041078-e5b94039b3e7?w=800&q=80",
    content: "Quantum computing is transitioning from theoretical research to practical applications. Recent breakthroughs have demonstrated quantum computers solving specific problems faster than classical computers. This quantum advantage represents a major milestone in computing technology.\n\nUnlike classical computers that use bits, quantum computers use quantum bits or qubits, which can exist in multiple states simultaneously. This allows them to process vast amounts of possibilities in parallel. Applications range from drug discovery to optimization problems in logistics.\n\nWhile quantum computers won't replace classical computers, they'll revolutionize certain types of computation. Major technology companies and research institutions are racing to build more powerful quantum systems. The next few years will be critical in determining whether quantum computing lives up to its promise.",
  },
  {
    id: 8,
    title: "Ocean Conservation Initiative Gains Momentum",
    excerpt:
      "International coalition commits to protecting 30% of global oceans by 2030.",
    categories: ["Environment", "Science"],
    date: "Mar 8, 2024",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=800&q=80",
    content: "The world's oceans are facing unprecedented challenges from overfishing, pollution, and climate change. An international coalition has united behind an ambitious goal: protect 30% of global oceans by 2030. This initiative represents a major commitment to marine conservation.\n\nMarked protected areas are essential for maintaining ocean biodiversity and ecosystem health. These zones allow marine life to recover and thrive, while supporting sustainable fishing practices in surrounding waters. Research shows that well-managed marine protected areas benefit both wildlife and human communities.\n\nImplementing this global initiative requires cooperation between nations, investment in monitoring systems, and support for alternative livelihoods for communities dependent on fishing. The health of our oceans is crucial for planetary health and human survival.",
  },
  {
    id: 9,
    title: "Breakthrough Cancer Treatment Shows Promise",
    excerpt:
      "New immunotherapy approach demonstrates remarkable results in clinical trials.",
    categories: ["Healthcare", "Science"],
    date: "Mar 7, 2024",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80",
    content: "Cancer research has achieved a significant milestone with new immunotherapy treatments showing remarkable efficacy. These treatments harness the body's immune system to fight cancer cells more effectively than conventional approaches. Clinical trials have demonstrated impressive response rates and improved survival outcomes.\n\nImmunotherapy works by training the immune system to recognize and attack cancer cells while minimizing damage to healthy tissue. Different approaches target different aspects of immune function. Combination therapies are showing even better results than single treatments.\n\nWhile these breakthroughs offer hope to cancer patients, challenges remain in making treatments accessible and managing side effects. Ongoing research continues to improve efficacy and reduce adverse reactions. These advances represent years of dedicated work by researchers and generous support from patients participating in trials.",
  },
  {
    id: 10,
    title: "Ancient Civilization Discovered in Amazon",
    excerpt:
      "Archaeologists uncover evidence of previously unknown complex society in the rainforest.",
    categories: ["Science", "Environment"],
    date: "Mar 6, 2024",
    readTime: "10 min read",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
    content: "Archaeological researchers have made a stunning discovery in the Amazon rainforest: evidence of a previously unknown complex civilization. Using advanced technologies like LiDAR, scientists have detected geometric earthworks and settlement patterns hidden beneath the forest canopy.\n\nThe discovery suggests that pre-Columbian Amazonia was home to sophisticated societies with large populations and complex social structures. These findings challenge previous assumptions about the carrying capacity of the rainforest and the distribution of indigenous populations.\n\nThis discovery is not just academically interesting - it has important implications for understanding human history and the resilience of complex societies. It also highlights the importance of protecting the Amazon rainforest, which contains invaluable archaeological heritage along with its ecological significance.",
  },
  {
    id: 11,
    title: "Tech Giants Invest in Green Energy",
    excerpt:
      "Major corporations pledge billions toward renewable energy infrastructure worldwide.",
    categories: ["Business", "Environment"],
    date: "Mar 5, 2024",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1519638399535-1b036603ac77?w=800&q=80",
    content: "Major technology companies are making substantial financial commitments to renewable energy infrastructure. These investments are driven by corporate sustainability goals and the recognition that clean energy is essential for long-term business viability.\n\nTech giants are building solar and wind farms, investing in energy storage solutions, and supporting emerging renewable technologies. Some companies are committing to 100% renewable energy for their operations. These large-scale investments are accelerating the transition to clean energy.\n\nBeyond environmental benefits, renewable energy investments create jobs and support economic development in communities worldwide. The private sector's involvement is crucial in scaling renewable energy infrastructure to the levels needed to address climate change.",
  },
  {
    id: 12,
    title: "New Ransomware Campaign Targets Healthcare",
    excerpt:
      "Cybersecurity experts warn of coordinated attacks on medical facilities globally.",
    categories: ["Security", "Healthcare"],
    date: "Mar 4, 2024",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    content: "Cybersecurity researchers have identified a coordinated ransomware campaign specifically targeting healthcare facilities worldwide. These attacks are particularly concerning because they threaten patient safety and care delivery. Healthcare organizations are implementing enhanced security measures in response.\n\nRansomware attacks on hospitals are especially dangerous because they can disrupt critical patient care systems. Attackers demand ransom payments in exchange for restoring system access. Some facilities have had to divert emergency cases or postpone surgeries due to ransomware incidents.\n\nDefending against these attacks requires multiple layers of security: robust backups, network segmentation, staff training, and incident response plans. International cooperation between cybersecurity agencies and healthcare organizations is essential for combating this threat.",
  },
  {
    id: 13,
    title: "Robotics Revolution in Manufacturing",
    excerpt:
      "Advanced robotic systems increase productivity while creating new job opportunities.",
    categories: ["Technology", "Business"],
    date: "Mar 3, 2024",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1461749280684-ddefd3083d60?w=800&q=80",
    content: "Manufacturing is experiencing a robotics revolution that's transforming production processes. Advanced robots equipped with artificial intelligence are performing increasingly complex tasks, improving efficiency and precision while reducing errors.\n\nContrary to fears about job displacement, the robotics revolution is creating new employment opportunities. Workers are transitioning to roles that involve programming, maintaining, and overseeing robotic systems. Training programs are preparing the workforce for these new positions.\n\nRobotic automation is making manufacturing more competitive globally and enabling companies to reshore production. The combination of human workers and robotic systems creates the most efficient and flexible manufacturing operations.",
  },
  {
    id: 14,
    title: "Global Plastic Ban Takes Effect",
    excerpt:
      "International agreement on single-use plastics begins transformation of consumer habits.",
    categories: ["Environment"],
    date: "Mar 2, 2024",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=800&q=80",
    content: "A landmark international agreement banning single-use plastics has come into effect, marking a major environmental milestone. This agreement represents the commitment of nations worldwide to reduce plastic pollution and protect marine ecosystems.\n\nThe ban covers items like plastic bags, straws, and disposable utensils. Companies are innovating to develop alternatives using biodegradable materials and reusable systems. While implementation presents challenges, the overall trajectory is toward a more sustainable approach to packaging and consumption.\n\nConsumers are adapting their habits, choosing reusable alternatives and supporting companies with sustainable practices. This shift requires coordination across industries but offers significant environmental benefits.",
  },
  {
    id: 15,
    title: "Gene Therapy Approved for Rare Disease",
    excerpt:
      "Regulatory agencies green-light innovative treatment offering hope to thousands.",
    categories: ["Healthcare", "Science"],
    date: "Mar 1, 2024",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80",
    content: "A breakthrough gene therapy has received regulatory approval for treating a rare genetic disease. This approval represents a major advancement in personalized medicine and offers hope to patients with previously untreatable conditions.\n\nGene therapy works by introducing functional genes into a patient's cells to correct genetic defects. The approach is highly personalized, tailored to each patient's specific genetic makeup. Clinical trials demonstrated significant clinical benefits with manageable side effects.\n\nWhile gene therapy is currently expensive, it offers the potential for permanent cures rather than lifelong symptom management. As the field matures and more therapies are approved, costs are expected to decrease. This approval paves the way for treating additional genetic diseases.",
  },
  {
    id: 16,
    title: "Mars Rover Discovers Water Deposits",
    excerpt:
      "New findings suggest significant subsurface water resources on the Red Planet.",
    categories: ["Science", "Technology"],
    date: "Feb 28, 2024",
    readTime: "9 min read",
    image: "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=800&q=80",
    content: "The latest Mars rover has made a significant discovery: evidence of substantial water deposits beneath the Martian surface. This finding has major implications for future human exploration and settlement of the Red Planet.\n\nWater is essential for human survival and can also be broken down into hydrogen and oxygen for fuel. The presence of accessible water resources significantly improves the feasibility of sustained human missions to Mars. The discovery also suggests that Mars may have been more habitable in the past.\n\nThis finding energizes plans for Mars exploration and opens new scientific questions about Mars' geological history. Future missions will focus on mapping water resources and developing technologies to extract and use them.",
  },
  {
    id: 17,
    title: "Fintech Innovation Disrupts Banking",
    excerpt:
      "Blockchain-based platforms challenge traditional financial institutions worldwide.",
    categories: ["Business", "Technology"],
    date: "Feb 27, 2024",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1559163499-641db6c183f8?w=800&q=80",
    content: "Financial technology continues to disrupt traditional banking with innovative blockchain-based platforms. These new systems offer faster transactions, lower fees, and greater accessibility compared to conventional banks.\n\nDecentralized finance (DeFi) platforms allow users to borrow, lend, and trade without intermediaries. Cryptocurrency adoption is increasing, and stablecoins are being developed to reduce volatility. Traditional banks are responding by integrating blockchain technology and digital asset services.\n\nWhile regulatory frameworks are still evolving, the shift toward digital finance is inevitable. The combination of traditional banking infrastructure with fintech innovation creates opportunities for more efficient, inclusive financial systems.",
  },
  {
    id: 18,
    title: "Zero-Day Vulnerability Found in Popular Software",
    excerpt:
      "Security researchers discover critical flaw affecting millions of users globally.",
    categories: ["Security", "Technology"],
    date: "Feb 26, 2024",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1526374965328-7f5ae4e8e49e?w=800&q=80",
    content: "Security researchers have discovered a zero-day vulnerability in widely-used software that could potentially affect millions of users. A zero-day refers to a flaw unknown to the software developer, giving attackers an advantage.\n\nThe software company has been notified and is working urgently on a patch. In the meantime, security experts recommend users take precautions and enable additional security features if available. This incident highlights the importance of regular security updates.\n\nZero-day vulnerabilities are particularly dangerous because they can be exploited before fixes are available. Security researchers play a crucial role in identifying these flaws responsibly and helping developers fix them quickly.",
  },
  {
    id: 19,
    title: "5G Networks Expand to Rural Areas",
    excerpt:
      "Telecommunications companies bridge digital divide with next-generation connectivity.",
    categories: ["Technology", "Business"],
    date: "Feb 25, 2024",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1642492415195-af95e1c3a9fa?w=800&q=80",
    content: "5G network expansion is reaching rural areas, bringing high-speed internet connectivity to underserved communities. This expansion is bridging the digital divide and enabling rural areas to participate fully in the digital economy.\n\n5G offers significantly faster speeds and lower latency compared to previous generations. This enables new applications like remote surgery, autonomous vehicles, and immersive virtual reality. Rural communities can now access the same digital services as urban centers.\n\nInvestment in rural 5G infrastructure is driven by both government initiatives and private companies. This expansion promises to stimulate economic development in rural areas and improve quality of life.",
  },
  {
    id: 20,
    title: "Sustainable Farming Increases Crop Yields",
    excerpt:
      "Innovative agricultural techniques reduce environmental impact while boosting production.",
    categories: ["Environment", "Science"],
    date: "Feb 24, 2024",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=800&q=80",
    content: "Agricultural innovation is proving that sustainable farming practices can increase crop yields while reducing environmental impact. Techniques like precision agriculture, crop rotation, and conservation tillage are showing promising results.\n\nFarmers are using data analytics and IoT sensors to optimize irrigation, fertilizer use, and pest management. These techniques reduce chemical inputs while maintaining or improving productivity. Soil health is being restored through sustainable practices.\n\nSustainable agriculture is not just better for the environment - it's economically advantageous for farmers. Reduced input costs and premium pricing for sustainable products improve profit margins. This approach is increasingly recognized as essential for feeding a growing global population sustainably.",
  },
  {
    id: 21,
    title: "Mental Health Tech Platforms Gain Adoption",
    excerpt:
      "Digital wellness solutions make therapy and counseling more accessible than ever.",
    categories: ["Healthcare", "Technology"],
    date: "Feb 23, 2024",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80",
    content: "Mental health technology platforms are transforming access to therapy and counseling services. Digital solutions make mental health support more accessible, affordable, and convenient for people worldwide.\n\nThese platforms offer various services: online therapy with licensed professionals, AI-powered mental health assistants, meditation and mindfulness apps, and peer support communities. Users can access support from the comfort of their homes, removing barriers like transportation and stigma.\n\nWhile digital mental health cannot replace in-person care for all situations, it significantly extends mental health services to underserved populations. The combination of professional care and digital tools creates comprehensive mental health solutions.",
  },
];

function StoryCard({ story }: { story: NewsStory }) {
  return (
    <Link to={`/story/${story.id}`}>
      <article className="group cursor-pointer">
        <div className="relative overflow-hidden rounded-lg bg-gray-200 h-48 sm:h-56 mb-4">
          <img
            src={story.image}
            alt={story.title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
        </div>
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            {story.categories.map((cat) => (
              <span
                key={cat}
                className="text-xs font-semibold text-primary uppercase tracking-wider"
              >
                {cat}
              </span>
            ))}
          </div>
          <h3 className="font-bold text-lg sm:text-xl text-gray-900 line-clamp-2 group-hover:text-primary transition-colors">
            {story.title}
          </h3>
          <p className="text-sm sm:text-base text-gray-600 line-clamp-2">
            {story.excerpt}
          </p>
          <p className="text-xs text-gray-400 pt-2">{story.date}</p>
        </div>
      </article>
    </Link>
  );
}

function FeaturedStory({ story }: { story: NewsStory }) {
  return (
    <Link to={`/story/${story.id}`}>
      <article className="group cursor-pointer mb-12 sm:mb-16">
        <div className="relative overflow-hidden rounded-lg bg-gray-200 h-80 sm:h-96 md:h-[28rem] mb-6">
          <img
            src={story.image}
            alt={story.title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300" />
        </div>
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            {story.categories.map((cat) => (
              <span
                key={cat}
                className="text-xs font-bold text-primary uppercase tracking-widest"
              >
                {cat}
              </span>
            ))}
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 leading-tight group-hover:text-primary transition-colors">
            {story.title}
          </h2>
          <p className="text-base sm:text-lg text-gray-700 max-w-2xl">
            {story.excerpt}
          </p>
          <div className="flex items-center gap-2 text-primary font-semibold pt-2 group-hover:gap-4 transition-all">
            <span>Read Story</span>
            <ArrowRight className="w-5 h-5" />
          </div>
          <p className="text-sm text-gray-400 pt-2">{story.date}</p>
        </div>
      </article>
    </Link>
  );
}

function Pagination({
  currentPage,
  totalPages,
}: {
  currentPage: number;
  totalPages: number;
}) {
  const [, setSearchParams] = useSearchParams();

  const handlePageChange = (page: number) => {
    setSearchParams({ page: page.toString() });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="flex items-center justify-center gap-2 mt-12 sm:mt-16 flex-wrap">
      <button
        onClick={() => handlePageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        <ChevronLeft className="w-5 h-5" />
        <span className="hidden sm:inline">Previous</span>
      </button>

      <div className="flex gap-1 flex-wrap justify-center">
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <button
            key={page}
            onClick={() => handlePageChange(page)}
            className={`w-10 h-10 rounded-lg font-semibold transition-colors ${
              currentPage === page
                ? "bg-primary text-white"
                : "border border-gray-200 text-gray-700 hover:bg-gray-50"
            }`}
          >
            {page}
          </button>
        ))}
      </div>

      <button
        onClick={() => handlePageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        <span className="hidden sm:inline">Next</span>
        <ChevronRight className="w-5 h-5" />
      </button>
    </div>
  );
}

export { newsStories };

export default function Index() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get("search") || "");
  const selectedCategoriesParam = searchParams.get("categories") || "";
  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    selectedCategoriesParam ? selectedCategoriesParam.split(",") : []
  );
  const currentPage = parseInt(searchParams.get("page") || "1", 10);

  const featuredStory = newsStories.find((s) => s.featured);
  const regularStories = newsStories.filter((s) => !s.featured);

  // Get unique categories with their story counts
  const categoriesWithCounts = useMemo(() => {
    const counts: { [key: string]: number } = {};
    newsStories.forEach((story) => {
      story.categories.forEach((cat) => {
        counts[cat] = (counts[cat] || 0) + 1;
      });
    });

    return Object.entries(counts)
      .sort(([, countA], [, countB]) => countB - countA)
      .map(([category, count]) => ({ category, count }));
  }, []);

  // Filter stories based on search and categories
  const filteredStories = useMemo(() => {
    let filtered = regularStories;

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (story) =>
          story.title.toLowerCase().includes(query) ||
          story.excerpt.toLowerCase().includes(query)
      );
    }

    if (selectedCategories.length > 0) {
      filtered = filtered.filter((story) =>
        selectedCategories.some((cat) => story.categories.includes(cat))
      );
    }

    return filtered;
  }, [searchQuery, selectedCategories, regularStories]);

  // Pagination
  const storiesPerPage = 12;
  const totalPages = Math.ceil(filteredStories.length / storiesPerPage);

  let pagesToDisplay: NewsStory[] = [];
  let showFeatured = false;

  if (currentPage === 1 && !searchQuery && selectedCategories.length === 0) {
    showFeatured = true;
    pagesToDisplay = filteredStories.slice(0, storiesPerPage);
  } else {
    const startIndex = (currentPage - 1) * storiesPerPage;
    pagesToDisplay = filteredStories.slice(startIndex, startIndex + storiesPerPage);
  }

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setSearchParams({ page: "1" });
  };

  const handleCategoryClick = (category: string) => {
    let newCategories: string[];
    if (selectedCategories.includes(category)) {
      newCategories = selectedCategories.filter((c) => c !== category);
    } else {
      newCategories = [...selectedCategories, category];
    }
    setSelectedCategories(newCategories);
    const categoryParam = newCategories.length > 0 ? newCategories.join(",") : "";
    setSearchParams({ page: "1", ...(categoryParam && { categories: categoryParam }) });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-100 sticky top-0 z-50 bg-white/95 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="flex items-center justify-between gap-4 mb-4">
            <Link to="/" className="flex items-center gap-2 group">
              <Newspaper className="w-7 h-7 text-primary group-hover:scale-110 transition-transform" />
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 group-hover:text-primary transition-colors">
                The Daily Brief
              </h1>
            </Link>
            <Link
              to="/categories"
              className="inline-flex items-center gap-2 text-primary hover:text-blue-700 font-semibold transition-colors text-sm"
            >
              <Tag className="w-4 h-4" />
              <span className="hidden sm:inline">All Categories</span>
            </Link>
          </div>

          {/* Search Bar */}
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search stories..."
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
            />
          </div>

          {/* Categories */}
          <div className="flex flex-wrap gap-2 overflow-x-auto pb-2">
            {categoriesWithCounts.map(({ category, count }) => (
              <button
                key={category}
                onClick={() => handleCategoryClick(category)}
                className={`px-3 py-1 rounded-full text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                  selectedCategories.includes(category)
                    ? "bg-primary text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {category} <span className="ml-1 opacity-75">({count})</span>
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        {/* Featured Story - Only on page 1 with no filters */}
        {showFeatured && featuredStory && <FeaturedStory story={featuredStory} />}

        {/* No Results Message */}
        {pagesToDisplay.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No stories found</p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategories([]);
                setSearchParams({ page: "1" });
              }}
              className="mt-4 px-4 py-2 bg-primary text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Clear filters
            </button>
          </div>
        )}

        {/* News Grid */}
        {pagesToDisplay.length > 0 && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
              {pagesToDisplay.map((story) => (
                <StoryCard key={story.id} story={story} />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <Pagination currentPage={currentPage} totalPages={totalPages} />
            )}
          </>
        )}

        {/* Footer CTA */}
        <div className="mt-16 sm:mt-20 pt-12 sm:pt-16 border-t border-gray-100">
          <div className="text-center">
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3">
              Never miss a story
            </h3>
            <p className="text-gray-600 mb-6 max-w-md mx-auto">
              Subscribe to our newsletter for daily updates straight to your inbox
            </p>
            <button className="inline-flex items-center gap-2 bg-primary text-white px-6 sm:px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
