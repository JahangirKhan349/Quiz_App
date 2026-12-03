
var questionUI = document.getElementById("questionUI")
var optionUI = document.getElementById("optionUI")
var indexNumber = 0
var counterUI = document.getElementById("count")


var quizQuestions = [ // Array k andar Object 
    {
        id: 1,
        question: "HTML stands for?",
        options: [
            "Hyper Text Markup Language",
            "Hyper Text Programming Language",
            "Hyper Text Styling Language",
            "Hyper Text Scripting Language",
        ],
        answer: "Hyper Text Markup Language"
    },
    {
        id: 2,
        question: "Which HTML tag is used to create a hyperlink?",
        options: [
            "a",
            "link",
            "href",
            "hyperlink"
        ],
        answer: "a"
    },
    {
        id: 3,
        question: "Which CSS property is used to change the text color?",
        options: [
            "font-color",
            "text-color",
            "color",
            "background-color"
        ],
        answer: "color"
    },
    {
        id: 4,
        question: "Which CSS property controls the size of text?",
        options: [
            "text-style",
            "font-size",
            "text-size",
            "font-style"
        ],
        answer: "font-size"
    },
    {
        id: 5,
        question: "Inside which HTML element do we put JavaScript?",
        options: [
            "javascript",
            "js",
            "script",
            "code"
        ],
        answer: "script"
    },
    {
        id: 6,
        question: "Which symbol is used for single-line comments in JavaScript?",
        options: [
            "//",
            "/* */",
            "#",
        ],
        answer: "//"
    },
    {
        id: 7,
        question: "Which JavaScript keyword is used to declare a variable?",
        options: [
            "var",
            "int",
            "string",
            "declare"
        ],
        answer: "var"
    },
    {
        id: 8,
        question: "Which CSS property is used to make a website responsive?",
        options: [
            "flex",
            "media-query",
            "@media",
            "responsive"
        ],
        answer: "@media"
    },
    {
        id: 9,
        question: "Which method is used to select an element by its ID in JavaScript?",
        options: [
            "getElementByClass()",
            "getElementById()",
            "querySelectorAll()",
            "selectById()"
        ],
        answer: "getElementById()"
    },
    {
        id: 10,
        question: "Which HTML attribute is used to define inline styles?",
        options: [
            "class",
            "styles",
            "style",
            "font"
        ],
        answer: "style"
    }
];

function renderUI() {
    var quesiton = quizQuestions[indexNumber].question
    questionUI.innerHTML = quesiton

    //optionUI


    optionUI.innerHTML = ""

    var optionArray = quizQuestions[indexNumber].options
    for (var i = 0; i < optionArray.length; i++) {

        // console.log(options[i])                 
        var listUI = `<li>${optionArray[i]}</li>`
        optionUI.innerHTML += listUI

    }

    counterUI.innerHTML = `${indexNumber} / ${quizQuestions.length}`
}
renderUI()

function nextQues() {
    indexNumber++
    if (indexNumber < quizQuestions.length) {

        console.log("next Question () ", indexNumber)
        renderUI()

    } else {
        alert("Completed Question")
    }

}




function prevQues() {
    if (indexNumber > 0) {
        indexNumber--;
        renderUI();
    }
}