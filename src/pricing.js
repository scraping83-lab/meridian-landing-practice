const PLANS = { solo: 240, team: 680 };

export function monthlyPrice(plan) {
  const price = PLANS[plan];
  if (price === undefined) {
    throw new Error(`Unknown plan: ${plan}`);
  }
  return price;
}

export function priceForSeats(seats) {
  if (seats > 4) return monthlyPrice("team") * Math.ceil(seats / 4);
  if (seats > 1) return monthlyPrice("team");
  return monthlyPrice("solo");
}
