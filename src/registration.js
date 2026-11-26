const { validateParticipant } = require('./validation');

function registerParticipant(registry, participant, currentTime = Date.now()) {
  const normalizedParticipant = validateParticipant(participant);
  const { email } = normalizedParticipant;

  const now = new Date(currentTime);
  const deadline = new Date(registry.event.registrationClosesAt);
  if (now >= deadline) {
    throw new Error("Реєстрацію закрито");
  }

  const isDuplicate = registry.registered.some(p => p.email === email) ||
                      registry.waitlist.some(p => p.email === email);
  if (isDuplicate) {
    throw new Error("Учасник уже зареєстрований");
  }

  if (registry.registered.length < registry.event.capacity) {
    registry.registered.push(normalizedParticipant);
    return { status: "registered" };
  } else {
    registry.waitlist.push(normalizedParticipant);
    return { status: "waitlisted", position: registry.waitlist.length };
  }
}

function cancelRegistration(registry, email) {
  const targetEmail = String(email).replace(/\s/g, '').toLowerCase();

  const regIndex = registry.registered.findIndex(p => p.email === targetEmail);
  if (regIndex !== -1) {
    registry.registered.splice(regIndex, 1);
    
    let promoted = null;
    if (registry.waitlist.length > 0) {
      promoted = registry.waitlist.shift();
      registry.registered.push(promoted);
    }
    
    return { promoted };
  }

  const waitIndex = registry.waitlist.findIndex(p => p.email === targetEmail);
  if (waitIndex !== -1) {
    registry.waitlist.splice(waitIndex, 1);
    return { promoted: null };
  }

  throw new Error("Учасника не знайдено");
}

module.exports = { registerParticipant, cancelRegistration };