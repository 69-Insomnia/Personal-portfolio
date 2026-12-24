import type { BlogPost } from '@/types';

/**
 * Posts for readers outside Nepal, kept off the site's own lists by the
 * owner's choice (2026-12-24). They are not in `blogPosts` or the database, so
 * the homepage, /blog and related articles never show them. The page itself is
 * public: `getPostBySlug` resolves it and `sitemap.ts` lists it, which is how
 * search engines find it.
 *
 * Sources for the US figures were checked on 24 December 2026.
 */
export const unlistedPosts: BlogPost[] = [
  {
    slug: 'cost-to-hire-web-developer-usa',
    title: 'How Much Does It Cost to Hire a Web Developer in the USA?',
    excerpt:
      'What US businesses pay to hire a web developer: hourly rates, website project prices, salaries, remote options and the questions to ask before you sign.',
    category: 'Web Development',
    date: '24 December 2026',
    readingTime: '5 min read',
    image: '/images/blog-cost-to-hire-web-developer-usa.webp',
    tags: ['Web Development', 'Hire a Web Developer', 'Website Cost', 'Small Business', 'USA'],
    content: [
      '**Short answer:** published 2026 guides commonly put US freelance web developers at about $50 to $150 an hour and agencies at $100 to $300. A small business website of 5 to 10 pages often costs $2,000 to $8,000 with a freelancer, and more with an agency. A full-time web developer in the US earns a median salary of $92,650 a year, before payroll taxes and benefits.',
      'I am a web developer who works remotely from Kathmandu, Nepal, so I have a stake in one of the options below. I have linked the sources so you can check the numbers yourself.',
      '## Web Developer Cost in the USA at a Glance',
      '| Option | Typical cost | Best for |\n| --- | --- | --- |\n| US freelancer | About $50–$150 an hour | A defined project with one point of contact |\n| US agency | About $100–$300 an hour | Larger projects that need design, content and development together |\n| Global freelancer on Upwork | About $15–$50 an hour | Smaller budgets and clearly written projects |\n| Full-time employee | $92,650 median salary, plus taxes and benefits | Ongoing work that fills a full week |',
      'The freelancer and agency ranges come from [HyberX](https://hyberx.com/blog/website-developers-for-small-business.html) and other 2026 pricing guides. Most of those guides are written by companies that sell web services, so treat them as ballpark figures. The marketplace range is from [Upwork](https://www.upwork.com/resources/upwork-hourly-rates), and it covers freelancers worldwide, not only in the US.',
      '## How Much Does a Website Cost by Project Type?',
      'Most small businesses are better off comparing project prices than hourly rates. Upwork gives these [planning estimates](https://www.upwork.com/hire/web-developers/), which are not quotes:',
      '| Project | Typical range |\n| --- | --- |\n| Landing page | $500–$2,000 |\n| Business website | $2,000–$8,000 |\n| Ecommerce store | $5,000–$15,000 |\n| Custom web application | $10,000–$50,000 |',
      'Agency quotes usually sit higher because the price also covers project management, design and copywriting. That can be worth paying for if you need all of it.',
      '## What Does a Full-Time Web Developer Cost?',
      'The [US Bureau of Labor Statistics](https://www.bls.gov/ooh/computer-and-information-technology/web-developers.htm) puts the median pay for web developers at $92,650 a year as of May 2025. The lowest 10 percent earned less than $48,100 and the highest 10 percent earned more than $162,290.',
      'Spread over a 2,080-hour work year, the median is about $45 an hour. The real cost is higher, because an employer also pays payroll taxes, benefits, equipment and recruiting. A full-time hire makes sense when you have enough work every week. For one website, a project contract is usually cheaper.',
      '## What Changes the Price of a Website?',
      '- **Number of page designs.** Ten pages that share one layout cost less than ten different layouts.',
      '- **Template or custom design.** Adjusting a good theme takes far less time than designing from scratch.',
      '- **Features.** Bookings, customer accounts, payments and connections to other software each add building and testing time.',
      '- **Content.** If the copy and photos are not ready, someone has to be paid to produce them.',
      '- **Moving an old site.** Page addresses need redirects, or you can lose the Google rankings you already have.',
      '- **Accessibility.** Building for keyboard and screen reader users from the start is cheaper than repairing the site later.',
      '## Which Platform Costs Less to Build and Run?',
      '- **WordPress** suits a business that wants to edit its own pages. Plan for hosting and regular updates.',
      '- **Shopify** suits an online store. Hosting is included in the monthly plan, but paid apps can add up.',
      '- **React or Next.js** suits a site that needs custom features or very fast pages. It costs more to build, and changes usually need a developer.',
      'If you are choosing between them, I explain how I work with [WordPress](/technologies/wordpress), [Shopify](/technologies/shopify) and [Next.js](/technologies/nextjs) on their own pages.',
      '## Should You Hire a Remote Web Developer Outside the US?',
      'A remote developer can cost less for the same scope, but a low rate is only a saving if the work gets finished properly. Check these points first:',
      '- **Working hours.** Agree on a fixed time to talk. For example, 9 a.m. in New York is 7:45 p.m. in Kathmandu during winter.',
      '- **Written scope.** List the pages, features, deadline and number of revisions. This matters more when you are not in the same time zone.',
      '- **Payment stages.** Tie each payment to something you can see, such as an approved design or a working test site.',
      '- **Tax forms.** A US business normally collects [Form W-8BEN](https://www.irs.gov/instructions/iw8ben) from a foreign individual, or W-8BEN-E from a foreign company, instead of a W-9. Ask your accountant how the rules apply to you.',
      '## 8 Questions to Ask Before You Hire a Web Developer',
      '1. Can I open two or three live websites you built?',
      '2. What exactly did you do on each one?',
      '3. Is the price fixed, and what would change it?',
      '4. Will the domain, hosting and accounts be in my name?',
      '5. Will I own the code and design once I have paid?',
      '6. How will you test the site on phones and for accessibility?',
      '7. What SEO work is included, and how will you protect my current rankings?',
      '8. What support do I get after launch, and what does it cost?',
      'Clear answers matter more than a low price. Be careful with anyone who will not show live work, or who promises a number one Google ranking.',
      '## How to Get an Accurate Quote',
      'Send every developer the same short brief: what the website has to achieve, a list of pages, the features you need, two or three sites you like, your deadline and your budget range. You will get quotes you can compare fairly.',
      'If you would like a quote from me, look at my [case studies](/work) and [send me your brief](/contact). I will reply with a written scope and a fixed price.',
    ],
    faqs: [
      {
        question: 'How much does it cost to hire a web developer per hour in the US?',
        answer:
          'Published 2026 guides commonly list US freelance web developers at about $50 to $150 an hour and agencies at about $100 to $300 an hour. Freelancers on Upwork, which covers the whole world, typically charge $15 to $50 an hour.',
      },
      {
        question: 'How much should a small business pay for a website?',
        answer:
          'A business website of 5 to 10 pages typically costs $2,000 to $8,000 with a freelancer. Agencies often charge more because design, copywriting and project management are included.',
      },
      {
        question: 'Is it cheaper to hire a freelancer or a full-time web developer?',
        answer:
          'For a single website, a freelancer is usually cheaper. The median US web developer salary is $92,650 a year before payroll taxes and benefits, so a full-time hire makes sense only when there is steady work every week.',
      },
      {
        question: 'Can a US business hire a web developer in another country?',
        answer:
          'Yes. US businesses can contract with developers abroad. The business normally collects Form W-8BEN from a foreign individual or W-8BEN-E from a foreign company. Ask an accountant how the tax rules apply to your business.',
      },
    ],
  },
];
