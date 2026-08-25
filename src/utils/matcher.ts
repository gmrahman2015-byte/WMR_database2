import { University, StudentProfile, MatchResult } from '../types';

export function evaluateUniversityMatch(university: University, profile: StudentProfile): MatchResult {
  let score = 50; // base
  const reasons: string[] = [];
  const warnings: string[] = [];

  // 1. Degree Level match (Critical)
  if (university.levelsOffered.includes(profile.degreeLevel)) {
    score += 15;
    reasons.push(`Offers ${profile.degreeLevel} programs`);
  } else {
    score -= 30;
    warnings.push(`Does not directly offer ${profile.degreeLevel} degree`);
  }

  // 2. Country Match
  if (profile.targetCountry.length === 0 || profile.targetCountry.includes('Any') || profile.targetCountry.includes(university.country)) {
    score += 10;
    if (profile.targetCountry.includes(university.country)) {
      reasons.push(`Located in preferred destination: ${university.country} ${university.flagEmoji}`);
    }
  } else {
    score -= 15;
    warnings.push(`Located in ${university.country} (not in selected country filter)`);
  }

  // 3. Tuition Budget Match
  if (profile.maxAnnualBudgetUsd > 0) {
    if (university.minTuitionUsdPerYear === 0) {
      score += 15;
      reasons.push(`Tuition-free / zero tuition option available!`);
    } else if (university.minTuitionUsdPerYear <= profile.maxAnnualBudgetUsd) {
      score += 15;
      reasons.push(`Tuition starts at $${university.minTuitionUsdPerYear.toLocaleString()}/yr within your $${profile.maxAnnualBudgetUsd.toLocaleString()} budget`);
    } else {
      const overbudget = university.minTuitionUsdPerYear - profile.maxAnnualBudgetUsd;
      score -= 20;
      warnings.push(`Tuition ($${university.minTuitionUsdPerYear.toLocaleString()}/yr) exceeds budget by $${overbudget.toLocaleString()}`);
    }
  }

  // 4. English Proficiency / MOI Match
  if (profile.hasMoiLetter && !profile.hasIelts) {
    if (university.moiAccepted) {
      score += 15;
      reasons.push(`Accepts MOI (Medium of Instruction) letter without IELTS`);
    } else {
      score -= 15;
      warnings.push(`Requires formal IELTS ${university.minIeltsScore}+ (MOI letter not accepted)`);
    }
  } else if (profile.hasIelts) {
    if (profile.ieltsBand >= university.minIeltsScore) {
      score += 15;
      reasons.push(`Your IELTS score (${profile.ieltsBand}) satisfies requirement (Min: ${university.minIeltsScore})`);
    } else {
      const gap = (university.minIeltsScore - profile.ieltsBand).toFixed(1);
      score -= 15;
      warnings.push(`IELTS requirement is ${university.minIeltsScore} (Your score is ${profile.ieltsBand}, gap of ${gap})`);
    }
  }

  // 5. Intake Session Match
  if (profile.targetIntake && profile.targetIntake !== 'Any') {
    if (university.availableSessions.includes(profile.targetIntake as any)) {
      score += 10;
      reasons.push(`Has upcoming ${profile.targetIntake} intake available`);
    } else {
      score -= 5;
      warnings.push(`Next main intake is ${university.nextSession} instead of ${profile.targetIntake}`);
    }
  }

  // 6. Field of interest match
  if (profile.fieldOfInterest) {
    const hasField = university.popularFields.some(f => 
      f.toLowerCase().includes(profile.fieldOfInterest.toLowerCase()) || 
      profile.fieldOfInterest.toLowerCase().includes(f.toLowerCase())
    );
    if (hasField) {
      score += 10;
      reasons.push(`Strong programs in ${profile.fieldOfInterest}`);
    }
  }

  // Cap score between 10 and 99
  const finalScore = Math.min(Math.max(score, 15), 99);

  return {
    university,
    matchScore: finalScore,
    reasons,
    warnings,
  };
}
