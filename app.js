            // Object in JavaScript
let person = {
    name : "Sohaib Ahmed",
    age : 21, 
    city : "Quetta",
    profession : "Software Engineer"

}
console.log(person);
                // Accessing Object Properties

let student = {
    name : "Sohaib Ahmed",
    age : 21,
    city : "Quetta",
    grade : "A+",
}
console.log(student.name);
console.log(student.age);
console.log(student.city);
console.log(student.grade);
// console.log(student);
// 

            // Adding new properties to an object

let Detail = {
    name : "Sohaib Ahmed",
    age : 21,
}
Detail.city = "Quetta";
Detail.Address = "Jinnah Road quetta";
console.log(Detail);

            // Update object properties

let user = {
    name : "Sohaib Ahmed",
    age : 21,
    city : "Quetta"
};
user.age = 22;
user.city = "Islamabad";
console.log(user);

            // Deleting object properties

let employee = {
    name : "Sohaib Ahmed",
    age : 21,
    city : "Quetta"
}
delete employee.age 
delete employee.name
console.log(employee);

            // Assignment of object to another variable
let person1 = {
    name : "Ali",
    age : 22,
    City : "Quetta",
    country : "PAkistan"
}
console.log(person1.name);
console.log(person1.age);

console.log(person1);

            // Access Object properties 
let person2 = {
    name : 'Ahmed',
    age : 10,
    grade : 'A',
    school : 'City School'
}
console.log(person2.name);
console.log(person2.grade);
console.log(person2.school);
console.log(person2.age);
 
