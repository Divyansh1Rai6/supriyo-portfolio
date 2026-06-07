import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';
import { Card, CardContent } from '../ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '../ui/carousel';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { testimonials } from '../../../lib/supriyo-data';

const testimonialImages: Record<string, string> = {
  'business executive director': 'https://images.unsplash.com/photo-1704655295066-681e61ecca6b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGV4ZWN1dGl2ZSUyMGRpcmVjdG9yJTIwb2ZmaWNlfGVufDF8fHx8MTc4MDc1OTY1N3ww&ixlib=rb-4.1.0&q=80&w=1080',
  'indian business entrepreneur': 'https://images.unsplash.com/photo-1659353220482-554773c2f7fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBidXNpbmVzcyUyMGVudHJlcHJlbmV1cnxlbnwxfHx8fDE3ODA3NTk2NTd8MA&ixlib=rb-4.1.0&q=80&w=1080',
  'indian businesswoman professional': 'https://images.unsplash.com/photo-1637589267610-6c66fc2a086b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBidXNpbmVzc3dvbWFuJTIwcHJvZmVzc2lvbmFsfGVufDF8fHx8MTc4MDc1OTY1N3ww&ixlib=rb-4.1.0&q=80&w=1080',
  'indian technical manager': 'https://images.unsplash.com/photo-1659353588615-daca46eab6cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB0ZWNobmljYWwlMjBtYW5hZ2VyJTIwZW5naW5lZXJ8ZW58MXx8fHwxNzgwNzU5NjYwfDA&ixlib=rb-4.1.0&q=80&w=1080',
  'young indian entrepreneur': 'https://images.unsplash.com/photo-1729157659487-00269da1b528?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMGluZGlhbiUyMGVudHJlcHJlbmV1ciUyMGJ1c2luZXNzbWFufGVufDF8fHx8MTc4MDc1OTY2MHww&ixlib=rb-4.1.0&q=80&w=1080',
};

export default function Testimonials() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">Client Testimonials</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#1a237e] to-[#ff8f00] mx-auto mb-6" />
          <p className="text-muted-foreground max-w-2xl mx-auto">
            What clients say about working with me
          </p>
        </motion.div>

        {/* Testimonials Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto"
        >
          <Carousel
            opts={{
              align: 'start',
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {testimonials.map((testimonial) => (
                <CarouselItem key={testimonial.id} className="md:basis-1/2 lg:basis-1/2">
                  <Card className="h-full border-[#ff8f00]/20 hover:border-[#ff8f00] transition-colors">
                    <CardContent className="pt-6 flex flex-col h-full">
                      {/* Quote Icon */}
                      <div className="mb-4">
                        <Quote className="w-10 h-10 text-[#ff8f00]/20" />
                      </div>

                      {/* Rating */}
                      <div className="flex gap-1 mb-4">
                        {Array.from({ length: testimonial.rating }).map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-[#ff8f00] text-[#ff8f00]" />
                        ))}
                      </div>

                      {/* Testimonial Text */}
                      <p className="text-sm text-muted-foreground mb-4 flex-1 leading-relaxed">
                        "{testimonial.text}"
                      </p>

                      {/* Project Reference */}
                      <div className="text-xs text-[#ff8f00] mb-4 font-medium">
                        Project: {testimonial.project}
                      </div>

                      {/* Client Info */}
                      <div className="flex items-center gap-4 pt-4 border-t border-border">
                        <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                          <ImageWithFallback
                            src={testimonialImages[testimonial.image]}
                            alt={testimonial.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <div className="font-semibold text-sm">{testimonial.name}</div>
                          <div className="text-xs text-muted-foreground">
                            {testimonial.designation}
                          </div>
                          <div className="text-xs text-[#ff8f00]">{testimonial.company}</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex" />
            <CarouselNext className="hidden md:flex" />
          </Carousel>
        </motion.div>
      </div>
    </section>
  );
}
