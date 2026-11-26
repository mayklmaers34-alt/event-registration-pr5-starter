function validateParticipant(participant) {
  const email = participant.email ? String(participant.email).replace(/\s/g, '').toLowerCase() : "";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new TypeError("Некоректна електронна пошта");
  }

  const fullName = participant.fullName ? String(participant.fullName).trim() : "";
  if (!fullName) {
    throw new TypeError("Вкажіть ПІБ");
  }

  const normalized = { email, fullName };
  if (participant.group) {
    normalized.group = participant.group;
  }
  
  return normalized;
}

module.exports = { validateParticipant };