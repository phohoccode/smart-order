export function omitPasswordHash<T extends { passwordHash?: unknown }>(
  user: T,
): Omit<T, 'passwordHash'> {
  const safeUser = { ...user };
  delete safeUser.passwordHash;
  return safeUser;
}

export function omitPasswordHashFromList<T extends { passwordHash?: unknown }>(
  users: T[],
): Array<Omit<T, 'passwordHash'>> {
  return users.map((user) => omitPasswordHash(user));
}
