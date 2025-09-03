import { Card } from "@/components/ui/card";

const steps = [
  {
    step: "1",
    title: "Upload Your Photo",
    description: "Drag and drop your image or click to browse. Supports JPEG, PNG, WebP, and GIF formats up to 50MB.",
    icon: "📸"
  },
  {
    step: "2", 
    title: "Choose Your Style",
    description: "Select between Classic mode for vibrant colors or Accessibility mode for enhanced contrast. Toggle reverse effects.",
    icon: "🎨"
  },
  {
    step: "3",
    title: "Preview in Real-Time", 
    description: "Watch your photo transform instantly with our advanced WebGL processing. No waiting, no server uploads.",
    icon: "⚡"
  },
  {
    step: "4",
    title: "Download & Share",
    description: "Download your high-quality duotone image as PNG. Share on social media or use in your creative projects.",
    icon: "💾"
  }
];

const HowItWorksSection = () => {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">How It Works</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Transform your photos into stunning duotone artworks in just four simple steps. 
            No technical expertise required – our intuitive interface guides you through the process.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {steps.map((step, index) => (
            <Card key={index} className="p-6 text-center relative overflow-hidden">
              <div className="absolute -top-2 -right-2 w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <span className="text-primary font-bold text-lg">{step.step}</span>
              </div>
              
              <div className="text-4xl mb-4">{step.icon}</div>
              <h3 className="font-semibold mb-3 text-lg">{step.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {step.description}
              </p>
            </Card>
          ))}
        </div>

        <div className="bg-gradient-to-r from-pink-100 to-green-100 rounded-xl p-8 text-center">
          <h3 className="text-2xl font-bold mb-4">Ready to Get Started?</h3>
          <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
            Join thousands of photographers and creators who trust Brave Pink Hero Green 1312 
            for their duotone editing needs. Your privacy is protected, your results are professional.
          </p>
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-semibold"
          >
            Start Editing Now
            <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;