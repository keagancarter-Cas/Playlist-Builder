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
