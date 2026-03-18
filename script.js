const quoteContainer = document.getElementById("quote-container");
const quoteText = document.getElementById("quote");
const authorText = document.getElementById("author");
const twitterBtn = document.getElementById("twitter");
const newQuoteBtn = document.getElementById("new-quote");
const loader = document.getElementById("loader");

let apiQuotes = [];

function showLoadingSpinner() {
    loader.hidden = false;
    quoteContainer.hidden = true;
}

//new quote function
function newQuote() {
    const quote = apiQuotes[Math.floor(Math.random() * apiQuotes.length)];
    
    // Check if author is blank and replace it with 'Unknown'
    authorText.textContent = quote.author || "Unknown";

    // Check quote length to determine styling
    if (quote.quote.length > 120) {
        quoteText.classList.add("long-quote");
    } else {
        quoteText.classList.remove("long-quote");
    }

    quoteText.textContent = quote.quote;
}

function removeLoadingSpinner() {
    if (!loader.hidden) {
        quoteContainer.hidden = false;
        loader.hidden = true;
    }
}

function tweetQuote() {
    const twitterUrl = `https://twitter.com/intent/tweet?text=${quoteText.textContent} - ${authorText.textContent}`;
    window.open(twitterUrl, "_blank", "width=500,height=300");
}


//get quotes from api
async function getQuote() {
    showLoadingSpinner();
    try {
        const response = await fetch("https://dummyjson.com/quotes");
        const data = await response.json();
        apiQuotes = data.quotes;
        newQuote();
    } catch (error) {
        console.error(error);
    } finally {
        removeLoadingSpinner();
    }
}

//on load get quotes
getQuote();


