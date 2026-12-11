import React from 'react';
import ScrollReveal from './ScrollReveal';
import Title from './Title';

const Testimonial = () => {
  const quotes = [
    {
      name: 'Rohan Deshmukh',
      role: 'Software Engineer, Pune',
      text: 'The ATS audit pointed out four missing infrastructure keywords from the job post. Adding them took two minutes and got me past the initial screen.',
    },
    {
      name: 'Meera Nair',
      role: 'Final-year CS Student, Kochi',
      text: 'Having a matching cover letter generated directly from my resume saved hours during campus placements, and the A4 print layout never breaks across pages.',
    },
    {
      name: 'Siddharth Rao',
      role: 'Frontend Developer, Bengaluru',
      text: 'Exporting clean .tex source alongside a clickable PDF is rare. I can tweak spacing in Overleaf or print straight from the browser.',
    },
    {
      name: 'Kavya Sharma',
      role: 'Product Analyst, Gurugram',
      text: 'No cluttered dashboards or surprise paywalls at download. You edit on the left, see the exact A4 sheet on the right, and save as PDF.',
    },
  ];

  return (
    <section
      id="testimonials"
      className="w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-20 border-t border-stone-200/80 scroll-mt-12"
    >
      <ScrollReveal>
        <Title
          title="From people applying every week"
          description="How engineers and graduates use ResumeFit for resumes, ATS checks, and cover letters."
        />
      </ScrollReveal>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
        {quotes.map((item, idx) => (
          <ScrollReveal key={item.name} delay={idx * 60}>
            <figure className="h-full bg-white border border-stone-200/90 rounded-xl p-6 flex flex-col justify-between gap-4">
              <blockquote className="text-sm sm:text-[15px] text-stone-700 leading-relaxed">
                &ldquo;{item.text}&rdquo;
              </blockquote>
              <figcaption className="pt-3 border-t border-stone-100 flex items-center justify-between text-xs">
                <span className="font-medium text-stone-900">{item.name}</span>
                <span className="text-stone-500">{item.role}</span>
              </figcaption>
            </figure>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
};

export default Testimonial;
