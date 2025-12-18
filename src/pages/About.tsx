import Link from 'next/link';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Leaf, Heart, Users, MapPin, ArrowRight, Award, TrendingUp, Globe, CheckCircle2 } from 'lucide-react';

export default function About() {
  return (
    <Layout>
      {/* Hero */}
      <section className="bg-gradient-to-br from-fresh-light via-background to-lemon-light py-20">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-4">
                About Lumbini Fresh Bites
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
                Fresh from the Heart of <span className="text-primary">Lumbini</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                We are a family-owned organic farm and market, dedicated to bringing the freshest 
                produce from local Lumbini farms directly to your table. Our mission is to promote 
                healthy eating while supporting local farmers and building a sustainable future.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/products">
                  <Button className="btn-primary">
                    Shop Our Products
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button variant="outline">
                    Get in Touch
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative group">
              <div className="absolute -inset-2 bg-gradient-to-r from-primary to-yellow-400 rounded-3xl opacity-20 group-hover:opacity-30 transition duration-500 blur-lg"></div>
              <img
                src="https://images.unsplash.com/photo-1500076656116-558758c991c1?w=600&h=400&fit=crop"
                alt="Organic farm in Lumbini"
                className="rounded-3xl shadow-lg relative"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-muted">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="section-title mb-4">Our Core Values</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              These values guide every decision we make and every product we deliver
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            <Card className="bg-card p-8 rounded-2xl shadow-card text-center hover:shadow-lg hover:-translate-y-1 transition duration-300">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Leaf className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3">100% Organic</h3>
              <p className="text-muted-foreground text-sm">
                All our products are grown without pesticides or harmful chemicals. We believe in natural farming methods.
              </p>
            </Card>
            <Card className="bg-card p-8 rounded-2xl shadow-card text-center hover:shadow-lg hover:-translate-y-1 transition duration-300">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3">Farm Fresh</h3>
              <p className="text-muted-foreground text-sm">
                From harvest to your doorstep within hours. Maximum freshness through direct sourcing from local farms.
              </p>
            </Card>
            <Card className="bg-card p-8 rounded-2xl shadow-card text-center hover:shadow-lg hover:-translate-y-1 transition duration-300">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3">Supporting Local</h3>
              <p className="text-muted-foreground text-sm">
                We partner with 50+ local farmers, helping them get fair prices while supporting the local economy.
              </p>
            </Card>
            <Card className="bg-card p-8 rounded-2xl shadow-card text-center hover:shadow-lg hover:-translate-y-1 transition duration-300">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3">Sustainable</h3>
              <p className="text-muted-foreground text-sm">
                Environmental responsibility is central to our operations. We minimize waste and promote eco-friendly practices.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 bg-background">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <img
                src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=600&h=400&fit=crop"
                alt="Fresh organic vegetables"
                className="rounded-3xl shadow-lg"
              />
            </div>
            <div className="order-1 lg:order-2">
              <div className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-4">
                Our Journey
              </div>
              <h2 className="section-title mb-6">How It All Started</h2>
              <div className="space-y-4 text-muted-foreground">
                <p className="leading-relaxed">
                  Lumbini Fresh Bites started in 2020 with a simple yet powerful idea: make fresh, organic 
                  produce accessible to everyone in Lumbini Province. What began as a small 
                  family farm has grown into a vibrant community of farmers, all committed to organic 
                  and sustainable farming practices.
                </p>
                <p className="leading-relaxed">
                  We specialize in citrus fruits, particularly lemons and lemon plants, which 
                  thrive beautifully in our region's climate. Our lemon trees are grown with meticulous care, 
                  and we also offer saplings for those who want to grow their own organic lemons at home.
                </p>
                <p className="leading-relaxed">
                  Today, we proudly serve hundreds of families across Lumbini Province, delivering fresh 
                  fruits, vegetables, and organic products right to their doorsteps. Our cash-on-delivery 
                  service makes it easy and accessible for everyone to experience the goodness of farm-fresh produce.
                </p>
              </div>
              <Link href="/products">
                <Button className="btn-primary mt-6">
                  Explore Our Products
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-gradient-to-r from-primary/5 to-yellow-400/5">
        <div className="container-custom">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">50+</div>
              <p className="text-muted-foreground font-medium">Local Farmers</p>
              <p className="text-sm text-muted-foreground">Supporting Lumbini families</p>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">5000+</div>
              <p className="text-muted-foreground font-medium">Happy Customers</p>
              <p className="text-sm text-muted-foreground">Across Lumbini Province</p>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">100%</div>
              <p className="text-muted-foreground font-medium">Organic Products</p>
              <p className="text-sm text-muted-foreground">No chemicals or pesticides</p>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">24h</div>
              <p className="text-muted-foreground font-medium">Farm to Doorstep</p>
              <p className="text-sm text-muted-foreground">Maximum freshness guaranteed</p>
            </div>
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="py-20 bg-accent">
        <div className="container-custom text-center">
          <div className="max-w-2xl mx-auto">
            <MapPin className="h-12 w-12 text-primary mx-auto mb-4" />
            <h2 className="section-title mb-4">Proudly Serving Lumbini Province</h2>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              We currently deliver to all districts within Lumbini Province including 
              Rupandehi, Kapilvastu, Palpa, Dang, Banke, and more. Same-day delivery 
              is available in select areas. Our commitment is to bring farm-fresh organic 
              produce to every corner of our beautiful province.
            </p>
            <Link href="/delivery">
              <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                View Delivery Areas
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Team/Testimonial */}
      <section className="py-20 bg-background">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="section-title mb-4">Why Choose Lumbini Fresh Bites?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              What sets us apart from the rest
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0 mt-1">
                <CheckCircle2 className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-bold mb-2">Direct from Farmers</h3>
                <p className="text-muted-foreground text-sm">
                  We eliminate middlemen to ensure you get the best prices and fresher products
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0 mt-1">
                <CheckCircle2 className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-bold mb-2">Fair Pricing</h3>
                <p className="text-muted-foreground text-sm">
                  We offer competitive prices while ensuring farmers receive fair compensation
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0 mt-1">
                <CheckCircle2 className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-bold mb-2">Cash on Delivery</h3>
                <p className="text-muted-foreground text-sm">
                  Easy payment options with no prepayment required. Pay when your order arrives
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0 mt-1">
                <CheckCircle2 className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-bold mb-2">Certified Organic</h3>
                <p className="text-muted-foreground text-sm">
                  All products meet strict organic farming standards with zero synthetic additives
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0 mt-1">
                <CheckCircle2 className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-bold mb-2">Wide Selection</h3>
                <p className="text-muted-foreground text-sm">
                  From fresh vegetables and fruits to lemon saplings and specialty organic items
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0 mt-1">
                <CheckCircle2 className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-bold mb-2">Excellent Service</h3>
                <p className="text-muted-foreground text-sm">
                  Responsive customer support available via phone, WhatsApp, and email
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
