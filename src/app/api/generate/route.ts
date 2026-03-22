import OpenAI from "openai";
import { NextRequest, NextResponse } from "next/server";

const client = new OpenAI({
  baseURL: "https://api.deepseek.com/v1",
  apiKey: process.env.DEEPSEEK_API_KEY || "",
});

export async function POST(req: NextRequest) {
  try {
    const { blogPostTitle, targetAudience, contentFormatPreference, seoSearchIntent, competitorLeadMagnets } = await req.json();
    if (!blogPostTitle?.trim()) {
      return NextResponse.json({ error: "Blog post title or product category is required." }, { status: 400 });
    }

    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        {
          role: "system",
          content: `You are an expert content marketing strategist. Generate compelling lead magnet ideas and full content outlines that convert readers into subscribers.`,
        },
        {
          role: "user",
          content: `Generate a lead magnet strategy for:

**Blog Post Title / Product Category:** ${blogPostTitle}
**Target Audience:** ${targetAudience || "Small business owners"}
**Content Format Preference:** ${contentFormatPreference || "Checklist"}
**SEO Search Intent:** ${seoSearchIntent || "Informational"}
**Competitor Lead Magnets Observed:** ${competitorLeadMagnets || "None specified"}

Generate a complete lead magnet strategy including:

## Lead Magnet Concept
### Recommended Format
- Why this format fits ${targetAudience || "your audience"}
- Estimated creation effort
- Estimated conversion rate potential

### Title Options
- 3 title variations
- Each optimized for ${seoSearchIntent || "informational"} search intent
- Subheadline for each title

### Cover/Copy Concept
- Visual direction for the lead magnet
- Key messaging angles
- What makes this irresistible

## Full Table of Contents / Outline
- Complete chapter/section structure
- Estimated length
- What readers will learn

## Delivery Format Recommendation
- PDF, email course, template, etc.
- Why this format works best
- How to deliver it (email, download, etc.)

## Upsell Path
- How to convert this lead magnet into a paying customer
- Next logical product/service to offer
- Timing of upsell

## Promotional Email Copy
### Email 1: The Hook (drive signups)
- Subject line options (5 variations)
- Email body (150-200 words)
- CTA copy

### Email 2: Delivery + Value (day of signup)
- Subject line options (3 variations)
- Email body (delivery + extra value)
- Social share prompt

### Email 3: Soft Upsell (3 days later)
- Subject line options (3 variations)
- Email body
- Natural upsell placement

## SEO Considerations
- Keywords to include
- How this serves ${seoSearchIntent || "informational"} search intent
- Content gap vs competitors: ${competitorLeadMagnets || "none observed"}

Format with clear ### headers.`,
        },
      ],
      max_tokens: 1500,
      temperature: 0.8,
    });

    const result = completion.choices[0]?.message?.content || "";
    return NextResponse.json({ result });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Generation failed." }, { status: 500 });
  }
}