const items =[
  {"id": 1, "name": "Ali", "age": 22, "city": "Quetta"},
  {"id": 2, "name": "Ahmed", "age": 25, "city": "Karachi"},
  {"id": 3, "name": "Sara", "age": 21, "city": "Lahore"},
  {"id": 4, "name": "Usman", "age": 28, "city": "Islamabad"},
  {"id": 5, "name": "Ayesha", "age": 23, "city": "Peshawar"},
  {"id": 6, "name": "Hamza", "age": 26, "city": "Quetta"},
  {"id": 7, "name": "Fatima", "age": 24, "city": "Multan"},
  {"id": 8, "name": "Bilal", "age": 30, "city": "Faisalabad"},
  {"id": 9, "name": "Zain", "age": 20, "city": "Sialkot"},
  {"id": 10, "name": "Hassan", "age": 27, "city": "Hyderabad"},
  {"id": 11, "name": "Zara", "age": 22, "city": "Quetta"},
  {"id": 12, "name": "Omar", "age": 29, "city": "Karachi"},
  {"id": 13, "name": "Noor", "age": 19, "city": "Lahore"},
  {"id": 14, "name": "Danish", "age": 31, "city": "Islamabad"},
  {"id": 15, "name": "Mariam", "age": 25, "city": "Peshawar"},
  {"id": 16, "name": "Tariq", "age": 33, "city": "Multan"},
  {"id": 17, "name": "Hina", "age": 23, "city": "Faisalabad"},
  {"id": 18, "name": "Saad", "age": 26, "city": "Sialkot"},
  {"id": 19, "name": "Iqra", "age": 21, "city": "Hyderabad"},
  {"id": 20, "name": "Farhan", "age": 28, "city": "Quetta"},
  {"id": 21, "name": "Adeel", "age": 24, "city": "Karachi"},
  {"id": 22, "name": "Laiba", "age": 20, "city": "Lahore"},
  {"id": 23, "name": "Rizwan", "age": 32, "city": "Islamabad"},
  {"id": 24, "name": "Maham", "age": 22, "city": "Peshawar"},
  {"id": 25, "name": "Waleed", "age": 27, "city": "Multan"},
  {"id": 26, "name": "Sana", "age": 25, "city": "Faisalabad"},
  {"id": 27, "name": "Junaid", "age": 29, "city": "Sialkot"},
  {"id": 28, "name": "Eman", "age": 18, "city": "Hyderabad"},
  {"id": 29, "name": "Kashif", "age": 34, "city": "Quetta"},
  {"id": 30, "name": "Anum", "age": 23, "city": "Karachi"},
  {"id": 31, "name": "Shahzaib", "age": 26, "city": "Lahore"},
  {"id": 32, "name": "Mehwish", "age": 24, "city": "Islamabad"},
  {"id": 33, "name": "Fahad", "age": 30, "city": "Peshawar"},
  {"id": 34, "name": "Komal", "age": 21, "city": "Multan"},
  {"id": 35, "name": "Noman", "age": 28, "city": "Faisalabad"},
  {"id": 36, "name": "Sadia", "age": 27, "city": "Sialkot"},
  {"id": 37, "name": "Arslan", "age": 31, "city": "Hyderabad"},
  {"id": 38, "name": "Nimra", "age": 22, "city": "Quetta"},
  {"id": 39, "name": "Imran", "age": 35, "city": "Karachi"},
  {"id": 40, "name": "Areeba", "age": 19, "city": "Lahore"},
  {"id": 41, "name": "Talha", "age": 25, "city": "Islamabad"},
  {"id": 42, "name": "Bushra", "age": 26, "city": "Peshawar"},
  {"id": 43, "name": "Sameer", "age": 29, "city": "Multan"},
  {"id": 44, "name": "Hafsa", "age": 20, "city": "Faisalabad"},
  {"id": 45, "name": "Adnan", "age": 33, "city": "Sialkot"},
  {"id": 46, "name": "Kiran", "age": 24, "city": "Hyderabad"},
  {"id": 47, "name": "Yasir", "age": 27, "city": "Quetta"},
  {"id": 48, "name": "Muneeb", "age": 23, "city": "Karachi"},
  {"id": 49, "name": "Sumbal", "age": 28, "city": "Lahore"},
  {"id": 50, "name": "Asad", "age": 30, "city": "Islamabad"},
  {"id": 51, "name": "Nida", "age": 21, "city": "Peshawar"},
  {"id": 52, "name": "Rehan", "age": 32, "city": "Multan"},
  {"id": 53, "name": "Amina", "age": 22, "city": "Faisalabad"},
  {"id": 54, "name": "Saif", "age": 26, "city": "Sialkot"},
  {"id": 55, "name": "Haris", "age": 29, "city": "Hyderabad"},
  {"id": 56, "name": "Mishal", "age": 20, "city": "Quetta"},
  {"id": 57, "name": "Naveed", "age": 34, "city": "Karachi"},
  {"id": 58, "name": "Alina", "age": 23, "city": "Lahore"},
  {"id": 59, "name": "Rameez", "age": 27, "city": "Islamabad"},
  {"id": 60, "name": "Zoya", "age": 19, "city": "Peshawar"},
  {"id": 61, "name": "Kamran", "age": 31, "city": "Multan"},
  {"id": 62, "name": "Malaika", "age": 24, "city": "Faisalabad"},
  {"id": 63, "name": "Faisal", "age": 28, "city": "Sialkot"},
  {"id": 64, "name": "Rida", "age": 22, "city": "Hyderabad"},
  {"id": 65, "name": "Shahid", "age": 36, "city": "Quetta"},
  {"id": 66, "name": "Saira", "age": 25, "city": "Karachi"},
  {"id": 67, "name": "Dawood", "age": 30, "city": "Lahore"},
  {"id": 68, "name": "Amna", "age": 21, "city": "Islamabad"},
  {"id": 69, "name": "Waqas", "age": 33, "city": "Peshawar"},
  {"id": 70, "name": "Rabia", "age": 26, "city": "Multan"},
  {"id": 71, "name": "Ibrahim", "age": 29, "city": "Faisalabad"},
  {"id": 72, "name": "Anaya", "age": 18, "city": "Sialkot"},
  {"id": 73, "name": "Zubair", "age": 35, "city": "Hyderabad"},
  {"id": 74, "name": "Hoorain", "age": 20, "city": "Quetta"},
  {"id": 75, "name": "Arham", "age": 24, "city": "Karachi"},
  {"id": 76, "name": "Maira", "age": 27, "city": "Lahore"},
  {"id": 77, "name": "Sufyan", "age": 32, "city": "Islamabad"},
  {"id": 78, "name": "Kinza", "age": 23, "city": "Peshawar"},
  {"id": 79, "name": "Abdullah", "age": 28, "city": "Multan"},
  {"id": 80, "name": "Dua", "age": 19, "city": "Faisalabad"},
  {"id": 81, "name": "Mustafa", "age": 31, "city": "Sialkot"},
  {"id": 82, "name": "Aleena", "age": 22, "city": "Hyderabad"},
  {"id": 83, "name": "Rayan", "age": 26, "city": "Quetta"},
  {"id": 84, "name": "Hania", "age": 25, "city": "Karachi"},
  {"id": 85, "name": "Saqlain", "age": 34, "city": "Lahore"},
  {"id": 86, "name": "Esha", "age": 21, "city": "Islamabad"},
  {"id": 87, "name": "Muzammil", "age": 29, "city": "Peshawar"},
  {"id": 88, "name": "Sehrish", "age": 24, "city": "Multan"},
  {"id": 89, "name": "Shayan", "age": 27, "city": "Faisalabad"},
  {"id": 90, "name": "Aqsa", "age": 20, "city": "Sialkot"},
  {"id": 91, "name": "Danish", "age": 33, "city": "Hyderabad"},
  {"id": 92, "name": "Minal", "age": 23, "city": "Quetta"},
  {"id": 93, "name": "Ahsan", "age": 28, "city": "Karachi"},
  {"id": 94, "name": "Sofia", "age": 19, "city": "Lahore"},
  {"id": 95, "name": "Rauf", "age": 35, "city": "Islamabad"},
  {"id": 96, "name": "Mishka", "age": 22, "city": "Peshawar"},
  {"id": 97, "name": "Furqan", "age": 30, "city": "Multan"},
  {"id": 98, "name": "Aiman", "age": 24, "city": "Faisalabad"},
  {"id": 99, "name": "Shahmeer", "age": 26, "city": "Sialkot"},
  {"id": 100, "name": "Zainab", "age": 21, "city": "Hyderabad"}
]

const div = document.querySelector('.container');
if (div) {
  for (let i = 0; i < items.length; i++) {
    div.innerHTML += ` 
    <li>
        ${items[i].name}, and ${items[i].age} and ${items[i].city}
   </li>`
  }}
   


  

              
          
    
        // const div = document.querySelector('.container');

// if (div) {
//   for (let i = 0; i < items.length; i++) {
    // div.innerHTML += `
    //   ${items[i].name}, and ${items[i].age} and ${items[i].city}
    //   <br>
    // `;
//   }
// }`