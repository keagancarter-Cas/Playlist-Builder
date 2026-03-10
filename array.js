let jjba = ["Crazy Diamond", "Bohemian Rhapsody", "C Moon", "Star Platinum"];
let jjbaStands = [1, 2, 3, 4];
alert (`Current playlist: ${jjba.join(":")}`);
let song = prompt (`Type a song to add: ${jjba.join(":")}`).trim();
if (jjba.includes(song)) {
    alert("SONG ALREADY IN PLAYLIST TRY AGAIN")
    song = prompt (`Type a song to add: ${jjba.join(":")}`).trim();
    console.log(song);
    alert(`Added ${song}!`);
    jjba.push(song);
    alert (`Current playlist: ${jjba.join(":")}`);
} else {
    jjba.push(song);
    alert(`Added ${song}!`);
    alert (`Current playlist: ${jjba.join(":")}`);
}
let removeName = prompt(`Type a song to remove: ${jjba.join(":")}`).trim();

if (jjba.includes(removeName)) {
    let num = jjba.indexOf(removeName);
    jjba.splice(num, 1);
    alert(`Removed ${removeName}!`);
} else {
    alert("SONG NOT FOUND TRY AGAIN")
    removeName = prompt(`Type a song to remove: ${jjba.join(":")}`).trim();
    let num = jjba.indexOf(removeName);
    jjba.splice(num, 1);
    alert(`Removed ${removeName}!`);
}
jjba.includes(1);
alert (`Current playlist: ${jjba.join(":")}`);

// let arrayNames = ["TDawg", "Zaida Street", "Happy"];

// let arrayNumbers = [1, 2, 3, 4]
// console.log(arrayNumbers);

// arrayNames[1] = "Zaida Road";

// console.log(arrayNames)


// // push appends a value to the end of the array
// arrayNames.push("Tyler Street");

// // pop removes the values at the end of the array
// arrayNames.pop();

// // shift adds something to the beginning of the array
// arrayNames.shift("Mjes");

// // unshift remove something at the beginning of the array
// arrayNames.unshift();

// // includes return true or false if the array includes the value you are searching for
// arrayNames.includes("Mjes");

// // indexOf() returns the index of certain item
// arrayNames.indexOf("Zaida Road")

// console.log(arrayNames);

// console.log(arrayNames.length);

// let string = "   Simple String";

// string = string.trim();

// console.log(string);