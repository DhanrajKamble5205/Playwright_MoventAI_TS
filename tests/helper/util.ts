/** Generate Random email address */
export async function ramdomEmail(email: string) {
  const suffix = Math.floor(100 + Math.random() * 9900);
  const randomEmail = `${email}${suffix}@gmail.com`;
  return randomEmail;
}
