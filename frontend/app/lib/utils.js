export function getAge(dobString) {
  // 1. Split the "DD/MM/YYYY" string into numbers
  const [day, month, year] = dobString.split("/").map(Number);

  // 2. Create a Date object (Note: JavaScript months are 0-indexed, so subtract 1)
  const birthDate = new Date(year, month - 1, day);
  const today = new Date();

  // 3. Calculate the base age by subtracting the years
  let age = today.getFullYear() - birthDate.getFullYear();

  // 4. Adjust if the birthday hasn't happened yet this year
  const monthDiff = today.getMonth() - birthDate.getMonth();
  if (
    monthDiff < 0 ||
    (monthDiff === 0 && today.getDate() < birthDate.getDate())
  ) {
    age--;
  }

  return age;
}