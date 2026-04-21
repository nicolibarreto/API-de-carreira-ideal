const { careerCatalog } = require("../data/careerCatalog");
const { experienceProfiles } = require("../data/experienceProfiles");
const { normalizeList, normalizeText } = require("../utils/text");

function mapExperienceLevel(level) {
  const normalizedLevel = normalizeText(level);

  if (normalizedLevel.includes("inic")) {
    return { key: "iniciante", data: experienceProfiles.iniciante };
  }

  if (normalizedLevel.includes("avan") || normalizedLevel.includes("senior")) {
    return { key: "avancado", data: experienceProfiles.avancado };
  }

  return { key: "intermediario", data: experienceProfiles.intermediario };
}

function inferMissingSkills(requiredSkills, currentSkills) {
  const normalizedCurrent = new Set(currentSkills.map((skill) => normalizeText(skill)));

  return requiredSkills.filter((skill) => !normalizedCurrent.has(normalizeText(skill)));
}

function scoreCareer(profile, careerKey, careerData) {
  const normalizedSkills = normalizeList(profile.skills).map(normalizeText);
  const normalizedInterests = normalizeList(profile.interests).map(normalizeText);
  const normalizedPreferences = normalizeList(profile.preferences).map(normalizeText);
  const normalizedGoals = normalizeList(profile.goals).map(normalizeText);

  let score = 35;
  const reasons = [];

  careerData.requiredSkills.forEach((skill) => {
    const normalizedSkill = normalizeText(skill);

    if (normalizedSkills.some((item) => item.includes(normalizedSkill) || normalizedSkill.includes(item))) {
      score += 12;
      reasons.push(`Ja possui afinidade com ${skill}.`);
    }
  });

  careerData.interests.forEach((interest) => {
    const normalizedInterest = normalizeText(interest);

    if (
      normalizedInterests.some((item) => item.includes(normalizedInterest) || normalizedInterest.includes(item)) ||
      normalizedGoals.some((item) => item.includes(normalizedInterest) || normalizedInterest.includes(item))
    ) {
      score += 10;
      reasons.push(`Seu interesse por ${interest} combina com essa carreira.`);
    }
  });

  careerData.workStyle.forEach((style) => {
    const normalizedStyle = normalizeText(style);

    if (
      normalizedPreferences.some((item) => item.includes(normalizedStyle) || normalizedStyle.includes(item))
    ) {
      score += 9;
      reasons.push(`Seu estilo de trabalho tende a ser mais ${style}.`);
    }
  });

  careerData.aliases.forEach((alias) => {
    const normalizedAlias = normalizeText(alias);

    if (
      normalizedGoals.some((goal) => goal.includes(normalizedAlias) || normalizedAlias.includes(goal)) ||
      normalizedInterests.some((interest) => interest.includes(normalizedAlias) || normalizedAlias.includes(interest))
    ) {
      score += 15;
      reasons.push(`Voce demonstrou interesse direto em ${alias}.`);
    }
  });

  if ((profile.weeklyHours || 0) >= 8) {
    score += 4;
  }

  return {
    career: careerKey,
    score: Math.min(score, 100),
    reasons: Array.from(new Set(reasons)).slice(0, 4)
  };
}

function rankCareers(profile) {
  return Object.entries(careerCatalog)
    .map(([careerKey, careerData]) => ({
      ...scoreCareer(profile, careerKey, careerData),
      data: careerData
    }))
    .sort((left, right) => right.score - left.score);
}

function buildActionPlan(recommendation, currentSkills, weeklyHours, experienceData) {
  const missingSkills = inferMissingSkills(recommendation.data.requiredSkills, currentSkills);
  const primarySkill = missingSkills[0] || recommendation.data.requiredSkills[0];
  const secondarySkill = missingSkills[1] || recommendation.data.requiredSkills[1];

  return [
    {
      phase: "Exploracao",
      timeline: experienceData.duration,
      goal: `Validar afinidade com ${recommendation.career} enquanto fortalece ${primarySkill}.`,
      actions: [
        `Separar ${weeklyHours} horas por semana para estudo e pratica`,
        `Consumir conteudo introdutorio de ${primarySkill}`,
        "Anotar o que mais gera energia, curiosidade e facilidade"
      ]
    },
    {
      phase: "Experimentacao",
      timeline: "2-6 semanas seguintes",
      goal: `Aplicar ${primarySkill} e ${secondarySkill} em contexto real.`,
      actions: [
        recommendation.data.projects[0],
        recommendation.data.projects[1],
        "Publicar o projeto com uma breve explicacao do problema resolvido"
      ]
    },
    {
      phase: "Direcionamento",
      timeline: "Apos os primeiros projetos",
      goal: "Confirmar se essa trilha deve virar seu foco principal.",
      actions: [
        "Comparar seu interesse antes e depois da pratica",
        "Pedir feedback de pessoas da area ou mentores",
        "Decidir se aprofunda essa carreira ou testa a segunda opcao recomendada"
      ]
    }
  ];
}

