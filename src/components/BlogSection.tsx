import { Card } from "@/components/ui/card";

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
}

const blogPosts: BlogPost[] = [
  {
    id: "creative-photo-effects-tutorials",
    title: "Creative Photo Effects Tutorials: Advanced Editing Techniques",
    excerpt: "Master advanced photo effects and creative editing techniques. Step-by-step tutorials for filters, overlays, textures, and artistic transformations using modern editing tools.",
    date: "December 4, 2024",
    readTime: "15 min read",
    category: "Tutorials"
  },
  {
    id: "digital-art-color-trends-2025",
    title: "Digital Art Color Trends 2025: Pink-Green Aesthetics and Beyond",
    excerpt: "Explore the revolutionary color trends transforming digital art in 2025. From pink-green duotone harmonies to sustainable design palettes and AI-powered color generation.",
    date: "December 4, 2024",
    readTime: "14 min read",
    category: "Digital Art"
  },
  {
    id: "mastering-mobile-duotone-photography",
    title: "Mastering Mobile Duotone Photography: Professional Tips",
    excerpt: "Master mobile duotone photography with professional techniques. Learn composition, lighting, and editing tips to create stunning pink-green duotone effects with your smartphone.",
    date: "December 4, 2024",
    readTime: "12 min read",
    category: "Mobile Photography"
  },
  {
    id: "complete-guide-duotone-photography",
    title: "The Complete Guide to Duotone Photography Techniques",
    excerpt: "Discover the history and techniques behind duotone photography, from analog darkroom methods to modern digital approaches. Create striking visual narratives with two colors.",
    date: "December 3, 2024",
    readTime: "8 min read",
    category: "Photography"
  }
];

const BlogSection = () => {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Latest from Our Blog</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Discover photography tips, design insights, and the latest in privacy-focused photo editing technology.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {blogPosts.map((post) => (
            <Card key={post.id} className="p-6 hover:shadow-lg transition-shadow">
              <div className="mb-3">
                <span className="inline-block px-2 py-1 text-xs bg-primary/10 text-primary rounded-full">
                  {post.category}
                </span>
              </div>
              
              <h3 className="font-semibold mb-2 text-lg leading-tight">
                <a href={`/blog/${post.id}.html`} className="hover:text-primary transition-colors">
                  {post.title}
                </a>
              </h3>
              
              <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                {post.excerpt}
              </p>
              
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>{post.date}</span>
                <span>{post.readTime}</span>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <a 
            href="/blog" 
            className="inline-flex items-center px-6 py-3 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
          >
            View All Posts
            <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default BlogSection;