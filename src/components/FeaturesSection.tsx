import { Card } from "@/components/ui/card";

const features = [
  {
    icon: "🔒",
    title: "100% Privacy Protected",
    description: "All photo processing happens locally in your browser. Your images never leave your device, ensuring complete privacy and data security."
  },
  {
    icon: "⚡",
    title: "Lightning Fast Processing",
    description: "Advanced WebGL technology provides real-time image processing. See your duotone effects applied instantly as you make adjustments."
  },
  {
    icon: "🎨",
    title: "Professional Quality Results",
    description: "Studio-grade duotone algorithms produce high-quality results comparable to expensive desktop photo editing software."
  },
  {
    icon: "📱",
    title: "Mobile Optimized",
    description: "Responsive design works seamlessly across all devices. Edit photos on desktop, tablet, or smartphone with touch-friendly controls."
  },
  {
    icon: "🌈",
    title: "Accessibility Focused",
    description: "Multiple viewing modes including enhanced contrast options for users with color vision differences. Design that works for everyone."
  },
  {
    icon: "🆓",
    title: "Completely Free",
    description: "Full-featured photo editor with no hidden costs, premium tiers, or usage limits. Professional tools accessible to everyone."
  }
];

const FeaturesSection = () => {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Why Choose Our Duotone Editor?</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Experience the perfect blend of privacy, performance, and professional-quality results. 
            Transform your photos with confidence knowing your data stays secure.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="p-6 text-center hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="font-semibold mb-3 text-lg">{feature.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;