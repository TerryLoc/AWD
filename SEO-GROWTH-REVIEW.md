# SEO and growth review

## What changed

- The homepage now leads with video production and editing in Wicklow. Website design and ongoing content support are secondary services.
- The title, description, canonical URL, social-sharing metadata and Person structured data reflect that positioning. The sitemap contains the canonical page instead of fragment URLs, and the web manifest uses the correct project-relative scope.
- Placeholder videos, client logos, the fictitious showreel link and the unverified email address were removed from the current homepage. The featured project links to the client's public channel and website.
- The enquiry form uses the existing EmailJS configuration, validates required fields and distinguishes an enquiry failure from a failed automatic reply. Live delivery still needs testing against the account.

These are technical and content improvements, not a guarantee of rankings or enquiries. The review is based on the repository and publicly available guidance, not access to analytics, Search Console, client accounts or a live performance audit.

## Highest-priority actions

1. **Show the work.** Provide a short showreel and 3-5 approved individual films or edits, with direct video URLs, project titles, your exact role and permission to show them. Replace the temporary cottage hero and social image with an image or frame that represents your own video work; confirm permission to use the current project photograph in the meantime.
2. **Make contact dependable.** Send a real test enquiry after deployment and verify its delivery and reply-to address in EmailJS. Add a verified public email or phone as a fallback. Check spam protection, rate limits and allowed origins in the EmailJS account.
3. **Build trust.** Add client-approved testimonials, identifiable client names, clear project outcomes and case studies describing the brief, your contribution and the result. Avoid claims or metrics that cannot be verified.
4. **Clarify the offer.** Define a few practical packages or starting points, such as a filming day, a recurring editing partnership, or a video plus website/content support arrangement. Explain deliverables, revision rounds, timelines, licensing and how to request a quote; publish starting prices only if they fit your sales process.
5. **Add a privacy notice.** Explain enquiry data, EmailJS, hosting and any other third-party services, retention, contact details and user rights. Review Google Fonts and any future embedded players or analytics for privacy and consent requirements with an appropriate adviser. The previous cookie banner did not actually control analytics and was removed; do not introduce tracking without an appropriate consent implementation.

## Search visibility

- Confirm the public canonical address. The current metadata and sitemap assume `https://terryloc.github.io/AWD/`; update both if the site moves to a custom domain.
- Verify the site in Google Search Console and Bing Webmaster Tools, submit the sitemap, inspect the homepage after deployment and review indexing, search queries and click-through rates. The repository's `robots.txt` is under `/AWD/`; crawlers look for it at the domain root, so it does not control crawling on the current GitHub Pages project URL. Submit the sitemap directly or manage the root file where possible.
- The archived `index_old.html` remains in the repository and could be publicly reachable if deployed. It contains outdated positioning and references; decide whether to keep it private, remove it from deployment, redirect it, or add `noindex` while allowing crawlers to access it.
- Create useful, distinct pages for video production, video editing and relevant locations only when there is enough original, specific content to justify them. Describe real services and areas served; avoid duplicating pages for every town.
- Once approved video URLs are available, consider individual watch pages with a prominently embedded video, unique title and description, a stable thumbnail, and accurate `VideoObject` data. A link to a channel alone is not an indexable watch page. See [Google's video SEO guidance](https://developers.google.com/search/docs/appearance/video).
- Claim or update a Google Business Profile if eligible, using the actual business name and service area. Follow Google's rules for service-area businesses and do not publish a location where clients cannot visit. Ask satisfied clients for honest reviews without incentives.
- Use a custom domain when ready for a consistent brand and email address. Plan redirects and update canonical, social metadata, sitemap, profiles and Search Console after migration.

## Conversion and delivery

- Add captions, transcripts and accessible audio where appropriate; offer both landscape and vertical versions where they suit the brief. Agree music, footage, appearance releases and usage rights in writing.
- Explain your working area, remote editing availability, project fit and the next step after an enquiry. Establish a response-time promise only if you can meet it.
- Test the live site on real phones and browsers, then run Lighthouse/PageSpeed Insights and address measured issues. Check image rights, compression, contrast and keyboard access. The current design uses a third-party font and EmailJS CDN, so test how the page behaves when those services are blocked.
- Measure qualified enquiries, enquiry source, conversion rate and response time. Search Console provides search data; add analytics only after choosing a privacy-conscious setup and handling consent where required.
- Build distribution around the work: publish permission-cleared clips, useful behind-the-scenes insights and case studies; link them back to a relevant service or project page. Develop referral relationships with local businesses, agencies and other creators.

## Suggested next 30 days

- **Week 1:** Confirm the public address, contact details, image permissions and live form delivery. Supply a showreel and three approved projects.
- **Week 2:** Publish the strongest project pages with roles, outcomes, accessible videos and testimonials. Add the privacy notice.
- **Week 3:** Verify search tools, submit the sitemap and update eligible local and social profiles. Test live speed and mobile accessibility.
- **Week 4:** Share the case studies, contact relevant referral partners, and record a baseline for qualified enquiries and search performance.