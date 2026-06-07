import { useParams, Link, useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { ArrowLeft, Clock, Calendar, Tag, Share2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Card, CardContent } from '../components/ui/card';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { blogPosts } from '../../lib/supriyo-data';
import { toast } from 'sonner';

export default function BlogPost() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Article Not Found</h1>
          <p className="text-muted-foreground mb-8">The article you're looking for doesn't exist.</p>
          <Button asChild>
            <Link to="/blog">
              <ArrowLeft className="mr-2 w-4 h-4" />
              Back to Blog
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: post.title,
        text: post.excerpt,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied to clipboard!');
    }
  };

  const relatedPosts = blogPosts
    .filter((p) => p.id !== post.id && p.category === post.category)
    .slice(0, 3);

  return (
    <div className="pt-20">
      {/* Header */}
      <section className="py-8 border-b border-border">
        <div className="container mx-auto px-4 lg:px-8">
          <Button variant="ghost" onClick={() => navigate('/blog')} className="mb-4">
            <ArrowLeft className="mr-2 w-4 h-4" />
            Back to Blog
          </Button>
        </div>
      </section>

      {/* Article */}
      <article className="py-12">
        <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
          {/* Meta Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6"
          >
            <Badge className="bg-[#1a237e] text-white hover:bg-[#1a237e]/90 mb-4">
              {post.category}
            </Badge>
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                {new Date(post.publishDate).toLocaleDateString('en-US', {
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {post.readTime}
              </div>
              <span>By {post.author}</span>
            </div>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight"
          >
            {post.title}
          </motion.h1>

          {/* Excerpt */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground mb-8 leading-relaxed"
          >
            {post.excerpt}
          </motion.p>

          {/* Featured Image */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="aspect-video rounded-xl overflow-hidden mb-8"
          >
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1773186315172-69ab90f9bae3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwbWFudWZhY3R1cmluZyUyMGZhY2lsaXR5JTIwbW9kZXJufGVufDF8fHx8MTc4MDc1OTY1Nnww&ixlib=rb-4.1.0&q=80&w=1080"
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Article Content (Mock) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="prose prose-lg max-w-none mb-8"
          >
            <div className="space-y-6 text-muted-foreground">
              <p>
                This is a sample blog post demonstrating the layout and design. In a production environment,
                this would be replaced with actual MDX content loaded from markdown files.
              </p>
              <p>
                The blog system is designed to support rich content including headings, lists, code blocks,
                images, and more. You can integrate MDX to create dynamic, interactive blog posts with
                embedded React components.
              </p>
              <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">Key Takeaways</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>Understanding market dynamics is crucial for rubber manufacturing success</li>
                <li>Proper planning and DPR preparation saves costs and time</li>
                <li>Quality systems should be implemented from day one</li>
                <li>Continuous optimization leads to better margins and competitiveness</li>
              </ul>
              <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">Conclusion</h2>
              <p>
                Success in rubber manufacturing requires a combination of technical expertise, business
                acumen, and strategic planning. Working with experienced consultants can significantly
                improve your chances of success.
              </p>
            </div>
          </motion.div>

          {/* Tags */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-wrap gap-2 mb-8"
          >
            {post.tags.map((tag) => (
              <Badge key={tag} variant="outline" className="border-[#ff8f00] text-[#ff8f00]">
                <Tag className="w-3 h-3 mr-1" />
                {tag}
              </Badge>
            ))}
          </motion.div>

          {/* Share Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="border-t border-b border-border py-6 mb-12"
          >
            <Button onClick={handleShare} variant="outline" size="lg">
              <Share2 className="mr-2 w-4 h-4" />
              Share This Article
            </Button>
          </motion.div>

          {/* Author Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <Card className="bg-gradient-to-br from-[#1a237e] to-[#ff8f00] text-white">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-2">About the Author</h3>
                <p className="text-sm opacity-90 mb-4">
                  {post.author} is a Rubber Technologist from IIT Kharagpur with extensive experience
                  in rubber manufacturing consulting, factory setup, and process optimization.
                </p>
                <Button
                  asChild
                  variant="secondary"
                  className="bg-white text-[#1a237e] hover:bg-white/90"
                >
                  <Link to="/#contact">Get in Touch</Link>
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </article>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">Related Articles</h2>
            <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {relatedPosts.map((relatedPost) => (
                <Card
                  key={relatedPost.id}
                  className="border-[#ff8f00]/20 hover:border-[#ff8f00] transition-all hover:shadow-lg"
                >
                  <CardContent className="pt-6">
                    <Badge className="bg-[#1a237e] text-white hover:bg-[#1a237e]/90 mb-3">
                      {relatedPost.category}
                    </Badge>
                    <h3 className="font-bold mb-2 line-clamp-2">{relatedPost.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                      {relatedPost.excerpt}
                    </p>
                    <Button asChild variant="ghost" size="sm" className="text-[#ff8f00] px-0">
                      <Link to={`/blog/${relatedPost.slug}`}>
                        Read More
                        <ArrowLeft className="ml-2 w-4 h-4 rotate-180" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
