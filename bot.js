console.log("Hi there!")
console.log("I am excited to talk to you.")
let bot;
bot = "teacherBot"
let botLocation = "the universe"
console.log("Allow me to introduce myself.")
let botIntroduction = "My name is " + bot + "."
console.log(botIntroduction)
let botLocationSentence = "I live in " + botLocation + "."
console.log(botLocationSentence)
bot = "professorBot"
// დაიბეჭდება "professorBot", რადგან მე-11 ხაზზე bot-ს ახალი მნიშვნელობა მივანიჭე.
let nicknameIntroduction = "My nickname is " + bot + "."
console.log(nicknameIntroduction)
bot = "awesomeTeacherBot"
let newNicknameGreeting = "I love my nickname but I wish people would call me " + bot + "."
console.log(newNicknameGreeting)
let favoriteSubject = "Computer Science"
let favoriteSubjectSentence = "My favorite subject is " + favoriteSubject + "."
console.log(favoriteSubjectSentence)
console.log("Well, it was nice to talk to you. Have a nice day!")
console.log("--- template literals ---")
console.log(`My name is ${bot}.`)
console.log(`I live in ${botLocation}.`)
console.log(`My nickname is ${bot}.`)
console.log(`I love my nickname but I wish people would call me ${bot}.`)
console.log(`My favorite subject is ${favoriteSubject}.`)
/* 23-მე და 25-ე ხაზები განსხვავდება წინა დაბეჭდილისგან  ისინი 
დაიბეჭდება "My name is awesomeTeacherBot." და "My nickname is 
awesomeTeacherBot." სახით. რადგან template literal-ები ახლა 
სრულდება  როცა bot-ის მნიშვნელობა უკვე "awesomeTeacherBot"-ით 
არის შეცვლილი მე-15 ხაზში, ზემოთ კი ისინი ადრე,
 "teacherBot"-ისა და "professorBot"-ის დროს შესრულდა.
 ხოლო დანარჩენი იგივე რჩება რადგან არ შეგვიცვლია*/
