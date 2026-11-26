function availableSeats(registry) {
  const { capacity } = registry.event;
  const occupied = registry.registered.length;
  return Math.max(0, capacity - occupied);
}

module.exports = { availableSeats };