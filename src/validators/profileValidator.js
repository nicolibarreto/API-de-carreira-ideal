function validateProfile(profile) {
  if (!profile || typeof profile !== "object") {
    return "O corpo da requisicao deve ser um objeto JSON.";
  }

  if (profile.skills && !Array.isArray(profile.skills)) {
    return "O campo 'skills' deve ser uma lista.";
  }

  if (profile.interests && !Array.isArray(profile.interests)) {
    return "O campo 'interests' deve ser uma lista.";
  }

  if (profile.preferences && !Array.isArray(profile.preferences)) {
    return "O campo 'preferences' deve ser uma lista.";
  }

  if (profile.goals && !Array.isArray(profile.goals)) {
    return "O campo 'goals' deve ser uma lista.";
  }

  if (!profile.skills && !profile.interests && !profile.preferences && !profile.goals) {
    return "Informe ao menos um destes campos: 'skills', 'interests', 'preferences' ou 'goals'.";
  }

  return null;
}

module.exports = {
  validateProfile
};
