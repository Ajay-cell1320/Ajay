import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Rahul Sharma",
    role: "B.Ed Student",
    content: "StudyHub Pro has been a lifesaver for my B.Ed preparation. The lesson plans are top-notch and completely free!",
    avatar: "RS"
  },
  {
    name: "Priya Patel",
    role: "UGC NET Aspirant",
    content: "The PDF merge and compress tools are so fast! I use them daily for my assignments. Highly recommended.",
    avatar: "PP"
  },
  {
    name: "Ankit Verma",
    role: "Competitive Exam Aspirant",
    content: "Clean UI and high-quality notes. This is the best resource I've found for previous year papers.",
    avatar: "AV"
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-display font-black mb-4">What Our <span className="text-primary">Students Say</span></h2>
        <p className="text-slate-500">Join thousands of students who are achieving their goals with StudyHub Pro.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass p-8 rounded-[32px] relative"
          >
            <Quote className="absolute top-6 right-8 w-12 h-12 text-primary/10" />
            <div className="flex gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-primary text-primary" />
              ))}
            </div>
            <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed italic">
              "{t.content}"
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center text-white font-bold">
                {t.avatar}
              </div>
              <div>
                <h4 className="font-bold">{t.name}</h4>
                <p className="text-xs text-slate-500">{t.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
