var quiz = [
    {
        question: "Q1: What is the full form of DOM?",
        opt1: "Document Object Mode",
        opt2: "Document Object Model",
        opt3: "Demand Object Model",
        opt4: "Document Oriented Model",
        ans: "Document Object Model",
    },
    {
        question: "Q2: What does HTML stand for?",
        opt1: "Hyper Text Markup Language",
        opt2: "High Tech Modern Language",
        opt3: "Hyper Transfer Markup Language",
        opt4: "Home Tool Markup Language",
        ans: "Hyper Text Markup Language",
    },
    {
        question: "Q3: Which HTML tag is used to create a hyperlink?",
        opt1: "link",
        opt2: "a",
        opt3: "href",
        opt4: "url",
        ans: "a",
    },
    {
        question: "Q4: Which CSS property is used to change text color?",
        opt1: "font-color",
        opt2: "text-color",
        opt3: "color",
        opt4: "background-color",
        ans: "color"
    },
    {
        question: "Q5: Which CSS property is used to make a flexbox container?",
        opt1: "display: flex",
        opt2: "position: flex",
        opt3: "flex: display",
        opt4: "layout: flex",
        ans: "display: flex"
    },
    {
        question: "Q6: Which JavaScript keyword is used to declare a variable?",
        opt1: "var",
        opt2: "let",
        opt3: "const",
        opt4: "All of the above",
        ans: "All of the above"
    },
    {
        question: "Q7: How do you write a single-line comment in JavaScript?",
        opt1: "!-- comment --",
        opt2: "# comment",
        opt3: "// comment",
        opt4: "/* comment */",
        ans: "// comment"
    },
    {
        question: "Q8: Which method is used to select an element by its ID in JavaScript?",
        opt1: "querySelectorAll()",
        opt2: "getElementById()",
        opt3: "getElementsByClassName()",
        opt4: "selectElement()",
        ans: "getElementById()"
    },
    {
        question: "Q9: Which CSS property controls the space inside an element?",
        opt1: "margin",
        opt2: "border",
        opt3: "padding",
        opt4: "spacing",
        ans: "padding"
    },
    {
        question: "Q10: What will 'typeof []' return in JavaScript?",
        opt1: "array",
        opt2: "list",
        opt3: "object",
        opt4: "undefined",
        ans: "object"
    },
]

var index = 0
var score = 0
function renderQuiz(){
    var quizContainer = document.getElementById("quizContainer")
    var option = document.getElementsByName("option")
    for(var i=0; i<option.length; i++){
        // .checked will give boolean value true, on the option which has been clicked by the user. i will store the option no of true value
        if(option[i].checked){
            // nested if because .checked has true in it. .checked.value will not give the value of selected option because .true.value will be nothing
            // now index number of selected option is saved in option[i] .value will give its value
            if(option[i].value === quiz[index-1].ans ){
                // -1 because option[i] has the value of 0index question. when user clicks next increment happens and index becomes 1. and show thw .ans of index 1
                score++
            }
        }
    }
    if(!quiz[index]){
        quizContainer.innerHTML=` <h1 class="text-center"> Your Score is : ${score} </h1>`
    }
    quizContainer.innerHTML = `
    <p class="fs-2">${quiz[index].question}</p>
    <label class="border-bottom p-3"><input type="radio" name="option" value="${quiz[index].opt1}"> ${quiz[index].opt1}</label>
    <label class="border-bottom p-3"><input type="radio" name="option" value="${quiz[index].opt2}"> ${quiz[index].opt2}</label>
    <label class="border-bottom p-3"><input type="radio" name="option" value="${quiz[index].opt3}"> ${quiz[index].opt3}</label>
    <label class="border-bottom p-3"><input type="radio" name="option" value="${quiz[index].opt4}"> ${quiz[index].opt4}</label>
    <div class="mx-auto">
       <button class="btn btn-primary mt-4 me-5">Previous</button>
       <button class="btn  btn-success mt-4 px-4 disabled" onclick="renderQuiz(), changeNext()" id="next">Next</button>
    </div>   
    `
    
    

    }
}
    index++

}
renderQuiz()
var next = document.getElementById("next")
function changeNext(){
    for(var i=0; i<option.length i++){
        next
    }
    next.classList.remove="disabled"
}
