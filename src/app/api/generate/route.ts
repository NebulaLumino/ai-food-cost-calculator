import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

export async function POST(req: NextRequest) {
  try {
    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
      baseURL: 'https://api.deepseek.com/v1',
    });

    const { ingredientCosts, recipeYield, targetFoodCostPercent, competitivePriceRange, targetMargin } = await req.json();

    const prompt = `You are a restaurant financial analyst and chef specializing in food costing and menu pricing strategy.

Generate a comprehensive Food Cost Calculator & Pricing Strategy Report based on the following inputs:

**Ingredient Costs (total per plate):** $${ingredientCosts}
**Recipe Yield (servings):** ${recipeYield}
**Target Food Cost Percentage:** ${targetFoodCostPercent}%
**Competitive Price Range:** ${competitivePriceRange}
**Target Profit Margin:** ${targetMargin}%

Please provide:

## 💰 PLATE COST BREAKDOWN
A detailed breakdown showing:
- Ingredient cost per plate: $${ingredientCosts}
- How costs could be allocated across protein, produce, pantry, dairy, etc.
- Suggested portion sizes that optimize cost

## 🏷️ SUGGESTED MENU PRICE
Based on the target food cost % of ${targetFoodCostPercent}%:
- **Minimum viable price:** $__ (covers costs + minimal margin)
- **Sweet spot price:** $__ (target food cost % with healthy margin)
- **Premium price:** $__ (if positioning as upscale/quality)
- **Calculation shown:** If food cost % = ingredient cost ÷ menu price, then price = ingredient cost ÷ (target food cost %)

## 📊 TARGET vs ACTUAL FOOD COST %
- Target food cost %: ${targetFoodCostPercent}%
- If menu price = sweet spot above, actual food cost %: __%
- Variance analysis: Are you above or below target? By how much?
- If over target, specific ingredient substitutions or portion adjustments to bring food cost down by 1-3%

## 📈 PRICING TIERS
Menu pricing strategy with ${competitivePriceRange} in mind:
- **Value Tier:** $__ (appeal to price-sensitive guests, low margin, high volume driver)
- **Core Menu Tier:** $__ (your main revenue driver, balanced margin)
- **Premium/Signature Tier:** $__ (high-margin, quality perception, signature dish)
- **Price anchoring strategy** — how the premium tier makes the core tier feel like good value

## 🎯 CONTRIBUTION MARGIN ANALYSIS
- Contribution margin per plate at each price tier (menu price minus ingredient cost)
- Estimated labor & overhead allocation per plate: $__
- Net contribution margin per plate: __

## 📋 MENU ENGINEERING INTEGRATION
Based on the price and cost, recommend:
- Which items should be promoted as "chef's favorites" (high margin, good perceived value)
- Which items should be simplified or substituted to improve margins
- Bundle/combo pricing opportunities

## ⚠️ PRICING PITFALLS TO AVOID
3 common pricing mistakes in this price range and how to avoid them.

## 🛒 SUPPLIER & INVENTORY TIPS
Actionable cost-reduction ideas:
- Best-value substitute proteins
- Seasonal ingredient switching
- Prep efficiency tips to reduce waste

Format with bold headers, emojis, tables where useful, and actionable numbers. All dollar amounts should be specific and realistic.`;

    const response = await client.chat.completions.create({
      model: 'deepseek-chat',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.6,
      max_tokens: 3000,
    });

    return NextResponse.json({ result: response.choices[0].message.content });
  } catch (error: unknown) {
    console.error('Generate error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Generation failed' },
      { status: 500 }
    );
  }
}
