// USERNAME DISPLAY
document.getElementById("user").innerHTML =
localStorage.getItem("booknestUser");


// BOOK DATA
const books = {

  "The Love Hypothesis": `
  Chapter 1

  Olive Smith, a PhD candidate, does not believe in lasting romantic relationships.

  But when her best friend questions her about dating, Olive kisses the first man she sees.

  Unfortunately, that man is Adam Carlsen — the strict professor everyone fears.

  Yet instead of getting angry, Adam agrees to pretend to be her fake boyfriend.

  And that changes everything...
  `,

  "Beach Read": `
  Chapter 1

  January Andrews is a romance writer who no longer believes in love.

  Augustus Everett is a literary fiction writer stuck in writer's block.

  Living in neighboring beach houses for the summer, they make a challenge:

  Augustus will write something happy.
  January will write something serious.

  But the summer begins changing both of them.
  `,

  "It Starts With Us": `
  Chapter 1

  Lily is trying to balance her new life, motherhood, and relationships.

  When Atlas reappears in her life, old feelings begin to return.

  But the past is never easy to leave behind.

  Lily must choose what truly makes her happy.
  `,

  "Verity": `
  Chapter 1

  Lowen Ashleigh is a struggling writer.

  She receives an opportunity to complete the remaining books of famous author Verity Crawford.

  But after arriving at Verity's house, Lowen discovers disturbing secrets hidden inside Verity's notes.

  Some truths should never be uncovered.
  `
};


// OPEN BOOK FUNCTION
function openBook(book){

  let content = books[book];

  document.getElementById("bookTitle").innerHTML = book;

  document.getElementById("bookContent").innerHTML = content;

  selectedBook = book;

}


// TIMER VARIABLES
let countdown;
let selectedBook = "";


// START TIMER FUNCTION
function startTimer(){

  let minutes =
  document.getElementById("timeSelect").value;

  let totalTime = minutes * 60;

  let time = totalTime;

  clearInterval(countdown);

  countdown = setInterval(function(){

    let min = Math.floor(time / 60);

    let sec = time % 60;

    sec = sec < 10 ? "0" + sec : sec;

    document.getElementById("timer").innerHTML =
    min + ":" + sec;

    // PROGRESS BAR
    let progress =
    ((totalTime - time) / totalTime) * 100;

    document.getElementById("progressBar").style.width =
    progress + "%";

    // SHOW CONTENT BASED ON TIME
    showReadingProgress(progress);

    time--;

    if(time < 0){

      clearInterval(countdown);

      document.getElementById("timer").innerHTML =
      "Completed";

      alert("Reading Session Completed!");

    }

  },1000);

}


// SHOW BOOK CONTENT GRADUALLY
function showReadingProgress(progress){

  if(selectedBook == ""){
    return;
  }

  let fullText = books[selectedBook];

  let lengthToShow =
  Math.floor((progress / 100) * fullText.length);

  let visibleText =
  fullText.substring(0, lengthToShow);

  document.getElementById("bookContent").innerHTML =
  visibleText;

}


// SEARCH BOOK FUNCTION
function searchBooks(){

  let input =
  document.getElementById("searchInput").value.toLowerCase();

  let books =
  document.querySelectorAll(".book");

  books.forEach(function(book){

    let title =
    book.innerText.toLowerCase();

    if(title.includes(input)){
      book.style.display = "block";
    }
    else{
      book.style.display = "none";
    }

  });

}


// DARK MODE TOGGLE
function toggleDarkMode(){

  document.body.classList.toggle("dark-mode");

}


// BOOKMARK FUNCTION
function bookmarkBook(){

  alert(selectedBook + " bookmarked!");

}


// CONTINUE READING
function continueReading(){

  alert("Continuing " + selectedBook);

}


// SAVE FAVORITE
function addFavorite(book){

  alert(book + " added to favorites!");

}


// SAMPLE STATS CHART VALUES
let readingData = [10,20,40,60,80];

console.log("Reading Stats Loaded");