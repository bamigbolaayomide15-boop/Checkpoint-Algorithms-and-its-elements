const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Enter a sentence ending with a point: ", function(sentence) {
  let lengthCount = 0;
  let wordCount = 1;
  let vowelCount = 0;

  for (let i = 0; i < sentence.length; i++) {
    let c = sentence[i];
    lengthCount++;

    if (c === " ") {
      wordCount++;
    }

    if ("aeiouAEIOU".includes(c)) {
      vowelCount++;
    }
  }

  console.log("Length of sentence:", lengthCount);
  console.log("Number of words:", wordCount);
  console.log("Number of vowels:", vowelCount);

  rl.close();
});