function generateCareerRecommendation(profile) {
  const {
    name = "Profissional",
    currentRole = "Nao informado",
    experienceLevel = "intermediario",
    skills = [],
    interests = [],
    preferences = [],
    goals = [],
    weeklyHours = 6
  } = profile;

  const safeSkills = normalizeList(skills);
  const safeInterests = normalizeList(interests);
  const safePreferences = normalizeList(preferences);
  const safeGoals = normalizeList(goals);
  const safeWeeklyHours = Number.isFinite(Number(weeklyHours)) ? Number(weeklyHours) : 6;
  const mappedExperience = mapExperienceLevel(experienceLevel);
  const rankedCareers = rankCareers({
    skills: safeSkills,
    interests: safeInterests,
    preferences: safePreferences,
    goals: safeGoals,
    weeklyHours: safeWeeklyHours
  });

  const bestMatch = rankedCareers[0];
  const secondMatch = rankedCareers[1];
  const missingSkills = inferMissingSkills(bestMatch.data.requiredSkills, safeSkills);

  return {
    profileSummary: {
      name,
      currentRole,
      experienceLevel: mappedExperience.key,
      weeklyHours: safeWeeklyHours,
      skills: safeSkills,
      interests: safeInterests,
      preferences: safePreferences,
      goals: safeGoals
    },
    recommendedCareer: {
      title: bestMatch.career,
      compatibilityScore: bestMatch.score,
      description: bestMatch.data.description,
      whyItFits: bestMatch.reasons.length
        ? bestMatch.reasons
        : ["Seu perfil ainda esta generico; vale testar projetos curtos para validar a afinidade."],
      idealFor: bestMatch.data.idealFor,
      missingSkills,
      nextProjects: bestMatch.data.projects,
      learningResources: bestMatch.data.resources
    },
    alternativeCareer: secondMatch
      ? {
          title: secondMatch.career,
          compatibilityScore: secondMatch.score,
          description: secondMatch.data.description,
          whyItFits: secondMatch.reasons.slice(0, 3)
        }
      : null,
    actionPlan: buildActionPlan(bestMatch, safeSkills, safeWeeklyHours, mappedExperience.data),
    coachMessage: `${name}, a carreira com melhor aderencia hoje e ${bestMatch.career}. ${mappedExperience.data.expectations}`
  };
}

function generateCareerRoadmap(profile) {
  const recommendation = generateCareerRecommendation(profile);

  return {
    profileSummary: recommendation.profileSummary,
    diagnosis: {
      strengths: recommendation.profileSummary.skills.length
        ? [`Ja possui contato com: ${recommendation.profileSummary.skills.join(", ")}`]
        : ["Ainda nao foram informadas habilidades atuais."],
      motivators: recommendation.profileSummary.interests.length
        ? recommendation.profileSummary.interests.map((interest) => `Explorar projetos conectados a ${interest}`)
        : ["Definir interesses ajudara a personalizar melhor a recomendacao."],
      workStyle: recommendation.profileSummary.preferences.length
        ? recommendation.profileSummary.preferences.map((item) => `Seu perfil indica preferencia por ${item}`)
        : ["Informar preferencias de trabalho pode deixar a recomendacao mais precisa."]
    },
    roadmap: recommendation.actionPlan,
    recommendedCareer: recommendation.recommendedCareer,
    alternativeCareer: recommendation.alternativeCareer,
    nextStep: `Comece por um projeto pequeno focado em ${recommendation.recommendedCareer.missingSkills[0] || recommendation.recommendedCareer.title}.`,
    coachMessage: recommendation.coachMessage
  };
}

module.exports = {
  generateCareerRecommendation,
  generateCareerRoadmap
};
