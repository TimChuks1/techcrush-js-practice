const myProfile = {
  name: "Chukwuka",
  age: 31,
  country: "Nigeria",
  hobby: "studying my Bible",
};

function displayProfile(person) {
  return `My name is ${myProfile.name}. I am ${myProfile.age} years old. I am a citizen of ${myProfile.country}, and I love ${myProfile.hobby}.`;
}
console.log(displayProfile(myProfile));
