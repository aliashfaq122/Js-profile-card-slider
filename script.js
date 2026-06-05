var userImage = document.getElementById("image")
var userName = document.getElementById("name")
var userRole = document.getElementById("role")
var userDescription = document.getElementById("description")

var users = [
    {
        userName: "Ali Ahmed",
        userRole: "Frontend Developer",
        userDescription: "Frontend developer who loves React, UI design, and building modern, responsive web applications.",
        userImage: "images/ali-ahmed.jpeg"
    },
    {
        userName: "Sara Khan",
        userRole: "UI/UX Designer",
        userDescription: "UI/UX designer passionate about clean interfaces, user research, and creating intuitive user experiences.",
        userImage: "images/sara-khan.jpeg"
    },
    {
        userName: "Usman Tariq",
        userRole: "Full-Stack Developer",
        userDescription: "Full-stack developer working with Node.js and MongoDB to build scalable and efficient backends.",
        userImage: "images/usman-tariq.jpeg"
    },
    {
        userName: "Ayesha Malik",
        userRole: "Graphic Designer",
        userDescription: "Graphic designer and illustrator creating unique visual stories, brand identities, and vector artwork.",
        userImage: "images/ayesha-malik.jpeg"
    },
    {
        userName: "Hamza Raza",
        userRole: "Backend Developer",
        userDescription: "Backend developer specializing in APIs, database optimization, and managing secure cloud server deployments.",
        userImage: "images/hamza-raza.jpeg"
    },
    {
        userName: "Zainab Ali",
        userRole: "Digital Marketer",
        userDescription: "Digital marketer and content strategist helping brands grow online through targeted SEO campaigns.",
        userImage: "images/zainab-ali.jpeg"
    },
    {
        userName: "Bilal Hussain",
        userRole: "Mobile App Developer",
        userDescription: "Mobile app developer using Flutter to create cross-platform applications for iOS and Android.",
        userImage: "images/bilal-hussain.jpeg"
    },
    {
        userName: "Fatima Noor",
        userRole: "Software Engineer",
        userDescription: "Software engineering student and tech enthusiast exploring modern programming languages and coding frameworks.",
        userImage: "images/fatima-noor.jpeg"
    },
    {
        userName: "Daniyal Sheikh",
        userRole: "React Developer",
        userDescription: "React developer building modern web apps with pixel-perfect designs and state management solutions.",
        userImage: "images/daniyal-sheikh.jpeg"
    },
    {
        userName: "Hina Shah",
        userRole: "Freelance Designer",
        userDescription: "Freelance UI designer and illustrator crafting beautiful mobile interfaces and engaging digital experiences.",
        userImage: "images/hina-shah.jpeg"
    }
]

var currentUser;

currentUser = users[0]

userName.innerText = currentUser.userName
userRole.innerText = currentUser.userRole
userDescription.innerText = currentUser.userDescription
userImage.src = currentUser.userImage


var count = 0

function nextData() {
    count++

    if (count >= users.length) {
        count = 0
    }

    currentUser = users[count]

    userName.innerText = currentUser.userName
    userRole.innerText = currentUser.userRole
    userDescription.innerText = currentUser.userDescription
    userImage.src = currentUser.userImage
}

function previousData() {

    count--

    if (count < 0) {
        count = users.length - 1
    }

    currentUser = users[count]

    userName.innerText = currentUser.userName
    userRole.innerText = currentUser.userRole
    userDescription.innerText = currentUser.userDescription
    userImage.src = currentUser.userImage
}

