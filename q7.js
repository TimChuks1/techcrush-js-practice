function formatName(firstName, lastName) {
  let first = firstName.trim();
  let second = lastName.trim();

  const lastnameEdit = second.toUpperCase();
  const firstnameEdit = first.charAt(0).toUpperCase() + first.slice(1);

  let finalOutput = `${lastnameEdit}, ${firstnameEdit}`;

  return finalOutput;
}
console.log(formatName("  esther  ", "  ogbu  "));
