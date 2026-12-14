import { BRANDS, type BrandPlan } from './brands';

export type BillingCycle = 'monthly' | 'quarterly' | 'semiAnnual' | 'annual' | 'oneTime';

export interface EnrichedPlan extends BrandPlan {
  brandRank: number;
  brandCode: string;
  brandEnglishName: string;
  brandLogo: string;
  registerUrl: string;
  couponCode: string | null;
  lineType: 'IPLC' | 'IEPL' | 'BGP+专线';
  isFeatured: boolean;
  monthlyUnitPriceGb: number | null;
}

export const ALL_PLANS: EnrichedPlan[] = BRANDS.flatMap((brand) =>
  brand.plans.map((plan) => {
    const monthlyUnitPriceGb =
      plan.monthlyPrice !== null && plan.trafficGb !== null && plan.trafficGb > 0
        ? Number((plan.monthlyPrice / plan.trafficGb).toFixed(3))
        : null;
    return {
      ...plan,
      brandRank: brand.rank,
      brandCode: brand.code,
      brandEnglishName: brand.englishName,
      brandLogo: brand.logo,
      registerUrl: brand.registerUrl,
      couponCode: brand.couponCode,
      lineType: brand.lineType,
      isFeatured: brand.isFeatured,
      monthlyUnitPriceGb,
    };
  })
);

export function getPlansByCycle(cycle: BillingCycle): EnrichedPlan[] {
  return ALL_PLANS.filter((p) => {
    if (cycle === 'monthly') return p.monthlyPrice !== null;
    if (cycle === 'quarterly') return p.quarterlyPrice !== null;
    if (cycle === 'semiAnnual') return p.semiAnnualPrice !== null;
    if (cycle === 'annual') return p.annualPrice !== null;
    return p.oneTimePrice !== null;
  });
}
